# Pentagon Prime Website — Routes & Structure

Next.js App Router under `src/app`. Route groups `(public)` and `(dashboard)` are organizational only — they do **not** appear in the URL.

---

## URL Routes → Files

### Public (`src/app/(public)/`)

| Route | File |
|-------|------|
| `/` | `src/app/(public)/page.js` |
| `/about` | `src/app/(public)/about/page.js` |
| `/air-lines` | `src/app/(public)/air-lines/page.js` |
| `/blog` | `src/app/(public)/blog/page.js` |
| `/contact` | `src/app/(public)/contact/page.js` |
| `/customer-request-form` | `src/app/(public)/customer-request-form/page.js` |
| `/customer-request-form/tariff-results` | `src/app/(public)/customer-request-form/tariff-results/page.js` |
| `/error-submission` | `src/app/(public)/error-submission/page.js` |
| `/gallery` | `src/app/(public)/gallery/page.js` |
| `/help` | `src/app/(public)/help/page.js` |
| `/inco-terms` | `src/app/(public)/inco-terms/page.js` |
| `/news` | `src/app/(public)/news/page.js` |
| `/product` | `src/app/(public)/product/page.js` |
| `/service` | `src/app/(public)/service/page.js` |
| `/service/[slug]` | `src/app/(public)/service/[slug]/page.js` |
| `/shipping-lines` | `src/app/(public)/shipping-lines/page.js` |
| `/shipping-terms` | `src/app/(public)/shipping-terms/page.js` |
| `/submitted` | `src/app/(public)/submitted/page.js` |
| `/tools` | `src/app/(public)/tools/page.js` |

### Auth (`src/app/auth/`)

| Route | File |
|-------|------|
| `/auth/login` | `src/app/auth/login/page.js` |
| `/auth/register` | `src/app/auth/register/page.js` |
| `/auth/forgot-password` | `src/app/auth/forgot-password/page.js` |
| `/auth/reset-password` | `src/app/auth/reset-password/page.js` |

### Dashboard (`src/app/(dashboard)/`)

| Route | File |
|-------|------|
| `/dashboard` | `src/app/(dashboard)/dashboard/page.js` |
| `/dashboard/accounts` | `src/app/(dashboard)/dashboard/accounts/page.js` |
| `/dashboard/jobs` | `src/app/(dashboard)/dashboard/jobs/page.js` |
| `/dashboard/settings` | `src/app/(dashboard)/dashboard/settings/page.js` |
| `/dashboard/shipments` | `src/app/(dashboard)/dashboard/shipments/page.js` |
| `/dashboard/tracking` | `src/app/(dashboard)/dashboard/tracking/page.js` |

**Total:** 29 page routes. No `pages/` router and no `route.js` API handlers under `src/app`.

---

## Folder Structure & Flows

```
src/app/
├── layout.js                      # Root layout
├── globals.css
│
├── (public)/                      # Marketing & public site
│   ├── layout.js                  # Public layout (header / footer)
│   ├── page.js                    # Home
│   ├── components/                # Shared public / home sections
│   │   ├── home/
│   │   └── sections/
│   ├── about/                     # Company info
│   ├── product/                   # Product overview
│   ├── service/                   # Services list + detail
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── [slug]/page.js         # Dynamic service detail
│   ├── contact/                   # Contact form
│   ├── customer-request-form/     # Quote / tariff request flow
│   │   ├── page.js
│   │   ├── CustomerRequestForm.js
│   │   └── tariff-results/        # Results after form submit
│   ├── submitted/                 # Success confirmation
│   ├── error-submission/          # Submission error state
│   ├── blog/ · news/ · gallery/   # Content / media
│   ├── help/                      # Help / FAQ / resources
│   ├── tools/                     # Fair quotation, CBM, estimation tools
│   ├── inco-terms/                # Incoterms reference
│   ├── shipping-terms/            # Shipping terms reference
│   ├── shipping-lines/            # Ocean carriers
│   └── air-lines/                 # Air carriers
│
├── auth/                          # Authentication flow
│   ├── layout.js                  # Auth shell
│   ├── login/
│   ├── register/
│   ├── forgot-password/
│   └── reset-password/
│
├── (dashboard)/                   # Authenticated app area
│   └── dashboard/
│       ├── layout.js              # Dashboard shell (sidebar / topbar)
│       ├── page.js                # Overview
│       ├── components/            # Stat cards, tables, mock data
│       ├── shipments/
│       ├── tracking/
│       ├── jobs/
│       ├── accounts/
│       └── settings/
│
├── component/                     # App-level shared UI (e.g. header)
└── utils/                         # Shared helpers / colors
```

Related outside `src/app`:

```
src/
├── components/                    # Reusable UI (cards, route map, header)
├── store/                         # Client state (e.g. customerRequestStore)
└── ...
```

---

## Main Flows

### 1. Public browsing
`/` → about / product / service / blog / news / gallery / help / tools / reference pages → `/contact`

### 2. Quote / tariff request
`/customer-request-form` → `/customer-request-form/tariff-results` → `/submitted`  
On failure → `/error-submission`  
State for this flow lives in `src/store/customerRequestStore.jsx`.

### 3. Authentication
`/auth/login` or `/auth/register` → (forgot) `/auth/forgot-password` → `/auth/reset-password`

### 4. Dashboard (post-login)
`/dashboard` → shipments / tracking / jobs / accounts / settings  
Shell: `(dashboard)/dashboard/layout.js` with sidebar + topbar components.

### Layout hierarchy

| Scope | Layout file |
|-------|-------------|
| App root | `src/app/layout.js` |
| Public pages | `src/app/(public)/layout.js` |
| Service section | `src/app/(public)/service/layout.js` |
| Auth pages | `src/app/auth/layout.js` |
| Dashboard | `src/app/(dashboard)/dashboard/layout.js` |
