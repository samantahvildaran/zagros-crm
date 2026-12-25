"use client";

import {
  Calculator,
  Check,
  ChevronDown,
  MessageSquareText,
  Plus,
  ReceiptText,
  UserRound,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import MobileSkeleton from "./MobileSkeleton";

type UserItem = {
  id: string;
  firstName?: string;
  familyName?: string;
  fullName?: string;
  mobile?: string;
  walletBalance?: number;
  avatar?: string | null;
};

type Mode = "transaction" | "comment" | null;

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const moneyInput = (value: string) => {
  const digits = String(value || "").replace(/\D/g, "");
  if (!digits) return "";
  return Number(digits).toLocaleString("en-US");
};

const displayName = (user?: UserItem | null) =>
  user?.fullName ||
  `${user?.firstName || ""} ${user?.familyName || ""}`
    .replace(/\s+/g, " ")
    .trim() ||
  user?.mobile ||
  "بدون نام";

export default function MobileAccounting() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [totalWalletBalance, setTotalWalletBalance] = useState(0);
  const [mode, setMode] = useState<Mode>(null);
  const [recipientOpen, setRecipientOpen] = useState(false);
  const [recipientSearch, setRecipientSearch] = useState("");
  const [modalClosing, setModalClosing] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [transactionType, setTransactionType] = useState<
    "charge" | "withdraw"
  >("charge");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [bank, setBank] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<{
    recipient?: string;
    amount?: string;
    description?: string;
  }>({});

  const load = async () => {
    setLoading(true);
    const response = await fetch("/mobile/api/accounting", {
      cache: "no-store",
    });
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      setError(data?.message || "دریافت اطلاعات حسابداری انجام نشد");
      setLoading(false);
      return;
    }

    const list = Array.isArray(data?.users) ? data.users : [];
    setUsers(list);
    setTotalWalletBalance(Number(data?.totalWalletBalance || 0));

    if (!recipient && list[0]?.id) {
      setRecipient(list[0].id);
    }
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  useEffect(() => {
    if (!mode) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("mobile-overlay-open");

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("mobile-overlay-open");
    };
  }, [mode]);

  const selectedUser = useMemo(
    () => users.find((item) => item.id === recipient),
    [users, recipient],
  );

  const filteredUsers = useMemo(() => {
    const query = recipientSearch.trim().toLocaleLowerCase();
    if (!query) return users;
    return users.filter((user) =>
      [displayName(user), user.mobile || ""]
        .join(" ")
        .toLocaleLowerCase()
        .includes(query),
    );
  }, [recipientSearch, users]);

  const resetModal = () => {
    setModalClosing(false);
    setRecipientOpen(false);
    setRecipientSearch("");
    setMode(null);
    setAmount("");
    setDescription("");
    setBank("");
    setError("");
    setFieldErrors({});
  };

  const requestClose = () => {
    if (modalClosing || saving) return;

    setModalClosing(true);
    window.setTimeout(resetModal, 180);
  };

  const openMode = (next: Exclude<Mode, null>) => {
    setModalClosing(false);
    setRecipientOpen(false);
    setRecipientSearch("");
    setMode(next);
    setDescription("");
    setAmount("");
    setBank("");
    setError("");
    setFieldErrors({});
    setMessage("");
  };

  const submitTransaction = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");

    const numericAmount = Number(String(amount).replace(/,/g, ""));
    const next: {
      recipient?: string;
      amount?: string;
    } = {};

    if (!recipient) next.recipient = "گیرنده را انتخاب کنید";
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      next.amount = "مبلغ معتبر وارد کنید";
    }

    setFieldErrors(next);
    if (Object.keys(next).length) return;

    setSaving(true);

    try {
      const response = await fetch("/mobile/api/accounting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: transactionType,
          userId: recipient,
          amount: Math.round(numericAmount),
          description: description.trim(),
          bank: bank.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.message || "ثبت تراکنش انجام نشد");
      }

      setMessage("تراکنش با موفقیت ثبت شد");
      setModalClosing(true);
      window.setTimeout(resetModal, 180);
      await load();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "ثبت تراکنش انجام نشد",
      );
    } finally {
      setSaving(false);
    }
  };

  const submitComment = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");

    const next: {
      recipient?: string;
      description?: string;
    } = {};

    if (!recipient) next.recipient = "گیرنده را انتخاب کنید";
    if (!description.trim()) next.description = "توضیحات را وارد کنید";

    setFieldErrors(next);
    if (Object.keys(next).length) return;

    setSaving(true);

    try {
      const response = await fetch("/mobile/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientUserId: recipient,
          body: description.trim(),
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data?.message || "ثبت کامنت انجام نشد");
      }

      setMessage("کامنت با موفقیت برای گیرنده ثبت شد");
      setModalClosing(true);
      window.setTimeout(resetModal, 180);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "ثبت کامنت انجام نشد",
      );
    } finally {
      setSaving(false);
    }
  };

  const modal =
    mode && typeof document !== "undefined"
      ? createPortal(
          <div
            className={`reference-accounting-backdrop ${
              modalClosing ? "is-closing" : ""
            }`}
            onClick={requestClose}
            dir="rtl"
          >
            <form
              className={`reference-accounting-modal reference-accounting-modal-v12 ${
                mode === "transaction" ? "is-transaction" : "is-comment"
              } ${modalClosing ? "is-closing" : ""}`}
              onSubmit={
                mode === "transaction"
                  ? submitTransaction
                  : submitComment
              }
              onClick={(event) => event.stopPropagation()}
            >
              <div className="reference-accounting-modal-head">
                <div>
                  <small>
                    {mode === "transaction"
                      ? "عملیات مالی"
                      : "یادداشت مدیریتی"}
                  </small>
                  <h3>
                    {mode === "transaction"
                      ? "ثبت تراکنش"
                      : "ثبت کامنت"}
                  </h3>
                </div>

                <button
                  type="button"
                  className="reference-accounting-close ios-press"
                  onClick={requestClose}
                  aria-label="بستن"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="reference-accounting-recipient">
                <label>
                  <span>گیرنده</span>
                  <div
                    className={`reference-accounting-select custom-recipient-select ${
                      fieldErrors.recipient ? "is-invalid" : ""
                    }`}
                  >
                    <button
                      type="button"
                      className="custom-recipient-trigger"
                      onClick={() => setRecipientOpen((value) => !value)}
                      aria-expanded={recipientOpen}
                    >
                      <span className="custom-recipient-trigger-main">
                        <UserRound size={16} />
                        <strong>{displayName(selectedUser)}</strong>
                      </span>
                      <ChevronDown
                        size={15}
                        className={recipientOpen ? "is-open" : ""}
                      />
                    </button>

                    {recipientOpen ? (
                      <div className="custom-recipient-menu">
                        <input
                          className="custom-recipient-search"
                          value={recipientSearch}
                          onChange={(event) => setRecipientSearch(event.target.value)}
                          placeholder="جستجوی مدیر یا شماره موبایل"
                          aria-label="جستجوی گیرنده"
                          autoFocus
                        />
                        {filteredUsers.length ? filteredUsers.map((user) => (
                          <button
                            type="button"
                            key={user.id}
                            className={
                              user.id === recipient ? "selected" : ""
                            }
                            onClick={() => {
                              setRecipient(user.id);
                              setFieldErrors((current) => ({
                                ...current,
                                recipient: undefined,
                              }));
                              setRecipientOpen(false);
                            }}
                          >
                            <span className="custom-recipient-option-avatar">
                              {(user.firstName ||
                                user.fullName ||
                                user.mobile ||
                                "م")[0]}
                            </span>
                            <span className="custom-recipient-option-copy">
                              <strong>{displayName(user)}</strong>
                              {user.mobile ? <small>{user.mobile}</small> : null}
                            </span>
                            {user.id === recipient ? <Check size={15} /> : null}
                          </button>
                        )) : (
                          <p className="custom-recipient-empty">گیرنده‌ای پیدا نشد</p>
                        )}
                      </div>
                    ) : null}
                  </div>
                  {fieldErrors.recipient ? (
                    <small className="mobile-field-warning">
                      {fieldErrors.recipient}
                    </small>
                  ) : null}
                </label>

                {selectedUser ? (
                  <div className="reference-accounting-balance">
                    <span>موجودی فعلی</span>
                    <strong className="mobile-money-value" dir="ltr">
                      {money(Number(selectedUser.walletBalance || 0))}
                      <small> ریال</small>
                    </strong>
                  </div>
                ) : null}
              </div>

              {mode === "transaction" ? (
                <>
                  <div className="reference-accounting-type">
                    <span>نوع تراکنش</span>
                    <div
                      className={`reference-segmented accounting-type-tabs-v12 ${
                        transactionType === "withdraw" ? "is-withdraw" : "is-charge"
                      }`}
                    >
                      <button
                        type="button"
                        className={
                          transactionType === "charge"
                            ? "active"
                            : ""
                        }
                        onClick={() => setTransactionType("charge")}
                      >
                        شارژ
                      </button>

                      <button
                        type="button"
                        className={
                          transactionType === "withdraw"
                            ? "active"
                            : ""
                        }
                        onClick={() => setTransactionType("withdraw")}
                      >
                        برداشت
                      </button>
                    </div>
                  </div>

                  <label
                    className={`reference-accounting-field-v12 ${
                      fieldErrors.amount ? "is-invalid" : ""
                    }`}
                  >
                    <span>مبلغ</span>
                    <div className="reference-accounting-amount">
                      <input
                        dir="ltr"
                        inputMode="numeric"
                        value={moneyInput(amount)}
                        onChange={(event) => {
                          setAmount(event.target.value.replace(/[^0-9]/g, ""));
                          setFieldErrors((current) => ({
                            ...current,
                            amount: undefined,
                          }));
                        }}
                        placeholder="5,000,000"
                      />
                      <small>ریال</small>
                    </div>
                    {fieldErrors.amount ? (
                      <small className="mobile-field-warning">
                        {fieldErrors.amount}
                      </small>
                    ) : null}
                  </label>

                  <label className="reference-accounting-field-v12">
                    <span>بانک / مرجع</span>
                    <input
                      value={bank}
                      onChange={(event) => setBank(event.target.value)}
                      placeholder="اختیاری"
                    />
                  </label>
                </>
              ) : null}

              <label
                className={`reference-accounting-field-v12 ${
                  mode === "comment" && fieldErrors.description ? "is-invalid" : ""
                }`}
              >
                <span>توضیحات</span>
                <textarea
                  value={description}
                  onChange={(event) => {
                    setDescription(event.target.value);
                    setFieldErrors((current) => ({
                      ...current,
                      description: undefined,
                    }));
                  }}
                  rows={mode === "comment" ? 5 : 3}
                  placeholder={
                    mode === "comment"
                      ? "مثلاً این مشتری تأیید نیست و نیاز به بررسی مجدد دارد..."
                      : "توضیح تراکنش را وارد کنید..."
                  }
                />
                {mode === "comment" && fieldErrors.description ? (
                  <small className="mobile-field-warning">
                    {fieldErrors.description}
                  </small>
                ) : null}
              </label>

              {error ? (
                <p className="reference-accounting-error">
                  {error}
                </p>
              ) : null}

              <div className="reference-accounting-modal-actions">
                <button
                  type="button"
                  className="reference-accounting-cancel ios-press"
                  onClick={requestClose}
                  disabled={saving}
                >
                  انصراف
                </button>

                <button
                  className="reference-accounting-submit ios-press"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <span className="mobile-inline-loader light" />
                      در حال ثبت...
                    </>
                  ) : mode === "transaction" ? (
                    "ثبت تراکنش"
                  ) : (
                    "ثبت کامنت"
                  )}
                </button>
              </div>
            </form>
          </div>,
          document.body,
        )
      : null;

  return (
    <section className="mobile-accounting reference-page">
      {loading ? <MobileSkeleton variant="accounting" /> : null}
      {!loading ? <>
      <div className="reference-page-hero">
        <span className="reference-page-hero-icon">
          <Calculator size={22} />
        </span>
        <small>پنل همراه مدیران</small>
        <h1>حسابداری</h1>
        <p>خلاصه مالی و تراکنش‌ها</p>
      </div>

      <article className="reference-summary-card reference-card">
        <span>وضعیت فعلی</span>
        <strong className="mobile-money-value mobile-money-summary" dir="ltr">
          {money(totalWalletBalance)} <small>ریال</small>
        </strong>
        <small>مجموع موجودی کیف پول کاربران</small>
      </article>

      <div className="reference-accounting-actions">
        <button
          className="reference-accounting-action ios-press"
          onClick={() => openMode("transaction")}
        >
          <span>
            <ReceiptText size={18} />
          </span>
          <div>
            <strong>ثبت تراکنش</strong>
            <small>شارژ یا برداشت برای کاربر</small>
          </div>
          <Plus size={16} />
        </button>

        <button
          className="reference-accounting-action ios-press"
          onClick={() => openMode("comment")}
        >
          <span>
            <MessageSquareText size={18} />
          </span>
          <div>
            <strong>ثبت کامنت</strong>
            <small>ارسال توضیح مدیریتی</small>
          </div>
          <Plus size={16} />
        </button>
      </div>

      {message ? (
        <div className="reference-form-success">{message}</div>
      ) : null}

      {!mode && error ? (
        <div className="reference-feedback error">{error}</div>
      ) : null}

      {modal}
      </> : null}
    </section>
  );
}
