// components/customers/ProvincesAndCountriesCard.tsx
"use client";

import { useMemo, useState, useEffect } from "react";
import { customersApi } from "@/lib/api-client";
import { Loader2 } from "lucide-react";
import { IranMap } from "react-iran-map";

// 🔥 نام فارسی به کلید انگلیسی IranMap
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
  "کهگیلویه وبویراحمد": "kohgiluyehAndBoyerAhmad",
  "چهارمحال وبختیاری": "chaharmahalandBakhtiari",
  "سیستان وبلوچستان": "sistanAndBaluchestan",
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

export default function ProvincesAndCountriesCard({
  className = "",
}: {
  className?: string;
}) {
  const [provinceData, setProvinceData] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProvinceStats() {
      try {
        setLoading(true);
        const result = await customersApi.getAll({
          sortKey: "id",
          sortDir: "asc",
        });
        if (result.success && result.data) {
          const counts: Record<string, number> = {};
          (result.data as any[]).forEach((customer: any) => {
            const prov = customer.province || "";
            if (prov) counts[prov] = (counts[prov] || 0) + 1;
          });
          setProvinceData(counts);
        }
      } catch {
      } finally {
        setLoading(false);
      }
    }
    fetchProvinceStats();
  }, []);

  // 🔥 همه کلیدهای provinceDisplayNames رو با مقدار 0 مقداردهی اولیه کن
  const mapData = useMemo(() => {
    const mapped: Record<string, number> = {};

    // اول همه استان‌ها رو 0 بذار
    Object.keys(provinceDisplayNames).forEach((key) => {
      mapped[key] = 0;
    });

    // بعد داده‌های واقعی رو جایگزین کن
    Object.entries(provinceData).forEach(([faName, count]) => {
      const enKey = faToEn[faName];
      if (enKey && mapped.hasOwnProperty(enKey)) {
        mapped[enKey] = count;
      }
    });

    return mapped;
  }, [provinceData]);

  const total = useMemo(
    () => Object.values(mapData).reduce((a, b) => a + b, 0),
    [mapData],
  );

  const topProvinces = useMemo(() => {
    return Object.entries(mapData)
      .filter(([_, val]) => val > 0) // فقط استان‌های با مقدار > 0
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([key, val]) => ({
        key,
        name: provinceDisplayNames[key] ?? key,
        value: val,
      }));
  }, [mapData]);

  if (loading) {
    return (
      <div
        className={`rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-[#1e1e1e]/50 dark:bg-[#161616] ${className}`}
      >
        <div className="flex h-[400px] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-[#3b82f6]" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-[#1e1e1e]/50 dark:bg-[#161616] ${className}`}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-bold text-gray-900 dark:text-white">
          مشتریان بر اساس استان‌ها
        </h2>
        <span className="text-xs font-bold text-[#10b981]">
          {total.toLocaleString("fa-IR")}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
        <section className="order-2 space-y-6 lg:order-1">
          {topProvinces.length > 0 ? (
            topProvinces.map((p, idx) => {
              const max = topProvinces[0].value || 1;
              const percent = Math.round((p.value / max) * 100);
              const colors = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];
              return (
                <div key={p.key}>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-bold text-gray-700 dark:text-gray-300">
                      {p.name}
                    </span>
                    <span className="font-medium text-gray-500 dark:text-gray-500">
                      {p.value.toLocaleString("fa-IR")}
                    </span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-gray-100 dark:bg-[#1e1e1e]/50">
                    <div
                      className="relative h-3 rounded-full transition-all"
                      style={{
                        width: `${percent}%`,
                        backgroundColor: colors[idx % colors.length],
                      }}
                    >
                      <span className="absolute -end-1 top-1/2 size-2 -translate-y-1/2 rounded-full border border-gray-200 bg-white shadow-sm dark:border-transparent" />
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-sm text-gray-500">
              داده‌ای موجود نیست
            </p>
          )}
        </section>

        <section className="order-1 flex items-center justify-center lg:order-2">
          <div className="relative w-full overflow-hidden rounded-lg [&_path]:!stroke-gray-900 dark:[&_path]:!stroke-gray-800 [&_path]:!stroke-[1px]">
            <IranMap
              data={mapData}
              width={400}
              textColor="#a1a1aa"
              colorRange="255, 255, 255"
              deactiveProvinceColor="#f3f4f6"
              selectedProvinceColor="#3b82f6"
              defaultSelectedProvince=""
              tooltipTitle="تعداد: "
            />
          </div>
        </section>
      </div>
    </div>
  );
}
