import { useState } from "react";
import SuccessModal from "../../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../../components/modal/SuccessModal";
import {
  FlagModal,
  HandoffModal,
  TrainModal,
} from "./chatbotConversationDetailsModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import ImageWithBasePath from "../../../components/image-with-base-path";

type ConvStatus = { badge: string; icon: string; label: string };

const RESOLVED_STATUS: ConvStatus = {
  badge: "badge-success",
  icon: "icon-bot",
  label: "Resolved by AI",
};

const ChatbotConversationDetails = () => {
  const [status, setStatus] = useState<ConvStatus>(RESOLVED_STATUS);
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [trainOpen, setTrainOpen] = useState(false);
  const [flagOpen, setFlagOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  const handleExport = () =>
    setNotice({
      title: "Transcript exported",
      message: "A PDF copy of this transcript has been saved to your downloads.",
    });

  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
{/* ============ Hero (minimal chat header) ============ */}
<div className="surface-card p-4 lg:p-5 animate-rise-in">
<div className="flex flex-wrap items-center justify-between gap-4">
<div className="flex items-center gap-3">
<Link to={all_routes.chatbotConversations} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[16px]" />
</Link>
<div className="relative shrink-0">
<ImageWithBasePath src="assets/img/avatar/avatar-22.jpg" className="size-10 rounded-full object-cover" alt="Nina Torres profile photo" />
{" "}
<span className="absolute -end-0.5 -bottom-0.5 size-3 rounded-full ring-2 ring-[var(--surface-default)] u-background-color-success-500" />
</div>
<div>
<div className="flex items-center gap-2">
<h1 className="font-display font-bold text-[15.5px]">
Nina Torres
</h1>
<span className={`badge-soft ${status.badge} !text-[10px]`}>
<i className={`${status.icon} text-[9px]`} />
{status.label}
</span>
</div>
<p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
Conversation #CNV-58214 · Web Widget · Today, 10:18–10:19 AM
</p>
</div>
</div>
<div className="flex items-center gap-1.5">
<button type="button" className="header-icon-btn" data-print-page="" title="Print Transcript" aria-label="چاپ">
<i className="icon-printer text-[15px]" />
</button>
<div className="hs-dropdown [--placement:bottom-end] relative">
<button type="button" className="hs-dropdown-toggle header-icon-btn" aria-haspopup="menu" aria-expanded="false" title="عملیات" aria-label="گزینه‌های بیشتر">
<i className="icon-more-vertical text-[15px]" />
</button>
<div className="hs-dropdown-menu hs-dropdown-open:opacity-100 opacity-0 hidden transition-[opacity,margin] duration mt-2 w-56 surface-card p-1.5 z-50" role="menu" aria-orientation="vertical">
<button type="button" className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start" onClick={() => setHandoffOpen(true)}>
<i className="icon-user-round text-[14px] u-color-color-primary-600" />
Escalate to Agent
</button>
{" "}
<button type="button" className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start" onClick={() => setTrainOpen(true)}>
<i className="icon-graduation-cap text-[14px] u-color-color-primary-600" />
Add to Training Set
</button>
{" "}
<button type="button" className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start"
              onClick={handleExport}>
<i className="icon-download text-[14px] u-color-color-primary-600" />
Export as PDF
</button>
<div className="my-1 h-px u-background-border-subtle" />
<button type="button" className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium hover:bg-[var(--surface-sunken)] text-start u-color-color-danger-600" onClick={() => setFlagOpen(true)}>
<i className="icon-flag text-[14px]" />
Flag Conversation
</button>
</div>
</div>
</div>
</div>
<div className="flex flex-wrap items-center gap-2 mt-3.5 pt-3.5 u-border-top-1px-solid-border-subtle">
<span className="badge-soft badge-neutral !text-[10.5px]">
<i className="icon-clock text-[9px]" />
Duration · 1m 12s
</span>
{" "}
<span className="badge-soft badge-neutral !text-[10.5px]">
<i className="icon-message-square text-[9px]" />
Messages · 6
</span>
{" "}
<span className="badge-soft badge-success !text-[10.5px]">
<i className="icon-gauge text-[9px]" />
Bot Confidence · 96%
</span>
{" "}
<span className="badge-soft badge-neutral !text-[10.5px]">
<i className="icon-user-check text-[9px]" />
Resolution · No Handoff
</span>
{" "}
<span className="badge-soft badge-warning !text-[10.5px]">
<i className="icon-star text-[9px]" />
CSAT · 5.0
</span>
</div>
</div>
<div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
<div className="xl:col-span-8 space-y-4">
{/* Transcript */}
<div className="surface-card !p-0 overflow-hidden">
<div className="flex items-center justify-between p-5 pb-3">
<h2 className="font-display font-bold text-[14px]">
Transcript
</h2>
<span className="text-[11.5px] u-color-text-tertiary">
Bot: Aria · v4.2
</span>
</div>
<div className="px-5 pb-5 space-y-4">
<div className="flex justify-center">
<span className="text-[10.5px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full u-color-text-tertiary u-background-surface-sunken">
Conversation started · 10:18:02 AM
</span>
</div>
<div className="flex items-start gap-2.5 justify-end">
<div className="max-w-[75%]">
<div className="rounded-xl rounded-tr-sm px-3.5 py-2.5 bg-primary-solid">
<p className="text-[12.5px]">
Hi, I can't log into my account. It says my password is wrong even though I just reset it.
</p>
</div>
<p className="text-[10px] mt-1 text-end u-color-text-tertiary">
Nina Torres · 10:18:02 AM
</p>
</div>
<ImageWithBasePath src="assets/img/avatar/avatar-22.jpg" className="size-7 rounded-full shrink-0 mt-0.5" alt="Nina Torres profile photo" />
</div>
<div className="flex items-start gap-2.5">
<span className="icon-chip is-primary size-7 shrink-0 mt-0.5">
<i className="icon-bot text-[13px]" />
</span>
<div className="max-w-[75%]">
<div className="rounded-xl rounded-tl-sm px-3.5 py-2.5 bg-sunken">
<p className="text-[12.5px]">
I'm sorry to hear that, Nina. Let's fix this together. Can you confirm the email address associated with your account?
</p>
</div>
<div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
<span className="badge-soft badge-info !text-[10px] !py-0.5">
<i className="icon-target text-[9px]" />
Intent: login_issue
</span>
{" "}
<span className="text-[10px] u-color-text-tertiary">
98% confidence · 10:18:05 AM
</span>
</div>
</div>
</div>
<div className="flex items-start gap-2.5 justify-end">
<div className="max-w-[75%]">
<div className="rounded-xl rounded-tr-sm px-3.5 py-2.5 bg-primary-solid">
<p className="text-[12.5px]">
nina.torres@example.com
</p>
</div>
<p className="text-[10px] mt-1 text-end u-color-text-tertiary">
Nina Torres · 10:18:19 AM
</p>
</div>
<ImageWithBasePath src="assets/img/avatar/avatar-22.jpg" className="size-7 rounded-full shrink-0 mt-0.5" alt="Nina Torres profile photo" />
</div>
<div className="flex items-start gap-2.5">
<span className="icon-chip is-primary size-7 shrink-0 mt-0.5">
<i className="icon-bot text-[13px]" />
</span>
<div className="max-w-[75%]">
<div className="rounded-xl rounded-tl-sm px-3.5 py-2.5 bg-sunken">
<p className="text-[12.5px]">
Thanks! I've sent a fresh password reset link to that address — it should arrive within 2 minutes. Note that reset links expire after 15 minutes, which may be what happened last time.
</p>
</div>
<div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
<span className="badge-soft badge-info !text-[10px] !py-0.5">
<i className="icon-target text-[9px]" />
Intent: password_reset
</span>
{" "}
<span className="badge-soft badge-neutral !text-[10px] !py-0.5">
<i className="icon-tag text-[9px]" />
Entity: email
</span>
{" "}
<span className="text-[10px] u-color-text-tertiary">
95% confidence · 10:18:24 AM
</span>
</div>
</div>
</div>
<div className="flex items-start gap-2.5 justify-end">
<div className="max-w-[75%]">
<div className="rounded-xl rounded-tr-sm px-3.5 py-2.5 bg-primary-solid">
<p className="text-[12.5px]">
Got it, that worked. Thank you!
</p>
</div>
<p className="text-[10px] mt-1 text-end u-color-text-tertiary">
Nina Torres · 10:19:01 AM
</p>
</div>
<ImageWithBasePath src="assets/img/avatar/avatar-22.jpg" className="size-7 rounded-full shrink-0 mt-0.5" alt="Nina Torres profile photo" />
</div>
<div className="flex items-start gap-2.5">
<span className="icon-chip is-primary size-7 shrink-0 mt-0.5">
<i className="icon-bot text-[13px]" />
</span>
<div className="max-w-[75%]">
<div className="rounded-xl rounded-tl-sm px-3.5 py-2.5 bg-sunken">
<p className="text-[12.5px]">
Glad I could help! Is there anything else you need?
</p>
</div>
<div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
<span className="badge-soft badge-success !text-[10px] !py-0.5">
<i className="icon-check text-[9px]" />
Intent: closing
</span>
{" "}
<span className="text-[10px] u-color-text-tertiary">
99% confidence · 10:19:04 AM
</span>
</div>
</div>
</div>
<div className="flex justify-center">
<span className="text-[10.5px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full u-color-color-success-600 u-background-surface-sunken">
<i className="icon-check-circle mr-1 text-[10px]" />
Resolved by bot · 10:19:14 AM
</span>
</div>
</div>
<div className="p-4 flex items-center gap-2 u-border-top-1px-solid-border-subtle">
<input type="text" placeholder="Reply as an agent to reopen this conversation…" className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle" />
{" "}
<button type="button" className="btn btn-primary !text-[12px]" onClick={() => setHandoffOpen(true)}>
<i className="icon-send text-[12px]" />
ارسال
</button>
</div>
</div>
{/* Bot performance */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-4">
Bot Performance
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
<div>
<div className="flex items-center justify-between text-[12px] mb-1.5">
<span className="font-medium">
Intent Accuracy
</span>
<span className="font-semibold u-color-color-success-600">
97%
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden bg-sunken">
<div className="h-full rounded-full w-[97%] bg-[var(--color-success-500)]" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12px] mb-1.5">
<span className="font-medium">
Avg. Response Confidence
</span>
<span className="font-semibold u-color-color-success-600">
96%
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden bg-sunken">
<div className="h-full rounded-full w-[96%] bg-[var(--color-success-500)]" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12px] mb-1.5">
<span className="font-medium">
Knowledge Base Coverage
</span>
<span className="font-semibold u-color-color-info-600">
88%
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden bg-sunken">
<div className="h-full rounded-full u-width-88_background-color-info-500" />
</div>
</div>
<div>
<div className="flex items-center justify-between text-[12px] mb-1.5">
<span className="font-medium">
Response Latency Score
</span>
<span className="font-semibold text-[var(--color-accent-500)]">
82%
</span>
</div>
<div className="h-1.5 rounded-full overflow-hidden bg-sunken">
<div className="h-full rounded-full w-[82%] bg-[var(--color-accent-500)]" />
</div>
</div>
</div>
<div className="grid grid-cols-3 gap-3 mt-5 pt-4 u-border-top-1px-solid-border-subtle">
<div className="text-center p-3 rounded-lg u-background-surface-sunken">
<p className="text-[15px] font-display font-bold">
3
</p>
<p className="text-[10.5px] u-color-text-tertiary mt-0.5">
Bot Turns
</p>
</div>
<div className="text-center p-3 rounded-lg u-background-surface-sunken">
<p className="text-[15px] font-display font-bold">
0.9s
</p>
<p className="text-[10.5px] u-color-text-tertiary mt-0.5">
Avg. Reply Time
</p>
</div>
<div className="text-center p-3 rounded-lg u-background-surface-sunken">
<p className="text-[15px] font-display font-bold">
0
</p>
<p className="text-[10.5px] u-color-text-tertiary mt-0.5">
Fallbacks
</p>
</div>
</div>
</div>
{/* Internal agent notes */}
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[14px] mb-3">
Internal Notes
</h2>
<div className="space-y-3 mb-3">
<div className="flex items-start gap-2.5">
<ImageWithBasePath src="assets/img/avatar/avatar-12.jpg" className="size-7 rounded-full object-cover shrink-0 mt-0.5" alt="Amelia Hart profile photo" />
<div className="min-w-0 flex-1 p-2.5 rounded-lg u-background-surface-sunken">
<p className="text-[12px]">
<span className="font-semibold">
Amelia Hart
</span>
{" "}
<span className="u-color-text-tertiary">
· 8 min ago
</span>
</p>
<p className="text-[12.5px] mt-0.5">
Clean resolution, no handoff needed. Good example of a well-handled password reset flow — flagged for the training set.
</p>
</div>
</div>
</div>
<div className="flex items-center gap-2">
<input type="text" placeholder="افزودن یادداشت داخلی…" className="flex-1 py-2 px-2.5 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle" />
{" "}
<button type="button" className="btn btn-primary !text-[12px]">
افزودن
</button>
</div>
</div>
</div>
{/* Right rail */}
<div className="xl:col-span-4 space-y-4">
<div className="surface-card p-5">
<div className="flex items-center justify-between mb-3">
<h2 className="font-display font-bold text-[13px]">
مشتری
</h2>
<Link to={all_routes.customerProfile} className="text-[11px] font-semibold u-color-color-primary-600">
View Profile
</Link>
</div>
<div className="flex items-center gap-2.5">
<ImageWithBasePath src="assets/img/avatar/avatar-22.jpg" className="size-10 rounded-full object-cover" alt="Nina Torres profile photo" />
{" "}
<span className="min-w-0">
<span className="block text-[13px] font-semibold truncate">
Nina Torres
</span>
{" "}
<span className="block text-[11.5px] truncate u-color-text-tertiary">
nina.torres@example.com
</span>
</span>
</div>
<div className="mt-3 pt-3 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
<p className="flex items-center gap-2 u-color-text-tertiary">
<i className="icon-message-circle text-[12px]" />
14 previous conversations
</p>
<p className="flex items-center gap-2 u-color-text-tertiary">
<i className="icon-shopping-bag text-[12px]" />
Pro plan · Customer since Feb 2025
</p>
<p className="flex items-center gap-2 u-color-text-tertiary">
<i className="icon-globe text-[12px]" />
Web Widget · San Diego, US
</p>
</div>
<div className="flex items-center gap-2 mt-3">
<Link to={all_routes.email} className="btn btn-outline !text-[11.5px] flex-1">
<i className="icon-mail text-[12px]" />
ایمیل
</Link>
{" "}
<Link to={all_routes.chatbotConversations} className="btn btn-outline !text-[11.5px] flex-1">
<i className="icon-history text-[12px]" />
تاریخچه
</Link>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
Sentiment Timeline
</h2>
<div className="flex items-end justify-between gap-2 h-16">
<div className="flex flex-col items-center gap-1.5 flex-1">
<div className="w-full rounded-md u-background-color-warning-500 h-[55%]" />
<span className="text-[9.5px] u-color-text-tertiary">
Msg 1
</span>
</div>
<div className="flex flex-col items-center gap-1.5 flex-1">
<div className="w-full rounded-md u-background-color-info-500 h-[68%]" />
<span className="text-[9.5px] u-color-text-tertiary">
Msg 2
</span>
</div>
<div className="flex flex-col items-center gap-1.5 flex-1">
<div className="w-full rounded-md u-background-color-info-500 h-[68%]" />
<span className="text-[9.5px] u-color-text-tertiary">
Msg 3
</span>
</div>
<div className="flex flex-col items-center gap-1.5 flex-1">
<div className="w-full rounded-md u-background-color-success-500 h-[82%]" />
<span className="text-[9.5px] u-color-text-tertiary">
Msg 4
</span>
</div>
<div className="flex flex-col items-center gap-1.5 flex-1">
<div className="w-full rounded-md u-background-color-success-500 h-[96%]" />
<span className="text-[9.5px] u-color-text-tertiary">
Msg 5
</span>
</div>
<div className="flex flex-col items-center gap-1.5 flex-1">
<div className="w-full rounded-md u-background-color-success-500 h-[96%]" />
<span className="text-[9.5px] u-color-text-tertiary">
Msg 6
</span>
</div>
</div>
<p className="text-[11.5px] mt-3 pt-3 flex items-center gap-1.5 u-color-color-success-600 u-border-top-1px-solid-border-subtle">
<i className="icon-trending-up text-[12px]" />
Sentiment improved from neutral to positive
</p>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
Topics & Tags
</h2>
<div className="flex flex-wrap gap-1.5">
<span className="badge-soft badge-info">
Login Issue
</span>
{" "}
<span className="badge-soft badge-neutral">
Password Reset
</span>
{" "}
<span className="badge-soft badge-success">
Self-Serve
</span>
{" "}
<span className="badge-soft badge-neutral">
Web Widget
</span>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
Feedback
</h2>
<div className="flex items-center gap-2.5">
<span className="icon-chip is-success size-9">
<i className="icon-smile text-[16px]" />
</span>
{" "}
<span className="min-w-0">
<span className="flex items-center gap-1 text-[13px] font-semibold">
<i className="icon-star text-[12px] u-color-color-warning-500" />
5.0 / 5
</span>
{" "}
<span className="block text-[11px] u-color-text-tertiary">
“Fast and helpful!”
</span>
</span>
</div>
</div>
<div className="surface-card p-5">
<h2 className="font-display font-bold text-[13px] mb-3">
Related Conversations
</h2>
<div className="space-y-3">
<Link to={all_routes.chatbotConversationDetails} className="flex items-center gap-2.5 hover:opacity-80">
<ImageWithBasePath src="assets/img/avatar/avatar-22.jpg" className="size-8 rounded-full object-cover shrink-0" alt="Nina Torres profile photo" />
{" "}
<span className="min-w-0 flex-1">
<span className="block text-[12px] font-semibold truncate">
"Can't reset password" · 3 days ago
</span>
{" "}
<span className="block text-[10.5px] u-color-text-tertiary">
Nina Torres · Resolved
</span>
</span>
</Link>
{" "}
<Link to={all_routes.chatbotConversationDetails} className="flex items-center gap-2.5 hover:opacity-80">
<ImageWithBasePath src="assets/img/avatar/avatar-22.jpg" className="size-8 rounded-full object-cover shrink-0" alt="Nina Torres profile photo" />
{" "}
<span className="min-w-0 flex-1">
<span className="block text-[12px] font-semibold truncate">
"Billing question" · 2 weeks ago
</span>
{" "}
<span className="block text-[10.5px] u-color-text-tertiary">
Nina Torres · Resolved
</span>
</span>
</Link>
</div>
</div>
</div>
</div>
</main>

          <HandoffModal
        open={handoffOpen}
        onClose={() => setHandoffOpen(false)}
        onConfirm={() => {
          setHandoffOpen(false);
          setStatus({
            badge: "badge-warning !bg-white/15 !text-white",
            icon: "icon-user-round",
            label: "Escalated",
          });
          setNotice({
            title: "Conversation escalated",
            message: "Nina Torres has been handed off to a human agent.",
          });
        }}
      />
      <TrainModal
        open={trainOpen}
        onClose={() => setTrainOpen(false)}
        onConfirm={() => {
          setTrainOpen(false);
          setNotice({
            title: "Added to training set",
            message:
              "This conversation will be reviewed for use in future bot training.",
          });
        }}
      />
      <FlagModal
        open={flagOpen}
        onClose={() => setFlagOpen(false)}
        onConfirm={() => {
          setFlagOpen(false);
          setNotice({
            title: "Conversation flagged",
            message:
              "Conversation #CNV-58214 has been sent to the quality review queue.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
</>
  );
};

export default ChatbotConversationDetails;
