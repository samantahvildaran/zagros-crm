import AmountInput from "../../../components/amount-input/AmountInput";
import { useState } from "react";
import Select from "../../../components/select/Select";
import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import DatePicker from "../../../components/date-picker/DatePicker";
import DraftSavedModal from "../../../components/modal/DraftSavedModal";
import { all_routes } from "../../../routes/all_routes";
import {
  INITIAL_JOURNAL_LINES,
  JOURNAL_ACCOUNT_OPTIONS,
  formatAmount,
  parseAmount,
  type JournalLineItem,
} from "./journalEntriesData";

const LINE_INPUT =
  "w-full py-1.5 px-2 rounded-md text-[12px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";

const JournalEntries = () => {
  const [entryDate, setEntryDate] = useState("21-07-2026");
  const [memo, setMemo] = useState("");
  const [lines, setLines] = useState<JournalLineItem[]>(INITIAL_JOURNAL_LINES);
  const [draftOpen, setDraftOpen] = useState(false);

  const addLine = () =>
    setLines((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((line) => line.id)) + 1,
        account: JOURNAL_ACCOUNT_OPTIONS[0],
        description: "",
        debit: "",
        credit: "",
      },
    ]);

  const removeLine = (id: number) =>
    setLines((current) => (current.length > 1 ? current.filter((line) => line.id !== id) : current));

  const updateLine = (id: number, patch: Partial<JournalLineItem>) =>
    setLines((current) => current.map((line) => (line.id === id ? { ...line, ...patch } : line)));

  const totalDebit = lines.reduce((sum, line) => sum + parseAmount(line.debit), 0);
  const totalCredit = lines.reduce((sum, line) => sum + parseAmount(line.credit), 0);
  const balanced = Math.round(totalDebit * 100) === Math.round(totalCredit * 100);

  return (
    <>
      <Breadcrumb title="New Journal Entry" />
      <main className="p-4 lg:p-6 max-w-full mx-auto w-full">
        <div className="flex items-center gap-3 mb-4">
          <Link to={all_routes.ledgerExplorer} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">New Journal Entry</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Dynamic double-entry form &middot; auto-balances as you type</p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
          <div className="surface-card p-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Entry Date
                </label>
                <DatePicker
                  dateFormat="d-m-Y"
                  value={entryDate}
                  valueFormat="d-m-Y"
                  onChange={(_dates, dateStr) => setEntryDate(dateStr)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary">
                  Memo
                </label>
                <input
                  type="text"
                  placeholder="e.g. July SaaS subscription batch"
                  className="w-full field-control"
                  value={memo}
                  onChange={(event) => setMemo(event.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="surface-card !p-0 overflow-hidden">
            <div className="p-4 flex items-center justify-between border-b u-border-color-border-subtle">
              <h2 className="font-display font-bold text-[14px]">ردیف‌های سند</h2>
              <button type="button" className="btn btn-ghost !text-[12px] !py-1.5" onClick={addLine}>
                <i className="icon-copy-plus text-[12px]" />
                Add Line
              </button>
            </div>
            <div className="overflow-x-auto scroll-thin">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="text-start text-[11px] font-semibold uppercase tracking-wide u-color-text-tertiary">
                    <th className="text-start px-4 py-2.5" scope="col">
                      حساب کاربری
                    </th>
                    <th className="text-start px-4 py-2.5" scope="col">
                      توضیحات
                    </th>
                    <th className="text-start px-4 py-2.5" scope="col">
                      بدهکار
                    </th>
                    <th className="text-start px-4 py-2.5" scope="col">
                      بستانکار
                    </th>
                    <th className="w-10" scope="col" />
                  </tr>
                </thead>
                <tbody>
                  {lines.map((line) => (
                    <tr key={line.id} className="border-t u-border-color-border-subtle">
                      <td className="p-2">
                        <Select
                          options={[
                            ...JOURNAL_ACCOUNT_OPTIONS.map((option) => ({ value: option, label: option })),
                          ]}
                          value={line.account}
                          onChange={(value) => updateLine(line.id, { account: value ?? "" })}
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          placeholder="Line memo"
                          className={LINE_INPUT}
                          value={line.description}
                          onChange={(event) => updateLine(line.id, { description: event.target.value })}
                        />
                      </td>
                      <td className="p-2">
                        <AmountInput
                          placeholder="0.00"
                          className={LINE_INPUT}
                          value={line.debit}
                          onValueChange={(rawValue) => updateLine(line.id, { debit: rawValue })}
                        />
                      </td>
                      <td className="p-2">
                        <AmountInput
                          placeholder="0.00"
                          className={LINE_INPUT}
                          value={line.credit}
                          onValueChange={(rawValue) => updateLine(line.id, { credit: rawValue })}
                        />
                      </td>
                      <td className="p-2">
                        <button
                          type="button"
                          className="header-icon-btn !size-7"
                          aria-label="Remove line"
                          onClick={() => removeLine(line.id)}
                        >
                          <i className="icon-x text-[12px]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 flex items-center justify-end gap-6 border-t u-border-color-border-subtle">
              <div className="text-[12.5px]">
                <span className="u-color-text-tertiary">Total Debit</span>{" "}
                <span className="font-bold ms-1.5">${formatAmount(totalDebit)}</span>
              </div>
              <div className="text-[12.5px]">
                <span className="u-color-text-tertiary">Total Credit</span>{" "}
                <span className="font-bold ms-1.5">${formatAmount(totalCredit)}</span>
              </div>
              {balanced && (
                <span className="badge-soft badge-success">
                  <i className="icon-check text-[10px] me-1" />
                  Balanced
                </span>
              )}
            </div>
          </div>
        </form>
      </main>

      <div className="sticky bottom-0 z-40 border-t u-background-surface-base_border-color-border-subtle">
        <div className="px-4 lg:px-6 py-4 flex items-center justify-between gap-2">
          <Link to={all_routes.ledgerExplorer} className="btn btn-outline !text-[12.5px]">
            Discard
          </Link>
          <div className="flex items-center gap-2">
            <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDraftOpen(true)}>
              ذخیره به‌عنوان پیش‌نویس
            </button>
            <Link to={all_routes.journalApproval} className="btn btn-primary !text-[12.5px]">
              <i className="icon-send text-[13px]" />
              Submit for Approval
            </Link>
          </div>
        </div>
      </div>

      <DraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        message="Your progress has been saved. You can come back and finish this entry anytime from Ledger Explorer."
        goLabel="Go to Ledger Explorer"
        goTo={all_routes.ledgerExplorer}
      />
    </>
  );
};

export default JournalEntries;
