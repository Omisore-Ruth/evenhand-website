# Evenhand Home Care website

A website for a home healthcare agency: 26 pages, built for stressed families on their phones first.

**Evenhand is a sample agency.** Demo mode shows made-up details, with a notice on every page.

To start a copy for a real client, set `NEXT_PUBLIC_SITE_DEMO=false`. Every missing fact then shows as
`[NEEDS CLIENT INFO: …]`. The area pages and some of the wording also need rewriting for each client. List the facts with:

```bash
npm run needs-info
```

## Run it

```bash
npm install
npm run dev
```

Before every launch or big change:

```bash
npm run lint && npm run typecheck && npm run build
```

## Where to change things

| To change | Edit |
| --- | --- |
| Name, phone, hours, address, licenses | `src/config/site.ts` |
| Services | `src/data/services.ts` |
| Areas | `src/data/locations.ts` |
| Team | `src/data/team.ts` |
| Jobs, pay, benefits, hiring steps | `src/data/jobs.ts` |
| Payment information | `src/data/payers.ts` |
| Homepage questions, steps to start care | `src/data/faqs.ts`, `src/data/steps.ts` |
| Logo files | `public/brand` |
| 3D house, people and scale | `src/components/three` (built from code, no model files) |
| Pictures of the characters | `public/art`, made in `tools/studio` |
| Map: towns, ZIP codes, reach | `src/data/locations.ts` |
| Homepage look, drawings | `src/app/home.css`, `src/components/art` |
| Photos, with source, licence and alt text | `src/data/images.ts` and `public/images` |
| Colours, type and spacing | `src/app/globals.css` |

## The consultation form

It checks answers but **does not send or save them**, and it tells visitors so. Connect a provider in
`src/server/consultation.ts`, at the block marked `CONNECT THE FORM HERE`. The agency needs a signed agreement with a
provider suited to HIPAA first.

## Job applications

The application works the same way, and it isn’t connected either. Connect the agency’s hiring system in
`src/server/application.ts`. For a real opening, fill in the job’s `posting` in `src/data/jobs.ts` and its page adds the
details search engines need to list it. Ask the client to have an employment lawyer check the questions and job ads.

## Before launch

1. Clear every item in `npm run needs-info`.
2. Add real photos. Until then, pages show the site’s own drawings.
3. Have a professional review the privacy and accessibility pages.
4. Recheck local addresses and payment rules against their official sources.
5. Connect both forms, then update the privacy page.
6. Set `NEXT_PUBLIC_SITE_URL`, and set `NEXT_PUBLIC_SITE_DEMO` and `NEXT_PUBLIC_SITE_DRAFT` to `false`.

## Built with

Next.js, TypeScript, Tailwind CSS, Three.js with React Three Fiber, shadcn/ui, React Hook Form, Zod and Lucide. No analytics or trackers.

## Copyright

© 2026 Ruth. All rights reserved. The code is public so you can read it, but please ask before reusing it.
