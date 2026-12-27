import { manage, stale } from './profiles.mjs';

const pages = ['index', 'broadleaf', 'ai', 'rock', 'clay', 'scene', 'sketch', 'legacy', 'vine-proto'];
const inputs = ['src', 'vite.config.ts', 'tsconfig.json', 'scripts', 'public', 'tests',
  ...pages.map(page => page + '.html')];
const outputs = pages.slice(1).map(page => 'dist/' + page + '.html');

export function setup(mode, name = 'build') {
  manage(mode, {
    script: 'internal:' + name,
    stale: () => name === 'build:texgraph'
      ? stale('tooling/dist/texgraph.mjs', ['src', 'scripts/texgraph-runtime.ts', 'tooling/texgraph.mjs'])
      : stale('dist/index.html', inputs, outputs),
    dev: name === 'dist:win',
  });
}

if (import.meta.main) setup(process.argv[2], process.argv[3]);
