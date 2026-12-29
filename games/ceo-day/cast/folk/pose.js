// Ready-made bodies (Mixamo characters) that follow our own motions.
//
// A Mixamo body has its own skeleton, with other names and other resting angles than the skeleton our motions were made for
// (the Universal Animation Library dummy). So nothing is baked: each frame the body copies the pose of the dummy, bone by bone.
// The copy is done in "how far has this bone turned from its T-pose", which means the same thing on both skeletons.
// Any motion the dummy can play, every body here can play too.
//
//   const body = dressBody(gltf.scene, 1.7)        once: a group to put where the dummy stands, scaled to this height in metres
//   body.learn(sourceBones)                        once, while the dummy still stands in its T-pose and faces forward
//   body.follow(sourceBones, pair)                 each frame, after the dummy has moved (pair: the group that holds dummy and body)
import * as T from 'three'

const SIDE = {
  Shoulder: 'shoulder',
  Arm: 'upper_arm',
  ForeArm: 'forearm',
  Hand: 'hand',
  UpLeg: 'thigh',
  Leg: 'shin',
  Foot: 'foot',
  ToeBase: 'toe',
}
const FINGER = {
  HandIndex: 'f_index',
  HandMiddle: 'f_middle',
  HandRing: 'f_ring',
  HandPinky: 'f_pinky',
  HandThumb: 'thumb',
}
export const PAIRS = {
  Hips: 'hips',
  Spine: 'spine001',
  Spine1: 'spine002',
  Spine2: 'spine003',
  Neck: 'neck',
  Head: 'head',
}
for (const [word, s] of [
  ['Left', 'l'],
  ['Right', 'r'],
]) {
  for (const k in SIDE) PAIRS[word + k] = SIDE[k] + s
  for (const k in FINGER) for (const n of [1, 2, 3]) PAIRS[word + k + n] = FINGER[k] + '0' + n + s
}

const CLOSE = 0.19, // radians for each leg
  LEGS = { thighl: -1, shinl: -1, thighr: 1, shinr: 1 },
  front = new T.Vector3(0, 0, 1),
  side = new T.Quaternion()
const q = new T.Quaternion(),
  p = new T.Vector3()
export function dressBody(scene, tall) {
  const group = new T.Group(),
    box = new T.Box3().setFromObject(scene),
    k = tall / (box.max.y - box.min.y)
  scene.scale.multiplyScalar(k)
  scene.position.y -= box.min.y * k
  group.add(scene)
  group.updateMatrixWorld(true)
  scene.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true
      o.frustumCulled = false
    }
  })
  // every bone in parents-first order, with what it copies (if anything) and how it stands at rest
  const list = []
  scene.traverse((o) => {
    if (!o.isBone) return
    const name = o.name.replace(/^mixamorig\d*:?/, '').replace(/_\d+$/, '')
    list.push({
      bone: o,
      from: PAIRS[name] || null,
      name,
      rest: o.getWorldQuaternion(new T.Quaternion()),
      now: new T.Quaternion(),
      up: -1,
    })
  })
  list.forEach((b, i) => {
    b.up = list.findIndex((x) => x.bone === b.bone.parent)
    if (b.up < 0) b.base = b.bone.parent.getWorldQuaternion(new T.Quaternion())
  })
  // Some bodies are made of several parts with a skeleton each, and the hips of one part can hang from those of another.
  // Only the topmost hips are moved: the others follow, and moving them too would push their clothes away from the body.
  const hips = list
      .filter((b) => b.name === 'Hips' && list[b.up]?.name !== 'Hips')
      .map((b) => ({ bone: b.bone, to: b.bone.parent.matrixWorld.clone().invert() })),
    hipY = hips[0].bone.getWorldPosition(new T.Vector3()).y,
    at = new T.Vector3()
  const bones = {}
  for (const b of list) bones[b.name] ||= b.bone
  let ratio = 1
  return Object.assign(group, {
    bones,
    learn(source) {
      for (const b of list)
        if (b.from && source[b.from]) b.turn = source[b.from].getWorldQuaternion(new T.Quaternion()).invert()
        else b.from = null
      ratio = hipY / source.hips.getWorldPosition(p).y
    },
    // `narrow` (0 to 1) brings the feet of someone who stands closer together: the dummy rests with its legs wide apart.
    follow(source, pair, narrow = 0) {
      pair.getWorldQuaternion(q).invert()
      for (const b of list) {
        const above = b.up < 0 ? b.base : list[b.up].now
        if (b.from) {
          source[b.from].getWorldQuaternion(b.now).premultiply(q).multiply(b.turn).multiply(b.rest)
          if (narrow > 0.01 && LEGS[b.from])
            b.now.premultiply(side.setFromAxisAngle(front, LEGS[b.from] * narrow * CLOSE))
          b.bone.quaternion.copy(above).invert().multiply(b.now)
        } else b.now.copy(above).multiply(b.bone.quaternion)
      }
      pair.worldToLocal(source.hips.getWorldPosition(p)).multiplyScalar(ratio)
      p.y += tall * 0.017 * narrow
      for (const h of hips) h.bone.position.copy(at.copy(p).applyMatrix4(h.to))
    },
  })
}
