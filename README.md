# killerwhaleslabs

Production-ready bilingual crypto content platform built with Next.js, TypeScript, Tailwind CSS, and Supabase.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Auth, PostgreSQL, Storage
- Server-first public pages with a protected `/studio` admin area

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Create a Supabase project and fill:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. In Supabase SQL editor, run:

```text
supabase/schema.sql
supabase/rls.sql
supabase/seed.sql
```

5. Create your first admin account. Follow the detailed guide below in **Create Admin Account**.

6. Start development:

```bash
npm run dev
```

Public routes:

- `/vi`
- `/en`
- `/vi/blog`
- `/en/blog`
- `/vi/blog/[slug]`
- `/en/blog/[slug]`

Admin routes:

- `/studio/login`
- `/studio`
- `/studio/posts`
- `/studio/posts/new`
- `/studio/posts/[id]`
- `/studio/categories`
- `/studio/tags`
- `/studio/settings`


## Create Admin Account

The app does not ship with a default admin email/password. Admin login uses **Supabase Auth**, and admin permission is controlled by the `public.admin_profiles` table.

### 1. Run database SQL first

Before creating the admin profile, make sure these files have already been run in **Supabase Dashboard -> SQL Editor**:

```text
supabase/schema.sql
supabase/rls.sql
supabase/seed.sql
```

`schema.sql` creates the `admin_profiles` table. If you skip it, the insert query below will fail because the table does not exist.

### 2. Create a Supabase Auth user

In your Supabase project:

1. Open **Authentication**.
2. Open **Users**.
3. Click **Add user**.
4. Choose **Create new user**.
5. Enter the admin email and password you want to use.
6. Enable **Auto Confirm User** if Supabase asks for it.
7. Click **Create user**.

Example:

```text
Email: admin@yourdomain.com
Password: your-secure-password
```

Do not commit this password to the repository.

### 3. Copy the user UUID

After creating the user:

1. Stay in **Authentication -> Users**.
2. Click the user you just created.
3. Copy the user **ID** / **UID**.

It should look like this:

```text
3f8c2a7e-1111-4222-9333-9c0d12345678
```

### 4. Insert the user into `admin_profiles`

Open **SQL Editor** in Supabase and run this query. Replace `PASTE_USER_UID_HERE` with the UUID copied from the previous step.

```sql
insert into public.admin_profiles (id, display_name, role)
values ('PASTE_USER_UID_HERE', 'Admin', 'owner');
```

Example:

```sql
insert into public.admin_profiles (id, display_name, role)
values ('3f8c2a7e-1111-4222-9333-9c0d12345678', 'Admin', 'owner');
```

Supported roles:

- `owner`
- `editor`

Both roles can manage content in the current MVP. The role field is included so stricter permissions can be added later.

### 5. Login to the studio

Start the app:

```bash
npm run dev
```

Open:

```text
http://localhost:3000/studio/login
```

Login with the email/password created in **Authentication -> Users**.

### Troubleshooting Admin Login

If login succeeds but `/studio` still redirects to `/studio/login`, check:

- The user UUID in `admin_profiles.id` exactly matches the Supabase Auth user UID.
- You ran `supabase/rls.sql`.
- `.env.local` contains the correct Supabase project URL and anon key.
- You restarted `npm run dev` after editing `.env.local`.

If the insert query fails with `relation "public.admin_profiles" does not exist`, run:

```text
supabase/schema.sql
```

If the insert query fails with a foreign key error, the UUID does not exist in **Authentication -> Users**.

## Security model

- Public users can only read published posts and their translations.
- Drafts are hidden from anonymous users by RLS and server query filters.
- Admin writes require an authenticated Supabase user with a matching `admin_profiles` row.
- The service role key is not used by the browser and is intentionally absent from frontend code.
- `/studio` pages are protected with middleware and server-side admin checks.

## Storage

Create a Supabase Storage bucket named `covers`. The current implementation stores cover image URLs as text so it can later move to Cloudflare R2 by replacing the upload adapter without changing post records.

## Deployment

Set these environment variables in Vercel or Cloudflare Pages:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Run `npm run build` before deployment. Configure Supabase Auth redirect URLs for:

- `http://localhost:3000/studio`
- `https://your-domain.com/studio`

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```
