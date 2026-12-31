# styleworks
CSS styles and (very) simple UI elements I created for my own use.

It is definitely not complete - or useful to anyone.

## Tech Stack

- [solid-js](https://www.solidjs.com/)
- [radashi](https://radashi.js.org)
- [Vite](https://vite.dev/)
- [pnpm](https://pnpm.io)
- [tsdown](https://tsdown.dev)

**Note** The official tsdown template for solid is on solid _v1_, not v2.

The updates to make are:

- in `package.json` :
  - update to solid-js 2.0.0
  - add @solid-js/web as a peerDependency
  - switch from `rolldown-plugin-solid` to `@rolldown-plugin/solid` (update `tsdown.config.ts` to match).
  - switch from `vite-plugin-solid` to `@solidjs/vite-plugin` (update `vite.config.ts` to match).

- in `tsconfig.json` 
  - update the `jsxImportSource` line to :
```
   "jsxImportSource": "@solidjs/web"
```

