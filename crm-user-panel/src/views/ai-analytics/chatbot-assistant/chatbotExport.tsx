import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import { all_routes } from "../../../routes/all_routes";

const ChatbotExport = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex items-center gap-3">
<Link to={all_routes.chatbotConversations} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
Export Conversations
</h1>
<p className="text-[12px] mt-0.5 text-tertiary">
Download chat transcripts for review or compliance
</p>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
بازه تاریخ
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
از
</label>
<DatePicker defaultValue="21-06-2026" />
</div>
<div>
<label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
به
</label>
<DatePicker defaultValue="21-07-2026" />
</div>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Export Format
</h2>
<div className="grid grid-cols-3 gap-3 select-card-group">
<button type="button" className="select-card is-active p-4 rounded-lg text-center u-background-color-primary-50_border-1-5px-solid-color-primary" data-active-class="u-background-color-primary-50_border-1-5px-solid-color-primary" data-inactive-class="bg-sunken-transparent-border" data-icon-active-class="text-primary-600" data-icon-inactive-class="text-tertiary">
<i className="select-card-icon icon-file-json text-[20px] text-primary-600" />
{" "}
<span className="block text-[12px] font-semibold mt-2">
JSON
</span>
</button>
{" "}
<button type="button" className="select-card p-4 rounded-lg text-center bg-sunken-transparent-border" data-active-class="u-background-color-primary-50_border-1-5px-solid-color-primary" data-inactive-class="bg-sunken-transparent-border" data-icon-active-class="text-primary-600" data-icon-inactive-class="text-tertiary">
<i className="select-card-icon icon-file-spreadsheet text-[20px] text-tertiary" />
{" "}
<span className="block text-[12px] font-semibold mt-2">
CSV
</span>
</button>
{" "}
<button type="button" className="select-card p-4 rounded-lg text-center bg-sunken-transparent-border" data-active-class="u-background-color-primary-50_border-1-5px-solid-color-primary" data-inactive-class="bg-sunken-transparent-border" data-icon-active-class="text-primary-600" data-icon-inactive-class="text-tertiary">
<i className="select-card-icon icon-file-text text-[20px] text-tertiary" />
{" "}
<span className="block text-[12px] font-semibold mt-2">
PDF
</span>
</button>
</div>
</div>
<div className="flex items-center justify-end gap-2">
<Link to={all_routes.chatbotConversations} className="btn btn-outline !text-[12.5px] order-last ms-auto">
انصراف
</Link>
{" "}
<button type="button" className="btn btn-primary !text-[12.5px]">
<i className="icon-download text-[13px]" />
Export 1,842 Conversations
</button>
</div>
</main>

    </>
  );
};

export default ChatbotExport;
