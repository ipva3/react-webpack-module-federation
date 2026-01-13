import type { MouseEvent, ReactNode } from 'react';

import { getStore } from 'shared-package';

export namespace Button {
  export interface Props {
    children: ReactNode;
    onClick(e: MouseEvent): void;
  }
}

const buttonCounterStore = getStore<{ count: number }>('button-store');

export function Button({ children, onClick }: Button.Props)  {
  const onButtonClick = (e: MouseEvent) => {
    buttonCounterStore.set({ ...buttonCounterStore.get(), count: buttonCounterStore.get().count + 1 });
    onClick(e);
  };

  return (
    <button onClick={onButtonClick}>
      {children}
    </button>
  );
}
