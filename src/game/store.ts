// Minimal external store: the game writes, React reads (useSyncExternalStore).
import { useSyncExternalStore } from 'react';

export type Screen = 'title' | 'playing' | 'paused' | 'inventory' | 'notebook' | 'dialogue' | 'loading';

export interface Toast { id: number; text: string; kind: 'info' | 'discovery' | 'event' | 'npc' }
export interface Bubble { id: string; text: string; x: number; y: number; visible: boolean; speaker: string }
export interface DialogueView {
  npcId: string; name: string; role: string; line: string;
  options: { id: string; label: string }[];
}
export interface InvItemView { uid: string; defId: string; name: string; icon: string; desc: string }
export interface NotebookEntry { id: string; t: string; title: string; body: string; kind: 'observation' | 'experiment' | 'principle' | 'person' | 'place' | 'idea'; data?: Record<string, unknown> }

export interface UIState {
  screen: Screen;
  loadingText: string;
  hasSave: boolean;
  time: string; date: string; sunElev: number; inSun: boolean; zone: string; sunNote: string;
  prompt: string | null; prompt2: string | null;
  held: { name: string; icon: string } | null;
  adjust: { name: string; yaw: number; tilt: number; mount: string; hint: string; incidence: number | null; reflection: number | null } | null;
  toasts: Toast[];
  bubbles: Bubble[];
  dialogue: DialogueView | null;
  inventory: InvItemView[];
  notebook: NotebookEntry[];
  notebookNew: number;
  compass: number; // camera yaw (radians)
  settings: Settings;
  hint: string | null;
  litTargets: number;
  dev: boolean;
  fps: number;
}

export interface Settings {
  sensitivity: number; invertY: boolean; volume: number; music: number; quality: 'low' | 'medium' | 'high';
  timeSpeed: number; freezeTime: boolean; speech: boolean; subtitlesLarge: boolean; telemetry: boolean; reduceMotion: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  sensitivity: 1, invertY: false, volume: 0.8, music: 0.5, quality: 'high', timeSpeed: 10, freezeTime: false,
  speech: false, subtitlesLarge: false, telemetry: true, reduceMotion: false,
};

function loadSettings(): Settings {
  try { return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem('rjukan.settings') || '{}') }; } catch { return { ...DEFAULT_SETTINGS }; }
}

let state: UIState = {
  screen: 'loading', loadingText: 'טוענת את העמק…', hasSave: false,
  time: '', date: '', sunElev: 0, inSun: false, zone: '', sunNote: '',
  prompt: null, prompt2: null, held: null, adjust: null, toasts: [], bubbles: [], dialogue: null,
  inventory: [], notebook: [], notebookNew: 0, compass: 0, settings: loadSettings(), hint: null, litTargets: 0, dev: false, fps: 0,
};
const listeners = new Set<() => void>();
let scheduled = false;

export const store = {
  get: () => state,
  set(patch: Partial<UIState>) {
    state = { ...state, ...patch };
    if (!scheduled) { scheduled = true; queueMicrotask(() => { scheduled = false; listeners.forEach((l) => l()); }); }
  },
  subscribe(l: () => void) { listeners.add(l); return () => listeners.delete(l); },
  saveSettings() { try { localStorage.setItem('rjukan.settings', JSON.stringify(state.settings)); } catch { /* storage blocked */ } },
};

let toastId = 1;
export function toast(text: string, kind: Toast['kind'] = 'info', ms = 4200) {
  const t: Toast = { id: toastId++, text, kind };
  store.set({ toasts: [...state.toasts.slice(-3), t] });
  setTimeout(() => store.set({ toasts: state.toasts.filter((x) => x.id !== t.id) }), ms);
}

export function useUI<T>(sel: (s: UIState) => T): T {
  return useSyncExternalStore(store.subscribe, () => sel(state));
}
