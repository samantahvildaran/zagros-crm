import { useState } from "react";
import { Link } from "react-router-dom";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";
import { all_routes } from "../../../routes/all_routes";

export type JournalEntry = {
  id: string;
  title: string;
  time: string;
  icon: string;
  iconClass: string;
  amountLabel: string;
  amountClass: string;
  account: string;
  amount: number;
  postedBy: string;
  date: string;
  status: string;
  statusClass: string;
  source: string;
  lines: { account: string; debit?: number; credit?: number }[];
};

interface AccountingDashboardModalProps {
  entry: JournalEntry | null;
  onEntryClose: () => void;
}

const money = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const lineAmount = (value?: number) => (value === undefined ? "—" : money.format(value));

// Overlays for the Accounting dashboard: the journal entry drawer and scroll-to-top.
const AccountingDashboardModal = ({ entry: selectedEntry, onEntryClose }: AccountingDashboardModalProps) => {
  // Keep showing the last entry while the drawer slides out after closing.
  const [entry, setEntry] = useState(selectedEntry);
  if (selectedEntry && selectedEntry !== entry) setEntry(selectedEntry);

  return (
    <>
      {/* Journal Entry Detail Drawer */}
      <Drawer open={!!selectedEntry} onClose={onEntryClose} labelledBy="jeDrawerTitle">
        <div className="p-4 flex items-center justify-between border-b border-color-subtle">
          <h3 id="jeDrawerTitle" className="font-display font-bold text-[15px]">
            Journal Entry — {entry?.id}
          </h3>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onEntryClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {entry && (
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-3 text-[12.5px]">
              <div>
                <p className="text-tertiary">حساب کاربری</p>
                <p className="font-semibold mt-0.5">{entry.account}</p>
              </div>
              <div>
                <p className="text-tertiary">مبلغ</p>
                <p className="font-semibold mt-0.5">${money.format(entry.amount)}</p>
              </div>
              <div>
                <p className="text-tertiary">Posted By</p>
                <p className="font-semibold mt-0.5">{entry.postedBy}</p>
              </div>
              <div>
                <p className="text-tertiary">تاریخ</p>
                <p className="font-semibold mt-0.5">{entry.date}</p>
              </div>
              <div>
                <p className="text-tertiary">وضعیت</p>
                <p className="mt-0.5">
                  <span className={`badge-soft ${entry.statusClass}`}>{entry.status}</span>
                </p>
              </div>
              <div>
                <p className="text-tertiary">منبع</p>
                <p className="font-semibold mt-0.5">{entry.source}</p>
              </div>
            </div>
            <div>
              <p className="text-[11.5px] font-semibold mb-2 text-tertiary">ردیف‌های حسابداری</p>
              <table className="data-table w-full text-[12px]">
                <thead>
                  <tr>
                    <th scope="col">حساب کاربری</th>
                    <th className="text-right" scope="col">
                      بدهکار
                    </th>
                    <th className="text-right" scope="col">
                      بستانکار
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {entry.lines.map((line) => (
                    <tr key={line.account}>
                      <td>{line.account}</td>
                      <td className="text-right">{lineAmount(line.debit)}</td>
                      <td className="text-right">{lineAmount(line.credit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link
              to={all_routes.ledgerExplorer}
              className="btn btn-outline !text-[12.5px] w-full justify-center"
              onClick={onEntryClose}
            >
              Open Full Entry
            </Link>
          </div>
        )}
      </Drawer>
      <ScrollToTop />
    </>
  );
};

export default AccountingDashboardModal;
