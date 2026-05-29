import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(32,213,210,0.11),transparent_32rem),radial-gradient(circle_at_top_right,rgba(247,147,26,0.12),transparent_28rem),#06080d]">
      <SiteHeader locale={locale as Locale} />
      {children}
      <SiteFooter locale={locale as Locale} />
    </div>
  );
}
