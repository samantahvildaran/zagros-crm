// app/(app)/customers/profile/[id]/ActionBar.tsx
"use client";

import Button from "@/components/ui/Button";
import { Download, Printer } from "lucide-react";

export default function ActionBar({ data }: { data: any }) {
  const onDownload = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `customer-${data?.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mb-3 flex items-center gap-2">
      <Button onClick={onDownload} variant="primary" hideIcon className="flex h-9 items-center gap-2 px-4 dark:bg-white dark:text-black dark:hover:bg-gray-200">
        <Download size={16} />
        Download
      </Button>
      <Button onClick={() => window.print()} variant="primary" hideIcon className="flex h-9 items-center gap-2 border px-4 dark:border-[#1e1e1e]/50 dark:bg-transparent dark:text-gray-300 dark:hover:bg-[#1e1e1e]/50 dark:hover:text-white">
        <Printer size={16} />
        Print
      </Button>
    </div>
  );
}
