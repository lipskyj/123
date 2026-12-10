// A tiny typed event bus. Every gameplay-significant change is published here;
// NPCs, the notebook, telemetry and the rules engine all subscribe. Nothing is
// emitted unless it originated from actual simulation state.

export interface GameEvent {
  type: string;
  t: number; // game seconds since session start
  [k: string]: unknown;
}

type Handler = (e: GameEvent) => void;

export class EventBus {
  private handlers = new Map<string, Set<Handler>>();
  private any = new Set<Handler>();
  readonly log: GameEvent[] = [];
  now = 0;

  on(type: string, h: Handler): () => void {
    if (type === '*') { this.any.add(h); return () => this.any.delete(h); }
    let s = this.handlers.get(type);
    if (!s) this.handlers.set(type, (s = new Set()));
    s.add(h);
    return () => s!.delete(h);
  }

  emit(type: string, data: Record<string, unknown> = {}): GameEvent {
    const e: GameEvent = { ...data, type, t: this.now };
    this.log.push(e);
    if (this.log.length > 400) this.log.splice(0, this.log.length - 400);
    this.handlers.get(type)?.forEach((h) => h(e));
    this.any.forEach((h) => h(e));
    return e;
  }
}
