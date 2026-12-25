import { useState } from "react";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const PRESETS = [
  {
    primary: "#187F65",
    accent: "#F59E0B",
    background: "#FFFFFF",
    text: "#111827",
  },
  {
    primary: "#2563EB",
    accent: "#7C3AED",
    background: "#FFFFFF",
    text: "#111827",
  },
  {
    primary: "#DB2777",
    accent: "#F97316",
    background: "#FFFFFF",
    text: "#111827",
  },
  {
    primary: "#0891B2",
    accent: "#0D9488",
    background: "#FFFFFF",
    text: "#111827",
  },
  {
    primary: "#57534E",
    accent: "#292524",
    background: "#FFFFFF",
    text: "#111827",
  },
];

const FIELDS = ["primary", "accent", "background", "text"] as const;
type Field = (typeof FIELDS)[number];

const ThemeCustomizer = () => {
  const [preset, setPreset] = useState(0);
  const [colors, setColors] = useState<Record<Field, string>>(PRESETS[0]);
  const [texts, setTexts] = useState<Record<Field, string>>(
    () =>
      Object.fromEntries(
        FIELDS.map((field) => [field, PRESETS[0][field].toUpperCase()]),
      ) as Record<Field, string>,
  );

  const setColor = (field: Field, value: string) => {
    setColors((current) => ({ ...current, [field]: value }));
    setTexts((current) => ({ ...current, [field]: value.toUpperCase() }));
  };
  // A typed value only reaches the picker once it is a full #rrggbb.
  const setText = (field: Field, value: string) => {
    setTexts((current) => ({ ...current, [field]: value }));
    if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
      setColors((current) => ({ ...current, [field]: value }));
    }
  };
  const applyPreset = (index: number) => {
    setPreset(index);
    FIELDS.forEach((field) => setColor(field, PRESETS[index][field]));
  };

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.storefront}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Theme Customizer
            </h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">
              Colors, fonts & layout presets
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-7 space-y-4">
            <div className="surface-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Theme Presets
                </h2>
                <button
                  type="button"
                  className="text-[11.5px] font-semibold u-color-color-primary-600"
                >
                  Browse All
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
                <button
                  type="button"
                  className={`theme-preset-btn${preset === 0 ? " is-active" : ""} rounded-lg p-2 flex flex-col items-center gap-1.5`}
                  onClick={() => applyPreset(0)}
                >
                  <span className="size-8 rounded-full bg-[linear-gradient(135deg,#187F65,#F59E0B)]" />{" "}
                  <span className="text-[10px] font-semibold">Dream</span>
                </button>{" "}
                <button
                  type="button"
                  className={`theme-preset-btn${preset === 1 ? " is-active" : ""} rounded-lg p-2 flex flex-col items-center gap-1.5`}
                  onClick={() => applyPreset(1)}
                >
                  <span className="size-8 rounded-full bg-[linear-gradient(135deg,#2563EB,#7C3AED)]" />{" "}
                  <span className="text-[10px] font-semibold">Nova</span>
                </button>{" "}
                <button
                  type="button"
                  className={`theme-preset-btn${preset === 2 ? " is-active" : ""} rounded-lg p-2 flex flex-col items-center gap-1.5`}
                  onClick={() => applyPreset(2)}
                >
                  <span className="size-8 rounded-full bg-[linear-gradient(135deg,#DB2777,#F97316)]" />{" "}
                  <span className="text-[10px] font-semibold">Bloom</span>
                </button>{" "}
                <button
                  type="button"
                  className={`theme-preset-btn${preset === 3 ? " is-active" : ""} rounded-lg p-2 flex flex-col items-center gap-1.5`}
                  onClick={() => applyPreset(3)}
                >
                  <span className="size-8 rounded-full bg-[linear-gradient(135deg,#0891B2,#0D9488)]" />{" "}
                  <span className="text-[10px] font-semibold">Lagoon</span>
                </button>{" "}
                <button
                  type="button"
                  className={`theme-preset-btn${preset === 4 ? " is-active" : ""} rounded-lg p-2 flex flex-col items-center gap-1.5`}
                  onClick={() => applyPreset(4)}
                >
                  <span className="size-8 rounded-full bg-[linear-gradient(135deg,#57534E,#292524)]" />{" "}
                  <span className="text-[10px] font-semibold">Slate</span>
                </button>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Color Palette
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    اصلی
                  </label>
                  <div className="flex items-center gap-2 mt-1.5">
                    <input
                      type="color"
                      className="size-8 rounded-lg shrink-0 p-0 border-0 cursor-pointer"
                      value={colors.primary}
                      onChange={(event) =>
                        setColor("primary", event.target.value)
                      }
                    />{" "}
                    <input
                      type="text"
                      className="w-full py-2 px-2.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      value={texts.primary}
                      onChange={(event) =>
                        setText("primary", event.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Accent
                  </label>
                  <div className="flex items-center gap-2 mt-1.5">
                    <input
                      type="color"
                      className="size-8 rounded-lg shrink-0 p-0 border-0 cursor-pointer"
                      value={colors.accent}
                      onChange={(event) =>
                        setColor("accent", event.target.value)
                      }
                    />{" "}
                    <input
                      type="text"
                      className="w-full py-2 px-2.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      value={texts.accent}
                      onChange={(event) =>
                        setText("accent", event.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Background
                  </label>
                  <div className="flex items-center gap-2 mt-1.5">
                    <input
                      type="color"
                      className="size-8 rounded-lg shrink-0 p-0 border-0 cursor-pointer"
                      value={colors.background}
                      onChange={(event) =>
                        setColor("background", event.target.value)
                      }
                    />{" "}
                    <input
                      type="text"
                      className="w-full py-2 px-2.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      value={texts.background}
                      onChange={(event) =>
                        setText("background", event.target.value)
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    Text
                  </label>
                  <div className="flex items-center gap-2 mt-1.5">
                    <input
                      type="color"
                      className="size-8 rounded-lg shrink-0 p-0 border-0 cursor-pointer"
                      value={colors.text}
                      onChange={(event) => setColor("text", event.target.value)}
                    />{" "}
                    <input
                      type="text"
                      className="w-full py-2 px-2.5 rounded-lg text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
                      value={texts.text}
                      onChange={(event) => setText("text", event.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                تایپوگرافی
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="themeCustomizer_1"
                  >
                    Heading Font
                  </label>{" "}
                  <Select
                    inputId="themeCustomizer_1"
                    options={[
                      { value: "Sora", label: "Sora" },
                      { value: "Poppins", label: "Poppins" },
                      { value: "Inter", label: "Inter" },
                    ]}
                    defaultValue={"Sora"}
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="themeCustomizer_2"
                  >
                    Body Font
                  </label>{" "}
                  <Select
                    inputId="themeCustomizer_2"
                    options={[
                      { value: "Inter", label: "Inter" },
                      { value: "Nunito Sans", label: "Nunito Sans" },
                      { value: "Roboto", label: "Roboto" },
                    ]}
                    defaultValue={"Inter"}
                  />
                </div>
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Layout
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="layout-option flex items-center gap-2.5 p-3 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="layout"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">Wide</span>
                </label>{" "}
                <label className="layout-option flex items-center gap-2.5 p-3 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="layout"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">Boxed</span>
                </label>{" "}
                <label className="layout-option flex items-center gap-2.5 p-3 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="layout"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">Full Bleed</span>
                </label>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button type="button" className="btn btn-outline !text-[12.5px]">
                Reset to Default
              </button>{" "}
              <button type="button" className="btn btn-primary !text-[12.5px]">
                <i className="icon-check text-[13px]" />
                Apply Theme
              </button>
            </div>
          </div>
          {/* ============ Live Preview ============ */}
          <div className="xl:col-span-5">
            <div className="surface-card p-5 xl:sticky xl:top-20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-[14px]">
                  Live Preview
                </h2>
                <span className="badge-soft badge-success">
                  <i className="icon-eye text-[9px]" />
                  Updates live
                </span>
              </div>
              <div className="rounded-xl overflow-hidden u-border-1px-solid-border-subtle">
                <div className="flex items-center justify-between px-3.5 py-2.5 u-background-187f65">
                  <span className="flex items-center gap-2 text-[12px] font-semibold u-color-fff">
                    <i className="icon-store text-[13px]" />
                    Dream Admin Store
                  </span>{" "}
                  <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full u-background-fff_opacity-0-5" />{" "}
                    <span className="size-2 rounded-full u-background-fff_opacity-0-5" />{" "}
                    <span className="size-2 rounded-full u-background-fff_opacity-0-5" />
                  </span>
                </div>
                <div className="p-4 bg-[#FFFFFF]">
                  <p className="font-display font-bold text-[16px] u-color-111827">
                    Welcome back, Amelia
                  </p>
                  <p className="text-[11.5px] mt-1 u-color-6b7280">
                    Here's what's happening with your store today.
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 mt-3.5">
                    <div className="rounded-lg p-3 u-background-f9fafb_border-1px-solid-e5e7eb">
                      <p className="text-[10px] u-color-6b7280">درآمد</p>
                      <p className="font-display font-bold text-[15px] u-color-111827">
                        $48.2K
                      </p>
                    </div>
                    <div className="rounded-lg p-3 u-background-f9fafb_border-1px-solid-e5e7eb">
                      <p className="text-[10px] u-color-6b7280">سفارش‌ها</p>
                      <p className="font-display font-bold text-[15px] u-color-111827">
                        1,284
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3.5">
                    <button
                      type="button"
                      className="flex-1 py-2 rounded-lg text-[12px] font-semibold bg-[#187F65] text-[#fff]"
                    >
                      Primary Action
                    </button>{" "}
                    <button
                      type="button"
                      className="flex-1 py-2 rounded-lg text-[12px] font-semibold bg-[#FFF7ED] text-[#F59E0B] border-[1px] border-solid border-[#F59E0B]"
                    >
                      Accent
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-[11px] mt-3 u-color-text-tertiary">
                This preview reflects your color, font & layout choices before
                you apply them site-wide.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ThemeCustomizer;
