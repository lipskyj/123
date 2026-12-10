// Procedural models for interactive objects. Every model follows one convention:
//   root (yaw) -> pivot (tilt about local X, at pivot height) -> parts. Front = local +Z.
import * as THREE from 'three';
import { Textures } from '../engine/textures';

export interface ModelParts {
  root: THREE.Group;
  pivot: THREE.Group;
  pivotHeight: number; // free-standing pivot height above the base
  optic: THREE.Mesh[]; // meshes the light simulation can hit (userData.optic set)
  face?: THREE.Mesh; // the primary optical face (mirror surface, lens disc, ...)
  sockets: THREE.Group[]; // attachment anchors (in host's local space, under root or pivot)
  glow?: THREE.Mesh; // emissive part (lantern flame)
}

const M = {
  wood: () => new THREE.MeshStandardMaterial({ map: Textures.planks('#8a6440', 24, false), roughness: 0.8 }),
  darkWood: () => new THREE.MeshStandardMaterial({ color: '#4a3424', roughness: 0.75 }),
  iron: () => new THREE.MeshStandardMaterial({ color: '#2b2d31', metalness: 0.75, roughness: 0.45 }),
  brass: () => new THREE.MeshStandardMaterial({ color: '#c9a24a', metalness: 0.9, roughness: 0.3 }),
  mirror: () => new THREE.MeshStandardMaterial({ color: '#e9eef4', metalness: 1, roughness: 0.02, envMapIntensity: 1.6 }),
  glass: () => new THREE.MeshStandardMaterial({ color: '#d6ecf7', metalness: 0.1, roughness: 0.02, transparent: true, opacity: 0.28, envMapIntensity: 1.5, depthWrite: false }),
};

function mesh(g: THREE.BufferGeometry, m: THREE.Material, optic?: string, tags: string[] = []) {
  const x = new THREE.Mesh(g, m);
  x.castShadow = true; x.receiveShadow = true;
  if (optic) x.userData.optic = { optical: optic, tags };
  return x;
}

function base(pivotHeight: number): ModelParts {
  const root = new THREE.Group(), pivot = new THREE.Group();
  pivot.position.y = pivotHeight; root.add(pivot);
  return { root, pivot, pivotHeight, optic: [], sockets: [] };
}

function panel(w: number, h: number, faceMat: THREE.Material, faceOptic: string, backOptic: string, frameMat: THREE.Material | null, pivotH: number, legs = true): ModelParts {
  const p = base(pivotH);
  const face = mesh(new THREE.PlaneGeometry(w, h), faceMat, faceOptic, ['face']);
  face.position.z = 0.026; p.pivot.add(face); p.optic.push(face); p.face = face;
  const back = mesh(new THREE.BoxGeometry(w, h, 0.04), M.darkWood(), backOptic, ['back']);
  p.pivot.add(back); p.optic.push(back);
  if (frameMat) {
    const t = 0.06;
    for (const [sx, sy, sw, sh] of [[0, h / 2, w + 2 * t, t], [0, -h / 2, w + 2 * t, t], [w / 2, 0, t, h], [-w / 2, 0, t, h]]) {
      const f = mesh(new THREE.BoxGeometry(sw, sh, 0.07), frameMat, 'wood');
      f.position.set(sx, sy, 0.01); p.pivot.add(f); p.optic.push(f);
    }
  }
  if (legs) {
    // a small easel prop so it can lean on the ground
    const leg = mesh(new THREE.BoxGeometry(0.05, pivotH * 1.2, 0.05), M.darkWood());
    leg.position.set(0, pivotH * 0.55, -0.28); leg.rotation.x = 0.35; p.root.add(leg);
    for (const sx of [-1, 1]) {
      const foot = mesh(new THREE.BoxGeometry(0.06, 0.06, 0.35), M.darkWood());
      foot.position.set(sx * w * 0.4, 0.03, 0); p.root.add(foot);
    }
  }
  return p;
}

