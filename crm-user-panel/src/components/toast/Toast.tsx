// Pair with useToast.
const Toast = ({ message }: { message: string | null }) => (
  <div
    role="status"
    aria-live="polite"
    className={`${message ? "" : "hidden "}fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-lg text-[12.5px] font-semibold u-background-surface-elevated-1f2421_color-fff_box-shadow-0-8p`}
  >
    {message}
  </div>
);

export default Toast;
