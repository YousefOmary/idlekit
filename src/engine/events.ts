/** Minimal synchronous pub/sub. The engine emits; the ui subscribes. */

export type Listener = () => void;

export class Emitter<E extends string> {
  private readonly listeners = new Map<E, Set<Listener>>();

  /** Registers fn for event. Duplicate registrations are collapsed. */
  on(event: E, fn: Listener): void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(fn);
  }

  /** Removes fn from event. No-op if it was never registered. */
  off(event: E, fn: Listener): void {
    this.listeners.get(event)?.delete(fn);
  }

  /** Synchronously invokes every listener registered for event. */
  emit(event: E): void {
    this.listeners.get(event)?.forEach((fn) => fn());
  }
}
