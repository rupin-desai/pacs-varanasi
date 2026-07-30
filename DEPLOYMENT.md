# Coolify Deployment Guide

This app runs as a standard **Next.js Node.js service** on Coolify with a **MongoDB resource**.

## 1. Prerequisites

- Coolify is already installed.
- This repository is connected to Coolify from GitHub, GitLab, or another supported git provider.
- Your domain or subdomain is ready to point to the Coolify server.

## 2. Create or reuse the MongoDB resource

1. Open your MongoDB resource in Coolify.
2. Copy the **internal Mongo URL**.
3. Use that value for `MONGODB_URI`.
4. Set `MONGODB_DB_NAME` to the database you want to use, such as `default`.

Example:

```txt
mongodb://USERNAME:PASSWORD@HOST:PORT/DATABASE?authSource=admin
```

## 3. Create the application service

1. Create a new **Application** in Coolify from this repository.
2. Select the correct branch.
3. Use the default Node.js setup with:
   - **Build Pack:** `Nixpacks`
   - **Base Directory:** `/`
   - **Port:** `3000`
   - **Is it a static site?:** `No`
4. In the Nixpacks advanced section:
   - **Install Command:** leave empty
   - **Build Command:** leave empty
   - **Start Command:** `npm run start`
   - **Publish Directory:** leave empty

Important:

- Do not combine install and build into a single custom command.
- Let Nixpacks handle install and build phases separately.

## 4. Configure environment variables

Add these variables in the Coolify app:

```txt
MONGODB_URI=<your-internal-mongo-url>
MONGODB_DB_NAME=default
ADMIN_PASSWORD=choose-a-strong-password
SESSION_SECRET=choose-a-long-random-secret
```

Optional for future multi-instance deployments:

```txt
NEXT_SERVER_ACTIONS_ENCRYPTION_KEY=base64-encoded-32-byte-key
```

## 5. Attach the domain

1. Add the target domain or subdomain to the Coolify app.
2. Point DNS for that host to your Coolify server IP.
3. Wait for DNS propagation.
4. Let Coolify issue SSL automatically.

## 6. First deployment

Deploy after env vars are configured.

Expected result:

- build completes successfully
- app starts on port `3000`
- `/` shows the agenda first-page image, the name-entry gate, and (after entering a name) the survey
- `/admin/login` shows the admin sign-in page

## 7. Smoke-test checklist

1. Open `/` and confirm the agenda first-page image is fully visible.
2. Enter a name and confirm the survey questions appear.
3. Confirm the survey blocks submission until every question is answered.
4. Submit one complete survey response.
5. Open `/admin/login` and sign in with `ADMIN_PASSWORD`.
6. Confirm the new response appears at the top of the admin table.
7. Test the Excel export button.
8. Confirm `/admin` redirects to `/admin/login` when signed out.

## 8. Backups and operations

- Enable MongoDB backups or snapshots.
- Review Coolify logs after each deploy.
- Restart the app after changing env vars.

## 9. Troubleshooting

### Registration does not save

- Verify `MONGODB_URI` and `MONGODB_DB_NAME`
- Check MongoDB connectivity in Coolify logs
- Confirm the app has been restarted after env changes

### Admin login fails

- Verify `ADMIN_PASSWORD`
- Restart the app after updating env vars

### Admin table is empty

- Submit a test registration from the public form
- Check MongoDB connectivity and app logs
