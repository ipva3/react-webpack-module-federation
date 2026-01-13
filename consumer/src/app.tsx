import { lazy, Suspense } from 'react';
import { createStore, useStore } from 'shared-package';
import { loadRemote } from '@module-federation/enhanced/runtime';

const Button = lazy(() => loadRemote('provider/Button').then(({ Button }) => ({ default: Button })));

export default function App() {
  const { count } = useStore(createStore<{ count: number }>('button-store', { count: 0 }));

  return (
    <>
      <h1>Hello, World!</h1>
      <span>Count: {count}</span>
      <Suspense fallback="Loading...">
        <Button onClick={() => console.log('click from consumer')}>
          Add
        </Button>
      </Suspense>
    </>
  );
}