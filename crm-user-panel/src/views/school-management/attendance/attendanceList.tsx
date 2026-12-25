import { useState } from "react";
import { Link } from "react-router-dom";
import DatePicker from "../../../components/date-picker/DatePicker";
import { matchesGroup, matchesRange, matchesSelect, useFilterDrawer } from "../../../components/filter-drawer/useFilterDrawer";
import ImageWithBasePath from "../../../components/image-with-base-path";
import ExportModal from "../../../components/import-export/ExportModal";
import ImportModal from "../../../components/import-export/ImportModal";
import Select from "../../../components/select/Select";
import { all_routes } from "../../../routes/all_routes";
import { AttendanceFilterDrawer } from "./attendanceModal";
import { ATTENDANCE_FILTERS, ATTENDANCE_RECORDS, DEPARTMENTS, type AttendanceRecord } from "./attendanceData";

const toOptions = (values: string[]) => values.map((value) => ({ value, label: value }));
const DEPARTMENT_OPTIONS = toOptions(["All Departments", ...DEPARTMENTS]);

const hoursToNumber = (hours: string) => {
  const match = hours.match(/(\d+)h\s*(\d+)?/);
  if (!match) return 0;
  return Number(match[1]) + Number(match[2] ?? 0) / 60;
};

const AttendanceList = () => {
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("21-07-2026");
  const [department, setDepartment] = useState("All Departments");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const filters = useFilterDrawer(ATTENDANCE_FILTERS);

  const matchesToolbar = (record: AttendanceRecord) =>
    record.name.toLowerCase().includes(search.toLowerCase()) &&
    (department === "All Departments" || record.department === department);

  const matchesDrawer = (record: AttendanceRecord, values: typeof filters.values | null) =>
    !values ||
    (matchesGroup(values.checks.Status, record.status) &&
      matchesSelect(values.selects.department, "All Departments", record.department) &&
      matchesRange(values.ranges.hours, hoursToNumber(record.hours), ATTENDANCE_FILTERS.ranges!.hours));

  const visibleRecords = ATTENDANCE_RECORDS.filter((record) => matchesToolbar(record) && matchesDrawer(record, filters.applied));
  const draftCount = ATTENDANCE_RECORDS.filter((record) => matchesToolbar(record) && matchesDrawer(record, filters.values)).length;

  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-[19px]">حضور و غیاب</h1>
          <p className="text-[12px] mt-0.5 text-tertiary">Today · Jul 21, 2026</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setImportOpen(true)}>
            <i className="icon-upload text-[13px]" />
            ورود اطلاعات
          </button>
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setExportOpen(true)}>
            <i className="icon-download text-[13px]" />
            خروجی
          </button>
          <Link to={all_routes.attendanceAdd} className="btn btn-primary !text-[12.5px]">
            <i className="icon-plus text-[13px]" />
            Mark Attendance
          </Link>
        </div>
      </div>
      <div className="surface-card p-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <i className="icon-search absolute top-1/2 -translate-y-1/2 start-3 text-[14px] text-tertiary" />
            <input
              type="text"
              placeholder="Search employees…"
              className="w-full ps-9 pe-3 py-2 rounded-lg text-[12.5px] outline-none bg-sunken-bordered"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <DatePicker value={date} onChange={(_dates, dateStr) => setDate(dateStr)} className="field-control pe-9" />
          <Select
            aria-label="واحد"
            options={DEPARTMENT_OPTIONS}
            value={department}
            onChange={(value) => setDepartment(value ?? "All Departments")}
          />
          <button type="button" className="btn btn-outline !text-[12.5px]" onClick={() => setDrawerOpen(true)}>
            <i className="icon-sliders-horizontal text-[13px]" />
            Filters
            {filters.appliedCount > 0 && (
              <span className="badge-soft badge-primary !text-[10px] !py-0 !px-1.5">{filters.appliedCount}</span>
            )}
          </button>
        </div>
      </div>
      <div className="surface-card !p-0 overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[900px]">
            <thead>
              <tr>
                <th scope="col">Employee</th>
                <th scope="col">ورود</th>
                <th scope="col">خروج</th>
                <th scope="col">ساعات</th>
                <th scope="col">وضعیت</th>
                <th className="w-10" scope="col" />
              </tr>
            </thead>
            <tbody>
              {visibleRecords.map((record) => (
                <tr key={record.id}>
                  <td>
                    <Link to={all_routes.attendanceDetails} className="flex items-center gap-2.5 hover:underline">
                      <ImageWithBasePath
                        src={record.avatar}
                        className="size-8 rounded-full"
                        alt={`${record.name} profile photo`}
                      />
                      <span className="font-semibold">{record.name}</span>
                    </Link>
                  </td>
                  <td className="text-tertiary">{record.checkIn}</td>
                  <td className="text-tertiary">{record.checkOut}</td>
                  <td className="text-tertiary">{record.hours}</td>
                  <td>
                    <span className={`badge-soft ${record.statusBadgeClass}`}>{record.status}</span>
                  </td>
                  <td>
                    <Link to={all_routes.attendanceEdit} className="header-icon-btn !size-8" aria-label="ویرایش">
                      <i className="icon-edit text-[13px]" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AttendanceFilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} filters={filters} resultCount={draftCount} />
      <ImportModal open={importOpen} onClose={() => setImportOpen(false)} entity="Attendance Records" />
      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} entity="Attendance Records" />
    </main>
  );
};

export default AttendanceList;
