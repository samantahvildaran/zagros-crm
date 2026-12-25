// app/(app)/customers/list/page.tsx
"use client";

import dynamic from "next/dynamic";
const TableSkeleton = () => (
  <div className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]">
    <div className="flex animate-pulse flex-col gap-4 border-b border-gray-200 px-5 py-5 dark:border-[#1e1e1e]/50 sm:flex-row sm:justify-between">
      <div className="flex gap-2">
        <div className="h-10 w-32 rounded-xl bg-gray-100 dark:bg-[#1e1e1e]" />
        <div className="h-10 w-32 rounded-xl bg-gray-100 dark:bg-[#1e1e1e]" />
        <div className="h-10 w-64 rounded-xl bg-gray-100 dark:bg-[#1e1e1e]" />
      </div>
    </div>
    <div className="p-5">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="mb-4 flex animate-pulse gap-4">
          <div className="h-12 w-12 rounded-full bg-gray-100 dark:bg-[#1e1e1e]" />
          <div className="h-12 w-full rounded-xl bg-gray-100 dark:bg-[#1e1e1e]" />
        </div>
      ))}
    </div>
  </div>
);
const CustomersTable = dynamic(
  () => import("@/components/customers/CustomersTable"),
  {
    ssr: false,
    loading: () => <TableSkeleton />,
  }
);

export default function CustomersListPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-4 dark:bg-[#0a0a0a] sm:p-6">
      <div className="mx-auto max-w-[1600px]">
        <CustomersTable />
      </div>
    </main>
  );
}
