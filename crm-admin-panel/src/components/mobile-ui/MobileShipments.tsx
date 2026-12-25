"use client";

import {
  Box,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  MapPin,
  PackageCheck,
  RefreshCw,
  Radar,
  Truck,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IranMap } from "react-iran-map";
import MobileSkeleton from "./MobileSkeleton";

type ShipmentFilter = "ready" | "registered" | "finalized";

type ShipmentRow = {
  id: number;
  ownerName?: string;
  customerName?: string;
  quoteDate?: string;
  meterage?: number;
  total?: number;
  shipment?: {
    id?: number;
    destination?: string | null;
    vehicleType?: string | null;
    shippingCompanyName?: string | null;
    status?: "draft" | "announced" | "finalized" | string;
    finalizedAt?: string | null;
    createdAt?: string | null;
    updatedAt?: string | null;
  } | null;
};

const faToEn: Record<string, string> = {
  تهران: "tehran",
  البرز: "alborz",
  اصفهان: "isfahan",
  "خراسان رضوی": "razaviKhorasan",
  فارس: "fars",
  مازندران: "mazandaran",
  گیلان: "gilan",
  "آذربایجان شرقی": "eastAzerbaijan",
  "آذربایجان غربی": "westAzerbaijan",
  کرمان: "kerman",
  خوزستان: "khuzestan",
  قم: "qom",
  یزد: "yazd",
  بوشهر: "bushehr",
  هرمزگان: "hormozgan",
  زنجان: "zanjan",
  قزوین: "qazvin",
  مرکزی: "markazi",
  کرمانشاه: "kermanshah",
  کردستان: "kurdistan",
  لرستان: "lorestan",
  "کهگیلویه و بویراحمد": "kohgiluyehAndBoyerAhmad",
  "چهارمحال و بختیاری": "chaharmahalandBakhtiari",
  "سیستان و بلوچستان": "sistanAndBaluchestan",
  "خراسان شمالی": "northKhorasan",
  "خراسان جنوبی": "southKhorasan",
  گلستان: "golestan",
  سمنان: "semnan",
  ایلام: "ilam",
  اردبیل: "ardabil",
  همدان: "hamadan",
};

const provinceDisplayNames: Record<string, string> = {
  tehran: "تهران",
  alborz: "البرز",
  isfahan: "اصفهان",
  razaviKhorasan: "خراسان رضوی",
  fars: "فارس",
  mazandaran: "مازندران",
  gilan: "گیلان",
  eastAzerbaijan: "آذربایجان شرقی",
  westAzerbaijan: "آذربایجان غربی",
  kerman: "کرمان",
  khuzestan: "خوزستان",
  qom: "قم",
  yazd: "یزد",
  bushehr: "بوشهر",
  hormozgan: "هرمزگان",
  zanjan: "زنجان",
  qazvin: "قزوین",
  markazi: "مرکزی",
  kermanshah: "کرمانشاه",
  kurdistan: "کردستان",
  lorestan: "لرستان",
  kohgiluyehAndBoyerAhmad: "کهگیلویه و بویراحمد",
  chaharmahalandBakhtiari: "چهارمحال و بختیاری",
  sistanAndBaluchestan: "سیستان و بلوچستان",
  northKhorasan: "خراسان شمالی",
  southKhorasan: "خراسان جنوبی",
  golestan: "گلستان",
  semnan: "سمنان",
  ilam: "ایلام",
  ardabil: "اردبیل",
  hamadan: "همدان",
};

const provinceNamesByLength = Object.keys(faToEn).sort(
  (a, b) => b.length - a.length,
);

const fa = (value: number) =>
  new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 0 }).format(
    Number(value || 0),
  );

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const labels: Record<ShipmentFilter, string> = {
  ready: "آماده",
  registered: "ثبت‌شده",
  finalized: "ارسال‌شده",
};

const normalizeFa = (value: string) =>
  String(value || "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const provinceFromDestination = (destination?: string | null) => {
  const normalized = normalizeFa(destination || "");
  if (!normalized) return null;

  for (const province of provinceNamesByLength) {
    if (normalized.includes(province)) {
      return faToEn[province] || null;
    }
  }

  return null;
};

