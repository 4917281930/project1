import type { Locale } from "./i18n";
import type { Category, PostDetail, Tag } from "./types";

export const demoCategories: Category[] = [
  { id: "security", slug: "security", name: "Security", description: "Wallet hygiene, scam prevention, and operational safety." },
  { id: "airdrops", slug: "airdrops", name: "Airdrops", description: "Practical playbooks for early users and testnets." },
  { id: "web3-guides", slug: "web3-guides", name: "Web3 Guides", description: "Clear walkthroughs for builders and power users." }
];

export const demoTags: Tag[] = [
  { id: "wallets", slug: "wallets", name: "wallets" },
  { id: "opsec", slug: "opsec", name: "opsec" },
  { id: "testnet", slug: "testnet", name: "testnet" },
  { id: "bitcoin", slug: "bitcoin", name: "bitcoin" }
];

const copy = {
  vi: {
    first: {
      title: "Checklist bảo mật ví crypto trước mùa airdrop",
      excerpt: "Một quy trình ngắn để tách ví, giảm rủi ro chữ ký độc hại và giữ seed phrase an toàn.",
      content:
        "## Vì sao cần checklist\n\nAirdrop thường yêu cầu tương tác nhiều giao thức mới. Hãy dùng ví phụ, giới hạn tài sản, kiểm tra domain và đọc quyền ký trước khi xác nhận.\n\n## Quy trình nhanh\n\n- Tách ví lưu trữ và ví thử nghiệm.\n- Thu hồi quyền token định kỳ.\n- Không nhập seed phrase vào website.\n- Ghi lại giao thức đã tương tác để dễ kiểm tra sau."
    },
    second: {
      title: "Cách đọc tokenomics mà không bị nhiễu",
      excerpt: "Tập trung vào lịch unlock, phân bổ, nhu cầu sử dụng token và rủi ro thanh khoản.",
      content:
        "## Bắt đầu từ nguồn cung\n\nĐừng chỉ nhìn market cap. Hãy so sánh circulating supply, fully diluted valuation và lịch unlock.\n\n## Những câu hỏi chính\n\nToken có nhu cầu thật không? Ai đang nhận token? Khi nào lượng lớn token được mở khóa?"
    }
  },
  en: {
    first: {
      title: "Crypto wallet security checklist before airdrop season",
      excerpt: "A short workflow for wallet separation, safer signatures, and seed phrase hygiene.",
      content:
        "## Why it matters\n\nAirdrops often require touching new protocols. Use a burner wallet, limit exposed funds, verify domains, and read signature permissions before approving.\n\n## Quick workflow\n\n- Separate cold storage from test wallets.\n- Revoke token approvals on a schedule.\n- Never type a seed phrase into a website.\n- Keep a log of protocols you interacted with."
    },
    second: {
      title: "How to read tokenomics without getting distracted",
      excerpt: "Focus on unlock schedules, allocation, token demand, and liquidity risk.",
      content:
        "## Start with supply\n\nDo not stop at market cap. Compare circulating supply, fully diluted valuation, and the unlock calendar.\n\n## Key questions\n\nDoes the token have real demand? Who receives supply? When do large unlocks happen?"
    }
  }
} satisfies Record<Locale, Record<string, { title: string; excerpt: string; content: string }>>;

export function getDemoPosts(locale: Locale): PostDetail[] {
  return [
    {
      id: "wallet-security",
      slug: "wallet-security-checklist",
      status: "published",
      cover_image_url: null,
      published_at: "2026-05-01T08:00:00.000Z",
      created_at: "2026-05-01T08:00:00.000Z",
      updated_at: "2026-05-01T08:00:00.000Z",
      title: copy[locale].first.title,
      excerpt: copy[locale].first.excerpt,
      content: copy[locale].first.content,
      seo_title: copy[locale].first.title,
      seo_description: copy[locale].first.excerpt,
      category: demoCategories[0],
      tags: [demoTags[0], demoTags[1]]
    },
    {
      id: "tokenomics",
      slug: "read-tokenomics",
      status: "published",
      cover_image_url: null,
      published_at: "2026-04-18T08:00:00.000Z",
      created_at: "2026-04-18T08:00:00.000Z",
      updated_at: "2026-04-18T08:00:00.000Z",
      title: copy[locale].second.title,
      excerpt: copy[locale].second.excerpt,
      content: copy[locale].second.content,
      seo_title: copy[locale].second.title,
      seo_description: copy[locale].second.excerpt,
      category: demoCategories[2],
      tags: [demoTags[3]]
    }
  ];
}
