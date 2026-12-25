import { useState } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../components/modal/Modal";
import { all_routes } from "../../../routes/all_routes";
import {
  CERTIFICATES_FULL,
  LEARNER_BOOKMARKS,
  LEARNER_DISCUSSIONS,
  LEARNER_NOTES,
  SHARE_LINK,
  type LearnerBookmark,
} from "./learnerProfileData";

interface PanelModalProps {
  open: boolean;
  onClose: () => void;
}

export const CertificatesModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-5">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">My Certificates</h2>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">Jordan Blake · 3 earned</p>
      </div>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {CERTIFICATES_FULL.map((certificate) => (
        <Link
          key={certificate.title}
          to={all_routes.courseCertificates}
          className="surface-card p-4 block hover:shadow-md transition-shadow u-border-color-color-primary-200"
        >
          <i className="icon-award text-[20px] u-color-color-primary-600" />
          <p className="text-[13px] font-semibold mt-2">{certificate.title}</p>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">{certificate.earned}</p>
        </Link>
      ))}
    </div>
  </Modal>
);

export const NotesModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">My Notes</h2>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">24 notes across enrolled courses</p>
      </div>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="space-y-3">
      {LEARNER_NOTES.map((note) => (
        <div key={note.id} className="surface-card p-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className={`badge-soft ${note.courseBadgeClass}`}>{note.course}</span>
            <span className="text-[11px] u-color-text-tertiary">{note.lesson}</span>
          </div>
          <p className="text-[12.5px]">{note.text}</p>
        </div>
      ))}
    </div>
  </Modal>
);

