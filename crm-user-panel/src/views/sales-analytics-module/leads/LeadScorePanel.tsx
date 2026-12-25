import { useId, type CSSProperties } from "react";
import { emptyLeadScores, leadAssessment, LEAD_SCORE_CRITERIA, type LeadScores } from "./leadScoring";
import "./LeadScorePanel.css";

export default function LeadScorePanel({ scores = {}, onChange, disabled = false }: {
  scores?: LeadScores; onChange?: (scores: LeadScores) => void; disabled?: boolean;
}) {
  const id = useId();
  const assessment = leadAssessment(scores);
  const incomplete = LEAD_SCORE_CRITERIA.some(({ key }) => !Number.isFinite(scores[key]));
  return <section className={`lead-score-panel lead-score-panel--${assessment.type}`} aria-label="امتیازدهی سرنخ کاشی" dir="rtl">
    <div className="lead-score-panel__header">
      <div>
        <h3 className="lead-score-panel__eyebrow">امتیاز سرنخ</h3>
        <p className="lead-score-panel__total"><strong>{incomplete ? "—" : assessment.score.toLocaleString("fa-IR")}</strong><span>از ۱۰۰</span></p>
      </div>
      <span className="lead-score-panel__status"><span aria-hidden="true" />{incomplete ? "ارزیابی ناقص" : assessment.label}</span>
    </div>
    <div role="progressbar" aria-label="امتیاز کل سرنخ" aria-valuenow={assessment.score} aria-valuemin={0} aria-valuemax={100} className="lead-score-panel__progress">
      <span style={{ width: `${assessment.score}%` }} />
    </div>
    <div className="lead-score-panel__criteria">
      {LEAD_SCORE_CRITERIA.map(({ key, label, hint, max }) => {
        const evaluated = typeof scores[key] === 'number' && Number.isFinite(scores[key]);
        const value = evaluated ? scores[key]! : 0;
        return <div key={key} className="lead-score-panel__criterion">
          <div className="lead-score-panel__criterion-heading">
            <label htmlFor={`${id}-${key}`}>{label}</label>
            <span className="lead-score-panel__value" dir="ltr"><strong>{evaluated ? value.toLocaleString("fa-IR") : "—"}</strong><span>/ {max.toLocaleString("fa-IR")}</span></span>
          </div>
          <p id={`${id}-${key}-hint`} className="lead-score-panel__hint">{hint}</p>
          {onChange ? <input id={`${id}-${key}`} aria-describedby={`${id}-${key}-hint`} type="range" min={0} max={max} step={1}
            value={value} onChange={event => onChange({ ...scores, [key]: Number(event.target.value) })}
            disabled={disabled} className="lead-score-panel__range" style={{ "--score-fill": `${value / max * 100}%` } as CSSProperties} />
            : <div id={`${id}-${key}`} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="lead-score-panel__progress lead-score-panel__progress--criterion"><span style={{ width: `${value / max * 100}%` }} /></div>}
        </div>;
      })}
    </div>
    <div className="lead-score-panel__advice">
      <span className="lead-score-panel__advice-icon" aria-hidden="true"><i className="icon-sparkles" /></span>
      <div><h4>اقدام پیشنهادی CRM</h4><p>{incomplete ? "تکمیل امتیازهای فاقد شواهد پس از بررسی اطلاعات مشتری." : assessment.action}</p></div>
    </div>
    <div className="lead-score-panel__legend" aria-label="بازه‌های امتیاز سرنخ">
      <span><i className="lead-score-panel__dot--cold" />سرد <b>۰–۴۹</b></span>
      <span><i className="lead-score-panel__dot--warm" />گرم <b>۵۰–۷۹</b></span>
      <span><i className="lead-score-panel__dot--hot" />داغ <b>۸۰–۱۰۰</b></span>
    </div>
    {onChange && <button type="button" className="lead-score-panel__reset" disabled={disabled} onClick={() => onChange(emptyLeadScores())}><i className="icon-rotate-ccw" aria-hidden="true" />پاک کردن امتیازها</button>}
  </section>;
}
