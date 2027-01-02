# Migrate from version 3 to 4

Version 3.0.1 crashes on import in a fresh install, because it needs packages that are no longer installed correctly. Version 4 fixes this. The loader names and the `color` and `loading` props stay the same.

## 1. Update the packages

Version 4 needs React 18 or later, and `@emotion/react` instead of `@emotion/core`.

```bash
npm install react-pure-loaders@4 @emotion/react
```

Then remove `@emotion/core`, unless something else in your project uses it:

```bash
npm uninstall @emotion/core
```

## 2. Check your imports

Import every loader from the package root. Imports from inside `build/` no longer work.

```diff
-import BallBeat from 'react-pure-loaders/build/BallBeat';
+import { BallBeat } from 'react-pure-loaders';
```

The package now contains only ES modules and CommonJS. The UMD file is gone, so if you load it with a script tag or an AMD loader, use a bundler instead.

## 3. Check the `loading` prop

`loading` now defaults to `true`. In version 3, a loader without it rendered nothing.

This also affects `loading={undefined}`, which now shows the loader. If your value can be undefined, convert it:

```jsx
<BallBeat loading={Boolean(isLoading)} />
```

## 4. Check the color

The default color is now `currentColor` instead of white, so a loader matches the text around it. To keep white loaders, set the color:

```jsx
<BallBeat color="#fff" />
```

## 5. Check how the loaders look

Loader | Change
-------|-------
`CubeTransition`, `BallScaleMultiple`, `BallScaleRippleMultiple` | Now centered correctly, which moves them by 25 to 30 px. Remove any CSS you added to correct their position.
`LineSpinFadeLoader` | All eight bars are now placed correctly.
`BallSpinLoader` | Every ball now fades.
`BallGridBeat`, `BallGridPulse`, `LineScaleRandom` | Use fixed timings instead of random ones.
`BallScaleRandom`, `LineScaleParty` | Have their own animations. Before, both looked the same as `BallBeat`.

## If you can't upgrade yet

To keep using 3.0.1, install version 10 of `@emotion/core` with it:

```bash
npm install react-pure-loaders@3 @emotion/core@10
```
