import Chart from "react-apexcharts";
import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";
import { scoreDistributionOptions, scoreDistributionSeries } from "./examAnalyticsCharts";

const ExamAnalytics = () => {
  return (
    <main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
      <div className="flex items-center gap-3">
        <Link to={all_routes.resultSheet} className="header-icon-btn" aria-label="بازگشت">
          <i className="icon-arrow-left text-[15px]" />
        </Link>
        <div>
          <h1 className="font-display font-bold text-[19px]">Exam Analytics</h1>
          <p className="text-[12px] mt-0.5 u-color-text-tertiary">Mathematics Final · Grade 10-A</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-primary-500">
          <p className="text-[11px] u-color-text-tertiary">Class Average</p>
          <p className="text-[19px] font-bold mt-1">84%</p>
        </div>
        <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-success-500">
          <p className="text-[11px] u-color-text-tertiary">Highest Score</p>
          <p className="text-[19px] font-bold mt-1 u-color-color-success-600">98%</p>
        </div>
        <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-danger-500">
          <p className="text-[11px] u-color-text-tertiary">Lowest Score</p>
          <p className="text-[19px] font-bold mt-1 u-color-color-danger-600">42%</p>
        </div>
        <div className="surface-card p-4 pl-3 border-l-[3px] u-border-left-color-color-info-500">
          <p className="text-[11px] u-color-text-tertiary">Pass Rate</p>
          <p className="text-[19px] font-bold mt-1">94%</p>
        </div>
      </div>

      <div className="surface-card p-5">
        <h2 className="font-display font-bold text-[14px] mb-4">Score Distribution</h2>
        <Chart type="bar" height={240} options={scoreDistributionOptions} series={scoreDistributionSeries} />
      </div>
    </main>
  );
};

export default ExamAnalytics;
