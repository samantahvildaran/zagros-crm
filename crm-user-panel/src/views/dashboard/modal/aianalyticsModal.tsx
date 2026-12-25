import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";

interface AianalyticsModalProps {
  assistantOpen: boolean;
  onAssistantClose: () => void;
}

const assistantPrompts = [
  "چرا هزینه‌ها دیروز ناگهان افزایش پیدا کرد؟",
  "افت عملکرد مدل‌ها در این هفته را خلاصه کن",
  "یک راهبرد مسیریابی کم‌هزینه‌تر پیشنهاد بده",
];

// Overlays for the AI Analytics dashboard: the AI Assistant slide-over and scroll-to-top.
const AianalyticsModal = ({ assistantOpen, onAssistantClose }: AianalyticsModalProps) => {
  return (
    <>
      {/* ============ AI Assistant Panel (slide-over drawer) ============ */}
      <Drawer open={assistantOpen} onClose={onAssistantClose} labelledBy="aiAssistantTitle">
        <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle_backdrop-filter-blur-8px_backgrou">
          <div className="flex items-center gap-2">
            <span className="grid place-items-center size-8 rounded-lg u-background-linear-gradient-135deg-color-primary-600-color-ac">
              <i className="icon-sparkles text-[14px]" />
            </span>
            <h3 id="aiAssistantTitle" className="font-display font-bold text-[15px]">
              دستیار هوش مصنوعی
            </h3>
          </div>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onAssistantClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="p-4 space-y-4">
          <div className="rounded-xl p-3.5 bg-sunken-bordered">
            <p className="text-[12px] leading-relaxed text-secondary">
              درباره عملکرد مدل، ناهنجاری‌های هزینه، کیفیت پرامپت یا سلامت زیرساخت از من بپرسید؛ اطلاعات زنده این فضای کاری در دسترس من است.
            </p>
          </div>
          <div className="space-y-2">
            {assistantPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="w-full text-left px-3 py-2.5 rounded-lg text-[12.5px] font-medium hover:bg-[var(--surface-sunken)] border-subtle"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 border-t mt-auto border-color-subtle">
          <div className="relative">
            <input
              type="text"
              placeholder="پیام به دستیار هوش مصنوعی…"
              aria-label="پیام به دستیار هوش مصنوعی"
              className="w-full py-2.5 ps-3.5 pe-10 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
            />
            <button
              type="button"
              className="absolute top-1/2 -translate-y-1/2 end-2 grid place-items-center size-7 rounded-md bg-primary-solid"
              aria-label="ارسال پیام"
            >
              <i className="icon-arrow-up text-[13px]" />
            </button>
          </div>
        </div>
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default AianalyticsModal;
