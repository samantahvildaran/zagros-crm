import { Link } from "react-router-dom";
import { all_routes } from "../../../routes/all_routes";

const EmployeeDocuments = () => {
  return (
    <>
<main className="p-4 lg:p-6 space-y-4 max-w-full mx-auto w-full">
<div className="flex flex-wrap items-center justify-between gap-3">
<div className="flex items-center gap-3">
<Link to={all_routes.employeeDetails} className="header-icon-btn" aria-label="بازگشت">
<i className="icon-arrow-left text-[15px]" />
</Link>
<div>
<h1 className="font-display font-bold text-[19px]">
اسناد
</h1>
<p className="text-[12px] mt-0.5 u-color-text-tertiary">
Jordan Blake · 5 files
</p>
</div>
</div>
</div>
<div className="surface-card !p-0 overflow-hidden">
<div className="overflow-x-auto scroll-thin">
<table className="data-table w-full min-w-[700px]">
<thead>
<tr>
<th scope="col">
Document
</th>
<th scope="col">
دسته‌بندی
</th>
<th scope="col">
Uploaded
</th>
<th scope="col">
Size
</th>
<th className="w-10" scope="col" />
</tr>
</thead>
<tbody>
<tr>
<td className="font-semibold">
<span className="inline-flex items-center gap-2.5">
<i className="icon-file-text text-[14px] u-color-color-danger-500" />
Employment_Contract.pdf
</span>
</td>
<td>
<span className="badge-soft badge-primary">
قرارداد
</span>
</td>
<td className="u-color-text-tertiary">
Feb 3, 2023
</td>
<td className="u-color-text-tertiary">
420 KB
</td>
<td>
<button type="button" className="header-icon-btn !size-8" aria-label="دانلود">
<i className="icon-download text-[13px]" />
</button>
</td>
</tr>
<tr>
<td className="font-semibold">
<span className="inline-flex items-center gap-2.5">
<i className="icon-file-text text-[14px] u-color-color-danger-500" />
ID_Verification.pdf
</span>
</td>
<td>
<span className="badge-soft badge-neutral">
Identity
</span>
</td>
<td className="u-color-text-tertiary">
Feb 3, 2023
</td>
<td className="u-color-text-tertiary">
1.1 MB
</td>
<td>
<button type="button" className="header-icon-btn !size-8" aria-label="دانلود">
<i className="icon-download text-[13px]" />
</button>
</td>
</tr>
<tr>
<td className="font-semibold">
<span className="inline-flex items-center gap-2.5">
<i className="icon-graduation-cap text-[14px] u-color-color-info-500" />
Degree_Certificate.pdf
</span>
</td>
<td>
<span className="badge-soft badge-info">
آموزش
</span>
</td>
<td className="u-color-text-tertiary">
Feb 5, 2023
</td>
<td className="u-color-text-tertiary">
2.4 MB
</td>
<td>
<button type="button" className="header-icon-btn !size-8" aria-label="دانلود">
<i className="icon-download text-[13px]" />
</button>
</td>
</tr>
<tr>
<td className="font-semibold">
<span className="inline-flex items-center gap-2.5">
<i className="icon-file-spreadsheet text-[14px] u-color-color-success-500" />
Signed_NDA.pdf
</span>
</td>
<td>
<span className="badge-soft badge-primary">
قرارداد
</span>
</td>
<td className="u-color-text-tertiary">
Feb 3, 2023
</td>
<td className="u-color-text-tertiary">
180 KB
</td>
<td>
<button type="button" className="header-icon-btn !size-8" aria-label="دانلود">
<i className="icon-download text-[13px]" />
</button>
</td>
</tr>
<tr>
<td className="font-semibold">
<span className="inline-flex items-center gap-2.5">
<i className="icon-badge-check text-[14px] u-color-color-warning-500" />
React_Certification.pdf
</span>
</td>
<td>
<span className="badge-soft badge-info">
آموزش
</span>
</td>
<td className="u-color-text-tertiary">
Nov 12, 2024
</td>
<td className="u-color-text-tertiary">
640 KB
</td>
<td>
<button type="button" className="header-icon-btn !size-8" aria-label="دانلود">
<i className="icon-download text-[13px]" />
</button>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</main>

    </>
  );
};

export default EmployeeDocuments;
