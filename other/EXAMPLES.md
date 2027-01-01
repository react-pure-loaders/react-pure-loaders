# Examples

## Next to other content

`CubeTransition` as a decoration beside a heading:

```jsx
import { CubeTransition } from 'react-pure-loaders';

export function Cube({ isLoading }) {
  return (
    <div style={{ width: '10%', display: 'flex', justifyContent: 'space-between' }}>
      <CubeTransition loading={isLoading} color="#a33a3a" />
      <h1>Hi</h1>
    </div>
  );
}
```

While `isLoading` is `true`:

![Text with cube transition showing](../assets/images/cubeTransition.gif)

Once it is `false`, the loader renders nothing:

![Text without cube transition](../assets/images/textCube.png)

## While data is loading

`BallPulseSync` in place of content that is still being fetched:

```jsx
import { useEffect, useState } from 'react';
import { BallPulseSync } from 'react-pure-loaders';

export function IntroMessage() {
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetch('/api/message')
      .then((response) => response.text())
      .then(setMessage);
  }, []);

  if (message === null) return <BallPulseSync color="#333" />;

  return (
    <>
      <h2>Welcome!</h2>
      <p>{message}</p>
    </>
  );
}
```

While loading:

![BallPulseSync rendering](../assets/images/ballPulseSync.gif)

Once loaded:

![Text rendering](../assets/images/textIntroMessage.png)
