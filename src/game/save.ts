// Browser save/load (localStorage). Everything needed to resume the same world: seed, clock,
// player, every object's state and attachments, bag order, NPC memories and gifts, notebook,
// hint level and opportunities. Version-tagged so old saves are ignored instead of crashing.
import type { Game } from './Game';
import type { EntitySnapshot } from '../entities/entities';
import type { NotebookState } from './notebook';
import type { Stage } from './hints';
import type { Mem } from '../npc/data';

export const SAVE_KEY = 'rjukan.save';
export const SAVE_VERSION = 3;

export interface SaveData {
  v: number; seed: string; savedAt: number;
  clock: { hours: number; dayIndex: number };
  player: { x: number; y: number; z: number; yaw: number };
  cam: { yaw: number; pitch: number; dist: number };
  entities: EntitySnapshot[];
  bag: string[]; held: string | null;
  npcs: { id: string; mem: Mem; seen: { label: string; time: string } | null; held: string | null }[];
  notebook: NotebookState;
  hints: { level: number; stage: Stage };
  opps: { id: string; noticed: boolean; done: boolean }[];
}

export function makeSave(g: Game): SaveData {
  const p = g.player;
  return {
    v: SAVE_VERSION, seed: g.cfg.seed, savedAt: Date.now(),
    clock: { hours: g.clock.hours, dayIndex: g.clock.dayIndex },
    player: { x: p.pos.x, y: p.pos.y, z: p.pos.z, yaw: p.yaw },
    cam: { yaw: g.cam.yaw, pitch: g.cam.pitch, dist: g.cam.dist },
    entities: g.entities.snapshot(),
    bag: g.interaction.bag.map((e) => e.uid), held: g.interaction.held?.uid ?? null,
    npcs: g.people.snapshot(),
    notebook: JSON.parse(JSON.stringify(g.notebook.state)),
    hints: g.hints.snapshot(),
    opps: g.opps.snapshot(),
  };
}

export function readSave(): SaveData | null {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    return s && s.v === SAVE_VERSION ? s : null;
  } catch { return null; }
}

export function writeSave(g: Game): boolean {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(makeSave(g))); return true; } catch { return false; }
}

export function applySave(g: Game, s: SaveData) {
  g.clock.hours = s.clock.hours; g.clock.dayIndex = s.clock.dayIndex;
  // NPC-held objects are restored by the NPC system; the player's held object goes to her hands
  const snaps = s.entities.map((e) => (e.state === 'held' && e.owner ? { ...e, state: 'world' as const } : e));
  g.interaction.reset();
  const held = g.entities.restore(snaps, g.player.rig.carryAnchor);
  g.interaction.held = held;
  g.player.carrying = !!held;
  g.interaction.bag = s.bag.map((u) => g.entities.all.get(u)).filter((e): e is NonNullable<typeof e> => !!e && e.state === 'stored');
  g.player.spawn(s.player.x, s.player.z, s.player.yaw);
  g.cam.yaw = s.cam.yaw; g.cam.pitch = s.cam.pitch; g.cam.dist = s.cam.dist; g.cam.target.copy(g.player.pos);
  g.people.restore(s.npcs);
  g.notebook.load(s.notebook);
  g.hints.load(s.hints);
  g.opps.load(s.opps);
  g.interaction.syncInventory();
  g.updateSun(true);
  g.light.forceNext = true;
}
