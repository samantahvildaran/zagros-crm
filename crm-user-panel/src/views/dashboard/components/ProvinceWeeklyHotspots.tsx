import { useEffect, useState, type RefObject } from "react";

import { WEEKLY_PROVINCE_STATUS, type WeeklyProvinceStatus } from "../../../core/data/provinceWeeklyStatus";
type Province = { province: string; name: string; customerCount?: number; weeklyStatus?: WeeklyProvinceStatus };
type Point = Province & { x: number; y: number };
const normalize = (name: string) => name.replace(/[\s\u200c]/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک");

export default function ProvinceWeeklyHotspots({ container, provinces, selectedKey, onSelect }: {
  container: RefObject<HTMLDivElement | null>; provinces: Province[]; selectedKey: string; onSelect: (key: string) => void;
}) {
  const [points, setPoints] = useState<Point[]>([]);
  useEffect(() => {
    const node = container.current;
    if (!node) return;
    const measure = () => {
      const result: Point[] = [];
      node.querySelectorAll<SVGGeometryElement>("svg path[data-name], svg polygon[data-name]").forEach(path => {
        const province = provinces.find(row => normalize(row.name) === normalize(path.getAttribute("data-name") || ""));
        if (!province?.weeklyStatus || Number(province.customerCount || 0) <= 0 || result.some(point => point.province === province.province)) return;
        const box = path.getBBox();
        let point: { x: number; y: number; distance: number } | null = null;
        // Search inside the actual outline so concave/coastal provinces keep their marker on land.
        for (let x = 1; x < 20; x++) for (let y = 1; y < 20; y++) {
          const px = box.x + box.width * x / 20;
          const py = box.y + box.height * y / 20;
          const distance = (x - 10) ** 2 + (y - 10) ** 2;
          if ((!point || distance < point.distance) && path.isPointInFill(new DOMPoint(px, py))) point = { x: px, y: py, distance };
        }
        if (point) result.push({ ...province, x: point.x, y: point.y });
      });
      setPoints(result);
    };
    const frame = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [container, provinces]);

  return <svg className="province-weekly-hotspots pointer-events-none absolute inset-0 !h-full !w-full" viewBox="0 0 1080 1080" aria-label="نقاط وضعیت هفتگی استان‌ها">
    {points.map(point => {
      const status = WEEKLY_PROVINCE_STATUS[point.weeklyStatus!];
      return <g key={point.province} className="pointer-events-auto cursor-pointer outline-none focus:drop-shadow-[0_0_6px_#187f65]" tabIndex={0} role="button" aria-label={`${point.name}؛ ${status.label}`} aria-pressed={point.province === selectedKey} onClick={() => onSelect(point.province)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(point.province); } }}>
        <title>{point.name} · {status.label}</title>
        <circle cx={point.x} cy={point.y} r={point.province === selectedKey ? 24 : 19} fill={status.color} opacity={0.16} />
        <circle cx={point.x} cy={point.y} r={10} fill={status.color} stroke="white" strokeWidth={3} />
      </g>;
    })}
  </svg>;
}
