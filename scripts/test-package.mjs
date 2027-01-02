// Installs the packed tarball in a clean project and renders every loader through `import` and
// `require`. Run `pnpm build` first. Usage: node scripts/test-package.mjs [react major, default 19]
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const react = process.argv[2] ?? '19';
const root = join(import.meta.dirname, '..');
const project = mkdtempSync(join(tmpdir(), 'react-pure-loaders-'));
const run = (command, args, cwd) => execFileSync(command, args, { cwd, stdio: 'inherit' });

// Read from the source, so a loader missing from the build fails the check.
const names = [
  ...readFileSync(join(root, 'src/index.ts'), 'utf8').matchAll(/default as (\w+)/g),
].map(([, name]) => name);

const render = `
const assert = require('node:assert/strict');
const { createElement, version } = require('react');
const { renderToString } = require('react-dom/server');

module.exports = (loaders, format) => {
  const names = ${JSON.stringify(names)};
  assert.equal(names.length, 32);
  assert.equal(version.split('.')[0], '${react}');
  assert.deepEqual(Object.keys(loaders).sort(), names.sort());
  for (const name of names) {
    const html = renderToString(createElement(loaders[name], { color: '#123456', loading: true }));
    assert.match(html, /<div/, name);
    assert.match(html, /@keyframes/, name);
    assert.match(html, /#123456/, name);
  }
  console.log(\`\${format}: rendered \${names.length} loaders with React \${version}\`);
};
`;

try {
  // Rendering in Node can't catch these two: only bundlers such as Next.js react to them.
  for (const file of ['index.js', 'index.cjs']) {
    const code = readFileSync(join(root, 'build', file), 'utf8');
    assert.ok(code.startsWith("'use client';"), `build/${file} must start with 'use client'`);
    assert.ok(!code.includes('@jsx'), `build/${file} must not contain @jsx comments`);
  }

  run('pnpm', ['pack', '--out', join(project, 'package.tgz')], root);
  writeFileSync(join(project, 'package.json'), '{ "private": true }\n');
  run(
    'npm',
    [
      'install',
      '--no-audit',
      '--no-fund',
      `react@${react}`,
      `react-dom@${react}`,
      '@emotion/react@11',
      './package.tgz',
    ],
    project,
  );

  writeFileSync(join(project, 'render.cjs'), render);
  writeFileSync(
    join(project, 'require.cjs'),
    "require('./render.cjs')(require('react-pure-loaders'), 'require');\n",
  );
  // Named imports, because a namespace import also succeeds when Node can't detect the names.
  writeFileSync(
    join(project, 'import.mjs'),
    `import render from './render.cjs';
import { ${names.join(', ')} } from 'react-pure-loaders';
render({ ${names.join(', ')} }, 'import');
`,
  );
  run('node', ['require.cjs'], project);
  run('node', ['import.mjs'], project);
} finally {
  rmSync(project, { recursive: true, force: true });
}
