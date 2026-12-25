import { useState } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import type { SuccessNotice } from "../../components/modal/SuccessModal";
import { useCallTimer } from "../../hooks/useCallTimer";
import CallControls from "./components/CallControls";
import VoicecallModal from "./modals/voicecallModal";

const MENU_ITEM =
  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[12px] font-medium hover:bg-[var(--surface-sunken)]";

const VoiceCall = () => {
  const [newCallOpen, setNewCallOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const call = useCallTimer(105);

  const startCall = (callee: string) => {
    setNewCallOpen(false);
    setNotice({ title: "Calling…", message: `Starting a call with ${callee}.` });
    call.restart();
  };

  return (
    <>
      <Breadcrumb title="تماس صوتی" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display font-bold text-[21px]">تماس صوتی</h1>
          <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setNewCallOpen(true)}>
            <i className="icon-plus text-[13px]" />
            Add New
          </button>
        </div>
        {/* ============ Voice Call Panel ============ */}
        <div className="surface-card p-4 h-[calc(100vh-200px)]">
          {/* Caller bar */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 min-w-0">
              <ImageWithBasePath
                src="assets/img/avatar/avatar-04.jpg"
                className="size-10 rounded-full shrink-0 u-border-1px-solid-border-subtle"
                alt="user"
              />
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold truncate mb-0">Edward Lietz</p>
                <p className="text-[11px] mb-0 u-color-text-tertiary">+22 555 345 11</p>
              </div>
            </div>
            <div className="hs-dropdown [--placement:bottom-end] relative">
              <button
                type="button"
                className="hs-dropdown-toggle header-icon-btn !size-8"
                aria-label="منوی کشویی"
                aria-haspopup="menu"
                aria-expanded="false"
              >
                <i className="icon-more-vertical text-[15px]" />
              </button>
              <div
                className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 transition-[opacity,margin] duration hidden mt-1 w-48 surface-card !p-1.5 z-50"
                role="menu"
                aria-orientation="vertical"
              >
                <Link to="#" className={MENU_ITEM}>
                  <i className="icon-plus text-[13px]" /> Add Participant
                </Link>
                <Link to="#" className={MENU_ITEM}>
                  <i className="icon-pause-circle text-[13px]" /> Hold Call
                </Link>
                <Link to="#" className={MENU_ITEM}>
                  <i className="icon-refresh-cw text-[13px]" /> Transfer Call
                </Link>
                <Link
                  to="#"
                  className={`${MENU_ITEM} u-color-color-danger-600`}
                  onClick={(event) => {
                    event.preventDefault();
                    call.end();
                  }}
                >
                  <i className="icon-phone-off text-[13px]" /> End Call
                </Link>
              </div>
            </div>
          </div>
          {/* Voice call canvas */}
          <div className="relative rounded-md overflow-hidden flex items-center justify-center h-[calc(100vh-364px)] u-background-surface-sunken">
            {/* Caller avatar centered */}
            <div className="size-40 sm:size-48 rounded-full shadow-lg overflow-hidden bg-[var(--surface-base)] border-2 border-[var(--surface-base)]">
              <ImageWithBasePath src="assets/img/avatar/avatar-04.jpg" className="size-full object-cover" alt="user" />
            </div>
            {/* Timer below avatar */}
            <span
              className="absolute left-1/2 -translate-x-1/2 bottom-3 badge-soft badge-neutral shadow-sm"
              aria-live="polite"
            >
              {call.running ? call.label : "Call ended"}
            </span>
            {/* Self thumbnail bottom-right */}
            <div className="absolute bottom-3 right-3 size-10 sm:size-16 rounded-md overflow-hidden shadow-md border-2 border-[var(--surface-base)]">
              <ImageWithBasePath src="assets/img/avatar/avatar-05.jpg" className="size-full object-cover" alt="user" />
            </div>
          </div>
          {/* Control bar */}
          <CallControls
            className="border-t pt-4 mt-4 flex items-center justify-center gap-3 u-border-color-border-subtle"
            ended={!call.running}
            onEnd={call.end}
          />
        </div>
      </main>
      <VoicecallModal
        open={newCallOpen}
        onClose={() => setNewCallOpen(false)}
        onStart={startCall}
        notice={notice}
        onNoticeClose={() => setNotice(null)}
      />
    </>
  );
};

export default VoiceCall;
