import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const FeatureFlagAdd = () => {
  const [name, setName] = useState("");
  const [key, setKey] = useState("");
  const [keyTouched, setKeyTouched] = useState(false);
  const [rollout, setRollout] = useState(25);
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!name.trim()) errors.push("Flag Name is required.");
    if (!key.trim()) errors.push("Flag Key is required.");
    else if (!/^[a-z0-9_]+$/.test(key.trim()))
      errors.push(
        "Flag Key can only contain lowercase letters, numbers, and underscores.",
      );
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: name.trim() },
    );
  };

  return (
    <>
<main className="p-4 lg:p-6 w-full mx-auto max-w-full">
<div className="flex flex-wrap items-center justify-between gap-3 mb-4">
<div className="flex items-center gap-3">
<Link to={all_routes.featureFlags} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Add Feature Flag
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Create a new toggle to control feature rollout
</p>
</div>
</div>
</div>
<div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
<div className="space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Flag Details
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
{"Flag Name "}
<span className="u-color-color-danger-600">
*
</span>
</label>
{" "}
<input
  type="text"
  placeholder="e.g. New Checkout Flow"
  className="w-full field-control"
  value={name}
  onChange={(event) => {
    const nextName = event.target.value;
    setName(nextName);
    if (!keyTouched) {
      setKey(
        nextName
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "_")
          .replace(/^_+|_+$/g, ""),
      );
    }
  }}
/>
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
{"Flag Key "}
<span className="u-color-color-danger-600">
*
</span>
</label>
{" "}
<input
  type="text"
  placeholder="e.g. new_checkout_flow"
  className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none font-mono u-background-surface-sunken_border-1px-solid-border-subtle"
  value={key}
  onChange={(event) => {
    setKeyTouched(true);
    setKey(event.target.value);
  }}
/>
</div>
<div className="sm:col-span-2">
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
توضیحات
</label>
{" "}
<textarea rows={3} placeholder="What does this flag control?…" className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none u-background-surface-sunken_border-1px-solid-border-subtle" />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="featureFlagAdd_1">
Environment
</label>
{" "}
<Select
  inputId="featureFlagAdd_1"
  options={[
{ value: "Production", label: "Production" },
{ value: "Staging", label: "Staging" },
{ value: "Development", label: "Development" },
  ]}
  defaultValue={"Production"}
/>
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="featureFlagAdd_2">
Target Audience
</label>
{" "}
<Select
  inputId="featureFlagAdd_2"
  options={[
{ value: "All Users", label: "All Users" },
{ value: "Internal Team", label: "Internal Team" },
{ value: "Beta Testers", label: "Beta Testers" },
{ value: "Percentage Rollout", label: "Percentage Rollout" },
  ]}
  defaultValue={"All Users"}
/>
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Rollout
</h2>
<div>
<div className="flex items-center justify-between mb-1.5">
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
Rollout Percentage
</label>
{" "}
<span className="text-[12.5px] font-semibold">{rollout}%</span>
</div>
<input
  type="range"
  min={0}
  max={100}
  className="w-full u-accent-color-color-primary-600"
  value={rollout}
  onChange={(event) => setRollout(Number(event.target.value))}
/>
</div>
<label className="flex items-center justify-between p-3 rounded-lg mt-4 u-background-surface-sunken">
<span className="text-[12.5px] font-medium">
Enable immediately after creation
</span>
{" "}
<span className="relative inline-block w-9 h-5 shrink-0">
<input type="checkbox" className="peer sr-only" />
{" "}
<span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-primary-600)]" />
{" "}
<span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
</span>
</label>
</div>
</div>
{/* Right rail */}
<div className="space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
وضعیت
</h2>
<div className="space-y-2">
<label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
<input type="radio" name="ffStatus" className="u-accent-color-color-primary-600" defaultChecked />
{" "}
<span className="text-[12.5px] font-medium">
Disabled
</span>
</label>
{" "}
<label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
<input type="radio" name="ffStatus" className="u-accent-color-color-primary-600" />
{" "}
<span className="text-[12.5px] font-medium">
فعال
</span>
</label>
{" "}
<label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
<input type="radio" name="ffStatus" className="u-accent-color-color-primary-600" />
{" "}
<span className="text-[12.5px] font-medium">
زمان‌بندی‌شده
</span>
</label>
</div>
</div>
<div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
<p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
<i className="icon-sparkle text-[13px]" />
AI Suggestion
</p>
<p className="text-[11.5px] mt-1.5 u-color-text-secondary">
Start new flags at 5-10% rollout and monitor error rates before increasing exposure.
</p>
</div>
</div>
</div>
</main>
<div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
<div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
<Link to={all_routes.featureFlags} className="btn btn-outline !text-[12.5px] order-last ms-auto">
انصراف
</Link>
<div className="flex items-center gap-2">
<button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
<i className="icon-save text-[13px]" />
ذخیره به‌عنوان پیش‌نویس
</button>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]" onClick={publish}>
<i className="icon-check text-[13px]" />
Create Flag
</button>
</div>
</div>
</div>
          <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this flag anytime."
        goLabel="Go to Flags"
        goTo={all_routes.featureFlags}
        iconClassName="u-background-color-primary-100_color-color-primary-700"
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
          setKey("");
          setKeyTouched(false);
        }}
        successTitle="Feature flag created"
        successMessage={(flagName) =>
          `"${flagName}" has been created and is ready to configure.`
        }
        failTitle="Can't create yet"
        failMessage="Please fix the following before creating this flag:"
        viewLabel="View Flags"
        viewTo={all_routes.featureFlags}
      />
</>
  );
};

export default FeatureFlagAdd;
