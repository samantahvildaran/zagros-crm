import { useCallback, useEffect, useState } from "react";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import { apiRequest, apiPatch, apiPost } from "../../core/api/apiClient";
import {
  discStatusLabel,
  discUpdated,
  getDiscSnapshot,
  type DiscQuestionnaire,
  type DiscSnapshot,
} from "../../core/api/discApi";
import { DiscScores } from "./DiscSummary";

export default function DiscAssessment() {
  const [questionnaire, setQuestionnaire] = useState<DiscQuestionnaire | null>(
    null,
  );
  const [snapshot, setSnapshot] = useState<DiscSnapshot | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const load = useCallback(async () => {
    setBusy(true);
    setError("");
    try {
      const [questions, me] = await Promise.all([
        apiRequest<DiscQuestionnaire>("/disc/questionnaire", {
          signal: AbortSignal.timeout(20000),
        }),
        getDiscSnapshot(),
      ]);
      setQuestionnaire(questions);
      setSnapshot(me);
      setAnswers(me.draft?.answers || {});
      const firstUnanswered = questions.questions.findIndex(
        (q) => !me.draft?.answers[q.id],
      );
      setStep(Math.max(0, Math.floor(firstUnanswered / 4)));
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "دریافت آزمون ناموفق بود.",
      );
    } finally {
      setBusy(false);
    }
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      void load();
    });
    return () => cancelAnimationFrame(frame);
  }, [load]);
  const start = async () => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await apiPost("/disc/attempts");
      await load();
      discUpdated();
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "شروع آزمون ناموفق بود.",
      );
    } finally {
      setBusy(false);
    }
  };
  const save = async (complete = false, nextStep?: number) => {
    if (!snapshot?.draft) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const path = "/disc/attempts/" + snapshot.draft.id;
      if (complete) {
        await apiPost(path + "/complete", { answers });
        await load();
      } else {
        await apiPatch(path, { answers });
        setNotice("پیشرفت شما ذخیره شد.");
        if (nextStep != null) setStep(nextStep);
      }
      discUpdated();
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "ذخیره آزمون ناموفق بود.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <Breadcrumb title="تست DISC" />
      <main
        dir="rtl"
        className="p-4 lg:p-6 space-y-5 max-w-[1100px] mx-auto w-full"
      >
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-display font-bold text-[21px]">
            خودارزیابی رفتار کاری DISC
          </h1>
          <span className="badge-soft badge-primary">
            {discStatusLabel(snapshot?.status)}
          </span>
        </div>
        <p className="surface-card p-4 text-[12px] leading-7 u-color-text-secondary">
          {questionnaire?.notice ||
            "این پرسش‌نامه کوتاه برای خودشناسی و گفت‌وگوی کاری است."}{" "}
          پاسخ‌های خام فقط برای شما قابل مشاهده است؛ مدیر دارای مجوز، خلاصه
          نتیجه و وضعیت تکمیل را می‌بیند.
        </p>
        {error ? (
          <div role="alert" className="surface-card p-4 space-y-3">
            <p>{error}</p>
            <button
              type="button"
              disabled={busy}
              className="btn btn-outline"
              onClick={() => void load()}
            >
              دریافت دوباره
            </button>
          </div>
        ) : null}
        {notice ? (
          <p
            role="status"
            className="text-[13px] text-[var(--color-success-600)]"
          >
            {notice}
          </p>
        ) : null}
        {!snapshot && busy ? <p role="status">در حال دریافت آزمون…</p> : null}
        {snapshot && !snapshot.draft ? (
          <section className="surface-card p-5 flex flex-wrap justify-between items-center gap-4">
            <div>
              <h2 className="font-bold">
                {snapshot.latest ? "انجام دوباره آزمون" : "شروع آزمون"}
              </h2>
              <p className="text-[12px] mt-2 u-color-text-tertiary">
                ۱۶ سؤال در چهار مرحله؛ نتیجه‌های قبلی شما حفظ می‌شوند.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              disabled={busy}
              onClick={() => void start()}
            >
              {snapshot.latest ? "آزمون جدید" : "شروع آزمون"}
            </button>
          </section>
        ) : null}
        {snapshot?.draft && questionnaire ? (
          <section
            className="surface-card p-5 lg:p-6 space-y-5"
            aria-busy={busy}
          >
            <div className="flex justify-between gap-3 text-[12px]">
              <span>مرحله {(step + 1).toLocaleString("fa-IR")} از ۴</span>
              <span>
                {Object.keys(answers).length.toLocaleString("fa-IR")} پاسخ از ۱۶
              </span>
            </div>
            <div className="h-2 rounded-full u-background-surface-sunken overflow-hidden">
              <div
                className="h-full bg-[var(--color-primary-500)]"
                style={{
                  width: `${(Object.keys(answers).length / 16) * 100}%`,
                }}
              />
            </div>
            <p className="text-[13px]">
              در محیط کار، این جمله چقدر درباره رفتار معمول شما صدق می‌کند؟ پاسخ
              درست یا غلط وجود ندارد.
            </p>
            {questionnaire.questions
              .slice(step * 4, step * 4 + 4)
              .map((question, index) => (
                <fieldset
                  key={question.id}
                  disabled={busy}
                  className="border border-[var(--border-subtle)] rounded-lg p-4 space-y-4"
                >
                  <legend className="text-[13px] font-semibold px-2">
                    {(step * 4 + index + 1).toLocaleString("fa-IR")}.{" "}
                    {question.text}
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {["بسیار کم", "کم", "متوسط", "زیاد", "بسیار زیاد"].map(
                      (label, i) => (
                        <label
                          key={label}
                          className="flex items-center gap-2 rounded-lg p-2 text-[12px] cursor-pointer u-background-surface-sunken"
                        >
                          <input
                            type="radio"
                            name={question.id}
                            value={i + 1}
                            checked={answers[question.id] === i + 1}
                            onChange={() => {
                              setAnswers((previous) => ({
                                ...previous,
                                [question.id]: i + 1,
                              }));
                              setNotice("");
                            }}
                          />
                          {label}
                        </label>
                      ),
                    )}
                  </div>
                </fieldset>
              ))}
            <div className="flex flex-wrap justify-between gap-3">
              <button
                type="button"
                className="btn btn-outline"
                disabled={busy || step === 0}
                onClick={() => void save(false, step - 1)}
              >
                قبلی
              </button>
              <button
                type="button"
                className="btn btn-outline"
                disabled={busy}
                onClick={() => void save()}
              >
                ذخیره پیشرفت
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={
                    busy ||
                    questionnaire.questions
                      .slice(step * 4, step * 4 + 4)
                      .some((q) => !answers[q.id])
                  }
                  onClick={() => void save(false, step + 1)}
                >
                  ذخیره و بعدی
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={busy || Object.keys(answers).length !== 16}
                  onClick={() => void save(true)}
                >
                  تکمیل و مشاهده نتیجه
                </button>
              )}
            </div>
          </section>
        ) : null}
        {snapshot?.latest && questionnaire ? (
          <section className="surface-card p-5 lg:p-6 space-y-5">
            <div className="flex flex-wrap justify-between gap-3">
              <h2 className="font-bold">
                آخرین نتیجه · {snapshot.latest.label}
              </h2>
              <span className="text-[12px] u-color-text-tertiary">
                {snapshot.latest.completedAt
                  ? new Date(snapshot.latest.completedAt).toLocaleDateString(
                      "fa-IR",
                    )
                  : ""}
              </span>
            </div>
            <DiscScores scores={snapshot.latest.scores} />
            <p className="text-[11px] u-color-text-tertiary">
              شاخص‌ها از ۰ تا ۱۰۰ و مستقل از هم هستند؛ مجموع آن‌ها الزاماً ۱۰۰
              نیست.
            </p>
            <div className="space-y-3">
              {snapshot.latest.dominant?.map((key) => (
                <p
                  key={key}
                  className="rounded-lg p-3 u-background-surface-sunken text-[13px] leading-7"
                >
                  <b>{questionnaire.dimensions[key].title}: </b>
                  {questionnaire.dimensions[key].advice}
                </p>
              ))}
            </div>
          </section>
        ) : null}
        {snapshot && snapshot.history.length > 1 ? (
          <section className="surface-card p-5 space-y-4">
            <h2 className="font-bold">نتیجه‌های قبلی</h2>
            {snapshot.history.slice(1).map((result) => (
              <div
                key={result.id}
                className="border-t border-[var(--border-subtle)] pt-4 space-y-3"
              >
                <p className="text-[12px]">
                  {result.completedAt
                    ? new Date(result.completedAt).toLocaleDateString("fa-IR")
                    : ""}{" "}
                  · {result.label}
                </p>
                <DiscScores scores={result.scores} />
              </div>
            ))}
          </section>
        ) : null}
      </main>
    </>
  );
}
