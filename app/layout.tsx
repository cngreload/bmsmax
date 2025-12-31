import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import SmoothScroller from "@/components/providers/smooth-scroller";
import RootChrome from "@/components/layout/root-chrome";
import { cn } from "@/lib/utils";

const vazirmatn = Vazirmatn( {
  subsets: [ "arabic", "latin" ],
  variable: "--font-vazir",
  display: "swap",
} );

export const metadata: Metadata = {
  title: {
    template: "%s | بارمان محور اسپادانا",
    default: "بارمان محور اسپادانا | هوشمندسازی کسب‌وکار و صنعت",
  },
  description: "شرکت بارمان محور اسپادانا؛ توسعه‌دهنده سامانه‌های بومی پایش، کنترل و هوشمندسازی برای زیرساخت‌های حیاتی، جایگاه‌های CNG و کلینیک‌های سلامت و زیبایی.",
  metadataBase: new URL( "https://barman-mehvar.ir" ),
};

export default function RootLayout ( {
  children,
}: Readonly<{
  children: React.ReactNode;
}> )
{
  return (
    <html lang="fa" dir="rtl">
      <body
        className={ cn(
          "min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/20 selection:text-primary",
          vazirmatn.variable
        ) }
      >
        <SmoothScroller>
          <RootChrome>
            { children }
          </RootChrome>
        </SmoothScroller>
      </body>
    </html>
  );
}