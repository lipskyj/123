import * as THREE from 'three';
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
import type { WorldConfig } from '../config/world';
import { Geography, GEO } from './geography';
import { buildTerrain, buildDistantMountains, type TerrainData } from './terrainMesh';
import { LANDMARKS, generateLots, type BuildingSpec } from '../config/town';
import { buildBuilding, type BuiltBuilding } from './buildings';
import { PhysicsWorld } from '../engine/physics';
import { buildScenery, type SceneryResult } from './scenery';

(THREE.BufferGeometry.prototype as any).computeBoundsTree = computeBoundsTree;
(THREE.BufferGeometry.prototype as any).disposeBoundsTree = disposeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

export class World {
  readonly group = new THREE.Group();
  readonly geo: Geography;
  readonly terrain: TerrainData;
  readonly phys: PhysicsWorld;
  readonly buildings = new Map<string, BuiltBuilding>();
  readonly specs: BuildingSpec[];
  /** Static meshes the light simulation can hit (each carries userData.optic). */
  readonly staticOptical: THREE.Object3D[] = [];
  readonly scenery: SceneryResult;

  constructor(public cfg: WorldConfig) {
    this.geo = new Geography(cfg.seed, cfg.terrain.detailAmplitude * (0.5 + cfg.proceduralness * 0.5));
    this.terrain = buildTerrain(cfg, this.geo);
    this.terrain.mesh.userData.optic = { optical: 'terrain', tags: ['ground'], label: 'שלג' };
    this.group.add(this.terrain.mesh);
    this.group.add(buildDistantMountains(cfg.seed));
    this.phys = new PhysicsWorld(this.terrain.heightAt);
    this.staticOptical.push(this.terrain.mesh);

    this.specs = [...LANDMARKS, ...generateLots(cfg)];
    for (const s of this.specs) {
      const b = buildBuilding(s, this.terrain.heightAt);
      this.buildings.set(s.id, b);
      this.group.add(b.group);
      b.colliders.forEach((c) => this.phys.add(c));
      this.staticOptical.push(...b.optical);
    }
    this.scenery = buildScenery(cfg, this.terrain.heightAt, this.phys, this.specs);
    this.group.add(this.scenery.group);
    this.staticOptical.push(...this.scenery.optical);

    // Bounds trees for fast raycasting (light paths, camera obstruction).
    this.group.updateMatrixWorld(true);
    const seen = new Set<THREE.BufferGeometry>();
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && !seen.has(m.geometry)) { seen.add(m.geometry); (m.geometry as any).computeBoundsTree(); }
    });
  }

  heightAt(x: number, z: number) { return this.terrain.heightAt(x, z); }

  /** Named zones used by NPC talk and notebook entries (pure geometry, not puzzle logic). */
  zoneAt(x: number, z: number): { id: string; he: string } {
    const sq = GEO.square;
    if (x > sq.x0 && x < sq.x1 && z > sq.z0 && z < sq.z1) return { id: 'square', he: 'הכיכר' };
    if (Math.hypot((x - GEO.ledge.x) / 50, (z - GEO.ledge.z) / 20) < 1) return { id: 'ledge', he: 'מדף השמש' };
    if (Math.abs(z - GEO.riverZ(x)) < 6) return { id: 'river', he: 'הנהר הקפוא' };
    if (z < -60) return { id: 'northslope', he: 'המדרון הצפוני' };
    if (z > 75) return { id: 'southslope', he: 'המדרון הדרומי' };
    if (x < -190) return { id: 'west', he: 'אזור תחנת הכוח' };
    return { id: 'town', he: 'העיר' };
  }
}
