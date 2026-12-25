import { useState } from "react";
import ConfirmDeleteModal from "../../../components/modal/ConfirmDeleteModal";
import type { DeleteRequest } from "../../../components/modal/ConfirmDeleteModal";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import { apiTokens } from "./userApiTokensData";
const UserApiTokens = () => {
  const [tokens, setTokens] = useState(apiTokens);
  const [pending, setPending] = useState<DeleteRequest | null>(null);

  return (
    <><main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <Link
        to={all_routes.userProfileDetail}
        className="header-icon-btn"
        aria-label="بازگشت"
      >
        <i className="icon-arrow-left text-[15px]" />
      </Link>
      <h1 className="font-display font-bold text-[19px]">توکن‌های API</h1>
    </div>
    <button type="button" className="btn btn-primary !text-[12.5px]">
      <i className="icon-plus text-[13px]" />
      Generate Token
    </button>
  </div>
  {/* Stats */}
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Active Tokens</p>
      <p className="text-[19px] font-bold mt-0.5">3</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Requests (30d)</p>
      <p className="text-[19px] font-bold mt-0.5">12.4K</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">آخرین استفاده</p>
      <p className="text-[19px] font-bold mt-0.5">2h ago</p>
    </div>
    <div className="surface-card p-4">
      <p className="text-[11px] text-[var(--text-tertiary)]">Expiring Soon</p>
      <p className="text-[19px] font-bold mt-0.5 text-[var(--color-warning-600)]">
        1
      </p>
    </div>
  </div>
  <div className="surface-card !p-0 overflow-hidden">
    <div className="p-4 border-b border-[var(--border-subtle)]">
      <h2 className="font-display font-bold text-[14px]">
        Personal Access Tokens
      </h2>
    </div>
    <div className="overflow-x-auto scroll-thin">
      <table className="data-table w-full min-w-[700px]">
        <thead>
          <tr>
            <th scope="col">نام</th>
            <th scope="col">Token</th>
            <th scope="col">Scopes</th>
            <th scope="col">آخرین استفاده</th>
            <th className="w-10" scope="col" />
          </tr>
        </thead>
        <tbody>
          {tokens.map((apiToken) => (
            <tr key={apiToken.name}>
              <td className="font-semibold">
                {apiToken.name}
                {apiToken.note && (
                  <>
                    {" "}
                    <span className="badge-soft badge-warning !text-[9px] ms-1">
                      {apiToken.note}
                    </span>
                  </>
                )}
              </td>
              <td className="font-mono text-tertiary">{apiToken.token}</td>
              <td>
                <span className="badge-soft badge-neutral !text-[10px]">
                  {apiToken.scope}
                </span>
              </td>
              <td className="text-tertiary">{apiToken.lastUsed}</td>
              <td>
                <button
                  type="button"
                  className="header-icon-btn !size-8"
                  onClick={() =>
                    setPending({
                      title: "Delete this token?",
                      message: `Revoking "${apiToken.name}" will immediately break any integration using this token. This cannot be undone.`,
                      onConfirm: () =>
                        setTokens((current) =>
                          current.filter(
                            (existing) => existing.name !== apiToken.name,
                          ),
                        ),
                    })
                  }
                  aria-label="حذف"
                >
                  <i className="icon-trash-2 text-[13px]" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
  <div className="surface-card p-5 bg-[linear-gradient(135deg,var(--color-primary-50),var(--surface-card))]">
    <p className="text-[12.5px] font-semibold mb-1 flex items-center gap-2">
      <i className="icon-shield-alert text-[13px] text-[var(--color-primary-600)]" />
      Keep your tokens safe
    </p>
    <p className="text-[11.5px] text-[var(--text-tertiary)]">
      Treat API tokens like passwords. Never share them or commit them to
      version control. Rotate tokens periodically for better security.
    </p>
  </div>
</main>
<ConfirmDeleteModal request={pending} onClose={() => setPending(null)} />
</>
  )
}

export default UserApiTokens