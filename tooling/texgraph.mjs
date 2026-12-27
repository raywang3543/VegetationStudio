// Bundle the TypeScript evaluator once for the headless CLI, including Three.js.
import { build } from 'vite'

await build({
  configFile: false,
  publicDir: false,
  ssr: { noExternal: true },
  build: {
    ssr: 'scripts/texgraph-runtime.ts',
    outDir: 'tooling/dist',
    rollupOptions: { output: { entryFileNames: 'texgraph.mjs', codeSplitting: false } },
  },
})
