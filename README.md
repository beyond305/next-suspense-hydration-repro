# next-suspense-hydration-repro

Minimal reproduction for a Next.js App Router **production** bug: a
dynamically-rendered page behind a route-level `loading.tsx` renders but
**never hydrates** — its Suspense boundary sticks in the `$~`
(throttled-reveal) comment-marker state and the reveal never fires. No
console errors, no failed requests; every chunk loads and evaluates.

## Reproduce

```bash
npm install
npm run build
npm start          # next start -p 3017
# open http://localhost:3017/demo and click the button — it never increments
```

What you'll see on `/demo`:

- the button never responds (`useState` click handler dead),
- no `__reactFiber$*` keys on any element inside the boundary,
- a `$~` comment marker where healthy pages show `$`:

```js
const w = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT);
const cs = []; while (w.nextNode()) cs.push(w.currentNode.nodeValue);
console.log(cs); // ["$","/$","$~","/$"," "," ","$","/$"]
```

## Ingredients

1. A route segment with `loading.tsx` (`app/demo/loading.tsx`).
2. `export const dynamic = "force-dynamic"` so the route streams.
3. The page content missing the first stream flush — simulated here with a
   150ms server delay (`app/demo/page.tsx`). In our real app no artificial
   delay was needed; SSR HTML size (±60 bytes) flipped the behavior.

Remove `app/demo/loading.tsx`, rebuild, and the identical page hydrates fine
(this is the workaround we shipped).

Originally hit in production on next 15.5.19 / 16.2.4 / 16.2.7 /
16.3.0-preview (webpack and turbopack builds, node 24, macOS + Vercel);
this repro verified on 16.2.7.
