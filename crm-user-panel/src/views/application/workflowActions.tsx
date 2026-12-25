import WorkflowListPage, {
  StatusBadge,
  type WorkflowPageConfig,
  type WorkflowRow,
} from "./components/WorkflowListPage";
import flatpickr from "flatpickr";

const ROWS: WorkflowRow[] = [
  {
    id: "ACT0020",
    workflowId: "WFL0020",
    actor: "Dept Manager",
    date: "11 Sep 2025",
    comment: "Looks OK - forward to Finance",
    status: "Approved",
  },
  {
    id: "ACT0019",
    workflowId: "WFL0019",
    actor: "Procurement Officer",
    date: "05 Sep 2025",
    comment: "Vendor verified",
    status: "Pending",
  },
  {
    id: "ACT0018",
    workflowId: "WFL0018",
    actor: "Line Manager",
    date: "27 Aug 2025",
    comment: "Dept - level OK",
    status: "Rejected",
  },
  {
    id: "ACT0017",
    workflowId: "WFL0017",
    actor: "HR Manager",
    date: "16 Aug 2025",
    comment: "Too long leave in quarter - end",
    status: "Approved",
  },
  {
    id: "ACT0016",
    workflowId: "WFL0016",
    actor: "Project Manager",
    date: "25 Jul 2025",
    comment: "Hours OK",
    status: "Pending",
  },
  {
    id: "ACT0015",
    workflowId: "WFL0015",
    actor: "Compliance Officer",
    date: "12 Jul 2025",
    comment: "Compliant",
    status: "Rejected",
  },
  {
    id: "ACT0014",
    workflowId: "WFL0014",
    actor: "Asset Manager",
    date: "23 Jun 2025",
    comment: "Valuation requested from vendor",
    status: "Approved",
  },
  {
    id: "ACT0013",
    workflowId: "WFL0013",
    actor: "Sales Manager",
    date: "07 Jun 2025",
    comment: "Need client approval on pricing",
    status: "Pending",
  },
  {
    id: "ACT0012",
    workflowId: "WFL0012",
    actor: "IT Team Lead",
    date: "28 May 2025",
    comment: "Access provisioned (temporary)",
    status: "Rejected",
  },
  {
    id: "ACT0011",
    workflowId: "WFL0011",
    actor: "Legal Counsel",
    date: "18 May 2025",
    comment: "Redlines added - awaiting vendor sign",
    status: "Approved",
  },
];
const today = () => flatpickr.formatDate(new Date(), "d M Y");

const CONFIG: WorkflowPageConfig = {
  tab: "Actions / Audit",
  idPrefix: "ACT",
  rows: ROWS,
  tableWidth: "min-w-[880px]",
  columns: [
    {
      header: "Workflow ID",
      className: "u-color-text-tertiary",
      render: (row) => `#${row.workflowId.replace(/^#/, "")}`,
    },
    { header: "Actor", className: "font-semibold", render: (row) => row.actor },
    { header: "Date", className: "u-color-text-tertiary", render: (row) => row.date },
    { header: "Comment", render: (row) => row.comment },
    { header: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ],
  filter: {
    field: "actor",
    options: ["Dept Manager", "Finance Manager", "Procurement Officer", "CFO", "Line Manager"],
    initial: ["Dept Manager"],
    menuWidth: "w-52",
  },
  dateRange: { width: "w-[190px]", iconSize: "text-[14px]" },
  sortText: "actor",
  sortDate: "date",
  fields: [
    { key: "workflowId", label: "Workflow ID", required: true, half: true },
    { key: "actor", label: "Actor", required: true },
    { key: "comment", label: "Comment" },
    { key: "status", label: "Status", required: true, kind: "select", options: ["Approved", "Pending", "Rejected"] },
  ],
  newRow: () => ({ date: today() }),
};

const WorkflowActions = () => <WorkflowListPage config={CONFIG} />;

export default WorkflowActions;
