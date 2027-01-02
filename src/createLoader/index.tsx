/** @jsx jsx */
import { type CSSObject, jsx } from '@emotion/react';
import { forwardRef } from 'react';
import type { LoaderComponent, LoaderProps } from '../types';
import reducedMotion from './style';

/** Adds `role="status"` and a label, unless the caller sets their own or hides the loader. */
function accessibleProps({
  role,
  'aria-hidden': hidden,
  'aria-label': label,
  'aria-labelledby': labelledBy,
}: LoaderProps) {
  const finalRole = role ?? (hidden === true || hidden === 'true' ? undefined : 'status');
  const takesLabel = finalRole && finalRole !== 'none' && finalRole !== 'presentation';

  return {
    role: finalRole,
    'aria-label': label ?? (takesLabel && !labelledBy ? 'Loading' : undefined),
  };
}

/**
 * Creates a loader from the number of shapes it draws and the styles that place and animate them.
 * Mark calls as `@__PURE__`, so bundlers can drop the loaders an app does not use.
 */
export default function createLoader(
  name: string,
  shapeCount: number,
  style: (color?: string) => CSSObject,
): LoaderComponent {
  const shapes = Array.from({ length: shapeCount }, (_, index) => (
    <div key={index} aria-hidden="true" />
  ));

  const Loader = forwardRef<HTMLDivElement, LoaderProps>(
    ({ color, loading = true, ...props }, ref) => {
      if (!loading) return null;

      return (
        <div {...props} {...accessibleProps(props)} ref={ref} css={[style(color), reducedMotion]}>
          {shapes}
        </div>
      );
    },
  );
  Loader.displayName = name;

  return Loader;
}
