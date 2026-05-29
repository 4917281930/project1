insert into public.categories (slug)
values ('security'), ('airdrops'), ('web3-guides')
on conflict (slug) do nothing;

insert into public.category_translations (category_id, locale, name, description)
select id, 'en', 'Security', 'Wallet hygiene, scam prevention, and operational safety.'
from public.categories where slug = 'security'
on conflict (category_id, locale) do nothing;

insert into public.category_translations (category_id, locale, name, description)
select id, 'vi', 'Bảo mật', 'Bảo vệ ví, tránh scam và vận hành an toàn.'
from public.categories where slug = 'security'
on conflict (category_id, locale) do nothing;

insert into public.category_translations (category_id, locale, name, description)
select id, 'en', 'Airdrops', 'Practical playbooks for early users and testnets.'
from public.categories where slug = 'airdrops'
on conflict (category_id, locale) do nothing;

insert into public.category_translations (category_id, locale, name, description)
select id, 'vi', 'Airdrop', 'Quy trình thực dụng cho người dùng sớm và testnet.'
from public.categories where slug = 'airdrops'
on conflict (category_id, locale) do nothing;

insert into public.category_translations (category_id, locale, name, description)
select id, 'en', 'Web3 Guides', 'Clear walkthroughs for builders and power users.'
from public.categories where slug = 'web3-guides'
on conflict (category_id, locale) do nothing;

insert into public.category_translations (category_id, locale, name, description)
select id, 'vi', 'Web3 Guides', 'Hướng dẫn rõ ràng cho builder và người dùng nâng cao.'
from public.categories where slug = 'web3-guides'
on conflict (category_id, locale) do nothing;

insert into public.tags (slug)
values ('wallets'), ('opsec'), ('testnet'), ('bitcoin')
on conflict (slug) do nothing;

insert into public.tag_translations (tag_id, locale, name)
select id, 'en', slug from public.tags
on conflict (tag_id, locale) do nothing;

insert into public.tag_translations (tag_id, locale, name)
select id, 'vi', slug from public.tags
on conflict (tag_id, locale) do nothing;
