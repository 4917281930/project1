import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const otherLocale = locale === "vi" ? "en" : "vi";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/88 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link className="focus-ring rounded-sm text-base font-semibold tracking-tight text-white" href={`/${locale}`}>
          killerwhaleslabs
        </Link>
        <nav className="flex items-center gap-1 text-sm text-slate-300">
          <Link className="focus-ring rounded-md px-3 py-2 hover:text-white" href={`/${locale}`}>
            {t.nav.home}
          </Link>
          <Link className="focus-ring rounded-md px-3 py-2 hover:text-white" href={`/${locale}/blog`}>
            {t.nav.blog}
          </Link>
          <Link
            className="focus-ring ml-1 rounded-md border border-line bg-white/5 px-3 py-2 text-white hover:bg-white/10"
            href={`/${otherLocale}`}
            hrefLang={otherLocale}
          >
            {otherLocale.toUpperCase()}
          </Link>
        </nav>
      </div>
    </header>
  );
}