export const BookmarksModal = ({ open, onClose }: PanelModalProps) => {
  const [bookmarks, setBookmarks] = useState<LearnerBookmark[]>(LEARNER_BOOKMARKS);

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-bold text-[15px]">My Bookmarks</h2>
          <p className="text-[11px] mt-0.5 u-color-text-tertiary">{bookmarks.length} lessons saved for later</p>
        </div>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <div className="space-y-2.5">
        {bookmarks.map((bookmark) => (
          <div key={bookmark.id} className="surface-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <i className="icon-play-circle text-[15px] u-color-color-primary-600" />
              <div>
                <p className="text-[12.5px] font-semibold">{bookmark.title}</p>
                <p className="text-[11px] u-color-text-tertiary">{bookmark.detail}</p>
              </div>
            </div>
            <button
              type="button"
              className="header-icon-btn !size-7"
              aria-label="حذف نشان"
              onClick={() => setBookmarks((current) => current.filter((item) => item.id !== bookmark.id))}
            >
              <i className="icon-bookmark-x text-[13px]" />
            </button>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export const DiscussionsModal = ({ open, onClose }: PanelModalProps) => (
  <Modal open={open} onClose={onClose} dialogClassName="!max-w-[480px] p-5 max-h-[85vh] overflow-y-auto scroll-thin">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-bold text-[15px]">Discussions</h2>
        <p className="text-[11px] mt-0.5 u-color-text-tertiary">8 posts · 2 unread replies</p>
      </div>
      <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
        <i className="icon-x text-[16px]" />
      </button>
    </div>
    <div className="space-y-3">
      {LEARNER_DISCUSSIONS.map((discussion) => (
        <Link key={discussion.id} to={all_routes.lmsDiscussions} className="surface-card p-4 block hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-1.5">
            <span className={`badge-soft ${discussion.courseBadgeClass}`}>{discussion.course}</span>
            {discussion.unread && <span className="badge-soft badge-danger !text-[10px]">خوانده‌نشده</span>}
          </div>
          <p className="text-[12.5px] font-semibold">{discussion.title}</p>
          <p className="text-[11px] mt-1 u-color-text-tertiary">{discussion.detail}</p>
        </Link>
      ))}
    </div>
  </Modal>
);

export const ShareProfileModal = ({ open, onClose }: PanelModalProps) => {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_LINK);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; the link remains visible to copy manually.
    }
  };

  return (
    <Modal open={open} onClose={onClose} dialogClassName="!max-w-[380px] p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[15px]">اشتراک پروفایل</h2>
        <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onClose}>
          <i className="icon-x text-[16px]" />
        </button>
      </div>
      <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">پیوند</label>
      <div className="flex items-center gap-2">
        <input type="text" readOnly value={SHARE_LINK} className="w-full field-control !text-[12px]" />
        <button type="button" className="btn btn-outline !text-[12px] shrink-0" onClick={copyLink}>
          <i className={copied ? "icon-check text-[12px]" : "icon-copy text-[12px]"} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-2 mt-4 block u-color-text-tertiary">Share via</label>
      <div className="flex items-center gap-2.5">
        <a
          href={`https://api.whatsapp.com/send?text=${encodeURIComponent(SHARE_LINK)}`}
          target="_blank"
          rel="noopener"
          className="grid place-items-center size-10 rounded-full transition-transform hover:scale-105 bg-[#25D366]"
          aria-label="Share on WhatsApp"
        >
          <svg viewBox="0 0 24 24" width={18} height={18} fill="#fff">
            <path d="M17.47 14.38c-.29-.15-1.71-.84-1.98-.94-.27-.1-.46-.15-.66.15-.2.29-.76.94-.93 1.13-.17.2-.34.22-.63.07-.29-.15-1.22-.45-2.33-1.44-.86-.77-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.91-2.18-.24-.57-.48-.5-.66-.51-.17-.01-.37-.01-.56-.01-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.43 0 1.43 1.04 2.82 1.19 3.01.15.2 2.05 3.13 4.96 4.39.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.11.55-.08 1.71-.7 1.95-1.37.24-.68.24-1.26.17-1.38-.07-.13-.27-.2-.56-.35z" />
            <path d="M12.02 2C6.5 2 2 6.48 2 12c0 1.82.49 3.53 1.34 5L2 22l5.15-1.35A9.96 9.96 0 0 0 12.02 22C17.53 22 22 17.52 22 12S17.53 2 12.02 2zm0 18.15c-1.63 0-3.15-.44-4.46-1.21l-.32-.19-3.15.82.84-3.07-.21-.32A8.15 8.15 0 0 1 3.84 12c0-4.53 3.68-8.21 8.18-8.21S20.2 7.47 20.2 12s-3.68 8.15-8.18 8.15z" />
          </svg>
        </a>
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_LINK)}`}
          target="_blank"
          rel="noopener"
          className="grid place-items-center size-10 rounded-full transition-transform hover:scale-105 bg-[#1877F2]"
          aria-label="Share on Facebook"
        >
          <svg viewBox="0 0 24 24" width={16} height={16} fill="#fff">
            <path d="M13.5 9H15V6.5h-1.5C11.57 6.5 10 8.07 10 10v2H8v2.5h2V21h2.5v-6.5H15l.5-2.5h-3V10c0-.55.45-1 1-1z" />
          </svg>
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(SHARE_LINK)}`}
          target="_blank"
          rel="noopener"
          className="grid place-items-center size-10 rounded-full transition-transform hover:scale-105 bg-[#000]"
          aria-label="Share on X"
        >
          <svg viewBox="0 0 24 24" width={15} height={15} fill="#fff">
            <path d="M13.6 10.6 20.3 3h-1.6l-5.8 6.6L8.3 3H3l7 10-7 8h1.6l6.1-7 5 7H21l-7.4-10.4Zm-2.2 2.5-.7-1L5.2 4.2h2.1l4.5 6.4.7 1 5.9 8.4h-2.1l-4.9-7Z" />
          </svg>
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SHARE_LINK)}`}
          target="_blank"
          rel="noopener"
          className="grid place-items-center size-10 rounded-full transition-transform hover:scale-105 bg-[#0A66C2]"
          aria-label="Share on LinkedIn"
        >
          <svg viewBox="0 0 24 24" width={16} height={16} fill="#fff">
            <path d="M6.94 8.5H3.56V20H6.94V8.5ZM5.25 7c1.1 0 1.98-.9 1.98-2S6.35 3 5.25 3 3.27 3.9 3.27 5s.88 2 1.98 2ZM20.45 20h-3.37v-5.7c0-1.36-.03-3.1-1.89-3.1-1.9 0-2.19 1.48-2.19 3v5.8H9.63V8.5h3.24v1.57h.05c.45-.85 1.56-1.75 3.21-1.75 3.43 0 4.32 2.26 4.32 5.2V20Z" />
          </svg>
        </a>
        <a
          href={`mailto:?subject=${encodeURIComponent("Jordan Blake's Learner Profile")}&body=${encodeURIComponent(SHARE_LINK)}`}
          className="grid place-items-center size-10 rounded-full transition-transform hover:scale-105 u-background-surface-sunken"
          aria-label="Share via Email"
        >
          <i className="icon-mail text-[16px] u-color-text-secondary" />
        </a>
      </div>
    </Modal>
  );
};
