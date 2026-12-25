import { useState } from "react";
import SuccessModal from "../../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../../components/modal/SuccessModal";
import { RetrainModal, RollbackModal } from "./modelDetailsModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
const ModelDetails = () => {
  const [retrainOpen, setRetrainOpen] = useState(false);
  const [rollbackOpen, setRollbackOpen] = useState(false);
  const [notice, setNotice] = useState<SuccessNotice | null>(null);

  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  {/* ============ Hero ============ */}
  <div className="surface-card p-4 lg:p-5 animate-rise-in">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.modelSettingsList}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[16px]" />
        </Link>
        <span className="icon-chip is-primary size-10 shrink-0">
          <i className="icon-cpu text-[17px]" />
        </span>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-display font-bold text-[16px] font-mono">
              claude-sonnet-5
            </h1>
            <span className="badge-soft badge-neutral !text-[10.5px] font-mono">
              v5.2.1
            </span>
            <span id="modelStatusBadge" className="badge-soft badge-success">
              <span className="size-1.5 rounded-full animate-pulse u-background-color-success-500" />
              فعال
            </span>
          </div>
          <p className="text-[11.5px] mt-0.5 u-color-text-tertiary">
            Used for Chatbot &amp; Insights · Deployed Jun 14, 2026
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn btn-outline !text-[12.5px]"
          onClick={() => setRollbackOpen(true)}
        >
          <i className="icon-history text-[13px]" />
          Rollback
        </button>
        <button
          type="button"
          className="btn btn-outline !text-[12.5px]"
          onClick={() => setRetrainOpen(true)}
        >
          <i className="icon-refresh-cw text-[13px]" />
          Retrain
        </button>
        <Link to={all_routes.modelEdit} className="btn btn-primary !text-[12.5px]">
          <i className="icon-edit text-[13px]" />
          Edit Configuration
        </Link>
      </div>
    </div>
    {/* Inline metric chips */}
    <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 u-border-top-1px-solid-border-subtle">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken">
        <i className="icon-zap text-[11px] u-color-text-tertiary" />
        12.8K req/day
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken">
        <i className="icon-clock text-[11px] u-color-text-tertiary" />
        760ms latency
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken u-color-color-success-600">
        <i className="icon-triangle-alert text-[11px]" />
        0.2% error rate
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken">
        <i className="icon-target text-[11px] u-color-text-tertiary" />
        96.4% accuracy
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken">
        <i className="icon-wallet text-[11px] u-color-text-tertiary" />
        $820 this month
      </span>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-medium u-background-surface-sunken u-color-color-primary-600">
        <i className="icon-activity text-[11px]" />
        99.97% uptime (30d)
      </span>
    </div>
  </div>
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
    <div className="xl:col-span-8 space-y-4">
      {/* Usage This Week */}
      <div className="surface-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-[14px]">
            Usage This Week
          </h2>
          <span className="badge-soft badge-success !text-[10.5px]">
            <i className="icon-arrow-up-right text-[9px]" />
            14.2% vs prior week
          </span>
        </div>
        <svg
          width="100%"
          height={160}
          viewBox="0 0 700 160"
          preserveAspectRatio="none"
        >
          <line
            x1={0}
            y1={20}
            x2={700}
            y2={20}
            className="[stroke:var(--border-subtle)] [stroke-width:1]"
          />
          <line
            x1={0}
            y1={80}
            x2={700}
            y2={80}
            className="[stroke:var(--border-subtle)] [stroke-width:1]"
          />
          <line
            x1={0}
            y1={140}
            x2={700}
            y2={140}
            className="[stroke:var(--border-subtle)] [stroke-width:1]"
          />
          <polyline
            points="0,90 100,70 200,85 300,50 400,60 500,40 600,55 700,30"
            className="[stroke:var(--color-primary-500)] [stroke-width:2.5] [fill:none]"
          />
        </svg>
      </div>
      {/* Training Metrics */}
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Training &amp; Evaluation Metrics
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <p className="text-[11px] u-color-text-tertiary">Accuracy</p>
            <p className="text-[16px] font-display font-bold mt-1">96.4%</p>
          </div>
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <p className="text-[11px] u-color-text-tertiary">Precision</p>
            <p className="text-[16px] font-display font-bold mt-1">94.8%</p>
          </div>
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <p className="text-[11px] u-color-text-tertiary">Recall</p>
            <p className="text-[16px] font-display font-bold mt-1">92.1%</p>
          </div>
          <div className="p-3 rounded-lg u-background-surface-sunken">
            <p className="text-[11px] u-color-text-tertiary">F1 Score</p>
            <p className="text-[16px] font-display font-bold mt-1">93.4%</p>
          </div>
        </div>
        <div className="mt-4 pt-4 space-y-1.5 text-[12px] u-border-top-1px-solid-border-subtle">
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Training dataset</span>
            <span className="font-semibold">2.4M labeled samples</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Validation split</span>
            <span className="font-semibold">15% hold-out</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Training duration</span>
            <span className="font-semibold">6h 42m on 8×A100</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Loss (final)</span>
            <span className="font-semibold">0.0412</span>
          </div>
        </div>
      </div>
      {/* Feature Importance */}
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Feature Importance
        </h2>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="font-medium">Conversation context length</span>
              <span className="font-semibold">28%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[28%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="font-medium">User intent embedding</span>
              <span className="font-semibold">22%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[22%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="font-medium">Historical resolution rate</span>
              <span className="font-semibold">18%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[18%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="font-medium">Response latency signal</span>
              <span className="font-semibold">14%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[14%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="font-medium">Sentiment score</span>
              <span className="font-semibold">11%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[11%]" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="font-medium">Time of day</span>
              <span className="font-semibold">7%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden u-background-surface-sunken">
              <div className="h-full rounded-full u-background-color-primary-500 w-[7%]" />
            </div>
          </div>
        </div>
      </div>
      {/* Configuration */}
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Configuration
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div>
            <p className="text-[11px] u-color-text-tertiary">Max Tokens</p>
            <p className="text-[13px] font-semibold mt-0.5">4,096</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">دما</p>
            <p className="text-[13px] font-semibold mt-0.5">0.7</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">Rate Limit</p>
            <p className="text-[13px] font-semibold mt-0.5">500 req/min</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">Context Window</p>
            <p className="text-[13px] font-semibold mt-0.5">200K tokens</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">Top P</p>
            <p className="text-[13px] font-semibold mt-0.5">0.95</p>
          </div>
          <div>
            <p className="text-[11px] u-color-text-tertiary">Fallback Model</p>
            <p className="text-[13px] font-semibold mt-0.5">claude-haiku-4</p>
          </div>
        </div>
      </div>
      {/* Deployment History */}
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">
          Deployment History
        </h2>
        <div className="space-y-0">
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className="icon-chip is-primary size-8 shrink-0">
                <i className="icon-rocket text-[13px]" />
              </span>
              <span className="w-px flex-1 my-1 u-background-border-subtle" />
            </div>
            <div className="pb-4">
              <p className="text-[12.5px] font-medium">
                Version <span className="font-semibold">v5.2.1</span> deployed
                to production
              </p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Jun 14, 2026 · MLOps Team
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className="icon-chip is-success size-8 shrink-0">
                <i className="icon-shield-check text-[13px]" />
              </span>
              <span className="w-px flex-1 my-1 u-background-border-subtle" />
            </div>
            <div className="pb-4">
              <p className="text-[12.5px] font-medium">
                Passed validation with{" "}
                <span className="font-semibold">96.4% accuracy</span>
              </p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Jun 12, 2026 · QA Pipeline
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className="icon-chip is-info size-8 shrink-0">
                <i className="icon-flask-conical text-[13px]" />
              </span>
              <span className="w-px flex-1 my-1 u-background-border-subtle" />
            </div>
            <div className="pb-4">
              <p className="text-[12.5px] font-medium">
                Training run completed ·{" "}
                <span className="font-semibold">6h 42m</span>
              </p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Jun 09, 2026 · Training Cluster
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex flex-col items-center">
              <span className="icon-chip is-neutral size-8 shrink-0">
                <i className="icon-database text-[13px]" />
              </span>
            </div>
            <div>
              <p className="text-[12.5px] font-medium">
                Dataset frozen for <span className="font-semibold">v5.2.1</span>{" "}
                training run
              </p>
              <p className="text-[11px] mt-0.5 u-color-text-tertiary">
                Jun 02, 2026 · Data Engineering
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Right rail */}
    <div className="xl:col-span-4 space-y-4">
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[13px] mb-3">Model Card</h2>
        <div className="space-y-1.5 text-[12px]">
          <p className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-tag text-[12px]" />
            Model ID: claude-sonnet-5
          </p>
          <p className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-layers text-[12px]" />
            Type: Large Language Model
          </p>
          <p className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-building-2 text-[12px]" />
            Provider: Anthropic
          </p>
          <p className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-calendar text-[12px]" />
            Deployed: Jun 14, 2026
          </p>
          <p className="flex items-center gap-2 u-color-text-tertiary">
            <i className="icon-user text-[12px]" />
            Owner: Platform ML Team
          </p>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <button
            type="button"
            className="btn btn-outline !text-[11.5px] flex-1"
            onClick={() => setRetrainOpen(true)}
          >
            <i className="icon-refresh-cw text-[12px]" />
            Retrain
          </button>
          <button
            type="button"
            className="btn btn-outline !text-[11.5px] flex-1"
            onClick={() => setRollbackOpen(true)}
          >
            <i className="icon-history text-[12px]" />
            Rollback
          </button>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[13px] mb-3">Used By</h2>
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-primary size-8 shrink-0">
              <i className="icon-message-square text-[13px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-semibold">Chatbot</span>
              <span className="block text-[11px] u-color-text-tertiary">
                8.4K requests/day
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="icon-chip is-info size-8 shrink-0">
              <i className="icon-lightbulb text-[13px]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[12.5px] font-semibold">
                Insights Engine
              </span>
              <span className="block text-[11px] u-color-text-tertiary">
                4.4K requests/day
              </span>
            </span>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[13px] mb-3">
          تاریخچه نسخه‌ها
        </h2>
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold">
              v5.2.1{" "}
              <span className="badge-soft badge-success ms-1">فعلی</span>
            </span>
            <span className="u-color-text-tertiary">Jun 14</span>
          </div>
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold u-color-text-secondary">v5.2.0</span>
            <span className="u-color-text-tertiary">May 02</span>
          </div>
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-semibold u-color-text-secondary">v5.1.4</span>
            <span className="u-color-text-tertiary">Mar 18</span>
          </div>
        </div>
      </div>
      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[13px] mb-3">
          Cost Breakdown
        </h2>
        <div className="space-y-2 text-[12.5px]">
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Input tokens</span>
            <span className="font-semibold">$460.00</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Output tokens</span>
            <span className="font-semibold">$310.00</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="u-color-text-tertiary">Fine-tuning</span>
            <span className="font-semibold">$50.00</span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t text-[14px] font-bold u-border-color-border-subtle">
            <span>مجموع</span>
            <span>$820.00</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>
      <RetrainModal
        open={retrainOpen}
        onClose={() => setRetrainOpen(false)}
        onConfirm={() => {
          setRetrainOpen(false);
          setNotice({
            title: "Retraining started",
            message:
              "A new training run has been queued on the 8x A100 cluster. You'll be notified when it completes.",
          });
        }}
      />
      <RollbackModal
        open={rollbackOpen}
        onClose={() => setRollbackOpen(false)}
        onConfirm={() => {
          setRollbackOpen(false);
          setNotice({
            title: "Rollback complete",
            message: "Traffic has been routed to the previous model version.",
          });
        }}
      />
      <SuccessModal notice={notice} onClose={() => setNotice(null)} />
</>
  )
}

export default ModelDetails