import { useState } from "react";
import ConfirmDeleteModal from "../../../components/modal/ConfirmDeleteModal";
import type { DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const ModelEdit = () => {
  const [pending, setPending] = useState<DeleteRequest | null>(null);

  return (
    <>
<main className="p-4 lg:p-6 max-w-full mx-auto w-full">
<div className="flex items-center gap-3 mb-4">
<Link to={all_routes.modelDetails} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Edit Model
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Claude Sonnet 5
</p>
</div>
</div>
<form className="space-y-4">
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Model Configuration
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
Display Name
</label>
{" "}
<input type="text" className="w-full field-control" defaultValue="Claude Sonnet 5" />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
Max Tokens
</label>
{" "}
<input type="text" className="w-full field-control" defaultValue="4096" />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
دما
</label>
{" "}
<input type="text" className="w-full field-control" defaultValue="0.7" />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
Rate Limit
</label>
{" "}
<input type="text" className="w-full field-control" defaultValue="500 req/min" />
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
وضعیت
</h2>
<div className="flex items-center justify-between p-3 rounded-lg u-background-surface-sunken">
<span className="text-[12.5px] font-medium">
Model is active and accepting requests
</span>
{" "}
<label className="toggle-switch">
<input type="checkbox" defaultChecked />
<span className="toggle-track" />
<span className="toggle-thumb" />
</label>
</div>
</div>
<div className="surface-card p-5 u-border-color-color-danger-200">
<h2 className="font-display font-bold text-[14px] mb-1 u-color-color-danger-600">
Danger Zone
</h2>
<p className="text-[12px] mb-3.5 u-color-text-tertiary">
Disconnects this model from all features using it.
</p>
<button
  type="button"
  className="btn btn-outline !text-[12.5px] u-color-color-danger-600_border-color-color-danger-300"
  onClick={() =>
    setPending({
      title: "Remove Model?",
      message:
        "This will disconnect this model from all features using it. This action cannot be undone.",
      onConfirm: () => undefined,
    })
  }
>
<i className="icon-trash-2 text-[13px]" />
Remove Model
</button>
</div>
</form>
</main>
<div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
<div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
<Link to={all_routes.modelDetails} className="btn btn-outline !text-[12.5px] order-last ms-auto">
انصراف
</Link>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]">
<i className="icon-check text-[13px]" />
ذخیره تغییرات
</button>
</div>
</div>
          <ConfirmDeleteModal request={pending} onClose={() => setPending(null)} />
</>
  );
};

export default ModelEdit;
