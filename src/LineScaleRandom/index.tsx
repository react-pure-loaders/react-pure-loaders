/** @jsx jsx */
import { jsx } from '@emotion/react';
import type { BaseProps } from '../types';
import style from './style';

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export default function LineScaleRandom({ color, loading = true }: BaseProps) {
  if (loading) {
    return (
      <div css={style(color)}>
        <div />
        <div />
        <div />
        <div />
      </div>
    );
  }

  return null;
}
