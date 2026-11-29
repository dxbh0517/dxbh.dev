# dxbh.dev

Source for [dxbh.dev](https://dxbh.dev): the open-source work of dxbh, set as an
anime episode guide.

- **Episodes:** [dxbh-ui](https://github.com/dxbh0517/dxbh-ui),
  [dxbh-skills](https://github.com/dxbh0517/dxbh-skills),
  [better-auth-plugins](https://github.com/dxbh0517/better-auth-plugins),
  [switchyard](https://github.com/dxbh0517/switchyard) and
  [evolution-omarchy](https://github.com/dxbh0517/evolution-omarchy).
- **Origins:** the parts that came out of anidub, Kōryaku and Kanshelf.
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
`app/base.css` hold the design tokens (Hallmark's Console theme); `app/site.css`
is the page.
