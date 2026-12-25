import { useState } from "react";
import ActionModal from "../../../components/modal/ActionModal";
import type { ActionRequest } from "../../../components/modal/ActionModal";
import Modal from "../../../components/modal/Modal";
import SuccessModal from "../../../components/modal/SuccessModal";
import type { SuccessNotice } from "../../../components/modal/SuccessModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import Select from "../../../components/select/Select";

const ModelApiKeys = () => {
  const [generateOpen, setGenerateOpen] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [notice, setNotice] = useState<SuccessNotice | null>(null);
  const [action, setAction] = useState<ActionRequest | null>(null);

  const generate = () => {
    const name = keyName.trim() || "New API Key";
    setGenerateOpen(false);
    setKeyName("");
    setNotice({
      title: "Key generated",
      message: `"${name}" has been created. Copy it now — it won't be shown again.`,
    });
  };

  return (
    <>
  <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <Link
          to={all_routes.modelSettingsList}
          className="header-icon-btn"
          aria-label="بازگشت"
        >
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">API Keys</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">
            Credentials used to connect to AI providers
          </p>
        </div>
      </div>
      <button
        type="button"
        className="btn btn-primary !text-[12.5px]"
        onClick={() => setGenerateOpen(true)}
      >
        <i className="icon-plus text-[13px]" />
        Generate Key
      </button>
    </div>
    <div className="flex items-center gap-2 p-3 rounded-lg text-[12px] u-background-color-warning-50_color-color-warning-700">
      <i className="icon-shield-check text-[14px]" />
      Keys are encrypted at rest and only shown once at creation time.
    </div>
    <div className="surface-card !p-0 overflow-hidden">
      <div className="overflow-x-auto scroll-thin">
        <table className="data-table w-full min-w-[800px]">
          <thead>
            <tr>
              <th scope="col">Key Name</th>
              <th scope="col">ارائه‌دهنده</th>
              <th scope="col">Key</th>
              <th scope="col">آخرین استفاده</th>
              <th scope="col">ایجادشده</th>
              <th className="w-10" scope="col" />
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="font-semibold">Production Anthropic Key</td>
              <td className="u-color-text-tertiary">Anthropic</td>
              <td className="font-mono u-color-text-tertiary">
                sk-ant-····9f2a
              </td>
              <td className="u-color-text-tertiary">2 min ago</td>
              <td className="u-color-text-tertiary">Mar 2, 2026</td>
              <td>
                <button
                  type="button"
                  className="header-icon-btn !size-8"
                  onClick={() =>
                    setAction({
                      title: "Delete this API key?",
                      message: `Any integration using "Production Anthropic Key" will immediately lose access. This cannot be undone.`,
                      icon: "icon-trash-2",
                      bg: "var(--color-danger-100)",
                      color: "var(--color-danger-700)",
                      confirmBg: "var(--color-danger-600)",
                      confirmLabel: "Delete",
                      onConfirm: () => undefined,
                    })
                  }
                  aria-label="حذف"
                >
                  <i className="icon-trash-2 text-[13px]" />
                </button>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">Staging Anthropic Key</td>
              <td className="u-color-text-tertiary">Anthropic</td>
              <td className="font-mono u-color-text-tertiary">
                sk-ant-····3d81
              </td>
              <td className="u-color-text-tertiary">3 days ago</td>
              <td className="u-color-text-tertiary">Jan 14, 2026</td>
              <td>
                <button
                  type="button"
                  className="header-icon-btn !size-8"
                  onClick={() =>
                    setAction({
                      title: "Delete this API key?",
                      message: `Any integration using "Staging Anthropic Key" will immediately lose access. This cannot be undone.`,
                      icon: "icon-trash-2",
                      bg: "var(--color-danger-100)",
                      color: "var(--color-danger-700)",
                      confirmBg: "var(--color-danger-600)",
                      confirmLabel: "Delete",
                      onConfirm: () => undefined,
                    })
                  }
                  aria-label="حذف"
                >
                  <i className="icon-trash-2 text-[13px]" />
                </button>
              </td>
            </tr>
            <tr>
              <td className="font-semibold">Forecast Engine Key</td>
              <td className="u-color-text-tertiary">سفارشی</td>
              <td className="font-mono u-color-text-tertiary">fk-····7b19</td>
              <td className="u-color-text-tertiary">1 hour ago</td>
              <td className="u-color-text-tertiary">Nov 30, 2025</td>
              <td>
                <button
                  type="button"
                  className="header-icon-btn !size-8"
                  onClick={() =>
                    setAction({
                      title: "Delete this API key?",
                      message: `Any integration using "Forecast Engine Key" will immediately lose access. This cannot be undone.`,
                      icon: "icon-trash-2",
                      bg: "var(--color-danger-100)",
                      color: "var(--color-danger-700)",
                      confirmBg: "var(--color-danger-600)",
                      confirmLabel: "Delete",
                      onConfirm: () => undefined,
                    })
                  }
                  aria-label="حذف"
                >
                  <i className="icon-trash-2 text-[13px]" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </main>
      <Modal
        open={generateOpen}
        onClose={() => setGenerateOpen(false)}
        dialogClassName="!max-w-[400px] p-5"
      >
  <div className="flex items-center justify-between mb-4">
    <h2 className="font-display font-bold text-[15px]">Generate API Key</h2>
    <button
      type="button"
      className="header-icon-btn"
      onClick={() => setGenerateOpen(false)}
      aria-label="بستن"
    >
      <i className="icon-x text-[16px]" />
    </button>
  </div>
  <div className="space-y-3">
    <div>
      <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
        Key Name
      </label>
      <input
        type="text"
        placeholder="e.g. Production Anthropic Key"
        value={keyName}
        onChange={(event) => setKeyName(event.target.value)}
        className="w-full field-control"
      />
    </div>
    <div>
      <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary" htmlFor="modalsettings_modelApiKeys_1">
        ارائه‌دهنده
      </label>
      <Select
        inputId="modalsettings_modelApiKeys_1"
        options={[
          { value: "Anthropic", label: "Anthropic" },
          { value: "OpenAI", label: "OpenAI" },
          { value: "Custom", label: "Custom" },
        ]}
        defaultValue="Anthropic"
      />
    </div>
  </div>
  <div className="flex items-start gap-2 p-3 rounded-lg mt-4 text-[11.5px] u-background-color-warning-50_color-color-warning-700">
    <i className="icon-shield-check text-[13px] mt-0.5 shrink-0" />
    The full key is shown only once after generation — copy it somewhere
    safe.
  </div>
  <div className="flex items-center gap-2 w-full mt-5">
    <button
      type="button"
      className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto"
      onClick={() => setGenerateOpen(false)}
    >
      انصراف
    </button>
    <button
      type="button"
      onClick={generate}
      className="btn btn-primary !text-[12.5px] flex-1"
    >
      <i className="icon-key text-[13px]" />
      Generate Key
    </button>
  </div>
      </Modal>
      <ActionModal request={action} onClose={() => setAction(null)} />
      <SuccessModal
        notice={notice}
        onClose={() => setNotice(null)}
        iconShadow={false}
      />
</>

  )
}

export default ModelApiKeys