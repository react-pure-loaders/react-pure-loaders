import { cleanup, render } from '@testing-library/react';
import React from 'react';

import * as loaders from '../../src';

const cssRules = () =>
  [...document.styleSheets].flatMap((sheet) => [...sheet.cssRules].map((rule) => rule.cssText));

describe.each(Object.entries(loaders))('<%s>', (_name, Loader) => {
  afterEach(cleanup);

  test('renders when loading is left out', () => {
    const { container } = render(<Loader />);

    expect(container.firstChild).not.toBeNull();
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
