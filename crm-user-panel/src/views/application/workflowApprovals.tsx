import WorkflowListPage, {
  StatusBadge,
  type WorkflowPageConfig,
  type WorkflowRow,
} from "./components/WorkflowListPage";

const ROWS: WorkflowRow[] = [
  {
    id: "WFL0020",
    module: "Finance",
    name: "Expense Approval",
    description: "Employee expense claims",
    status: "Active",
  },
  {
    id: "WFL0019",
    module: "Purchase",
    name: "Purchase Order Approval",
    description: "PO approvals by value",
    status: "Active",
  },
  {
    id: "WFL0018",
    module: "HRM",
    name: "Leave Request Approval",
    description: "Employee leave workflows",
    status: "Active",
  },
  {
    id: "WFL0017",
    module: "Sales",
    name: "Discount Approval",
    description: "Approvals for discounts >10%",
    status: "Active",
  },
  {
    id: "WFL0016",
    module: "Projects",
    name: "Timesheet Approval",
    description: "Approve project timesheets",
    status: "Active",
  },
  {
    id: "WFL0015",
    module: "Assets",
    name: "Asset Disposal",
    description: "Disposal / transfer approvals",
    status: "Active",
  },
  {
    id: "WFL0014",
    module: "Documents",
    name: "Policy Approval",
    description: "Sign-off before publish",
    status: "Active",
  },
  {
    id: "WFL0013",
    module: "IT",
    name: "Access Request Approval",
    description: "Provisioning and access grants",
    status: "Active",
  },
  {
    id: "WFL0012",
    module: "Legal",
    name: "Contract Sign off",
    description: "Legal review and sign-off of contracts",
    status: "Active",
  },
  {
    id: "WFL0011",
    module: "Compliance",
    name: "Audit Exception",
    description: "Approve audit exceptions and remediation plans",
    status: "Active",
  },
];

const CONFIG: WorkflowPageConfig = {
  tab: "Workflow",
  idPrefix: "WFL",
  rows: ROWS,
  tableWidth: "min-w-[880px]",
  columns: [
    { header: "Module", render: (row) => row.module },
    { header: "Name", className: "font-semibold", render: (row) => row.name },
    { header: "Description", className: "u-color-text-tertiary", render: (row) => row.description },
    { header: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ],
  filter: {
    field: "module",
    options: ["Finance", "Purchase", "HRM", "Sales", "Projects"],
    initial: ["Finance"],
    menuWidth: "w-48",
  },
  sortText: "name",
  fields: [
    { key: "module", label: "Module", required: true, half: true },
    { key: "name", label: "Name", required: true },
    { key: "status", label: "Status", required: true, kind: "select", options: ["Active", "Inactive"] },
    { key: "description", label: "Description", kind: "textarea" },
  ],
};

const WorkflowApprovals = () => <WorkflowListPage config={CONFIG} />;

export default WorkflowApprovals;
