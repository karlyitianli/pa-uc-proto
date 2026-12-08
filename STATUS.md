# Status

Updated: Dec 8, 2026

## Done
- shadcn/ui adopted: components.json + Button/Input/Label/Checkbox primitives in components/ui/, theme tokens in app/globals.css mapped to the shipped palette (blue #0F7EE8 primary, green #2A9D63 success variant, borders #D0D5DD/#E4E7EC, error #B42318, radius 4px); sign-in + create-account migrated onto the primitives, visuals unchanged
- Sign-in page prototype from Figma (node 44-245), dummy-data auth, dashboard stub
- Create-account page (/create-account) matching sign-in style; sign-in's green CTA links to it
- Next.js + Tailwind scaffold, live preview at https://karls.design/pa-uc-proto/ (official L&I keystone icon, favicon, tab title)

## Open
- Weekly certification flow (next screen)
- "Why this exists" story page: RIF + real PA UC filing experience, before/after screenshots
- Filing and appeal navigation flows

## Parking lot
- fsh.org Engineer - Client posting review (careers page read blocked)

Deploy notes: static export must ship a .nojekyll file on gh-pages or GitHub's Jekyll step hides _next/ assets (404 CSS/JS, unstyled pages). Worktree deploy: copy out/* then touch .nojekyll before committing.
