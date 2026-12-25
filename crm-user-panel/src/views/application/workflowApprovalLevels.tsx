import WorkflowListPage, { type WorkflowPageConfig, type WorkflowRow } from "./components/WorkflowListPage";

const ROWS: WorkflowRow[] = [
  { id: "APL0020", workflowId: "WFL0020", role: "Dept Manager", level: "1", escalation: "24 hrs" },
  { id: "APL0019", workflowId: "WFL0019", role: "Finance Manager", level: "2", escalation: "36 hrs" },
  { id: "APL0018", workflowId: "WFL0018", role: "Procurement Officer", level: "1", escalation: "48 hrs" },
  { id: "APL0017", workflowId: "WFL0017", role: "CFO", level: "2", escalation: "12 hrs" },
  { id: "APL0016", workflowId: "WFL0016", role: "Line Manager", level: "1", escalation: "24 hrs" },
  { id: "APL0015", workflowId: "WFL0015", role: "HR Manager", level: "1", escalation: "48 hrs" },
  { id: "APL0014", workflowId: "WFL0014", role: "Sales Manager", level: "2", escalation: "36 hrs" },
  { id: "APL0013", workflowId: "WFL0013", role: "Project Manager", level: "1", escalation: "12 hrs" },
  { id: "APL0012", workflowId: "WFL0012", role: "Asset Manager", level: "2", escalation: "24 hrs" },
  { id: "APL0011", workflowId: "WFL0011", role: "CFO", level: "1", escalation: "48 hrs" },
];

const CONFIG: WorkflowPageConfig = {
  tab: "Approval Levels",
  idPrefix: "APL",
  rows: ROWS,
  tableWidth: "min-w-[880px]",
  columns: [
    {
      header: "Workflow ID",
      className: "u-color-text-tertiary",
      render: (row) => `#${row.workflowId.replace(/^#/, "")}`,
    },
    { header: "Approval Role", className: "font-semibold", render: (row) => row.role },
    { header: "Level", render: (row) => row.level },
    { header: "Escalation", className: "u-color-text-tertiary", render: (row) => row.escalation },
  ],
  filter: {
    field: "role",
    options: ["Dept Manager", "Finance Manager", "Procurement Officer", "CFO", "Line Manager"],
    initial: ["Dept Manager"],
    menuWidth: "w-48",
  },
  sortText: "role",
  // High / Low by approval level.
  sortRank: (row) => Number(row.level) || 0,
  fields: [
    { key: "workflowId", label: "Workflow ID", required: true, half: true },
    { key: "role", label: "Approval Role", required: true },
    { key: "level", label: "Level", required: true, half: true },
    { key: "escalation", label: "Escalation", half: true, placeholder: "e.g. 24 hrs" },
  ],
};

const WorkflowApprovalLevels = () => <WorkflowListPage config={CONFIG} />;

export default WorkflowApprovalLevels;