const statusLabel = (row: ShipmentRow) => {
  const status = row.shipment?.status;

  if (status === "finalized") return "ارسال‌شده";
  if (status === "announced") return "ثبت‌شده";
  if (row.shipment) return "ثبت‌شده";
  return "آماده بارگیری";
};

const dateTime = (value?: string | null) => {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

function ShipmentDetailModal({
  row,
  onClose,
}: {
  row: ShipmentRow;
  onClose: () => void;
}) {
  const shipment = row.shipment;
  const [closing, setClosing] = useState(false);

  const requestClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, 180);
  }, [closing, onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("mobile-overlay-open");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") requestClose();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("mobile-overlay-open");
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [requestClose]);

  const details = [
    ["مسئول", row.ownerName || "بدون مسئول"],
    ["تاریخ پیش‌فاکتور", row.quoteDate ? dateTime(row.quoteDate) : "—"],
    ["متراژ", `${fa(Number(row.meterage || 0))} متر`],
    ["مبلغ", `${money(Number(row.total || 0))} ریال`],
    ["مقصد", shipment?.destination || "—"],
    ["نوع خودرو", shipment?.vehicleType || "—"],
    ["شرکت حمل", shipment?.shippingCompanyName || "—"],
    ["ثبت بارگیری", dateTime(shipment?.createdAt)],
    ["آخرین بروزرسانی", dateTime(shipment?.updatedAt)],
    ["زمان ارسال", dateTime(shipment?.finalizedAt)],
  ];

  return createPortal(
    <div
      className={`shipment-detail-backdrop ${closing ? "is-closing" : ""}`}
      onClick={requestClose}
      dir="rtl"
    >
      <section
        className={`shipment-detail-modal ${closing ? "is-closing" : ""}`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="shipment-detail-title"
      >
        <div className="shipment-detail-head">
          <div>
            <span className="shipment-detail-kicker">جزئیات بارگیری</span>
            <h2 id="shipment-detail-title">
              {row.customerName || `پیش‌فاکتور ${fa(row.id)}`}
            </h2>
            <small>پیش‌فاکتور #{fa(row.id)}</small>
          </div>

          <button
            type="button"
            className="shipment-detail-close ios-press"
            onClick={requestClose}
            aria-label="بستن جزئیات"
          >
            <X size={18} />
          </button>
        </div>

        <div className="shipment-detail-status">
          <span
            className={`shipment-state-icon ${
              shipment?.status === "finalized"
                ? "done"
                : shipment
                  ? "registered"
                  : "ready"
            }`}
          >
            {shipment?.status === "finalized" ? (
              <CheckCircle2 size={17} />
            ) : shipment ? (
              <PackageCheck size={17} />
            ) : (
              <Clock3 size={17} />
            )}
          </span>

          <div>
            <span>وضعیت</span>
            <strong>{statusLabel(row)}</strong>
          </div>
        </div>

        <div className="shipment-detail-grid">
          {details.map(([label, value]) => (
            <div
              className={
                label === "مقصد" || label === "شرکت حمل"
                  ? "shipment-detail-item wide"
                  : "shipment-detail-item"
              }
              key={label}
            >
              <span>{label}</span>
              <strong
                dir={label === "مبلغ" ? "ltr" : undefined}
                className={label === "مبلغ" ? "shipment-detail-money" : undefined}
              >
                {value}
              </strong>
            </div>
          ))}
        </div>
      </section>
    </div>,
    document.body,
  );
}

