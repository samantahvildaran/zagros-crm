import { Link } from "react-router-dom";
import { useState } from "react";
import Modal from "../../../components/modal/Modal";
import AsyncEntitySelect from "../../../components/select/AsyncEntitySelect";
import { apiPatch } from "../../../core/api/apiClient";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import type { LeadApiRecord } from "./leadsModal";
import { leadAssessment, type LeadBoardStage } from "./leadScoring";
import {
  LEAD_BOARD_COLUMNS,
  leadBoardStage,
  leadContact,
} from "./leadPresentation";
import {
  convertedLeadCustomer,
  customerClassification,
} from "./customerClassification";
import "./LeadBoardCard.css";

type Props = {
  lead: LeadApiRecord;
  savingStage: boolean;
  onStageChange: (stage: LeadBoardStage) => void;
  onEdit: () => void;
  onAssign: () => void;
  onDelete: () => void;
  onConvert: () => void;
  converting: boolean;
};

export default function LeadBoardCard({
  lead,
  savingStage,
  onStageChange,
  onEdit,
  onAssign,
  onDelete,
  onConvert,
  converting,
}: Props) {
  const contact = leadContact(lead);
  const name = contact.name || lead.title || "سرنخ";
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
  const assessment = leadAssessment(lead.qualification?.scores);
  const score = assessment.score.toLocaleString("fa-IR");
  const owner = lead.assignedUser
    ? [lead.assignedUser.firstName, lead.assignedUser.familyName]
        .filter(Boolean)
        .join(" ")
    : "بدون مسئول";
  const customer = convertedLeadCustomer(lead);
  const detailsPath = all_routes.leadView + "/" + lead.id;
  const signal =
    assessment.type === "hot"
      ? "آمادگی بالای خرید"
      : assessment.type === "warm"
        ? "نیاز به پیگیری"
        : "نیاز به تکمیل اطلاعات";

  return (
    <article
      className={"lead-board-card lead-board-card--" + assessment.type}
      dir="rtl"
      aria-label={"سرنخ " + name}
    >
      <header className="lead-board-card__header">
        <span className="lead-board-card__avatar">{initials}</span>
        <div className="lead-board-card__identity">
          <div className="lead-board-card__name">
            <Link to={detailsPath} draggable={false}>
              {name}
            </Link>
            <span className={"badge-soft " + assessment.badge}>
              <i
                className={
                  assessment.type === "hot" ? "icon-crown" : "icon-target"
                }
              />
              {assessment.label}
            </span>
          </div>
          <p className="lead-board-card__readiness">آمادگی خرید · {score}٪</p>
          <div className="lead-board-card__score-line">
            <div
              className="lead-board-card__progress"
              role="progressbar"
              aria-label="امتیاز آمادگی خرید"
              aria-valuenow={assessment.score}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: assessment.score + "%" }} />
            </div>
            <span>{score}٪</span>
          </div>
        </div>
        <Link
          to={detailsPath}
          className="lead-board-card__temperature"
          draggable={false}
          aria-label={"امتیاز " + name + ": " + score + " از ۱۰۰"}
        >
          <i
            className={
              assessment.type === "hot"
                ? "icon-flame"
                : assessment.type === "warm"
                  ? "icon-sun"
                  : "icon-snowflake"
            }
          />
          <span>
            <strong>{assessment.label}</strong>
            <small>{score}٪ امتیاز</small>
          </span>
          <i className="icon-chevron-left" />
        </Link>
      </header>

      <div className="lead-board-card__signal">
        <span className="lead-board-card__icon lead-board-card__icon--green">
          <i className="icon-target" />
        </span>
        <div>
          <h3>{signal}</h3>
          <p>{assessment.action}</p>
        </div>
      </div>

      <div className="lead-board-card__fields">
        <div className="lead-board-card__field">
          <span className="lead-board-card__icon lead-board-card__icon--green">
            <i className="icon-shopping-cart" />
          </span>
          <div className="lead-board-card__field-text">
            <span>موضوع سرنخ</span>
            <strong>{lead.title || "ثبت نشده"}</strong>
          </div>
        </div>
        <div className="lead-board-card__field">
          <span className="lead-board-card__icon lead-board-card__icon--green">
            <i className="icon-wallet" />
          </span>
          <div className="lead-board-card__field-text">
            <span>مبلغ مورد نظر</span>
            <strong>
              {lead.estimatedValue == null
                ? "ثبت نشده"
                : Number(lead.estimatedValue).toLocaleString("fa-IR") + " ریال"}
            </strong>
          </div>
        </div>
        <div className="lead-board-card__field">
          <span className="lead-board-card__icon lead-board-card__icon--blue">
            <i className="icon-phone" />
          </span>
          <div className="lead-board-card__field-text">
            <span>شماره تماس</span>
            <strong>
              <bdi>{contact.phone || "ثبت نشده"}</bdi>
            </strong>
            {contact.email && (
              <a
                className="lead-board-card__email"
                href={"mailto:" + contact.email}
                draggable={false}
              >
                {contact.email}
              </a>
            )}
          </div>
          {contact.phone && (
            <a
              href={"tel:" + contact.phone}
              className="lead-board-card__mini-action lead-board-card__mini-action--blue"
              draggable={false}
              aria-label={"تماس با " + name}
            >
              <i className="icon-phone" />
              تماس
            </a>
          )}
        </div>
        <div className="lead-board-card__field">
          <span className="lead-board-card__icon lead-board-card__icon--purple">
            <i className="icon-link" />
          </span>
          <div className="lead-board-card__field-text">
            <span>منبع سرنخ</span>
            <strong>{lead.source?.name || "نامشخص"}</strong>
          </div>
        </div>
        <div className="lead-board-card__field">
          <span className="lead-board-card__icon lead-board-card__icon--purple">
            <i className="icon-user-round" />
          </span>
          <div className="lead-board-card__field-text">
            <span>مسئول رسیدگی</span>
            <strong>{owner || "بدون مسئول"}</strong>
          </div>
          <button
            type="button"
            className="lead-board-card__mini-action"
            onClick={onAssign}
            aria-label={"تغییر مسئول " + name}
          >
            <i className="icon-plus" />
            {lead.assignedUser ? "تغییر" : "افزودن"}
          </button>
        </div>
        <div className="lead-board-card__field">
          <span className="lead-board-card__icon">
            <i className="icon-file-text" />
          </span>
          <div className="lead-board-card__field-text">
            <span>یادداشت</span>
            <p
              className={
                lead.notes
                  ? "lead-board-card__note"
                  : "lead-board-card__note lead-board-card__note--empty"
              }
            >
              {lead.notes || "یادداشتی ثبت نشده است."}
            </p>
          </div>
          <button
            type="button"
            className="lead-board-card__mini-action lead-board-card__mini-action--purple"
            onClick={onEdit}
            aria-label={"ویرایش یادداشت " + name}
          >
            <i className="icon-file-pen-line" />
            تغییر
          </button>
        </div>
      </div>
      {customer && (
        <Link
          draggable={false}
          className="lead-board-card__customer"
          to={all_routes.customerProfile + "/" + customer.id}
        >
          مشتری: {customerClassification(customer)}
        </Link>
      )}

      <footer
        className="lead-board-card__footer"
        onDragStart={(event) => event.preventDefault()}
      >
        <button
          type="button"
          className="btn btn-primary btn-sm lead-board-card__follow"
          onClick={onConvert}
          disabled={converting}
          aria-label={"تبدیل " + name + " به پیگیری فروش"}
        >
          <span>{converting ? "در حال تبدیل..." : "تبدیل"}</span>
        </button>
        <div className="lead-board-card__stage">
          <Select
            aria-label={"انتقال " + name + " به مرحله"}
            value={leadBoardStage(lead)}
            options={LEAD_BOARD_COLUMNS.map((stage) => ({
              value: stage.stage,
              label: stage.label,
            }))}
            isDisabled={savingStage}
            isSearchable={false}
            onChange={(stage) => {
              if (stage) onStageChange(stage as LeadBoardStage);
            }}
          />
        </div>
        <div className="lead-board-card__actions">
          <button
            type="button"
            className="header-icon-btn"
            onClick={onEdit}
            aria-label={"ویرایش " + name}
          >
            <i className="icon-ellipsis" />
          </button>
          <Link
            to={detailsPath}
            draggable={false}
            className="header-icon-btn"
            aria-label={"مشاهده جزئیات " + name}
          >
            <i className="icon-eye" />
          </Link>
          <button
            type="button"
            className="header-icon-btn lead-board-card__delete"
            onClick={onDelete}
            aria-label={"حذف " + name}
          >
            <i className="icon-trash-2" />
          </button>
        </div>
      </footer>
    </article>
  );
}

