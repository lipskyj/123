// Systems never call each other: they publish events here and others listen.
export function createBus() {
  const subs = new Map();
  const log = [];
  return {
    log,
    on(code, fn) { if (!subs.has(code)) subs.set(code, new Set()); subs.get(code).add(fn); return () => subs.get(code).delete(fn); },
    emit(code, payload = {}) {
      const e = { code, ...payload };
      log.push(e);
      for (const fn of subs.get(code) || []) fn(e);
      for (const fn of subs.get('*') || []) fn(e);
      return e;
    },
  };
}
// Publish only when a value changes. The first value of a key is recorded silently,
// so loading a world never floods listeners with "on" events.
export function createFlags(bus) {
  const state = new Map();
  return {
    get: (key) => state.get(key),
    // Boolean flag with an on-code and an off-code.
    set(key, value, onCode, offCode, payload = {}) {
      if (!state.has(key)) { state.set(key, value); return null; }
      if (state.get(key) === value) return null;
      state.set(key, value);
      const code = value ? onCode : offCode;
      if (!code) return null;
      return bus.emit(code, typeof payload === 'function' ? payload(code) : payload);
    },
    // Any value; emits code with from/to on change.
    change(key, value, code, payload = {}) {
      if (!state.has(key)) { state.set(key, value); return null; }
      const from = state.get(key);
      if (from === value) return null;
      state.set(key, value);
      const p = typeof payload === 'function' ? payload(code) : payload;
      return bus.emit(code, { from, to: value, ...p });
    },
    reset() { state.clear(); },
  };
}
