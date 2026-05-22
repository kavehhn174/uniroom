# UniRoom User Frontend — Architecture

Production-oriented Vue 3 SPA for University of Bologna students. **User app only** — no admin dashboard, no backend in this repo.

---

## 1. Project overview

| Item | Choice |
|------|--------|
| Framework | Vue 3 + Composition API + `<script setup>` |
| Language | **TypeScript** — types for API/models, faster refactors at scale |
| Build | Vite 6 |
| UI | PrimeVue v4 styled mode + `@primevue/themes` (Aura extended) |
| State | Pinia (domain stores) |
| HTTP | Axios + interceptors + modular API services |
| Utilities | VueUse (theme, debounce, storage) |
| Styles | SCSS partials + Prime design tokens + `--ur-*` semantic vars |

---

## 2. Architecture rationale

- **Feature modules** (`src/modules/*`) own pages and future module-specific components; **shared** UI lives in `src/components`.
- **App shell** (`src/app`) owns router, guards, plugins, Pinia — cross-cutting, not business UI.
- **Services layer** isolates HTTP; **mappers** normalize backend shapes; stores orchestrate UI state and call services.
- **Layout-based routing** — public (`DefaultLayout`), auth (`AuthLayout`), app (`AppLayout` with sidebar).
- **PrimeVue-first** — wrappers only where we need consistent app chrome (EmptyState, ListingCard); avoid re-wrapping every Prime component.
- **Multi-step listing form** (see §11) — better on mobile, clearer validation per section, maps to backend partial saves later.

---

## 3. Folder structure

```text
frontend-user/
├── public/                    # favicon, static files
├── require/                   # YOU deliver assets here → see required-assets.txt
├── src/
│   ├── app/
│   │   ├── guards/            # auth, guest, verified
│   │   ├── plugins/           # PrimeVue, services
│   │   ├── providers/         # future i18n, analytics
│   │   ├── router/routes/     # split route files
│   │   ├── store/             # Pinia stores
│   │   └── theme/             # UniRoom preset (definePreset)
│   ├── assets/styles/         # SCSS tokens, layout, utilities
│   ├── components/
│   │   ├── common/            # AppPage, EmptyState, skeletons
│   │   ├── layout/            # Header, footer, nav, theme
│   │   ├── listings/               # ListingCard, badges, save
│   │   ├── auth/
│   │   ├── profile/           # (future field groups)
│   │   └── saved/             # (future folder picker)
│   ├── composables/
│   ├── constants/
│   ├── layouts/
│   ├── modules/               # feature pages + local components later
│   ├── services/api|mappers|queries/
│   ├── types/
│   ├── utils/
│   ├── views/                 # NotFound only (global)
│   ├── App.vue
│   └── main.ts
├── .env.example
├── ARCHITECTURE.md
└── README.md
```

---

## 4. Routing plan

| Path | Name | Auth | Layout |
|------|------|------|--------|
| `/` | home | — | default |
| `/browse` | browse | — | default |
| `/listings/:id` | listing-detail | — | default |
| `/users/:id` | user-public | — | default |
| `/auth/login` | login | guest | auth |
| `/auth/register` | register | guest | auth |
| `/auth/verify-email` | verify-email | — | auth |
| `/auth/forgot-password` | forgot-password | guest | auth |
| `/auth/reset-password` | reset-password | guest | auth |
| `/app` | dashboard | auth + verified | app |
| `/app/my-listings` | my-listings | auth + verified | app |
| `/app/listings/new` | create-listing | auth + verified | app |
| `/app/listings/:id/edit` | edit-listing | auth + verified | app |
| `/app/saved` | saved | auth + verified | app |
| `/app/folders` | folders | auth + verified | app |
| `/app/settings/profile` | profile-settings | auth + verified | app |
| `/app/settings/account` | account-settings | auth + verified | app |

Guards (`src/app/guards/index.ts`):

- `requiresGuest` → redirect authenticated users to dashboard
- `requiresAuth` → login with `?redirect=`
- `requiresVerified` → verify-email flow

All feature routes are **lazy-loaded**.

---

## 5. State management (Pinia)

