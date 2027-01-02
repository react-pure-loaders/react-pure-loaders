import { matchers } from '@emotion/jest';
import { css, jsx } from '@emotion/react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import Chance from 'chance';
import type React from 'react';
import { createRef } from 'react';
import '@testing-library/jest-dom';

import * as loaders from '../../src';
import { PRIMARY_COLOR } from '../../src/variables';
import { cases } from './cases';

expect.extend(matchers);

const chance = new Chance();
const reducedMotion = { media: '(prefers-reduced-motion: reduce)' };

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

  test('has its own name in React DevTools', () => {
    expect(Loader.displayName).toBe(name);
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
      expect(root).not.toHaveAttribute('color');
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

  describe('div props', () => {
    test('adds className to its own class', () => {
      const [ownClass] = renderRoot().classList;
      cleanup();
      const root = renderRoot({ className: 'mine another' });

      expect([...root.classList].sort()).toEqual([ownClass, 'another', 'mine'].sort());
      for (const rule of colorRules(PRIMARY_COLOR)) expect(root).toHaveStyleRule(...rule);
    });

    test("lets the caller's Emotion styles win over its own", () => {
      const styles = css({ position: 'sticky', width: '123px' });
      const { container } = render(jsx(Loader, { css: styles }));

      expect(container.firstChild).toHaveStyleRule('position', 'sticky');
      expect(container.firstChild).toHaveStyleRule('width', '123px');
      for (const rule of colorRules(PRIMARY_COLOR)) {
        expect(container.firstChild).toHaveStyleRule(...rule);
      }
    });

    test('passes style, id, data, aria and event props to the root', () => {
      const onClick = vi.fn();
      const root = renderRoot({
        'aria-describedby': 'help',
        'data-testid': 'loader',
        id: 'my-loader',
        onClick,
        style: { marginTop: '12px' },
        title: 'Please wait',
      } as React.ComponentProps<typeof Loader>);

      expect(root).toHaveAttribute('aria-describedby', 'help');
      expect(root).toHaveAttribute('data-testid', 'loader');
      expect(root).toHaveAttribute('id', 'my-loader');
      expect(root).toHaveAttribute('title', 'Please wait');
      expect(root).toHaveStyle({ marginTop: '12px' });

      fireEvent.click(root);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    test('keeps its shapes when given children', () => {
      const props = { children: 'text' } as React.ComponentProps<typeof Loader>;
      const root = renderRoot(props);

      expect(root.children).toHaveLength(shapes);
      expect(root).toHaveTextContent('');
    });
  });

  describe('ref', () => {
    test('an object ref follows the root as loading changes', () => {
      const ref = createRef<HTMLDivElement>();
      const { container, rerender } = render(<Loader ref={ref} />);

      expect(ref.current).toBeInstanceOf(HTMLDivElement);
      expect(ref.current).toBe(container.firstChild);

      rerender(<Loader ref={ref} loading={false} />);
      expect(ref.current).toBeNull();

      rerender(<Loader ref={ref} loading={true} />);
      expect(ref.current).toBe(container.firstChild);
    });

    test('a callback ref gets the root, then null', () => {
      const ref = vi.fn<(element: HTMLDivElement | null) => void>();
      const { container, unmount } = render(<Loader ref={ref} />);

      expect(ref.mock.calls).toEqual([[container.firstChild]]);

      unmount();
      expect(ref).toHaveBeenCalledTimes(2);
      expect(ref.mock.lastCall?.[0]).toBeNull();
    });
  });

  describe('accessibility', () => {
    test('is a status named "Loading"', () => {
      const root = renderRoot();

      expect(screen.getByRole('status', { name: 'Loading' })).toBe(root);
    });

    test('hides its shapes from screen readers', () => {
      for (const child of renderRoot().children)
        expect(child).toHaveAttribute('aria-hidden', 'true');
    });

    test('takes another label', () => {
      const root = renderRoot({ 'aria-label': 'Chargement' });

      expect(screen.getByRole('status', { name: 'Chargement' })).toBe(root);
    });

    test('takes its label from another element', () => {
      render(<h2 id="title">Loading orders</h2>);
      const root = renderRoot({ 'aria-labelledby': 'title' });

      expect(screen.getByRole('status', { name: 'Loading orders' })).toBe(root);
      expect(root).not.toHaveAttribute('aria-label');
    });

    test('takes another role', () => {
      const root = renderRoot({ role: 'progressbar' });

      expect(screen.getByRole('progressbar', { name: 'Loading' })).toBe(root);
    });

    test.each([true, 'true'] as const)('has no role or label with aria-hidden={%j}', (hidden) => {
      const root = renderRoot({ 'aria-hidden': hidden });

      expect(root).toHaveAttribute('aria-hidden', 'true');
      expect(root).not.toHaveAttribute('role');
      expect(root).not.toHaveAttribute('aria-label');
    });

    test('has no label with role="presentation"', () => {
      expect(renderRoot({ role: 'presentation' })).not.toHaveAttribute('aria-label');
    });
  });

  test('holds its shapes still and fades when reduced motion is on', () => {
    const root = renderRoot();
    const shape = { ...reducedMotion, target: '>div' };

    expect(root).toHaveStyleRule(
      'animation',
      expect.stringMatching(/^animation-\w+ 2s ease-in-out infinite$/),
      reducedMotion,
    );
    expect(root).toHaveStyleRule('animation', 'none!important', shape);
    expect(root).toHaveStyleRule('opacity', '1!important', shape);
  });
});