export function LeadOwnerModal({
  lead,
  onClose,
  onSaved,
}: {
  lead: LeadApiRecord;
  onClose: () => void;
  onSaved: (lead: LeadApiRecord) => void;
}) {
  const [owner, setOwner] = useState<string | null>(lead.assignedUserId);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const save = async () => {
    if (saving) return;
    if (owner === lead.assignedUserId) {
      onClose();
      return;
    }
    setSaving(true);
    setError("");
    try {
      const updated = await apiPatch<LeadApiRecord>("/leads/" + lead.id, {
        assignedUserId: owner,
      });
      onSaved(updated);
      onClose();
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "ذخیره مسئول ناموفق بود.",
      );
    } finally {
      setSaving(false);
    }
  };
  return (
    <Modal
      open
      onClose={() => {
        if (!saving) onClose();
      }}
      labelledBy="lead-owner-title"
      dialogClassName="!max-w-[420px] p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2
          id="lead-owner-title"
          className="font-display text-[15px] font-bold"
        >
          مسئول رسیدگی سرنخ
        </h2>
        <button
          type="button"
          className="header-icon-btn"
          aria-label="بستن"
          disabled={saving}
          onClick={onClose}
        >
          <i className="icon-x" />
        </button>
      </div>
      <AsyncEntitySelect
        aria-label="مسئول رسیدگی"
        entity="user"
        selectedLabel={
          owner === lead.assignedUserId && lead.assignedUser
            ? [lead.assignedUser.firstName, lead.assignedUser.familyName]
                .filter(Boolean)
                .join(" ")
            : undefined
        }
        value={owner}
        onChange={setOwner}
        isClearable
        isDisabled={saving}
        placeholder="انتخاب مسئول"
        extraOptions={
          lead.assignedUser && lead.assignedUserId
            ? [
                {
                  value: lead.assignedUserId,
                  label: [
                    lead.assignedUser.firstName,
                    lead.assignedUser.familyName,
                  ]
                    .filter(Boolean)
                    .join(" "),
                },
              ]
            : []
        }
      />
      {error && (
        <p role="alert" className="mt-3 text-[12px] text-danger-500">
          {error}
        </p>
      )}
      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          className="btn btn-outline btn-sm"
          disabled={saving}
          onClick={onClose}
        >
          انصراف
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          disabled={saving}
          onClick={() => void save()}
        >
          {saving ? "در حال ذخیره…" : "ذخیره مسئول"}
        </button>
      </div>
    </Modal>
  );
}
