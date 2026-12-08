# Status

Updated: Dec 8, 2026

## Done
- Photo carousel on auth pages: 3 slides (capitol, capitol facade, Susquehanna sunset) with mouthwash-style frosted dot pill, active dot expands + 5s progress fill, hover-pause, reduced-motion safe; pointer drag/swipe both ways (64px threshold, subtle image tracking), loops infinitely; mid-drag reveals the incoming slide (no blank space)
- Password visibility toggle (phosphor eye icon) on password fields via PasswordInput primitive (components/ui/password-input.tsx); eye bottom-anchored per Figma (16 top / 0 bottom / 6 right on the 40px field, 32x24 hit area). Diagnosis Dec 8: the password input rendered inline-level inside its relative wrapper, so the input's mt-2 counted into the wrapper (48px) and the bottom-anchored eye landed at 24 top; input is now block-level inside the wrapper so the wrapper hugs the 40px field and the eye lands at 16 top
- Dashboard tweaks per Karl (Dec 8): dummy user is Karl (KL / Karl Li / claim #E-12345678), Uncomplicate wordmark dropped (keystone logo only), date above 'Welcome back, Karl'
- App shell (components/AppShell.tsx): global left side nav on shadcn primitives + Phosphor icons (@phosphor-icons/react dist/ssr), Uncomplicate branding, user/claim footer, sign-out; dashboard home built out (next-action certify card, claim status, upcoming payment, quick actions, recent activity)
- Inter font stack with system fallback (shadcn init had dropped the font family)
- shadcn/ui adopted: components.json + Button/Input/Label/Checkbox primitives in components/ui/, theme tokens in app/globals.css mapped to the shipped palette (blue #0F7EE8 primary, green #2A9D63 success variant, borders #D0D5DD/#E4E7EC, error #B42318, radius 4px); sign-in + create-account migrated onto the primitives, visuals unchanged
- Sign-in page prototype from Figma (node 44-245), dummy-data auth, dashboard stub
- Create-account page (/create-account) matching sign-in style; sign-in's green CTA links to it
- Next.js + Tailwind scaffold, live preview at https://karls.design/pa-uc-system/ (official L&I keystone icon, favicon, tab title)

## Screens (planned from Figma node 44-118)
Current state captured as site screenshots: landing, login intro, dashboard (2 frames), weekly cert list, weekly cert steps (9 frames), cert result, individual registration (one ~7-screens-tall mega-form).

Target app: 17 routes.
- Auth shell, no side nav (5): sign-in ✅, create-account ✅, forgot username/password, login intro, landing
- App shell, global left side nav (11): dashboard/home, open claim detail, file a new claim (1 route, stepped), weekly cert list, weekly cert wizard (1 route, stepped), cert result, payments, messages (inbox + thread), documents, determinations & appeals, profile & settings
- Standalone (1): "why this exists" story page, no nav

## Milestones
- [x] M1 · Auth screens on shadcn (sign-in, create-account)
- [x] M2 · App shell: global left side nav + dashboard home (claim status, next action, upcoming payment)
- [ ] M3 · Weekly certification: list + stepped wizard + result (highest-frequency screen; exercises tables, checkboxes, steppers, error states)
- [ ] M4 · File a new claim: break the registration mega-form into steps (eligibility → personal → work history → wages → review → confirmation)
- [ ] M5 · Claim detail + payments
- [ ] M6 · Messages, documents, determinations & appeals
- [ ] M7 · Profile & settings, forgot username/password, login intro
- [ ] M8 · Story page ("why this exists": RIF + real PA UC filing experience, before/after screenshots)

## Parking lot
- fsh.org Engineer - Client posting review (careers page read blocked)

Deploy notes: static export must ship a .nojekyll file on gh-pages or GitHub's Jekyll step hides _next/ assets (404 CSS/JS, unstyled pages). Worktree deploy: copy out/* then touch .nojekyll before committing.
- Demo credentials: demo / test (was demo / uncomplicate)
