import { useState } from "react";
import Drawer from "../../../components/drawer/Drawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Modal from "../../../components/modal/Modal";
import ScrollToTop from "../../../components/scroll-to-top/ScrollToTop";
import Select from "../../../components/select/Select";

export type Employee = {
  id: string;
  name: string;
  avatar: string;
  role: string;
  department: string;
  presence: string;
  presenceClass: string;
  manager: string;
  joined: string;
  location: string;
  performance: string;
};

interface HrmDashboardModalProps {
  employee: Employee | null;
  onEmployeeClose: () => void;
  postJobOpen: boolean;
  onPostJobClose: () => void;
}

const toOptions = (labels: string[]) => labels.map((label) => ({ value: label, label }));
const departmentOptions = toOptions(["Engineering", "Design", "Sales", "Marketing", "Operations"]);
const employmentTypeOptions = toOptions(["Full-time", "Part-time", "Contract"]);
const fieldLabelClass = "text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 u-color-text-tertiary";

// Overlays for the HRM dashboard: the employee profile drawer (opened from Performance Reviews rows), the
// Post Job Opening modal and scroll-to-top.
const HrmDashboardModal = ({
  employee: selectedEmployee,
  onEmployeeClose,
  postJobOpen,
  onPostJobClose,
}: HrmDashboardModalProps) => {
  // Keep showing the last employee while the drawer slides out after closing.
  const [employee, setEmployee] = useState(selectedEmployee);
  if (selectedEmployee && selectedEmployee !== employee) setEmployee(selectedEmployee);

  return (
    <>
      {/* ============ Employee Profile Drawer ============ */}
      <Drawer
        open={!!selectedEmployee}
        onClose={onEmployeeClose}
        className="p-5 lg:p-6 overflow-y-auto scroll-thin"
        labelledBy="employeeProfileDrawerTitle"
      >
        <div className="flex items-start justify-between gap-3 mb-5">
          <h2 id="employeeProfileDrawerTitle" className="font-display font-bold text-[16px]">
            Employee Profile
          </h2>
          <button
            type="button"
            className="grid place-items-center size-8 rounded-lg hover:bg-[var(--surface-sunken)]"
            aria-label="بستن"
            onClick={onEmployeeClose}
          >
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        {employee && (
          <>
            <div className="flex items-center gap-3 mb-5">
              <ImageWithBasePath
                src={employee.avatar}
                alt={employee.name}
                className="size-14 rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <p className="font-semibold text-[14.5px] truncate">{employee.name}</p>
                <p className="text-[11.5px] u-color-text-tertiary">
                  {employee.role} · {employee.department}
                </p>
                <span className={`badge-soft ${employee.presenceClass} mt-1.5`}>
                  <i className="icon-circle text-[7px]" />
                  {employee.presence}
                </span>
              </div>
            </div>
            <ul className="space-y-2.5 text-[12.5px]">
              {[
                ["Employee ID", employee.id],
                ["Manager", employee.manager],
                ["Joined", employee.joined],
                ["Location", employee.location],
                ["Performance score", employee.performance],
              ].map(([label, value]) => (
                <li key={label} className="flex items-center justify-between">
                  <span className="u-color-text-tertiary">{label}</span>
                  <span className="font-semibold">{value}</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="flex items-center gap-2 mt-5">
          <button type="button" className="btn btn-outline !text-[12px] flex-1">
            <i className="icon-mail text-[12px]" />
            پیام
          </button>
          <button type="button" className="btn btn-primary !text-[12px] flex-1">
            <i className="icon-file-text text-[12px]" />
            Full Profile
          </button>
        </div>
      </Drawer>

      {/* ============ Post Job Opening Modal ============ */}
      <Modal
        open={postJobOpen}
        onClose={onPostJobClose}
        dialogClassName="!max-w-[420px] p-5"
        labelledBy="postJobModalTitle"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 id="postJobModalTitle" className="font-display font-bold text-[15px]">
            Post Job Opening
          </h2>
          <button type="button" className="header-icon-btn" aria-label="بستن" onClick={onPostJobClose}>
            <i className="icon-x text-[15px]" />
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label htmlFor="postJobTitle" className={fieldLabelClass}>
              Job Title
            </label>
            <input
              id="postJobTitle"
              type="text"
              placeholder="e.g. Senior Product Designer"
              className="w-full field-control"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="postJobDepartment" className={fieldLabelClass}>
                واحد
              </label>
              <Select
                inputId="postJobDepartment"
                options={departmentOptions}
                defaultValue={departmentOptions[0].value}
              />
            </div>
            <div>
              <label htmlFor="postJobEmploymentType" className={fieldLabelClass}>
                نوع همکاری
              </label>
              <Select
                inputId="postJobEmploymentType"
                options={employmentTypeOptions}
                defaultValue={employmentTypeOptions[0].value}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-5">
          <button type="button" className="btn btn-outline !text-[12.5px] flex-1 order-last ms-auto" onClick={onPostJobClose}>
            انصراف
          </button>
          <button type="button" className="btn btn-primary !text-[12.5px] flex-1" onClick={onPostJobClose}>
            Post Opening
          </button>
        </div>
      </Modal>

      <ScrollToTop />
    </>
  );
};

export default HrmDashboardModal;
