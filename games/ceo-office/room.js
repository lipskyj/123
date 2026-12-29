import * as T from 'three';import {GLTFLoader} from './vendor/loaders/GLTFLoader.js';import {MeshoptDecoder} from './vendor/meshopt_decoder.module.js';import {HDRLoader} from './vendor/loaders/HDRLoader.js';
import {GLB,HDR} from './room-data.js';const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer;
const q=new URLSearchParams(location.search),K=8,V=(x,y,z)=>new T.Vector3(x,z,-y); // Blender axes in, three axes out
const r=new T.WebGLRenderer({canvas:c,antialias:false,preserveDrawingBuffer:true});r.toneMapping=T.NoToneMapping;const s=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.03,60);
const tx=new T.TextureLoader(),hd=new HDRLoader().parse(bytes(HDR)),env=new T.DataTexture(hd.data,hd.width,hd.height,T.RGBAFormat,hd.type);env.minFilter=env.magFilter=T.LinearFilter;env.flipY=true;env.needsUpdate=true;env.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(r).fromEquirectangular(env).texture;
const g=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes(GLB),''),L={};await Promise.all(['arch','furn','desk'].map(async n=>{const t=await tx.loadAsync(`light_${n}.webp`);t.flipY=false;t.channel=1;t.colorSpace=T.NoColorSpace;t.anisotropy=8;L[n]=t}));
const maxA=r.capabilities.getMaxAnisotropy();
g.scene.traverse(o=>{if(!o.isMesh)return;let n=o;while(n&&!['arch','furn','desk','out'].includes(n.name.replace(/_\d+$/,'')))n=n.parent;n=n?n.name.replace(/_\d+$/,''):'furn';const m=o.material;if(m.map){m.map.anisotropy=maxA}
 if(n==='out'){o.material=new T.MeshBasicMaterial({map:m.map||m.emissiveMap,color:new T.Color(1.55,1.5,1.42)});return}
 const k=m.clone();k.side=T.DoubleSide;k.lightMap=L[n];k.lightMapIntensity=1;k.envMap=pm;k.envMapIntensity=1;if(k.map&&/walnut|parquet|leather|green|cream|card|rug/.test(k.name)){k.bumpMap=k.map;k.bumpScale=/walnut|parquet/.test(k.name)?.6:1.6}
 k.onBeforeCompile=h=>{ // baked light carries all diffuse light; the room picture is used for reflections only, dimmed where the bake is dark
  h.fragmentShader=h.fragmentShader.replace('#include <lights_fragment_maps>',`vec3 baked=pow(texture2D(lightMap,vLightMapUv).rgb,vec3(2.2))*${K.toFixed(1)};baked/=1.+baked*.11;irradiance+=baked*PI;
  #if defined( USE_ENVMAP ) && defined( STANDARD )
  radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness)*mix(clamp(dot(baked,vec3(.33))*1.5+.12,0.,1.),.85,metalnessFactor);
  #endif`)};o.material=k});
s.add(g.scene);
// papers and screen that carry the game's facts replace the first ones in the model
await Promise.all(['report','letter','mail'].map(async n=>{const t=await tx.loadAsync(n+'.webp');t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=maxA;g.scene.traverse(o=>{if(o.isMesh&&o.material.name===n){const old=o.material.map;t.channel=old.channel;t.offset.copy(old.offset);t.repeat.copy(old.repeat);t.rotation=old.rotation;t.wrapS=old.wrapS;t.wrapT=old.wrapT;o.material.map=t;if(o.material.emissiveMap)o.material.emissiveMap=t;o.material.needsUpdate=true}})}));
const samples=4;let rt,b1;const U={c:{value:null},g:{value:null},px:{value:new T.Vector2()},e:{value:+(q.get('e')||1.5)}},vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const out=new T.Scene();out.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:vs,depthTest:false,fragmentShader:`varying vec2 u;uniform sampler2D g;uniform vec2 px;uniform float e;
vec3 agx(vec3 v){mat3 A=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);v=clamp((log2(max(A*v,1e-10))+12.47393)/16.5,0.,1.);vec3 a=v*v,b=a*a;return 15.5*b*a-40.14*b*v+31.96*b-6.868*a*v+.4298*a+.1191*v-.00232;}
vec3 inv(vec3 v){return mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*v;}
void main(){vec3 k=textureLod(g,u,0.).rgb;vec3 b=textureLod(g,u,3.).rgb*.4+textureLod(g,u,4.5).rgb*.35+textureLod(g,u,6.).rgb*.25;k+=max(b-1.,0.)*.12+b*.02;k*=e;k=agx(k);float l=dot(k,vec3(.2126,.7152,.0722));k=pow(max(k,0.),vec3(1.16));k=l+(k-l)*1.22;k=inv(k);vec2 w=u-.5;k*=1.-dot(w,w)*.28;gl_FragColor=vec4(clamp(k,0.,1.),1.);}`})));const oc=new T.Camera();
const from=V(-.45,-2.36,1.66),to=V(.10,.80,.88);
function size(){const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,2);r.setPixelRatio(d);r.setSize(w,h,false);cam.aspect=w/h;cam.fov=2*Math.atan(Math.tan(37*Math.PI/180)/Math.max(cam.aspect,1.3))*180/Math.PI;cam.updateProjectionMatrix();rt?.dispose();rt=new T.WebGLRenderTarget(w*d,h*d,{type:T.HalfFloatType,samples,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});U.px.value.set(1/(w*d),1/(h*d))}
function draw(){r.setRenderTarget(rt);r.render(s,cam);r.setRenderTarget(null);U.g.value=rt.texture;r.render(out,oc);window.onRoomDraw?.()}
window.look=(a,b,f)=>{cam.position.copy(V(...a));cam.lookAt(V(...b));if(f){cam.fov=f;cam.updateProjectionMatrix()}draw()};size();cam.position.copy(from);cam.lookAt(to);draw();

