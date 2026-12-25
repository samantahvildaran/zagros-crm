import { Link } from "react-router-dom";
import Breadcrumb from "../../../components/breadcrumb/breadcrumb";
import ImageWithBasePath from "../../../components/image-with-base-path";
import { all_routes } from "../../../routes/all_routes";

const STATS = [
  { label: "Customers", value: "2,140", tone: "" },
  { label: "Avg. Lifetime Value", value: "$8,420", tone: "" },
  { label: "Segment Revenue", value: "$1.80M", tone: " u-color-color-success-600" },
  { label: "30-Day Growth", value: "+4.2%", tone: " u-color-color-success-600" },
];

const CUSTOMERS = [
  { name: "Diane Whitfield", avatar: "avatar-15", value: "$4,820", orders: 42, lastOrder: "Jul 18, 2026" },
  { name: "Marcus Lee", avatar: "avatar-08", value: "$9,140", orders: 58, lastOrder: "Jul 15, 2026" },
  { name: "Priya Sharma", avatar: "avatar-03", value: "$6,280", orders: 33, lastOrder: "Jul 9, 2026" },
];

// Segment size by month; each bar carries its literal height and colour classes.
const TREND = [
  { month: "Feb", bar: "h-[58%] bg-[var(--color-primary-200)]" },
  { month: "Mar", bar: "h-[66%] bg-[var(--color-primary-200)]" },
  { month: "Apr", bar: "h-[71%] bg-[var(--color-primary-300)]" },
  { month: "May", bar: "h-[80%] bg-[var(--color-primary-300)]" },
  { month: "Jun", bar: "h-[88%] bg-[var(--color-primary-400)]" },
  { month: "Jul", bar: "u-height-100_background-color-primary-600" },
];

const CRITERIA = [
  "Lifetime value greater than $5,000",
  "At least 1 order in the last 180 days",
  "Account status is Active",
];

const DETAILS = [
  { label: "Type", value: "Dynamic" },
  { label: "Created", value: "Mar 2, 2026" },
  { label: "Created By", value: "Sofia Reyes" },
  { label: "Refresh", value: "Daily" },
];

const USED_IN = [
  { icon: "icon-mail", label: "VIP Appreciation Campaign" },
  { icon: "icon-tag", label: "Early Access Promotions" },
];

const ViewSegments = () => {
  return (
    <>
      <Breadcrumb title="مشتریان ویژه" />
      <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Link to={all_routes.customerSegments} className="header-icon-btn" aria-label="بازگشت">
              <i className="icon-arrow-left text-[16px]" />
            </Link>
            <span className="icon-chip is-success size-12 shrink-0">
              <i className="icon-crown text-[20px]" />
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-display font-bold text-[20px]">مشتریان ویژه</h1>
                <span className="badge-soft badge-success">فعال</span>
              </div>
              <p className="text-[12.5px] mt-1 u-color-text-tertiary">
                Lifetime value {">"} $5,000 · Updated Jul 24, 2026
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to={all_routes.customerExplorer} className="btn btn-outline !text-[12.5px]">
              <i className="icon-users text-[13px]" />
              View Customers
            </Link>
            <Link to={all_routes.segmentAdd} className="btn btn-primary !text-[12.5px]">
              <i className="icon-edit text-[13px]" />
              Edit Segment
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {STATS.map((stat) => (
            <div key={stat.label} className="surface-card p-4">
              <p className="text-[11px] u-color-text-tertiary">{stat.label}</p>
              <p className={`text-[19px] font-display font-bold mt-1${stat.tone}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="surface-card !p-0 overflow-hidden">
              <div className="p-5 pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-[14px]">مشتریان منطبق</h2>
                <Link to={all_routes.customerExplorer} className="text-[11.5px] font-semibold u-color-color-primary-600">
                  مشاهده همه
                </Link>
              </div>
              <div className="overflow-x-auto scroll-thin">
                <table className="data-table w-full min-w-[560px]">
                  <thead>
                    <tr>
                      <th scope="col">مشتری</th>
                      <th scope="col">ارزش طول عمر مشتری</th>
                      <th scope="col">سفارش‌ها</th>
                      <th scope="col">آخرین سفارش</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CUSTOMERS.map((customer) => (
                      <tr key={customer.name}>
                        <td>
                          <Link
                            to={all_routes.customerProfile}
                            className="flex items-center gap-2 font-semibold hover:underline u-color-color-primary-600"
                          >
                            <ImageWithBasePath
                              src={`assets/img/avatar/${customer.avatar}.jpg`}
                              className="size-7 rounded-full"
                              alt={`${customer.name} profile photo`}
                            />
                            {customer.name}
                          </Link>
                        </td>
                        <td className="font-semibold">{customer.value}</td>
                        <td className="u-color-text-tertiary">{customer.orders}</td>
                        <td className="u-color-text-tertiary">{customer.lastOrder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[14px] mb-3.5">روند اندازهٔ بخش</h2>
              <div className="flex items-end gap-2 h-32">
                {TREND.map((point) => (
                  <div key={point.month} className={`flex-1 rounded-t-md ${point.bar}`} />
                ))}
              </div>
              <div className="flex items-center justify-between text-[10.5px] mt-2 u-color-text-tertiary">
                {TREND.map((point) => (
                  <span key={point.month}>{point.month}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="xl:col-span-4 space-y-4">
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">معیارهای بخش</h2>
              <div className="space-y-2.5 text-[12.5px]">
                {CRITERIA.map((criterion) => (
                  <p key={criterion} className="flex items-center gap-2">
                    <i className="icon-check-circle text-[13px] u-color-color-success-600" />
                    {criterion}
                  </p>
                ))}
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">جزئیات</h2>
              <div className="space-y-2.5 text-[12.5px]">
                {DETAILS.map((detail) => (
                  <p key={detail.label} className="flex items-center justify-between">
                    <span className="u-color-text-tertiary">{detail.label}</span>
                    <span className="font-semibold">{detail.value}</span>
                  </p>
                ))}
              </div>
            </div>
            <div className="surface-card p-5">
              <h2 className="font-display font-bold text-[13px] mb-3">موارد استفاده</h2>
              <div className="space-y-1.5">
                {USED_IN.map((item) => (
                  <p key={item.label} className="flex items-center gap-2 text-[12.5px]">
                    <i className={`${item.icon} text-[12px] u-color-text-tertiary`} />
                    {item.label}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ViewSegments;
