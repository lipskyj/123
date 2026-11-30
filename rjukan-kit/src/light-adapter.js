// THE ONE LIGHT RULE CONTRACT.
// Every toy, creature and the bridge to the core game read light only through this adapter.
// At merge: wrap the game's own light rule (src/open/light.js or W.setBeam/W.aimAt logic) in an object with
// the same query() shape. If the game has no light rule yet, the reference rule in light-ref.js becomes it.
// Never run two light rules side by side.
//
// query(scene) must return:
// {
//   sun:   { alt: degrees, dir: {x,y} },                 // direction the sunlight travels
//   beams: [{ mirror: id, receives: bool,                 // sunlight reaches the mirror (not blocked)
//             facing: bool,                               // sunlight arrives on the mirror's front
//             path: [{x,y}, ...],                         // mirror, then every hit point in order
//             hits: [{ id, tags: [...], pt: {x,y}, intensity }],
//             groundSpot: { id, pt } | null }],           // first hit on something tagged 'ground'
//   lit:   Map(id -> intensity 0..1),                     // reflected light arriving on each owner this frame
//   sunReaches(pt, ignoreId) -> bool                      // direct sunlight at a point
// }
export function createLightAdapter(impl, { check = true } = {}) {
  if (!impl || typeof impl.query !== 'function') throw new Error('light adapter: impl.query(scene) is required');
  return {
    query(scene) {
      const out = impl.query(scene);
      if (check) {
        const bad = !out || !out.sun || !Array.isArray(out.beams) || !(out.lit instanceof Map) || typeof out.sunReaches !== 'function';
        if (bad) throw new Error('light adapter: query() result does not match the contract in light-adapter.js');
      }
      return out;
    },
  };
}
