// app/page.tsx
"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import dynamic from "next/dynamic";
import CustomerKPIs from "@/components/dashboard/CustomerKPIs";

const WidgetSkeleton = ({
  className = "h-[350px]",
}: {
  className?: string;
}) => (
  <div
    className={`w-full animate-pulse rounded-xl border border-gray-200 bg-gray-100 dark:border-[#1e1e1e]/50 dark:bg-[#161616]/50 ${className}`}
  />
);

const LazyLoad = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {isVisible ? (
        children
      ) : (
        <WidgetSkeleton className="h-full min-h-[350px]" />
      )}
    </div>
  );
};

const MembershipTiersDonut = dynamic(
  () => import("@/components/dashboard/MembershipTiersDonut"),
  {
    ssr: false,
    loading: () => <WidgetSkeleton />,
  }
);
const SalesMembersSummary = dynamic(
  () => import("@/components/dashboard/SalesMembersSummary"),
  {
    loading: () => <WidgetSkeleton />,
  }
);
const PatientAppointmentFa = dynamic(
  () => import("@/components/dashboard/PatientAppointmentFaJalali"),
  {
    loading: () => <WidgetSkeleton />,
  }
);
const PlatformsGauge = dynamic(
  () => import("@/components/dashboard/PlatformsGauge"),
  {
    ssr: false,
    loading: () => <WidgetSkeleton />,
  }
);
const PurchaseComparison = dynamic(
  () => import("@/components/dashboard/PurchaseComparison"),
  {
    ssr: false,
    loading: () => <WidgetSkeleton />,
  }
);
const ProvincesAndCountriesCard = dynamic(
  () => import("@/components/dashboard/ProvincesAndCountriesCard"),
  {
    ssr: false,
    loading: () => <WidgetSkeleton className="lg:h-full" />,
  }
);
const SalesPerformanceBars = dynamic(
  () => import("@/components/dashboard/SalesPerformanceBars"),
  {
    ssr: false,
    loading: () => <WidgetSkeleton />,
  }
);
const LastTickets = dynamic(
  () => import("@/components/dashboard/LastTickets"),
  {
    loading: () => <WidgetSkeleton />,
  }
);

export default function Page() {
  return (
    <main className="max-w-svw space-y-4 overflow-x-hidden p-4 sm:p-6">
      <CustomerKPIs />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <LazyLoad className="h-full">
            <MembershipTiersDonut />
          </LazyLoad>
        </div>
        <div className="lg:col-span-2">
          <LazyLoad className="h-full">
            <SalesMembersSummary />
          </LazyLoad>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LazyLoad className="h-full">
            <PatientAppointmentFa />
          </LazyLoad>
        </div>
        <div className="lg:col-span-1">
          <LazyLoad className="h-full">
            <PlatformsGauge />
          </LazyLoad>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <LazyLoad className="h-full">
            <PurchaseComparison />
          </LazyLoad>
        </div>
        <div className="lg:col-span-2">
          <LazyLoad className="h-full">
            <ProvincesAndCountriesCard />
          </LazyLoad>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <LazyLoad className="h-full">
            <SalesPerformanceBars />
          </LazyLoad>
        </div>
        <div className="lg:col-span-1">
          <LazyLoad className="h-full">
            <LastTickets />
          </LazyLoad>
        </div>
      </div>
    </main>
  );
}
