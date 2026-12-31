# @styleworks/ui-solid

Small components to use with `solid-js`. needs the companion styles package.

## Using in code
All the components are in the main package.
```ts
import { Icon, IconBtn, Toggle, Flex } from '@styleworks/ui-solid';
```

The bundled icons are in a `icons` sub-package.
```ts
import {pause_fill} from '@styleworks/ui-solid/icons';
```

## Development

- Install dependencies:

```bash
pnpm install
```

- Run the playground:

```bash
npm run playground
```

- Run the unit tests:

```bash
npm run test
```

- Build the library:

```bash
pnpm run build
pnpm pack
```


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