| Store | Responsibility |
|-------|----------------|
| `auth` | Session user, tokens hydrate, login/register/logout |
| `user` | Profile + account settings payload, quota fields |
| `listingsBrowse` | Public list filters, items, pagination meta |
| `listingsMine` | Owner listings, live count vs `LIMITS.MAX_LIVE_LISTINGS` |
| `saved` | Saved items, folder filter, toggle save |
| `folders` | CRUD folders, max 5 enforcement |
| `ui` | Theme mode (light/dark/system), mobile nav, filter drawer |

**Not in Pinia (future):** server cache → TanStack Query in `services/queries/`.

---

## 6. API layer

- `services/api/client.ts` — axios instance, Bearer token, 401 refresh queue
- `services/api/errors.ts` — `normalizeApiError()` for toasts and form errors
- `services/api/modules/*.api.ts` — domain endpoints
- `services/mappers/*` — snake_case → frontend models

**Env:** `VITE_API_BASE_URL` (see `.env.example`).

**Future:** plug analytics headers in request interceptor; chat WebSocket separate from REST.

---

## 7. Theme & design tokens

- PrimeVue: `UniRoomPreset` extends Aura (`src/app/theme/uniroom-preset.ts`)
- Dark mode: class `.uniroom-dark` on `<html>` via `useUiStore`
- App tokens: `--ur-*` in `_tokens.scss` (spacing, radius, max width)
- Customize brand: edit preset semantic `primary` and surface maps — no legacy `theme.css`

---

## 8. Page / module breakdown

### Home `/`
- **Purpose:** Landing, value prop, CTA to browse/register
- **Auth:** None
- **UI blocks:** Hero, search CTA, how-it-works, trust/footer
- **Components:** Button, Card, AppPage
- **Stores:** —
- **API:** —
- **States:** Optional hero image missing → gradient fallback
- **Mobile:** Stacked hero, full-width CTAs

### Browse `/browse`
- **Purpose:** Search, filter, sort, paginate listings
- **Auth:** None (save requires auth → prompt login)
- **UI blocks:** Filter bar, sort, grid, paginator, mobile filter Drawer
- **Components:** ListingFilterBar*, ListingSortControls*, ListingCard, ListingCardSkeleton, Paginator, Drawer
- **Stores:** `listingsBrowse`, `ui.filterDrawerOpen`
- **API:** `listingsApi.list`
- **States:** Skeleton grid, EmptyState, ErrorState + retry
- **Mobile:** Filter in Drawer; single-column cards

### Listing detail `/listings/:id`
- **Purpose:** Full listing, contact, save to folder
- **Auth:** None to view; save → auth
- **UI blocks:** Gallery, summary, badges, location, contact, related, report stub
- **Components:** Galleria*, Panel, Tag, SaveListingButton, Dialog (folder picker)
- **Stores:** `saved`, `folders` (on save)
- **API:** `listingsApi.getById`, `related`, `savedApi`
- **States:** Page skeleton; expired → Message banner
- **Mobile:** Sticky contact bar; swipe gallery

### Register `/auth/register`
- **Purpose:** Account creation
- **Auth:** Guest
- **UI blocks:** AuthCard, fields, terms, SocialLoginPlaceholder
- **Stores:** `auth`
- **API:** `authApi.register` → redirect verify-email
- **Mobile:** Single column card

### Login `/auth/login`
- **Purpose:** Email + password
- **Auth:** Guest
- **API:** `authApi.login`
- **Future:** Google OAuth via `FEATURES.googleOAuth`

### Verify email `/auth/verify-email`
- **Purpose:** OTP entry, resend
- **Auth:** Optional (logged-in unverified)
- **API:** `authApi.verifyEmail`, `resendVerification`

### Forgot / Reset password
- **API:** `forgotPassword`, `resetPassword` (token in query)

### Dashboard `/app`
- **Purpose:** Quota summary, quick actions, recent saved
- **Auth:** Verified
- **Stores:** `user`, `listingsMine`, `saved`
- **UI:** Message banners for 3 listings / 30 days / 90-day window (`LIMITS`)

### My listings `/app/my-listings`
- **Purpose:** Manage own listings (pause/edit/delete)
- **Stores:** `listingsMine`
- **API:** `listingsApi.mine`, pause, delete
- **States:** Empty → post CTA; quota full → disable create

