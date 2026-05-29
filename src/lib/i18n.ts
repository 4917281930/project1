export const locales = ["vi", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "vi";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const dictionaries = {
  vi: {
    nav: { home: "Trang chủ", blog: "Bài viết", categories: "Chủ đề" },
    hero: {
      eyebrow: "crypto tips / web3 guides / security notes",
      title: "killerwhaleslabs",
      subtitle: "Góc nghiên cứu crypto tối giản, thực dụng và dễ đọc cho người xây dựng, săn airdrop và nhà đầu tư web3.",
      primary: "Đọc bài mới",
      secondary: "Khám phá chủ đề"
    },
    sections: {
      latest: "Bài viết mới",
      categories: "Chủ đề nổi bật",
      tags: "Lọc theo tag",
      empty: "Chưa có nội dung phù hợp."
    },
    article: { published: "Đã xuất bản", minute: "phút đọc", related: "Cùng chủ đề" },
    footer: "Crypto research, security notes, and practical web3 guides."
  },
  en: {
    nav: { home: "Home", blog: "Articles", categories: "Categories" },
    hero: {
      eyebrow: "crypto tips / web3 guides / security notes",
      title: "killerwhaleslabs",
      subtitle: "A minimal research desk for practical crypto tips, web3 guides, airdrop workflows, and security-aware builders.",
      primary: "Read latest",
      secondary: "Browse categories"
    },
    sections: {
      latest: "Latest articles",
      categories: "Featured categories",
      tags: "Filter by tag",
      empty: "No matching content yet."
    },
    article: { published: "Published", minute: "min read", related: "Same category" },
    footer: "Crypto research, security notes, and practical web3 guides."
  }
} satisfies Record<Locale, Record<string, unknown>>;

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
