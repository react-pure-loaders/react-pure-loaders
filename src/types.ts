import type { ComponentPropsWithoutRef, ForwardRefExoticComponent, RefAttributes } from 'react';

export interface BaseProps {
  color?: string;
  loading?: boolean;
}

/** `BaseProps` plus every `div` attribute, except those that would replace the animated shapes. */
export interface LoaderProps
  extends BaseProps,
    Omit<
      ComponentPropsWithoutRef<'div'>,
      keyof BaseProps | 'children' | 'dangerouslySetInnerHTML'
    > {}

export type LoaderComponent = ForwardRefExoticComponent<
  LoaderProps & RefAttributes<HTMLDivElement>
>;

export interface Grid {
  [id: string]: object;
}

export interface Pulse {
  [id: string]: object;
}
