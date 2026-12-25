type SkeletonProps = {
  variant?: "home" | "sales" | "operations" | "shipments" | "inbox" | "accounting";
};

function Block({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`mobile-skeleton-block ${className}`} />;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mobile-skeleton-card ${className}`}>{children}</div>;
}

export default function MobileSkeleton({ variant = "home" }: SkeletonProps) {
  const title = variant === "home" ? "خانه" : variant === "sales" ? "فروش" : variant === "operations" ? "کارپردازی" : variant === "shipments" ? "بارگیری‌ها" : variant === "inbox" ? "کارتابل" : "حسابداری";

  return (
    <section className={`mobile-page-skeleton mobile-page-skeleton--${variant}`} role="status" aria-label={`در حال بارگذاری ${title}`}>
      <div className="mobile-skeleton-heading"><Block className="mobile-skeleton-title" /><Block className="mobile-skeleton-action" /></div>
      <div className="mobile-skeleton-grid mobile-skeleton-grid--two"><Card><Block className="mobile-skeleton-line short" /><Block className="mobile-skeleton-value" /><Block className="mobile-skeleton-line" /></Card><Card><Block className="mobile-skeleton-line short" /><Block className="mobile-skeleton-value" /><Block className="mobile-skeleton-line" /></Card></div>
      <Card className="mobile-skeleton-feature"><Block className="mobile-skeleton-line short" /><Block className="mobile-skeleton-heading-line" /><Block className="mobile-skeleton-chart" /></Card>
      <div className="mobile-skeleton-list"><Card><Block className="mobile-skeleton-line" /><Block className="mobile-skeleton-line short" /></Card><Card><Block className="mobile-skeleton-line" /><Block className="mobile-skeleton-line short" /></Card><Card><Block className="mobile-skeleton-line" /><Block className="mobile-skeleton-line short" /></Card></div>
    </section>
  );
}
