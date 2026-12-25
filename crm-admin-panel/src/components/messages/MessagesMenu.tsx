// components/messages/MessagesMenu.tsx
"use client";

import Button from "@/components/ui/Button";
import Link from "next/link";
import { PiCheck } from "react-icons/pi";
import { Avatar, Popover, Text, Title } from "rizzui";
import { messagesData } from "@/data/messages";
import { Mail } from "lucide-react";

type MessagesMenuProps = {
  unreadCount?: number;
};

function formatRelative(hours: number) {
  if (hours == null) return "—";
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    return `${days.toLocaleString("fa-IR")} روز پیش`;
  }
  return `${hours.toLocaleString("fa-IR")} ساعت پیش`;
}

export default function MessagesMenu({ unreadCount }: MessagesMenuProps) {
  const computedUnread =
    typeof unreadCount === "number"
      ? unreadCount
      : messagesData.filter((m) => m.unRead).length;

  return (
    <Popover placement="bottom-end">
      <Popover.Trigger>
        <Button type="button" aria-label="پیام‌ها" variant="primary" hideIcon className="relative flex h-10 w-10 items-center justify-center border dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:text-gray-400 dark:hover:border-[#3b82f6] dark:hover:text-[#3b82f6]">
          <Mail size={18} />
          {computedUnread > 0 && (
            <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-[#10b981] ring-2 ring-white dark:ring-[#161616]" />
          )}
        </Button>
      </Popover.Trigger>

      <Popover.Content className="z-50 border-0 bg-transparent p-0">
        <div className="w-[300px] overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-[0_18px_45px_rgba(15,23,42,0.12)] rtl:text-right dark:border-[#1e1e1e]/50 dark:bg-[#161616] dark:shadow-black/50">
          <div className="mb-1 flex items-center justify-between px-4 pb-2 pt-3">
            <Title as="h6" className="text-sm font-semibold text-gray-900 dark:text-white">
              پیام‌ها
            </Title>
            <Link
              href="/support/inbox"
              className="text-[11px] text-gray-500 hover:text-[#3b82f6] hover:underline dark:text-gray-400 dark:hover:text-[#3b82f6]"
            >
              مشاهده همه
            </Link>
          </div>

          <div className="h-px bg-gray-100 dark:bg-[#1e1e1e]/50" />

          <div
            className="custom-scrollbar max-h-[380px] overflow-y-auto scroll-smooth py-1"
            style={{ direction: "ltr" }}
          >
            <div className="grid grid-cols-1 ps-3" dir="rtl">
              {messagesData.map((item) => (
                <div
                  key={item.name + item.id}
                  className="group grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-2 rounded-xl px-2.5 py-2 pe-3 transition-all hover:bg-gray-50 dark:hover:bg-[#1e1e1e]/50"
                >
                  <div className="flex items-center gap-1.5">
                    <div className="flex-shrink-0">
                      {item.unRead ? (
                        <span className="inline-block h-2 w-2 rounded-full bg-[#3b82f6] shadow-[0_0_0_2px_white] dark:shadow-[#161616]" />
                      ) : (
                        <span className="inline-block rounded-full bg-gray-100 p-0.5 dark:bg-[#1e1e1e]">
                          <PiCheck className="h-auto w-2 text-gray-500 dark:text-gray-400" />
                        </span>
                      )}
                    </div>
                    <Avatar
                      src={item.avatar}
                      name={item.name}
                      className="!h-8 !w-8 rounded-full ring-2 ring-white dark:ring-[#1e1e1e]"
                    />
                  </div>
                  <div className="grid grid-cols-[minmax(0,1fr)] items-center">
                    <div className="w-full">
                      <Text className="mb-0.5 w-11/12 truncate text-[11px] font-medium text-gray-900 dark:text-white">
                        {item.name}
                      </Text>
                      <div className="flex items-center justify-between">
                        <Text className="w-10/12 truncate pe-1.5 text-[11px] text-gray-500 dark:text-gray-400">
                          {item.message}
                        </Text>
                        <Text className="whitespace-nowrap text-[10px] text-gray-400 dark:text-gray-500">
                          {formatRelative(item.sendTime)}
                        </Text>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Popover.Content>
    </Popover>
  );
}
