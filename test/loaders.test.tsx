import createCache from '@emotion/cache';
import { createSerializer } from '@emotion/jest';
import { CacheProvider } from '@emotion/react';
import { cleanup, render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, test } from 'vitest';
import * as loaders from '../src';

expect.addSnapshotSerializer(createSerializer());

/** Renders with a fresh Emotion cache so styles never leak from one test into another. */
function renderIsolated(ui: ReactNode) {
  const cache = createCache({ key: 'css' });
  return render(<CacheProvider value={cache}>{ui}</CacheProvider>);
}

function insertedCss() {
  return [...document.styleSheets]
    .flatMap((sheet) => [...sheet.cssRules])
    .map((rule) => rule.cssText)
    .join('\n');
}

afterEach(() => {
  cleanup();
  document.head.replaceChildren();
});

test('exports all 32 loaders', () => {
  expect(Object.keys(loaders)).toHaveLength(32);
});

describe.each(Object.entries(loaders))('<%s>', (_name, Loader) => {
  test('matches snapshot', () => {
    const { container } = renderIsolated(<Loader loading />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('renders by default', () => {
    const { container } = renderIsolated(<Loader />);
    expect(container.firstChild).not.toBeNull();
  });

  test('renders nothing when loading is false', () => {
    const { container } = renderIsolated(<Loader loading={false} />);
    expect(container.firstChild).toBeNull();
  });

  test('is white by default', () => {
    renderIsolated(<Loader />);
    expect(insertedCss()).toMatch(/#fff|rgb\(255, 255, 255\)/);
  });

  test('uses the given color instead of white', () => {
    renderIsolated(<Loader color="#123abc" />);
    const css = insertedCss();
    expect(css).toMatch(/#123abc|rgb\(18, 58, 188\)/);
    expect(css).not.toMatch(/#fff|rgb\(255, 255, 255\)/);
  });

  test('renders the same markup every time', () => {
    expect(renderToString(<Loader />)).toBe(renderToString(<Loader />));
  });
});
