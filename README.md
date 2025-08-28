# Garage Door WordPress – Local Setup & Deployment Guide

This project runs a WordPress-based site for managing garage door service pages by city and location.
It uses **Docker** for local development and supports migration between local and remote environments.

---

## 🔑 Environments & Credentials

- **Local Environment (`development` branch)**

  - Runs via Docker on `http://localhost:8080`.
  - **Initial Setup:** The very first time you run the site locally, WordPress will ask you to create an **admin username & password**.
  - **After Import:** Once you import the remote `.wpress` backup file, the local site will use the **same credentials as the remote site**, because the import overwrites the database.
  - This branch is **not deployed anywhere** — it’s for local development only.

- **Staging Environment (`staging` branch)**

  - Mirrors production but used for client/internal review before go-live.
  - Accessible via the staging server (ask team lead for URL).
  - Uses its own WordPress credentials (contact team lead if you need access).

- **Production Environment (`production` branch)**

  - The live website.
  - Only approved code/content from staging should be merged here.
  - Credentials are restricted and managed privately.

---

## 💻 Running Locally

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop)

### Setup

1. Start services:

   ```bash
   docker compose up
   ```

2. Open [http://localhost:8080](http://localhost:8080) and login with this credential.
   ```
      username: admin
      password: admin
   ```
3. Install **WP All-in-One Migration** plugin.
4. From the **remote site (staging or production)**:

   - Export backup via **WP All-in-One Migration**.
     ![Export Backup Screenshot](doc/images/all-in-one-wp-1.jpg)
   - Download the `.wpress` file.

5. On your **local site**:

   - Import the `.wpress` file via **WP All-in-One Migration**.
     ![Import Backup Screenshot](doc/images/all-in-one-wp-2.jpg)
   - Log in using that environment’s credentials (import overwrites users).

6. Clear caches:

   - **Divi Cache**: WP Admin → Divi → Theme Options → Builder → Advanced → Static CSS File Generation → Clear.
     ![Divi Cache Screenshot](doc/images/all-in-one-wp-3.jpg)
   - Any other installed cache plugins.

---

## 🏙️ Adding a New City / Service Page

### Adding a New City

1. In **WordPress Admin**, go to **Cities → Add New City**.
2. Enter the **city name** in the title field.
3. Fill in all required **ACF (Advanced Custom Fields)** fields (e.g., service areas, phone number, meta description).
4. Publish the city page.
5. Verify the city page displays correctly on the site.

### Adding a New Service

1. In **WordPress Admin**, go to **Services → Add New Service**.
2. Enter the **service name** in the title field.
3. Fill in all required **ACF fields** (e.g., description, related cities, SEO fields).
4. Publish the service page.
5. Confirm it appears correctly on the front end.

---

## ✏️ Editing Header & CTAs

### Editing the Global Header

1. Go to **WP Admin → Divi → Theme Builder**.
2. Locate the **Global Header** template.
3. Click the **pencil (edit) icon** to open it.
   ![Header Divi Screenshot](doc/images/deploy-1.jpg)
   ![Header Divi Screenshot](doc/images/deploy-2.jpg)

### Editing the Global Hero CTA (Call-to-Action)

1. Go to **WP Admin → Divi → Divi Library**.
2. Locate the **CTA Strip Section** (global).
   ![CTA Divi Screenshot](doc/images/deploy-3.jpg)
3. Click **Build on the Frontend**.
   ![CTA Divi Screenshot](doc/images/deploy-4.jpg)
4. Make your edits directly in the global section.
   ![CTA Divi Screenshot](doc/images/deploy-5.jpg)
5. Save changes — updates will apply site-wide wherever this global section is used.

---

## 🚀 Deployment Steps

1. **Work locally** on the `development` branch.

   - Keep this branch for local testing only.
   - When ready to push changes, commit to `development` and then create a pull request into `staging`.

2. **Backup staging or production** (target environment).

   - WP All-in-One Migration → Export → File
   - Download the `.wpress` file as a safety copy.

3. **Deploy changes**

   - Merge your changes into the `staging` branch and deploy to staging server.
   - After testing/approval, merge `staging` → `production`.
   - On the remote WordPress site, import the updated `.wpress` file if content changes are required.
   - Re-login with that environment’s credentials.
   - Clear Divi cache + other caches.

4. **Verify deployment**

   - Check homepage, city pages, and service pages.
   - Test all CTAs, contact forms, and phone links.
