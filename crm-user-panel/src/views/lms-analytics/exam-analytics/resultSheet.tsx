import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

interface ResultRow {
  student: string;
  marks: string;
  grade: string;
  gradeBadgeClass: string;
  rank: number;
}

const RESULTS: ResultRow[] = [
  { student: "Emma Whitfield", marks: "92/100", grade: "A", gradeBadgeClass: "badge-success", rank: 1 },
  { student: "Noah Patel", marks: "78/100", grade: "B", gradeBadgeClass: "badge-info", rank: 8 },
];

const ResultSheet = () => {
  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link to={all_routes.examPlanner} className="header-icon-btn" aria-label="بازگشت">
            <i className="icon-arrow-left text-[15px]" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-[19px]">Result Sheet</h1>
            <p className="text-[12px] mt-0.5 u-color-text-tertiary">Mathematics Final · Grade 10-A</p>
          </div>
        </div>
        <Link to={all_routes.examAnalytics} className="btn btn-outline !text-[12.5px]">
          <i className="icon-bar-chart-3 text-[13px]" />
          Analytics
        </Link>
      </div>

      <div className="surface-card !p-0 overflow-hidden">
        <div className="overflow-x-auto scroll-thin">
          <table className="data-table w-full min-w-[600px]">
            <thead>
              <tr>
                <th scope="col">Student</th>
                <th scope="col">Marks</th>
                <th scope="col">نمره</th>
                <th scope="col">رتبه</th>
              </tr>
            </thead>
            <tbody>
              {RESULTS.map((row) => (
                <tr key={row.student}>
                  <td className="font-semibold">{row.student}</td>
                  <td>{row.marks}</td>
                  <td>
                    <span className={`badge-soft ${row.gradeBadgeClass}`}>{row.grade}</span>
                  </td>
                  <td>{row.rank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default ResultSheet;
