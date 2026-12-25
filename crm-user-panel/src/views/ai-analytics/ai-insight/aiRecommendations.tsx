import AISalesAssistant from "../../dashboard/components/AISalesAssistant";
import { useSearchParams } from "react-router-dom";

const AiRecommendations = () => {
  const [searchParams] = useSearchParams();
  const provinceName = searchParams.get("province")?.trim() || undefined;
  return (
  <main dir="rtl" className="mx-auto w-full max-w-[1200px] space-y-4 p-4 lg:p-6">
    <div>
      <h1 className="font-display text-[20px] font-bold">{provinceName ? `راهکار فروش هوش مصنوعی برای استان ${provinceName}` : "جزئیات راهکارهای دستیار فروش"}</h1>
      <p className="mt-1 text-[12px] text-[var(--text-secondary)]">توضیحات کامل، برنامه اقدام و مشتریان پیشنهادی راهکارهای امروز</p>
    </div>
    <AISalesAssistant detailed provinceName={provinceName} />
  </main>
  );
};

export default AiRecommendations;