function ShipmentCard({
  row,
  onOpen,
}: {
  row: ShipmentRow;
  onOpen: (row: ShipmentRow) => void;
}) {
  const shipment = row.shipment;
  const finalized = shipment?.status === "finalized";
  const registered = Boolean(shipment);
  const Icon = finalized ? CheckCircle2 : registered ? PackageCheck : Clock3;

  return (
    <button
      type="button"
      className="shipment-row reference-card shipment-row-button ios-press"
      onClick={() => onOpen(row)}
      aria-label={`مشاهده جزئیات ${row.customerName || `پیش‌فاکتور ${fa(row.id)}`}`}
    >
      <span
        className={`shipment-state-icon ${
          finalized ? "done" : registered ? "registered" : "ready"
        }`}
      >
        <Icon size={17} />
      </span>

      <div className="shipment-row-main">
        <div className="shipment-row-title">
          <strong>{row.customerName || `پیش‌فاکتور ${fa(row.id)}`}</strong>
          <span>#{fa(row.id)}</span>
        </div>

        <p>{row.ownerName || "بدون مسئول"}</p>

        <div className="shipment-row-meta">
          <span>
            <Box size={12} />
            {fa(Number(row.meterage || 0))} متر
          </span>

          <span className="mobile-money-inline" dir="ltr">
            {money(Number(row.total || 0))} <small>ریال</small>
          </span>

          {shipment?.destination ? (
            <span className="shipment-destination">
              <MapPin size={11} />
              {shipment.destination}
            </span>
          ) : null}
        </div>
      </div>

      <ChevronLeft size={16} className="shipment-chevron" />
    </button>
  );
}

