import MobileDashboard from "@/components/mobile-ui/MobileDashboard";
import "@/components/mobile-ui/mobile.css";
export const metadata = { title: "داشبورد همراه | Saya CRM" };

type MobilePageProps = {
  searchParams: Promise<{ tab?: string | string[] }>;
};

export default async function MobilePage({ searchParams }: MobilePageProps) {
  const params = await searchParams;
  const tab = Array.isArray(params.tab) ? params.tab[0] : params.tab;
  return <MobileDashboard initialTab={tab} />;
}
