import { matchers } from '@emotion/jest';
import { cleanup, render } from '@testing-library/react';
import Chance from 'chance';
import type React from 'react';

import * as loaders from '../../src';
import { PRIMARY_COLOR } from '../../src/variables';
import { cases } from './cases';

expect.extend(matchers);

const chance = new Chance();

const cssRules = () =>
  [...document.styleSheets].flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText));

test('every loader has a test case', () => {
  expect(Object.keys(cases).sort()).toEqual(Object.keys(loaders).sort());
});

describe.each(Object.entries(loaders))('<%s>', (name, Loader) => {
  const { shapes, colorRules } = cases[name];

  /** Renders the loader and returns its root element. */
  const renderRoot = (props: React.ComponentProps<typeof Loader> = {}) =>
    render(<Loader {...props} />).container.firstElementChild as HTMLDivElement;

  // Some loaders share keyframes, which Emotion adds again for each of them. Without this, a
  // snapshot would also contain the keyframes of the loaders before it.
  beforeAll(() => document.head.replaceChildren());

  beforeEach(() => {
    vi.spyOn(console, 'error');
  });

  afterEach(() => {
    cleanup();
    // React reports unknown attributes, missing keys and misused refs here.
    expect(console.error).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });

  test('matches its snapshot', () => {
    expect(renderRoot({ loading: true })).toMatchSnapshot();
  });

  describe('color', () => {
    test('defaults to the text color', () => {
      const root = renderRoot({ loading: true });

      for (const rule of colorRules(PRIMARY_COLOR)) expect(root).toHaveStyleRule(...rule);
    });

    test('can be set', () => {
      const color = chance.color({ format: 'hex' });
      const root = renderRoot({ color, loading: true });

      for (const rule of colorRules(color)) expect(root).toHaveStyleRule(...rule);
    });
  });

  describe('loading', () => {
    test('renders nothing when false', () => {
      const { container } = render(<Loader loading={false} />);

      expect(container.firstChild).toBeNull();
    });

    test('renders the root and its shapes when true', () => {
      const { container } = render(<Loader loading={true} />);

      expect(container.querySelectorAll('div')).toHaveLength(shapes + 1);
      expect(container.firstElementChild?.children).toHaveLength(shapes);
    });

    test('renders when left out', () => {
      const { container } = render(<Loader />);

      expect(container.firstChild).not.toBeNull();
    });
  });

  test('keeps its markup and CSS rules when it re-renders', () => {
    const { container, rerender } = render(<Loader loading={true} />);
    const markup = container.innerHTML;
    const rules = cssRules();

    rerender(<Loader loading={true} />);

    expect(rules).not.toHaveLength(0);
    expect(container.innerHTML).toBe(markup);
    expect(cssRules()).toEqual(rules);
  });
});
