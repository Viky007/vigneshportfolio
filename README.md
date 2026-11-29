# Vignesh P – Technology & Automation Solutions

**Tagline:** *Building Digital Solutions That Work.*  
**Positioning:** Freelance Developer & AI Automation Specialist

A modern, multi-page freelance technology and automation agency website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, **Lucide React**, and **Google Apps Script + Google Sheets** for real enquiry persistence.

---

## Features

- **Six Dedicated Pages + Service Detail Routes**
  - `/` – Home (Interactive 3D Hero with WebGL & reduced-motion fallback, Services Overview, Why Choose Us, Featured Projects, How We Work, CTA)
  - `/about` – About, Mission, Vision, Engineering Timeline, Technical Skills & Core Stack
  - `/services` & `/services/[slug]` – Detailed Services with Features, Benefits, Use Cases, Technologies, and pre-filled `Get a Quote` actions
  - `/projects` – Filterable Portfolio (`All`, `Web Development`, `AI & Machine Learning`, `Automation`, `Python Development`) with detail modals
  - `/pricing` – Service-based "Starting From" pricing across Website Development, AI & Automation, and Python & Data
  - `/contact` – Direct Email, WhatsApp prefilled chat button, LinkedIn, GitHub, and live Project Enquiry Form
- **Production Enquiry Form + Google Sheets Integration**
  - Client & server validation, loading state, duplicate-submission prevention, honeypot spam protection, and formula-injection sanitization
  - Persists every valid enquiry into the **Vignesh P – Client Enquiries** Google Sheet via Google Apps Script (`LockService` + `SpreadsheetApp.flush()`)
- **SEO & Accessibility**
  - Per-page titles, meta descriptions, Open Graph metadata, `/sitemap.xml`, `/robots.txt`, semantic landmarks, keyboard navigation, and `prefers-reduced-motion` support

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **3D Visualization:** Three.js & `@react-three/fiber`
- **Icons:** Lucide React
- **Enquiry Backend:** Google Apps Script (`google-apps-script/Code.gs`) + Google Sheets

---

## Installation & Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

> Never commit `.env.local` or private credentials to version control.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build & Lint Commands

```bash
npm run lint
npm run build
npm run start
```

---

## Google Sheets & Google Apps Script Setup

Follow these steps to connect the enquiry form to a live Google Sheet:

### Step 1: Create the Google Sheet

1. Open [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet.
2. Rename the spreadsheet to:
   **`Vignesh P – Client Enquiries`**
3. Rename the first tab (or let the script auto-create it) to **`Enquiries`**.
4. Optionally add these exact column headers in Row 1 (the script also auto-creates them if empty):
   - `Submission Date`
   - `Full Name`
   - `Company Name`
   - `Email`
   - `Phone`
   - `Selected Service`
   - `Project Description`
   - `Budget`
   - `Timeline`
   - `Contact Preference`
   - `Enquiry Status`
   - `Preferred Analytics Tool`

### Step 2: Add the Google Apps Script Code

1. Inside your **Vignesh P – Client Enquiries** spreadsheet, open **Extensions → Apps Script**.
2. Delete any placeholder code in `Code.gs`.
3. Copy the entire contents of [`google-apps-script/Code.gs`](./google-apps-script/Code.gs) from this repository and paste it into `Code.gs`.
4. Save the project (`Ctrl+S`) and name it **Vignesh P Enquiries API**.

> **Optional standalone script:** If you create the Apps Script independently rather than inside the sheet, open **Project Settings → Script Properties** in Apps Script and add `SPREADSHEET_ID` with your Google Sheet ID.

### Step 3: Deploy Apps Script as a Web App

1. In the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Configure:
   - **Description:** `Vignesh P Client Enquiries v1`
   - **Execute as:** `Me` (your Google account)
   - **Who has access:** `Anyone`
4. Click **Deploy**, authorize the requested Google Sheets permissions, and copy the **Web app URL** (it ends with `/exec`).

### Step 4: Configure the Endpoint in the Next.js App

1. Paste the copied `/exec` URL into `.env.local`:
   ```env
   NEXT_PUBLIC_APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycb.../exec
   ```
2. Restart `npm run dev` (or add `NEXT_PUBLIC_APPS_SCRIPT_URL` in your hosting provider's Environment Variables and redeploy).

### Step 5: Test the Integration

1. **Quick Endpoint Check (PowerShell / curl):**
   ```bash
   curl -L "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
   ```
   Expected response:
   ```json
   {"status":"success","message":"Vignesh P Client Enquiries endpoint is active."}
   ```
2. **Test POST Submission:**
   ```bash
   curl -L -X POST "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec" \
     -H "Content-Type: text/plain;charset=utf-8" \
     -d '{"fullName":"Test Client","companyName":"Demo Co","email":"test@example.com","phone":"+91 9876543210","selectedService":"Website Development","projectDescription":"Testing the Google Sheets enquiry integration end to end.","budget":"₹10,000–₹25,000","timeline":"1–2 Weeks","contactPreference":"WhatsApp"}'
   ```
3. **Browser UI Verification:**
   - Open `/contact` (or click **Get a Quote** on `/services` or `/pricing`).
   - Fill out the enquiry form and click **Submit Project Enquiry**.
   - Confirm the green success banner appears and check the **Enquiries** tab in **Vignesh P – Client Enquiries**—a new row should appear with `Enquiry Status` set to **`New`**.

---

## Customizing Pricing & Portfolio Data

- **Pricing:** Edit [`src/data/pricing.ts`](./src/data/pricing.ts) to update starting prices or package inclusions.
- **Services:** Edit [`src/data/services.ts`](./src/data/services.ts).
- **Projects:** Edit [`src/data/projects.ts`](./src/data/projects.ts).
- **Brand / Contact Details:** Edit [`src/data/site.ts`](./src/data/site.ts).

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add Environment Variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL` → your production domain (e.g. `https://vigneshp.dev`)
   - `NEXT_PUBLIC_APPS_SCRIPT_URL` → your Google Apps Script Web App `/exec` URL
4. Deploy. `sitemap.xml` and `robots.txt` are automatically generated by Next.js App Router.
