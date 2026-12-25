import WorkflowListPage, {
  StatusBadge,
  type WorkflowPageConfig,
  type WorkflowRow,
} from "./components/WorkflowListPage";
import flatpickr from "flatpickr";
import ImageWithBasePath from "../../components/image-with-base-path";

const ROWS: WorkflowRow[] = [
  {
    id: "APR0020",
    workflowId: "WFL0020",
    requester: "Alexander Kenn",
    avatar: "03",
    date: "11 Sep 2025",
    meta: "$450 - Travel",
    approver: "Finance Manager",
    status: "Approved",
  },
  {
    id: "APR0019",
    workflowId: "WFL0019",
    requester: "Gabriella White",
    avatar: "04",
    date: "05 Sep 2025",
    meta: "PO-0098 - $12,000",
    approver: "CFO",
    status: "Pending",
  },
  {
    id: "APR0018",
    workflowId: "WFL0018",
    requester: "Christopher Rey",
    avatar: "05",
    date: "27 Aug 2025",
    meta: "Leave - 10 days",
    approver: "HR Manager",
    status: "Rejected",
  },
  {
    id: "APR0017",
    workflowId: "WFL0017",
    requester: "Penelope Ton",
    avatar: "06",
    date: "16 Aug 2025",
    meta: "Discount 20% for Client X",
    approver: "Sales Manager",
    status: "Approved",
  },
  {
    id: "APR0016",
    workflowId: "WFL0016",
    requester: "Daniel Foster",
    avatar: "07",
    date: "25 Jul 2025",
    meta: "Timesheet - 40 hrs",
    approver: "Project Manager",
    status: "Pending",
  },
  {
    id: "APR0015",
    workflowId: "WFL0015",
    requester: "Anastasia Leton",
    avatar: "08",
    date: "12 Jul 2025",
    meta: "Asset AS-334 - Disposal",
    approver: "Asset Manager",
    status: "Rejected",
  },
  {
    id: "APR0014",
    workflowId: "WFL0014",
    requester: "Noah Bennett",
    avatar: "09",
    date: "23 Jun 2025",
    meta: "Policy Update v1.2",
    approver: "CEO",
    status: "Approved",
  },
  {
    id: "APR0013",
    workflowId: "WFL0013",
    requester: "Victoria Ellsworth",
    avatar: "10",
    date: "07 Jun 2025",
    meta: "Access: APP FINANCE - Request",
    approver: "IT Team Lead",
    status: "Pending",
  },
  {
    id: "APR0012",
    workflowId: "WFL0012",
    requester: "Noah Kensington",
    avatar: "01",
    date: "28 May 2025",
    meta: "Contract - Vendor Z (NDA pending)",
    approver: "Legal Counsel",
    status: "Rejected",
  },
  {
    id: "APR0011",
    workflowId: "WFL0011",
    requester: "Catherine Lan",
    avatar: "04",
    date: "18 May 2025",
    meta: "Exception: Missing controls",
    approver: "Compliance Officer",
    status: "Approved",
  },
];
const today = () => flatpickr.formatDate(new Date(), "d M Y");
// The signed-in user's avatar, for requesters without one.
const DEFAULT_AVATAR = "12";

const CONFIG: WorkflowPageConfig = {
  tab: "Requests",
  idPrefix: "APR",
  rows: ROWS,
  tableWidth: "min-w-[960px]",
  columns: [
    {
      header: "Workflow ID",
      className: "u-color-text-tertiary",
      render: (row) => `#${row.workflowId.replace(/^#/, "")}`,
    },
    {
      header: "Requester",
      render: (row) => (
        <div className="flex items-center gap-2">
          <ImageWithBasePath
            src={`assets/img/avatar/avatar-${row.avatar}.jpg`}
            className="size-7 rounded-full u-border-1px-solid-border-subtle"
            alt="user"
          />
          <span className="font-semibold">{row.requester}</span>
        </div>
      ),
    },
    { header: "Date", className: "u-color-text-tertiary", render: (row) => row.date },
    { header: "Amount / Meta", render: (row) => row.meta },
    { header: "Current Approver", className: "u-color-text-tertiary", render: (row) => row.approver },
    { header: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ],
  filter: {
    field: "approver",
    options: ["Dept Manager", "Finance Manager", "Procurement Officer", "CFO", "Line Manager"],
    initial: ["Dept Manager"],
    menuWidth: "w-48",
  },
  dateRange: { id: "picker", width: "w-[174px]", iconSize: "text-[13px]" },
  sortText: "requester",
  sortDate: "date",
  // High / Low by the dollar amount in Amount / Meta (0 when there is none).
  sortRank: (row) => Number(row.meta.match(/\$([\d,]+)/)?.[1].replace(/,/g, "")) || 0,
  fields: [
    { key: "workflowId", label: "Workflow ID", required: true, half: true },
    { key: "requester", label: "Requester", required: true },
    { key: "meta", label: "Amount / Meta" },
    { key: "approver", label: "Current Approver", required: true },
    { key: "status", label: "Status", required: true, kind: "select", options: ["Approved", "Pending", "Rejected"] },
  ],
  newRow: (values, rows) => ({
    date: today(),
    avatar: rows.find((row) => row.requester === values.requester)?.avatar ?? DEFAULT_AVATAR,
  }),
};

const WorkflowRequests = () => <WorkflowListPage config={CONFIG} />;

export default WorkflowRequests;
