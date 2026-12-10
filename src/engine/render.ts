import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export type Quality = 'low' | 'medium' | 'high';

export class Renderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly sun: THREE.DirectionalLight;
  readonly hemi: THREE.HemisphereLight;
  readonly sky: Sky;
  composer!: EffectComposer;
  bloom!: UnrealBloomPass;
  private pmrem: THREE.PMREMGenerator;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private skyScene = new THREE.Scene();
  quality: Quality;

  constructor(canvas: HTMLCanvasElement, quality: Quality = 'high') {
    this.quality = quality;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, quality === 'high' ? 2 : 1));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.85;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2600);

    this.sky = new Sky();
    this.sky.scale.setScalar(4000);
    const u = this.sky.material.uniforms;
    u.turbidity.value = 4; u.rayleigh.value = 1.6; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.85;
    this.scene.add(this.sky);

    // The sun: one directional light with a shadow frustum that spans the whole valley,
    // so mountains genuinely cast the town into shadow.
    this.sun = new THREE.DirectionalLight('#ffd7a3', 3.2);
    this.sun.castShadow = true;
    const sm = quality === 'low' ? 2048 : 4096;
    this.sun.shadow.mapSize.set(sm, sm);
    const sc = this.sun.shadow.camera;
    sc.left = -380; sc.right = 380; sc.top = 380; sc.bottom = -380; sc.near = 1; sc.far = 1800;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    this.scene.add(this.sun, this.sun.target);

    this.hemi = new THREE.HemisphereLight('#a9c4ec', '#6d7d96', 1.15);
    this.scene.add(this.hemi);
    this.scene.fog = new THREE.FogExp2('#9fb3cf', 0.0016);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.buildComposer();
    window.addEventListener('resize', () => this.resize());
  }

  private buildComposer() {
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: this.quality === 'low' ? 0 : 4 });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.7, 0.5, 2.6);
    if (this.quality !== 'low') this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
  }

  /** Position sun light + sky from a unit direction toward the sun; `focus` is where shadows matter most. */
  setSun(dir: THREE.Vector3, elevationDeg: number) {
    const u = this.sky.material.uniforms;
    u.sunPosition.value.copy(dir).multiplyScalar(1000);
    const center = new THREE.Vector3(0, 20, -60);
    this.sun.position.copy(center).addScaledVector(dir, 800);
    this.sun.target.position.copy(center);
    // daylight factor: fades in around sunrise/sunset; even below the ridge the sky still lights the valley.
    const day = THREE.MathUtils.smoothstep(elevationDeg, -6, 4);
    const warm = THREE.MathUtils.smoothstep(elevationDeg, 0, 14);
    this.sun.intensity = 2.3 * THREE.MathUtils.smoothstep(elevationDeg, -1, 2.5);
    this.sun.color.setRGB(1, 0.72 + 0.18 * warm, 0.48 + 0.3 * warm);
    this.hemi.intensity = 0.1 + 0.85 * day;
    this.hemi.color.setRGB(0.55 + 0.12 * day, 0.68 + 0.1 * day, 0.92);
    const fog = this.scene.fog as THREE.FogExp2;
    fog.color.setRGB(0.1 + 0.52 * day, 0.13 + 0.58 * day, 0.2 + 0.63 * day);
    this.renderer.toneMappingExposure = 0.6 + 0.3 * day;
  }

  /** Re-bake the environment map from the sky (used for mirror/metal reflections). */
  private envSky: Sky | null = null;
  updateEnvironment() {
    // built once and reused: re-creating these every few seconds leaked GPU memory
    if (!this.envSky) {
      this.envSky = new Sky();
      this.envSky.scale.setScalar(1000);
      const u = THREE.UniformsUtils.clone((this.sky.material as THREE.ShaderMaterial).uniforms);
      (this.envSky.material as THREE.ShaderMaterial).uniforms = u;
      this.skyScene.add(this.envSky);
      this.skyScene.add(new THREE.Mesh(new THREE.SphereGeometry(500, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#cfd8e6', side: THREE.BackSide })));
    }
    // copy the live sky but without the sun disc: direct sun is the shadowed DirectionalLight, so
    // the environment must not add an unoccluded sun glint (it would ignore the mountains)
    const src = (this.sky.material as THREE.ShaderMaterial).uniforms;
    const dst = (this.envSky.material as THREE.ShaderMaterial).uniforms;
    for (const k of Object.keys(src)) {
      const v = src[k].value;
      if (v && typeof v.copy === 'function') dst[k].value.copy(v); else dst[k].value = v;
    }
    if (dst.showSunDisc) dst.showSunDisc.value = 0;
    const old = this.envRT;
    this.envRT = this.pmrem.fromScene(this.skyScene as any, 0.02);
    if (old) { old.texture.dispose(); old.dispose(); }
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.45;
  }

  render() { this.composer.render(); }
}
