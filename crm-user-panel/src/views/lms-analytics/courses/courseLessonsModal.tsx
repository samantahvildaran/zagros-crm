import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import { CHAPTER_SUMMARY } from "./courseLessonsData";

interface PanelModalProps {
  open: boolean;
  onClose: () => void;
}

const ChapterList = () => (
  <div className="space-y-2.5">
    {CHAPTER_SUMMARY.map((chapter) => (
      <div key={chapter.number} className="surface-card p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center size-8 rounded-lg font-bold text-[12px] u-background-color-primary-100_color-color-primary-700">
            {chapter.number}
          </span>
          <p className="text-[12.5px] font-semibold">{chapter.title}</p>
        </div>
        <span className="text-[11px] u-color-text-tertiary">{chapter.lessons}</span>
      </div>
    ))}
  </div>
);

export const ChaptersModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-6">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Chapters</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Advanced React Patterns · 8 chapters</p>
      </div>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[15px]" />
      </button>
    </div>
    <ChapterList />
  </Modal>
);

export const FullCurriculumModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[520px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Full Curriculum</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Advanced React Patterns · 8 chapters</p>
      </div>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <ChapterList />
  </Modal>
);

export const ResourcesModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[520px] p-6">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Resources</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Advanced React Patterns</p>
      </div>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[15px]" />
      </button>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="surface-card p-4">
        <span className="icon-chip is-danger size-10">
          <i className="icon-file-text text-[17px]" />
        </span>
        <p className="text-[12.5px] font-semibold mt-3">Component.pdf</p>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">1.1 MB</p>
      </div>
      <div className="surface-card p-4">
        <span className="icon-chip is-success size-10">
          <i className="icon-folder-code text-[17px]" />
        </span>
        <p className="text-[12.5px] font-semibold mt-3">starter-code.zip</p>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">3.4 MB</p>
      </div>
    </div>
  </Modal>
);

export const ReviewsModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[720px] p-6">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">دیدگاه‌ها</h2>
        <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">Advanced React Patterns · 4.8 average · 412 reviews</p>
      </div>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[15px]" />
      </button>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-h-[65vh] overflow-y-auto">
      <div className="surface-card p-5">
        <div className="text-center">
          <p className="text-[36px] font-display font-bold leading-none">4.8</p>
          <div className="flex items-center justify-center gap-0.5 mt-2">
            <i className="icon-star text-[13px] text-[var(--color-warning-500)]" />
            <i className="icon-star text-[13px] text-[var(--color-warning-500)]" />
            <i className="icon-star text-[13px] text-[var(--color-warning-500)]" />
            <i className="icon-star text-[13px] text-[var(--color-warning-500)]" />
            <i className="icon-star-half text-[13px] text-[var(--color-warning-500)]" />
          </div>
          <p className="text-[11.5px] mt-1.5 text-[var(--text-tertiary)]">412 reviews</p>
        </div>
        <div className="space-y-2 mt-5">
          {[
            { star: 5, pct: 81 },
            { star: 4, pct: 14 },
            { star: 3, pct: 3 },
            { star: 2, pct: 1 },
            { star: 1, pct: 1 },
          ].map((row) => (
            <div key={row.star} className="flex items-center gap-2">
              <span className="text-[11px] w-3 text-[var(--text-tertiary)]">{row.star}</span>
              <div className="w-full h-1.5 rounded-full overflow-hidden bg-[var(--surface-sunken)]">
                <div className="h-full rounded-full bg-[var(--color-warning-500)]" style={{ width: `${row.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="lg:col-span-2 space-y-3">
        <div className="surface-card p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ImageWithBasePath src="assets/img/avatar/avatar-11.jpg" className="size-8 rounded-full object-cover" alt="Noah Patel profile photo" />
              <div>
                <p className="text-[12.5px] font-semibold">Noah Patel</p>
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <i key={star} className="icon-star text-[10px] text-[var(--color-warning-500)]" />
                  ))}
                </div>
              </div>
            </div>
            <span className="text-[11px] text-[var(--text-tertiary)]">Jul 15, 2026</span>
          </div>
          <p className="text-[12.5px] mt-2.5">Excellent deep-dive into compound components. Changed how I structure my apps.</p>
          <div className="flex items-center gap-3 mt-2.5 text-[11.5px] text-[var(--text-tertiary)]">
            <button type="button" className="flex items-center gap-1 font-semibold">
              <i className="icon-thumbs-up text-[11px]" />
              Helpful (24)
            </button>
            <span className="badge-soft badge-neutral !text-[10px]">Verified completion</span>
          </div>
        </div>
        <div className="surface-card p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ImageWithBasePath src="assets/img/avatar/avatar-24.jpg" className="size-8 rounded-full object-cover" alt="Elena Marsh profile photo" />
              <div>
                <p className="text-[12.5px] font-semibold">Elena Marsh</p>
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3].map((star) => (
                    <i key={star} className="icon-star text-[10px] text-[var(--color-warning-500)]" />
                  ))}
                  <i className="icon-star text-[10px] text-[var(--border-subtle)]" />
                </div>
              </div>
            </div>
            <span className="text-[11px] text-[var(--text-tertiary)]">Jul 09, 2026</span>
          </div>
          <p className="text-[12.5px] mt-2.5">Solid pacing overall. Wish there were more exercises on the render-props chapter.</p>
          <div className="mt-2.5 p-2.5 rounded-lg text-[11.5px] bg-[var(--surface-sunken)]">
            <span className="font-semibold">Instructor reply:</span> Thanks Elena! Adding two new practice exercises to that
            chapter this week.
          </div>
        </div>
      </div>
    </div>
  </Modal>
);

export const CertificateModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[720px] p-6">
    <div className="flex items-center justify-between mb-4">
      <h2 className="font-display font-bold text-[15px]">Certificate of Completion</h2>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[15px]" />
      </button>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-h-[65vh] overflow-y-auto">
      <div className="lg:col-span-2 surface-card p-8 text-center relative overflow-hidden border-2 border-[var(--color-primary-300)] bg-[var(--color-primary-50)]">
        <i className="icon-shield-check absolute top-4 right-4 text-[16px] text-[var(--color-primary-400)]" />
        <i className="icon-award text-[36px] text-[var(--color-primary-600)]" />
        <p className="text-[11px] font-semibold uppercase tracking-widest mt-3 text-[var(--color-primary-700)]">
          Certificate of Completion
        </p>
        <p className="font-display font-bold text-[22px] mt-2">Emma Whitfield</p>
        <p className="text-[12.5px] mt-1 text-[var(--text-secondary)]">has successfully completed</p>
        <p className="text-[15px] font-semibold mt-1">Advanced React Patterns</p>
        <div className="flex items-center justify-center gap-4 mt-3 text-[11.5px] text-[var(--text-tertiary)]">
          <span>32 hours</span>
          <span>·</span>
          <span>Score 96%</span>
          <span>·</span>
          <span>Instructor: Dana Kessler</span>
        </div>
        <p className="text-[11.5px] mt-3 text-[var(--text-tertiary)]">Completed Jul 18, 2026 · Certificate ID CERT-88421</p>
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
          <p className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 text-[var(--text-tertiary)]">Verification</p>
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
  </Modal>
);
