import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const CourseCertificates = () => {
  return (
   <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
  <div className="flex items-center gap-3 mb-4">
    <Link to={all_routes.courseLessons} className="header-icon-btn" aria-label="بازگشت">
      <i className="icon-arrow-left text-[15px]" />
    </Link>
    <div>
      <h1 className="font-display font-bold text-[19px]">
        Certificate of Completion
      </h1>
      <p className="text-[12px] mt-0.5 u-color-text-tertiary">
        Advanced React Patterns
      </p>
    </div>
  </div>
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <div className="lg:col-span-2 surface-card p-8 text-center relative overflow-hidden border-2 border-[var(--color-primary-300)] bg-[var(--color-primary-50)]">
      <i className="icon-shield-check absolute top-4 right-4 text-[16px] text-[var(--color-primary-400)]" />
      <i className="icon-award text-[36px] text-[var(--color-primary-600)]" />
      <p className="text-[11px] font-semibold uppercase tracking-widest mt-3 text-[var(--color-primary-700)]">
        Certificate of Completion
      </p>
      <p className="font-display font-bold text-[22px] mt-2">Emma Whitfield</p>
      <p className="text-[12.5px] mt-1 text-[var(--text-secondary)]">
        has successfully completed
      </p>
      <p className="text-[15px] font-semibold mt-1">Advanced React Patterns</p>
      <div className="flex items-center justify-center gap-4 mt-3 text-[11.5px] text-[var(--text-tertiary)]">
        <span>32 hours</span>
        <span>·</span>
        <span>Score 96%</span>
        <span>·</span>
        <span>Instructor: Dana Kessler</span>
      </div>
      <p className="text-[11.5px] mt-3 text-[var(--text-tertiary)]">
        Completed Jul 18, 2026 · Certificate ID CERT-88421
      </p>
      <div className="flex items-center justify-center gap-2 mt-5">
        <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => window.print()}>
          <i className="icon-download text-[13px]" />
          دانلود PDF
        </button>
        <button type="button" className="btn btn-outline !text-[12.5px]">
          <i className="icon-share-2 text-[13px]" />
          اشتراک‌گذاری
        </button>
        <button type="button" className="btn btn-outline !text-[12.5px]">
          <i className="icon-linkedin text-[13px]" />
          Add to LinkedIn
        </button>
      </div>
    </div>
    <div className="space-y-4">
      <div className="surface-card p-5">
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-[var(--text-tertiary)]">
          Verification
        </p>
        <p className="text-[12px] flex items-center gap-2">
          <i className="icon-check-circle-2 text-[13px] text-[var(--color-success-600)]" />
          Blockchain-verified credential
        </p>
        <div className="flex items-center gap-2 mt-3 p-2.5 rounded-lg text-[11px] bg-[var(--surface-sunken)] text-[var(--text-tertiary)]">
          <i className="icon-link text-[11px]" />
          <span className="truncate">verify.dreamlms.com/CERT-88421</span>
        </div>
      </div>
      <div className="surface-card p-5">
        <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-3 text-[var(--text-tertiary)]">
          Other Certificates
        </p>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5 text-[12px]">
            <i className="icon-award text-[13px] text-[var(--color-warning-600)]" />
            <span className="flex-1">JavaScript Fundamentals</span>
            <span className="text-[var(--text-tertiary)]">Mar 2026</span>
          </div>
          <div className="flex items-center gap-2.5 text-[12px]">
            <i className="icon-award text-[13px] text-[var(--color-warning-600)]" />
            <span className="flex-1">UI Design Basics</span>
            <span className="text-[var(--text-tertiary)]">Jan 2026</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>

  )
}

export default CourseCertificates