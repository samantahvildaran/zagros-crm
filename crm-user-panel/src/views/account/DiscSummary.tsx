import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  discStatusLabel,
  getDiscSnapshot,
  type DiscSnapshot,
} from "../../core/api/discApi";
import { all_routes } from "../../routes/all_routes";

export const DiscScores = ({
  scores,
}: {
  scores: NonNullable<DiscSnapshot["latest"]>["scores"];
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {scores
      ? (["D", "I", "S", "C"] as const).map((key, i) => (
          <div key={key}>
            <div className="flex justify-between text-[12px] mb-2">
              <span>
                {key} ·{" "}
                {
                  [
                    "قاطعیت و نتیجه‌گرایی",
                    "تعامل و اثرگذاری",
                    "ثبات و همراهی",
                    "دقت و تحلیل",
                  ][i]
                }
              </span>
              <b>{scores[key].toLocaleString("fa-IR")}</b>
            </div>
            <div className="h-2 rounded-full u-background-surface-sunken overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${scores[key]}%`,
                  background: [
                    "var(--color-danger-500)",
                    "var(--color-warning-500)",
                    "var(--color-success-500)",
                    "var(--color-info-500)",
                  ][i],
                }}
              />
            </div>
          </div>
        ))
      : null}
  </div>
);

export default function DiscSummary({ menu = false }: { menu?: boolean }) {
  const [snapshot, setSnapshot] = useState<DiscSnapshot | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    const load = () => {
      void getDiscSnapshot()
        .then((value) => {
          if (active) {
            setSnapshot(value);
            setError(false);
          }
        })
        .catch(() => {
          if (active) setError(true);
        });
    };
    load();
    window.addEventListener("disc-updated", load);
    return () => {
      active = false;
      window.removeEventListener("disc-updated", load);
    };
  }, []);
  if (menu)
    return (
      <Link
        to={all_routes.discAssessment}
        className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)]"
      >
        <span className="icon-chip is-success size-7">
          <i aria-hidden="true" className="icon-chart-pie" />
        </span>
        <span>تست DISC</span>
        <span className="ms-auto text-[10px] u-color-text-tertiary">
          {error ? "دریافت ناموفق" : discStatusLabel(snapshot?.status)}
        </span>
      </Link>
    );
  return (
    <section className="surface-card p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold">خودارزیابی DISC</h2>
        <Link
          className="btn btn-outline !text-[12px]"
          to={all_routes.discAssessment}
        >
          {snapshot?.latest ? "مشاهده نتیجه و آزمون" : "شروع یا ادامه آزمون"}
        </Link>
      </div>
      <p className="text-[12px] u-color-text-tertiary">
        {error
          ? "دریافت نتیجه ناموفق بود؛ از صفحه آزمون دوباره تلاش کنید."
          : discStatusLabel(snapshot?.status)}
      </p>
      {snapshot?.latest ? (
        <>
          <p>گرایش: {snapshot.latest.label}</p>
          <DiscScores scores={snapshot.latest.scores} />
        </>
      ) : null}
    </section>
  );
}
