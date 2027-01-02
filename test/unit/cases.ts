type StyleRule = [property: string, value: string, options?: { target: string }];

interface LoaderCase {
  /** Number of elements the loader draws inside its root. */
  shapes: number;
  /** The rules that put the color on the page. */
  colorRules: (color: string) => StyleRule[];
}

const shape = { target: '>div' };
const background = (color: string): StyleRule[] => [['background-color', color, shape]];
const shorthandBackground = (color: string): StyleRule[] => [['background', color, shape]];
const border = (color: string): StyleRule[] => [['border', `2px solid ${color}`, shape]];

/** What sets each loader apart. A new loader needs a line here, or the tests fail. */
export const cases: Record<string, LoaderCase> = {
  BallBeat: { shapes: 3, colorRules: background },
  BallClipRotate: { shapes: 1, colorRules: (color) => [['border', `2px solid ${color}`]] },
  BallClipRotateMultiple: {
    shapes: 2,
    colorRules: (color) => [
      ...border(color),
      ['border-color', `${color} transparent ${color} transparent`, { target: '>div:last-child' }],
    ],
  },
  BallClipRotatePulse: { shapes: 2, colorRules: background },
  BallGridBeat: { shapes: 9, colorRules: background },
  BallGridPulse: { shapes: 9, colorRules: background },
  BallPulse: { shapes: 3, colorRules: background },
  BallPulseRise: { shapes: 5, colorRules: background },
  BallPulseRound: { shapes: 1, colorRules: background },
  BallPulseSync: { shapes: 3, colorRules: background },
  BallRotate: { shapes: 1, colorRules: background },
  BallScale: { shapes: 1, colorRules: background },
  BallScaleMultiple: { shapes: 3, colorRules: background },
  BallScaleRandom: { shapes: 6, colorRules: background },
  BallScaleRipple: { shapes: 1, colorRules: border },
  BallScaleRippleMultiple: { shapes: 3, colorRules: border },
  BallSpinFadeLoader: { shapes: 8, colorRules: background },
  BallSpinLoader: { shapes: 8, colorRules: shorthandBackground },
  BallTrianglePath: { shapes: 3, colorRules: background },
  BallZigZag: { shapes: 2, colorRules: background },
  BallZigZagDeflect: { shapes: 2, colorRules: background },
  CubeTransition: { shapes: 2, colorRules: background },
  LineScale: { shapes: 5, colorRules: background },
  LineScaleParty: { shapes: 6, colorRules: background },
  LineScalePulseOut: { shapes: 5, colorRules: background },
  LineScalePulseOutRapid: { shapes: 5, colorRules: background },
  LineScaleRandom: { shapes: 4, colorRules: background },
  LineSpinFadeLoader: { shapes: 8, colorRules: background },
  Pacman: { shapes: 5, colorRules: background },
  SemiCircleSpin: {
    shapes: 1,
    colorRules: (color) => [
      [
        'background-image',
        `linear-gradient(transparent 0%, transparent 70%, ${color} 30%, ${color} 100%)`,
        shape,
      ],
    ],
  },
  SquareSpin: { shapes: 1, colorRules: shorthandBackground },
  TriangleSkewSpin: {
    shapes: 1,
    colorRules: (color) => [['border-bottom', `20px solid ${color}`, shape]],
  },
};