// ---- moving the eyes: drag to look around, tap to choose. What a tap means is decided in game.js.
const ease=u=>u*u*(3-2*u),clampPitch=p=>Math.max(-1.1,Math.min(.6,p));
let yaw=0,pitch=0,drag=null,home=cam.fov,moving=0;
const readAngles=()=>{const e=new T.Euler().setFromQuaternion(cam.quaternion,'YXZ');yaw=e.y;pitch=e.x};readAngles();
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function glide(position,target,fov,ms=650){
  const id=++moving,a=cam.position.clone(),A=cam.quaternion.clone(),f0=cam.fov,k=new T.PerspectiveCamera();
  k.position.copy(position);if(target.isQuaternion)k.quaternion.copy(target);else k.lookAt(target);
  return new Promise(done=>{const t0=performance.now();const step=t=>{if(id!==moving)return done(false);
    const u=ease(Math.max(0,Math.min(1,still?1:(t-t0)/ms)));cam.position.lerpVectors(a,k.position,u);cam.quaternion.slerpQuaternions(A,k.quaternion,u);cam.fov=f0+(fov-f0)*u;cam.updateProjectionMatrix();draw();
    if(u<1)requestAnimationFrame(step);else{readAngles();done(true)}};requestAnimationFrame(step)})}
window.ROOM={
  draw,
  project(p){const v=V(...p).project(cam);const w=V(...p).sub(cam.position).applyQuaternion(cam.quaternion.clone().invert());return{side:Math.sign(w.x),turn:Math.abs(Math.atan2(w.x,-w.z)),x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight,seen:v.z<1&&Math.abs(v.x)<1&&Math.abs(v.y)<1}},
  pose:()=>({position:cam.position.clone(),target:cam.quaternion.clone(),k:cam.fov/home}),
  toPose:p=>glide(p.position,p.target,home*p.k),
  toRoom:()=>glide(from,to,home),
  toDesk:()=>glide(V(.1,-.25,1.45),V(.1,.45,.78),home*1.12),
  toPoint:(eye,p)=>glide(V(...eye),V(...p),home*.9),
face:p=>{const d=V(...p).sub(cam.position),e=new T.Euler(clampPitch(Math.atan2(d.y,Math.hypot(d.x,d.z))),Math.atan2(-d.x,-d.z),0,'YXZ');return glide(cam.position,new T.Quaternion().setFromEuler(e),cam.fov,450)},
  onTap:null};
c.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,pitch,false];c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(!drag[4]&&Math.hypot(dx,dy)<7)return;
  if(!drag[4]){drag[4]=true;moving++;readAngles();drag[2]=yaw;drag[3]=pitch}
  yaw=drag[2]+dx*.0025;pitch=clampPitch(drag[3]+dy*.0025);cam.rotation.set(pitch,yaw,0,'YXZ');draw()};
c.onpointerup=e=>{if(drag&&!drag[4])ROOM.onTap?.(e.clientX,e.clientY);drag=null};c.onpointercancel=()=>drag=null;
addEventListener('resize',()=>{const k=cam.fov/home;size();home=cam.fov;cam.fov=home*k;cam.updateProjectionMatrix();draw()});
document.getElementById('load').remove();draw();window.READY=1;dispatchEvent(new Event('room-ready'));
