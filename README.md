# pa-uc-proto

A redesign of Pennsylvania's unemployment compensation system.

The system is famously hard to use at the exact moment people can least afford
friction. This project reimagines the claimant experience end to end: filing,
weekly certifications, appeal navigation, and the path back to work.

## Working title

**Uncomplicate.** The pitch is that filing a claim should be uncomplicated.

## Roadmap (draft)

- [ ] Map the current claimant journey and its failure points
- [ ] Job stories for the core moments (file, certify, appeal, payment status)
- [ ] Design explorations (Figma)
- [ ] Service blueprint and policy constraints
- [ ] Prototype of the redesigned claim flow

## Contributing

Open an issue or start a discussion. Design work lives in Figma; links and
context land here.

## Prototype

Next.js + TypeScript + Tailwind. The sign-in page follows the Figma design
("PA UC System", Landing, Sign-in, Dashboard page) with the real system's
screens kept as the before-picture.

```
npm install
npm run dev
```

Demo credentials (dummy data in `lib/fixtures.ts`): username `demo`,
password `uncomplicate`. Signing in routes to the dashboard stub.

The capitol photo is licensed stock; swap it for the shot in the Figma file
when the design is finalized.

Project milestones and open work live in [STATUS.md](STATUS.md).
