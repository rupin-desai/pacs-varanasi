# Pulmonary Fibrosis Symposium — Varanasi Registration

Simple Next.js 16 registration app for the **Pulmonary Fibrosis Symposium**, Varanasi (Tuesday, 11 August 2026, 03:00 pm – 06:00 pm).

## What it does

- Public landing page at `/`
- Save-the-date shown fully on the landing page (`public/varanasi-page-1.jpg`, rendered from `public/varanasi-save-the-date.pdf`)
- Single-step registration form: required name, email, mobile, speciality and state, plus optional city
- Registrations stored in the `registrations` MongoDB collection via `POST /api/register`
- Admin login at `/admin/login`
- Admin dashboard at `/admin`
- MongoDB-backed registration storage
- Excel export from admin
- Individual row deletion from admin
- Clear-all registrations action from admin

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

```bash
MONGODB_URI=
MONGODB_DB_NAME=default
ADMIN_PASSWORD=
SESSION_SECRET=
```

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Deployment

See `DEPLOYMENT.md` for the Coolify + MongoDB deployment guide.
