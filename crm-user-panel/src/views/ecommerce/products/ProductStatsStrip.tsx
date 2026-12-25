type ProductStatsSummary = {
  total: number;
  active: number;
  lowStock: number;
  outOfStock: number;
};

const LAYOUT = {
  list: {
    tile: "size-11",
    borders: [
      "u-border-color-border-subtle sm:border-e lg:border-e last:border-e-0 ",
      "u-border-color-border-subtle sm:border-e-0 lg:border-e last:border-e-0 ",
      "u-border-color-border-subtle sm:border-e lg:border-e last:border-e-0 ",
      "",
    ],
  },
  grid: {
    tile: "size-10",
    borders: [
      "u-border-color-border-subtle sm:border-e lg:border-e ",
      "u-border-color-border-subtle sm:border-e-0 lg:border-e ",
      "u-border-color-border-subtle sm:border-e lg:border-e ",
      "u-border-color-border-subtle sm:border-e-0 lg:border-e-0 ",
    ],
  },
};

const ProductStatsStrip = ({
  variant,
  summary,
}: {
  variant: "list" | "grid";
  summary?: ProductStatsSummary;
}) => {
  const layout = LAYOUT[variant];
  const source = summary ?? { total: 248, active: 211, lowStock: 23, outOfStock: 14 };
  const total = Math.max(0, Number(source.total || 0));
  const stats = [
    {
      label: "کل محصولات",
      value: total,
      icon: "icon-package",
      accent: "u-background-color-primary-600",
      tile: "bg-primary",
      tileSoft: "bg-primary/15",
      bar: "bg-[var(--color-primary-500)]",
    },
    {
      label: "محصولات فعال",
      value: Math.max(0, Number(source.active || 0)),
      icon: "icon-badge-check",
      accent: "u-background-color-success-600",
      tile: "bg-success",
      tileSoft: "bg-success/15",
      bar: "bg-[var(--color-success-500)]",
    },
    {
      label: "موجودی کم",
      value: Math.max(0, Number(source.lowStock || 0)),
      icon: "icon-alert-triangle",
      accent: "u-background-color-warning-600",
      tile: "bg-warning",
      tileSoft: "bg-warning/15",
      bar: "bg-[var(--color-warning-500)]",
    },
    {
      label: "ناموجود",
      value: Math.max(0, Number(source.outOfStock || 0)),
      icon: "icon-package-x",
      accent: "u-background-color-danger-600",
      tile: "bg-danger",
      tileSoft: "bg-danger/15",
      bar: "bg-[var(--color-danger-500)]",
    },
  ];

  return (
    <div className="surface-card !p-0 overflow-hidden animate-rise-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const percent = total > 0 ? Math.min(100, (stat.value / total) * 100) : 0;
          return (
            <div key={stat.label} className={`relative p-4 lg:p-5 ${layout.borders[index]}group`}>
              <span
                className={`absolute inset-y-0 start-0 w-0.5 scale-y-0 group-hover:scale-y-100 transition-transform origin-center ${stat.accent}`}
              />
              <div className="flex items-start justify-between">
                <span className={`relative ${layout.tile} flex items-center justify-center`}>
                  <span className={`absolute inset-0 rounded-2xl ${stat.tile} rotate-6`} />
                  <span className={`absolute inset-0 rounded-2xl ${stat.tileSoft} -rotate-6`} />
                  <span className="relative text-white text-[17px]">
                    <i className={stat.icon} />
                  </span>
                </span>
                <span className="text-[11px] font-semibold u-color-text-tertiary">
                  {percent.toLocaleString("fa-IR", { maximumFractionDigits: 1 })}٪
                </span>
              </div>
              <p className="text-[23px] font-display font-bold leading-none mt-3.5">
                {stat.value.toLocaleString("fa-IR")}
              </p>
              <p className="text-[11.5px] mt-1.5 u-color-text-tertiary">{stat.label}</p>
              <div className="h-1 rounded-full mt-3 overflow-hidden u-background-surface-sunken">
                <div className={`h-full rounded-full ${stat.bar}`} style={{ width: `${percent}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductStatsStrip;
