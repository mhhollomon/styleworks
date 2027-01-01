import solid from '@rolldown-plugin/solid'
import { defineConfig } from 'tsdown'

// export both js and jsx
export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      icons: 'src/icons.ts',
    },
    platform: 'neutral',
    dts: true,
    // use the solid plugin to handle jsx
    plugins: [solid()],
  },
  {
    platform: 'neutral',
    // This is in the tsconfig.json - where it is needed to
    // keep vscode happy.
    // inputOptions: {
    //   transform: {
    //     jsx: 'preserve',
    //   },
    // },
    outExtensions: () => ({ js: '.jsx' }),
  },
])
