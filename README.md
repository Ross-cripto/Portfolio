# Rosniel Allesta, portfolio

One page about a Product Engineer: the four layers of a product, one full-colour section per job
and product, and scenes that advance with the scroll.

**Live:** https://portfolio-ross.vercel.app

## Stack

- **Next.js 15** (App Router, static), **React 19**, **TypeScript** (strict)
- `next/font` for Funnel Display and Funnel Sans, `next/image` for the product captures
- Plain CSS in `app/globals.css` and plain DOM scripts for the motion: no UI or animation library
- Vercel Web Analytics

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All the copy**: profile, layers, jobs, products, tools and labels |
| `components/` | The page, rendered on the server. `PageMotion.tsx` is the only client component |
| `drawings/` | One SVG per drawing, put into the HTML when the site is built; `drawings/tools/` has the technology icons |
| `images/` | Product captures |
| `lib/motion/` | Everything that moves: pure logic (levels, poses, routes) and what touches the page |
| `tests/` | Tests of the pure logic, of the drawing's parts and of the pinned layout |

`public/Rosniel-Allesta-CV.pdf` repeats the copy and dates of `content/site.ts` and must change with it.

## How a scene works

An element with `data-scene` and `data-levels` is a scene. The scroll position picks a level, and
every element inside it with `data-level` is marked `is-done`, `is-current` or `is-next`; the
styles do the rest. The sections stay pinned only under the condition in `lib/motion/media.ts`,
which the stylesheet repeats. With reduced motion or without scripts, every scene shows complete
and still.

`data-only-level` shows an element on that level alone, `data-camera` lists the horizontal centre
of each level in percent, `data-pin` marks a second element that can stay pinned, and `data-pick`
and `data-pause` are the hero's buttons.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm test
pnpm lint && pnpm typecheck
pnpm build
```

## Credits

The shop footage in the Albedo captures is from Intel IoT DevKit, CC BY 4.0.

## License

MIT, see `LICENSE.TXT`.
