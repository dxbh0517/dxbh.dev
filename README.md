# dxbh.dev

Source for [dxbh.dev](https://dxbh.dev): the open-source work of dxbh, styled
like a 90s TV broadcast.

- **Releases:** [dxbh-ui](https://github.com/dxbh0517/dxbh-ui),
  [dxbh-skills](https://github.com/dxbh0517/dxbh-skills),
  [better-auth-plugins](https://github.com/dxbh0517/better-auth-plugins),
  [switchyard](https://github.com/dxbh0517/switchyard) and
  [evolution-omarchy](https://github.com/dxbh0517/evolution-omarchy).
- **Origins:** the parts that came out of anidub, Koryaku and Kanshelf.
- **Mark:** [`public/logo.svg`](public/logo.svg), the ui.dxbh.dev tile and "D"
  without the "UI" tag (also `app/icon.svg`).

Every fact on the page lives in [`app/content.ts`](app/content.ts). Only
open-source work goes there.

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm typecheck
pnpm build
```

Next.js 16 (App Router, fully static) with plain CSS. `app/tokens.css` and
`app/base.css` hold the design tokens (a custom Hallmark direction: muted
indigo, flat pastel cels, Dela Gothic One, Zen Kaku Gothic New, VT323);
`app/scroll-motion.tsx` holds the GSAP scroll choreography;
`app/site.css` is the page.
