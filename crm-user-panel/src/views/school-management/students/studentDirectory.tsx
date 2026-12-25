import { useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../components/image-with-base-path";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { EnrollStudentModal, EnrollSuccessModal, type EnrollStudentValues } from "./studentModal";
import { STUDENTS } from "./studentsData";

const GRADE_OPTIONS = ["All Grades", "Grade 9", "Grade 10", "Grade 11", "Grade 12"].map((value) => ({
  value,
  label: value,
}));

const StudentDirectory = () => {
  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("All Grades");
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const visibleStudents = STUDENTS.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) && (grade === "All Grades" || student.grade === grade),
  );

  const enrollStudent = (values: EnrollStudentValues) => {
    setEnrollOpen(false);
    setSuccessMessage(`${values.fullName} has been enrolled in ${values.gradeSection}.`);
  };

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[19px]">Student Directory</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">1,842 students across 8 grades</p>
        </div>
        <button type="button" className="btn btn-primary !text-[12.5px]" onClick={() => setEnrollOpen(true)}>
          <i className="icon-plus text-[13px]" />
          Enroll Student
        </button>
      </div>
      <div className="surface-card p-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] u-color-text-tertiary" />
            <input
              type="text"
              placeholder="Search students…"
              className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none u-background-surface-sunken_border-1px-solid-border-subtle"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <Select aria-label="نمره" options={GRADE_OPTIONS} value={grade} onChange={(value) => setGrade(value ?? "All Grades")} />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleStudents.map((student) => (
          <div key={student.id} className="surface-card p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <Link to={all_routes.studentProfile} className="flex items-center gap-3 min-w-0">
                <ImageWithBasePath
                  src={student.avatar}
                  className="size-12 rounded-full shrink-0"
                  alt={`${student.name} profile photo`}
                />
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold truncate">{student.name}</p>
                  <p className="text-[11.5px] text-tertiary truncate">
                    {student.gradeSection} · Roll #{student.roll}
                  </p>
                </div>
              </Link>
              <span className={`badge-soft ${student.statusBadgeClass} shrink-0`}>{student.status}</span>
            </div>
            <div className="flex items-center gap-3 mt-3 pt-3 border-t u-border-color-border-subtle">
              <div className="flex-1">
                <p className={`text-[13px] font-semibold ${student.attendanceClass}`}>{student.attendance}</p>
                <p className="text-[10.5px] text-tertiary">حضور و غیاب</p>
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-semibold">{student.gradeAvg}</p>
                <p className="text-[10.5px] text-tertiary">Grade Avg</p>
              </div>
              <div className="flex-1">
                <p className={`text-[13px] font-semibold ${student.feeClass}`}>{student.feeLabel}</p>
                <p className="text-[10.5px] text-tertiary">{student.feeLabel === "Paid" ? "Fee Status" : "Due"}</p>
              </div>
            </div>
            <div className="mt-3 pt-3 space-y-1 text-[11.5px] text-tertiary border-t u-border-color-border-subtle">
              <p className="flex items-center gap-1.5 truncate">
                <i className="icon-users text-[12px] shrink-0" />
                Guardian: {student.guardian}
              </p>
              <p className="flex items-center gap-1.5 truncate">
                <i className="icon-phone text-[12px] shrink-0" />
                {student.phone}
              </p>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <Link to={all_routes.studentProfile} className="btn btn-outline !text-[11.5px] flex-1 !py-1.5">
                View Profile
              </Link>
              <Link to={all_routes.chat} className="btn btn-primary !text-[11.5px] flex-1 !py-1.5">
                پیام
              </Link>
            </div>
          </div>
        ))}
      </div>

      <EnrollStudentModal open={enrollOpen} onClose={() => setEnrollOpen(false)} onSubmit={enrollStudent} />
      <EnrollSuccessModal open={!!successMessage} onClose={() => setSuccessMessage(null)} message={successMessage ?? ""} />
    </main>
  );
};

export default StudentDirectory;
