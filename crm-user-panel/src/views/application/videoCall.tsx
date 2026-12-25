import { useRef, useState } from "react";
import Breadcrumb from "../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../components/image-with-base-path";
import type { SuccessNotice } from "../../components/modal/SuccessModal";
import { useCallTimer } from "../../hooks/useCallTimer";
import { useFullscreen } from "../../hooks/useFullscreen";
import CallControls from "./components/CallControls";
import VideocallModal from "./modals/videocallModal";

type Participant = { name: string; avatar: string; speaking?: boolean };

const PARTICIPANTS: Participant[] = [
  { name: "Ethan Cooper", avatar: "assets/img/avatar/avatar-08.jpg" },
  { name: "Sophia Carter", avatar: "assets/img/avatar/avatar-05.jpg", speaking: true },
  { name: "Daniel Brooks", avatar: "assets/img/avatar/avatar-07.jpg" },
  { name: "Emily Hayes", avatar: "assets/img/avatar/avatar-03.jpg" },
  { name: "Olivia Bennett", avatar: "assets/img/avatar/avatar-04.jpg" },
];

const VideoCall = () => {
  const [newCallOpen, setNewCallOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const call = useCallTimer(105);
  const { isFullscreen, toggleFullscreen } = useFullscreen();
  const speakerRef = useRef<HTMLDivElement>(null);

  const startCall = (title: string, participants: string[]) => {
    setNewCallOpen(false);
    const name = title || "the video call";
    setNotice({
      title: "Calling…",
      message: participants.length ? `Starting ${name} with ${participants.join(", ")}.` : `Starting ${name}.`,
    });
    call.restart();
  };

  return (
    <>
      <Breadcrumb title="تماس تصویری" />
      <main className="p-4 lg:p-6 space-y-6 max-w-full mx-auto w-full">
        {/* ============ Page Title Area ============ */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display font-bold text-[21px]">تماس تصویری</h1>
          <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setNewCallOpen(true)}>
            <i className="icon-plus text-[13px]" />
            Add New
          </button>
        </div>
        {/* ============ Video Call Panel ============ */}
        <div className="surface-card p-4 flex flex-col gap-4 sm:h-[calc(100vh-200px)]">
          {/* Main speaker tile */}
          <div
            ref={speakerRef}
            className="relative rounded-md overflow-hidden aspect-video flex items-center justify-center sm:h-[calc(100vh-364px)] h-full"
          >
            <ImageWithBasePath
              src="assets/img/avatar/avatar-06.jpg"
              alt="Rachael Thomas"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.35)_100%)]" />
            {/* Top-left badges */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="badge-soft badge-neutral shadow-sm">Rachael Thomas</span>
              <span className="badge-soft badge-neutral shadow-sm" aria-live="polite">
                {call.running ? call.label : "Call ended"}
              </span>
            </div>
            {/* Top-right fullscreen */}
            <button
              type="button"
              className="header-icon-btn absolute top-3 right-3 shadow-sm u-background-surface-base"
              aria-label={isFullscreen ? "Exit fullscreen" : "Expand"}
              aria-pressed={isFullscreen}
              onClick={() => speakerRef.current && toggleFullscreen(speakerRef.current)}
            >
              <i className={isFullscreen ? "icon-minimize-2" : "icon-maximize"} />
            </button>
          </div>
          {/* Participant strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-5 gap-3">
            {PARTICIPANTS.map((participant) => (
              <div
                key={participant.name}
                className="relative lg:aspect-4/2 aspect-[4/3] rounded-md overflow-hidden flex items-center justify-center"
              >
                <ImageWithBasePath
                  src={participant.avatar}
                  alt={participant.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/10" />
                {participant.speaking && (
                  <span className="absolute top-2 left-2 size-6 rounded-full bg-white/90 flex items-center justify-center">
                    <i className="icon-audio-lines u-color-color-accent-600" />
                  </span>
                )}
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 badge-soft badge-neutral !text-[11px] shadow-sm whitespace-nowrap">
                  {participant.name}
                </span>
              </div>
            ))}
          </div>
          {/* Control bar */}
          <CallControls
            className="border-t pt-4 flex items-center justify-center gap-3 u-border-color-border-subtle"
            ended={!call.running}
            onEnd={call.end}
          />
        </div>
      </main>
      <VideocallModal
        open={newCallOpen}
        onClose={() => setNewCallOpen(false)}
        onStart={startCall}
        notice={notice}
        onNoticeClose={() => setNotice(null)}
      />
    </>
  );
};

export default VideoCall;
