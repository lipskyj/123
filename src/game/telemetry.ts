// Optional, local-only developer telemetry. No names, no identifiers, nothing leaves the browser:
// it counts event types and records how long (in play seconds) it took to reach each milestone,
// so a designer can export it from the developer overlay (` key) and see where players get stuck.
import type { Game } from './Game';
import { store } from './store';

const KEY = 'rjukan.telemetry';
const MILESTONES = ['player.sun', 'object.picked', 'mirror.sunlit', 'light.lit', 'mirror.rotated', 'relay.formed', 'building.daylight', 'npc.talked', 'npc.received', 'hint.given', 'opportunity.done'];

export interface TelemetryData { v: 1; sessions: number; playSeconds: number; counts: Record<string, number>; firstAt: Record<string, number> }

export class Telemetry {
  data: TelemetryData;
  private dirty = 0;
  constructor(private g: Game) {
    this.data = this.read();
    this.data.sessions++;
    g.bus.on('*', (e) => {
      if (!store.get().settings.telemetry) return;
      this.data.counts[e.type] = (this.data.counts[e.type] ?? 0) + 1;
      if (MILESTONES.includes(e.type) && this.data.firstAt[e.type] === undefined) this.data.firstAt[e.type] = Math.round(this.data.playSeconds);
    });
  }
  private read(): TelemetryData {
    try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d?.v === 1) return d; } catch { /* ignore */ }
    return { v: 1, sessions: 0, playSeconds: 0, counts: {}, firstAt: {} };
  }
  update(dt: number) {
    if (!store.get().settings.telemetry) return;
    this.data.playSeconds += dt;
    this.dirty += dt;
    if (this.dirty > 15) { this.dirty = 0; this.flush(); }
  }
  flush() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch { /* storage full or blocked */ } }
  export(): string { this.flush(); return JSON.stringify(this.data, null, 2); }
  clear() { this.data = { v: 1, sessions: 1, playSeconds: 0, counts: {}, firstAt: {} }; this.flush(); }
}
