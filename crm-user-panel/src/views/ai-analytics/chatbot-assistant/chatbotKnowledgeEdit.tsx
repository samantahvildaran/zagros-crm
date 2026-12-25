import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";



const ChatbotKnowledgeEdit = () => {
  return (
    <>
  <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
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
          Edit Knowledge Entry
        </h1>
        <p className="text-[12px] mt-0.5 text-tertiary">
          Password Reset Process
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
              defaultValue="Password Reset Process"
              className="w-full field-control"
            />
          </div>
          <div>
            <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary" htmlFor="chatbotassistant_chatbotKnowledgeEdit_1">
              دسته‌بندی
            </label>
            <Select
              inputId="chatbotassistant_chatbotKnowledgeEdit_1"
              options={[
                { value: "Account", label: "Account" },
                { value: "Billing", label: "Billing" },
              ]}
              defaultValue="Account"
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
          className="w-full py-2 px-2.5 rounded-lg text-[12.5px] outline-none resize-none bg-sunken-bordered"
          defaultValue={
            'To reset your password, click "Forgot Password" on the login screen and enter your account email. A reset link will be sent that expires after 15 minutes.'
          }
        />
      </div>
      <div className="surface-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-[14px]">Usage Stats</h2>
          <span className="badge-soft badge-success">412 uses</span>
        </div>
        <p className="text-[12px] text-tertiary">
          This entry resolved 94% of matching conversations without escalation.
        </p>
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
        <i className="icon-check text-[13px]" />
        ذخیره تغییرات
      </button>
    </div>
  </div>
</>

  )
}

export default ChatbotKnowledgeEdit