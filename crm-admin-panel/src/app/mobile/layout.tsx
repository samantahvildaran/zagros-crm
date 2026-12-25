import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    default: "CRM Mobile",
    template: "%s | CRM Mobile",
  },
  description: "پنل همراه مدیریت CRM",
  manifest: "/mobile-manifest-v2.json",
  applicationName: "CRM Mobile",
  appleWebApp: {
    capable: true,
    title: "CRM Mobile",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      {
        url: "/mobile-pwa/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/mobile-pwa/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/mobile-pwa/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#1979EE",
};

export default function MobileLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
