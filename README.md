# react-pure-loaders

[![CI][ci-badge]][ci]
[![npm version][version-badge]][npm]
[![Monthly downloads][downloads-badge]][npm]
[![MIT license][license-badge]](LICENSE)

React loading animations

## Installation

You need React 18 or later.

```bash
npm install react-pure-loaders @emotion/react
```

Or use another package manager:

```bash
pnpm add react-pure-loaders @emotion/react
yarn add react-pure-loaders @emotion/react
```

Upgrading from version 3? Read the [migration guide](MIGRATION.md).

## Usage

The loaders are function components. You can use them in both function and class components.

```jsx
import React, { useState } from 'react';
import { BallBeat } from 'react-pure-loaders';

function AwesomeComponent() {
  const [loading, setLoading] = useState(true);

  return (
    <div>
      <BallBeat color="#123abc" loading={loading} />
      <button type="button" onClick={() => setLoading(false)}>
        Stop loading
      </button>
    </div>
  );
}
```

See [more examples](other/EXAMPLES.md).

### Props

Every loader takes the same two props:

Prop      | Type      | Default          | Description
----------|-----------|------------------|------------
`color`   | `string`  | `'currentColor'` | Any CSS color. By default, the loader matches the color of the text around it.
`loading` | `boolean` | `true`           | Set it to `false` to render nothing.

## Loaders

- `BallBeat`
- `BallClipRotate`
- `BallClipRotateMultiple`
- `BallClipRotatePulse`
- `BallGridBeat`
- `BallGridPulse`
- `BallPulse`
- `BallPulseRise`
- `BallPulseRound`
- `BallPulseSync`
- `BallRotate`
- `BallScale`
- `BallScaleMultiple`
- `BallScaleRandom`
- `BallScaleRipple`
- `BallScaleRippleMultiple`
- `BallSpinFadeLoader`
- `BallSpinLoader`
- `BallTrianglePath`
- `BallZigZag`
- `BallZigZagDeflect`
- `CubeTransition`
- `LineScale`
- `LineScaleParty`
- `LineScalePulseOut`
- `LineScalePulseOutRapid`
- `LineScaleRandom`
- `LineSpinFadeLoader`
- `Pacman`
- `SemiCircleSpin`
- `SquareSpin`
- `TriangleSkewSpin`

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md).

## Contributors

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/en/project/specification/emoji-key/)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="http://fueledbydreams.com"><img src="https://avatars2.githubusercontent.com/u/794161?v=4&size=100" width="100px" height="100px" alt="James W. Lane III"/><br /><sub><b>James W. Lane III</b></sub></a><br /><a href="https://github.com/react-pure-loaders/react-pure-loaders/commits?author=jameswlane" title="Code">💻</a> <a href="https://github.com/react-pure-loaders/react-pure-loaders/commits?author=jameswlane" title="Documentation">📖</a> <a href="https://github.com/react-pure-loaders/react-pure-loaders/commits?author=jameswlane" title="Tests">⚠️</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/wps13"><img src="https://avatars1.githubusercontent.com/u/19312323?v=4&size=100" width="100px" height="100px" alt="Willane Paiva"/><br /><sub><b>Willane Paiva</b></sub></a><br /><a href="https://github.com/react-pure-loaders/react-pure-loaders/commits?author=wps13" title="Documentation">📖</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Larissagilliane"><img src="https://avatars2.githubusercontent.com/u/27821672?v=4&size=100" width="100px" height="100px" alt="Larissa Moura"/><br /><sub><b>Larissa Moura</b></sub></a><br /><a href="#plugin-Larissagilliane" title="Plugin/utility libraries">🔌</a> <a href="https://github.com/react-pure-loaders/react-pure-loaders/commits?author=Larissagilliane" title="Code">💻</a> <a href="https://github.com/react-pure-loaders/react-pure-loaders/commits?author=Larissagilliane" title="Tests">⚠️</a> <a href="#tool-Larissagilliane" title="Tools">🔧</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/murillomamud"><img src="https://avatars.githubusercontent.com/u/4042807?v=4&size=100" width="100px" height="100px" alt="Murillo"/><br /><sub><b>Murillo</b></sub></a><br /><a href="https://github.com/react-pure-loaders/react-pure-loaders/commits?author=murillomamud" title="Tests">⚠️</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://allcontributors.org) specification. Contributions of any kind welcome!

## AI usage

See [AI_USAGE.md](AI_USAGE.md).

## License

[MIT](LICENSE)

[ci-badge]: https://github.com/react-pure-loaders/react-pure-loaders/actions/workflows/ci.yml/badge.svg?branch=master
[ci]: https://github.com/react-pure-loaders/react-pure-loaders/actions/workflows/ci.yml
[version-badge]: https://img.shields.io/npm/v/react-pure-loaders.svg
[downloads-badge]: https://img.shields.io/npm/dm/react-pure-loaders.svg
[license-badge]: https://img.shields.io/npm/l/react-pure-loaders.svg
[npm]: https://www.npmjs.com/package/react-pure-loaders
