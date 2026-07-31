export interface DisposableResource {
  dispose: () => void;
}

export function createDisposalRegistry() {
  const resources: DisposableResource[] = [];
  let disposed = false;

  return {
    track<T extends DisposableResource>(resource: T) {
      if (disposed) {
        resource.dispose();
      } else {
        resources.push(resource);
      }
      return resource;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      for (let index = resources.length - 1; index >= 0; index -= 1) {
        resources[index].dispose();
      }
      resources.length = 0;
    },
  };
}
