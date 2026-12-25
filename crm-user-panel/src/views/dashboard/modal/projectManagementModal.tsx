import { useState } from "react";
import DatePicker from "../../../components/date-picker/DatePicker";
import Drawer from "../../../components/drawer/Drawer";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";
import Select from "../../../components/select/Select";

interface ProjectManagementModalProps {
  taskOpen: boolean;
  onTaskClose: () => void;
}

const fieldClass =
  "w-full px-3 py-2.5 rounded-lg text-[13px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle";
const labelClass = "block text-[11.5px] font-semibold mb-1.5";

const projectOptions = [
  "Apollo CRM",
  "Healthcare Portal",
  "ERP Migration",
  "AI Analytics",
  "Mobile Banking",
  "Website Redesign",
].map((project) => ({ value: project, label: project }));
const priorityOptions = ["High", "Medium", "Low"].map((priority) => ({ value: priority, label: priority }));

const assignees = [
  { initials: "AH", colorClass: "bg-[var(--color-primary-600)] text-[#fff]" },
  { initials: "RK", colorClass: "u-background-color-info-500_color-fff" },
  { initials: "LN", colorClass: "u-background-color-success-600_color-fff" },
  { initials: "MS", colorClass: "u-background-color-accent-500_color-fff" },
  { initials: "SF", colorClass: "u-background-color-danger-500_color-fff" },
];

// Overlays for the Project Management dashboard: the "New Task" drawer and scroll-to-top.
const ProjectManagementModal = ({ taskOpen, onTaskClose }: ProjectManagementModalProps) => {
  const [assignee, setAssignee] = useState(assignees[0].initials);

  return (
    <>
      {/* ============ Task Detail Drawer ============ */}
      <Drawer open={taskOpen} onClose={onTaskClose} labelledBy="taskDetailDrawerTitle">
        <div className="flex items-center justify-between px-5 py-4 border-b u-border-color-border-subtle">
          <h2 id="taskDetailDrawerTitle" className="font-display font-bold text-[15px]">
            New Task
          </h2>
          <button
            type="button"
            className="grid place-items-center size-8 rounded-lg hover:bg-[var(--surface-sunken)]"
            aria-label="بستن"
            onClick={onTaskClose}
          >
            <i className="icon-x text-[14px]" />
          </button>
        </div>
        <div className="p-5 space-y-4 overflow-y-auto scroll-thin">
          <div>
            <label htmlFor="newTaskTitle" className={labelClass}>
              Task title
            </label>
            <input
              id="newTaskTitle"
              type="text"
              placeholder="e.g. Fix payment webhook retry loop"
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="newTaskProject" className={labelClass}>
              Project
            </label>
            <Select inputId="newTaskProject" options={projectOptions} defaultValue={projectOptions[0].value} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="newTaskPriority" className={labelClass}>
                اولویت
              </label>
              <Select inputId="newTaskPriority" options={priorityOptions} defaultValue={priorityOptions[0].value} />
            </div>
            <div>
              <label htmlFor="newTaskDueDate" className={labelClass}>
                Due date
              </label>
              <DatePicker id="newTaskDueDate" className={fieldClass} />
            </div>
          </div>
          <div>
            <p className={labelClass}>مسئول</p>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="مسئول">
              {assignees.map((person) => {
                const selected = person.initials === assignee;
                return (
                  <button
                    key={person.initials}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setAssignee(person.initials)}
                    className={`grid place-items-center size-8 rounded-full text-[10.5px] font-bold ${person.colorClass}${
                      selected ? " ring-2 ring-offset-2 ring-[var(--color-primary-500)]" : ""
                    }`}
                  >
                    {person.initials}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <label htmlFor="newTaskDescription" className={labelClass}>
              توضیحات
            </label>
            <textarea
              id="newTaskDescription"
              rows={4}
              placeholder="Add task details…"
              className={`${fieldClass} resize-none`}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 px-5 py-4 border-t u-border-color-border-subtle">
          <button type="button" className="btn btn-primary flex-1 !text-[12.5px]">
            Create Task
          </button>
          <button type="button" className="btn btn-outline !text-[12.5px] order-last ms-auto" onClick={onTaskClose}>
            انصراف
          </button>
        </div>
      </Drawer>

      <ScrollToTop />
    </>
  );
};

export default ProjectManagementModal;
