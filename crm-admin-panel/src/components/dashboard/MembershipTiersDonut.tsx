// components/dashboard/MembershipTiersDonut.tsx
"use client";

import { useState, useEffect } from "react";
import { Box, Flex, Text } from "rizzui";
import cn from "@/utils/class-names";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Loader2 } from "lucide-react";

const COLORS = ["#f59e0b", "#3b82f6", "#10b981", "#8b5cf6"];

const toFa = (n: number) => n.toLocaleString("fa-IR");
const calculatePercentage = (part: number, total: number) =>
  total > 0 ? ((part / total) * 100).toFixed(1) : "0";

function WidgetCard({
  title,
  children,
  className,
  headerClassName,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
}) {
  return (
    <Box
      className={cn(
        "rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616]",
        className,
      )}
    >
      <Flex
        justify="between"
        align="center"
        className={cn("mb-6", headerClassName)}
      >
        <Text className="text-[18px] font-bold text-gray-900 dark:text-white">
          {title}
        </Text>
      </Flex>
      {children}
    </Box>
  );
}

interface TierData {
  name: string;
  value: number;
}

export default function MembershipTiersDonut({
  className,
}: {
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [data, setData] = useState<TierData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchTiers() {
      try {
        setLoading(true);

        const response = await fetch("/api/admin-customers", {
          cache: "no-store",
        });
        const result = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(
            result?.message || "دریافت اطلاعات مشتریان ناموفق بود",
          );
        }

        const customers: Array<{
          plan?: { name?: string | null; slug?: string | null } | null;
        }> = Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
            ? result.data
            : [];

        const counts = new Map<string, number>();

        for (const customer of customers) {
          const planName = customer?.plan?.name?.trim() || "بدون پکیج";
          counts.set(planName, (counts.get(planName) || 0) + 1);
        }

        const tiers: TierData[] = Array.from(counts, ([name, value]) => ({
          name,
          value,
        })).sort((a, b) => {
          if (a.name === "بدون پکیج") return 1;
          if (b.name === "بدون پکیج") return -1;
          return b.value - a.value;
        });

        if (!cancelled) {
          setData(tiers);
        }
      } catch (err) {
        console.error("Failed to fetch package distribution:", err);

        if (!cancelled) {
          setData([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchTiers();

    return () => {
      cancelled = true;
    };
  }, []);

  const onPieEnter = (_: unknown, index: number) => {
    setActiveIndex(index);
  };

  const valueSum = data.reduce((total, item) => total + item.value, 0);

  if (loading) {
    return (
      <WidgetCard
        title="توزیع پکیج مشتریان"
        className={cn("@container", className)}
      >
        <div className="flex h-[290px] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-[#3b82f6]" />
        </div>
      </WidgetCard>
    );
  }

  if (data.length === 0) {
    return (
      <WidgetCard
        title="توزیع پکیج مشتریان"
        className={cn("@container", className)}
      >
        <div className="flex h-[290px] items-center justify-center">
          <Text className="text-gray-500">داده‌ای موجود نیست</Text>
        </div>
      </WidgetCard>
    );
  }

  return (
    <WidgetCard
      title="توزیع پکیج مشتریان"
      className={cn("@container", className)}
      headerClassName="mb-6 lg:mb-0"
    >
      <Box className="relative mx-auto size-[290px] @sm:size-[340px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
          className="relative z-10"
        >
          <PieChart>
            <Pie
              cx="50%"
              cy="50%"
              dataKey="value"
              innerRadius="42%"
              outerRadius="70%"
              fill="#8884d8"
              paddingAngle={4}
              data={data}
              onMouseEnter={onPieEnter}
              cornerRadius={6}
            >
              {data.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                  stroke={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <Box className="absolute inset-24 flex flex-col items-center justify-center rounded-full bg-white shadow-[0px_4px_20px_0px_rgba(0,0,0,0.08)] @sm:inset-28 dark:bg-[#0a0a0a] dark:shadow-[0px_4px_20px_0px_rgba(0,0,0,0.4)]">
          <Text className="text-center text-sm text-gray-500 dark:text-gray-500">
            کل مشتریان
          </Text>
          <Text className="text-2xl font-bold text-gray-900 dark:text-white">
            {toFa(valueSum)}
          </Text>
        </Box>
      </Box>

      <Flex justify="center" className="mt-6 flex-wrap gap-4 @lg:gap-8">
        {data.map((item, index) => (
          <Box key={item.name}>
            <Flex align="center" gap="1">
              <span
                className="me-2 h-2.5 w-3.5 flex-shrink-0 rounded-sm"
                style={{ backgroundColor: COLORS[index] }}
              />
              <Text
                as="span"
                className="whitespace-nowrap text-xs text-gray-600 dark:text-gray-400"
              >
                {item.name}
              </Text>
            </Flex>
            <Text
              as="p"
              className="ms-[26px] text-sm font-bold text-gray-900 dark:text-white"
            >
              {toFa(item.value)} ({calculatePercentage(item.value, valueSum)}%)
            </Text>
          </Box>
        ))}
      </Flex>
    </WidgetCard>
  );
}
