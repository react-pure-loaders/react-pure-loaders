# react-pure-loaders

[![CI](https://github.com/react-pure-loaders/react-pure-loaders/actions/workflows/ci.yml/badge.svg)](https://github.com/react-pure-loaders/react-pure-loaders/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/react-pure-loaders.svg)](https://www.npmjs.com/package/react-pure-loaders)
[![npm downloads](https://img.shields.io/npm/dm/react-pure-loaders.svg)](https://www.npmjs.com/package/react-pure-loaders)
[![MIT License](https://img.shields.io/npm/l/react-pure-loaders.svg)](./LICENSE)

32 lightweight, pure CSS loading animations for React.

**[See them all at react-pure-loaders.js.org](https://react-pure-loaders.js.org)**

## Installation

```sh
npm install react-pure-loaders @emotion/react
```

Requires React 18 or newer.

## Usage

```jsx
import { useState } from 'react';
import { BallBeat } from 'react-pure-loaders';

function Example() {
  const [loading, setLoading] = useState(true);

  return <BallBeat color="#123abc" loading={loading} />;
}
```

Every loader takes the same two props:

| Prop      | Type      | Default     | Description                                  |
| --------- | --------- | ----------- | -------------------------------------------- |
| `color`   | `string`  | `'#ffffff'` | Any CSS color                                |
| `loading` | `boolean` | `true`      | The loader renders nothing when this is `false` |

The default color is white, so set `color` when using a loader on a light background.

See [more examples](./other/EXAMPLES.md).

## Loaders

- **Dots:** `BallBeat`, `BallClipRotate`, `BallClipRotateMultiple`, `BallClipRotatePulse`, `BallGridBeat`, `BallGridPulse`, `BallPulse`, `BallPulseRise`, `BallPulseRound`, `BallPulseSync`, `BallRotate`, `BallScale`, `BallScaleMultiple`, `BallScaleRandom`, `BallScaleRipple`, `BallScaleRippleMultiple`, `BallSpinFadeLoader`, `BallSpinLoader`, `BallTrianglePath`, `BallZigZag`, `BallZigZagDeflect`, `CubeTransition`, `LineScale`, `LineScaleParty`, `LineScalePulseOut`, `LineScalePulseOutRapid`, `LineScaleRandom`, `LineSpinFadeLoader`, `Pacman`, `SemiCircleSpin`, `SquareSpin`, `TriangleSkewSpin`

## Upgrading from v3

- Replace `@emotion/core` with `@emotion/react` (version 11 or newer).
- React 18 or newer is required.
- `loading` now defaults to `true`, as the documentation always said. If you pass a value that can be
  `undefined`, use `loading={Boolean(value)}`.
- Import from `react-pure-loaders` only. The UMD bundle and deep imports such as
  `react-pure-loaders/build/BallBeat` are gone; unused loaders are tree-shaken instead.

## Contributors

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore -->
<table>
  <tr>
    <td align="center"><a href="http://fueledbydreams.com"><img src="https://avatars2.githubusercontent.com/u/794161?v=4" width="100" alt="James W. Lane III"/><br /><sub><b>James W. Lane III</b></sub></a><br /><span title="Code">💻</span> <span title="Documentation">📖</span> <span title="Tests">⚠️</span></td>
    <td align="center"><a href="https://github.com/wps13"><img src="https://avatars1.githubusercontent.com/u/19312323?v=4" width="100" alt="Willane Paiva"/><br /><sub><b>Willane Paiva</b></sub></a><br /><span title="Documentation">📖</span></td>
    <td align="center"><a href="https://github.com/Larissagilliane"><img src="https://avatars2.githubusercontent.com/u/27821672?v=4" width="100" alt="Larissa Moura"/><br /><sub><b>Larissa Moura</b></sub></a><br /><span title="Plugin/utility libraries">🔌</span> <span title="Code">💻</span> <span title="Tests">⚠️</span> <span title="Tools">🔧</span></td>
    <td align="center"><a href="https://github.com/murillomamud"><img src="https://avatars.githubusercontent.com/u/4042807?v=4" width="100" alt="Murillo"/><br /><sub><b>Murillo</b></sub></a><br /><span title="Tests">⚠️</span></td>
  </tr>
</table>

<!-- ALL-CONTRIBUTORS-LIST:END -->

Contributions of any kind are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE)
