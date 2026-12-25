// components/notifications/NotificationDropdown.tsx
"use client";

import { notificationsData } from "@/data/notifications";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import Link from "next/link";
import { ReactElement, RefObject, useEffect, useState } from "react";
import { PiCheck } from "react-icons/pi";
import { Checkbox, Popover, Text, Title } from "rizzui";

dayjs.extend(relativeTime);

type NotificationDropdownProps = {
  children: ReactElement & { ref?: RefObject<any> };
};

function useMedia(query: string, initialState = false) {
  const [matches, setMatches] = useState(initialState);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(query);
    const handler = (event: MediaQueryListEvent) => setMatches(event.matches);

    setMatches(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

function formatRelative(date: string | number | Date) {
  try {
    return `${dayjs(date).fromNow(true)} پیش`;
  } catch {
    return "لحظاتی پیش";
  }
}

function NotificationsList({
  setIsOpen,
}: {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="w-[300px] overflow-hidden rounded-2xl text-left rtl:text-right">
      <div className="mb-2 flex items-center justify-between bg-white px-5 pb-2 pt-3 dark:bg-[#161616]">
        <Checkbox
          size="sm"
          label="علامت‌گذاری همه"
          labelWeight="normal"
          labelClassName="text-[11px] text-gray-600 dark:text-gray-400"
          className="dark:[&_input:checked]:bg-[#3b82f6] dark:[&_input:checked]:border-[#3b82f6] dark:[&_input]:border-gray-600"
        />
        <Title as="h6" className="text-sm font-semibold text-gray-900 dark:text-white">
          اعلان‌ها
        </Title>
      </div>

      <div className="h-px w-full bg-gray-100 dark:bg-[#1e1e1e]/50" />
      
      <div className="custom-scrollbar max-h-[380px] overflow-y-auto scroll-smooth bg-white py-1 dark:bg-[#161616]">
        <div className="relative grid cursor-pointer grid-cols-1 gap-1 ps-5">
          {notificationsData.map((item) => (
            <div
              dir="rtl"
              key={`${item.id}-${item.name}`}
              className="group flex flex-row-reverse items-center gap-2.5 rounded-xl px-2.5 py-2 pe-3 transition-all hover:bg-gray-50 dark:hover:bg-[#1e1e1e]/50"
            >
              <div className="min-w-0 flex-1 text-right leading-5">
                <p className="truncate text-[11px] font-medium text-gray-900 dark:text-white">
                  {item.name}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400">
                  {formatRelative(item.sendTime)}
                </p>
              </div>

              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 transition-colors group-hover:bg-white group-hover:text-[#3b82f6] group-hover:shadow-sm dark:bg-[#1e1e1e] dark:text-gray-400 dark:group-hover:bg-[#1e1e1e]/80 dark:group-hover:text-[#3b82f6] [&>svg]:h-4 [&>svg]:w-4">
                <item.icon />
              </div>

              <div className="flex h-full shrink-0 items-center justify-center">
                {item.unRead ? (
                  <span className="inline-block h-2 w-2 rounded-full bg-[#3b82f6] shadow-[0_0_0_2px_white] dark:shadow-[#161616]" />
                ) : (
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-gray-100 dark:bg-[#1e1e1e]">
                    <PiCheck className="h-2.5 w-2.5 text-gray-500 dark:text-gray-400" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px w-full bg-gray-100 dark:bg-[#1e1e1e]/50" />
      
      <Link
        href="/notifications"
        onClick={() => setIsOpen(false)}
        className="block bg-white px-5 pb-3 pt-2 text-center text-[11px] font-medium text-gray-500 transition-colors hover:text-[#3b82f6] hover:underline dark:bg-[#161616] dark:text-gray-400 dark:hover:text-[#3b82f6]"
      >
        مشاهده همه فعالیت‌ها
      </Link>
    </div>
  );
}

export default function NotificationDropdown({
  children,
}: NotificationDropdownProps) {
  const isMobile = useMedia("(max-width: 480px)", false);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover
      isOpen={isOpen}
      setIsOpen={setIsOpen}
      placement={isMobile ? "bottom" : "bottom-end"}
    >
      <Popover.Trigger>{children}</Popover.Trigger>
      <Popover.Content className="z-[9999] border-0 bg-transparent p-0 shadow-none [&>svg]:hidden [&>svg]:dark:fill-[#161616] sm:[&>svg]:inline-flex">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:shadow-black/50">
          <NotificationsList setIsOpen={setIsOpen} />
        </div>
      </Popover.Content>
    </Popover>
  );
}
