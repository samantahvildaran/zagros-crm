import { useState } from "react";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import PublishResultModal from "../../../components/modal/PublishResultModal";
import type { PublishResult } from "../../../components/modal/PublishResultModal";
import { Link } from "react-router-dom";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const DOMAIN_PATTERN = /^([a-z0-9-]+\.)+[a-z]{2,}$/i;

const DomainAdd = () => {
  const [name, setName] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [result, setResult] = useState<PublishResult | null>(null);

  const publish = () => {
    const errors: string[] = [];
    if (!name.trim()) errors.push("Domain Name is required.");
    if (name.trim() && !DOMAIN_PATTERN.test(name.trim()))
      errors.push("Enter a valid domain, e.g. www.mystore.com.");
    setResult(
      errors.length
        ? { published: false, errors }
        : { published: true, name: name.trim() },
    );
  };

  return (
    <>
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Link
              to={all_routes.domainSettings}
              className="header-icon-btn"
              aria-label="بازگشت"
            >
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Add Domain</h1>
              <p className="text-[12px] mt-0.5 u-color-text-tertiary">
                Connect a custom domain to your storefront
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4 items-start">
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                Domain Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                    {"Domain Name "}
                    <span className="u-color-color-danger-600">*</span>
                  </label>{" "}
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. www.mystore.com"
                    className="w-full field-control"
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="domainAdd_1"
                  >
                    Redirect Target
                  </label>{" "}
                  <Select
                    inputId="domainAdd_1"
                    options={[
                      { value: "Homepage", label: "Homepage" },
                      { value: "Custom URL", label: "Custom URL" },
                      { value: "None", label: "None" },
                    ]}
                    defaultValue={"Homepage"}
                  />
                </div>
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary"
                    htmlFor="domainAdd_2"
                  >
                    Environment
                  </label>{" "}
                  <Select
                    inputId="domainAdd_2"
                    options={[
                      { value: "Production", label: "Production" },
                      { value: "Staging", label: "Staging" },
                    ]}
                    defaultValue={"Production"}
                  />
                </div>
              </div>
              <label className="flex items-center justify-between p-3 rounded-lg mt-4 u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">
                  Set as primary domain
                </span>{" "}
                <span className="relative inline-block w-9 h-5 shrink-0">
                  <input type="checkbox" className="peer sr-only" />{" "}
                  <span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-primary-600)]" />{" "}
                  <span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                </span>
              </label>{" "}
              <label className="flex items-center justify-between p-3 rounded-lg mt-2.5 u-background-surface-sunken">
                <span className="text-[12.5px] font-medium">
                  Force HTTPS / SSL
                </span>{" "}
                <span className="relative inline-block w-9 h-5 shrink-0">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    defaultChecked
                  />{" "}
                  <span className="absolute inset-0 rounded-full transition-colors duration-200 ease-in-out bg-[var(--border-default)] peer-checked:!bg-[var(--color-primary-600)]" />{" "}
                  <span className="absolute top-0.5 start-0.5 size-4 rounded-full bg-white shadow transition-transform duration-200 ease-in-out peer-checked:translate-x-full" />
                </span>
              </label>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-4">
                DNS Configuration
              </h2>
              <p className="text-[12px] mb-3 u-color-text-tertiary">
                Add these records at your domain registrar to verify ownership
                and route traffic.
              </p>
              <div className="rounded-lg overflow-hidden u-border-1px-solid-border-subtle">
                <table className="data-table w-full">
                  <thead>
                    <tr>
                      <th scope="col">نوع</th>
                      <th scope="col">نام</th>
                      <th scope="col">مقدار</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-semibold">A</td>
                      <td>@</td>
                      <td className="font-mono text-[11.5px]">76.76.21.21</td>
                    </tr>
                    <tr>
                      <td className="font-semibold">CNAME</td>
                      <td>www</td>
                      <td className="font-mono text-[11.5px]">
                        cname.dreamsadmin-store.com
                      </td>
                    </tr>
                    <tr>
                      <td className="font-semibold">TXT</td>
                      <td>@</td>
                      <td className="font-mono text-[11.5px]">
                        dreams-verify=8f2a91c
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/* Right rail */}
          <div className="space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">
                وضعیت
              </h2>
              <div className="space-y-2">
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="dmStatus"
                    className="u-accent-color-color-primary-600"
                    defaultChecked
                  />{" "}
                  <span className="text-[12.5px] font-medium">
                    Pending Verification
                  </span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="dmStatus"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">فعال</span>
                </label>{" "}
                <label className="radio-option flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer u-background-surface-sunken">
                  <input
                    type="radio"
                    name="dmStatus"
                    className="u-accent-color-color-primary-600"
                  />{" "}
                  <span className="text-[12.5px] font-medium">Disabled</span>
                </label>
              </div>
            </div>
            <div className="surface-card p-4 u-background-color-primary-50_border-color-color-primary-200">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold u-color-color-primary-700">
                <i className="icon-sparkle text-[13px]" />
                AI Suggestion
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-secondary">
                DNS changes can take up to 48 hours to propagate. We'll email
                you once verification completes.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link
            to={all_routes.domainSettings}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره به‌عنوان پیش‌نویس
            </button>{" "}
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={publish}
            >
              <i className="icon-check text-[13px]" />
              Add Domain
            </button>
          </div>
        </div>
      </div>
      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this anytime."
        goLabel="Go to Domains"
        goTo={all_routes.domainSettings}
      />
      <PublishResultModal
        result={result}
        onClose={() => setResult(null)}
        onAddAnother={() => {
          setResult(null);
          setName("");
        }}
        successTitle="Domain added"
        successMessage={(n) =>
          `"${n}" has been added and is pending DNS verification.`
        }
        failTitle="Can't add yet"
        failMessage="Please fix the following before continuing:"
        viewLabel="View Domains"
        viewTo={all_routes.domainSettings}
        addAnotherLabel="Add Another"
      />
    </>
  );
};

export default DomainAdd;
