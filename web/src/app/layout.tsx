import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { WatchlistProvider } from "@/hooks/use-watchlist";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "فیلم بان | مرجع فیلم و سریال",
    template: "%s | فیلم بان",
  },
  description:
    "فیلم بان، مرجع جستجو و کشف فیلم و سریال؛ بر پایه داده‌های TheMovieDB. جستجو، دسته‌بندی، امتیازدهی و واچ‌لیست هوشمند.",
  keywords: ["فیلم", "سریال", "سینما", "imdb", "واچ‌لیست", "فیلم بان"],
  openGraph: {
    title: "فیلم بان | مرجع فیلم و سریال",
    description: "جستجو و کشف فیلم و سریال با داده‌های TheMovieDB",
    locale: "fa_IR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazir.variable} dark h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background">
        <WatchlistProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </WatchlistProvider>
      </body>
    </html>
  );
}
