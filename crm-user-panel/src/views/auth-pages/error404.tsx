import { Link, useNavigate } from "react-router-dom";
import { useBodyClass } from "../../hooks/useBodyClass";
import { all_routes } from "../../routes/all_routes";

const gridStyle = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
  backgroundSize: "44px 44px",
  maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
};

const grainStyle = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
};

const numberStyle = {
  background: "linear-gradient(180deg, #fff 0%, rgba(255,255,255,.35) 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const Error404 = () => {
  useBodyClass("bg-gray-950");
  const navigate = useNavigate();

  // React Router records the history index; idx 0 means this is the first page in the tab.
  const goBack = () => {
    const historyIndex = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (historyIndex > 0) navigate(-1);
    else navigate(all_routes.dashboard);
  };

  return (
    <div dir="rtl" className="error-page min-h-screen relative flex items-center justify-center overflow-hidden px-6 py-16 text-white">
      {/* Mesh gradient background */}
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-[#101a18]" />
      <div aria-hidden="true" className="absolute top-[-10%] start-[-10%] size-[560px] rounded-full blur-[110px] opacity-40 z-0 pointer-events-none err-mesh-1 bg-[var(--color-primary-500)]" />
      <div aria-hidden="true" className="absolute bottom-[-15%] end-[-10%] size-[520px] rounded-full blur-[110px] opacity-30 z-0 pointer-events-none err-mesh-2 bg-[var(--color-warning-500)]" />
      <div aria-hidden="true" className="absolute top-[30%] end-[15%] size-[300px] rounded-full blur-[100px] opacity-20 z-0 pointer-events-none err-mesh-1 bg-[var(--color-primary-300)] [animation-delay:2s]" />

      {/* Grid + grain */}
      <div aria-hidden="true" className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none" style={gridStyle} />
      <div aria-hidden="true" className="absolute -inset-[10%] z-0 opacity-[0.04] pointer-events-none err-grain" style={grainStyle} />

      <div className="relative z-10 w-full max-w-[640px] text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11.5px] font-semibold uppercase tracking-[0.12em] bg-white/5 border border-white/20 text-white/90 mb-8">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-warning-500 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full size-1.5 bg-warning-500" />
          </span>
          ۴۰۴ · مسیر پیدا نشد
        </div>

        <div className="err-num select-none">
          <p className="font-display font-black leading-none tracking-tighter text-[130px] sm:text-[190px]" style={numberStyle}>
            404
          </p>
          <p
            className="err-glitch-layer font-display font-black leading-none tracking-tighter text-[130px] sm:text-[190px] text-primary-400/70"
            aria-hidden="true"
          >
            404
          </p>
        </div>

        <p className="text-[13.5px] font-medium mt-3 text-white/85 leading-relaxed max-w-[440px] mx-auto">
          صفحه‌ای در این نشانی وجود ندارد؛ ممکن است تغییر نام داده، جابه‌جا شده یا از ابتدا وجود نداشته باشد.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <Link
            to={all_routes.dashboard}
            className="err-primary-action inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[13px] font-semibold transition-colors"
          >
            <i className="icon-home text-[13px]" />
            بازگشت به داشبورد
          </Link>
          <button
            type="button"
            onClick={goBack}
            className="err-secondary-action inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-[13px] font-semibold border transition-colors cursor-pointer"
          >
            <i className="icon-arrow-left text-[13px]" />
            بازگشت
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-10 text-white/80">
          <p className="text-[12px]">هنوز مشکل دارید؟</p>
          <Link to={all_routes.faq} className="text-[12px] font-semibold text-white/95 hover:text-white transition-colors">
            مرکز راهنما
          </Link>
          <span className="w-px h-3.5 bg-white/15" />
          <Link
            to={all_routes.emailCompose}
            className="text-[12px] font-semibold text-white/95 hover:text-white transition-colors"
          >
            تماس با پشتیبانی
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Error404;
