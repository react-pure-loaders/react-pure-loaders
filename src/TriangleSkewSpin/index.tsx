/** @jsx jsx */
import { jsx } from '@emotion/react';
import type { BaseProps } from '../types';
import style from './style';

export default function TriangleSkewSpin({ color, loading = true }: BaseProps) {
  if (loading) {
    return (
      <div css={style(color)}>
        <div />
      </div>
    );
  }

  return null;
}
