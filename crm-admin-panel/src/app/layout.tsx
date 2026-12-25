// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import { iranYekan } from "../fonts";
import ToastContainer from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "پنل مدیریت CRM",
  description: "مدیریت ارتباط با مشتری",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${iranYekan.className} min-h-screen bg-gray-50 text-gray-900 antialiased dark:bg-[#0a0a0a] dark:text-white`}
      >
        <Providers>
          {children}
          <ToastContainer />
        </Providers>
      </body>
    </html>
  );
}