export default function MobileShipments() {
  const [filter, setFilter] = useState<ShipmentFilter>("ready");
  const [recentRows, setRecentRows] = useState<ShipmentRow[]>([]);
  const [rows, setRows] = useState<ShipmentRow[]>([]);
  const [total, setTotal] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [loadingRecent, setLoadingRecent] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedRow, setSelectedRow] = useState<ShipmentRow | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapWidth, setMapWidth] = useState(320);
  const [mapHotspotPositions, setMapHotspotPositions] = useState<
    Record<string, { top: number; left: number }>
  >({});

  const loadRecent = async () => {
    setLoadingRecent(true);
    setError("");

    try {
      const response = await fetch("/mobile/api/shipments?page=1", {
        cache: "no-store",
        credentials: "same-origin",
      });
      const data = await response.json().catch(() => ({}));

      if (response.status === 401) {
        window.location.href = "/mobile/login";
        return;
      }

      if (!response.ok) {
        throw new Error(data?.message || "دریافت بارگیری‌ها انجام نشد");
      }

      setRecentRows(Array.isArray(data?.data) ? data.data : []);
    } catch (cause) {
      setRecentRows([]);
      setError(
        cause instanceof Error
          ? cause.message
          : "دریافت بارگیری‌ها انجام نشد",
      );
    } finally {
      setLoadingRecent(false);
    }
  };

  const loadFiltered = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/mobile/api/shipments?status=${encodeURIComponent(filter)}&page=1`,
        { cache: "no-store", credentials: "same-origin" },
      );
      const data = await response.json().catch(() => ({}));

      if (response.status === 401) {
        window.location.href = "/mobile/login";
        return;
      }

      if (!response.ok) {
        throw new Error(data?.message || "دریافت بارگیری‌ها انجام نشد");
      }

      setRows(Array.isArray(data?.data) ? data.data : []);
      setTotal(Number(data?.total || 0));
    } catch (cause) {
      setRows([]);
      setTotal(0);
      setError(
        cause instanceof Error
          ? cause.message
          : "دریافت بارگیری‌ها انجام نشد",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadRecent();
  }, []);

  useEffect(() => {
    const node = mapContainerRef.current;
    if (!node) return;

    const updateMapWidth = () => {
      const width = Math.floor(node.getBoundingClientRect().width);
      if (width > 0) {
        setMapWidth(Math.max(240, Math.min(400, width)));
      }
    };

    updateMapWidth();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateMapWidth);
      observer.observe(node);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateMapWidth);
    return () => window.removeEventListener("resize", updateMapWidth);
  }, []);

  useEffect(() => {
    if (showAll) void loadFiltered();
  }, [filter, showAll]);

  const mapData = useMemo(() => {
    const mapped: Record<string, number> = {};

    Object.keys(provinceDisplayNames).forEach((key) => {
      mapped[key] = 0;
    });

    recentRows.forEach((row) => {
      const provinceKey = provinceFromDestination(row.shipment?.destination);
      if (provinceKey && Object.prototype.hasOwnProperty.call(mapped, provinceKey)) {
        mapped[provinceKey] += 1;
      }
    });

    return mapped;
  }, [recentRows]);

  useEffect(() => {
    const node = mapContainerRef.current;
    if (!node) return;

    const frame = window.requestAnimationFrame(() => {
      const containerRect = node.getBoundingClientRect();
      const next: Record<string, { top: number; left: number }> = {};

      node.querySelectorAll<SVGPathElement>("svg path[data-name]").forEach((path) => {
        const province = provinceFromDestination(path.dataset.name);
        if (!province || !mapData[province]) return;

        const pathRect = path.getBoundingClientRect();
        next[province] = {
          left:
            ((pathRect.left + pathRect.width / 2 - containerRect.left) /
              containerRect.width) *
            100,
          top:
            ((pathRect.top + pathRect.height / 2 - containerRect.top) /
              containerRect.height) *
            100,
        };
      });

      setMapHotspotPositions(next);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [mapData, mapWidth]);

  const mapStats = useMemo(() => {
    const active = Object.entries(mapData)
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1]);

    const mappedCount = active.reduce((sum, [, value]) => sum + value, 0);
    const top = active[0];

    return {
      mappedCount,
      activeCount: active.length,
      topName: top ? provinceDisplayNames[top[0]] || top[0] : "—",
      topCount: top?.[1] || 0,
    };
  }, [mapData]);

  const mapHotspots = useMemo(
    () =>
      Object.entries(mapData)
        .filter(([province, count]) => count > 0 && mapHotspotPositions[province])
        .sort(([, first], [, second]) => second - first)
        .slice(0, 7),
    [mapData, mapHotspotPositions],
  );

  const refresh = async () => {
    if (showAll) {
      await Promise.all([loadRecent(), loadFiltered()]);
      return;
    }

    await loadRecent();
  };

  if (showAll) {
    return (
      <section className="mobile-shipments reference-page">
        <div className="reference-page-head">
          <div>
            <h1>همه بارگیری‌ها</h1>
            <p>فیلتر و مشاهده وضعیت سفارش‌های بارگیری</p>
          </div>

          <button
            type="button"
            className="reference-text-button shipment-back-button ios-press"
            onClick={() => setShowAll(false)}
          >
            بازگشت
            <ChevronLeft size={14} />
          </button>
        </div>

        <article className="shipment-summary-card reference-card">
          <span className="shipment-summary-icon">
            <Truck size={23} />
          </span>
          <div>
            <small>وضعیت انتخاب‌شده</small>
            <strong>{fa(total)} مورد</strong>
            <p>{labels[filter]} بارگیری</p>
          </div>
          <button
            type="button"
            className="shipment-inline-refresh ios-press"
            onClick={() => void refresh()}
            aria-label="بروزرسانی بارگیری‌ها"
            disabled={loading}
          >
            <RefreshCw
              size={16}
              className={loading ? "mobile-refresh-spinning" : ""}
            />
          </button>
        </article>

        <div className="reference-segmented shipment-segmented" role="tablist">
          {(["ready", "registered", "finalized"] as ShipmentFilter[]).map(
            (item) => (
              <button
                type="button"
                role="tab"
                aria-selected={filter === item}
                className={filter === item ? "active" : ""}
                key={item}
                onClick={() => setFilter(item)}
              >
                {labels[item]}
              </button>
            ),
          )}
        </div>

        {error ? <div className="reference-feedback error">{error}</div> : null}

        <div className="shipment-list mobile-stagger-list">
          {loading ? (
            <div className="reference-empty">
              <span className="mobile-inline-loader" /> در حال دریافت...
            </div>
          ) : rows.length ? (
            rows.map((row) => (
              <ShipmentCard
                row={row}
                key={row.id}
                onOpen={setSelectedRow}
              />
            ))
          ) : (
            <div className="reference-empty">موردی برای نمایش وجود ندارد.</div>
          )}
        </div>

        {selectedRow ? (
          <ShipmentDetailModal
            row={selectedRow}
            onClose={() => setSelectedRow(null)}
          />
        ) : null}
      </section>
    );
  }

  if (loadingRecent) {
    return (
      <section className="mobile-shipments reference-page">
        <MobileSkeleton variant="shipments" />
      </section>
    );
  }

  return (
    <section className="mobile-shipments reference-page">
      <div className="reference-page-head">
        <div>
          <h1>بارگیری‌ها</h1>
          <p>پراکندگی مقصدها و آخرین بارگیری‌ها</p>
        </div>

        <button
          type="button"
          className="reference-icon-button ios-press"
          onClick={() => void refresh()}
          aria-label="بروزرسانی بارگیری‌ها"
          disabled={loadingRecent}
        >
          <RefreshCw
            size={18}
            className={loadingRecent ? "mobile-refresh-spinning" : ""}
          />
        </button>
      </div>

      <article className="shipment-map-card reference-card">
        <div className="shipment-card-heading">
          <div>
            <span className="shipment-card-icon">
              <MapPin size={16} />
            </span>
            <div>
              <h2>نقشه بارگیری‌های اخیر</h2>
              <p>پراکندگی مقصد ۲۰ بارگیری اخیر</p>
            </div>
          </div>
          <span className="shipment-map-count">
            {fa(mapStats.mappedCount)} مقصد
          </span>
        </div>

        <div className="shipment-hotspot-label">
          <Radar size={14} aria-hidden="true" />
          <span>نقاط داغ بارگیری جاری</span>
        </div>

        {loadingRecent ? (
          <div className="shipment-map-loading">
            <span className="mobile-inline-loader" />
            در حال آماده‌سازی نقشه...
          </div>
        ) : (
          <>
            <div className="shipment-iran-map" ref={mapContainerRef}>
              <IranMap
                data={mapData}
                width={mapWidth}
                textColor="#8f99a8"
                colorRange="255, 255, 255"
                deactiveProvinceColor="#f2f4f7"
                selectedProvinceColor="#4f7cff"
                defaultSelectedProvince=""
                tooltipTitle="بارگیری: "
              />
              <div className="shipment-hotspots" aria-label="نقاط داغ بارگیری">
                {mapHotspots.map(([province, count]) => {
                  const position = mapHotspotPositions[province];
                  return (
                    <span
                      className="shipment-hotspot"
                      key={province}
                      style={{ top: `${position.top}%`, left: `${position.left}%` }}
                      title={`${provinceDisplayNames[province] || province}: ${fa(count)} بارگیری`}
                    >
                      <span className="shipment-hotspot-pulse" />
                      <b>{fa(count)}</b>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="shipment-map-stats">
              <div>
                <span>استان فعال</span>
                <strong>{fa(mapStats.activeCount)}</strong>
              </div>
              <div>
                <span>پرتکرارترین مقصد</span>
                <strong>{mapStats.topName}</strong>
              </div>
              <div>
                <span>تعداد مقصد</span>
                <strong>{fa(mapStats.topCount)}</strong>
              </div>
            </div>
          </>
        )}
      </article>

      <div className="reference-section-head shipment-recent-head">
        <div>
          <h2>آخرین بارگیری‌ها</h2>
          <p>جدیدترین سفارش‌های آماده یا ثبت‌شده</p>
        </div>

        <button
          type="button"
          className="reference-text-button ios-press"
          onClick={() => setShowAll(true)}
        >
          مشاهده کل
          <ChevronLeft size={14} />
        </button>
      </div>

      {error ? <div className="reference-feedback error">{error}</div> : null}

      <div className="shipment-list shipment-recent-list mobile-stagger-list">
        {loadingRecent ? (
          <div className="reference-empty">
            <span className="mobile-inline-loader" /> در حال دریافت...
          </div>
        ) : recentRows.length ? (
          recentRows
            .slice(0, 5)
            .map((row) => (
              <ShipmentCard
                row={row}
                key={row.id}
                onOpen={setSelectedRow}
              />
            ))
        ) : (
          <div className="reference-empty">
            هنوز بارگیری‌ای برای نمایش وجود ندارد.
          </div>
        )}
      </div>

      {selectedRow ? (
        <ShipmentDetailModal
          row={selectedRow}
          onClose={() => setSelectedRow(null)}
        />
      ) : null}
    </section>
  );
}
