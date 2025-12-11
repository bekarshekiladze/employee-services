const listenerRegistry: Array<{
  target: HTMLElement | MediaQueryList;
  type: string;
  handler: EventListener;
}> = [];

export function addListener(
  target: HTMLElement | MediaQueryList,
  type: string,
  handler: EventListener
) {
  target.addEventListener(type, handler);
  listenerRegistry.push({ target, type, handler });
}

export function removeAllListeners() {
  listenerRegistry.forEach(({ target, type, handler }) => {
    target.removeEventListener(type, handler);
  });
}
