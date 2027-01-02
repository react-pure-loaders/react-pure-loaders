// @vitest-environment node
// Without a DOM, Emotion writes each loader's complete CSS into the markup on every render.
import { type Declaration, generate, lexer, parse, walk } from 'css-tree';
import React from 'react';
import { renderToString } from 'react-dom/server';

import * as loaders from '../../src';

/** Lists every declaration a browser would drop, such as `top: -13` (no unit). */
function invalidCss(css: string) {
  const problems: string[] = [];
  const declarations: Declaration[] = [];
  const ast = parse(css, { onParseError: (error) => problems.push(error.message) });

  walk(ast, (node) => {
    if (node.type === 'Declaration' && !node.property.startsWith('-')) declarations.push(node);
  });
  for (const { property, value } of declarations) {
    const { error } = lexer.matchProperty(property, value);
    if (error) problems.push(`${property}: ${generate(value)}`);
  }

  return { declarations, problems };
}

test('there are 32 loaders', () => {
  expect(Object.keys(loaders)).toHaveLength(32);
});

test('invalidCss reports values without units', () => {
  const css = '.a{top:-13;left:-13px;transform:translate(-25, -25);animation-delay:0}';

  expect(invalidCss(css).problems).toEqual([
    'top: -13',
    'transform: translate(-25,-25)',
    'animation-delay: 0',
  ]);
});

describe.each(Object.entries(loaders))('<%s> on the server', (_name, Loader) => {
  test('has only valid CSS values', () => {
    const markup = renderToString(<Loader loading={true} />);
    const css = [...markup.matchAll(/<style[^>]*>(.*?)<\/style>/gs)].map((match) => match[1]);
    const { declarations, problems } = invalidCss(css.join('\n'));

    expect(declarations.length).toBeGreaterThan(0);
    expect(problems).toEqual([]);
  });

  test('renders the same markup every time', () => {
    const markup = renderToString(<Loader loading={true} />);

    expect(renderToString(<Loader loading={true} />)).toBe(markup);
  });
});
