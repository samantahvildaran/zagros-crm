import { useState } from "react";
import {
  CompactDraftSavedModal,
  CompactSuccessModal,
  CompactValidationModal,
} from "../../../components/modal/CompactDialogs";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";

const AssignmentAdd = () => {
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [draftOpen, setDraftOpen] = useState(false);
  const [createdOpen, setCreatedOpen] = useState(false);
  const [invalidOpen, setInvalidOpen] = useState(false);

  const publish = () => {
    if (!(title.trim() && due.trim())) {
      setInvalidOpen(true);
      return;
    }
    setCreatedOpen(true);
  };

  return (
    <>
      <main className="p-4 lg:p-6 space-y-4 w-full mx-auto pb-24 max-w-full">
        {/* ============ Header ============ */}
        <div className="flex items-center gap-3">
          <Link
            to={all_routes.assignments}
            className="header-icon-btn"
            aria-label="بازگشت"
          >
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">
              Create Assignment
            </h1>
            <p className="text-[12px] mt-0.5 text-tertiary">Grade 10-A</p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* ============ Main Form ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-4">
              <h2 className="font-display font-bold text-[14px]">
                Assignment Details
              </h2>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  {"Title "}
                  <span className="text-danger-500">*</span>
                </label>{" "}
                <input
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Quadratic Equations Problem Set"
                  className="w-full field-control"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary"
                    htmlFor="assignmentAdd_1"
                  >
                    {"Subject "}
                    <span className="text-danger-500">*</span>
                  </label>{" "}
                  <Select
                    inputId="assignmentAdd_1"
                    options={[
                      { value: "Mathematics", label: "Mathematics" },
                      { value: "Physics", label: "Physics" },
                      { value: "Chemistry", label: "Chemistry" },
                      { value: "English", label: "English" },
                    ]}
                    defaultValue={"Mathematics"}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Class
                  </label>{" "}
                  <input
                    type="text"
                    className="w-full field-control"
                    defaultValue="Grade 10-A"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    {"Due Date "}
                    <span className="text-danger-500">*</span>
                  </label>
                  <DatePicker
                    value={due}
                    onChange={(_dates, dateStr) => setDue(dateStr)}
                  />
                </div>
                <div>
                  <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                    Max Score
                  </label>{" "}
                  <input
                    type="number"
                    placeholder="100"
                    className="w-full field-control"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  Instructions
                </label>{" "}
                <textarea
                  rows={4}
                  placeholder="Describe what students need to do…"
                  className="w-full p-3 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
                />
              </div>
              <div>
                <label className="text-[11.5px] font-semibold uppercase tracking-wide mb-1.5 text-tertiary">
                  پیوست‌ها
                </label>
                <div className="flex items-center justify-center p-6 rounded-lg border-2 border-dashed text-center mt-1.5 u-border-color-border-default">
                  <div>
                    <i className="icon-cloud-upload text-[22px] text-tertiary" />
                    <p className="text-[11.5px] mt-1.5 text-tertiary">
                      Drag files here or click to browse · PDF, DOCX up to 20MB
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Right Rail ============ */}
          <div className="space-y-4">
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">نمایش</h2>
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="asgVisibility"
                  className="size-4 accent-primary"
                  defaultChecked
                />{" "}
                <span>Publish now — visible to students</span>
              </label>{" "}
              <label className="flex items-center gap-2.5 text-[12.5px]">
                <input
                  type="radio"
                  name="asgVisibility"
                  className="size-4 accent-primary"
                />{" "}
                <span>Save as draft</span>
              </label>
            </div>
            <div className="surface-card p-5 space-y-3">
              <h2 className="font-display font-bold text-[13px]">
                Submission Type
              </h2>
              <Select
                options={[
                  { value: "File Upload", label: "File Upload" },
                  { value: "Text Entry", label: "Text Entry" },
                  { value: "Online Quiz", label: "Online Quiz" },
                ]}
                defaultValue={"File Upload"}
              />
            </div>
            <div className="surface-card p-4 flex gap-2.5 u-background-color-mix-in-oklab-color-primary-500-6-surface-ra">
              <i className="icon-sparkles text-[15px] shrink-0 mt-0.5 text-primary-600" />
              <p className="text-[11.5px] text-secondary">
                Tip: Clear, specific instructions reduce follow-up questions and
                late resubmissions.
              </p>
            </div>
          </div>
        </div>
      </main>
      <div className="sticky bottom-0 z-40 border-t px-4 lg:px-6 py-3 bg-raised-border-color">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <Link
            to={all_routes.assignments}
            className="btn btn-outline !text-[12.5px] order-last ms-auto"
          >
            انصراف
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="btn btn-outline !text-[12.5px]"
              onClick={() => setDraftOpen(true)}
            >
              <i className="icon-save text-[13px]" />
              ذخیره پیش‌نویس
            </button>{" "}
            <button
              type="button"
              className="btn btn-primary !text-[12.5px]"
              onClick={publish}
            >
              <i className="icon-check text-[13px]" />
              Create Assignment
            </button>
          </div>
        </div>
      </div>
      <CompactDraftSavedModal
        open={draftOpen}
        onClose={() => setDraftOpen(false)}
        title="پیش‌نویس ذخیره شد"
        message="Your assignment draft has been saved."
      />
      <CompactSuccessModal
        open={createdOpen}
        onClose={() => setCreatedOpen(false)}
        title="Assignment Created"
        message="Students in this class can now see the assignment."
        linkLabel="Back to Assignments"
        linkTo={all_routes.assignments}
      />
      <CompactValidationModal
        open={invalidOpen}
        onClose={() => setInvalidOpen(false)}
        title="فیلدهای الزامی تکمیل نشده‌اند"
        message="Please enter a title and due date before creating this assignment."
      />
    </>
  );
};

export default AssignmentAdd;