export const MODELS: Record<string, () => ModelParts> = {
  mirror: () => panel(1.0, 1.3, M.mirror(), 'mirror', 'mirrorBack', M.wood(), 0.72),
  handMirror: () => {
    const p = base(0.2);
    const face = mesh(new THREE.CircleGeometry(0.13, 24), M.mirror(), 'mirror', ['face']);
    face.position.z = 0.012; p.pivot.add(face); p.optic.push(face); p.face = face;
    const rim = mesh(new THREE.TorusGeometry(0.135, 0.016, 8, 24), M.brass(), 'brass');
    p.pivot.add(rim);
    const back = mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.02, 24), M.darkWood(), 'mirrorBack', ['back']);
    back.rotation.x = Math.PI / 2; p.pivot.add(back); p.optic.push(back);
    const handle = mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.16, 8), M.darkWood());
    handle.position.y = -0.2; p.pivot.add(handle);
    return p;
  },
  metalSheet: () => {
    const p = base(0.55);
    const g = new THREE.PlaneGeometry(1.1, 0.9, 12, 8);
    const pos = g.getAttribute('position');
    for (let i = 0; i < pos.count; i++) pos.setZ(i, 0.025 * Math.sin(pos.getX(i) * 4.1) * Math.cos(pos.getY(i) * 3.3));
    g.computeVertexNormals();
    const face = mesh(g, new THREE.MeshStandardMaterial({ color: '#c7ccd2', metalness: 0.95, roughness: 0.22 }), 'metal', ['face']);
    face.position.z = 0.012; p.pivot.add(face); p.optic.push(face); p.face = face;
    const back = mesh(new THREE.BoxGeometry(1.1, 0.9, 0.012), M.iron(), 'stone', ['back']);
    p.pivot.add(back); p.optic.push(back);
    const leg = mesh(new THREE.BoxGeometry(0.04, 0.6, 0.04), M.iron());
    leg.position.set(0, 0.3, -0.22); leg.rotation.x = 0.4; p.root.add(leg);
    return p;
  },
  glassPane: () => {
    const p = panel(0.9, 1.0, M.glass(), 'glass', 'glass', M.wood(), 0.56);
    // replace opaque back board with nothing: glass is transparent
    const back = p.optic.find((m) => (m.userData.optic.tags as string[]).includes('back'))!;
    p.pivot.remove(back); p.optic.splice(p.optic.indexOf(back), 1);
    return p;
  },
  screenWhite: () => panel(1.2, 1.2, new THREE.MeshStandardMaterial({ map: Textures.fabric('#f4f1ea'), roughness: 0.95 }), 'whiteCloth', 'whiteCloth', M.wood(), 0.66),
  clothBlack: () => {
    const p = base(0.012);
    const c = mesh(new THREE.BoxGeometry(1.0, 0.02, 1.0), new THREE.MeshStandardMaterial({ map: Textures.fabric('#141416'), roughness: 1 }), 'blackCloth', ['face']);
    p.pivot.add(c); p.optic.push(c); p.face = c; return p;
  },
  clothWhite: () => {
    const p = base(0.012);
    const c = mesh(new THREE.BoxGeometry(1.0, 0.02, 1.0), new THREE.MeshStandardMaterial({ map: Textures.fabric('#f2efe8'), roughness: 1 }), 'whiteCloth', ['face']);
    p.pivot.add(c); p.optic.push(c); p.face = c; return p;
  },
  lens: () => {
    const p = base(0.2);
    const g = new THREE.SphereGeometry(0.2, 24, 12); g.scale(0.5, 0.5, 0.13);
    const disc = mesh(g, M.glass(), 'lens', ['face']);
    p.pivot.add(disc); p.optic.push(disc); p.face = disc;
    const rim = mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 24), M.brass(), 'brass'); p.pivot.add(rim);
    const handle = mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.14, 8), M.darkWood()); handle.position.y = -0.17; p.pivot.add(handle);
    return p;
  },
  prism: () => {
    const p = base(0.12);
    const g = new THREE.CylinderGeometry(0.1, 0.1, 0.22, 3); g.rotateX(Math.PI / 2);
    const pr = mesh(g, new THREE.MeshStandardMaterial({ color: '#e8f6ff', metalness: 0.1, roughness: 0.02, transparent: true, opacity: 0.45, envMapIntensity: 2 }), 'prism', ['face']);
    p.pivot.add(pr); p.optic.push(pr); p.face = pr; return p;
  },
  stand: () => {
    const p = base(0);
    const iron = M.iron();
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      const leg = mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.75, 6), iron);
      leg.position.set(Math.cos(a) * 0.17, 0.33, Math.sin(a) * 0.17);
      leg.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
      p.root.add(leg);
    }
    const pole = mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.8, 8), iron, 'stone'); pole.position.y = 0.72; p.root.add(pole); p.optic.push(pole);
    const knuckle = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 10), M.brass()); knuckle.rotation.z = Math.PI / 2; knuckle.position.y = 1.12; p.root.add(knuckle);
    const s = new THREE.Group(); s.position.set(0, 1.15, 0); p.root.add(s); p.sockets.push(s);
    return p;
  },
  frame: () => {
    const p = base(0);
    const wood = M.wood();
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const leg = mesh(new THREE.BoxGeometry(0.08, 2.25, 0.08), wood, 'wood');
      leg.position.set(sx * 0.45, 1.08, sz * 0.25); leg.rotation.z = -sx * 0.18; leg.rotation.x = -sz * 0.1;
      p.root.add(leg); p.optic.push(leg);
    }
    for (const y of [0.6, 1.4]) { const bar = mesh(new THREE.BoxGeometry(1.0 - y * 0.25, 0.07, 0.07), wood, 'wood'); bar.position.y = y; p.root.add(bar); p.optic.push(bar); }
    const top = mesh(new THREE.BoxGeometry(0.4, 0.1, 0.4), wood, 'wood'); top.position.y = 2.15; p.root.add(top); p.optic.push(top);
    const s = new THREE.Group(); s.position.set(0, 2.2, 0); p.root.add(s); p.sockets.push(s);
    return p;
  },
  hinge: () => {
    const p = base(0);
    const plate = mesh(new THREE.BoxGeometry(0.16, 0.03, 0.16), M.brass()); plate.position.y = 0.015; p.root.add(plate);
    const k = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 10), M.brass()); k.rotation.z = Math.PI / 2; k.position.y = 0.09; p.root.add(k);
    const s = new THREE.Group(); s.position.set(0, 0.14, 0); p.root.add(s); p.sockets.push(s);
    return p;
  },
  crate: () => {
    const p = base(0);
    const c = mesh(new THREE.BoxGeometry(0.8, 0.7, 0.8), new THREE.MeshStandardMaterial({ map: Textures.planks('#9c7a52', 32, false), roughness: 0.85 }), 'wood', ['box']);
    c.position.y = 0.35; p.root.add(c); p.optic.push(c);
    const s = new THREE.Group(); s.position.set(0, 0.7, 0); p.root.add(s); p.sockets.push(s);
    return p;
  },
  lantern: () => {
    const p = base(0.14);
    const body = mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.2, 12), M.brass(), 'brass'); p.pivot.add(body); p.optic.push(body);
    const front = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 16), M.brass()); front.rotation.x = Math.PI / 2; front.position.set(0, 0.03, 0.09); p.pivot.add(front);
    const glow = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), new THREE.MeshStandardMaterial({ color: '#fff4dc', emissive: new THREE.Color('#ffd08a'), emissiveIntensity: 0 }));
    glow.position.set(0, 0.03, 0.121); p.pivot.add(glow); p.glow = glow; p.face = glow;
    const handle = mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 12, Math.PI), M.iron()); handle.position.y = 0.1; p.pivot.add(handle);
    return p;
  },
  ice: () => {
    const p = base(0);
    const g = new THREE.BoxGeometry(0.5, 0.4, 0.5, 2, 2, 2);
    const pos = g.getAttribute('position');
    for (let i = 0; i < pos.count; i++) pos.setXYZ(i, pos.getX(i) * (0.9 + Math.random() * 0.15), pos.getY(i), pos.getZ(i) * (0.9 + Math.random() * 0.15));
    g.computeVertexNormals();
    const c = mesh(g, new THREE.MeshStandardMaterial({ color: '#cfe9f7', roughness: 0.15, metalness: 0, transparent: true, opacity: 0.82 }), 'ice', ['ice']);
    c.position.y = 0.2; p.root.add(c); p.optic.push(c); p.face = c;
    return p;
  },
  rope: () => {
    const p = base(0);
    const g = new THREE.TorusGeometry(0.12, 0.03, 8, 20); g.rotateX(Math.PI / 2);
    const c = mesh(g, new THREE.MeshStandardMaterial({ color: '#b39461', roughness: 1 }), 'cloth'); c.position.y = 0.03; p.root.add(c); p.optic.push(c);
    const g2 = g.clone(); const c2 = mesh(g2, c.material); c2.position.y = 0.07; c2.scale.setScalar(0.85); p.root.add(c2);
    return p;
  },
};
