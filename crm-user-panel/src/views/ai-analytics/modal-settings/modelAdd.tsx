import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const ModelAdd = () => {
  return (
    <>
<main className="p-4 lg:p-6 w-full mx-auto max-w-full">
<div className="flex items-center gap-3 mb-4">
<Link to={all_routes.modelSettingsList} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Add Model
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Connect a new AI model to your workspace
</p>
</div>
</div>
<form className="space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
ارائه‌دهنده
</h2>
<div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
<button type="button" className="p-3 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary">
<i className="icon-cpu text-[16px] u-color-color-primary-600" />
{" "}
<span className="block text-[11px] font-semibold mt-1.5">
Anthropic
</span>
</button>
{" "}
<button type="button" className="p-3 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-cpu text-[16px] u-color-text-tertiary" />
{" "}
<span className="block text-[11px] font-semibold mt-1.5">
OpenAI
</span>
</button>
{" "}
<button type="button" className="p-3 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-cpu text-[16px] u-color-text-tertiary" />
{" "}
<span className="block text-[11px] font-semibold mt-1.5">
Google
</span>
</button>
{" "}
<button type="button" className="p-3 rounded-lg text-center u-background-surface-sunken_border-1-5px-solid-transparent">
<i className="icon-cpu text-[16px] u-color-text-tertiary" />
{" "}
<span className="block text-[11px] font-semibold mt-1.5">
سفارشی
</span>
</button>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Model Configuration
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
Model ID
</label>
{" "}
<input type="text" placeholder="claude-sonnet-5" className="w-full field-control" />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
Display Name
</label>
{" "}
<input type="text" placeholder="Claude Sonnet 5" className="w-full field-control" />
</div>
<div className="sm:col-span-2">
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
API Key
</label>
{" "}
<input type="password" placeholder="sk-ant-…" className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none font-mono u-background-surface-sunken_border-1px-solid-border-subtle" autoComplete="new-password" />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="modelAdd_1">
Used For
</label>
{" "}
<Select
  inputId="modelAdd_1"
  options={[
{ value: "Chatbot Assistant", label: "Chatbot Assistant" },
{ value: "AI Insights", label: "AI Insights" },
{ value: "Predictions", label: "Predictions" },
  ]}
  defaultValue={"Chatbot Assistant"}
/>
</div>
</div>
</div>
</form>
</main>
<div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
<div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
<Link to={all_routes.modelSettingsList} className="btn btn-outline !text-[12.5px] order-last ms-auto">
انصراف
</Link>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]">
<i className="icon-plug text-[13px]" />
Connect Model
</button>
</div>
</div>
    </>
  );
};

export default ModelAdd;
