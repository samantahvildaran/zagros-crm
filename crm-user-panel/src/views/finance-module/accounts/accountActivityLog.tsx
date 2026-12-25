import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const ACTION_OPTIONS = ["All Actions", "Transactions", "Edits", "System Events"].map((value) => ({
  value,
  label: value,
}));
const USER_OPTIONS = ["All Users", "Amelia Hart", "Marco Diaz", "System"].map((value) => ({ value, label: value }));

const DAYS = [
  {
    date: "Jul 20, 2026",
    items: [
      {
        icon: "badge-solid-danger icon-arrow-up-from-line",
        title: "Large debit processed",
        time: "10:24 AM",
        desc: (
          <>
            TXN-88231 · <span className="activity-item-amount">– $48,200.00</span>
          </>
        ),
        by: "Marco Diaz",
        byIcon: "icon-user",
      },
      {
        icon: "badge-solid-info icon-edit",
        title: "Status changed from Frozen to Active",
        time: "9:12 AM",
        desc: null,
        by: "Amelia Hart",
        byIcon: "icon-user",
      },
    ],
  },
  {
    date: "Jul 19, 2026",
    items: [
      {
        icon: "badge-solid-neutral icon-cpu",
        title: "Automated reconciliation completed",
        time: "11:00 PM",
        desc: "0 discrepancies found",
        by: "System",
        byIcon: "icon-cpu",
      },
    ],
  },
  {
    date: "Jul 12, 2026",
    items: [
      {
        icon: "badge-solid-primary icon-user-plus",
        title: "Signatory added: Priya Sharma",
        time: "3:40 PM",
        desc: null,
        by: "Amelia Hart",
        byIcon: "icon-user",
      },
    ],
  },
  {
    date: "Jan 4, 2022",
    items: [
      {
        icon: "badge-solid-success icon-plus",
        title: "Account created",
        time: null,
        desc: null,
        by: "Amelia Hart",
        byIcon: "icon-user",
      },
    ],
  },
];

const AccountActivityLog = () => {
  return (
    <>
      <Breadcrumb title="Account Activity" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link to={all_routes.accountDetails} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[15px]" />
            </Link>
            <div>
              <h1 className="font-display font-bold text-[19px]">Account Activity</h1>
              <p className="text-[12px] mt-0.5 text-tertiary">Operating Account · ****4821</p>
            </div>
          </div>
          <button type="button" className="btn btn-outline !text-[12.5px]">
            <i className="icon-file-down text-[13px]" />
            Export Logs
          </button>
        </div>
        <div className="surface-card p-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <Select aria-label="عملیات" options={ACTION_OPTIONS} defaultValue="All Actions" />
            <Select aria-label="User" options={USER_OPTIONS} defaultValue="All Users" />
            <button type="button" className="btn btn-outline !text-[12.5px]">
              <i className="icon-calendar text-[13px]" />
              Jul 1 – Jul 20
            </button>
          </div>
        </div>
        <div className="surface-card p-5">
          {DAYS.map((day) => (
            <div key={day.date} className="activity-day-group">
              <p className="activity-day-label">{day.date}</p>
              <div className="activity-items">
                {day.items.map((item) => (
                  <div key={item.title} className="activity-item">
                    <span className={`activity-item-icon ${item.icon.split(" ")[0]}`}>
                      <i className={item.icon.split(" ")[1]} />
                    </span>
                    <div className="activity-item-body">
                      <div className="activity-item-row">
                        <p className="activity-item-title">{item.title}</p>
                        {item.time && (
                          <span className="activity-item-time">
                            <i className="icon-clock text-[10px]" />
                            {item.time}
                          </span>
                        )}
                      </div>
                      {item.desc && <p className="activity-item-desc">{item.desc}</p>}
                      <p className="activity-item-meta">
                        <i className={`${item.byIcon} text-[10px]`} />
                        {item.by}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default AccountActivityLog;
