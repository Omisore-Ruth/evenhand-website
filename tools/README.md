# The picture studio

`studio/page.tsx` sets up the scenes in `public/art`. To change a picture:

1. Copy the `studio` folder into `src/app`, run `npm run dev` and open `/studio?shot=team` (or any name in `shots`).
2. Take a screenshot with a transparent background and save it in `public/art` as `.webp`.
3. Delete `src/app/studio` again, so it never goes live.

Every person and prop comes from `src/components/three`.
