import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";



const ChatbotConversations = () => {
  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h1 className="font-display font-bold text-[19px]">
        Chatbot Conversations
      </h1>
      <p className="text-[12px] mt-0.5 text-tertiary">
        1,842 conversations this month
      </p>
    </div>
    <div className="flex flex-wrap items-center gap-2">
      <Link
        to={all_routes.chatbotKnowledgeBase}
        className="btn btn-outline !text-[12.5px]"
      >
        <i className="icon-book-open text-[13px]" />
        Knowledge Base
      </Link>
      <Link to={all_routes.chatbotExport} className="btn btn-outline !text-[12.5px]">
        <i className="icon-download text-[13px]" />
        خروجی
      </Link>
    </div>
  </div>
  {/* ============ Stats ============ */}
  <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-primary size-9 shrink-0">
          <i className="icon-message-circle text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">Total Chats</p>
      </div>
      <p className="text-[19px] font-display font-bold leading-none mt-2.5">
        1,842
      </p>
      <p className="text-[11px] mt-1.5 text-tertiary">this month</p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-success size-9 shrink-0">
          <i className="icon-bot text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">Resolved by AI</p>
      </div>
      <p className="text-[19px] font-display font-bold leading-none mt-2.5 text-success-600">
        78%
      </p>
      <p className="text-[11px] mt-1.5 text-tertiary">1,437 conversations</p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-warning size-9 shrink-0">
          <i className="icon-user-round text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">ارجاع‌شده</p>
      </div>
      <p className="text-[19px] font-display font-bold leading-none mt-2.5 text-warning-600">
        22%
      </p>
      <p className="text-[11px] mt-1.5 text-tertiary">405 conversations</p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-info size-9 shrink-0">
          <i className="icon-star text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">Avg. Satisfaction</p>
      </div>
      <p className="text-[19px] font-display font-bold leading-none mt-2.5">
        4.4 <span className="text-[11px] font-normal text-tertiary">/ 5</span>
      </p>
      <p className="text-[11px] mt-1.5 inline-flex items-center gap-1 text-success-600">
        <i className="icon-trending-up text-[11px]" />
        +0.2 vs last month
      </p>
    </div>
    <div className="surface-card p-4">
      <div className="flex items-center gap-2.5">
        <span className="icon-chip is-primary size-9 shrink-0">
          <i className="icon-timer text-[15px]" />
        </span>
        <p className="text-[11px] text-tertiary">Avg. Handle Time</p>
      </div>
      <p className="text-[19px] font-display font-bold leading-none mt-2.5">
        2m 40s
      </p>
      <p className="text-[11px] mt-1.5 text-tertiary">per conversation</p>
    </div>
  </div>
  <div className="surface-card p-3">
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="relative flex-1 min-w-[200px]">
        <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
        <input
          type="text"
          placeholder="جستجوی گفتگوها…"
          className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-transparent border border-[var(--border-subtle)]"
        />
      </div>
      <Select
        inputId="chatbotassistant_chatbotConversations_1"
        options={[
          { value: "All Outcomes", label: "All Outcomes" },
          { value: "Resolved", label: "Resolved" },
          { value: "Escalated", label: "Escalated" },
        ]}
        defaultValue="All Outcomes"
      />
      <Select
        inputId="chatbotassistant_chatbotConversations_2"
        options={[
          { value: "All Channels", label: "All Channels" },
          { value: "Web Widget", label: "Web Widget" },
          { value: "WhatsApp", label: "WhatsApp" },
          { value: "Email", label: "Email" },
        ]}
        defaultValue="All Channels"
      />
    </div>
  </div>
  <div className="surface-card !p-0 overflow-hidden">
    <div className="overflow-x-auto scroll-thin">
      <table className="data-table w-full min-w-[900px]">
        <thead>
          <tr>
            <th scope="col">User</th>
            <th scope="col">Last Message</th>
            <th scope="col">کانال</th>
            <th scope="col">پیام‌ها</th>
            <th scope="col">مدت</th>
            <th scope="col">CSAT</th>
            <th scope="col">Outcome</th>
            <th scope="col">Started</th>
            <th className="w-10" scope="col" />
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Link
                to={all_routes.chatbotConversationDetails}
                className="flex items-center gap-2.5 hover:underline"
              >
                <img
                  src="assets/img/avatar/avatar-22.jpg"
                  className="size-8 rounded-full"
                  alt="Nina Torres profile photo"
                />
                <span className="font-semibold">Nina Torres</span>
              </Link>
            </td>
            <td className="text-tertiary">"How do I reset my password?"</td>
            <td>
              <span className="flex items-center gap-1.5 text-tertiary">
                <i className="icon-globe text-[12px]" />
                Web Widget
              </span>
            </td>
            <td className="text-tertiary">6</td>
            <td className="text-tertiary">1m 12s</td>
            <td>
              <span className="flex items-center gap-1 font-semibold text-success-600">
                <i className="icon-star text-[11px]" />
                5.0
              </span>
            </td>
            <td>
              <span className="badge-soft badge-success">
                <i className="icon-bot text-[9px]" />
                حل‌شده
              </span>
            </td>
            <td className="text-tertiary">10 min ago</td>
            <td>
              <Link
                to={all_routes.chatbotConversationDetails}
                className="header-icon-btn !size-8"
                aria-label="مشاهده"
              >
                <i className="icon-eye text-[13px]" />
              </Link>
            </td>
          </tr>
          <tr>
            <td>
              <Link
                to={all_routes.chatbotConversationDetails}
                className="flex items-center gap-2.5 hover:underline"
              >
                <img
                  src="assets/img/avatar/avatar-29.jpg"
                  className="size-8 rounded-full"
                  alt="Tomás Rivera profile photo"
                />
                <span className="font-semibold">Tomás Rivera</span>
              </Link>
            </td>
            <td className="text-tertiary">"I need a refund on order #8821"</td>
            <td>
              <span className="flex items-center gap-1.5 text-tertiary">
                <i className="icon-message-circle text-[12px]" />
                WhatsApp
              </span>
            </td>
            <td className="text-tertiary">12</td>
            <td className="text-tertiary">6m 48s</td>
            <td>
              <span className="flex items-center gap-1 font-semibold text-warning-600">
                <i className="icon-star text-[11px]" />
                3.0
              </span>
            </td>
            <td>
              <span className="badge-soft badge-warning">
                <i className="icon-user-round text-[9px]" />
                Escalated
              </span>
            </td>
            <td className="text-tertiary">42 min ago</td>
            <td>
              <Link
                to={all_routes.chatbotConversationDetails}
                className="header-icon-btn !size-8"
                aria-label="مشاهده"
              >
                <i className="icon-eye text-[13px]" />
              </Link>
            </td>
          </tr>
          <tr>
            <td>
              <Link
                to={all_routes.chatbotConversationDetails}
                className="flex items-center gap-2.5 hover:underline"
              >
                <img
                  src="assets/img/avatar/avatar-12.jpg"
                  className="size-8 rounded-full"
                  alt="Grace Lin profile photo"
                />
                <span className="font-semibold">Grace Lin</span>
              </Link>
            </td>
            <td className="text-tertiary">
              "What's included in the Pro plan?"
            </td>
            <td>
              <span className="flex items-center gap-1.5 text-tertiary">
                <i className="icon-mail text-[12px]" />
                ایمیل
              </span>
            </td>
            <td className="text-tertiary">4</td>
            <td className="text-tertiary">0m 54s</td>
            <td>
              <span className="flex items-center gap-1 font-semibold text-success-600">
                <i className="icon-star text-[11px]" />
                4.7
              </span>
            </td>
            <td>
              <span className="badge-soft badge-success">
                <i className="icon-bot text-[9px]" />
                حل‌شده
              </span>
            </td>
            <td className="text-tertiary">1 hour ago</td>
            <td>
              <Link
                to={all_routes.chatbotConversationDetails}
                className="header-icon-btn !size-8"
                aria-label="مشاهده"
              >
                <i className="icon-eye text-[13px]" />
              </Link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</main>
</>
  )
}

export default ChatbotConversations