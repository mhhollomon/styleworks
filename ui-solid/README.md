# @styleworks/ui-solid

Small components to use with `solid-js`. needs the companion styles package.

## USing in code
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
