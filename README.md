This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

### Payment cleanup cron

`vercel.json` schedules `/api/cron/payments/cleanup` to run daily at 00:00 UTC.
The cleanup checks pending Paystack payments that are at least 30 minutes old
and releases stock only after Paystack confirms the payment failed, was
abandoned, or was reversed.

Before deploying, add `CRON_SECRET` to the Vercel project's Environment
Variables for the Production environment. Use a long, random secret and keep
the same value in any other environment where the cron route is called. Vercel
sends this secret to the route in the `Authorization: Bearer ...` header.

Vercel Hobby permits only one cron run per day, so the daily schedule works
on that plan but can leave an eligible reservation held until the next run.
To check payments more frequently, use a Vercel plan that allows frequent
cron schedules and change the schedule in `vercel.json` (for example,
`*/10 * * * *` to run every 10 minutes).

## Backend authentication

The backend uses database-backed sessions and Argon2id password hashes. Before
deploying the schema changes, review and run `npm run db:migrate`. Existing
Clerk user records are preserved; their old ban state becomes `suspended`, and
they must use password reset to set a custom-auth password.

Password reset email requires SMTP configuration: `SMTP_HOST`, `SMTP_PORT`,
and `SMTP_FROM`. Set `SMTP_USER` and `SMTP_PASSWORD` together when the server
requires authentication. `SMTP_SECURE=true` enables TLS explicitly; port 465
also enables it automatically. Set `APP_URL` for reset links, or use the
existing `NEXT_PUBLIC_APP_URL`.

To give an account administrator access, register the account (or identify an
existing account) and set its role from a trusted database session after the
auth migration:

```sql
UPDATE users
SET role = 'super_admin'
WHERE lower(email) = lower('admin@example.com');
```

The administrator then signs in at `/login` with that account and opens
`/admin`. Only `admin` and `super_admin` accounts can enter the admin panel;
`super_admin` is required for changing user roles or deleting accounts.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