### Create listing `/app/listings/new`
- **Purpose:** Multi-step publish flow
- **Stores:** local wizard state + `listingsMine` on success
- **API:** create, uploadPhoto
- **See §11**

### Edit listing `/app/listings/:id/edit`
- Same wizard, prefilled; `listingsApi.update`

### Saved `/app/saved`
- **Purpose:** All saved + folder tabs
- **Stores:** `saved`, `folders`
- **API:** `savedApi.list`
- **Empty:** EmptyState #8

### Folders `/app/folders`
- **Purpose:** Create/rename/delete (max 5)
- **Stores:** `folders`
- **Dialog:** create folder; max limit Message

### Profile settings `/app/settings/profile`
- **Fields:** name, bio, avatar, phone + visibility toggle
- **API:** `userApi.updateProfile`

### Account settings `/app/settings/account`
- **Fields:** email change, password, delete account
- **API:** `userApi.updateAccount`

### Public profile `/users/:id`
- **Purpose:** Lister trust view + their listings
- **API:** `userApi.getPublicProfile`, `listingsApi.list` by user

\*Components marked with `*` are planned in `components/listings/` — add during implementation phase.

---

## 9. Reusable components (main list)

**Layout:** AppHeader, AppFooter, MobileNav, ThemeToggle  
**Common:** AppPage, EmptyState, ErrorState, PageSkeleton  
**Listings:** ListingCard, ListingCardSkeleton, ListingBadgeList, SaveListingButton, ListingFilterBar (TBD), ListingSortControls (TBD)  
**Auth:** AuthCard, SocialLoginPlaceholder  
**Saved (TBD):** FolderPickerDialog, CreateFolderDialog  

---

## 10. Forms strategy

- **Composable:** `useFormState()` — values, touched, errors, `validate()` compatible with PrimeVue Form / FormField when added
- **PrimeVue:** InputText, Password, InputNumber, Select, DatePicker, ToggleSwitch, Checkbox, Textarea, FileUpload
- **Errors:** map `normalizeApiError().fieldErrors` to fields
- **Auth forms:** single step each
- **Listing form:** multi-step wizard (`LISTING_FORM_STEPS`), sticky stepper on desktop, progress bar on mobile
- **Conditional:** `approximateBills` visible only if `billingType === 'excluded'`
- **Contact:** dynamic channel fields from `CONTACT_CHANNELS`
- **Validation summary:** Message on review step

---

## 11. Create / edit listing — multi-step (justified)

**Choice: multi-step (7 steps)** over one long form.

| Reason | Detail |
|--------|--------|
| Mobile UX | One screen per concern; less scroll fatigue |
| Trust | Review step before publish |
| Validation | Fail fast per section |
| Future | Premium fields as extra step; draft save per step |

Steps: Basics → Pricing & bills → Home details → Location → Contact → Photos & description → Review.

---

## 12. Future extensibility

| Feature | Plug-in location |
|---------|------------------|
| Premium tier | `FEATURES.premiumTier`, `user.profile.tier`, dashboard banners |
| Promoted listings | `ListingCard` badge + browse sort option |
| Google OAuth | `SocialLoginPlaceholder`, `authApi`, feature flag |
| In-app chat | New module `modules/chat/`, route + layout slot; keep REST client separate |
| Notifications | `app/providers/notifications`, header Badge |
| Map search | `composables/useMapSearch`, env `VITE_MAPBOX_TOKEN` |
| i18n | `vue-i18n` in providers, `constants` → locale files |
| Analytics | interceptor + `composables/useAnalytics` |
| PWA | `vite-plugin-pwa` in vite.config |
| Query cache | `services/queries/` |

---

## 13. Environment variables

See `.env.example`. Copy to `.env.local` for development.

---

## 14. Local development

```bash
cd frontend-user
cp .env.example .env.local
npm install
npm run dev
```

```bash
npm run build    # production build
npm run typecheck
```

Point `VITE_API_BASE_URL` at your backend when ready.

---

## 15. Asset handoff

Deliver files listed in `require/required-assets.txt` into `require/`, then move to:

- `public/` — favicon, og image
- `src/assets/images/` — hero, illustrations, placeholders
