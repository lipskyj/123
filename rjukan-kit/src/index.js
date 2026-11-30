// One import for the game: createKit(data) gives a world wired to the reference light rule,
// or to the game's own light rule when one is passed in.
export { createWorld, sunAltitude } from './world.js';
export { createLightAdapter } from './light-adapter.js';
export { createReferenceLight } from './light-ref.js';
export { createBus, createFlags } from './bus.js';
export { scoreActions, chooseAction } from './utility.js';
export { createMachine, stepMachine } from './state-machine.js';
import { createWorld } from './world.js';
import { createLightAdapter } from './light-adapter.js';
import { createReferenceLight } from './light-ref.js';
export function createKit(data, { lightRule = createReferenceLight(), day = 1, hour } = {}) {
  return createWorld({ data, light: createLightAdapter(lightRule), day, hour });
}
