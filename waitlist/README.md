# TubeTell

**Platform for discovering and organizing practical knowledge from online video content.**

## Status
- ✅ Waitlist with double opt-in (TypeScript + Next.js 16)
- ✅ Verified domain email (`onboarding@tubetell.app`)
- ✅ Terminal-based analytics (`npx tsx scripts/check-leads.ts`)

## Stack
- **Frontend**: Next.js 16 · App Router · TypeScript · Tailwind CSS
- **Database**: Supabase (PostgreSQL — lead management)
- **Email**: Resend (verified domain sending)
- **Analytics**: Built-in terminal scripts + Supabase

## Development
```bash
npm run dev                       # Local dev server (port 3000)
npx tsx scripts/check-leads.ts              # View all leads from terminal
npx tsx scripts/check-resend-domains.ts    # Check Resend DNS status
npx tsx scripts/check-email.ts              # Check email delivery status
```

## Architecture
```
app/
├── api/subscribe/route.ts     # Form submission + email sending
├── api/confirm/route.ts       # Token confirmation (planned)
├── api/analytics/route.ts     # Event collection (stub)
├── page.tsx                   # Landing page
├── confirm/page.tsx           # Confirmation page
├── unsubscribe/page.tsx       # Unsubscribe flow
└── privacy/page.tsx           # Privacy policy
lib/
└── recommendations.ts         # Lead scoring + content analysis (stub)
scripts/
├── check-leads.ts      # Terminal: list Supabase leads
├── check-resend-domains.ts  # Terminal: DNS verification status
├── check-email.ts      # Terminal: email delivery status
└── debug-resend.ts     # Terminal: debug env + Resend API
```

## Coming Later
- AI-powered content analysis pipeline
- Team collaboration features
- Advanced analytics dashboard

## Environment
See `.env.example` for required variables.
Secrets should never be committed to the repository.