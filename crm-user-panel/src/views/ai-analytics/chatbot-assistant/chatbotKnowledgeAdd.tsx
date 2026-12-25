import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";



const ChatbotKnowledgeAdd = () => {
  return (
    <>
  <main className="p-4 lg:p-6 w-full mx-auto max-w-full">
    <div className="flex items-center gap-3 mb-4">
      <Link
        to={all_routes.chatbotKnowledgeBase}
        className="header-icon-btn"
        aria-label="بازگشت"
      >
        <i className="icon-arrow-left text-[15px]" />
      </Link>
      <div>
        <h1 className="font-display font-bold text-[19px]">
          Add Knowledge Entry
        </h1>
        <p className="text-[12px] mt-0.5 text-tertiary">
          Teach the chatbot a new topic
        </p>
      </div>
    </div>
    <form className="space-y-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Entry Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
              عنوان
            </label>
            <input
              type="text"
              placeholder="e.g. Password Reset Process"
              className="w-full field-control"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="chatbotassistant_chatbotKnowledgeAdd_1">
              دسته‌بندی
            </label>
            <Select
              inputId="chatbotassistant_chatbotKnowledgeAdd_1"
              options={[
                { value: "Account", label: "Account" },
                { value: "Billing", label: "Billing" },
                { value: "Pricing", label: "Pricing" },
                { value: "Technical", label: "Technical" },
              ]}
              defaultValue="Account"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="chatbotassistant_chatbotKnowledgeAdd_2">
              اولویت
            </label>
            <Select
              inputId="chatbotassistant_chatbotKnowledgeAdd_2"
              options={[
                { value: "Normal", label: "Normal" },
                { value: "High", label: "High" },
              ]}
              defaultValue="Normal"
            />
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Answer Content
        </h2>
        <textarea
          rows={6}
          placeholder="Write the response the chatbot should give for this topic…"
          className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
          defaultValue=""
        />
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Trigger Phrases
        </h2>
        <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-lg border u-border-color-border-subtle">
          <span className="badge-soft badge-primary">
            forgot password <i className="icon-x text-[9px] ms-1" />
          </span>
          <span className="badge-soft badge-primary">
            reset my password <i className="icon-x text-[9px] ms-1" />
          </span>
          <input
            type="text"
            placeholder="Add phrase…"
            className="text-[12px] outline-none bg-transparent w-32"
          />
        </div>
      </div>
    </form>
  </main>
  <div className="sticky bottom-0 z-40 border-t bg-raised-border-color">
    <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
      <Link
        to={all_routes.chatbotKnowledgeBase}
        className="btn btn-outline !text-[12.5px] order-last ms-auto"
      >
        انصراف
      </Link>
      <button type="button" className="btn btn-primary !text-[12.5px]">
        <i className="icon-plus text-[13px]" />
        Add Entry
      </button>
    </div>
  </div>
</>

  )
}

export default ChatbotKnowledgeAdd