# National SARD-ILD Symposium Registration

Simple Next.js 16 registration app for the **National SARD-ILD Symposium**.

## What it does

- Public landing page at `/`
- Poster shown fully on the landing page
- Registration form with required name, email, mobile, speciality, and state
- Agenda table extracted from `public/details.jpg`
- Agenda PDF download button using `public/SARD ILD SYMPOSIUM_Agenda (1).pdf`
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
