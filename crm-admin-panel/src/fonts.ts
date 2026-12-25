// src/fonts.ts
import localFont from "next/font/local";

export const iranYekan = localFont({
  src: [
    {
      path: "../public/font/IRANYekanXFaNum-Thin-B3kNNEqL.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/font/IRANYekanXFaNum-UltraLight-T64OGaPz.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../public/font/IRANYekanXFaNum-Light-C1K6kEyq.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/font/IRANYekanXFaNum-Regular-NJOSFezJ.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/font/IRANYekanXFaNum-Medium-DtIGUAVZ.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/font/IRANYekanXFaNum-DemiBold-DOu07JpD.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/font/IRANYekanXFaNum-Bold-DnKohisb.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/font/IRANYekanXFaNum-Heavy-C9uu13u5.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/font/IRANYekanXFaNum-ExtraBlack-ChhGgIQc.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-iran-yekan",
  display: "swap",
});
