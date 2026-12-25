import { useState } from "react";

const ICON_BUTTON = "header-icon-btn size-7 sm:size-10";

type CallControlsProps = {
  // The bar's wrapper classes (voice call adds a top margin).
  className: string;
  ended: boolean;
  onEnd: () => void;
};

// The call pages' control bar: mute and camera toggle, End stops the call; chat, volume, emoji and screen
// share are static.
const CallControls = ({ className, ended, onEnd }: CallControlsProps) => {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);

  return (
    <div className={className}>
      <button
        type="button"
        className={ICON_BUTTON}
        aria-label="Mute"
        aria-pressed={muted}
        onClick={() => setMuted((value) => !value)}
      >
        <i className={muted ? "icon-mic-off" : "icon-mic"} />
      </button>
      <button
        type="button"
        className={ICON_BUTTON}
        aria-label="Video"
        aria-pressed={cameraOff}
        onClick={() => setCameraOff((value) => !value)}
      >
        <i className={cameraOff ? "icon-video-off" : "icon-video"} />
      </button>
      <button type="button" className={ICON_BUTTON} aria-label="گفتگو">
        <i className="icon-message-circle" />
      </button>
      <button
        type="button"
        className="size-8 sm:size-11 rounded-full inline-flex items-center justify-center text-white cursor-pointer u-background-color-danger-600"
        aria-label="End call"
        disabled={ended}
        onClick={onEnd}
      >
        <i className="icon-phone-off" />
      </button>
      <button type="button" className={ICON_BUTTON} aria-label="حجم">
        <i className="icon-volume-2" />
      </button>
      <button type="button" className={ICON_BUTTON} aria-label="Emoji">
        <i className="icon-smile" />
      </button>
      <button type="button" className={ICON_BUTTON} aria-label="Screen share">
        <i className="icon-monitor-up" />
      </button>
    </div>
  );
};

export default CallControls;
