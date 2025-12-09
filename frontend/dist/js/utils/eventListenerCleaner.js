const listenerRegistry = [];
export function addListener(target, type, handler) {
    target.addEventListener(type, handler);
    listenerRegistry.push({ target, type, handler });
}
export function removeAllListeners() {
    listenerRegistry.forEach(({ target, type, handler }) => {
        target.removeEventListener(type, handler);
    });
}
//# sourceMappingURL=eventListenerCleaner.js.map