(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const xc="180",Gu=0,ih=1,$u=2,_c=1,Wu=2,Ti=3,Fi=0,_n=1,vn=2,ts=0,rr=1,sh=2,rh=3,ah=4,Xu=5,bs=100,qu=101,Yu=102,Zu=103,ju=104,Ku=200,Ju=201,Qu=202,td=203,ml=204,gl=205,ed=206,nd=207,id=208,sd=209,rd=210,ad=211,od=212,ld=213,cd=214,vl=0,xl=1,_l=2,cr=3,Ml=4,bl=5,yl=6,Sl=7,Mc=0,hd=1,fd=2,es=0,ud=1,dd=2,pd=3,md=4,gd=5,vd=6,xd=7,wf=300,hr=301,fr=302,El=303,wl=304,uo=306,Tl=1e3,Es=1001,Al=1002,Un=1003,_d=1004,pa=1005,ni=1006,wo=1007,ws=1008,gi=1009,Tf=1010,Af=1011,Wr=1012,bc=1013,ns=1014,hi=1015,is=1016,yc=1017,Sc=1018,Xr=1020,Cf=35902,Rf=35899,Pf=1021,Lf=1022,Gn=1023,qr=1026,Yr=1027,Ec=1028,wc=1029,Df=1030,Tc=1031,Ac=1033,Ya=33776,Za=33777,ja=33778,Ka=33779,Cl=35840,Rl=35841,Pl=35842,Ll=35843,Dl=36196,Il=37492,Ul=37496,Nl=37808,Fl=37809,Ol=37810,zl=37811,kl=37812,Bl=37813,Hl=37814,Vl=37815,Gl=37816,$l=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,jl=36494,Kl=36495,Jl=36283,Ql=36284,tc=36285,ec=36286,Md=3200,bd=3201,If=0,yd=1,Yi="",mn="srgb",ur="srgb-linear",io="linear",ge="srgb",Os=7680,oh=519,Sd=512,Ed=513,wd=514,Uf=515,Td=516,Ad=517,Cd=518,Rd=519,lh=35044,ch=35048,hh="300 es",fi=2e3,so=2001;class Mr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],To=Math.PI/180,nc=180/Math.PI;function br(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Pd(n,t){return(n%t+t)%t}function Ao(n,t,e){return(1-e)*n+e*t}function wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3];const u=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==u||l!==p||h!==g){let m=1-o;const d=c*u+l*p+h*g+f*v,M=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){const w=Math.sqrt(_),E=Math.atan2(w,d*M);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}const x=o*M;if(c=c*m+u*x,l=l*m+p*x,h=h*m+g*x,f=f*m+v*x,m===1-o){const w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+c*p-l*u,t[e+1]=c*g+h*u+l*f-o*p,t[e+2]=l*g+h*p+o*u-c*f,t[e+3]=h*g-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),u=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f+u*p*g;break;case"YZX":this._x=u*h*f+l*p*g,this._y=l*p*f+u*h*g,this._z=l*h*g-u*p*f,this._w=l*h*f-u*p*g;break;case"XZY":this._x=u*h*f-l*p*g,this._y=l*p*f-u*h*g,this._z=l*h*g+u*p*f,this._w=l*h*f+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>f){const p=2*Math.sqrt(1+i-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){const p=2*Math.sqrt(1+o-i-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Co=new I,fh=new pi;class Wt{constructor(t,e,i,s,r,a,o,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],p=i[5],g=i[8],v=s[0],m=s[3],d=s[6],M=s[1],_=s[4],x=s[7],w=s[2],E=s[5],T=s[8];return r[0]=a*v+o*M+c*w,r[3]=a*m+o*_+c*E,r[6]=a*d+o*x+c*T,r[1]=l*v+h*M+f*w,r[4]=l*m+h*_+f*E,r[7]=l*d+h*x+f*T,r[2]=u*v+p*M+g*w,r[5]=u*m+p*_+g*E,r[8]=u*d+p*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*l-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ro.makeScale(t,e)),this}rotate(t){return this.premultiply(Ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ro=new Wt;function Nf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ld(){const n=ro("canvas");return n.style.display="block",n}const uh={};function Zr(n){n in uh||(uh[n]=!0,console.warn(n))}function Dd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const dh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){const n={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ur]:{primaries:t,whitePoint:i,transfer:io,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}const ie=Id();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let zs;class Ud{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zs===void 0&&(zs=ro("canvas")),zs.width=t.width,zs.height=t.height;const s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ro("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ui(e[i]/255)*255):e[i]=Ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nd=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Po(s[a].image)):r.push(Po(s[a]))}else r=Po(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Po(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ud.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;const Lo=new I;class hn extends Mr{constructor(t=hn.DEFAULT_IMAGE,e=hn.DEFAULT_MAPPING,i=Es,s=Es,r=ni,a=ws,o=Gn,c=gi,l=hn.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=br(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tl:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tl:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=wf;hn.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,i=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(p+1)/2,w=(d+1)/2,E=(h+u)/4,T=(f+v)/4,L=(g+m)/4;return _>x&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=T/i):x>w?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=L/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=L/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends Mr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new hn(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends Od{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ff extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zd extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),ga.subVectors(this.max,Tr),ks.subVectors(t.a,Tr),Bs.subVectors(t.b,Tr),Hs.subVectors(t.c,Tr),Bi.subVectors(Bs,ks),Hi.subVectors(Hs,Bs),fs.subVectors(ks,Hs);let e=[0,-Bi.z,Bi.y,0,-Hi.z,Hi.y,0,-fs.z,fs.y,Bi.z,0,-Bi.x,Hi.z,0,-Hi.x,fs.z,0,-fs.x,-Bi.y,Bi.x,0,-Hi.y,Hi.x,0,-fs.y,fs.x,0];return!Do(e,ks,Bs,Hs,ga)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,ks,Bs,Hs,ga))?!1:(va.crossVectors(Bi,Hi),e=[va.x,va.y,va.z],Do(e,ks,Bs,Hs,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const bi=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,ma=new as,ks=new I,Bs=new I,Hs=new I,Bi=new I,Hi=new I,fs=new I,Tr=new I,ga=new I,va=new I,us=new I;function Do(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);const o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=t.dot(us),l=e.dot(us),h=i.dot(us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const kd=new as,Ar=new I,Io=new I;class ss{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):kd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);const e=Ar.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Io)),this.expandByPoint(Ar.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const yi=new I,Uo=new I,xa=new I,Vi=new I,No=new I,_a=new I,Fo=new I;class Bd{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Uo.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),Vi.copy(this.origin).sub(Uo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=Vi.dot(this.direction),c=-Vi.dot(xa),l=Vi.lengthSq(),h=Math.abs(1-a*a);let f,u,p,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){const v=1/h;f*=v,u*=v,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uo).addScaledVector(xa,u),p}intersectSphere(t,e){yi.subVectors(t.center,this.origin);const i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,r){No.subVectors(e,t),_a.subVectors(i,t),Fo.crossVectors(No,_a);let a=this.direction.dot(Fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vi.subVectors(this.origin,t);const c=o*this.direction.dot(_a.crossVectors(Vi,_a));if(c<0)return null;const l=o*this.direction.dot(No.cross(Vi));if(l<0||c+l>a)return null;const h=-o*Vi.dot(Fo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,i,s,r,a,o,c,l,h,f,u,p,g,v,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,u,p,g,v,m)}set(t,e,i,s,r,a,o,c,l,h,f,u,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,p=a*f,g=o*h,v=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,p=c*f,g=l*h,v=l*f;e[0]=u+v*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,p=c*f,g=l*h,v=l*f;e[0]=u-v*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,p=a*f,g=o*h,v=o*f;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+v,e[1]=c*f,e[5]=v*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,p=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*c,p=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+v,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hd,t,Vd)}lookAt(t,e,i){const s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Gi.crossVectors(i,An),Gi.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Gi.crossVectors(i,An)),Gi.normalize(),Ma.crossVectors(An,Gi),s[0]=Gi.x,s[4]=Ma.x,s[8]=An.x,s[1]=Gi.y,s[5]=Ma.y,s[9]=An.y,s[2]=Gi.z,s[6]=Ma.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],M=i[3],_=i[7],x=i[11],w=i[15],E=s[0],T=s[4],L=s[8],y=s[12],b=s[1],R=s[5],N=s[9],F=s[13],H=s[2],V=s[6],G=s[10],tt=s[14],$=s[3],ct=s[7],mt=s[11],Mt=s[15];return r[0]=a*E+o*b+c*H+l*$,r[4]=a*T+o*R+c*V+l*ct,r[8]=a*L+o*N+c*G+l*mt,r[12]=a*y+o*F+c*tt+l*Mt,r[1]=h*E+f*b+u*H+p*$,r[5]=h*T+f*R+u*V+p*ct,r[9]=h*L+f*N+u*G+p*mt,r[13]=h*y+f*F+u*tt+p*Mt,r[2]=g*E+v*b+m*H+d*$,r[6]=g*T+v*R+m*V+d*ct,r[10]=g*L+v*N+m*G+d*mt,r[14]=g*y+v*F+m*tt+d*Mt,r[3]=M*E+_*b+x*H+w*$,r[7]=M*T+_*R+x*V+w*ct,r[11]=M*L+_*N+x*G+w*mt,r[15]=M*y+_*F+x*tt+w*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*o*u+i*l*u+s*o*p-i*c*p)+v*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*f-e*o*p-r*a*f+i*a*p+r*o*h-i*l*h)+d*(-s*o*h-e*c*f+e*o*u+s*a*f-i*a*u+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],M=f*m*l-v*u*l+v*c*p-o*m*p-f*c*d+o*u*d,_=g*u*l-h*m*l-g*c*p+a*m*p+h*c*d-a*u*d,x=h*v*l-g*f*l+g*o*p-a*v*p-h*o*d+a*f*d,w=g*f*c-h*v*c-g*o*u+a*v*u+h*o*m-a*f*m,E=e*M+i*_+s*x+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(v*u*r-f*m*r-v*s*p+i*m*p+f*s*d-i*u*d)*T,t[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*d+i*c*d)*T,t[3]=(f*c*r-o*u*r-f*s*l+i*u*l+o*s*p-i*c*p)*T,t[4]=_*T,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*d+e*u*d)*T,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*d-e*c*d)*T,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*T,t[8]=x*T,t[9]=(g*f*r-h*v*r-g*i*p+e*v*p+h*i*d-e*f*d)*T,t[10]=(a*v*r-g*o*r+g*i*l-e*v*l-a*i*d+e*o*d)*T,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*p-e*o*p)*T,t[12]=w*T,t[13]=(h*v*s-g*f*s+g*i*u-e*v*u-h*i*m+e*f*m)*T,t[14]=(g*o*s-a*v*s-g*i*c+e*v*c+a*i*m-e*o*m)*T,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*u+e*o*u)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,g=r*f,v=a*h,m=a*f,d=o*f,M=c*l,_=c*h,x=c*f,w=i.x,E=i.y,T=i.z;return s[0]=(1-(v+d))*w,s[1]=(p+x)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(u+d))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+_)*T,s[9]=(m-M)*T,s[10]=(1-(u+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Vs.set(s[0],s[1],s[2]).length();const a=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const l=1/r,h=1/a,f=1/o;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=f,Kn.elements[9]*=f,Kn.elements[10]*=f,e.setFromRotationMatrix(Kn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=fi,c=!1){const l=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===fi)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===so)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=fi,c=!1){const l=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===fi)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===so)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Vs=new I,Kn=new le,Hd=new I(0,0,0),Vd=new I(1,1,1),Gi=new I,Ma=new I,An=new I,mh=new le,gh=new pi;class qn{constructor(t=0,e=0,i=0,s=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class Of{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gd=0;const vh=new I,Gs=new pi,Si=new le,ba=new I,Cr=new I,$d=new I,Wd=new pi,xh=new I(1,0,0),_h=new I(0,1,0),Mh=new I(0,0,1),bh={type:"added"},Xd={type:"removed"},$s={type:"childadded",child:null},Oo={type:"childremoved",child:null};class rn extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const t=new I,e=new qn,i=new pi,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Wt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Of,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(xh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ba.copy(t):ba.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Cr,ba,this.up):Si.lookAt(ba,Cr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Si),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),$s.child=t,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}rn.DEFAULT_UP=new I(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new I,Ei=new I,zo=new I,wi=new I,Ws=new I,Xs=new I,yh=new I,ko=new I,Bo=new I,Ho=new I,Vo=new xe,Go=new xe,$o=new xe;class ti{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Jn.subVectors(s,e),Ei.subVectors(i,e),zo.subVectors(t,e);const a=Jn.dot(Jn),o=Jn.dot(Ei),c=Jn.dot(zo),l=Ei.dot(Ei),h=Ei.dot(zo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Vo.setScalar(0),Go.setScalar(0),$o.setScalar(0),Vo.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,i),$o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Go,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),Ei.subVectors(t,e),Jn.cross(Ei).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return ti.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ws.subVectors(s,i),Xs.subVectors(r,i),ko.subVectors(t,i);const c=Ws.dot(ko),l=Xs.dot(ko);if(c<=0&&l<=0)return e.copy(i);Bo.subVectors(t,s);const h=Ws.dot(Bo),f=Xs.dot(Bo);if(h>=0&&f<=h)return e.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Ws,a);Ho.subVectors(t,r);const p=Ws.dot(Ho),g=Xs.dot(Ho);if(g>=0&&p<=g)return e.copy(r);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Xs,o);const m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return yh.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(yh,o);const d=1/(m+v+u);return a=v*d,o=u*d,e.copy(i).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Wo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Pd(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Wo(a,r,t+1/3),this.g=Wo(a,r,t),this.b=Wo(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const i=zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ie.workingToColorSpace(on.copy(this),t),Math.round(jt(on.r*255,0,255))*65536+Math.round(jt(on.g*255,0,255))*256+Math.round(jt(on.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(on.copy(this),e);const i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=mn){ie.workingToColorSpace(on.copy(this),t);const e=on.r,i=on.g,s=on.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(ya);const i=Ao($i.h,ya.h,e),s=Ao($i.s,ya.s,e),r=Ao($i.l,ya.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new kt;kt.NAMES=zf;let qd=0;class aa extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=br(),this.name="",this.type="Material",this.blending=rr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ml&&(i.blendSrc=this.blendSrc),this.blendDst!==gl&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class oa extends aa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ri=Yd();function Yd(){const n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Zd(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=jt(n,-65504,65504),Ri.floatView[0]=n;const t=Ri.uint32View[0],e=t>>23&511;return Ri.baseTable[e]+((t&8388607)>>Ri.shiftTable[e])}function jd(n){const t=n>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[t]+(n&1023)]+Ri.exponentTable[t],Ri.floatView[0]}class Kd{static toHalfFloat(t){return Zd(t)}static fromHalfFloat(t){return jd(t)}}const We=new I,Sa=new ht;let Jd=0;class ii{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lh,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=yn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),s=yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=yn(e,this.array),i=yn(i,this.array),s=yn(s,this.array),r=yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lh&&(t.usage=this.usage),t}}class kf extends ii{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Bf extends ii{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends ii{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Qd=0;const On=new le,Xo=new rn,qs=new I,Cn=new as,Rr=new as,Je=new I;class Ze extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nf(t)?Bf:kf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Cn.min,Rr.min),Cn.expandByPoint(Je),Je.addVectors(Cn.max,Rr.max),Cn.expandByPoint(Je)):(Cn.expandByPoint(Rr.min),Cn.expandByPoint(Rr.max))}Cn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Je.fromBufferAttribute(o,l),c&&(qs.fromBufferAttribute(t,l),Je.add(qs)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new I,c[L]=new I;const l=new I,h=new I,f=new I,u=new ht,p=new ht,g=new ht,v=new I,m=new I;function d(L,y,b){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,y),f.fromBufferAttribute(i,b),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,b),h.sub(l),f.sub(l),p.sub(u),g.sub(u);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[L].add(v),o[y].add(v),o[b].add(v),c[L].add(m),c[y].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,y=M.length;L<y;++L){const b=M[L],R=b.start,N=b.count;for(let F=R,H=R+N;F<H;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const _=new I,x=new I,w=new I,E=new I;function T(L){w.fromBufferAttribute(s,L),E.copy(w);const y=o[L];_.copy(y),_.sub(w.multiplyScalar(w.dot(y))).normalize(),x.crossVectors(E,y);const R=x.dot(c[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,R)}for(let L=0,y=M.length;L<y;++L){const b=M[L],R=b.start,N=b.count;for(let F=R,H=R+N;F<H;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ii(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let p=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*h;for(let d=0;d<h;d++)u[g++]=l[p++]}return new ii(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,i);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new le,ds=new Bd,Ea=new ss,Eh=new I,wa=new I,Ta=new I,Aa=new I,qo=new I,Ca=new I,wh=new I,Ra=new I;class Oe extends rn{constructor(t=new Ze,e=new oa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(qo.fromBufferAttribute(f,t),a?Ca.addScaledVector(qo,h):Ca.addScaledVector(qo.sub(e),h))}e.add(Ca)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Ea.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Ea,Eh)===null||ds.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Sh),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,w=_;x<w;x+=3){const E=o.getX(x),T=o.getX(x+1),L=o.getX(x+2);s=Pa(this,d,t,i,l,h,f,E,T,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const M=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=Pa(this,a,t,i,l,h,f,M,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=u.length;g<v;g++){const m=u[g],d=a[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,w=_;x<w;x+=3){const E=x,T=x+1,L=x+2;s=Pa(this,d,t,i,l,h,f,E,T,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const M=m,_=m+1,x=m+2;s=Pa(this,a,t,i,l,h,f,M,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function tp(n,t,e,i,s,r,a,o){let c;if(t.side===_n?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Fi,o),c===null)return null;Ra.copy(o),Ra.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ra);return l<e.near||l>e.far?null:{distance:l,point:Ra.clone(),object:n}}function Pa(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,wa),n.getVertexPosition(c,Ta),n.getVertexPosition(l,Aa);const h=tp(n,t,e,i,wa,Ta,Aa,wh);if(h){const f=new I;ti.getBarycoord(wh,wa,Ta,Aa,f),s&&(h.uv=ti.getInterpolatedAttribute(s,o,c,l,f,new ht)),r&&(h.uv1=ti.getInterpolatedAttribute(r,o,c,l,f,new ht)),a&&(h.normal=ti.getInterpolatedAttribute(a,o,c,l,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};ti.getNormal(wa,Ta,Aa,u.normal),h.face=u,h.barycoord=f}return h}class la extends Ze{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function g(v,m,d,M,_,x,w,E,T,L,y){const b=x/T,R=w/L,N=x/2,F=w/2,H=E/2,V=T+1,G=L+1;let tt=0,$=0;const ct=new I;for(let mt=0;mt<G;mt++){const Mt=mt*R-F;for(let Ht=0;Ht<V;Ht++){const Zt=Ht*b-N;ct[v]=Zt*M,ct[m]=Mt*_,ct[d]=H,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[d]=E>0?1:-1,h.push(ct.x,ct.y,ct.z),f.push(Ht/T),f.push(1-mt/L),tt+=1}}for(let mt=0;mt<L;mt++)for(let Mt=0;Mt<T;Mt++){const Ht=u+Mt+V*mt,Zt=u+Mt+V*(mt+1),he=u+(Mt+1)+V*(mt+1),ee=u+(Mt+1)+V*mt;c.push(Ht,Zt,ee),c.push(Zt,he,ee),$+=6}o.addGroup(p,$,y),p+=$,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function dr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function dn(n){const t={};for(let e=0;e<n.length;e++){const i=dr(n[e]);for(const s in i)t[s]=i[s]}return t}function ep(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const np={clone:dr,merge:dn};var ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends aa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Vf extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new I,Th=new ht,Ah=new ht;class Hn extends Vf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ah),e.subVectors(Ah,Th)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(To*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ys=-90,Zs=1;class rp extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Hn(Ys,Zs,t,e);s.layers=this.layers,this.add(s);const r=new Hn(Ys,Zs,t,e);r.layers=this.layers,this.add(r);const a=new Hn(Ys,Zs,t,e);a.layers=this.layers,this.add(a);const o=new Hn(Ys,Zs,t,e);o.layers=this.layers,this.add(o);const c=new Hn(Ys,Zs,t,e);c.layers=this.layers,this.add(c);const l=new Hn(Ys,Zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Gf extends hn{constructor(t=[],e=hr,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ap extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new la(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ts});r.uniforms.tEquirect.value=e;const a=new Oe(s,r),o=e.minFilter;return e.minFilter===ws&&(e.minFilter=ni),new rp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Dn extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const op={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(op)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Dn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class $f extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Wf extends hn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Un,h=Un,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ic extends ii{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const js=new le,Ch=new le,La=[],Rh=new as,lp=new le,Pr=new Oe,Lr=new ss;class pr extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Rh.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Rh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Lr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Ch.multiplyMatrices(i,js),Pr.matrixWorld=Ch,Pr.raycast(t,La);for(let a=0,o=La.length;a<o;a++){const c=La[a];c.instanceId=r,c.object=this,e.push(c)}La.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wf(new Float32Array(s*this.count),s,this.count,Ec,hi));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zo=new I,cp=new I,hp=new Wt;class xs{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Zo.subVectors(i,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Zo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||hp.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ps=new ss,fp=new ht(.5,.5),Da=new I;class Rc{constructor(t=new xs,e=new xs,i=new xs,s=new xs,r=new xs,a=new xs){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],v=r[9],m=r[10],d=r[11],M=r[12],_=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-a,p-h,d-g,w-M).normalize(),s[1].setComponents(l+a,p+h,d+g,w+M).normalize(),s[2].setComponents(l+o,p+f,d+v,w+_).normalize(),s[3].setComponents(l-o,p-f,d-v,w-_).normalize(),i)s[4].setComponents(c,u,m,x).normalize(),s[5].setComponents(l-c,p-u,d-m,w-x).normalize();else if(s[4].setComponents(l-c,p-u,d-m,w-x).normalize(),e===fi)s[5].setComponents(l+c,p+u,d+m,w+x).normalize();else if(e===so)s[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);const e=fp.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pc extends hn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lc extends hn{constructor(t,e,i=ns,s,r,a,o=Un,c=Un,l,h=qr,f=1){if(h!==qr&&h!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xf extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class po extends Ze{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],p=[];let g=0;const v=[],m=i/2;let d=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function M(){const x=new I,w=new I;let E=0;const T=(e-t)/i;for(let L=0;L<=r;L++){const y=[],b=L/r,R=b*(e-t)+t;for(let N=0;N<=s;N++){const F=N/s,H=F*c+o,V=Math.sin(H),G=Math.cos(H);w.x=R*V,w.y=-b*i+m,w.z=R*G,f.push(w.x,w.y,w.z),x.set(V,T,G).normalize(),u.push(x.x,x.y,x.z),p.push(F,1-b),y.push(g++)}v.push(y)}for(let L=0;L<s;L++)for(let y=0;y<r;y++){const b=v[y][L],R=v[y+1][L],N=v[y+1][L+1],F=v[y][L+1];(t>0||y!==0)&&(h.push(b,R,F),E+=3),(e>0||y!==r-1)&&(h.push(R,N,F),E+=3)}l.addGroup(d,E,0),d+=E}function _(x){const w=g,E=new ht,T=new I;let L=0;const y=x===!0?t:e,b=x===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*b,0),u.push(0,b,0),p.push(.5,.5),g++;const R=g;for(let N=0;N<=s;N++){const H=N/s*c+o,V=Math.cos(H),G=Math.sin(H);T.x=y*G,T.y=m*b,T.z=y*V,f.push(T.x,T.y,T.z),u.push(0,b,0),E.x=V*.5+.5,E.y=G*.5*b+.5,p.push(E.x,E.y),g++}for(let N=0;N<s;N++){const F=w+N,H=R+N;x===!0?h.push(H,H+1,F):h.push(H+1,H,F),L+=3}l.addGroup(d,L,x===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new I,s=[],r=[],a=[],o=new I,c=new le;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dc extends _i{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class up extends Dc{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ic(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Ia=new I,jo=new Ic,Ko=new Ic,Jo=new Ic;class dp extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ia.subVectors(s[0],s[1]).add(s[0]),l=Ia);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),jo.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,v,m),Ko.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,v,m),Jo.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Ko.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Jo.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return i.set(jo.calc(c),Ko.calc(c),Jo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ph(n,t,e,i,s){const r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function pp(n,t){const e=1-n;return e*e*t}function mp(n,t){return 2*(1-n)*n*t}function gp(n,t){return n*n*t}function kr(n,t,e,i){return pp(n,t)+mp(n,e)+gp(n,i)}function vp(n,t){const e=1-n;return e*e*e*t}function xp(n,t){const e=1-n;return 3*e*e*n*t}function _p(n,t){return 3*(1-n)*n*n*t}function Mp(n,t){return n*n*n*t}function Br(n,t,e,i,s){return vp(n,t)+xp(n,e)+_p(n,i)+Mp(n,s)}class qf extends _i{constructor(t=new ht,e=new ht,i=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ht){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bp extends _i{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yf extends _i{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yp extends _i{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zf extends _i{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sp extends _i{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(kr(t,s.x,r.x,a.x),kr(t,s.y,r.y,a.y),kr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jf extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Ph(o,c.x,l.x,h.x,f.x),Ph(o,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var sc=Object.freeze({__proto__:null,ArcCurve:up,CatmullRomCurve3:dp,CubicBezierCurve:qf,CubicBezierCurve3:bp,EllipseCurve:Dc,LineCurve:Yf,LineCurve3:yp,QuadraticBezierCurve:Zf,QuadraticBezierCurve3:Sp,SplineCurve:jf});class Ep extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new sc[s.type]().fromJSON(s))}return this}}class Lh extends Ep{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Yf(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Zf(this.currentPoint.clone(),new ht(t,e),new ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){const o=new qf(this.currentPoint.clone(),new ht(t,e),new ht(i,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new jf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){const l=new Dc(t,e,i,s,r,a,o,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class $n extends Lh{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Lh().fromJSON(s))}return this}}function wp(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Kf(n,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Pp(n,t,r,e)),n.length>80*e){o=1/0,c=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){const p=n[u],g=n[u+1];p<o&&(o=p),g<c&&(c=g),p>h&&(h=p),g>f&&(f=g)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return jr(r,a,e,o,c,l,0),a}function Kf(n,t,e,i,s){let r;if(s===Hp(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Dh(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Dh(a/i|0,n[a],n[a+1],r);return r&&mr(r,r.next)&&(Jr(r),r=r.next),r}function Rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(mr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function jr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Np(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Ap(n,i,s,r):Tp(n)){t.push(c.i,n.i,l.i),Jr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Cp(Rs(n),t),jr(n,t,e,i,s,r,2)):a===2&&Rp(n,t,e,i,s,r):jr(Rs(n),t,e,i,s,r,1);break}}}function Tp(n){const t=n.prev,e=n,i=n.next;if(Fe(t,e,i)>=0)return!1;const s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&Ur(s,o,r,c,a,l,g.x,g.y)&&Fe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ap(n,t,e,i){const s=n.prev,r=n,a=n.next;if(Fe(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,c,l),g=Math.min(h,f,u),v=Math.max(o,c,l),m=Math.max(h,f,u),d=rc(p,g,t,e,i),M=rc(v,m,t,e,i);let _=n.prevZ,x=n.nextZ;for(;_&&_.z>=d&&x&&x.z<=M;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ur(o,h,c,f,l,u,_.x,_.y)&&Fe(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ur(o,h,c,f,l,u,x.x,x.y)&&Fe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ur(o,h,c,f,l,u,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ur(o,h,c,f,l,u,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Cp(n,t){let e=n;do{const i=e.prev,s=e.next.next;!mr(i,s)&&Qf(i,e,e.next,s)&&Kr(i,s)&&Kr(s,i)&&(t.push(i.i,e.i,s.i),Jr(e),Jr(e.next),e=n=s),e=e.next}while(e!==n);return Rs(e)}function Rp(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zp(a,o)){let c=tu(a,o);a=Rs(a,a.next),c=Rs(c,c.next),jr(a,t,e,i,s,r,0),jr(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Pp(n,t,e,i){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Kf(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Op(l))}s.sort(Lp);for(let r=0;r<s.length;r++)e=Dp(s[r],e);return e}function Lp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Dp(n,t){const e=Ip(n,t);if(!e)return t;const i=tu(e,n);return Rs(i,i.next),Rs(e,e.next)}function Ip(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,a;if(mr(n,e))return e;do{if(mr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Jf(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){const f=Math.abs(s-e.y)/(i-e.x);Kr(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Up(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Up(n,t){return Fe(n.prev,n,t.prev)<0&&Fe(t.next,n,n.next)<0}function Np(n,t,e,i){let s=n;do s.z===0&&(s.z=rc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fp(s)}function Fp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function rc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Op(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Jf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ur(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Jf(n,t,e,i,s,r,a,o)}function zp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!kp(n,t)&&(Kr(n,t)&&Kr(t,n)&&Bp(n,t)&&(Fe(n.prev,n,t.prev)||Fe(n,t.prev,t))||mr(n,t)&&Fe(n.prev,n,n.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function mr(n,t){return n.x===t.x&&n.y===t.y}function Qf(n,t,e,i){const s=Na(Fe(n,t,e)),r=Na(Fe(n,t,i)),a=Na(Fe(e,i,n)),o=Na(Fe(e,i,t));return!!(s!==r&&a!==o||s===0&&Ua(n,e,t)||r===0&&Ua(n,i,t)||a===0&&Ua(e,n,i)||o===0&&Ua(e,t,i))}function Ua(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Na(n){return n>0?1:n<0?-1:0}function kp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Qf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Kr(n,t){return Fe(n.prev,n,n.next)<0?Fe(n,t,n.next)>=0&&Fe(n,n.prev,t)>=0:Fe(n,t,n.prev)<0||Fe(n,n.next,t)<0}function Bp(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function tu(n,t){const e=ac(n.i,n.x,n.y),i=ac(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Dh(n,t,e,i){const s=ac(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ac(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hp(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Vp{static triangulate(t,e,i=2){return wp(t,e,i)}}class Li{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Li.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];Ih(t),Uh(i,t);let a=t.length;e.forEach(Ih);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Uh(i,e[c]);const o=Vp.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Ih(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Uh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class mo extends Ze{constructor(t=new $n([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const d=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Gp;let _,x=!1,w,E,T,L;d&&(_=d.getSpacedPoints(h),x=!0,u=!1,w=d.computeFrenetFrames(h,!1),E=new I,T=new I,L=new I),u||(m=0,p=0,g=0,v=0);const y=o.extractPoints(l);let b=y.shape;const R=y.holes;if(!Li.isClockWise(b)){b=b.reverse();for(let nt=0,J=R.length;nt<J;nt++){const K=R[nt];Li.isClockWise(K)&&(R[nt]=K.reverse())}}function F(nt){const K=10000000000000001e-36;let j=nt[0];for(let ut=1;ut<=nt.length;ut++){const st=ut%nt.length,dt=nt[st],Vt=dt.x-j.x,Bt=dt.y-j.y,P=Vt*Vt+Bt*Bt,S=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(j.x),Math.abs(j.y)),k=K*S*S;if(P<=k){nt.splice(st,1),ut--;continue}j=dt}}F(b),R.forEach(F);const H=R.length,V=b;for(let nt=0;nt<H;nt++){const J=R[nt];b=b.concat(J)}function G(nt,J,K){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(J,K)}const tt=b.length;function $(nt,J,K){let j,ut,st;const dt=nt.x-J.x,Vt=nt.y-J.y,Bt=K.x-nt.x,P=K.y-nt.y,S=dt*dt+Vt*Vt,k=dt*P-Vt*Bt;if(Math.abs(k)>Number.EPSILON){const q=Math.sqrt(S),et=Math.sqrt(Bt*Bt+P*P),Y=J.x-Vt/q,Rt=J.y+dt/q,ft=K.x-P/et,Tt=K.y+Bt/et,At=((ft-Y)*P-(Tt-Rt)*Bt)/(dt*P-Vt*Bt);j=Y+dt*At-nt.x,ut=Rt+Vt*At-nt.y;const rt=j*j+ut*ut;if(rt<=2)return new ht(j,ut);st=Math.sqrt(rt/2)}else{let q=!1;dt>Number.EPSILON?Bt>Number.EPSILON&&(q=!0):dt<-Number.EPSILON?Bt<-Number.EPSILON&&(q=!0):Math.sign(Vt)===Math.sign(P)&&(q=!0),q?(j=-Vt,ut=dt,st=Math.sqrt(S)):(j=dt,ut=Vt,st=Math.sqrt(S/2))}return new ht(j/st,ut/st)}const ct=[];for(let nt=0,J=V.length,K=J-1,j=nt+1;nt<J;nt++,K++,j++)K===J&&(K=0),j===J&&(j=0),ct[nt]=$(V[nt],V[K],V[j]);const mt=[];let Mt,Ht=ct.concat();for(let nt=0,J=H;nt<J;nt++){const K=R[nt];Mt=[];for(let j=0,ut=K.length,st=ut-1,dt=j+1;j<ut;j++,st++,dt++)st===ut&&(st=0),dt===ut&&(dt=0),Mt[j]=$(K[j],K[st],K[dt]);mt.push(Mt),Ht=Ht.concat(Mt)}let Zt;if(m===0)Zt=Li.triangulateShape(V,R);else{const nt=[],J=[];for(let K=0;K<m;K++){const j=K/m,ut=p*Math.cos(j*Math.PI/2),st=g*Math.sin(j*Math.PI/2)+v;for(let dt=0,Vt=V.length;dt<Vt;dt++){const Bt=G(V[dt],ct[dt],st);Dt(Bt.x,Bt.y,-ut),j===0&&nt.push(Bt)}for(let dt=0,Vt=H;dt<Vt;dt++){const Bt=R[dt];Mt=mt[dt];const P=[];for(let S=0,k=Bt.length;S<k;S++){const q=G(Bt[S],Mt[S],st);Dt(q.x,q.y,-ut),j===0&&P.push(q)}j===0&&J.push(P)}}Zt=Li.triangulateShape(nt,J)}const he=Zt.length,ee=g+v;for(let nt=0;nt<tt;nt++){const J=u?G(b[nt],Ht[nt],ee):b[nt];x?(T.copy(w.normals[0]).multiplyScalar(J.x),E.copy(w.binormals[0]).multiplyScalar(J.y),L.copy(_[0]).add(T).add(E),Dt(L.x,L.y,L.z)):Dt(J.x,J.y,0)}for(let nt=1;nt<=h;nt++)for(let J=0;J<tt;J++){const K=u?G(b[J],Ht[J],ee):b[J];x?(T.copy(w.normals[nt]).multiplyScalar(K.x),E.copy(w.binormals[nt]).multiplyScalar(K.y),L.copy(_[nt]).add(T).add(E),Dt(L.x,L.y,L.z)):Dt(K.x,K.y,f/h*nt)}for(let nt=m-1;nt>=0;nt--){const J=nt/m,K=p*Math.cos(J*Math.PI/2),j=g*Math.sin(J*Math.PI/2)+v;for(let ut=0,st=V.length;ut<st;ut++){const dt=G(V[ut],ct[ut],j);Dt(dt.x,dt.y,f+K)}for(let ut=0,st=R.length;ut<st;ut++){const dt=R[ut];Mt=mt[ut];for(let Vt=0,Bt=dt.length;Vt<Bt;Vt++){const P=G(dt[Vt],Mt[Vt],j);x?Dt(P.x,P.y+_[h-1].y,_[h-1].x+K):Dt(P.x,P.y,f+K)}}}Z(),it();function Z(){const nt=s.length/3;if(u){let J=0,K=tt*J;for(let j=0;j<he;j++){const ut=Zt[j];wt(ut[2]+K,ut[1]+K,ut[0]+K)}J=h+m*2,K=tt*J;for(let j=0;j<he;j++){const ut=Zt[j];wt(ut[0]+K,ut[1]+K,ut[2]+K)}}else{for(let J=0;J<he;J++){const K=Zt[J];wt(K[2],K[1],K[0])}for(let J=0;J<he;J++){const K=Zt[J];wt(K[0]+tt*h,K[1]+tt*h,K[2]+tt*h)}}i.addGroup(nt,s.length/3-nt,0)}function it(){const nt=s.length/3;let J=0;yt(V,J),J+=V.length;for(let K=0,j=R.length;K<j;K++){const ut=R[K];yt(ut,J),J+=ut.length}i.addGroup(nt,s.length/3-nt,1)}function yt(nt,J){let K=nt.length;for(;--K>=0;){const j=K;let ut=K-1;ut<0&&(ut=nt.length-1);for(let st=0,dt=h+m*2;st<dt;st++){const Vt=tt*st,Bt=tt*(st+1),P=J+j+Vt,S=J+ut+Vt,k=J+ut+Bt,q=J+j+Bt;Kt(P,S,k,q)}}}function Dt(nt,J,K){c.push(nt),c.push(J),c.push(K)}function wt(nt,J,K){Ee(nt),Ee(J),Ee(K);const j=s.length/3,ut=M.generateTopUV(i,s,j-3,j-2,j-1);D(ut[0]),D(ut[1]),D(ut[2])}function Kt(nt,J,K,j){Ee(nt),Ee(J),Ee(j),Ee(J),Ee(K),Ee(j);const ut=s.length/3,st=M.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);D(st[0]),D(st[1]),D(st[3]),D(st[1]),D(st[2]),D(st[3])}function Ee(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function D(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return $p(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sc[s.type]().fromJSON(s)),new mo(i,t.options)}}const Gp={generateTopUV:function(n,t,e,i,s){const r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,c),new ht(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-f),new ht(u,1-g),new ht(v,1-d)]:[new ht(o,1-c),new ht(h,1-f),new ht(p,1-g),new ht(m,1-d)]}};function $p(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Uc extends Ze{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,f=new I,u=new ht,p=new I,g=new I,v=new I;let m=0,d=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,d=t[M+1].y-t[M].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let M=0;M<=e;M++){const _=i+M*h*s,x=Math.sin(_),w=Math.cos(_);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*x,f.y=t[E].y,f.z=t[E].x*w,a.push(f.x,f.y,f.z),u.x=M/e,u.y=E/(t.length-1),o.push(u.x,u.y);const T=c[3*E+0]*x,L=c[3*E+1],y=c[3*E+0]*w;l.push(T,L,y)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const x=_+M*t.length,w=x,E=x+t.length,T=x+t.length+1,L=x+1;r.push(w,E,L),r.push(T,L,E)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.points,t.segments,t.phiStart,t.phiLength)}}class vi extends Ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const M=d*u-a;for(let _=0;_<l;_++){const x=_*f-r;g.push(x,-M,0),v.push(0,0,1),m.push(_/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){const _=M+l*d,x=M+l*(d+1),w=M+1+l*(d+1),E=M+1+l*d;p.push(_,x,E),p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Nc extends Ze{constructor(t=new $n([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function l(h){const f=s.length/3,u=h.extractPoints(e);let p=u.shape;const g=u.holes;Li.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){const M=g[m];Li.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=Li.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){const M=g[m];p=p.concat(M)}for(let m=0,d=p.length;m<d;m++){const M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,d=v.length;m<d;m++){const M=v[m],_=M[0]+f,x=M[1]+f,w=M[2]+f;i.push(_,x,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Wp(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];i.push(a)}return new Nc(i,t.curveSegments)}}function Wp(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class zi extends Ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new I,u=new I,p=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){const M=[],_=d/i;let x=0;d===0&&a===0?x=.5/e:d===i&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){const E=w/e;f.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(E+x,1-_),M.push(l++)}h.push(M)}for(let d=0;d<i;d++)for(let M=0;M<e;M++){const _=h[d][M+1],x=h[d][M],w=h[d+1][M],E=h[d+1][M+1];(d!==0||a>0)&&p.push(_,x,E),(d!==i-1||c<Math.PI)&&p.push(x,w,E)}this.setIndex(p),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class go extends Ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new I,f=new I,u=new I;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const v=g/s*r,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,M=(s+1)*p+g;a.push(v,m,M),a.push(m,d,M)}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xp extends aa{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qp extends aa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yp extends aa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Zp extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Qo=new le,Nh=new I,Fh=new I;class jp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rc,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Fc extends Vf{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kp extends jp{constructor(){super(new Fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jp extends Zp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Kp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Qp extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function Oh(n,t,e,i){const s=t0(i);switch(e){case Pf:return n*t;case Ec:return n*t/s.components*s.byteLength;case wc:return n*t/s.components*s.byteLength;case Df:return n*t*2/s.components*s.byteLength;case Tc:return n*t*2/s.components*s.byteLength;case Lf:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case Ac:return n*t*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Ll:return Math.max(n,16)*Math.max(t,8)/4;case Cl:case Pl:return Math.max(n,8)*Math.max(t,8)/2;case Dl:case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zl:case jl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case tc:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(n){switch(n){case gi:case Tf:return{byteLength:1,components:1};case Wr:case Af:case is:return{byteLength:2,components:1};case yc:case Sc:return{byteLength:2,components:4};case ns:case bc:case hi:return{byteLength:4,components:1};case Cf:case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);function eu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function e0(n){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,f=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){const h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<f.length;p++){const g=f[u],v=f[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,g=f.length;p<g;p++){const v=f[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,m0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,g0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,w0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,A0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Y0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,em=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Mg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ag=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ig=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:a0,alphatest_pars_fragment:o0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:h0,batching_vertex:f0,begin_vertex:u0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:M0,color_fragment:b0,color_pars_fragment:y0,color_pars_vertex:S0,color_vertex:E0,common:w0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:C0,displacementmap_vertex:R0,emissivemap_fragment:P0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:I0,envmap_fragment:U0,envmap_common_pars_fragment:N0,envmap_pars_fragment:F0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Y0,envmap_vertex:z0,fog_vertex:k0,fog_pars_vertex:B0,fog_fragment:H0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:$0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:X0,lights_pars_begin:q0,lights_toon_fragment:Z0,lights_toon_pars_fragment:j0,lights_phong_fragment:K0,lights_phong_pars_fragment:J0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:fm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:vm,morphtarget_vertex:xm,normal_fragment_begin:_m,normal_fragment_maps:Mm,normal_pars_fragment:bm,normal_pars_vertex:ym,normal_vertex:Sm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Cm,opaque_fragment:Rm,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Im,dithering_pars_fragment:Um,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:zm,shadowmap_vertex:km,shadowmask_pars_fragment:Bm,skinbase_vertex:Hm,skinning_pars_vertex:Vm,skinning_vertex:Gm,skinnormal_vertex:$m,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:Ym,transmission_fragment:Zm,transmission_pars_fragment:jm,uv_pars_fragment:Km,uv_pars_vertex:Jm,uv_vertex:Qm,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:og,depth_frag:lg,distanceRGBA_vert:cg,distanceRGBA_frag:hg,equirect_vert:fg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:vg,meshlambert_frag:xg,meshmatcap_vert:_g,meshmatcap_frag:Mg,meshnormal_vert:bg,meshnormal_frag:yg,meshphong_vert:Sg,meshphong_frag:Eg,meshphysical_vert:wg,meshphysical_frag:Tg,meshtoon_vert:Ag,meshtoon_frag:Cg,points_vert:Rg,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ig,sprite_frag:Ug},gt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},li={basic:{uniforms:dn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:dn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:dn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:dn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:dn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:dn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:dn([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:dn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:dn([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:dn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:dn([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:dn([gt.common,gt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:dn([gt.lights,gt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};li.physical={uniforms:dn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Fa={r:0,b:0,g:0},ms=new qn,Ng=new le;function Fg(n,t,e,i,s,r,a){const o=new kt(0);let c=r===!0?0:1,l,h,f=null,u=0,p=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function v(_){let x=!1;const w=g(_);w===null?d(o,c):w&&w.isColor&&(d(w,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,x){const w=g(x);w&&(w.isCubeTexture||w.mapping===uo)?(h===void 0&&(h=new Oe(new la(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:dr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ms.copy(x.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(ms)),h.material.toneMapped=ie.getTransfer(w.colorSpace)!==ge,(f!==w||u!==w.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=w,u=w.version,p=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Oe(new vi(2,2),new Yn({name:"BackgroundMaterial",uniforms:dr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ie.getTransfer(w.colorSpace)!==ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||u!==w.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=w,u=w.version,p=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,x){_.getRGB(Fa,Hf(n)),i.buffers.color.setClear(Fa.r,Fa.g,Fa.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(o,c)},render:v,addToRenderList:m,dispose:M}}function Og(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(b,R,N,F,H){let V=!1;const G=f(F,N,R);r!==G&&(r=G,l(r.object)),V=p(b,F,N,H),V&&g(b,F,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(b,R,N,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,R,N){const F=N.wireframe===!0;let H=i[b.id];H===void 0&&(H={},i[b.id]=H);let V=H[R.id];V===void 0&&(V={},H[R.id]=V);let G=V[F];return G===void 0&&(G=u(c()),V[F]=G),G}function u(b){const R=[],N=[],F=[];for(let H=0;H<e;H++)R[H]=0,N[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:F,object:b,attributes:{},index:null}}function p(b,R,N,F){const H=r.attributes,V=R.attributes;let G=0;const tt=N.getAttributes();for(const $ in tt)if(tt[$].location>=0){const mt=H[$];let Mt=V[$];if(Mt===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),mt===void 0||mt.attribute!==Mt||Mt&&mt.data!==Mt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function g(b,R,N,F){const H={},V=R.attributes;let G=0;const tt=N.getAttributes();for(const $ in tt)if(tt[$].location>=0){let mt=V[$];mt===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor));const Mt={};Mt.attribute=mt,mt&&mt.data&&(Mt.data=mt.data),H[$]=Mt,G++}r.attributes=H,r.attributesNum=G,r.index=F}function v(){const b=r.newAttributes;for(let R=0,N=b.length;R<N;R++)b[R]=0}function m(b){d(b,0)}function d(b,R){const N=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;N[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),H[b]!==R&&(n.vertexAttribDivisor(b,R),H[b]=R)}function M(){const b=r.newAttributes,R=r.enabledAttributes;for(let N=0,F=R.length;N<F;N++)R[N]!==b[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function _(b,R,N,F,H,V,G){G===!0?n.vertexAttribIPointer(b,R,N,H,V):n.vertexAttribPointer(b,R,N,F,H,V)}function x(b,R,N,F){v();const H=F.attributes,V=N.getAttributes(),G=R.defaultAttributeValues;for(const tt in V){const $=V[tt];if($.location>=0){let ct=H[tt];if(ct===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(ct=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(ct=b.instanceColor)),ct!==void 0){const mt=ct.normalized,Mt=ct.itemSize,Ht=t.get(ct);if(Ht===void 0)continue;const Zt=Ht.buffer,he=Ht.type,ee=Ht.bytesPerElement,Z=he===n.INT||he===n.UNSIGNED_INT||ct.gpuType===bc;if(ct.isInterleavedBufferAttribute){const it=ct.data,yt=it.stride,Dt=ct.offset;if(it.isInstancedInterleavedBuffer){for(let wt=0;wt<$.locationSize;wt++)d($.location+wt,it.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let wt=0;wt<$.locationSize;wt++)m($.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let wt=0;wt<$.locationSize;wt++)_($.location+wt,Mt/$.locationSize,he,mt,yt*ee,(Dt+Mt/$.locationSize*wt)*ee,Z)}else{if(ct.isInstancedBufferAttribute){for(let it=0;it<$.locationSize;it++)d($.location+it,ct.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let it=0;it<$.locationSize;it++)m($.location+it);n.bindBuffer(n.ARRAY_BUFFER,Zt);for(let it=0;it<$.locationSize;it++)_($.location+it,Mt/$.locationSize,he,mt,Mt*ee,Mt/$.locationSize*it*ee,Z)}}else if(G!==void 0){const mt=G[tt];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv($.location,mt);break;case 3:n.vertexAttrib3fv($.location,mt);break;case 4:n.vertexAttrib4fv($.location,mt);break;default:n.vertexAttrib1fv($.location,mt)}}}}M()}function w(){L();for(const b in i){const R=i[b];for(const N in R){const F=R[N];for(const H in F)h(F[H].object),delete F[H];delete R[N]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;const R=i[b.id];for(const N in R){const F=R[N];for(const H in F)h(F[H].object),delete F[H];delete R[N]}delete i[b.id]}function T(b){for(const R in i){const N=i[R];if(N[b.id]===void 0)continue;const F=N[b.id];for(const H in F)h(F[H].object),delete F[H];delete N[b.id]}}function L(){y(),a=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function zg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,i,1)}function c(l,h,f,u){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*u[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function kg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Gn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==gi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==hi&&!L)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:E}}function Bg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new xs,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:i,_=M*4;let x=d.clippingState||null;c.value=x,x=h(g,u,_,p);for(let w=0;w!==_;++w)x[w]=e[w];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const d=p+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,x=p;_!==v;++_,x+=4)a.copy(f[_]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Hg(n){let t=new WeakMap;function e(a,o){return o===El?a.mapping=hr:o===wl&&(a.mapping=fr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===El||o===wl)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new ap(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ir=4,zh=[.125,.215,.35,.446,.526,.582],ys=20,tl=new Fc,kh=new kt;let el=null,nl=0,il=0,sl=!1;const _s=(1+Math.sqrt(5))/2,Ks=1/_s,Bh=[new I(-_s,Ks,0),new I(_s,Ks,0),new I(-Ks,0,_s),new I(Ks,0,_s),new I(0,_s,-Ks),new I(0,_s,Ks),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Vg=new I;class Hh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Vg}=r;el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hr||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:is,format:Gn,colorSpace:ur,depthBuffer:!1},s=Vh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=$g(r,t,e)}return s}_compileMaterial(t){const e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,i,s,r){const c=new Hn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,p=f.toneMapping;f.getClearColor(kh),f.toneMapping=es,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));const v=new oa({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new Oe(new la,v);let d=!1;const M=t.background;M?M.isColor&&(v.color.copy(M),t.background=null,d=!0):(v.color.copy(kh),d=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const w=this._cubeSize;Oa(s,x*w,_>2?w:0,w,w),f.setRenderTarget(s),d&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===hr||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Oa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,tl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bh[(s-r-1)%Bh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Oe(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ys-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);const d=[];let M=0;for(let T=0;T<ys;++T){const L=T/v,y=Math.exp(-L*L/2);d.push(y),T===0?M+=y:T<m&&(M+=2*y)}for(let T=0;T<d.length;T++)d[T]=d[T]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-i;const x=this._sizeLods[s],w=3*x*(s>_-ir?s-_+ir:0),E=4*(this._cubeSize-x);Oa(e,w,E,3*x,2*x),c.setRenderTarget(e),c.render(f,tl)}}function Gg(n){const t=[],e=[],i=[];let s=n;const r=n-ir+1+zh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>n-ir?c=zh[a-n+ir-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,v=3,m=2,d=1,M=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let E=0;E<p;E++){const T=E%3*2/3-1,L=E>2?0:-1,y=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];M.set(y,v*g*E),_.set(u,m*g*E);const b=[E,E,E,E,E,E];x.set(b,d*g*E)}const w=new Ze;w.setAttribute("position",new ii(M,v)),w.setAttribute("uv",new ii(_,m)),w.setAttribute("faceIndex",new ii(x,d)),t.push(w),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vh(n,t,e){const i=new Oi(n,t,e);return i.texture.mapping=uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function $g(n,t,e){const i=new Float32Array(ys),s=new I(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Gh(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function $h(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Oc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===El||c===wl,h=c===hr||c===fr;if(l||h){let f=t.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Hh(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Hh(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Xg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qg(n,t,e,i){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const p in u)t.update(u[p],n.ARRAY_BUFFER)}function l(f){const u=[],p=f.index,g=f.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let _=0,x=M.length;_<x;_+=3){const w=M[_+0],E=M[_+1],T=M[_+2];u.push(w,E,E,T,T,w)}}else if(g!==void 0){const M=g.array;v=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){const w=_+0,E=_+1,T=_+2;u.push(w,E,E,T,T,w)}}else return;const m=new(Nf(u)?Bf:kf)(u,1);m.version=v;const d=r.get(f);d&&t.remove(d),r.set(f,m)}function h(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Yg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function l(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,u*a,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function f(u,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,v,0,g);let d=0;for(let M=0;M<g;M++)d+=p[M]*v[M];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Zg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function jg(n,t,e){const i=new WeakMap,s=new xe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==f){let y=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*w*4*f),T=new Ff(E,x,w,f);T.type=hi,T.needsUpdate=!0;const L=_*4;for(let b=0;b<f;b++){const R=m[b],N=d[b],F=M[b],H=x*w*4*b;for(let V=0;V<R.count;V++){const G=V*L;p===!0&&(s.fromBufferAttribute(R,V),E[H+G+0]=s.x,E[H+G+1]=s.y,E[H+G+2]=s.z,E[H+G+3]=0),g===!0&&(s.fromBufferAttribute(N,V),E[H+G+4]=s.x,E[H+G+5]=s.y,E[H+G+6]=s.z,E[H+G+7]=0),v===!0&&(s.fromBufferAttribute(F,V),E[H+G+8]=s.x,E[H+G+9]=s.y,E[H+G+10]=s.z,E[H+G+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new ht(x,w)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Kg(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const nu=new hn,Wh=new Lc(1,1),iu=new Ff,su=new zd,ru=new Gf,Xh=[],qh=[],Yh=new Float32Array(16),Zh=new Float32Array(9),jh=new Float32Array(4);function yr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function vo(n,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Jg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function t1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function e1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function n1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;jh.set(i),n.uniformMatrix2fv(this.addr,!1,jh),Ke(e,i)}}function i1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;Zh.set(i),n.uniformMatrix3fv(this.addr,!1,Zh),Ke(e,i)}}function s1(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(je(e,i))return;Yh.set(i),n.uniformMatrix4fv(this.addr,!1,Yh),Ke(e,i)}}function r1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function o1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function l1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function c1(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function f1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function u1(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function d1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wh.compareFunction=Uf,r=Wh):r=nu,e.setTexture2D(t||r,s)}function p1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||su,s)}function m1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ru,s)}function g1(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||iu,s)}function v1(n){switch(n){case 5126:return Jg;case 35664:return Qg;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return a1;case 35668:case 35672:return o1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return f1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function x1(n,t){n.uniform1fv(this.addr,t)}function _1(n,t){const e=yr(t,this.size,2);n.uniform2fv(this.addr,e)}function M1(n,t){const e=yr(t,this.size,3);n.uniform3fv(this.addr,e)}function b1(n,t){const e=yr(t,this.size,4);n.uniform4fv(this.addr,e)}function y1(n,t){const e=yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function S1(n,t){const e=yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function E1(n,t){const e=yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function w1(n,t){n.uniform1iv(this.addr,t)}function T1(n,t){n.uniform2iv(this.addr,t)}function A1(n,t){n.uniform3iv(this.addr,t)}function C1(n,t){n.uniform4iv(this.addr,t)}function R1(n,t){n.uniform1uiv(this.addr,t)}function P1(n,t){n.uniform2uiv(this.addr,t)}function L1(n,t){n.uniform3uiv(this.addr,t)}function D1(n,t){n.uniform4uiv(this.addr,t)}function I1(n,t,e){const i=this.cache,s=t.length,r=vo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||nu,r[a])}function U1(n,t,e){const i=this.cache,s=t.length,r=vo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||su,r[a])}function N1(n,t,e){const i=this.cache,s=t.length,r=vo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ru,r[a])}function F1(n,t,e){const i=this.cache,s=t.length,r=vo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||iu,r[a])}function O1(n){switch(n){case 5126:return x1;case 35664:return _1;case 35665:return M1;case 35666:return b1;case 35674:return y1;case 35675:return S1;case 35676:return E1;case 5124:case 35670:return w1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return P1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return F1}}class z1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v1(e.type)}}class k1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O1(e.type)}}class B1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const rl=/(\w+)(\])?(\[|\.)?/g;function Kh(n,t){n.seq.push(t),n.map[t.id]=t}function H1(n,t,e){const i=n.name,s=i.length;for(rl.lastIndex=0;;){const r=rl.exec(i),a=rl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Kh(e,l===void 0?new z1(o,n,t):new k1(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new B1(o),Kh(e,f)),e=f}}}class Ja{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);H1(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Jh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const V1=37297;let G1=0;function $1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Qh=new Wt;function W1(n){ie._getMatrix(Qh,ie.workingColorSpace,n);const t=`mat3( ${Qh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case io:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function tf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$1(n.getShaderSource(t),o)}else return r}function X1(n,t){const e=W1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function q1(n,t){let e;switch(t){case ud:e="Linear";break;case dd:e="Reinhard";break;case pd:e="Cineon";break;case md:e="ACESFilmic";break;case vd:e="AgX";break;case xd:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const za=new I;function Y1(){ie.getLuminanceCoefficients(za);const n=za.x.toFixed(4),t=za.y.toFixed(4),e=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function j1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function K1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Nr(n){return n!==""}function ef(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(n){return n.replace(J1,tv)}const Q1=new Map;function tv(n,t){let e=Yt[t];if(e===void 0){const i=Q1.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(n){return n.replace(ev,nv)}function nv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function iv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_c?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function sv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hr:case fr:t="ENVMAP_TYPE_CUBE";break;case uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===fr&&(t="ENVMAP_MODE_REFRACTION"),t}function av(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mc:t="ENVMAP_BLENDING_MULTIPLY";break;case hd:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function ov(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function lv(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=iv(e),l=sv(e),h=rv(e),f=av(e),u=ov(e),p=Z1(e),g=j1(r),v=s.createProgram();let m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),d.length>0&&(d+=`
`)):(m=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),d=[rf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?Yt.tonemapping_pars_fragment:"",e.toneMapping!==es?q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,X1("linearToOutputTexel",e.outputColorSpace),Y1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),a=oc(a),a=ef(a,e),a=nf(a,e),o=oc(o),o=ef(o,e),o=nf(o,e),a=sf(a),o=sf(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const _=M+m+a,x=M+d+o,w=Jh(s,s.VERTEX_SHADER,_),E=Jh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(v)||"",F=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(E)||"",V=N.trim(),G=F.trim(),tt=H.trim();let $=!0,ct=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,w,E);else{const mt=tf(s,w,"vertex"),Mt=tf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+mt+`
`+Mt)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||tt==="")&&(ct=!1);ct&&(R.diagnostics={runnable:$,programLog:V,vertexShader:{log:G,prefix:m},fragmentShader:{log:tt,prefix:d}})}s.deleteShader(w),s.deleteShader(E),L=new Ja(s,v),y=K1(s,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,V1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=E,this}let cv=0;class hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new fv(t),e.set(t,i)),i}}class fv{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}}function uv(n,t,e,i,s,r,a){const o=new Of,c=new hv,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,R,N,F){const H=N.fog,V=F.geometry,G=y.isMeshStandardMaterial?N.environment:null,tt=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),$=tt&&tt.mapping===uo?tt.image.height:null,ct=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const mt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Mt=mt!==void 0?mt.length:0;let Ht=0;V.morphAttributes.position!==void 0&&(Ht=1),V.morphAttributes.normal!==void 0&&(Ht=2),V.morphAttributes.color!==void 0&&(Ht=3);let Zt,he,ee,Z;if(ct){const re=li[ct];Zt=re.vertexShader,he=re.fragmentShader}else Zt=y.vertexShader,he=y.fragmentShader,c.update(y),ee=c.getVertexShaderID(y),Z=c.getFragmentShaderID(y);const it=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,wt=F.isBatchedMesh===!0,Kt=!!y.map,Ee=!!y.matcap,D=!!tt,nt=!!y.aoMap,J=!!y.lightMap,K=!!y.bumpMap,j=!!y.normalMap,ut=!!y.displacementMap,st=!!y.emissiveMap,dt=!!y.metalnessMap,Vt=!!y.roughnessMap,Bt=y.anisotropy>0,P=y.clearcoat>0,S=y.dispersion>0,k=y.iridescence>0,q=y.sheen>0,et=y.transmission>0,Y=Bt&&!!y.anisotropyMap,Rt=P&&!!y.clearcoatMap,ft=P&&!!y.clearcoatNormalMap,Tt=P&&!!y.clearcoatRoughnessMap,At=k&&!!y.iridescenceMap,rt=k&&!!y.iridescenceThicknessMap,_t=q&&!!y.sheenColorMap,Ft=q&&!!y.sheenRoughnessMap,Lt=!!y.specularMap,vt=!!y.specularColorMap,Xt=!!y.specularIntensityMap,U=et&&!!y.transmissionMap,lt=et&&!!y.thicknessMap,pt=!!y.gradientMap,St=!!y.alphaMap,at=y.alphaTest>0,Q=!!y.alphaHash,Ct=!!y.extensions;let Gt=es;y.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Gt=n.toneMapping);const we={shaderID:ct,shaderType:y.type,shaderName:y.name,vertexShader:Zt,fragmentShader:he,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:wt,batchingColor:wt&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:it===null?n.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ur,alphaToCoverage:!!y.alphaToCoverage,map:Kt,matcap:Ee,envMap:D,envMapMode:D&&tt.mapping,envMapCubeUVHeight:$,aoMap:nt,lightMap:J,bumpMap:K,normalMap:j,displacementMap:u&&ut,emissiveMap:st,normalMapObjectSpace:j&&y.normalMapType===yd,normalMapTangentSpace:j&&y.normalMapType===If,metalnessMap:dt,roughnessMap:Vt,anisotropy:Bt,anisotropyMap:Y,clearcoat:P,clearcoatMap:Rt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Tt,dispersion:S,iridescence:k,iridescenceMap:At,iridescenceThicknessMap:rt,sheen:q,sheenColorMap:_t,sheenRoughnessMap:Ft,specularMap:Lt,specularColorMap:vt,specularIntensityMap:Xt,transmission:et,transmissionMap:U,thicknessMap:lt,gradientMap:pt,opaque:y.transparent===!1&&y.blending===rr&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:at,alphaHash:Q,combine:y.combine,mapUv:Kt&&v(y.map.channel),aoMapUv:nt&&v(y.aoMap.channel),lightMapUv:J&&v(y.lightMap.channel),bumpMapUv:K&&v(y.bumpMap.channel),normalMapUv:j&&v(y.normalMap.channel),displacementMapUv:ut&&v(y.displacementMap.channel),emissiveMapUv:st&&v(y.emissiveMap.channel),metalnessMapUv:dt&&v(y.metalnessMap.channel),roughnessMapUv:Vt&&v(y.roughnessMap.channel),anisotropyMapUv:Y&&v(y.anisotropyMap.channel),clearcoatMapUv:Rt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&v(y.sheenRoughnessMap.channel),specularMapUv:Lt&&v(y.specularMap.channel),specularColorMapUv:vt&&v(y.specularColorMap.channel),specularIntensityMapUv:Xt&&v(y.specularIntensityMap.channel),transmissionMapUv:U&&v(y.transmissionMap.channel),thicknessMapUv:lt&&v(y.thicknessMap.channel),alphaMapUv:St&&v(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(j||Bt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Kt||St),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ht,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Kt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===ge,decodeVideoTextureEmissive:st&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vn,flipSided:y.side===_n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function d(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(b,y),_(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function M(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function _(y,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const b=g[y.type];let R;if(b){const N=li[b];R=np.clone(N.uniforms)}else R=y.uniforms;return R}function w(y,b){let R;for(let N=0,F=h.length;N<F;N++){const H=h[N];if(H.cacheKey===b){R=H,++R.usedTimes;break}}return R===void 0&&(R=new lv(n,b,y,r),h.push(R)),R}function E(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),y.destroy()}}function T(y){c.remove(y)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:L}}function dv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function pv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function af(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function of(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,u,p,g,v,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),t++,d}function o(f,u,p,g,v,m){const d=a(f,u,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,u,p,g,v,m){const d=a(f,u,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||pv),i.length>1&&i.sort(u||af),s.length>1&&s.sort(u||af)}function h(){for(let f=t,u=n.length;f<u;f++){const p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function mv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new of,n.set(i,[a])):s>=r.length?(a=new of,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function gv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new kt};break;case"SpotLight":e={position:new I,direction:new I,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function vv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let xv=0;function _v(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Mv(n){const t=new gv,e=vv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const s=new I,r=new le,a=new le;function o(l){let h=0,f=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,M=0,_=0,x=0,w=0,E=0,T=0;l.sort(_v);for(let y=0,b=l.length;y<b;y++){const R=l[y],N=R.color,F=R.intensity,H=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*F,f+=N.g*F,u+=N.b*F;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],F);T++}else if(R.isDirectionalLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const tt=R.shadow,$=e.get(R);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=R.shadow.matrix,M++}i.directional[p]=G,p++}else if(R.isSpotLight){const G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(N).multiplyScalar(F),G.distance=H,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[v]=G;const tt=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,tt.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[v]=tt.matrix,R.castShadow){const $=e.get(R);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=V,x++}v++}else if(R.isRectAreaLight){const G=t.get(R);G.color.copy(N).multiplyScalar(F),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=G,m++}else if(R.isPointLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const tt=R.shadow,$=e.get(R);$.shadowIntensity=tt.intensity,$.shadowBias=tt.bias,$.shadowNormalBias=tt.normalBias,$.shadowRadius=tt.radius,$.shadowMapSize=tt.mapSize,$.shadowCameraNear=tt.camera.near,$.shadowCameraFar=tt.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=G,g++}else if(R.isHemisphereLight){const G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(F),G.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[d]=G,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==M||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==w||L.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+w-E,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=T,L.directionalLength=p,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=M,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=w,L.numLightProbes=T,i.version=xv++)}function c(l,h){let f=0,u=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const _=l[d];if(_.isDirectionalLight){const x=i.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(_.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=i.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function lf(n){const t=new Mv(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function bv(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new lf(n),t.set(s,[o])):r>=a.length?(o=new lf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ev(n,t,e){let i=new Rc;const s=new ht,r=new ht,a=new xe,o=new qp({depthPacking:bd}),c=new Yp,l={},h=e.maxTextureSize,f={[Fi]:_n,[_n]:Fi,[vn]:vn},u=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:yv,fragmentShader:Sv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ze;g.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Oe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let d=this.type;this.render=function(E,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const y=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ts),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=d!==Ti&&this.type===Ti,H=d===Ti&&this.type!==Ti;for(let V=0,G=E.length;V<G;V++){const tt=E[V],$=tt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const ct=$.getFrameExtents();if(s.multiply(ct),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,$.mapSize.y=r.y)),$.map===null||F===!0||H===!0){const Mt=this.type!==Ti?{minFilter:Un,magFilter:Un}:{};$.map!==null&&$.map.dispose(),$.map=new Oi(s.x,s.y,Mt),$.map.texture.name=tt.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const mt=$.getViewportCount();for(let Mt=0;Mt<mt;Mt++){const Ht=$.getViewport(Mt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),N.viewport(a),$.updateMatrices(tt,Mt),i=$.getFrustum(),x(T,L,$.camera,tt,this.type)}$.isPointLightShadow!==!0&&this.type===Ti&&M($,L),$.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(y,b,R)};function M(E,T){const L=t.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Oi(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(T,null,L,u,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(T,null,L,p,v,null)}function _(E,T,L,y){let b=null;const R=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=L.isPointLight===!0?c:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const N=b.uuid,F=T.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let V=H[F];V===void 0&&(V=b.clone(),H[F]=V,T.addEventListener("dispose",w)),b=V}if(b.visible=T.visible,b.wireframe=T.wireframe,y===Ti?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:f[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=n.properties.get(b);N.light=L}return b}function x(E,T,L,y,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Ti)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const F=t.update(E),H=E.material;if(Array.isArray(H)){const V=F.groups;for(let G=0,tt=V.length;G<tt;G++){const $=V[G],ct=H[$.materialIndex];if(ct&&ct.visible){const mt=_(E,ct,y,b);E.onBeforeShadow(n,E,T,L,F,mt,$),n.renderBufferDirect(L,null,F,mt,E,$),E.onAfterShadow(n,E,T,L,F,mt,$)}}}else if(H.visible){const V=_(E,H,y,b);E.onBeforeShadow(n,E,T,L,F,V,null),n.renderBufferDirect(L,null,F,V,E,null),E.onAfterShadow(n,E,T,L,F,V,null)}}const N=E.children;for(let F=0,H=N.length;F<H;F++)x(N[F],T,L,y,b)}function w(E){E.target.removeEventListener("dispose",w);for(const L in l){const y=l[L],b=E.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}const wv={[vl]:xl,[_l]:yl,[Ml]:Sl,[cr]:bl,[xl]:vl,[yl]:_l,[Sl]:Ml,[bl]:cr};function Tv(n,t){function e(){let U=!1;const lt=new xe;let pt=null;const St=new xe(0,0,0,0);return{setMask:function(at){pt!==at&&!U&&(n.colorMask(at,at,at,at),pt=at)},setLocked:function(at){U=at},setClear:function(at,Q,Ct,Gt,we){we===!0&&(at*=Gt,Q*=Gt,Ct*=Gt),lt.set(at,Q,Ct,Gt),St.equals(lt)===!1&&(n.clearColor(at,Q,Ct,Gt),St.copy(lt))},reset:function(){U=!1,pt=null,St.set(-1,0,0,0)}}}function i(){let U=!1,lt=!1,pt=null,St=null,at=null;return{setReversed:function(Q){if(lt!==Q){const Ct=t.get("EXT_clip_control");Q?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),lt=Q;const Gt=at;at=null,this.setClear(Gt)}},getReversed:function(){return lt},setTest:function(Q){Q?it(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(Q){pt!==Q&&!U&&(n.depthMask(Q),pt=Q)},setFunc:function(Q){if(lt&&(Q=wv[Q]),St!==Q){switch(Q){case vl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case _l:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case bl:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Q}},setLocked:function(Q){U=Q},setClear:function(Q){at!==Q&&(lt&&(Q=1-Q),n.clearDepth(Q),at=Q)},reset:function(){U=!1,pt=null,St=null,at=null,lt=!1}}}function s(){let U=!1,lt=null,pt=null,St=null,at=null,Q=null,Ct=null,Gt=null,we=null;return{setTest:function(re){U||(re?it(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(re){lt!==re&&!U&&(n.stencilMask(re),lt=re)},setFunc:function(re,Mi,ai){(pt!==re||St!==Mi||at!==ai)&&(n.stencilFunc(re,Mi,ai),pt=re,St=Mi,at=ai)},setOp:function(re,Mi,ai){(Q!==re||Ct!==Mi||Gt!==ai)&&(n.stencilOp(re,Mi,ai),Q=re,Ct=Mi,Gt=ai)},setLocked:function(re){U=re},setClear:function(re){we!==re&&(n.clearStencil(re),we=re)},reset:function(){U=!1,lt=null,pt=null,St=null,at=null,Q=null,Ct=null,Gt=null,we=null}}}const r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,_=null,x=null,w=null,E=null,T=new kt(0,0,0),L=0,y=!1,b=null,R=null,N=null,F=null,H=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,tt=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec($)[1]),G=tt>=1):$.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=tt>=2);let ct=null,mt={};const Mt=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),Zt=new xe().fromArray(Mt),he=new xe().fromArray(Ht);function ee(U,lt,pt,St){const at=new Uint8Array(4),Q=n.createTexture();n.bindTexture(U,Q),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<pt;Ct++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(lt+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return Q}const Z={};Z[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(n.DEPTH_TEST),a.setFunc(cr),K(!1),j(ih),it(n.CULL_FACE),nt(ts);function it(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function yt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Dt(U,lt){return f[U]!==lt?(n.bindFramebuffer(U,lt),f[U]=lt,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function wt(U,lt){let pt=p,St=!1;if(U){pt=u.get(lt),pt===void 0&&(pt=[],u.set(lt,pt));const at=U.textures;if(pt.length!==at.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Ct=at.length;Q<Ct;Q++)pt[Q]=n.COLOR_ATTACHMENT0+Q;pt.length=at.length,St=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,St=!0);St&&n.drawBuffers(pt)}function Kt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const Ee={[bs]:n.FUNC_ADD,[qu]:n.FUNC_SUBTRACT,[Yu]:n.FUNC_REVERSE_SUBTRACT};Ee[Zu]=n.MIN,Ee[ju]=n.MAX;const D={[Ku]:n.ZERO,[Ju]:n.ONE,[Qu]:n.SRC_COLOR,[ml]:n.SRC_ALPHA,[rd]:n.SRC_ALPHA_SATURATE,[id]:n.DST_COLOR,[ed]:n.DST_ALPHA,[td]:n.ONE_MINUS_SRC_COLOR,[gl]:n.ONE_MINUS_SRC_ALPHA,[sd]:n.ONE_MINUS_DST_COLOR,[nd]:n.ONE_MINUS_DST_ALPHA,[ad]:n.CONSTANT_COLOR,[od]:n.ONE_MINUS_CONSTANT_COLOR,[ld]:n.CONSTANT_ALPHA,[cd]:n.ONE_MINUS_CONSTANT_ALPHA};function nt(U,lt,pt,St,at,Q,Ct,Gt,we,re){if(U===ts){v===!0&&(yt(n.BLEND),v=!1);return}if(v===!1&&(it(n.BLEND),v=!0),U!==Xu){if(U!==m||re!==y){if((d!==bs||x!==bs)&&(n.blendEquation(n.FUNC_ADD),d=bs,x=bs),re)switch(U){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFunc(n.ONE,n.ONE);break;case rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,_=null,w=null,E=null,T.set(0,0,0),L=0,m=U,y=re}return}at=at||lt,Q=Q||pt,Ct=Ct||St,(lt!==d||at!==x)&&(n.blendEquationSeparate(Ee[lt],Ee[at]),d=lt,x=at),(pt!==M||St!==_||Q!==w||Ct!==E)&&(n.blendFuncSeparate(D[pt],D[St],D[Q],D[Ct]),M=pt,_=St,w=Q,E=Ct),(Gt.equals(T)===!1||we!==L)&&(n.blendColor(Gt.r,Gt.g,Gt.b,we),T.copy(Gt),L=we),m=U,y=!1}function J(U,lt){U.side===vn?yt(n.CULL_FACE):it(n.CULL_FACE);let pt=U.side===_n;lt&&(pt=!pt),K(pt),U.blending===rr&&U.transparent===!1?nt(ts):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const St=U.stencilWrite;o.setTest(St),St&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),st(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function j(U){U!==Gu?(it(n.CULL_FACE),U!==R&&(U===ih?n.cullFace(n.BACK):U===$u?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),R=U}function ut(U){U!==N&&(G&&n.lineWidth(U),N=U)}function st(U,lt,pt){U?(it(n.POLYGON_OFFSET_FILL),(F!==lt||H!==pt)&&(n.polygonOffset(lt,pt),F=lt,H=pt)):yt(n.POLYGON_OFFSET_FILL)}function dt(U){U?it(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function Vt(U){U===void 0&&(U=n.TEXTURE0+V-1),ct!==U&&(n.activeTexture(U),ct=U)}function Bt(U,lt,pt){pt===void 0&&(ct===null?pt=n.TEXTURE0+V-1:pt=ct);let St=mt[pt];St===void 0&&(St={type:void 0,texture:void 0},mt[pt]=St),(St.type!==U||St.texture!==lt)&&(ct!==pt&&(n.activeTexture(pt),ct=pt),n.bindTexture(U,lt||Z[U]),St.type=U,St.texture=lt)}function P(){const U=mt[ct];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(U){Zt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Zt.copy(U))}function Ft(U){he.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function Lt(U,lt){let pt=l.get(lt);pt===void 0&&(pt=new WeakMap,l.set(lt,pt));let St=pt.get(U);St===void 0&&(St=n.getUniformBlockIndex(lt,U.name),pt.set(U,St))}function vt(U,lt){const St=l.get(lt).get(U);c.get(lt)!==St&&(n.uniformBlockBinding(lt,St,U.__bindingPointIndex),c.set(lt,St))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ct=null,mt={},f={},u=new WeakMap,p=[],g=null,v=!1,m=null,d=null,M=null,_=null,x=null,w=null,E=null,T=new kt(0,0,0),L=0,y=!1,b=null,R=null,N=null,F=null,H=null,Zt.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:yt,bindFramebuffer:Dt,drawBuffers:wt,useProgram:Kt,setBlending:nt,setMaterial:J,setFlipSided:K,setCullFace:j,setLineWidth:ut,setPolygonOffset:st,setScissorTest:dt,activeTexture:Vt,bindTexture:Bt,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:At,texImage3D:rt,updateUBOMapping:Lt,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:Tt,texSubImage2D:q,texSubImage3D:et,compressedTexSubImage2D:Y,compressedTexSubImage3D:Rt,scissor:_t,viewport:Ft,reset:Xt}}function Av(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):ro("canvas")}function v(P,S,k){let q=1;const et=Bt(P);if((et.width>k||et.height>k)&&(q=k/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor(q*et.width),Rt=Math.floor(q*et.height);f===void 0&&(f=g(Y,Rt));const ft=S?g(Y,Rt):f;return ft.width=Y,ft.height=Rt,ft.getContext("2d").drawImage(P,0,0,Y,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+Rt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,S,k,q,et=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=S;if(S===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),S===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),S===n.RGBA){const Rt=et?io:ie.getTransfer(q);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=Rt===ge?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(P,S){let k;return P?S===null||S===ns||S===Xr?k=n.DEPTH24_STENCIL8:S===hi?k=n.DEPTH32F_STENCIL8:S===Wr&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ns||S===Xr?k=n.DEPTH_COMPONENT24:S===hi?k=n.DEPTH_COMPONENT32F:S===Wr&&(k=n.DEPTH_COMPONENT16),k}function w(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Un&&P.minFilter!==ni?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){const S=P.target;S.removeEventListener("dispose",E),L(S),S.isVideoTexture&&h.delete(S)}function T(P){const S=P.target;S.removeEventListener("dispose",T),b(S)}function L(P){const S=i.get(P);if(S.__webglInit===void 0)return;const k=P.source,q=u.get(k);if(q){const et=q[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(P),Object.keys(q).length===0&&u.delete(k)}i.remove(P)}function y(P){const S=i.get(P);n.deleteTexture(S.__webglTexture);const k=P.source,q=u.get(k);delete q[S.__cacheKey],a.memory.textures--}function b(P){const S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let et=0;et<S.__webglFramebuffer[q].length;et++)n.deleteFramebuffer(S.__webglFramebuffer[q][et]);else n.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)n.deleteFramebuffer(S.__webglFramebuffer[q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=P.textures;for(let q=0,et=k.length;q<et;q++){const Y=i.get(k[q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(k[q])}i.remove(P)}let R=0;function N(){R=0}function F(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function H(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function V(P,S){const k=i.get(P);if(P.isVideoTexture&&dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(k,P,S);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function G(P,S){const k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Z(k,P,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function tt(P,S){const k=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){Z(k,P,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function $(P,S){const k=i.get(P);if(P.version>0&&k.__version!==P.version){it(k,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}const ct={[Tl]:n.REPEAT,[Es]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},mt={[Un]:n.NEAREST,[_d]:n.NEAREST_MIPMAP_NEAREST,[pa]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[wo]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},Mt={[Sd]:n.NEVER,[Rd]:n.ALWAYS,[Ed]:n.LESS,[Uf]:n.LEQUAL,[wd]:n.EQUAL,[Cd]:n.GEQUAL,[Td]:n.GREATER,[Ad]:n.NOTEQUAL};function Ht(P,S){if(S.type===hi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ni||S.magFilter===wo||S.magFilter===pa||S.magFilter===ws||S.minFilter===ni||S.minFilter===wo||S.minFilter===pa||S.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ct[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ct[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ct[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,mt[S.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,mt[S.minFilter]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Un||S.minFilter!==pa&&S.minFilter!==ws||S.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Zt(P,S){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));const q=S.source;let et=u.get(q);et===void 0&&(et={},u.set(q,et));const Y=H(S);if(Y!==P.__cacheKey){et[Y]===void 0&&(et[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),et[Y].usedTimes++;const Rt=et[P.__cacheKey];Rt!==void 0&&(et[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(S)),P.__cacheKey=Y,P.__webglTexture=et[Y].texture}return k}function he(P,S,k){return Math.floor(Math.floor(P/k)/S)}function ee(P,S,k,q){const Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,q,S.data);else{Y.sort((rt,_t)=>rt.start-_t.start);let Rt=0;for(let rt=1;rt<Y.length;rt++){const _t=Y[Rt],Ft=Y[rt],Lt=_t.start+_t.count,vt=he(Ft.start,S.width,4),Xt=he(_t.start,S.width,4);Ft.start<=Lt+1&&vt===Xt&&he(Ft.start+Ft.count-1,S.width,4)===vt?_t.count=Math.max(_t.count,Ft.start+Ft.count-_t.start):(++Rt,Y[Rt]=Ft)}Y.length=Rt+1;const ft=n.getParameter(n.UNPACK_ROW_LENGTH),Tt=n.getParameter(n.UNPACK_SKIP_PIXELS),At=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let rt=0,_t=Y.length;rt<_t;rt++){const Ft=Y[rt],Lt=Math.floor(Ft.start/4),vt=Math.ceil(Ft.count/4),Xt=Lt%S.width,U=Math.floor(Lt/S.width),lt=vt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Xt,U,lt,pt,k,q,S.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function Z(P,S,k){let q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=n.TEXTURE_3D);const et=Zt(P,S),Y=S.source;e.bindTexture(q,P.__webglTexture,n.TEXTURE0+k);const Rt=i.get(Y);if(Y.version!==Rt.__version||et===!0){e.activeTexture(n.TEXTURE0+k);const ft=ie.getPrimaries(ie.workingColorSpace),Tt=S.colorSpace===Yi?null:ie.getPrimaries(S.colorSpace),At=S.colorSpace===Yi||ft===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let rt=v(S.image,!1,s.maxTextureSize);rt=Vt(S,rt);const _t=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type);let Lt=_(S.internalFormat,_t,Ft,S.colorSpace,S.isVideoTexture);Ht(q,S);let vt;const Xt=S.mipmaps,U=S.isVideoTexture!==!0,lt=Rt.__version===void 0||et===!0,pt=Y.dataReady,St=w(S,rt);if(S.isDepthTexture)Lt=x(S.format===Yr,S.type),lt&&(U?e.texStorage2D(n.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,rt.width,rt.height,0,_t,Ft,null));else if(S.isDataTexture)if(Xt.length>0){U&&lt&&e.texStorage2D(n.TEXTURE_2D,St,Lt,Xt[0].width,Xt[0].height);for(let at=0,Q=Xt.length;at<Q;at++)vt=Xt[at],U?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,_t,Ft,vt.data):e.texImage2D(n.TEXTURE_2D,at,Lt,vt.width,vt.height,0,_t,Ft,vt.data);S.generateMipmaps=!1}else U?(lt&&e.texStorage2D(n.TEXTURE_2D,St,Lt,rt.width,rt.height),pt&&ee(S,rt,_t,Ft)):e.texImage2D(n.TEXTURE_2D,0,Lt,rt.width,rt.height,0,_t,Ft,rt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Lt,Xt[0].width,Xt[0].height,rt.depth);for(let at=0,Q=Xt.length;at<Q;at++)if(vt=Xt[at],S.format!==Gn)if(_t!==null)if(U){if(pt)if(S.layerUpdates.size>0){const Ct=Oh(vt.width,vt.height,S.format,S.type);for(const Gt of S.layerUpdates){const we=vt.data.subarray(Gt*Ct/vt.data.BYTES_PER_ELEMENT,(Gt+1)*Ct/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Gt,vt.width,vt.height,1,_t,we)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,rt.depth,_t,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Lt,vt.width,vt.height,rt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,vt.width,vt.height,rt.depth,_t,Ft,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Lt,vt.width,vt.height,rt.depth,0,_t,Ft,vt.data)}else{U&&lt&&e.texStorage2D(n.TEXTURE_2D,St,Lt,Xt[0].width,Xt[0].height);for(let at=0,Q=Xt.length;at<Q;at++)vt=Xt[at],S.format!==Gn?_t!==null?U?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,_t,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Lt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,vt.width,vt.height,_t,Ft,vt.data):e.texImage2D(n.TEXTURE_2D,at,Lt,vt.width,vt.height,0,_t,Ft,vt.data)}else if(S.isDataArrayTexture)if(U){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Lt,rt.width,rt.height,rt.depth),pt)if(S.layerUpdates.size>0){const at=Oh(rt.width,rt.height,S.format,S.type);for(const Q of S.layerUpdates){const Ct=rt.data.subarray(Q*at/rt.data.BYTES_PER_ELEMENT,(Q+1)*at/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,_t,Ft,Ct)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,_t,Ft,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,_t,Ft,rt.data);else if(S.isData3DTexture)U?(lt&&e.texStorage3D(n.TEXTURE_3D,St,Lt,rt.width,rt.height,rt.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,_t,Ft,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,_t,Ft,rt.data);else if(S.isFramebufferTexture){if(lt)if(U)e.texStorage2D(n.TEXTURE_2D,St,Lt,rt.width,rt.height);else{let at=rt.width,Q=rt.height;for(let Ct=0;Ct<St;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Lt,at,Q,0,_t,Ft,null),at>>=1,Q>>=1}}else if(Xt.length>0){if(U&&lt){const at=Bt(Xt[0]);e.texStorage2D(n.TEXTURE_2D,St,Lt,at.width,at.height)}for(let at=0,Q=Xt.length;at<Q;at++)vt=Xt[at],U?pt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,_t,Ft,vt):e.texImage2D(n.TEXTURE_2D,at,Lt,_t,Ft,vt);S.generateMipmaps=!1}else if(U){if(lt){const at=Bt(rt);e.texStorage2D(n.TEXTURE_2D,St,Lt,at.width,at.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Ft,rt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,_t,Ft,rt);m(S)&&d(q),Rt.__version=Y.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function it(P,S,k){if(S.image.length!==6)return;const q=Zt(P,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);const Y=i.get(et);if(et.version!==Y.__version||q===!0){e.activeTexture(n.TEXTURE0+k);const Rt=ie.getPrimaries(ie.workingColorSpace),ft=S.colorSpace===Yi?null:ie.getPrimaries(S.colorSpace),Tt=S.colorSpace===Yi||Rt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const At=S.isCompressedTexture||S.image[0].isCompressedTexture,rt=S.image[0]&&S.image[0].isDataTexture,_t=[];for(let Q=0;Q<6;Q++)!At&&!rt?_t[Q]=v(S.image[Q],!0,s.maxCubemapSize):_t[Q]=rt?S.image[Q].image:S.image[Q],_t[Q]=Vt(S,_t[Q]);const Ft=_t[0],Lt=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Xt=_(S.internalFormat,Lt,vt,S.colorSpace),U=S.isVideoTexture!==!0,lt=Y.__version===void 0||q===!0,pt=et.dataReady;let St=w(S,Ft);Ht(n.TEXTURE_CUBE_MAP,S);let at;if(At){U&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Xt,Ft.width,Ft.height);for(let Q=0;Q<6;Q++){at=_t[Q].mipmaps;for(let Ct=0;Ct<at.length;Ct++){const Gt=at[Ct];S.format!==Gn?Lt!==null?U?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,0,0,Gt.width,Gt.height,Lt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,Xt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,0,0,Gt.width,Gt.height,Lt,vt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct,Xt,Gt.width,Gt.height,0,Lt,vt,Gt.data)}}}else{if(at=S.mipmaps,U&&lt){at.length>0&&St++;const Q=Bt(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Xt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_t[Q].width,_t[Q].height,Lt,vt,_t[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,_t[Q].width,_t[Q].height,0,Lt,vt,_t[Q].data);for(let Ct=0;Ct<at.length;Ct++){const we=at[Ct].image[Q].image;U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,0,0,we.width,we.height,Lt,vt,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,Xt,we.width,we.height,0,Lt,vt,we.data)}}else{U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Lt,vt,_t[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Xt,Lt,vt,_t[Q]);for(let Ct=0;Ct<at.length;Ct++){const Gt=at[Ct];U?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,0,0,Lt,vt,Gt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ct+1,Xt,Lt,vt,Gt.image[Q])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),Y.__version=et.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function yt(P,S,k,q,et,Y){const Rt=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),Tt=_(k.internalFormat,Rt,ft,k.colorSpace),At=i.get(S),rt=i.get(k);if(rt.__renderTarget=S,!At.__hasExternalTextures){const _t=Math.max(1,S.width>>Y),Ft=Math.max(1,S.height>>Y);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,Tt,_t,Ft,S.depth,0,Rt,ft,null):e.texImage2D(et,Y,Tt,_t,Ft,0,Rt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),st(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,et,rt.__webglTexture,0,ut(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,et,rt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(P,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){const q=S.depthTexture,et=q&&q.isDepthTexture?q.type:null,Y=x(S.stencilBuffer,et),Rt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=ut(S);st(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Y,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,P)}else{const q=S.textures;for(let et=0;et<q.length;et++){const Y=q[et],Rt=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),Tt=_(Y.internalFormat,Rt,ft,Y.colorSpace),At=ut(S);k&&st(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,Tt,S.width,S.height):st(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,Tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const et=q.__webglTexture,Y=ut(S);if(S.depthTexture.format===qr)st(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(S.depthTexture.format===Yr)st(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Kt(P){const S=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=q}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=P.texture.mipmaps;q&&q.length>0?wt(S.__webglFramebuffer[0],P):wt(S.__webglFramebuffer,P)}else if(k){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=n.createRenderbuffer(),Dt(S.__webglDepthbuffer[q],P,!1);else{const et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Y)}}else{const q=P.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Dt(S.__webglDepthbuffer,P,!1);else{const et=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,S,k){const q=i.get(P);S!==void 0&&yt(q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Kt(P)}function D(P){const S=P.texture,k=i.get(P),q=i.get(S);P.addEventListener("dispose",T);const et=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=S.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)k.__webglFramebuffer[ft][Tt]=n.createFramebuffer()}else k.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)k.__webglFramebuffer[ft]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let ft=0,Tt=et.length;ft<Tt;ft++){const At=i.get(et[ft]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&st(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const Tt=et[ft];k.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);const At=r.convert(Tt.format,Tt.colorSpace),rt=r.convert(Tt.type),_t=_(Tt.internalFormat,At,rt,Tt.colorSpace,P.isXRRenderTarget===!0),Ft=ut(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,_t,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)yt(k.__webglFramebuffer[ft][Tt],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Tt);else yt(k.__webglFramebuffer[ft],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(S)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ft=0,Tt=et.length;ft<Tt;ft++){const At=et[ft],rt=i.get(At);let _t=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,rt.__webglTexture),Ht(_t,At),yt(k.__webglFramebuffer,P,At,n.COLOR_ATTACHMENT0+ft,_t,0),m(At)&&d(_t)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,q.__webglTexture),Ht(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)yt(k.__webglFramebuffer[Tt],P,S,n.COLOR_ATTACHMENT0,ft,Tt);else yt(k.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,ft,0);m(S)&&d(ft),e.unbindTexture()}P.depthBuffer&&Kt(P)}function nt(P){const S=P.textures;for(let k=0,q=S.length;k<q;k++){const et=S[k];if(m(et)){const Y=M(P),Rt=i.get(et).__webglTexture;e.bindTexture(Y,Rt),d(Y),e.unbindTexture()}}}const J=[],K=[];function j(P){if(P.samples>0){if(st(P)===!1){const S=P.textures,k=P.width,q=P.height;let et=n.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(P),ft=S.length>1;if(ft)for(let At=0;At<S.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Tt=P.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<S.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);const rt=i.get(S[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,k,q,0,0,k,q,et,n.NEAREST),c===!0&&(J.length=0,K.length=0,J.push(n.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.resolveDepthBuffer===!1&&(J.push(Y),K.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let At=0;At<S.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);const rt=i.get(S[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ut(P){return Math.min(s.maxSamples,P.samples)}function st(P){const S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(P){const S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Vt(P,S){const k=P.colorSpace,q=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==ur&&k!==Yi&&(ie.getTransfer(k)===ge?(q!==Gn||et!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function Bt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=$,this.rebindTextures=Ee,this.setupRenderTarget=D,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=st}function Cv(n,t){function e(i,s=Yi){let r;const a=ie.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tf)return n.BYTE;if(i===Af)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===is)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===Gn)return n.RGBA;if(i===qr)return n.DEPTH_COMPONENT;if(i===Yr)return n.DEPTH_STENCIL;if(i===Ec)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===Df)return n.RG;if(i===Tc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===Ya||i===Za||i===ja||i===Ka)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Rl||i===Pl||i===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dl||i===Il||i===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dl||i===Il)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Fl||i===Ol||i===zl||i===kl||i===Bl||i===Hl||i===Vl||i===Gl||i===$l||i===Wl||i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===jl||i===Kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jl||i===Ql||i===tc||i===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Xf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Yn({vertexShader:Rv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dv extends Mr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Lv,d={},M=e.getContextAttributes();let _=null,x=null;const w=[],E=[],T=new ht;let L=null;const y=new Hn;y.viewport=new xe;const b=new Hn;b.viewport=new xe;const R=[y,b],N=new Qp;let F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=w[Z];return it===void 0&&(it=new Yo,w[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=w[Z];return it===void 0&&(it=new Yo,w[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=w[Z];return it===void 0&&(it=new Yo,w[Z]=it),it.getHandSpace()};function V(Z){const it=E.indexOf(Z.inputSource);if(it===-1)return;const yt=w[it];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,l||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<w.length;Z++){const it=E[Z];it!==null&&(E[Z]=null,w[Z].disconnect(it))}F=null,H=null,m.reset();for(const Z in d)delete d[Z];t.setRenderTarget(_),p=null,u=null,f=null,s=null,x=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Dt=null,wt=null;M.depth&&(wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=M.stencil?Yr:qr,Dt=M.stencil?Xr:ns);const Kt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Oi(u.textureWidth,u.textureHeight,{format:Gn,type:gi,depthTexture:new Lc(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Oi(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(Z){for(let it=0;it<Z.removed.length;it++){const yt=Z.removed[it],Dt=E.indexOf(yt);Dt>=0&&(E[Dt]=null,w[Dt].disconnect(yt))}for(let it=0;it<Z.added.length;it++){const yt=Z.added[it];let Dt=E.indexOf(yt);if(Dt===-1){for(let Kt=0;Kt<w.length;Kt++)if(Kt>=E.length){E.push(yt),Dt=Kt;break}else if(E[Kt]===null){E[Kt]=yt,Dt=Kt;break}if(Dt===-1)break}const wt=w[Dt];wt&&wt.connect(yt)}}const $=new I,ct=new I;function mt(Z,it,yt){$.setFromMatrixPosition(it.matrixWorld),ct.setFromMatrixPosition(yt.matrixWorld);const Dt=$.distanceTo(ct),wt=it.projectionMatrix.elements,Kt=yt.projectionMatrix.elements,Ee=wt[14]/(wt[10]-1),D=wt[14]/(wt[10]+1),nt=(wt[9]+1)/wt[5],J=(wt[9]-1)/wt[5],K=(wt[8]-1)/wt[0],j=(Kt[8]+1)/Kt[0],ut=Ee*K,st=Ee*j,dt=Dt/(-K+j),Vt=dt*-K;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Vt),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),wt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Bt=Ee+dt,P=D+dt,S=ut-Vt,k=st+(Dt-Vt),q=nt*D/P*Bt,et=J*D/P*Bt;Z.projectionMatrix.makePerspective(S,k,q,et,Bt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Mt(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,yt=Z.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),N.near=b.near=y.near=it,N.far=b.far=y.far=yt,(F!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),F=N.near,H=N.far),N.layers.mask=Z.layers.mask|6,y.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;const Dt=Z.parent,wt=N.cameras;Mt(N,Dt);for(let Kt=0;Kt<wt.length;Kt++)Mt(wt[Kt],Dt);wt.length===2?mt(N,y,b):N.projectionMatrix.copy(y.projectionMatrix),Ht(Z,N,Dt)};function Ht(Z,it,yt){yt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=nc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Z){return d[Z]};let Zt=null;function he(Z,it){if(h=it.getViewerPose(l||a),g=it,h!==null){const yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Dt=!1;yt.length!==N.cameras.length&&(N.cameras.length=0,Dt=!0);for(let D=0;D<yt.length;D++){const nt=yt[D];let J=null;if(p!==null)J=p.getViewport(nt);else{const j=f.getViewSubImage(u,nt);J=j.viewport,D===0&&(t.setRenderTargetTextures(x,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(x))}let K=R[D];K===void 0&&(K=new Hn,K.layers.enable(D),K.viewport=new xe,R[D]=K),K.matrix.fromArray(nt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(nt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(J.x,J.y,J.width,J.height),D===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Dt===!0&&N.cameras.push(K)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const D=f.getDepthInformation(yt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(wt&&wt.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let D=0;D<yt.length;D++){const nt=yt[D].camera;if(nt){let J=d[nt];J||(J=new Xf,d[nt]=J);const K=f.getCameraImage(nt);J.sourceTexture=K}}}}for(let yt=0;yt<w.length;yt++){const Dt=E[yt],wt=w[yt];Dt!==null&&wt!==void 0&&wt.update(Dt,it,l||a)}Zt&&Zt(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const ee=new eu;ee.setAnimationLoop(he),this.setAnimationLoop=function(Z){Zt=Z},this.dispose=function(){}}}const gs=new qn,Iv=new le;function Uv(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Hf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,_,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,M,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===_n&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===_n&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const M=t.get(d),_=M.envMap,x=M.envMapRotation;_&&(m.envMap.value=_,gs.copy(x),gs.x*=-1,gs.y*=-1,gs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(gs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,M,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_n&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nv(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const x=_.program;i.uniformBlockBinding(M,x)}function l(M,_){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const w=_.program;i.updateUBOMapping(M,w);const E=t.render.frame;r[M.id]!==E&&(u(M),r[M.id]=E)}function h(M){const _=f();M.__bindingPointIndex=_;const x=n.createBuffer(),w=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const _=s[M.id],x=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,T=x.length;E<T;E++){const L=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,b=L.length;y<b;y++){const R=L[y];if(p(R,E,y,w)===!0){const N=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let V=0;V<F.length;V++){const G=F[V],tt=v(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,N+H,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,H),H+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,_,x,w){const E=M.value,T=_+"_"+x;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{const L=w[T];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return w[T]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(M){const _=M.uniforms;let x=0;const w=16;for(let T=0,L=_.length;T<L;T++){const y=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,R=y.length;b<R;b++){const N=y[b],F=Array.isArray(N.value)?N.value:[N.value];for(let H=0,V=F.length;H<V;H++){const G=F[H],tt=v(G),$=x%w,ct=$%tt.boundary,mt=$+ct;x+=ct,mt!==0&&w-mt<tt.storage&&(x+=w-mt),N.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=tt.storage}}}const E=x%w;return E>0&&(x+=w-E),M.__size=x,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}class Fv{constructor(t={}){const{canvas:e=Ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let w=!1;this._outputColorSpace=mn;let E=0,T=0,L=null,y=-1,b=null;const R=new xe,N=new xe;let F=null;const H=new kt(0);let V=0,G=e.width,tt=e.height,$=1,ct=null,mt=null;const Mt=new xe(0,0,G,tt),Ht=new xe(0,0,G,tt);let Zt=!1;const he=new Rc;let ee=!1,Z=!1;const it=new le,yt=new I,Dt=new xe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function Ee(){return L===null?$:1}let D=i;function nt(C,O){return e.getContext(C,O)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xc}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){const O="webgl2";if(D=nt(O,C),D===null)throw nt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let J,K,j,ut,st,dt,Vt,Bt,P,S,k,q,et,Y,Rt,ft,Tt,At,rt,_t,Ft,Lt,vt,Xt;function U(){J=new Xg(D),J.init(),Lt=new Cv(D,J),K=new kg(D,J,t,Lt),j=new Tv(D,J),K.reversedDepthBuffer&&u&&j.buffers.depth.setReversed(!0),ut=new Zg(D),st=new dv,dt=new Av(D,J,j,st,K,Lt,ut),Vt=new Hg(x),Bt=new Wg(x),P=new e0(D),vt=new Og(D,P),S=new qg(D,P,ut,vt),k=new Kg(D,S,P,ut),rt=new jg(D,K,dt),ft=new Bg(st),q=new uv(x,Vt,Bt,J,K,vt,ft),et=new Uv(x,st),Y=new mv,Rt=new bv(J),At=new Fg(x,Vt,Bt,j,k,p,c),Tt=new Ev(x,k,K),Xt=new Nv(D,ut,K,j),_t=new zg(D,J,ut),Ft=new Yg(D,J,ut),ut.programs=q.programs,x.capabilities=K,x.extensions=J,x.properties=st,x.renderLists=Y,x.shadowMap=Tt,x.state=j,x.info=ut}U();const lt=new Dv(x,D);this.xr=lt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=J.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=J.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(G,tt,!1))},this.getSize=function(C){return C.set(G,tt)},this.setSize=function(C,O,W=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,tt=O,e.width=Math.floor(C*$),e.height=Math.floor(O*$),W===!0&&(e.style.width=C+"px",e.style.height=O+"px"),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(G*$,tt*$).floor()},this.setDrawingBufferSize=function(C,O,W){G=C,tt=O,$=W,e.width=Math.floor(C*W),e.height=Math.floor(O*W),this.setViewport(0,0,C,O)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(Mt)},this.setViewport=function(C,O,W,X){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,O,W,X),j.viewport(R.copy(Mt).multiplyScalar($).round())},this.getScissor=function(C){return C.copy(Ht)},this.setScissor=function(C,O,W,X){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,O,W,X),j.scissor(N.copy(Ht).multiplyScalar($).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(C){j.setScissorTest(Zt=C)},this.setOpaqueSort=function(C){ct=C},this.setTransparentSort=function(C){mt=C},this.getClearColor=function(C){return C.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,W=!0){let X=0;if(C){let z=!1;if(L!==null){const ot=L.texture.format;z=ot===Ac||ot===Tc||ot===wc}if(z){const ot=L.texture.type,xt=ot===gi||ot===ns||ot===Wr||ot===Xr||ot===yc||ot===Sc,Et=At.getClearColor(),bt=At.getClearAlpha(),Nt=Et.r,Ot=Et.g,It=Et.b;xt?(g[0]=Nt,g[1]=Ot,g[2]=It,g[3]=bt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Nt,v[1]=Ot,v[2]=It,v[3]=bt,D.clearBufferiv(D.COLOR,0,v))}else X|=D.COLOR_BUFFER_BIT}O&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",at,!1),At.dispose(),Y.dispose(),Rt.dispose(),st.dispose(),Vt.dispose(),Bt.dispose(),k.dispose(),vt.dispose(),Xt.dispose(),q.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ai),lt.removeEventListener("sessionend",Kc),cs.stop()};function pt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=ut.autoReset,O=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,z=Tt.type;U(),ut.autoReset=C,Tt.enabled=O,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=z}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Q(C){const O=C.target;O.removeEventListener("dispose",Q),Ct(O)}function Ct(C){Gt(C),st.remove(C)}function Gt(C){const O=st.get(C).programs;O!==void 0&&(O.forEach(function(W){q.releaseProgram(W)}),C.isShaderMaterial&&q.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,W,X,z,ot){O===null&&(O=wt);const xt=z.isMesh&&z.matrixWorld.determinant()<0,Et=Ou(C,O,W,X,z);j.setMaterial(X,xt);let bt=W.index,Nt=1;if(X.wireframe===!0){if(bt=S.getWireframeAttribute(W),bt===void 0)return;Nt=2}const Ot=W.drawRange,It=W.attributes.position;let Jt=Ot.start*Nt,me=(Ot.start+Ot.count)*Nt;ot!==null&&(Jt=Math.max(Jt,ot.start*Nt),me=Math.min(me,(ot.start+ot.count)*Nt)),bt!==null?(Jt=Math.max(Jt,0),me=Math.min(me,bt.count)):It!=null&&(Jt=Math.max(Jt,0),me=Math.min(me,It.count));const ze=me-Jt;if(ze<0||ze===1/0)return;vt.setup(z,X,Et,W,bt);let Te,_e=_t;if(bt!==null&&(Te=P.get(bt),_e=Ft,_e.setIndex(Te)),z.isMesh)X.wireframe===!0?(j.setLineWidth(X.wireframeLinewidth*Ee()),_e.setMode(D.LINES)):_e.setMode(D.TRIANGLES);else if(z.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),j.setLineWidth(Ut*Ee()),z.isLineSegments?_e.setMode(D.LINES):z.isLineLoop?_e.setMode(D.LINE_LOOP):_e.setMode(D.LINE_STRIP)}else z.isPoints?_e.setMode(D.POINTS):z.isSprite&&_e.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))_e.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,Pe=z._multiDrawCounts,ne=z._multiDrawCount,wn=bt?P.get(bt).bytesPerElement:1,Fs=st.get(X).currentProgram.getUniforms();for(let Tn=0;Tn<ne;Tn++)Fs.setValue(D,"_gl_DrawID",Tn),_e.render(Ut[Tn]/wn,Pe[Tn])}else if(z.isInstancedMesh)_e.renderInstances(Jt,ze,z.count);else if(W.isInstancedBufferGeometry){const Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pe=Math.min(W.instanceCount,Ut);_e.renderInstances(Jt,ze,Pe)}else _e.render(Jt,ze)};function we(C,O,W){C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,da(C,O,W),C.side=Fi,C.needsUpdate=!0,da(C,O,W),C.side=vn):da(C,O,W)}this.compile=function(C,O,W=null){W===null&&(W=C),d=Rt.get(W),d.init(O),_.push(d),W.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),C!==W&&C.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();const X=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ot=z.material;if(ot)if(Array.isArray(ot))for(let xt=0;xt<ot.length;xt++){const Et=ot[xt];we(Et,W,z),X.add(Et)}else we(ot,W,z),X.add(ot)}),d=_.pop(),X},this.compileAsync=function(C,O,W=null){const X=this.compile(C,O,W);return new Promise(z=>{function ot(){if(X.forEach(function(xt){st.get(xt).currentProgram.isReady()&&X.delete(xt)}),X.size===0){z(C);return}setTimeout(ot,10)}J.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let re=null;function Mi(C){re&&re(C)}function ai(){cs.stop()}function Kc(){cs.start()}const cs=new eu;cs.setAnimationLoop(Mi),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(C){re=C,lt.setAnimationLoop(C),C===null?cs.stop():cs.start()},lt.addEventListener("sessionstart",ai),lt.addEventListener("sessionend",Kc),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(O),O=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,O,L),d=Rt.get(C,_.length),d.init(O),_.push(d),it.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),he.setFromProjectionMatrix(it,fi,O.reversedDepth),Z=this.localClippingEnabled,ee=ft.init(this.clippingPlanes,Z),m=Y.get(C,M.length),m.init(),M.push(m),lt.enabled===!0&&lt.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&So(ot,O,-1/0,x.sortObjects)}So(C,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ct,mt),Kt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Kt&&At.addToRenderList(m,C),this.info.render.frame++,ee===!0&&ft.beginShadows();const W=d.state.shadowsArray;Tt.render(W,C,O),ee===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(d.setupLights(),O.isArrayCamera){const ot=O.cameras;if(z.length>0)for(let xt=0,Et=ot.length;xt<Et;xt++){const bt=ot[xt];Qc(X,z,C,bt)}Kt&&At.render(C);for(let xt=0,Et=ot.length;xt<Et;xt++){const bt=ot[xt];Jc(m,C,bt,bt.viewport)}}else z.length>0&&Qc(X,z,C,O),Kt&&At.render(C),Jc(m,C,O);L!==null&&T===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(x,C,O),vt.resetDefaultState(),y=-1,b=null,_.pop(),_.length>0?(d=_[_.length-1],ee===!0&&ft.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function So(C,O,W,X){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||he.intersectsSprite(C)){X&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(it);const xt=k.update(C),Et=C.material;Et.visible&&m.push(C,xt,Et,W,Dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||he.intersectsObject(C))){const xt=k.update(C),Et=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Dt.copy(xt.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(it)),Array.isArray(Et)){const bt=xt.groups;for(let Nt=0,Ot=bt.length;Nt<Ot;Nt++){const It=bt[Nt],Jt=Et[It.materialIndex];Jt&&Jt.visible&&m.push(C,xt,Jt,W,Dt.z,It)}}else Et.visible&&m.push(C,xt,Et,W,Dt.z,null)}}const ot=C.children;for(let xt=0,Et=ot.length;xt<Et;xt++)So(ot[xt],O,W,X)}function Jc(C,O,W,X){const z=C.opaque,ot=C.transmissive,xt=C.transparent;d.setupLightsView(W),ee===!0&&ft.setGlobalState(x.clippingPlanes,W),X&&j.viewport(R.copy(X)),z.length>0&&ua(z,O,W),ot.length>0&&ua(ot,O,W),xt.length>0&&ua(xt,O,W),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Qc(C,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new Oi(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?is:gi,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ot=d.state.transmissionRenderTarget[X.id],xt=X.viewport||R;ot.setSize(xt.z*x.transmissionResolutionScale,xt.w*x.transmissionResolutionScale);const Et=x.getRenderTarget(),bt=x.getActiveCubeFace(),Nt=x.getActiveMipmapLevel();x.setRenderTarget(ot),x.getClearColor(H),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&At.render(W);const Ot=x.toneMapping;x.toneMapping=es;const It=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),ee===!0&&ft.setGlobalState(x.clippingPlanes,X),ua(C,W,X),dt.updateMultisampleRenderTarget(ot),dt.updateRenderTargetMipmap(ot),J.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let me=0,ze=O.length;me<ze;me++){const Te=O[me],_e=Te.object,Ut=Te.geometry,Pe=Te.material,ne=Te.group;if(Pe.side===vn&&_e.layers.test(X.layers)){const wn=Pe.side;Pe.side=_n,Pe.needsUpdate=!0,th(_e,W,X,Ut,Pe,ne),Pe.side=wn,Pe.needsUpdate=!0,Jt=!0}}Jt===!0&&(dt.updateMultisampleRenderTarget(ot),dt.updateRenderTargetMipmap(ot))}x.setRenderTarget(Et,bt,Nt),x.setClearColor(H,V),It!==void 0&&(X.viewport=It),x.toneMapping=Ot}function ua(C,O,W){const X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,ot=C.length;z<ot;z++){const xt=C[z],Et=xt.object,bt=xt.geometry,Nt=xt.group;let Ot=xt.material;Ot.allowOverride===!0&&X!==null&&(Ot=X),Et.layers.test(W.layers)&&th(Et,O,W,bt,Ot,Nt)}}function th(C,O,W,X,z,ot){C.onBeforeRender(x,O,W,X,z,ot),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(x,O,W,X,C,ot),z.transparent===!0&&z.side===vn&&z.forceSinglePass===!1?(z.side=_n,z.needsUpdate=!0,x.renderBufferDirect(W,O,X,z,C,ot),z.side=Fi,z.needsUpdate=!0,x.renderBufferDirect(W,O,X,z,C,ot),z.side=vn):x.renderBufferDirect(W,O,X,z,C,ot),C.onAfterRender(x,O,W,X,z,ot)}function da(C,O,W){O.isScene!==!0&&(O=wt);const X=st.get(C),z=d.state.lights,ot=d.state.shadowsArray,xt=z.state.version,Et=q.getParameters(C,z.state,ot,O,W),bt=q.getProgramCacheKey(Et);let Nt=X.programs;X.environment=C.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(C.isMeshStandardMaterial?Bt:Vt).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Nt===void 0&&(C.addEventListener("dispose",Q),Nt=new Map,X.programs=Nt);let Ot=Nt.get(bt);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===xt)return nh(C,Et),Ot}else Et.uniforms=q.getUniforms(C),C.onBeforeCompile(Et,x),Ot=q.acquireProgram(Et,bt),Nt.set(bt,Ot),X.uniforms=Et.uniforms;const It=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(It.clippingPlanes=ft.uniform),nh(C,Et),X.needsLights=ku(C),X.lightsStateVersion=xt,X.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function eh(C){if(C.uniformsList===null){const O=C.currentProgram.getUniforms();C.uniformsList=Ja.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function nh(C,O){const W=st.get(C);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Ou(C,O,W,X,z){O.isScene!==!0&&(O=wt),dt.resetTextureUnits();const ot=O.fog,xt=X.isMeshStandardMaterial?O.environment:null,Et=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ur,bt=(X.isMeshStandardMaterial?Bt:Vt).get(X.envMap||xt),Nt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,me=!!W.morphAttributes.color;let ze=es;X.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ze=x.toneMapping);const Te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=Te!==void 0?Te.length:0,Ut=st.get(X),Pe=d.state.lights;if(ee===!0&&(Z===!0||C!==b)){const un=C===b&&X.id===y;ft.setState(X,C,un)}let ne=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Pe.state.version||Ut.outputColorSpace!==Et||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==bt||X.fog===!0&&Ut.fog!==ot||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ft.numPlanes||Ut.numIntersection!==ft.numIntersection)||Ut.vertexAlphas!==Nt||Ut.vertexTangents!==Ot||Ut.morphTargets!==It||Ut.morphNormals!==Jt||Ut.morphColors!==me||Ut.toneMapping!==ze||Ut.morphTargetsCount!==_e)&&(ne=!0):(ne=!0,Ut.__version=X.version);let wn=Ut.currentProgram;ne===!0&&(wn=da(X,O,z));let Fs=!1,Tn=!1,Er=!1;const Le=wn.getUniforms(),Nn=Ut.uniforms;if(j.useProgram(wn.program)&&(Fs=!0,Tn=!0,Er=!0),X.id!==y&&(y=X.id,Tn=!0),Fs||b!==C){j.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Le.setValue(D,"projectionMatrix",C.projectionMatrix),Le.setValue(D,"viewMatrix",C.matrixWorldInverse);const bn=Le.map.cameraPosition;bn!==void 0&&bn.setValue(D,yt.setFromMatrixPosition(C.matrixWorld)),K.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Le.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Tn=!0,Er=!0)}if(z.isSkinnedMesh){Le.setOptional(D,z,"bindMatrix"),Le.setOptional(D,z,"bindMatrixInverse");const un=z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Le.setValue(D,"boneTexture",un.boneTexture,dt))}z.isBatchedMesh&&(Le.setOptional(D,z,"batchingTexture"),Le.setValue(D,"batchingTexture",z._matricesTexture,dt),Le.setOptional(D,z,"batchingIdTexture"),Le.setValue(D,"batchingIdTexture",z._indirectTexture,dt),Le.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Le.setValue(D,"batchingColorTexture",z._colorsTexture,dt));const Fn=W.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&rt.update(z,W,wn),(Tn||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,Le.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Nn.envMap.value=bt,Nn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Nn.envMapIntensity.value=O.environmentIntensity),Tn&&(Le.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ut.needsLights&&zu(Nn,Er),ot&&X.fog===!0&&et.refreshFogUniforms(Nn,ot),et.refreshMaterialUniforms(Nn,X,$,tt,d.state.transmissionRenderTarget[C.id]),Ja.upload(D,eh(Ut),Nn,dt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ja.upload(D,eh(Ut),Nn,dt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Le.setValue(D,"center",z.center),Le.setValue(D,"modelViewMatrix",z.modelViewMatrix),Le.setValue(D,"normalMatrix",z.normalMatrix),Le.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const un=X.uniformsGroups;for(let bn=0,Eo=un.length;bn<Eo;bn++){const hs=un[bn];Xt.update(hs,wn),Xt.bind(hs,wn)}}return wn}function zu(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function ku(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,O,W){const X=st.get(C);X.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),st.get(C.texture).__webglTexture=O,st.get(C.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){const W=st.get(C);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const Bu=D.createFramebuffer();this.setRenderTarget=function(C,O=0,W=0){L=C,E=O,T=W;let X=!0,z=null,ot=!1,xt=!1;if(C){const bt=st.get(C);if(bt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)dt.setupRenderTarget(C);else if(bt.__hasExternalTextures)dt.rebindTextures(C,st.get(C.texture).__webglTexture,st.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const It=C.depthTexture;if(bt.__boundDepthTexture!==It){if(It!==null&&st.has(It)&&(C.width!==It.image.width||C.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(C)}}const Nt=C.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(xt=!0);const Ot=st.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?z=Ot[O][W]:z=Ot[O],ot=!0):C.samples>0&&dt.useMultisampledRTT(C)===!1?z=st.get(C).__webglMultisampledFramebuffer:Array.isArray(Ot)?z=Ot[W]:z=Ot,R.copy(C.viewport),N.copy(C.scissor),F=C.scissorTest}else R.copy(Mt).multiplyScalar($).floor(),N.copy(Ht).multiplyScalar($).floor(),F=Zt;if(W!==0&&(z=Bu),j.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&j.drawBuffers(C,z),j.viewport(R),j.scissor(N),j.setScissorTest(F),ot){const bt=st.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,W)}else if(xt){const bt=O;for(let Nt=0;Nt<C.textures.length;Nt++){const Ot=st.get(C.textures[Nt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Nt,Ot.__webglTexture,W,bt)}}else if(C!==null&&W!==0){const bt=st.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(C,O,W,X,z,ot,xt,Et=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=st.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt){j.bindFramebuffer(D.FRAMEBUFFER,bt);try{const Nt=C.textures[Et],Ot=Nt.format,It=Nt.type;if(!K.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-X&&W>=0&&W<=C.height-z&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(O,W,X,z,Lt.convert(Ot),Lt.convert(It),ot))}finally{const Nt=L!==null?st.get(L).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(C,O,W,X,z,ot,xt,Et=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=st.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt)if(O>=0&&O<=C.width-X&&W>=0&&W<=C.height-z){j.bindFramebuffer(D.FRAMEBUFFER,bt);const Nt=C.textures[Et],Ot=Nt.format,It=Nt.type;if(!K.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.bufferData(D.PIXEL_PACK_BUFFER,ot.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(O,W,X,z,Lt.convert(Ot),Lt.convert(It),0);const me=L!==null?st.get(L).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,me);const ze=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dd(D,ze,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ot),D.deleteBuffer(Jt),D.deleteSync(ze),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,W=0){const X=Math.pow(2,-W),z=Math.floor(C.image.width*X),ot=Math.floor(C.image.height*X),xt=O!==null?O.x:0,Et=O!==null?O.y:0;dt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,xt,Et,z,ot),j.unbindTexture()};const Hu=D.createFramebuffer(),Vu=D.createFramebuffer();this.copyTextureToTexture=function(C,O,W=null,X=null,z=0,ot=null){ot===null&&(z!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=z,z=0):ot=0);let xt,Et,bt,Nt,Ot,It,Jt,me,ze;const Te=C.isCompressedTexture?C.mipmaps[ot]:C.image;if(W!==null)xt=W.max.x-W.min.x,Et=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Ot=W.min.y,It=W.isBox3?W.min.z:0;else{const Fn=Math.pow(2,-z);xt=Math.floor(Te.width*Fn),Et=Math.floor(Te.height*Fn),C.isDataArrayTexture?bt=Te.depth:C.isData3DTexture?bt=Math.floor(Te.depth*Fn):bt=1,Nt=0,Ot=0,It=0}X!==null?(Jt=X.x,me=X.y,ze=X.z):(Jt=0,me=0,ze=0);const _e=Lt.convert(O.format),Ut=Lt.convert(O.type);let Pe;O.isData3DTexture?(dt.setTexture3D(O,0),Pe=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(dt.setTexture2DArray(O,0),Pe=D.TEXTURE_2D_ARRAY):(dt.setTexture2D(O,0),Pe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const ne=D.getParameter(D.UNPACK_ROW_LENGTH),wn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Fs=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),Er=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Te.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Nt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,It);const Le=C.isDataArrayTexture||C.isData3DTexture,Nn=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){const Fn=st.get(C),un=st.get(O),bn=st.get(Fn.__renderTarget),Eo=st.get(un.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,Eo.__webglFramebuffer);for(let hs=0;hs<bt;hs++)Le&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(C).__webglTexture,z,It+hs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.get(O).__webglTexture,ot,ze+hs)),D.blitFramebuffer(Nt,Ot,xt,Et,Jt,me,xt,Et,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||C.isRenderTargetTexture||st.has(C)){const Fn=st.get(C),un=st.get(O);j.bindFramebuffer(D.READ_FRAMEBUFFER,Hu),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vu);for(let bn=0;bn<bt;bn++)Le?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fn.__webglTexture,z,It+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fn.__webglTexture,z),Nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,un.__webglTexture,ot,ze+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,un.__webglTexture,ot),z!==0?D.blitFramebuffer(Nt,Ot,xt,Et,Jt,me,xt,Et,D.COLOR_BUFFER_BIT,D.NEAREST):Nn?D.copyTexSubImage3D(Pe,ot,Jt,me,ze+bn,Nt,Ot,xt,Et):D.copyTexSubImage2D(Pe,ot,Jt,me,Nt,Ot,xt,Et);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Nn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Pe,ot,Jt,me,ze,xt,Et,bt,_e,Ut,Te.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Pe,ot,Jt,me,ze,xt,Et,bt,_e,Te.data):D.texSubImage3D(Pe,ot,Jt,me,ze,xt,Et,bt,_e,Ut,Te):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,Jt,me,xt,Et,_e,Ut,Te.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,Jt,me,Te.width,Te.height,_e,Te.data):D.texSubImage2D(D.TEXTURE_2D,ot,Jt,me,xt,Et,_e,Ut,Te);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fs),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Er),ot===0&&O.generateMipmaps&&D.generateMipmap(Pe),j.unbindTexture()},this.initRenderTarget=function(C){st.get(C).__webglFramebuffer===void 0&&dt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?dt.setTextureCube(C,0):C.isData3DTexture?dt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?dt.setTexture2DArray(C,0):dt.setTexture2D(C,0),j.unbindTexture()},this.resetState=function(){E=0,T=0,L=null,j.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const de={uSun:{value:new I(.5,.6,.3)},uLit:{value:new kt("#fff1d6")},uShade:{value:new kt("#5a6fa8")},uHaze:{value:new kt("#f7cfa6")},uHazeD:{value:.0042},uNight:{value:0},uTime:{value:0},uW:{value:[new xe(0,0,-1,0),new xe(0,0,-1,0),new xe(0,0,-1,0)]},uDark:{value:new xe(0,0,-1,0)},uDot:{value:1}},Ov=`uniform vec3 uSun,uLit,uShade,uHaze;uniform float uHazeD,uNight,uTime,uDot;uniform vec4 uW[3];uniform vec4 uDark;varying vec3 vW;
vec3 poster(vec3 alb,vec3 light,float glow){float sunL=max(max(light.r,light.g),light.b);
 float b=smoothstep(.10,.16,sunL)*.62+smoothstep(.46,.54,sunL)*.38;
 float dt=length(fract(gl_FragCoord.xy*mat2(.707,.707,-.707,.707)/4.6)-.5);
 float mid=smoothstep(.02,.12,sunL)*(1.-smoothstep(.40,.62,sunL));b=mix(b,step(dt,.42),mid*.09*uDot);
 vec3 c=alb*mix(uShade,uLit,b);
 float up=clamp(vW.y*.05,0.,1.);
 for(int i=0;i<3;i++){if(uW[i].z<0.)continue;float d=length(vW.xz-uW[i].xy)-uW[i].z;float r=exp(-d*d*.35)+.45*exp(-pow(d+4.5,2.)*.5)+.22*exp(-pow(d+9.,2.)*.4);float tr=smoothstep(-26.,0.,d)*step(d,0.)*.16;c=mix(c,vec3(0.,.70,.98),clamp((r*.95+tr)*uW[i].w,0.,.92));c+=vec3(0.,.35,.55)*r*uW[i].w;}
 if(uDark.z>0.){float d=length(vW.xz-uDark.xy)-uDark.z;float ins=1.-smoothstep(-1.,1.,d);c*=mix(1.,.34,ins);c+=vec3(1.,.22,.12)*(exp(-d*d*.22)*1.4+.4*exp(-pow(d+6.,2.)*.3))*uDark.w;glow*=1.-ins;}
 return c+alb*glow;}
vec3 haze(vec3 c,float dist){float h=1.-exp(-max(0.,dist-22.)*uHazeD*mix(1.15,.55,clamp(vW.y/60.,0.,1.)));h=floor(h*14.+.5*fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5))/14.;return mix(c,uHaze,clamp(h,0.,.93));}
`;function Wn(n={}){const t=new Xp({color:16777215,vertexColors:n.vc!==!1,map:n.map||null,side:n.side||Fi,transparent:!!n.transparent,alphaTest:n.alphaTest||0});return t.defines={...n.sway?{SWAY:1}:{},...n.limbs?{LIMBS:1}:{},...n.win?{WIN:1}:{},...n.ground?{GROUND:1}:{},...n.flag?{FLAG:1}:{}},t.userData.u=n.u||{},t.onBeforeCompile=e=>{Object.assign(e.uniforms,de,t.userData.u),e.vertexShader=`varying vec3 vW;uniform float uTime;
#ifdef WIN
attribute float lit;varying float vLit;
#endif
#ifdef LIMBS
attribute vec4 lb;varying float vTag;
#ifdef USE_INSTANCING
attribute vec4 anim;
#else
uniform vec4 anim;uniform vec4 pose;
#endif
vec3 rx(vec3 p,float py,float pz,float a){p.y-=py;p.z-=pz;float c=cos(a),s=sin(a);p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);p.y+=py;p.z+=pz;return p;}
#endif
`+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
#ifdef LIMBS
 float aS=0.,aE=0.;
 #ifdef USE_INSTANCING
  vec4 PZ=vec4(anim.w,0.,0.,0.);
 #else
  vec4 PZ=pose;
 #endif
 float ph=anim.x,am=anim.y;
 if(lb.x>.5&&lb.x<1.5)aS=sin(ph)*am;if(lb.x>1.5&&lb.x<2.5)aS=-sin(ph)*am;
 if(lb.x>2.5&&lb.x<3.5){aS=-sin(ph)*am*.8-PZ.y;aE=-.25*am-PZ.z;}
 if(lb.x>3.5&&lb.x<4.5){aS=sin(ph)*am*.8-PZ.x*.75;aE=-.25*am-PZ.x*1.55;}
 if(lb.x<2.5&&lb.x>.5){aE=max(0.,-cos(ph+(lb.x<1.5?0.:3.1416)))*am*1.1;}
 float aT=aS+(lb.w>.5?aE:0.);objectNormal=rx(objectNormal,0.,0.,aT);
#endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef LIMBS
 if(lb.x>.5){if(lb.w>.5)transformed=rx(transformed,lb.z,0.,aE);transformed=rx(transformed,lb.y,0.,aS);}
 transformed.y+=abs(cos(ph))*am*.055+(lb.x<.5||lb.x>2.5?sin(uTime*1.9+anim.z)*.008*step(1.,transformed.y):0.);
#endif
#ifdef SWAY
 {float w=smoothstep(.8,6.,position.y);vec3 o=vec3(0.);
 #ifdef USE_INSTANCING
 o=instanceMatrix[3].xyz;
 #endif
 transformed.x+=sin(uTime*1.3+o.x*.3+position.y*.4)*.09*w;transformed.z+=cos(uTime*1.1+o.z*.3)*.06*w;}
#endif
#ifdef FLAG
 transformed.z+=sin(position.x*3.2-uTime*5.)*.13*position.x*.6;transformed.y+=sin(position.x*2.1-uTime*4.)*.05*position.x;
#endif
#ifdef WIN
 vLit=lit;
#endif`).replace("#include <project_vertex>",`#include <project_vertex>
 vec4 wq=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
 #endif
 vW=(modelMatrix*wq).xyz;`),e.fragmentShader=Ov+(n.head||"")+`
#ifdef WIN
varying float vLit;
#endif
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(n.albedo||"")).replace("#include <opaque_fragment>",`
 vec3 alb=diffuseColor.rgb;vec3 li=reflectedLight.directDiffuse/max(alb*.31831*3.1416,vec3(.02));float gl=${n.glow||"0."};
 #ifdef WIN
 {float on=step(1.-uNight*.8,vLit);float shine=pow(max(0.,dot(normalize(reflect(-normalize(cameraPosition-vW),normalize(vec3(vW.x*.0+.3,.1,.9)))),normalize(uSun))),2.);alb=mix(alb,alb*1.25,shine*.4);float al=(abs(normalize(cross(dFdx(vW),dFdy(vW))).x)>.7?vW.z:vW.x);float gb=fract((al+vW.y*.75)*.42+vLit*5.);float gs=smoothstep(.10,.13,gb)*(1.-smoothstep(.34,.37,gb))+.7*smoothstep(.43,.45,gb)*(1.-smoothstep(.50,.52,gb));alb=mix(alb,mix(uHaze,vec3(.62,.80,.93),.62),(.10+.34*gs)*(1.-uNight*.8));alb=mix(alb,vec3(1.,.74,.36),on);gl=on*1.15;}
 #endif
 outgoingLight=poster(alb,li,gl);${n.after||""}
 outgoingLight=haze(outgoingLight,length(cameraPosition-vW));
 #include <opaque_fragment>`)},t.customProgramCacheKey=()=>JSON.stringify(t.defines)+(n.albedo||"")+(n.after||"")+(n.glow||""),t}const ka=new kt,Rn=new I,Ba=new I,Sr=n=>{let t=n>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},rs={q:1},Ha=(n,t)=>rs.q===1?n:Math.max(t,Math.round(n*rs.q));class Ye{constructor(){this.p=[],this.n=[],this.c=[],this.l=[],this.b=[],this.i=[],this.M=new le,this.st=[],this.limb=[0,0,0,0],this.grad=.1}at(t,e,i,s=0,r=1,a=0,o=0){return this.M=new le().compose(new I(t,e,i),new pi().setFromEuler(new qn(a,s,o,"YXZ")),typeof r=="number"?new I(r,r,r):new I(...r)),this}push(){return this.st.push(this.M.clone()),this}pop(){return this.M=this.st.pop(),this}sub(t,e,i,s=0,r=1,a=0,o=0,c){const l=this.M.clone(),h=new le().compose(new I(t,e,i),new pi().setFromEuler(new qn(a,s,o,"YXZ")),typeof r=="number"?new I(r,r,r):new I(...r));return this.M.multiply(h),c(this),this.M=l,this}add(t,e,i=0,s){if(this.det&&this.d){const g=this.d;return g.M.copy(this.M),g.grad=this.grad,g.add(t,e,i,s),this}const r=t.attributes.position,a=t.attributes.normal,o=t.index,c=this.p.length/3;ka.set(e);const l=new Wt().getNormalMatrix(this.M);t.computeBoundingBox();const h=t.boundingBox.min.y,f=Math.max(.001,t.boundingBox.max.y-h),u=s??this.grad;for(let g=0;g<r.count;g++){Rn.fromBufferAttribute(r,g);const v=(Rn.y-h)/f,m=1-u+u*2*v*.8;Rn.applyMatrix4(this.M),Ba.fromBufferAttribute(a,g).applyMatrix3(l).normalize(),this.p.push(Rn.x,Rn.y,Rn.z),this.n.push(Ba.x,Ba.y,Ba.z),this.c.push(ka.r*m,ka.g*m,ka.b*m),this.l.push(i),this.b.push(...this.limb)}const p=this.M.determinant()<0;if(o)for(let g=0;g<o.count;g+=3){const v=o.getX(g)+c,m=o.getX(g+1)+c,d=o.getX(g+2)+c;p?this.i.push(v,d,m):this.i.push(v,m,d)}else for(let g=0;g<r.count;g+=3)p?this.i.push(c+g,c+g+2,c+g+1):this.i.push(c+g,c+g+1,c+g+2);return this}box(t,e,i,s,r=0,a=0,o=0,c=.06,l=0){const h=Math.min(c,t*.3,i*.3,e*.45),f=t/2,u=i/2,p=[[-f+h,-u],[f-h,-u],[f,-u+h],[f,u-h],[f-h,u],[-f+h,u],[-f,u-h],[-f,-u+h]],g=[],v=[],m=[],d=(w,E)=>p.map(T=>[T[0]*(1-E/f*0)-Math.sign(T[0])*E,w,T[1]-Math.sign(T[1])*E]),M=[d(0,0),d(e-h,0),d(e,h)],_=(w,E,T,L)=>{const y=new I(...E).sub(Rn.set(...w)),b=new I(...L).sub(Rn.set(...w));y.cross(b).normalize();const R=g.length/3;for(const N of[w,E,T,L])g.push(...N),v.push(y.x,y.y,y.z);m.push(R,R+1,R+2,R,R+2,R+3)};for(let w=0;w<2;w++)for(let E=0;E<8;E++){const T=(E+1)%8;_(M[w][T],M[w][E],M[w+1][E],M[w+1][T])}const x=g.length/3;for(const w of M[2])g.push(...w),v.push(0,1,0);for(let w=1;w<7;w++)m.push(x,x+w+1,x+w);return this.geo(g,v,m,s,r,a,o,l)}geo(t,e,i,s,r=0,a=0,o=0,c=0){const l=new Ze;return l.setAttribute("position",new te(t,3)),l.setAttribute("normal",new te(e,3)),l.setIndex(i),(r||a||o)&&l.translate(r,a,o),this.add(l,s,c)}lathe(t,e,i=0,s=0,r=0,a=14,o=1,c=1,l=0,h){const f=new Uc(t.map(u=>new ht(u[0],u[1])),Ha(a,5));return f.scale(o,1,c),f.computeVertexNormals(),f.translate(i,s,r),this.add(f,e,l,h)}tube(t,e,i,s,r,a=8){const o=new I(...t),c=new I(...e),l=o.distanceTo(c),h=new po(s,i,l,Ha(a,4),1);return h.translate(0,l/2,0),h.applyQuaternion(new pi().setFromUnitVectors(new I(0,1,0),c.clone().sub(o).normalize())),h.translate(...t),this.add(h,r,0,.04)}ball(t,e,i,s,r,a=1,o=1,c=1,l=12,h){const f=new zi(t,Ha(l,5),Math.max(rs.q===1?6:4,Ha(l,5)*.7|0));if(h){const u=f.attributes.position;for(let p=0;p<u.count;p++)Rn.fromBufferAttribute(u,p),h(Rn),u.setXYZ(p,Rn.x,Rn.y,Rn.z);f.computeVertexNormals()}return f.scale(a,o,c),f.translate(i,s,r),this.add(f,e)}shape(t,e,i,s=0,r=0,a=0,o=.03){const c=new mo(t,{depth:e,bevelEnabled:o>0,bevelSize:o,bevelThickness:o,bevelSegments:1,curveSegments:8});return c.translate(s,r,a),this.add(c,i)}gable(t,e,i,s,r=0,a=0,o=0,c=.45){const l=new $n;return l.moveTo(-t/2-c,0),l.lineTo(t/2+c,0),l.lineTo(t/2+c,.16),l.lineTo(0,e+.16),l.lineTo(-t/2-c,.16),l.closePath(),this.shape(l,i+c*2,s,r,a,o-i/2-c,.04)}hip(t,e,i,s,r=0,a=0,o=0,c=.45){const l=t/2+c,h=i/2+c,f=Math.max(0,(t>i?l-h:0)*.8),u=Math.max(0,(i>t?h-l:0)*.8),p=[[-l,0,-h],[l,0,-h],[l,0,h],[-l,0,h],[-f,e,-u],[f,e,-u],[f,e,u],[-f,e,u]],g=[[1,0,4,5],[2,1,5,6],[3,2,6,7],[0,3,7,4]],v=[],m=[],d=[];for(const M of g){const[_,x,w,E]=M.map(y=>new I(...p[y])),T=x.clone().sub(_).cross(E.clone().sub(_)).normalize(),L=v.length/3;for(const y of[_,x,w,E])v.push(y.x,y.y,y.z),m.push(T.x,T.y,T.z);d.push(L,L+1,L+2,L,L+2,L+3)}return this.box(t+c*2+.1,.18,i+c*2+.1,"#b9502f",r,a-.14,o,.05),this.geo(v,m,d,s,r,a,o)}mesh(t,e=!0){const i=new Ze;i.setAttribute("position",new te(this.p,3)),i.setAttribute("normal",new te(this.n,3)),i.setAttribute("color",new te(this.c,3)),t.defines&&t.defines.WIN&&i.setAttribute("lit",new te(this.l,1)),t.defines&&t.defines.LIMBS&&i.setAttribute("lb",new te(this.b,4)),i.setIndex(this.i);const s=new Oe(i,t);return s.castShadow=e,s.receiveShadow=!0,s}}const be={wall:null,win:null,tree:null,crowd:null};function zv(){return be.wall=Wn(),be.win=Wn({win:1}),be.tree=Wn({sway:1}),be.crowd=Wn({limbs:1}),be}function kn(n,{bg:t="#17365e",fg:e="#fff6e4",w:i=512,h:s=128,font:r=76,sub:a}={}){const o=document.createElement("canvas");o.width=i,o.height=s;const c=o.getContext("2d");c.fillStyle=t,c.fillRect(0,0,i,s),c.fillStyle=e,c.textAlign="center",c.textBaseline="middle",c.direction="rtl";let l=r;do c.font=`${l}px Secular, sans-serif`,l-=3;while(c.measureText(n).width>i*.9&&l>18);c.fillText(n,i/2,a?s*.4:s*.54),a&&(c.font=`${l*.5|0}px Heebo, sans-serif`,c.fillText(a,i/2,s*.78));const h=new Pc(o);return h.colorSpace=mn,h.anisotropy=4,h}const Qe={home:{n:"בית ראש הממשלה",x:22,z:92,r:0,sub:"הקפה כאן חזק. גם הלחץ."},office:{n:"משרד ראש הממשלה",x:-8,z:6,r:0,sub:"כאן מחליטים. בחוץ מגלים מה יצא מזה."},bank:{n:"האוצר ובנק ישראל",x:-62,z:20,r:0,sub:"שני בניינים, שתי סמכויות, מעלית אחת מקולקלת."},knesset:{n:"הכנסת",x:62,z:-34,r:0,sub:"120 חברי כנסת. 61 מהם הם רוב."},court:{n:"משרד המשפטים ובית המשפט",x:118,z:14,r:0,sub:"שקט. חוץ מהדפים."},square:{n:"כיכר העיר",x:30,z:34,r:0,sub:"מקום להפגין, לשבת, ולהאכיל יונים בניגוד לשלט."},market:{n:"השוק",x:-30,z:74,r:0,sub:"סקר דעת הקהל הכי מהיר במדינה."},tv:{n:"אולפן 'חדשות הבירה'",x:-74,z:-44,r:0,sub:"הכול בשידור חי. גם מה שלא התכוונתם לומר."},hospital:{n:"בית החולים",x:86,z:76,r:0,sub:"פה לא שואלים למי הצבעת."},water:{n:"מתקן ההתפלה",x:-132,z:64,r:0,sub:"הים נכנס מלוח ויוצא מהברז."},north:{n:"קריית הגליל",x:-14,z:-166,r:0,sub:"עיר בצפון (בדיונית). התושבים חזרו. בתי הספר עוד לא."},kafr:{n:"כפר א-זיתון",x:152,z:-104,r:0,sub:"יישוב ערבי (בדיוני). זיתים, רמזור אחד, והרבה שאלות."}},Se={home:[22,81.5],office:[-8,18.5],bank:[-62,33],knesset:[62,-14.5],court:[118,28],square:[30,34],market:[-30,64],tv:[-74,-31],hospital:[86,60],water:[-117,64],north:[-14,-148],kafr:[152,-88]},au=[[[22,72],[2,58],[-30,56],[-62,46],[-92,52],[-112,58]],[[22,72],[52,62],[86,52],[112,44],[118,34]],[[22,72],[30,50]],[[30,20],[34,2],[62,-6]],[[2,58],[-8,40],[-8,26]],[[-8,26],[12,22],[30,20]],[[-8,26],[-34,30],[-62,38],[-62,46]],[[62,-6],[92,4],[118,34]],[[62,-6],[74,-18],[104,-48],[132,-70],[152,-80]],[[34,2],[8,-22],[-34,-26],[-74,-24]],[[-74,-24],[-90,0],[-90,30],[-92,52]],[[8,-22],[6,-60],[-22,-92],[-6,-122],[-14,-140]],[[104,-48],[70,-84],[30,-104],[-6,-122]],[[-14,-140],[14,-150],[34,-168]],[[-14,-140],[-42,-150],[-52,-172]],[[152,-80],[176,-92],[184,-116]],[[152,-80],[128,-96],[124,-120]],[[-112,58],[-118,30],[-90,0]]],Ps=[[30,35,15.5],[-8,17,11],[62,-13,15],[118,28,9.5],[-62,31,11],[-74,-30,11],[86,57,11],[-117,62,10],[-14,-147,11],[152,-87,11],[22,78,9],[-30,62,11]],vs=(n,t,e,i,s,r)=>{const a=((n-e)**2+(t-i)**2)/(s*s);return r*Math.exp(-a)};function ye(n,t){let e=vs(n,t,30,-20,95,9)+vs(n,t,-14,-168,62,17)+vs(n,t,158,-104,58,14)+vs(n,t,118,20,50,3)+vs(n,t,-80,-120,55,9)+vs(n,t,70,-150,42,10)+vs(n,t,30,150,50,4);e+=Math.sin(n*.035+1)*Math.cos(t*.03)*.9;const i=Math.max(Math.abs(n-20)-205,Math.abs(t+30)-190,0);e+=n>-150?i*.16+Math.max(0,Math.sin(n*.02)*Math.cos(t*.023))*i*.16:0;const s=Math.min(1,Math.max(0,(-n-138)/26));return e*(1-s*s*(3-2*s))-s*s*4.2+1.2}function kv(n,t,e,i){const s=i[0]-e[0],r=i[1]-e[1],a=Math.max(0,Math.min(1,((n-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return Math.hypot(n-e[0]-s*a,t-e[1]-r*a)}const si=au.map(n=>{const t=[];for(let e=0;e<n.length-1;e++){const i=n[e-1]||n[e],s=n[e],r=n[e+1],a=n[e+2]||r,o=Math.ceil(Math.hypot(r[0]-s[0],r[1]-s[1])/5);for(let c=0;c<o;c++){const l=c/o,h=f=>.5*(2*s[f]+(r[f]-i[f])*l+(2*i[f]-5*s[f]+4*r[f]-a[f])*l*l+(3*s[f]-i[f]-3*r[f]+a[f])*l*l*l);t.push([h(0),h(1)])}}return t.push(n.at(-1)),t});function Ni(n,t){let e=99;for(const i of si)for(let s=0;s<i.length-1;s++){if(Math.abs(i[s][0]-n)>40||Math.abs(i[s][1]-t)>40)continue;const r=kv(n,t,i[s],i[s+1]);r<e&&(e=r)}return e}function Hr(n,t){let e=99;for(const i of Ps)e=Math.min(e,Math.hypot(n-i[0],t-i[1])-i[2]);return e}const cf=n=>n[0].toFixed(1)+","+n[1].toFixed(1),Qi=new Map,zc=(n,t)=>{const e=cf(n),i=cf(t);if(e===i)return;for(const r of[[e,n],[i,t]])Qi.has(r[0])||Qi.set(r[0],{p:r[1],e:[]});const s=Math.hypot(n[0]-t[0],n[1]-t[1]);Qi.get(e).e.push([i,s]),Qi.get(i).e.push([e,s])};for(const n of si)for(let t=0;t<n.length-1;t++)zc(n[t],n[t+1]);for(const n of au)for(const t of n)for(const e of si)for(const i of e){const s=Math.hypot(i[0]-t[0],i[1]-t[1]);s>0&&s<3&&zc(t,i)}for(const n of[...Qi.values()].map(t=>t.p))for(const t of Ps)Math.hypot(n[0]-t[0],n[1]-t[1])<t[2]+4&&zc(n,[t[0],t[1]]);function ca(n,t,e,i){let s,r,a=1e9,o=1e9;for(const[p,g]of Qi){const v=Math.hypot(g.p[0]-n,g.p[1]-t),m=Math.hypot(g.p[0]-e,g.p[1]-i);v<a&&(a=v,s=p),m<o&&(o=m,r=p)}if(Math.hypot(n-e,t-i)<26)return[[n,t],[e,i]];const c=new Map([[s,0]]),l=new Map,h=new Set([s]);for(;h.size;){let p,g=1e9;for(const v of h)c.get(v)<g&&(g=c.get(v),p=v);if(h.delete(p),p===r)break;for(const[v,m]of Qi.get(p).e)g+m<(c.get(v)??1e9)&&(c.set(v,g+m),l.set(v,p),h.add(v))}const f=[];for(let p=r;p;p=l.get(p))f.unshift(Qi.get(p).p);const u=(p,g,v,m)=>{const d=m[0]-v[0],M=m[1]-v[1],_=Math.max(0,Math.min(1,((p-v[0])*d+(g-v[1])*M)/(d*d+M*M||1)));return[v[0]+d*_,v[1]+M*_,_]};if(f.length>1){const p=u(n,t,f[0],f[1]);p[2]>=1?f.shift():p[2]>0&&(f[0]=[p[0],p[1]])}if(f.length>1){const p=f.length,g=u(e,i,f[p-1],f[p-2]);g[2]>=1?f.pop():g[2]>0&&(f[p-1]=[g[0],g[1]])}return f.length>1&&Math.hypot(f[0][0]-n,f[0][1]-t)<2&&f.shift(),f.unshift([n,t]),f.push([e,i]),f}const ou=n=>n.reduce((t,e,i)=>i?t+Math.hypot(e[0]-n[i-1][0],e[1]-n[i-1][1]):0,0),Bv=["#ecd6ae","#e6cba0","#f1dfbd","#dfc193","#ead2b4"],hf=["#d9603f","#cc5236","#e07650"],Hv=["#2f6f8f","#3f7d6b","#8c4a3a","#506a96","#7a8c3c"],kc=[],Qa=new Map;function Ve(n,t,e,i,s=0){const r={x:n,z:t,hx:e,hz:i,c:Math.cos(s),s:Math.sin(s),R:Math.hypot(e,i)};kc.push(r);for(let a=Math.floor((n-r.R-2)/12);a<=Math.floor((n+r.R+2)/12);a++)for(let o=Math.floor((t-r.R-2)/12);o<=Math.floor((t+r.R+2)/12);o++){const c=a+","+o;Qa.has(c)?Qa.get(c).push(r):Qa.set(c,[r])}}function lc(n,t){let e=!1;for(const s of Qa.get(Math.floor(n.x/12)+","+Math.floor(n.z/12))||[]){const r=n.x-s.x,a=n.z-s.z,o=r*s.c-a*s.s,c=r*s.s+a*s.c,l=Math.max(-s.hx,Math.min(s.hx,o)),h=Math.max(-s.hz,Math.min(s.hz,c));let f=o-l,u=c-h,p=Math.hypot(f,u);if(p>=t)continue;if(e=!0,p<1e-4){const m=s.hx-Math.abs(o),d=s.hz-Math.abs(c);if(m<d){f=Math.sign(o)||1,u=0,p=1;var i=m+t}else{f=0,u=Math.sign(c)||1,p=1;var i=d+t}}else var i=t-p;const g=f/p*i,v=u/p*i;n.x+=g*s.c+v*s.s,n.z+=-g*s.s+v*s.c}return e}const Vr=(n,t,e)=>!kc.some(i=>Math.hypot(i.x-n,i.z-t)<i.R*.86+e);function to(n,t,e,i,s,r,a,o){const c=t()*.98+.01;n.sub(e,i,s,0,1,0,0,l=>{if(l.box(r+.26,.13,.26,o.trim,0,-.14,.06,.03),o.arch){const h=new $n;h.moveTo(-r/2,0),h.lineTo(r/2,0),h.lineTo(r/2,a-r/2),h.absarc(0,a-r/2,r/2,0,Math.PI),h.lineTo(-r/2,0);const f=new $n,u=r/2+.13;f.moveTo(-u,0),f.lineTo(u,0),f.lineTo(u,a-r/2),f.absarc(0,a-r/2,u,0,Math.PI),f.lineTo(-u,0),l.shape(f,.05,o.trim,0,0,0,0);const p=new mo(h,{depth:.02,bevelEnabled:!1,curveSegments:7});p.translate(0,0,.07),l.w.M.copy(l.M),l.w.add(p,"#2b4a6e",c,.2),l.det=!0,l.box(.055,a-.02,.05,o.trim,0,0,.085,.01),l.box(r,.055,.05,o.trim,0,a-r/2-.03,.085,.01),l.det=!1}else l.box(r+.2,a+.14,.1,o.trim,0,-.04,0,.02),l.w.M.copy(l.M),l.w.box(r,a,.04,"#2b4a6e",0,.02,.06,.01,c),l.box(.05,a,.05,o.trim,0,.02,.08,.01);l.det=!0;{const h=c*37%1;if(h<.42){const f=["#f3dfba","#e8b48a","#a9c3c9"][h*7|0],u=a-(o.arch?r/2+.03:.04);for(const p of[-1,1])l.box(r*(.2+h*.2),u,.02,f,p*(r/2-r*(.1+h*.1)-.02),.03,.092,.006)}else h<.58&&l.box(r-.06,a*.34,.02,"#f3dfba",0,a-(o.arch?r/2+.03:.04)-a*.34,.092,.006)}if(o.shut&&t()<.75){const h=r*.52;for(const f of[-1,1])l.sub(f*(r/2+h/2+.06),0,.07,f*-.16,1,0,0,u=>{u.box(h,a-(o.arch?.2:0),.07,o.shut,0,0,0,.02);for(let p=1;p<4;p++)u.box(h*.8,.04,.03,"#1d2f4d",0,a*p/4.2,.05,.01)})}if(o.flower&&t()<.3){l.box(r,.2,.24,"#a4512f",0,-.02,.2,.04);for(let h=0;h<4;h++)l.ball(.13,t()<.5?"#e8694a":"#8fa63a",-r/2+.12+h*r/4,.25,.22,1,.9,1,6)}l.det=!1})}function lu(n,t,e,i,s,r,a,o,c={}){const l=c.y??Math.min(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(d=>{const M=Math.cos(o),_=Math.sin(o),x=d[0]*s/2,w=d[1]*r/2;return ye(e+x*M+w*_,i-x*_+w*M)})),h=c.col||Bv[t()*5|0],f=c.trim||"#fff2d8",u=a*3.05,p=3.05;Ve(e,i,s/2,r/2,o),c={trim:f,arch:c.arch??t()<.45,shut:c.shut===void 0?t()<.7?Hv[t()*5|0]:null:c.shut,flower:!0,...c,trim:f},n.w.push(),n.at(e,l,i,o),n.box(s+.3,1.5,r+.3,"#cdb28a",0,-1.2,0,.08),n.box(s,u+.3,r,h,0,.2,0,.12),n.det=!0;for(const d of[-1,1])for(let M=0;M<a*4;M++)n.box(M%2?.62:.42,.6,M%2?.42:.62,f,d*(s/2-.17),.35+M*.76,r/2-.17,.04);n.det=!1;for(let d=1;d<a;d++)n.box(s+.14,.14,r+.14,f,0,d*p+.18,0,.04);const g=Math.max(2,Math.round(s/2.5)),v=Math.max(1,Math.round(r/2.9));for(let d=0;d<a;d++){for(let M=0;M<g;M++){const _=(M+.5)/g*s-s/2;if(d===0&&M===g>>1){n.box(1.5,2.5,.14,f,_,.2,r/2,.05),n.box(1.12,2.2,.12,c.shut||"#7d4431",_,.2,r/2+.06,.03),n.box(1.7,.16,.9,"#d9c39b",_,.06,r/2+.4,.04),c.awn&&cu(n,_,2.75,r/2,2.6,1.3,c.awn);continue}to(n,t,_,d*p+1.1,r/2,.98,1.45,c),d>0&&M===g>>1&&c.balc!==!1&&t()<.75&&n.sub(_,d*p+.36,r/2+.55,0,1,0,0,x=>{x.box(2,.14,1.15,f,0,0,0,.03),x.det=!0;for(let w=0;w<9;w++)x.box(.05,.8,.05,"#28405f",-.94+w*.235,.12,.54,.01);x.box(2,.07,.08,"#28405f",0,.92,.54,.02),t()<.5&&x.lathe([[0,.12],[.2,.12],[.26,.45],[.2,.45]],"#b9502f",-.7,0,.2,8),t()<.5&&x.ball(.3,"#7f8f3a",-.7,.62,.2,1,1,1,7),x.det=!1})}for(const M of[1,-1])n.sub(0,0,0,M*Math.PI/2,1,0,0,_=>{for(let x=0;x<v;x++)t()<.8&&to(_,t,(x+.5)/v*r-r/2,d*p+1.1,s/2,.9,1.35,c)});n.sub(0,0,0,Math.PI,1,0,0,M=>{for(let _=0;_<g;_+=2)to(M,t,(_+.5)/g*s-s/2,d*p+1.1,r/2,.9,1.3,c)})}const m=u+.5;if(c.roof==="red"||c.roof==null&&t()<.3)n.box(s+.5,.2,r+.5,f,0,m-.12,0,.05),s>r?n.sub(0,m+.05,0,Math.PI/2,1,0,0,d=>d.gable(r,2.1,s,hf[t()*3|0])):n.hip(s,2.2,r,hf[t()*3|0],0,m+.05,0),t()<.6&&n.box(.7,1.6,.7,h,s*.25,m+.7,r*.2,.06);else{n.box(s+.36,.22,r+.36,f,0,m-.12,0,.05);for(const[d,M,_,x]of[[s+.2,.3,0,r/2],[s+.2,.3,0,-r/2],[.3,r,s/2,0],[.3,r,-s/2,0]])n.box(d,.62,M,h,_,m+.08,x,.05);if(n.box(s-.3,.1,r-.3,"#d8c6a6",0,m,0,.02),c.tank!==!1)for(let d=0;d<1+t()*2;d++){const M=(t()-.5)*(s-3),_=(t()-.5)*(r-3);n.sub(M,m+.1,_,t()*.6-.3,1,0,0,x=>{x.tube([-.65,1.15,0],[.65,1.15,0],.36,.36,"#fbf6ea",10);for(const w of[-.5,.5])x.box(.07,.9,.07,"#28405f",w,0,.1,.01);x.sub(0,.12,.75,0,1,-.75,0,w=>{w.box(1.5,.07,1.1,"#22416b",0,0,0,.02),w.box(1.6,.05,1.2,"#dfe5ea",0,-.03,0,.02)})})}if(t()<.5){n.tube([s*.3,m,0],[s*.3,m+2.2,0],.04,.03,"#28405f",5);for(let d=0;d<3;d++)n.tube([s*.3-.5+d*.1,m+1.5+d*.25,0],[s*.3+.5-d*.1,m+1.5+d*.25,0],.025,.025,"#28405f",4)}}return n.w.pop(),l}function cu(n,t,e,i,s,r,a){const o=Math.round(s/.42);for(let c=0;c<o;c++)n.sub(t-s/2+(c+.5)*s/o,e,i,0,1,.42,0,l=>{l.box(s/o+.005,.07,r,a[c%2],0,0,r/2,.01),l.box(s/o+.005,.28,.05,a[c%2],0,-.25,r,.02)})}const ln=()=>{const n=new Ye;return n.w=new Ye,n.d=new Ye,n},Bc=[],pn=(n,t)=>{if(t.add(n.mesh(be.wall)),n.w.p.length&&t.add(n.w.mesh(be.win,!1)),n.d.p.length){const e=n.d.mesh(be.wall,!1);e.geometry.computeBoundingSphere(),Bc.push(e),t.add(e)}};function zn(n,t,e,i,s,r,a,o=0,c=0,l=.18){const h=new Oe(new vi(e,i),Wn({vc:!1,map:t,glow:String(l).includes(".")?`${l}+uNight*.5`:l+"."}));return h.position.set(s,r,a),h.rotation.set(c,o,0,"YXZ"),n.add(h),h}function Vv(n,t,e,i,s,r,a,o=0){for(let c=0;c<t;c++){const l=(c/(t-1)-.5)*e;n.lathe([[r*1.35,0],[r*1.35,.25],[r*1.1,.4],[r,.6],[r*.88,s-.7],[r*1.05,s-.5],[r*1.4,s-.25],[r*1.4,s]],a,l,o,i,10)}}function Gv(){const n=document.createElement("canvas");n.width=220,n.height=160;const t=n.getContext("2d");t.fillStyle="#fffaf0",t.fillRect(0,0,220,160),t.fillStyle="#1f55a8",t.fillRect(0,15,220,25),t.fillRect(0,120,220,25),t.strokeStyle="#1f55a8",t.lineWidth=5.5;for(const i of[1,-1]){t.beginPath();for(let s=0;s<3;s++){const r=-Math.PI/2*i+s*2.0944;t[s?"lineTo":"moveTo"](110+Math.cos(r)*30,80+Math.sin(r)*30)}t.closePath(),t.stroke()}const e=new Pc(n);return e.colorSpace=mn,e}const Gr=[];function $v(n){zv();const t={signs:{},anim:[]},e=Sr(61),i=new Dn;n.add(i);const s=-210,r=-250,a=440,o=512,c=new Float32Array(o*o*4);for(const M of si){let _=8,x=1;for(let w=1;w<M.length;w++){const E=M[w][0]-M[w-1][0],T=M[w][1]-M[w-1][1],L=Math.hypot(E,T);if(_+=L,_>21){_=0,x*=-1;const y=M[w][0]-T/L*5.6*x,b=M[w][1]+E/L*5.6*x;Ni(y,b)>4.6&&Hr(y,b)>-20&&y>-146&&Gr.push([y,b,Math.atan2(-(y-M[w][0]),-(b-M[w][1]))])}}}for(let M=0;M<o;M++)for(let _=0;_<o;_++){const x=s+(_+.5)/o*a,w=r+(M+.5)/o*a,E=(M*o+_)*4;c[E]=0,c[E+1]=Hr(x,w),c[E]=99}for(const M of si)for(let _=0;_<M.length-1;_++){const x=M[_],w=M[_+1],E=Math.min(x[0],w[0])-16,T=Math.max(x[0],w[0])+16,L=Math.min(x[1],w[1])-16,y=Math.max(x[1],w[1])+16;for(let b=Math.max(0,(L-r)/a*o|0);b<Math.min(o,(y-r)/a*o);b++)for(let R=Math.max(0,(E-s)/a*o|0);R<Math.min(o,(T-s)/a*o);R++){const N=s+(R+.5)/o*a,F=r+(b+.5)/o*a,H=w[0]-x[0],V=w[1]-x[1],G=Math.max(0,Math.min(1,((N-x[0])*H+(F-x[1])*V)/(H*H+V*V+1e-6))),tt=Math.hypot(N-x[0]-H*G,F-x[1]-V*G),$=(b*o+R)*4;tt<c[$]&&(c[$]=tt)}}for(const M of Gr)for(let _=Math.max(0,(M[1]-9-r)/a*o|0);_<Math.min(o,(M[1]+9-r)/a*o);_++)for(let x=Math.max(0,(M[0]-9-s)/a*o|0);x<Math.min(o,(M[0]+9-s)/a*o);x++){const w=s+(x+.5)/o*a,E=r+(_+.5)/o*a,T=Math.hypot(w-M[0],E-M[1]),L=(_*o+x)*4;c[L+2]=Math.max(c[L+2],Math.max(0,1-T/8.5))}const l=new Uint16Array(c.length);for(let M=0;M<c.length;M++)l[M]=Kd.toHalfFloat(c[M]);const h=new Wf(l,o,o,Gn,is);h.minFilter=h.magFilter=ni,h.needsUpdate=!0;const f=new vi(720,700,240,234);f.rotateX(-Math.PI/2),f.translate(20,0,-30);{const M=f.attributes.position;for(let _=0;_<M.count;_++)M.setY(_,ye(M.getX(_),M.getZ(_)));f.computeVertexNormals()}const u=Wn({vc:!1,ground:1,u:{sdf:{value:h}},head:`uniform sampler2D sdf;
   float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
   vec3 sd;`,albedo:`{vec2 q=vW.xz;sd=texture2D(sdf,(q-vec2(${s}.,${r}.))/${a}.).rgb;if(q.x<${s+2}.||q.x>${s+a-2}.||q.y<${r+2}.||q.y>${r+a-2}.)sd=vec3(99.,99.,0.);
    float n=nn(q*.06)*.6+nn(q*.21)*.4,aa=clamp(length(fwidth(q)),.02,1.5);
    vec3 g=mix(vec3(.50,.55,.20),vec3(.74,.62,.30),smoothstep(.42,.56,n));g=mix(g,vec3(.33,.45,.20),smoothstep(.60,.64,nn(q*.09+9.)));
    float te=fract(vW.y*.62+nn(q*.12)*.35);g=mix(g,vec3(.86,.74,.52),(1.-smoothstep(.10,.13,te))*smoothstep(3.5,5.,vW.y)*.75);g*=.94+.12*step(.5,nn(q*1.9));
    g=mix(g,vec3(.95,.83,.58),smoothstep(-128.,-140.,q.x+nn(q*.1)*8.));
    float rd=sd.r,pl=sd.g;
    vec2 pv=fract(vec2(q.x/1.4+step(.5,fract(q.y/1.4))*.5,q.y/.7));float jt=1.-smoothstep(0.,.05+aa,min(min(pv.x,1.-pv.x)*1.4,min(pv.y,1.-pv.y)*.7));
    vec3 walk=mix(vec3(.90,.79,.60),vec3(.72,.60,.46),jt*.55*step(aa,.35));walk*=.95+.09*hh(floor(vec2(q.x/1.4+step(.5,fract(q.y/1.4))*.5,q.y/.7)));
    vec3 pz=walk;float rr=abs(fract(pl/3.4)-.5);pz=mix(pz,vec3(.80,.47,.33),smoothstep(.44-aa*.3,.46,rr)*step(pl,-1.5));
    g=mix(g,vec3(.62,.54,.34),1.-smoothstep(6.,7.6,rd));
    g=mix(g,walk,1.-smoothstep(5.55-aa,5.55+aa,rd));
    vec3 as=vec3(.245,.27,.36)*(.95+.1*nn(q*3.));as=mix(as,vec3(.93,.86,.70),(1.-smoothstep(.07,.10+aa,rd))*step(.42,fract((q.x+q.y)*.16))*.0);as=mix(as,vec3(.97,.90,.72),smoothstep(.12+aa,.10,abs(rd-3.1))*.85);
    g=mix(g,vec3(.99,.93,.80),1.-smoothstep(3.95-aa,3.95+aa,rd));g=mix(g,as,1.-smoothstep(3.6-aa,3.6+aa,rd));
    g=mix(g,vec3(.99,.93,.80),1.-smoothstep(.3,.3+aa*2.,pl));g=mix(g,pz,1.-smoothstep(-.1-aa,-.1+aa,pl));
    diffuseColor.rgb=pow(g,vec3(1.75));}`,after:"outgoingLight+=vec3(1.,.62,.26)*pow(sd.b,1.6)*uNight*.42*(uDark.z>0.?smoothstep(-1.,1.,length(vW.xz-uDark.xy)-uDark.z):1.)*(alb+.12);"});{const M=f.index.array;for(let _=0;_<8;_++)for(let x=0;x<6;x++){const w=[];for(let b=x*39;b<(x+1)*39;b++)for(let R=_*30;R<(_+1)*30;R++){const N=(b*240+R)*6;for(let F=0;F<6;F++)w.push(M[N+F])}const E=new Ze;for(const b of["position","normal","uv"])E.setAttribute(b,f.attributes[b]);E.setIndex(w);const T=new as,L=new I;for(const b of w)T.expandByPoint(L.fromBufferAttribute(f.attributes.position,b));E.boundingSphere=T.getBoundingSphere(new ss);const y=new Oe(E,u);y.receiveShadow=!0,i.add(y)}}const p=new Oe(new vi(500,900,1,1).rotateX(-Math.PI/2).translate(-396,-.35,-30),Wn({vc:!1,albedo:"{vec2 q=vW.xz;float w=sin(q.y*.55+sin(q.x*.21+uTime*.5)*1.6+uTime*.6)*sin(q.x*.35-uTime*.35+sin(q.y*.13)*2.);vec3 s=mix(vec3(.03,.21,.36),vec3(.05,.34,.47),step(.35,w));s=mix(s,vec3(.85,.93,.90),step(.93,w)*.8);float sh=smoothstep(-158.,-146.5,q.x+sin(q.y*.2+uTime*.7)*1.3);s=mix(s,vec3(.12,.55,.60),sh);s=mix(s,vec3(.95,.95,.88),step(.93,fract(sh*2.+uTime*.12))*step(.05,sh)*.8);diffuseColor.rgb=s;}"}));p.receiveShadow=!0,i.add(p);for(let M=0;M<3;M++){const _=330+M*70,x=120,w=[],E=[];for(let y=0;y<=x;y++){const b=y/x*6.2832,R=(26+M*17)*(.55+.3*Math.sin(b*5+M*2)+.22*Math.sin(b*11+M*5)+.1*Math.sin(b*23+M)),N=Math.max(0,-Math.cos(b)-.35)*3;if(w.push(Math.cos(b)*_,-6,Math.sin(b)*_-30,Math.cos(b)*_,Math.max(-5,R*(1-N)),Math.sin(b)*_-30),y<x){const F=y*2;E.push(F,F+1,F+2,F+1,F+3,F+2)}}const T=new Ze;T.setAttribute("position",new te(w,3)),T.setIndex(E),T.computeVertexNormals();const L=new Oe(T,new Yn({side:vn,uniforms:{uHaze:de.uHaze,uShade:de.uShade,k:{value:.42-M*.12}},vertexShader:"varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uHaze,uShade;uniform float k;varying float y;void main(){gl_FragColor=vec4(mix(uHaze,uShade*.8,k*(.55+.45*smoothstep(0.,40.,y))),1.);}"}));i.add(L)}Wv(i,t,e),ln();let g=0;const v=(M,_,x)=>Math.hypot(M-Qe[x].x,_-Qe[x].z),m=new Map,d=(M,_)=>{const x=Math.floor(M/85)+","+Math.floor(_/85);return m.has(x)||m.set(x,ln()),m.get(x)};t.plots=[];for(const M of si)for(let _=1;_<M.length;_++){const x=M[_][0]-M[_-1][0],w=M[_][1]-M[_-1][1],E=Math.hypot(x,w)||1;for(const T of[1,-1]){const L=v(...M[_],"north"),y=v(...M[_],"kafr");if(M[_][1]<-52&&L>52&&y>50&&e()<.9)continue;const R=6.5+e()*5,N=6+e()*3,F=6.6+N/2+e()*1.4,H=M[_][0]-w/E*F*T,V=M[_][1]+x/E*F*T,G=Math.hypot(R,N)/2;if(H<-126||Ni(H,V)<N/2+5.4||Hr(H,V)<G+1.5||!Vr(H,V,G*.82))continue;let tt=!0;for(let Zt=0;Zt<8;Zt++)Ni(H+Math.cos(Zt*.785)*G*.9,V+Math.sin(Zt*.785)*G*.9)<5.4&&(tt=!1);if(!tt)continue;const $=Math.atan2(M[_][0]-H,M[_][1]-V),ct=L<62,mt=y<60,Mt=v(H,V,"market")<34,Ht=ct?1+(e()*2|0):mt?1+(e()*3|0):1+(e()*e()*4.4|0);lu(d(H,V),e,H,V,R,N,Ht,$,ct?{roof:e()<.85?"red":"flat",col:e()<.6?"#f6ecd6":void 0}:mt?{roof:"flat",arch:e()<.75}:{awn:Mt||e()<.18?[["#e8694a","#fff6e4"],["#17365e","#fff6e4"],["#7f8f3a","#fff6e4"]][e()*3|0]:null}),g++}}t.houses=g;for(const M of m.values())pn(M,i);return qv(i,t,e),Yv(i,e),t.group=i,t}function Wv(n,t,e){let i;const s=(r,a)=>ye(r,a);{i=ln();const{x:r,z:a}=Qe.home;lu(i,e,r,a+3,15,9,2,Math.PI,{roof:"red",arch:!0,shut:"#2f6f8f",col:"#f1dfbd"}),i.at(r,s(r,a-6),a-6.6);for(const o of[-1,1])i.box(.7,2.3,.7,"#f6e6c6",o*2.2,-.3,0,.08),i.ball(.34,"#fff1d6",o*2.2,2.3,0);for(const o of[-1,1])for(let c=0;c<9;c++)i.box(.09,1.3,.09,"#28405f",o*(2.8+c*.55),0,0,.02);for(const o of[-1,1])i.box(5,.1,.12,"#28405f",o*5,1.25,0,.02);pn(i,n)}{i=ln();const{x:r,z:a}=Qe.office,o=s(r,a)-.6;Ve(r,a-6,17,7),i.at(r,o,a-6),i.box(36,1.6,16,"#d9c096",0,-.6,0,.1);for(let c=0;c<4;c++){const l=33-c*2.6,h=13-c*1.2;i.box(l,3.1,h,c%2?"#ead2a8":"#f1dfbd",0,1+c*3.4,0,.12),i.box(l+.9,.34,h+.9,"#fff4dc",0,4.06+c*3.4,0,.08);for(const f of[1,-1]){i.w.M.copy(i.M);const u=Math.round(l/1.9);for(let p=0;p<u;p++){const g=(p+.5)/u*l-l/2;c===0&&f>0&&Math.abs(g)<3.2||(i.w.box(1.2,1.9,.12,"#274a72",g,1.6+c*3.4,f*h/2,.03,e()*.9+.08),i.box(.24,2.6,.5,"#fff4dc",g+l/u/2,1.2+c*3.4,f*h/2,.05))}}}i.box(8,.5,3.4,"#17365e",0,4.4,7.6,.12);for(const c of[-3.3,3.3])i.lathe([[.42,0],[.42,.3],[.26,.5],[.24,3.2],[.4,3.5]],"#fff4dc",c,1,8.7);i.w.box(5,2.9,.15,"#3a6288",0,1.1,6.7,.04,.02),i.box(9,.5,3,"#e4cda3",0,.5,8,.06),i.box(10.5,.4,4.4,"#dcc297",0,.15,8.4,.06),i.box(4,1.5,3,"#ead2a8",6,14.6,0,.1),i.tube([-7,14.6,0],[-7,20,0],.09,.05,"#e8eef2"),i.tube([-9,14.6,1],[-9,18,1],.06,.03,"#e8eef2"),i.sub(-3,15.6,1,.6,1,.5,0,c=>c.lathe([[0,.3],[.7,.45],[1.15,.85],[1.2,.9],[.7,.55],[0,.4]],"#eef2f0")),pn(i,n),zn(n,kn("משרד ראש הממשלה",{w:768}),7.6,1.05,r,o+4.95,a+3.45)}{i=ln();const{x:r,z:a}=Qe.bank,o=s(r,a);Ve(r-9,a-4,7.5,7),Ve(r+9,a-4,6.5,6.5),i.at(r-9,o-.4,a-4);for(let c=0;c<5;c++){const l=10+c*1.05;i.box(l,2.5,l-1,"#e3caa0",0,1+c*2.7,0,.1),i.box(l+.3,.3,l-.7,"#fff2d8",0,3.4+c*2.7,0,.05),i.w.M.copy(i.M);for(let h=0;h<4;h++)i.sub(0,0,0,h*Math.PI/2,1,0,0,f=>{f.w.M.copy(f.M);for(let u=0;u<6;u++)f.w.box(l/6-.55,1.5,.1,"#1f3c60",(u+.5)/6*l-l/2,1.5+c*2.7,(h%2?l:l-1)/2,.02,e()*.9+.08)})}i.box(8,1.4,8,"#cdb28a",0,-.4,0,.08),i.at(r+9,o-.3,a-4),i.box(13,1.4,12,"#d9c096",0,-.5,0,.08),i.box(11.5,8,10,"#f1dfbd",0,.9,0,.12),i.box(13,.9,12,"#fff2d8",0,8.7,.2,.12),i.sub(0,9.6,6.1,0,1,0,0,c=>{const l=new $n;l.moveTo(-6.3,0),l.lineTo(6.3,0),l.lineTo(0,2.6),c.shape(l,.5,"#fff2d8",0,0,-.5)}),Vv(i,6,10.4,5.3,7.8,.42,"#fff6e4",.9),i.box(2,3.2,.3,"#17365e",0,.9,5,.05),i.w.M.copy(i.M);for(const c of[-4,-2.2,2.2,4])i.w.box(1,3,.12,"#274a72",c,2.2,5,.03,e()*.9);i.box(12.4,.35,3,"#e4cda3",0,.45,6.4,.06),i.box(12.8,.3,4,"#dcc297",0,.15,6.6,.06),pn(i,n),zn(n,kn("משרד האוצר",{w:512}),6.4,1.1,r-9,o+3.6,a+1.2),zn(n,kn("בנק ישראל",{w:512,bg:"#fff2d8",fg:"#17365e"}),5.4,.72,r+9,o+8.85,a+2.32)}{i=ln();const{x:r,z:a}=Qe.knesset,o=s(r,a)-.5;Ve(r,a-6,21,10),i.at(r,o,a-6),i.box(50,1.4,26,"#d5bb8f",0,-1,0,.1),i.box(46,1,23,"#e2caa0",0,.3,0,.1);for(let c=0;c<5;c++)i.box(26-c*1.2,.34,1.1,"#efdcb8",0,c*.26-.1,14.6-c*.95,.04);i.box(33,8.4,14,"#e9d2a8",0,1.2,0,.12),i.w.M.copy(i.M);for(const c of[1,-1])for(let l=0;l<15;l++){i.w.box(1.35,6.2,.16,"#24476f",(l-7)*2.15,2.1,c*7,.04,e()*.8+.12);for(const h of[3.7,5.8])i.box(1.5,.13,.3,"#fbe9c8",(l-7)*2.15,h,c*7,0);i.box(.1,6.2,.28,"#fbe9c8",(l-7)*2.15,2.1,c*7,0)}for(const c of[1,-1])for(let l=0;l<5;l++)i.w.box(.16,6.2,1.4,"#24476f",c*16.5,2.1,(l-2)*2.5,.04,e()*.8+.12);for(let c=0;c<13;c++)for(const l of[1,-1])i.sub((c-6)*3.32,1.2,l*9.6,0,1,0,0,h=>{h.box(.95,9.4,.7,"#fbe9c8",0,0,0,.14),h.box(1.25,.3,1,"#e6cfa4",0,0,0,.05)});for(let c=1;c<6;c++)for(const l of[1,-1])i.box(.7,9.4,.95,"#fbe9c8",l*19.9,1.2,(c-3)*3.2,.14);i.box(44,1.5,23,"#fff2d8",0,10.6,0,.2),i.box(45,.35,24,"#e6cfa4",0,12.05,0,.1),i.box(18,1.8,9,"#ead4ab",0,12.3,0,.12),i.box(5,4.2,.4,"#17365e",0,1.2,7.1,.08),pn(i,n),zn(n,kn("הכנסת",{w:420,bg:"#fff2d8",fg:"#17365e"}),6.2,1.5,r+3.3,o+7.4,a+4.1),zn(n,kn("הכנסת",{bg:"#fff2d8",fg:"#17365e",w:512}),6,1.2,r,o+11.35,a+5.52)}{i=ln();const{x:r,z:a}=Qe.court,o=s(r,a)-.4;Ve(r,a-4,15,8.5),i.at(r,o,a-4),i.box(33,1.4,20,"#d9c096",0,-.6,0,.1),i.box(29,6.6,13,"#f1dfbd",0,.8,-1,.12),i.box(30,.5,14,"#fff4dc",0,7.3,-1,.08),i.box(11,4.6,10,"#ead2a8",5,7.6,-1,.12),i.sub(5,12.2,-1,0,1,0,0,c=>c.hip(10,6.4,9,"#3f9484",0,0,0,.3)),i.tube([5,18,-1],[5,20,-1],.08,.03,"#e9b44c");for(let c=0;c<9;c++)i.sub((c-4)*3.2,.8,6.4,0,1,0,0,l=>{const h=new $n;h.moveTo(-1.6,0),h.lineTo(-1.1,0),h.lineTo(-1.1,3),h.absarc(0,3,1.1,Math.PI,0,!0),h.lineTo(1.1,0),h.lineTo(1.6,0),h.lineTo(1.6,5.4),h.lineTo(-1.6,5.4),h.closePath(),l.shape(h,.6,"#fbe9c8",0,0,0,.04)});i.box(30,.4,3.6,"#fff4dc",0,6.2,5.6,.06),i.w.M.copy(i.M);for(let c=0;c<9;c++)i.w.box(1.4,3,.12,"#274a72",(c-4)*3.2,1.4,5.5,.03,e()*.9);pn(i,n),zn(n,kn("בית המשפט · משרד המשפטים",{w:900}),9,1.05,r,o+5.75,a+3.12)}{i=ln();const{x:r,z:a}=Qe.tv,o=s(r,a)-.4;Ve(r,a-6,12,6.5),i.at(r,o,a-6),i.box(26,1.2,15,"#c9b28c",0,-.5,0,.1),i.box(23,8.5,12,"#e8d5b2",0,.6,0,.2),i.box(24,.6,13,"#17365e",0,9,0,.1),i.box(13.6,6.4,.5,"#132c4d",1.5,1.6,6.1,.12),i.w.M.copy(i.M);for(const u of[-9.6,-7.6])i.w.box(1.3,5.6,.12,"#274a72",u,1.6,6,.04,.4);i.sub(-8,9.5,-2,0,1,0,0,u=>{for(let p=0;p<7;p++){const g=2-p*.26,v=g-.26,m=p*3.4,d=m+3.4;for(const[M,_]of[[1,1],[1,-1],[-1,-1],[-1,1]])u.tube([M*g,m,_*g],[M*v,d,_*v],.11,.1,p%2?"#fff6e4":"#e8694a",5);for(const[M,_]of[[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]],[[-1,1],[1,1]]])u.tube([M[0]*g,m,M[1]*g],[_[0]*v,d,_[1]*v],.05,.05,"#fff6e4",4)}u.tube([0,23.8,0],[0,28,0],.12,.04,"#e8694a")});for(const[u,p,g]of[[4,-2,1.5],[8,1,1]])i.sub(u,9.7,p,-.7,g,-.6,0,v=>{v.lathe([[0,0],[.7,.12],[1.3,.5],[1.4,.6],[1.2,.52],[.6,.2],[0,.1]],"#fbf6ea",0,.9,0),v.tube([0,.95,0],[0,2,0],.03,.03,"#28405f"),v.ball(.1,"#e8694a",0,2,0),v.lathe([[.5,-.3],[.3,.5],[.15,1]],"#28405f")});pn(i,n);const c=document.createElement("canvas");c.width=1024,c.height=470;const l=new Pc(c);l.colorSpace=mn,t.screen={c,tx:l},zn(n,l,12.8,5.8,r+1.5,o+4.8,a+.42,0,0,.85),i=ln();const h=Se.tv;i.at(h[0],s(...h),h[1]),i.box(5.6,.22,3.4,"#17365e",0,0,.2,.08);const f=new $n;f.absarc(0,0,1.7,Math.PI*.05,Math.PI*.95),f.absarc(0,0,1.15,Math.PI*.95,Math.PI*.05,!0),i.sub(0,1.1,.1,0,1,Math.PI/2,0,u=>u.shape(f,.75,"#fff2d8",0,0,0,.05));for(const u of[-1,1])i.sub(u*4.2,0,3.2,u*-.6,1,0,0,p=>{for(const g of[0,2.1,4.2])p.tube([0,1.5,0],[Math.cos(g)*.6,0,Math.sin(g)*.6],.04,.03,"#28405f",5);p.box(.5,.5,1,"#28405f",0,1.45,0,.08),p.lathe([[.2,0],[.26,.4]],"#17365e",0,0,0,10),p.box(.1,.1,.1,"#e8694a",0,1.98,.3,.02)});pn(i,n)}{i=ln();const{x:r,z:a}=Qe.hospital,o=s(r,a)-.5;Ve(r,a-5,16,6.5),i.at(r,o,a-5),i.box(36,1.4,16,"#cdbb9a",0,-.6,0,.1);for(const[c,l,h]of[[-9,13,5],[6,18,3]]){i.box(l,h*3.1+.4,11,"#f8efdc",c,.8,0,.15);for(let f=0;f<h;f++){i.box(l+.4,.3,11.4,"#3f9484",c,.7+f*3.1,0,.05),i.w.M.copy(i.M);for(const u of[1,-1]){const p=Math.round(l/2.1);for(let g=0;g<p;g++)i.w.box(1.4,1.5,.12,"#2b567c",c+(g+.5)/p*l-l/2,1.9+f*3.1,u*5.5,.04,e()*.55+.4)}}i.box(l+.5,.5,11.5,"#fffaf0",c,h*3.1+1.1,0,.08)}i.box(9,.45,5,"#e8694a",6,4.6,7.4,.1);for(const c of[-1,1])i.lathe([[.24,0],[.2,3.6]],"#fffaf0",6+c*3.7,.9,9.2);i.lathe([[4.2,0],[4.2,.3],[4,.4]],"#dcd0b8",-9,16.8,0,24),i.box(.5,.1,2.4,"#fffaf0",-9.9,17.2,0,.02),i.box(.5,.1,2.4,"#fffaf0",-8.1,17.2,0,.02),i.box(1.6,.1,.5,"#fffaf0",-9,17.2,0,.02),Xv(i,11,9.5,.5),pn(i,n),zn(n,kn("בית החולים",{w:512,bg:"#fffaf0",fg:"#b3402a"}),6,1.4,r+6,o+8.9,a+.72),zn(n,kn("מיון",{w:256,bg:"#b3402a"}),3,1,r+6,o+5.6,a+.75)}{i=ln();const{x:r,z:a}=Qe.water,o=s(r+4,a)-.3;i.at(r,o,a),i.box(32,1.2,36,"#cbb892",0,-1,0,.1);for(const[c,l,h,f]of[[-7,-10,4.6,6.5],[3.5,-11,3.8,5],[-7,1.5,4.2,5.6]]){Ve(r+c,a+l,h*.85,h*.85),i.lathe([[h,0],[h,f],[h*.96,f+.2],[h*.5,f+1],[0,f+1.25]],"#eef0e6",c,.1,l,22);for(let u=1;u<4;u++)i.lathe([[h+.02,0],[h+.12,.08],[h+.02,.2]],"#3b86a0",c,f*u/4,l,22);for(let u=0;u<10;u++)i.box(.08,.3,.3,"#28405f",c+h+.05,.4+u*f/10,l,.01)}Ve(r+2,a+12,8,4),i.box(16,5,8,"#e8d5b2",2,.1,12,.14),i.sub(2,5.1,12,Math.PI/2,1,0,0,c=>c.gable(8,1.6,16,"#3b86a0")),i.w.M.copy(i.M);for(let c=0;c<7;c++)i.w.box(1.3,1.6,.12,"#274a72",-4.6+c*2.2,1.9,8,.03,e()*.7+.2);for(let c=0;c<4;c++){const l=-6+c*1.5;i.tube([-3,1.1+c*0,l],[-28,.6,l],.42,.42,c%2?"#3b86a0":"#e8694a",10);for(let h=0;h<4;h++)i.lathe([[.5,-.1],[.56,0],[.5,.1]],"#28405f",-6-h*5,1,l,8)}for(let c=0;c<5;c++)i.box(.5,3,7.5,"#b9a37e",-9-c*4.4,-2.4,-3.8,.06);pn(i,n),zn(n,kn("מתקן ההתפלה",{w:640,bg:"#17365e"}),7,1.35,r+2,o+4.3,a+7.93,Math.PI)}{i=ln();const{x:r,z:a}=Qe.north,o=s(r,a-4)-.4;Ve(r,a-5,14,5.5),i.at(r,o,a-5),i.box(32,1.6,14,"#cdb28a",0,-.7,0,.1),i.box(27,6.6,10,"#f3dfb6",0,.8,0,.14),i.box(28,.4,11,"#fff2d8",0,7.3,0,.06),i.sub(0,7.6,0,Math.PI/2,1,0,0,c=>c.gable(10,3,27,"#d9603f")),i.w.M.copy(i.M);for(let c=0;c<2;c++)for(let l=0;l<9;l++){const h=(l-4)*2.95;if(!(c===0&&l===4))if(i.box(2,1.9,.12,"#fff2d8",h,1.5+c*3.1,5,.04),(l*7+c*3)%4<2){i.box(1.7,1.6,.1,"#33415c",h,1.65+c*3.1,5.05,.02);for(const f of[.35,-.4])i.sub(h,2.45+c*3.1,5.2,0,1,0,f,u=>u.box(2.3,.26,.08,"#b98552",0,-.13,0,.03))}else i.w.box(1.7,1.6,.1,"#2b567c",h,1.65+c*3.1,5.06,.02,e()*.9)}i.box(2.4,3,.3,"#3f7d6b",0,.8,5,.06);for(let c=0;c<4;c++)for(const l of[0,1.5])i.tube([7+c*2,.6,6.2+l],[7+c*2,8.4,6.2+l],.06,.06,"#e9b44c",5);for(const c of[3.2,5.8])for(const l of[0,1.5])i.tube([7,c,6.2+l],[13,c,6.2+l],.05,.05,"#e9b44c",5);i.box(6.6,.14,1.7,"#b98552",10,3.2,6.95,.03),i.box(6.6,.14,1.7,"#b98552",10,5.8,6.95,.03),i.sub(-19,0,2,0,1,0,0,c=>{c.tube([-1.6,0,0],[-1.6,3,0],.08,.08,"#e8694a"),c.tube([1.6,0,0],[1.6,3,0],.08,.08,"#e8694a"),c.tube([-1.6,3,0],[1.6,3,0],.08,.08,"#e8694a");for(const l of[-.7,.7])c.tube([l-.25,3,0],[l-.25,1,0],.02,.02,"#28405f",4),c.tube([l+.25,3,0],[l+.25,1,0],.02,.02,"#28405f",4),c.box(.7,.08,.35,"#17365e",l,.95,0,.02)}),pn(i,n),zn(n,kn("בית ספר יסודי · קריית הגליל",{w:900,bg:"#3f7d6b"}),9,1.1,r,o+7.05,a+.62)}{i=ln();const{x:r,z:a}=Qe.kafr,o=s(r,a-3)-.4;Ve(r,a-5,10,5.5),i.at(r,o,a-5),i.box(24,1.4,14,"#cdb28a",0,-.6,0,.1),i.box(19,6.8,10,"#f1dfbd",0,.8,0,.14),i.box(20,.4,11,"#fff4dc",0,7.5,0,.06),i.box(7,2.6,6,"#ead2a8",0,7.8,-1,.1);for(let g=0;g<5;g++)i.sub((g-2)*3.6,.8,5.4,0,1,0,0,v=>{const m=new $n;m.moveTo(-1.8,0),m.lineTo(-1.25,0),m.lineTo(-1.25,1.9),m.quadraticCurveTo(-1.2,3,0,3.6),m.quadraticCurveTo(1.2,3,1.25,1.9),m.lineTo(1.25,0),m.lineTo(1.8,0),m.lineTo(1.8,4.3),m.lineTo(-1.8,4.3),m.closePath(),v.shape(m,.5,"#fbe9c8",0,0,0,.04)});i.w.M.copy(i.M);for(let g=0;g<5;g++)i.w.box(1.3,1.5,.1,"#274a72",(g-2)*3.6,5.3,5,.03,e()*.9);pn(i,n),zn(n,kn("מועצה מקומית כפר א-זיתון",{w:760,sub:"مجلس محلي كفر الزيتون"}),9,1.5,r,o+6.95,a+.55),i=ln();const c=184,l=-134,h=s(c,l)-.4;Ve(c,l,5,5),i.at(c,h,l),i.box(10,5.4,10,"#f3e4c4",0,0,0,.12),i.box(10.6,.4,10.6,"#fff4dc",0,5.3,0,.06),i.lathe([[3.4,0],[3.4,1],[3.6,1.1],[3.55,2],[3,3.3],[1.8,4.3],[.5,4.9],[0,5.2]],"#3f9484",0,5.6,0,20),i.tube([0,10.6,0],[0,11.6,0],.05,.02,"#e9b44c"),i.sub(6.2,0,3,0,1,0,0,g=>{g.lathe([[1.1,0],[1.05,9],[1.5,9.4],[1.5,9.9],[.85,9.9],[.8,12.4],[1,12.6],[.5,13.8],[0,14.8]],"#fbefd6",0,0,0,12)});for(let g=0;g<3;g++)to(i,e,(g-1)*2.8,1.4,5,1.1,2.6,{trim:"#fff4dc",arch:!0});pn(i,n),i=ln();const f=126,u=-126,p=s(f,u);i.at(f,p,u,.3);for(const g of[-1,1])i.tube([-2,0,g*9],[-2,2.2,g*9],.07,.07,"#fffaf0"),i.tube([2,0,g*9],[2,2.2,g*9],.07,.07,"#fffaf0"),i.tube([-2,2.2,g*9],[2,2.2,g*9],.07,.07,"#fffaf0");pn(i,n)}}function Xv(n,t,e,i){n.sub(t,0,e,i,1,0,0,s=>hu(s,"#fffaf0","#e8694a",!0))}function hu(n,t,e,i){const s=new $n;i?(s.moveTo(-2.2,.4),s.lineTo(2.2,.4),s.lineTo(2.2,1.2),s.lineTo(1.7,1.35),s.lineTo(1.2,2.2),s.lineTo(-2.15,2.25)):(s.moveTo(-1.9,.38),s.lineTo(1.95,.38),s.quadraticCurveTo(2.05,.95,1.75,1),s.lineTo(1,1.08),s.quadraticCurveTo(.6,1.62,.2,1.62),s.lineTo(-.85,1.6),s.quadraticCurveTo(-1.35,1.5,-1.55,1.05),s.lineTo(-1.95,.98)),s.closePath(),n.shape(s,1.5,t,0,0,-.75,.07);const r=new $n;i?(r.moveTo(1.62,1.4),r.lineTo(1.18,2.05),r.lineTo(.5,2.05),r.lineTo(.5,1.4)):(r.moveTo(.88,1.1),r.quadraticCurveTo(.55,1.52,.18,1.52),r.lineTo(-.8,1.5),r.quadraticCurveTo(-1.15,1.45,-1.35,1.1)),r.closePath(),n.shape(r,1.68,"#1f3c60",0,0,-.84,0),e&&n.box(4.3,.22,1.68,e,0,.85,0,.03);for(const a of[-1.25,1.25])for(const o of[-.78,.78])n.sub(a,.4,o,0,1,Math.PI/2,0,c=>{c.lathe([[0,-.12],[.3,-.12],[.4,-.06],[.4,.06],[.3,.12],[0,.12]],"#22304a",0,0,0,12),c.lathe([[0,-.13],[.17,-.14],[.17,.14],[0,.13]],"#e8e2d0",0,0,0,8)});n.box(.08,.16,.3,"#ffe9b0",2,.72,.5,.02),n.box(.08,.16,.3,"#ffe9b0",2,.72,-.5,.02)}function qv(n,t,e){const i=ye;let s=new Ye;s.lathe([[.2,0],[.2,.12],[.1,.3],[.065,.6],[.05,4]],"#28405f",0,0,0,8),s.tube([0,3.9,0],[0,4.35,.9],.05,.04,"#28405f",6),s.lathe([[.06,.28],[.3,.06],[.32,0],[0,.02]],"#28405f",0,4.15,.95,10);const r=s.mesh(be.wall),a=new pr(r.geometry,be.wall,Gr.length);a.castShadow=!0;const o=new oa({color:"#ffd98f"}),c=new pr(new zi(.2,8,6),o,Gr.length),l=new le,h=new pi,f=new I(0,1,0);t.bulbs=c,t.bulbMat=o,Gr.forEach((x,w)=>{const E=i(x[0],x[1])-.05;h.setFromAxisAngle(f,x[2]),l.compose(new I(x[0],E,x[1]),h,new I(1,1,1)),a.setMatrixAt(w,l),l.compose(new I(x[0]+Math.sin(x[2])*.95,E+4.13,x[1]+Math.cos(x[2])*.95),h,new I(1,.6,1)),c.setMatrixAt(w,l),Ve(x[0],x[1],.12,.12)}),a.computeBoundingSphere(),c.computeBoundingSphere(),n.add(a,c),s=ln();const u=(x,w,E)=>{s.at(x,i(x,w),w,E);for(let T=0;T<3;T++)s.box(1.8,.06,.13,"#b9713f",0,.45,-.18+T*.17,.02),T<2&&s.box(1.8,.13,.06,"#b9713f",0,.66+T*.2,-.3-T*.04,.02);for(const T of[-.75,.75])s.tube([T,0,.15],[T,.45,.1],.035,.035,"#28405f",5),s.tube([T,0,-.3],[T,.98,-.36],.035,.035,"#28405f",5);Ve(x,w,.95,.3,E)},p=(x,w)=>{s.at(x,i(x,w),w),s.lathe([[.55,0],[.75,.5],[.82,.62],[.7,.62],[.62,.5],[0,.5]],"#d8704a",0,0,0,10);for(let E=0;E<7;E++)s.ball(.24,E%3?"#7f9438":"#e8694a",Math.cos(E*.9)*.38,.72+E%2*.16,Math.sin(E*.9)*.38,1,.9,1,6);Ve(x,w,.6,.6)};for(const[x,w,E]of Ps){if(x<-115)continue;const T=E>14?6:4;for(let L=0;L<T;L++){const y=L/T*6.283+.6,b=x+Math.cos(y)*(E-1.8),R=w+Math.sin(y)*(E-1.8);Ni(b,R)<5||!Vr(b,R,.8)||(L%2?p(b,R):u(b,R,Math.atan2(x-b,w-R)))}}{const[x,w]=[38,42];s.at(x,i(x,w),w),s.lathe([[3,0],[3.1,.5],[2.9,.62],[2.7,.5],[2.6,.3],[0,.3]],"#f1dfbd",0,0,0,24),s.lathe([[.5,.3],[.3,1.2],[.25,1.7],[1.3,2],[1.35,2.12],[0,2]],"#fbe9c8",0,0,0,18),s.lathe([[2.62,.42],[0,.42]].reverse(),"#4fb0c4",0,0,0,24),s.ball(.28,"#e9b44c",0,2.35,0),Ve(x,w,2.6,2.6)}const g=["#e8694a","#e9b44c","#7f9438","#a13d52","#f0a04b"];for(let x=0;x<8;x++){const w=x/8*6.283+.2,E=-30+Math.cos(w)*8.6,T=62+Math.sin(w)*8.6;if(Ni(E,T)<5.6||!Vr(E,T,1.2))continue;const L=Math.atan2(-30-E,62-T);s.at(E,i(E,T),T,L),s.box(2.8,.8,1.2,"#b98552",0,0,0,.05);for(let y=0;y<4;y++){s.box(.62,.16,1.05,"#8c5b34",-1.02+y*.68,.8,0,.03);for(let b=0;b<9;b++)s.ball(.13,g[(x+y)%5],-1.2+y*.68+b%3*.18,.99+(b===4?.1:0),-.3+(b/3|0)*.3,1,1,1,6)}for(const y of[-1.35,1.35])s.tube([y,0,-.5],[y,2.5,-.5],.05,.05,"#fff2d8",5);cu(s,0,2.5,-.6,3.1,1.9,x%3===0?["#e8694a","#fff6e4"]:x%3===1?["#17365e","#fff6e4"]:["#7f9438","#fff6e4"]),Ve(E,T,1.4,.7,L)}const v=["#d9603f","#3b86a0","#f1dfbd","#7f9438","#e9b44c","#5b6f9c","#fffaf0"];let m=0;for(const x of si)for(let w=3;w<x.length-2;w+=3){if(e()<.55)continue;const E=x[w+1][0]-x[w][0],T=x[w+1][1]-x[w][1],L=Math.hypot(E,T)||1,y=e()<.5?1:-1,b=x[w][0]-T/L*4.85*y,R=x[w][1]+E/L*4.85*y;if(Ni(b,R)<4.6||Hr(b,R)<4||!Vr(b,R,2.4)||b<-120)continue;const N=Math.atan2(-T,E);s.at(b,i(b,R),R,N);const F=e()<.18;hu(s,v[e()*7|0],null,F),Ve(b,R,2,.85,N),m++}t.cars=m,pn(s,n);const d=Wn({vc:!1,map:Gv(),side:vn,flag:1}),M=new vi(2.4,1.7,14,4);M.translate(1.2,0,0),s=new Ye;const _=[];for(let x=-3;x<=3;x++)x&&_.push([62+x*5,-20.5]);_.push([-20,14],[4,14],[14,84],[30,84],[104,24]);for(const[x,w]of _){const E=i(x,w);s.at(x,E,w),s.lathe([[.22,0],[.2,.2],[.07,.35],[.05,8]],"#fffaf0",0,0,0,8),s.ball(.12,"#e9b44c",0,8.05,0);const T=new Oe(M,d);T.position.set(x+.05,E+7,w),T.rotation.y=-.3,n.add(T),Ve(x,w,.14,.14)}n.add(s.mesh(be.wall))}function Yv(n,t){const e=ye,i=(f,u)=>p=>{const g=1+f*Math.sin(p.x*7+u)*Math.sin(p.y*6+u*2)*Math.cos(p.z*7);p.multiplyScalar(g)},s={cypress(f){f.lathe([[.14,0],[.1,.7]],"#7a5236",0,0,0,6),f.lathe([[0,.4],[.55,.9],[.78,2],[.7,3.6],[.42,5.4],[.12,6.8],[0,7.1]],"#3f6637",0,0,0,9,1,1,0,.35);for(let u=0;u<9;u++)f.ball(.36,"#4a7540",Math.cos(u*2.3)*.5,1.2+u*.52,Math.sin(u*2.3)*.5,.8,1.5,.8,6)},olive(f){f.tube([0,0,0],[.25,1,0],.26,.17,"#8a6b4c",7),f.tube([.25,.95,0],[-.5,1.9,.2],.14,.08,"#8a6b4c",6),f.tube([.25,.95,0],[.9,1.9,-.2],.14,.08,"#8a6b4c",6);for(const[u,p,g,v]of[[-.6,2.2,.2,.9],[.8,2.3,-.2,1],[.1,2.9,.1,1.05],[.1,2.2,.8,.75],[.2,2.2,-.8,.78]])f.ball(v,p>2.7?"#a3b06a":"#8b9c57",u,p,g,1.1,.72,1.05,9,i(.16,u*9))},pine(f){f.tube([0,0,0],[.35,4,0],.24,.14,"#8f5b3c",7);for(const[u,p,g,v]of[[.4,4.7,0,1.7],[-.8,4.3,.4,1.15],[1.5,4.3,-.3,1.2],[.3,4.2,1.1,1.1],[.5,5.5,-.2,1.05]])f.ball(v,p>4.6?"#5d8a45":"#4b7539",u,p,g,1.15,.58,1.1,9,i(.14,u*7))},round(f){f.tube([0,0,0],[0,1.8,0],.2,.14,"#8f5b3c",7);for(const[u,p,g,v,m]of[[0,3.2,0,1.5,0],[-.9,2.7,.3,1,1],[.9,2.8,-.2,1.05,1],[.1,2.6,.9,.95,1],[-.1,4.1,-.1,.95,2]])f.ball(v,["#7c9a3e","#6a8936","#93ad4c"][m],u,p,g,1,.9,1,9,i(.13,u*8+1))},palm(f){for(let u=0;u<6;u++)f.lathe([[.24-u*.015,0],[.2-u*.015,.85]],"#a87d52",Math.sin(u*.3)*.35,u*.82,0,7);for(let u=0;u<11;u++){const p=u/11*6.283;f.sub(.35,4.9,0,p,1,0,0,g=>{for(let v=0;v<5;v++)g.sub(0,.75*Math.sin(v*.75+.4)-.1*v*v*.8,v*.55,0,1,.35*v-.5,0,m=>m.box(.42-v*.06,.06,.66,v%2?"#6f9440":"#5f8538",0,0,0,.02))})}},bush(f){for(const[u,p,g]of[[0,0,.62],[.5,.2,.45],[-.45,.1,.48],[.05,-.4,.42]])f.ball(g,"#7f9438",u,g*.62,p,1,.85,1,7,i(.18,u*9))}},r={cypress:[],olive:[],pine:[],round:[],palm:[],bush:[]},a=(f,u,p,g)=>{const v=f==="bush"?.6:1.3;Ni(u,p)<6.4||Hr(u,p)<1.2||!Vr(u,p,v)||u<-143||(r[f].push([u,p,g]),f!=="bush"&&Ve(u,p,.3,.3))};for(let f=0;f<1250;f++){const u=-140+t()*345,p=-215+t()*345,g=Math.hypot(u-152,p+104),v=Math.hypot(u+14,p+166),d=Ni(u,p)<22;let M;g<62?M=t()<.75?"olive":"bush":v<65?M=t()<.55?"pine":t()<.5?"cypress":"bush":u<-108?M=t()<.6?"palm":"bush":p<-52?M=t()<.45?"olive":t()<.5?"pine":"bush":M=d?t()<.4?"cypress":t()<.6?"round":"bush":t()<.45?"pine":t()<.5?"round":"bush",!(!d&&t()<.45)&&a(M,u,p,.8+t()*.5)}for(const f of[-1,1])for(let u=0;u<5;u++)a("cypress",62+f*24,-46+u*7,1.1);for(let f=0;f<4;f++)a("cypress",8+f*9.4,99,1);const o=new le,c=new pi,l=new I(0,1,0),h=new kt;for(const f in r){const u=r[f];if(!u.length)continue;const p=new Ye;p.grad=.24,rs.q=.72,s[f](p),rs.q=1;const g=p.mesh(be.tree).geometry,v=new Map;for(const m of u){const d=Math.floor(m[0]/120)+","+Math.floor(m[1]/120);v.has(d)?v.get(d).push(m):v.set(d,[m])}for(const m of v.values()){const d=new pr(g,be.tree,m.length);m.forEach((M,_)=>{c.setFromAxisAngle(l,M[0]*7);const x=M[2];o.compose(new I(M[0],e(M[0],M[1])-.08,M[1]),c,new I(x,x*(.9+(M[0]*13%1+1)%1*.25),x)),d.setMatrixAt(_,o),h.setHSL(.13,.25,.86+(M[1]*7%1+1)%1*.14),d.setColorAt(_,h)}),d.castShadow=!0,d.receiveShadow=!0,d.computeBoundingSphere(),n.add(d)}}}const Va=[[5.5,1.35,.03,"#ffb48a","#4a5590","#f2a884","#3a5490","#d58d8c",.0052,.75,"#ff9a62"],[6.6,1.25,.17,"#ffd9ac","#5968a6","#f9c79d","#5a86b8","#f3b697",.0046,.12,"#ffd08a"],[9,.9,.55,"#fff0d2","#5e77ae","#f6e0bd","#3f8fc4","#a9d3dc",.0032,0,"#fff2cf"],[13,.1,1,"#fff6e2","#6a84b4","#f4e8cc","#2f86c2","#9fd0dd",.0028,0,"#fffbe8"],[16.6,-.85,.5,"#ffe6b8","#5f6fae","#f7d9ac","#3c83b8","#c7d6c8",.0032,0,"#ffedbb"],[18.4,-1.35,.15,"#ffb877","#5a4f95","#f59d6d","#3c4f92","#ee8f73",.0044,.3,"#ffb45e"],[19.6,-1.5,.03,"#e08a86","#363f80","#a8607f","#1d2a5e","#8b5284",.005,.85,"#ff7a55"],[21,-.7,.7,"#8fb0ea","#1d2b5c","#2e4478","#0c1736","#1f3363",.0044,1,"#e8efff"],[24.5,-.3,.8,"#86a8e6","#1a2756","#283c6e","#0a132e","#1b2d5a",.0044,1,"#e8efff"]],Zv=new kt,jv=new kt;function Kv(n){const t={top:{value:new kt},mid:{value:new kt},haze:de.uHaze,sd:{value:new I},sc:{value:new kt},n:de.uNight,t:de.uTime,ray:{value:1}},e=new Oe(new zi(700,40,24),new Yn({side:_n,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,haze,sd,sc;uniform float n,t,ray;float h(vec2 p){return fract(sin(dot(mod(p+.5,289.),vec2(12.9898,78.233)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return nn(p)*.55+nn(p*2.1+3.)*.28+nn(p*4.3+7.)*.17;}
 void main(){vec3 v=normalize(d);float y=max(0.,v.y);float k=y;float s=dot(v,sd);float az=atan(v.x,v.z);
  float g=smoothstep(0.,.28,k);vec3 c=mix(haze,mid,g);c=mix(c,top,smoothstep(.12,.75,k));
  vec3 e=normalize(cross(sd,vec3(0,1,0))),w=cross(e,sd);float a=atan(dot(v,w),dot(v,e));float wedge=step(.5,fract(a/6.2832*18.+t*.004));float fall=smoothstep(.1,.98,s);c=mix(c,mix(c,sc,.34),wedge*fall*ray*(1.-n));
  float R=n>.6?.99955:.9984;c=mix(c,sc,smoothstep(.93,1.,s)*.45*(1.-n*.7));
  vec2 q=vec2(az*3.2+t*.006,log(1.+y*6.)*3.4);float f=fb(q*vec2(.9,1.5));float cl=smoothstep(.02,.10,y)*(1.-smoothstep(.55,.9,y));float m1=smoothstep(.555,.565,f)*cl,m2=smoothstep(.60,.61,fb(q*vec2(.9,1.5)+vec2(0.,-.10)))*cl;
  vec3 cc=mix(mix(mid,vec3(1.,.97,.9),.62-n*.5),sc,.25*(1.-n));c=mix(c,cc,m1*(.8-n*.45));c=mix(c,mix(cc,haze,.5),m2*.65*(1.-n));
  float disc=smoothstep(R-.00012,R+.00012,s);c=mix(c,sc*1.25,disc*(1.-m1*.5));
  if(n>.3){vec2 sp=v.xz/(abs(v.y)+.35)*46.;vec2 id=floor(sp);float r=h(id);vec2 o=fract(sp)-.5;c+=vec3(.9,.95,1.)*step(.955,r)*smoothstep(.16*r,.0,length(o-(vec2(h(id+3.),h(id+7.))-.5)*.6))*(n-.3)*1.3*smoothstep(.05,.3,y)*(.7+.3*sin(t*2.+r*90.));}
  if(v.y<0.)c=haze;gl_FragColor=vec4(c,1.);}`}));e.frustumCulled=!1,e.renderOrder=-5,n.add(e);const i=new Jp("#ffffff",Math.PI);return i.castShadow=!0,n.add(i,i.target),{mesh:e,sun:i,u:t,at(s){s=Math.max(5.5,Math.min(24.5,s));let r=0;for(;r<Va.length-2&&Va[r+1][0]<s;)r++;const a=Va[r],o=Va[r+1],c=(s-a[0])/(o[0]-a[0]),l=c*c*(3-2*c),h=(v,m)=>v+(m-v)*l,f=(v,m)=>v.copy(Zv.set(a[m])).lerp(jv.set(o[m]),l),u=h(a[1],o[1]),p=h(a[2],o[2]);t.sd.value.set(Math.sin(u)*Math.cos(p),Math.sin(p),Math.cos(u)*Math.cos(p)*.8+.05).normalize(),f(de.uLit.value,3),f(de.uShade.value,4),f(de.uHaze.value,5),f(t.top.value,6),f(t.mid.value,7),de.uHazeD.value=h(a[8],o[8]),de.uNight.value=h(a[9],o[9]),f(t.sc.value,10);const g=Math.max(p,.27);de.uSun.value.set(Math.sin(u)*Math.cos(g),Math.sin(g),Math.cos(u)*Math.cos(g)*.8+.05).normalize(),t.ray.value=1-Math.min(1,Math.abs(p-.12)*.9)}}}function Jv(n){const t=/[?&]fx=(\d)/.exec(location.search);let e=t?+t[1]:2,i=!!t;const s=new Fc(-1,1,1,-1,0,1),r=new $f,a=new Oe(new vi(2,2));a.frustumCulled=!1,r.add(a);const o="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",c=(T,L)=>new Yn({vertexShader:o,fragmentShader:"varying vec2 v;"+T,uniforms:L,depthTest:!1,depthWrite:!1}),l=c("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(texture2D(t,v+px*vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)).rgb,vec3(5.));c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.92,1.35,l),1.);}",{t:{value:null},px:{value:new ht}}),h=c("uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.3162;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new ht}}),f=c(`uniform sampler2D t,z,b0,b1,b2;uniform vec2 px,nf;uniform float edge,time,flash,dim,alarm;uniform vec3 inkC;float L(float d){return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec3 c=texture2D(t,v).rgb;if(edge>0.){float a=L(texture2D(z,v).r),l=L(texture2D(z,v+vec2(px.x,0.)).r),r=L(texture2D(z,v-vec2(px.x,0.)).r),u=L(texture2D(z,v+vec2(0.,px.y)).r),d=L(texture2D(z,v-vec2(0.,px.y)).r);float e=max(abs(l+r-2.*a),abs(u+d-2.*a))/a;float k=smoothstep(.022,.085,e)*(1.-smoothstep(45.,150.,a));c=mix(c,inkC,k*edge);}
 c+=(texture2D(b0,v).rgb*.45+texture2D(b1,v).rgb*.6+texture2D(b2,v).rgb*.7)*.42;
 c=c/(1.+max(vec3(0.),c-.82)*.55);gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 vec3 g=gl_FragColor.rgb;g=mix(g,g*g*(3.-2.*g),.16);float lu=dot(g,vec3(.3,.59,.11));g=mix(vec3(lu),g,1.10);vec2 w=v-.5;g=mix(g,g*vec3(.78,.80,.92),smoothstep(.16,.62,dot(w,w)*1.5));g*=1.-dim;g=mix(g,vec3(.75,.12,.08),alarm*smoothstep(.1,.5,dot(w,w)));g+=flash*vec3(.0,.55,.75);g+=(h(floor(gl_FragCoord.xy)+fract(time)*61.)-.5)*.028;gl_FragColor=vec4(g,1.);}`,{t:{value:null},z:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},px:{value:new ht},nf:{value:new ht(.2,900)},edge:{value:.8},time:{value:0},flash:{value:0},dim:{value:0},alarm:{value:0},inkC:{value:new kt("#0b1733")}});let u=0,p=0,g,v=[];const m=new ht,d=()=>{if(n.getDrawingBufferSize(m),!(m.x===u&&m.y===p&&g)){u=m.x,p=m.y,g&&(g.depthTexture.dispose(),g.dispose(),v.forEach(T=>T.dispose())),g=new Oi(u,p,{type:is,samples:e>1?4:0}),g.depthTexture=new Lc(u,p,ns),v=[];for(let T=0;T<3;T++){const L=4<<T;for(let y=0;y<2;y++)v.push(new Oi(u/L|0,p/L|0,{type:is,depthBuffer:!1}))}}},M=(T,L)=>{a.material=T,n.setRenderTarget(L),n.render(r,s)};let _=0,x=0,w=0;const E={u:f.uniforms,get tier(){return e},onTier:null,render(T,L){const y=performance.now(),b=y-w;if(w=y,!i&&b<250&&!document.hidden&&(_+=b,++x>=100)){const F=_/x;_=x=0,F>25&&e>0&&(e--,g&&(g.dispose(),g=null),E.onTier&&E.onTier(e))}if(e===0){n.setRenderTarget(null),n.render(T,L);return}d(),n.setRenderTarget(g),n.render(T,L);const R=n.shadowMap.autoUpdate;n.shadowMap.needsUpdate,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,l.uniforms.t.value=g.texture,l.uniforms.px.value.set(1.6/u,1.6/p),M(l,v[0]);for(let F=0;F<3;F++){const H=v[F*2],V=v[F*2+1];h.uniforms.t.value=F?v[F*2-2].texture:H.texture,h.uniforms.d.value.set(1.3/H.width,0),M(h,V),h.uniforms.t.value=V.texture,h.uniforms.d.value.set(0,1.3/H.height),M(h,H)}const N=f.uniforms;N.t.value=g.texture,N.z.value=g.depthTexture,N.b0.value=v[0].texture,N.b1.value=v[2].texture,N.b2.value=v[4].texture,N.px.value.set(1.15/u,1.15/p),N.nf.value.set(L.near,L.far),N.edge.value=e>1?.82:.6,N.time.value=y/1e3%60,M(f,null),n.shadowMap.autoUpdate=R}};return E}const xo=["#f0c49a","#e2ab7c","#c98d5e","#a56f48","#f6d3b0","#8a5a3a"],Qv=(n,t,e)=>(e=Math.min(1,Math.max(0,(e-n)/(t-n))),e*e*(3-2*e)),tx=n=>t=>{const e=Qv(.02,-.15,t.y);t.x*=1-(n?.34:.24)*e,t.z*=1-.1*e,t.y<-.09&&t.z>.03&&(t.z+=.012),t.z>.06&&Math.abs(t.y-.02)<.05&&(t.z-=.008)};function ex(n,t,e,i,s=26,r=.94,a=1.12,o=1,c=0){const l=new zi(t,s,s*.75|0),h=l.attributes.position,f=new I;for(let u=0;u<h.count;u++){f.fromBufferAttribute(h,u);const p=f.clone().divideScalar(t),g=i(p);f.multiplyScalar(g?g===!0?1:g:.64),h.setXYZ(u,f.x*r,f.y*a+c,f.z*o)}l.computeVertexNormals(),n.add(l,e,0,.12)}function fu(n,t,e){const i=e?72:26,s=(l,h,f,u,p,...g)=>ex(l,h,f,u,e?i:p,...g),r=t.f,a=t.skin||xo[0],o=t.hairC||"#2c2230";n.ball(.15,a,0,0,0,.92,1.12,.98,e?26:12,tx(r)),n.tube([0,-.24,-.015],[0,-.09,-.02],r?.052:.062,r?.052:.064,a,10);for(const l of[-1,1])n.ball(.034,a,l*.139,-.005,-.012,.5,1.15,.8,8);n.ball(.026,a,0,-.022,.152,.8,1.05,.95,10),n.ball(.017,a,0,.022,.146,.75,2,.7,8);const c=t.hair||"short";if(c==="short"&&s(n,.163,o,l=>l.y>.46+(l.z>.2?.1:0)||l.z<.12&&l.y>-.25||Math.abs(l.x)>.8&&l.y>-.05&&l.z<.35),c==="side"&&s(n,.158,o,l=>l.z<.1&&l.y>-.3&&l.y<.55||Math.abs(l.x)>.78&&l.y>-.08&&l.y<.45&&l.z<.3),c==="swept"&&(s(n,.168,o,l=>l.y>.42+(l.x>0?.12:-.02)&&(l.z>0?1.05+.05*l.x:1.02)||l.z<.12&&l.y>-.3),n.ball(.075,o,-.045,.135,.085,1.35,.6,1,12)),c==="bob"){s(n,.176,o,l=>l.y>.5+(l.z>.3?.02:0)||l.z<.28&&l.y>-.75||Math.abs(l.x)>.74&&l.y>-.8&&l.z<.5,30,.98,1.16);for(const l of[-1,1])n.ball(.07,o,l*.125,-.11,0,.62,1.35,1,12)}if(c==="long"){s(n,.174,o,l=>l.y>.5||l.z<.25||Math.abs(l.x)>.76&&l.z<.5,30,.98,1.14),n.lathe([[.06,-.42],[.13,-.34],[.155,-.16],[.13,0]],o,0,0,-.05,14,1,.6);for(const l of[-1,1])n.ball(.062,o,l*.128,-.17,.035,.65,2.3,.85,12)}if(c==="curly"){const l=Sr(7);s(n,.165,o,h=>h.y>.45||h.z<.15);for(let h=0;h<(e?46:16);h++){const f=l()*6.283,u=l()*1.5-.55,p=Math.sqrt(Math.max(0,1-Math.min(1,u*u))),g=Math.cos(f)*p,v=Math.sin(f)*p;v>.35&&u<.42||n.ball(.045+l()*.02,o,g*.165,u*.17,v*.16-.012,1,1,1,7)}if(r)for(let h=0;h<(e?26:8);h++){const f=Math.PI+l()*Math.PI;n.ball(.05,o,Math.cos(f)*.14,-.14-l()*.13,Math.sin(f)*.09-.01,1,1,1,7)}}if(c==="bun"&&(s(n,.163,o,l=>l.y>.48||l.z<.18&&l.y>-.35),n.ball(.072,o,0,.09,-.17,1,1,.9,12)),c==="pony"&&(s(n,.164,o,l=>l.y>.46||l.z<.18&&l.y>-.3),n.tube([0,.07,-.15],[0,-.24,-.23],.055,.022,o,9),n.ball(.028,"#e8694a",0,.075,-.158)),c==="hijab"){const l=t.hijab||"#7a4f7f";s(n,.181,l,h=>h.y>.52||h.z<.42||Math.abs(h.x)>.66||h.y<-.82,32,.98,1.14),n.lathe([[.2,-.34],[.19,-.27],[.125,-.17],[.11,-.12]],l,0,0,.005,16,1,.8)}if(t.beard&&s(n,.158,t.beardC||o,l=>{const h=Math.abs(l.x);return l.z>-.3&&l.y<-.44+.46*Math.pow(Math.min(1,h/.82),3)&&!(l.z>.4&&(h/.33)**2+((l.y+.5)/.1)**2<1)},30,.8,1.12,1),t.stache)for(const l of[-1,1])n.ball(.03,t.beardC||o,l*.022,-.062,.146,1.15,.42,.5,8);if(t.kippah){const l=new zi(.169,18,6,0,6.3,0,.62);l.scale(.96,1.14,1),l.rotateX(-.42),n.add(l,t.kippah)}if(t.cap){const l=new zi(.175,18,8,0,6.3,0,1.35);l.scale(.98,1.05,1.02),l.translate(0,.01,0),n.add(l,t.cap),n.box(.2,.02,.13,t.cap,0,.045,.19,.008)}if(t.glasses){const l=t.glasses===!0?"#22304a":t.glasses;for(const h of[-1,1]){const f=new go(.036,.006,6,18);f.scale(1.1,.9,1),f.translate(h*.054,.025,.153),n.add(f,l),n.tube([h*.09,.03,.145],[h*.138,.02,0],.005,.005,l,4)}n.tube([-.016,.03,.158],[.016,.03,.158],.005,.005,l,4)}if(t.shades)for(const l of[-1,1])n.box(.078,.045,.02,"#141d30",l*.05,.005,.143,.012);if(t.shades&&n.tube([-.14,.03,0],[.14,.03,0],.004,.004,"#141d30",4),!e&&!t.shades){for(const l of[-1,1])n.ball(.016,"#1c2236",l*.053,.022,.137,1,1.25,.6,6),n.box(.05,.012,.012,o,l*.053,.055,.14,.004);n.box(.05,.011,.012,"#9c4a3c",0,-.085,.133,.004)}}function uu(n,t){const e=t.build||1,i=t.f,s=t.top||"#28405f",r=t.pants||"#22304a",a=t.skin||xo[0];for(const m of[1,-1]){const d=m>0?1:2;n.limb=[d,.88,.47,0];const M=t.skirt?t.leg||"#3a2f3f":r;t.robe?n.limb=[d,.88,.47,1]:(n.tube([m*.088*e,.92,0],[m*.092*e,.47,.005],t.skirt?.062:.08*e,t.skirt?.05:.072,M,9),n.limb=[d,.88,.47,1],n.ball(t.skirt?.05:.072,M,m*.092*e,.47,.005,1,1,1,8),n.tube([m*.092*e,.47,.005],[m*.096*e,.075,-.005],t.skirt?.048:.07,t.skirt?.032:.058,M,9)),n.ball(.062,t.shoes||"#1b2338",m*.097*e,.045,.045,.85,.62,1.9,9)}n.limb=[0,0,0,0];const o=i?.9:1.02;t.skirt&&n.lathe([[.235,t.skirt],[.225,t.skirt+.02],[.19*e,.8],[.172*e,.95],[.15*e,1.04]],t.skirtC||s,0,0,0,18,1,.78),t.robe&&n.lathe([[.27,.1],[.26,.12],[.215,.7],[.18*e,1.02]],t.skirtC||s,0,0,0,18,1,.8),!t.skirt&&!t.robe&&n.lathe([[.001,.735],[.09,.745],[.14*e*o,.79],[.155*e*o,.84],[.13*e*o,.93]],r,0,0,0,20,1,.72);const c=t.belly||0,l=[[0,.84],[.168*e*o,.85],[.176*e*o,.92],[(i?.142:.168)*e+c,1.05],[(i?.158:.183)*e+c*.6,1.17],[(i?.18:.208)*e*o,1.29],[(i?.172:.202)*e*o,1.375],[(i?.135:.155)*e,1.425],[.085,1.46],[.062,1.49],[.058,1.53]];n.lathe(l,s,0,0,0,24,1,.7);const h=m=>{for(let d=1;d<l.length;d++)if(m<=l[d][1]){const M=(m-l[d-1][1])/(l[d][1]-l[d-1][1]);return l[d-1][0]+(l[d][0]-l[d-1][0])*M}return .058},f=(m,d)=>.7*Math.sqrt(Math.max(1e-5,h(d)**2-m*m)),u=m=>f(0,m),p=(m,d,M,_,x,w,E=12)=>{const T=[],L=[];for(let R=0;R<=E;R++){const N=R/E,F=m+(d-m)*N,H=M(N),V=_(N);for(let G=0;G<=5;G++){const tt=H+(V-H)*G/5,$=Math.max(-h(F)*.96,Math.min(h(F)*.96,tt));T.push($,F,f($,F)+x)}}for(let R=0;R<E;R++)for(let N=0;N<5;N++){const F=R*6+N;L.push(F,F+5+1,F+1,F+1,F+5+1,F+5+2)}const b=new Ze;b.setAttribute("position",new te(T,3)),b.setIndex(L),b.computeVertexNormals(),n.add(b,w,0,.02)};if(t.shirt){p(1.505,1.09,d=>-.052*(1-d)-.004,d=>.052*(1-d)+.004,.006,t.shirt),t.tie&&(p(1.475,1.445,d=>-.018+.004*d,d=>.018-.004*d,.016,t.tie,2),p(1.445,1.1,d=>-.012-.014*Math.min(1,d*1.1),d=>.012+.014*Math.min(1,d*1.1),.012,t.tie,8));const m=t.lapel||"#"+new kt(s).multiplyScalar(.62).getHexString();for(const d of[-1,1]){const M=x=>d*(.056*(1-x)+.002),_=x=>d*((x<.3?.075+.075*x:.066+.045*(1-x))*(1-x*.55)+.012*(1-x));d>0?p(1.49,1.085,M,_,.011,m,16):p(1.49,1.085,_,M,.011,m,16),p(1.525,1.47,d>0?(x=>.008+.004*x):(x=>-.056-.012*x),d>0?(x=>.056+.012*x):(x=>-.008-.004*x),.013,t.shirt,3)}for(const d of[1.045,.98])n.ball(.0085,"#f3e2c2",0,d,u(d)+.004,1,1,.5,6);p(1.085,.86,d=>-.001,d=>.003,.003,m,4),p(1.27,1.25,d=>-.12,d=>-.075,.005,m,2)}const g=(m,d=.78)=>"#"+new kt(m).multiplyScalar(d).getHexString();if(t.shirt)for(const m of[-1,1])p(1.045,1.012,m>0?(d=>.085):(d=>-.15),m>0?(d=>.15):(d=>-.085),.007,g(s),2);else{const m=.176*e*o;t.vest||n.lathe([[m+.008,.84],[m+.016,.85],[m+.016,.885],[m+.004,.9]],g(s),0,0,0,24,1,.77),!t.collar&&!t.scarf&&t.hair!=="hijab"&&n.lathe([[.098,1.452],[.088,1.474],[.07,1.486]],g(s),0,0,.004,18,1,.8)}if(t.pin&&n.ball(.012,t.pin,-.088,1.36,f(.088,1.36)+.012,1,1,.5,8),t.bag){for(const m of[-1,1])p(1.43,1,m>0?(d=>.088+.02*d):(d=>-.128-.012*d),m>0?(d=>.128+.012*d):(d=>-.088-.02*d),.012,t.bag,10);n.box(.27,.36,.13,t.bag,0,1.02,-.19,.045),n.box(.19,.15,.05,g(t.bag),0,1.05,-.27,.02),p(1.27,1.2,m=>-.07,m=>.07,.006,"#fff6e4",2),p(1.253,1.217,m=>-.052,m=>.052,.009,t.bag,2)}if(t.collar)for(const m of[-1,1])p(1.52,1.45,m>0?(d=>.004+.012*d):(d=>-.055-.03*d),m>0?(d=>.055+.03*d):(d=>-.004-.012*d),.014,t.collar,3);if(t.ranks)for(const m of[-1,1])n.box(.085,.016,.055,"#d9c27a",m*.15,1.43,0,.004);if(t.badge&&n.box(.05,.035,.012,t.badge,.085,1.27,f(.085,1.27),.004),t.scarf&&n.lathe([[.105,1.41],[.125,1.44],[.105,1.5],[.075,1.5]],t.scarf,0,0,.004,14,1,.85),t.vest){const m=(d,M,_)=>{const x=[];for(let w=0;w<=14;w++){const E=d+(M-d)*w/14;x.push([h(E)+_,E])}return x};n.lathe(m(.875,1.44,.015),t.vest,0,0,0,28,1,.76),n.lathe([[.17*e*o,.845],...m(.85,.91,.024)],g(t.vest),0,0,0,28,1,.8),p(1.462,1.27,d=>-.062*(1-d)-.001,d=>.062*(1-d)+.001,.03,s,10);for(const d of[-1,1]){const M=x=>d*(.06*(1-x)),_=x=>d*(.06*(1-x)+.014);d>0?p(1.462,1.255,M,_,.033,g(t.vest),10):p(1.462,1.255,_,M,.033,g(t.vest),10)}if(t.knit)for(const d of[1.1,1.16])n.lathe(m(d,d+.018,.0175),"#e9d6b4",0,0,0,28,1,.765);else n.lathe(m(1.06,1.11,.019),"#fff6e4",0,0,0,28,1,.77)}const v=(i?.166:.196)*e;for(const m of[1,-1]){const d=m>0?3:4,M=n.grad;n.grad=0,n.limb=[d,1.375,1.1,0];const _=t.sleeve==="short"?a:s;n.ball(.066*e,s,m*v*.96,1.358,0,1.05,.98,.98,12),n.tube([m*v,1.38,0],[m*(v+.022),1.1,0],.062*e,.052*e,s,9),n.limb=[d,1.375,1.1,1],n.ball(.052*e,_,m*(v+.022),1.1,0,1,1,1,8),n.tube([m*(v+.022),1.1,0],[m*(v+.016),.86,.012],.05*e,.038*e,_,9),t.shirt&&!t.sleeve&&n.tube([m*(v+.016),.872,.011],[m*(v+.016),.848,.012],.04,.04,t.shirt,8),t.sleeve==="short"?n.tube([m*(v+.0195),1.15,0],[m*(v+.0225),1.105,0],.062*e,.061*e,g(s),12):t.shirt||n.tube([m*(v+.0165),.89,.0105],[m*(v+.016),.852,.012],.045*e,.043*e,g(s),10);{const x=m*(v+.014);if(n.ball(.036,a,x,.808,.018,.56,1.15,.98,10),rs.q===1){for(let w=0;w<4;w++){const E=-.009+w*.0165,T=[.05,.06,.063,.055][w],L=.778;n.tube([x,L,E],[x-m*.004,L-T*.5,E+.002],.0088,.0095,a,6),n.tube([x-m*.004,L-T*.5,E+.002],[x-m*.015,L-T,E+.005],.0072,.0088,a,6),n.ball(.0074,a,x-m*.015,L-T,E+.005,1,1,1,6)}n.tube([x-m*.006,.818,.044],[x-m*.012,.786,.063],.0105,.0125,a,6),n.tube([x-m*.012,.786,.063],[x-m*.017,.762,.066],.0088,.0105,a,6),n.ball(.009,a,x-m*.017,.761,.066,1,1,1,6)}else n.ball(.03,a,x,.765,.018,.5,1.2,1,6)}n.grad=M,m<0&&t.phone&&n.box(.055,.105,.012,"#141d30",m*(v+.012),.73,.045,.006)}n.limb=[0,0,0,0]}class Hc{constructor(t){this.s=t;const e=this.g=new Dn;e.scale.setScalar(t.h||1),this.u={anim:{value:new xe(0,0,Math.random()*9,0)},pose:{value:new xe(0,0,0,0)}};const i="outgoingLight+=alb*uNight*.42*(.35+.65*max(0.,dot(normal,normalize(vViewPosition))));",s=Wn({limbs:1,u:this.u,after:i});s.customProgramCacheKey=()=>"actor";const r=be.face||(be.face=Wn({after:"outgoingLight=max(outgoingLight,alb*vec3(.80,.66,.66)*(1.-uNight*.55));"+i}));let a=new Ye;a.grad=.07,uu(a,t);const o=a.mesh(s);o.frustumCulled=!1,e.add(o);const c=this.head=new Dn;c.position.y=1.665,c.scale.setScalar(t.hs||1.12),e.add(c),a=new Ye,a.grad=.07,fu(a,t,!0);const l=a.mesh(r);if(c.add(l),this.eyes=[],this.brows=[],!t.shades)for(const v of[-1,1]){const m=new Dn;m.position.set(v*.053,.022,.126);const d=new Ye;d.grad=0,d.ball(.0235,"#fffaf2",0,0,0,1.18,.92,.72,14),d.ball(.0125,t.eye||"#3b2a22",0,-.001,.0125,1,1.05,.55,12),d.ball(.0065,"#0f1220",0,-.001,.0178,1,1,.5,8),d.ball(.0032,"#ffffff",.004,.0045,.0205,1,1,.4,6);const M=d.mesh(r,!1);m.add(M);const _=new Ye;_.grad=0;const x=new zi(.0252,16,8,0,6.3,0,1.35);x.scale(1.2,.98,.8),_.add(x,t.skin||xo[0]);const w=_.mesh(be.wall,!1);w.rotation.x=-.15,m.add(w);const E=new Ye;if(E.grad=0,t.f){const b=new go(.0275,.0028,5,14,2.3);b.rotateZ(.42),b.translate(0,5e-4,.0085),E.add(b,"#1d1622");const R=E.mesh(be.wall,!1);m.add(R)}c.add(m),this.eyes.push({e:m,lid:w});const T=new Ye;T.grad=0;const L=t.browC||t.hairC||"#2c2230";T.tube([-v*.026,0,.006],[0,.007,.012],.0065,.0085,L,6),T.tube([0,.007,.012],[v*.03,-.002,-.006],.0085,.004,L,6);const y=T.mesh(be.wall,!1);y.position.set(v*.054,.064,.138),c.add(y),this.brows.push([y,v])}this.mouth=new Dn,this.mouth.position.set(0,-.083,.1385),c.add(this.mouth);const h=t.lip||(t.f?"#c4584c":"#a85f4b");this.lipG=new Ze;const f=13,u=[];for(let v=0;v<f-1;v++)u.push(v*2,v*2+1,v*2+2,v*2+1,v*2+3,v*2+2);this.lipG.setIndex(u),this.lipG.setAttribute("position",new te(new Float32Array(f*6),3)),this.lipG.setAttribute("normal",new te(Array.from({length:f*6},(v,m)=>m%3===2?1:0),3));const p=new Oe(this.lipG,Wn({vc:!1,albedo:`diffuseColor.rgb=vec3(${new kt(h).toArray().map(v=>v.toFixed(3))});`,side:vn}));this.lipG.boundingSphere=new ss(new I,1),this.mouth.add(p),this.inG=this.lipG.clone();const g=new Oe(this.inG,Wn({vc:!1,albedo:"diffuseColor.rgb=mix(vec3(.10,.03,.05),vec3(.95,.92,.86),step(.55,fract(0.)));",side:vn}));g.position.z=.0012,this.inG.boundingSphere=new ss(new I,1),this.mouth.add(g),this.t=Math.random()*9,this.mood="calm",this.cur={smile:0,brow:0,tilt:0,wide:0},this.talk=0,this.blink=2,this.look=0,this.ges=0,this.face(),e.traverse(v=>{v.isMesh&&(v.receiveShadow=!0)})}face(){const t=this.op||0,e=this.cur.smile,i=this.lipG.attributes.position,s=this.inG.attributes.position,r=.032+.006*Math.max(0,e)-.004*t;for(let a=0;a<13;a++){const o=a/6-1,c=1-o*o,l=o*r,h=-e*.012*c+e*.004,f=-o*o*.012,u=t*.017*c;i.setXYZ(a*2,l,h+u*.35+.0058*c+8e-4,f),i.setXYZ(a*2+1,l,h-u-.0062*c-8e-4,f+.001),s.setXYZ(a*2,l*.86,h+u*.35+4e-4,f),s.setXYZ(a*2+1,l*.86,h-u-4e-4,f)}i.needsUpdate=s.needsUpdate=!0}set(t){this.mood=t||"calm"}say(t){this.talk=t,this.ges=Math.random()}tick(t){const e=this.t+=t,i=this.mood,s={calm:[.15,0,0,0],happy:[1,.35,.1,0],angry:[-.8,-1,-.3,0],worried:[-.6,.9,.15,1],sly:[.6,-.35,.5,0],sad:[-.9,.8,0,.3],firm:[-.2,-.5,0,0],surprised:[-.05,.9,0,.55]}[i]||[0,0,0,0],r=this.cur,a=1-Math.exp(-t*7);r.smile+=(s[0]-r.smile)*a,r.brow+=(s[1]-r.brow)*a,r.tilt+=(s[2]-r.tilt)*a,r.wide+=(s[3]-r.wide)*a,this.talk=Math.max(0,this.talk-t);const o=this.talk>0;this.op=o?Math.min(.7,Math.max(0,Math.sin(e*17)*.4+Math.sin(e*11.3)*.35+.22)):(this.op||0)*.7,this.close&&this.face(),this.blink-=t,this.blink<-.13&&(this.blink=1.6+Math.random()*3.4);const c=this.blink<0?1:0;for(const u of this.eyes)u.lid.rotation.x+=((c?1.35:-.52+(i==="angry"?.2:i==="firm"?.08:0)-r.wide*.35)-u.lid.rotation.x)*(c?.7:.5);for(const[u,p]of this.brows)u.position.y=.064+Math.max(0,r.brow)*.012-Math.max(0,-r.brow)*.007+(o?Math.sin(e*3.1)*.002:0),u.rotation.z=i==="worried"||i==="sad"?-p*.32*Math.abs(r.brow):r.brow<0?p*.26*-r.brow:p*.05;const l=this.head;l.rotation.z=r.tilt*.14+Math.sin(e*.9)*.012,l.rotation.x=(o?Math.sin(e*4.3)*.035:0)+Math.sin(e*.7)*.015+(i==="sad"?.14:0),l.rotation.y+=((this.look||0)+Math.sin(e*.53)*.05-l.rotation.y)*a;const h=this.u.pose.value,f=o?.5+.5*Math.sin(e*2.1+this.ges*6):0;if(!this.lock){h.y+=((o&&this.ges>.25?.5+f*.35:.04)-h.y)*a,h.z+=((o&&this.ges>.25?1.05+f*.4:.12)-h.z)*a;const u=o&&this.ges>.6?.45+.3*Math.sin(e*2.7):0;h.x+=(u-h.x)*a}}}class nx{constructor(t,e){this.a=e;const i=Sr(5),s=[],r=["#d9603f","#3b86a0","#f1dfbd","#7f9438","#e9b44c","#8b5a86","#5b6f9c","#f4efe2"],a=["short","long","bob","curly","side","bun","pony","hijab","short","curly","short","long"];for(let h=0;h<12;h++){const f=[0,1,1,0,0,1,1,1,0,1,0,1][h];s.push({f,hair:a[h],hairC:["#2c2230","#5a3423","#8c4a2c","#20242e","#c9c4bb","#3b2a2a","#a8743c","#2c2230","#6e4b32","#241c28","#8f8f8c","#c79a5b"][h],skin:xo[(h*2+1)%5],top:r[h%8],pants:["#28405f","#4b4038","#22304a","#6a7a94"][h%4],skirt:f&&h%3===1?.45:0,skirtC:r[(h+3)%8],hijab:"#3f7d8f",kippah:h===8?"#f4efe2":h===10?"#20242e":0,beard:h===3||h===10,belly:h===4?.05:0,glasses:h===4||h===9,cap:h===0?"#28405f":0,phone:1,shirt:h===10?"#f4efe2":0,sleeve:h%3===0?"short":0,shoes:["#f4efe2","#22304a"][h%2]})}const o=Math.ceil(e.length/12)+8,c=h=>s.map(f=>{rs.q=h;const u=new Ye;u.grad=.07,uu(u,f),u.sub(0,1.665,0,0,1.1,0,0,m=>fu(m,f,!1)),rs.q=1;const p=u.mesh(be.crowd).geometry,g=new pr(p,be.crowd,o),v=new ic(new Float32Array(o*4),4);return v.setUsage(ch),g.instanceMatrix.setUsage(ch),p.setAttribute("anim",v),g.castShadow=h===1,g.receiveShadow=!0,g.frustumCulled=!1,g.an=v,t.add(g),g});this.hi=c(1),this.lo=c(.4);const l=[0,1,2,5,6,7,8,9,11];e.forEach((h,f)=>{if(h.k==="demo"){let u=-1;const p=h.idx*4%9;for(let g=0;g<9;g++){const v=l[(g+p)%9];let m=1e9;for(let d=0;d<f;d++)e[d].k==="demo"&&e[d].l===v&&(m=Math.min(m,Math.abs(e[d].x-h.x)+.3*Math.abs(e[d].z-h.z)));m>u&&(u=m,h.l=v)}}else h.l=f%12;h.sd=(f/12|0)*1.7,h.h=.93+i()*.13,h.ph=i()*9,h.phone=0}),this.o=new rn,this.near=17,this.f=new I}tick(t,e,i){const s=this.o,r=this.f;i.getWorldDirection(r);for(const a of this.hi)a.count=0;for(const a of this.lo)a.count=0;for(const a of this.a){a.phone+=((a.reading>0?1:a.arms||0)-a.phone)*Math.min(1,t*6),a.reading=Math.max(0,(a.reading||0)-t),a.ph+=t*(a.v||0)*4.3;const o=a.x-e.x,c=a.z-e.z,l=Math.hypot(o,c);if(l>(this.far||115)||a.y<-20||l>14&&o*r.x+c*r.z<0)continue;const h=(l<this.near?this.hi:this.lo)[a.l],f=h.count++;s.position.set(a.x,a.y,a.z),s.rotation.set(0,a.ry,0),s.scale.setScalar(a.h),s.updateMatrix(),h.setMatrixAt(f,s.matrix),h.an.setXYZW(f,a.ph,Math.min(1,(a.v||0)/1.4)*.62*(a.v>2.4?1.5:1),a.sd,a.phone)}for(const a of[this.hi,this.lo])for(const o of a)o.visible=o.count>0,o.count&&(o.instanceMatrix.needsUpdate=!0,o.an.needsUpdate=!0)}}function ix(){const n=new Ye,t=new Dn;n.box(.17,.055,.86,"#17365e",0,.12,0,.025),n.box(.13,.02,.66,"#22304a",0,.175,-.02,.006),n.tube([0,.12,.42],[0,.2,.5],.035,.035,"#17365e",8),n.sub(0,0,.56,0,1,.42,0,c=>c.box(.075,.03,.2,"#e8694a",0,.19,0,.01)),n.sub(0,0,-.5,0,1,-.3,0,c=>c.box(.09,.03,.24,"#17365e",0,.27,.05,.01));const e=new Ye,i=new Dn;e.tube([0,.05,.03],[0,1,-.09],.026,.022,"#17365e",9),e.tube([-.25,1.03,-.1],[.25,1.03,-.1],.017,.017,"#22304a",8);for(const c of[-1,1])e.tube([c*.15,1.03,-.1],[c*.27,1.03,-.1],.024,.024,"#e8694a",8);e.ball(.045,"#ffe9b0",0,.88,-.045,1,1,.7,10),e.box(.12,.05,.05,"#22304a",0,1.03,-.1,.012),i.position.set(0,.14,.5),i.add(e.mesh(be.wall));const s=new Ye;s.box(.2,.12,.012,"#fff6e4",0,.62,.03,.004),i.add(s.mesh(be.wall));const r=()=>{const c=new Ye;return c.sub(0,0,0,0,1,0,Math.PI/2,l=>{l.lathe([[0,-.028],[.075,-.028],[.105,-.022],[.115,0],[.105,.022],[.075,.028],[0,.028]],"#141d30",0,0,0,18),l.lathe([[0,-.032],[.055,-.03],[.055,.03],[0,.032]],"#c9d2d8",0,0,0,8)}),c.mesh(be.wall)},a=r(),o=r();return a.position.set(0,.115,.56),o.position.set(0,.115,-.5),t.add(n.mesh(be.wall),i,a,o),t.userData={S:i,a,b:o},t}const Zn={michal:{f:1,hair:"curly",hairC:"#4a2f2a",skin:"#e2ab7c",top:"#2f6f8f",shirt:"#fff6e4",pants:"#22304a",phone:1,eye:"#5b3d23"},yoav:{hair:"short",hairC:"#8d8a86",skin:"#d59c6c",top:"#6f7a45",pants:"#5f6a3b",shoes:"#5a3423",ranks:1,collar:"#7c8850",build:1.05},ronit:{f:1,hair:"bob",hairC:"#cfcac2",skin:"#f0c49a",top:"#4b4a63",shirt:"#e9d6c0",glasses:"#22304a",pants:"#33344a"},avi:{hair:"side",hairC:"#5b514b",skin:"#cf9563",top:"#7d4b34",shirt:"#fff6e4",pin:"#e8603f",pants:"#4b4038",stache:1,belly:.06,build:1.08,beardC:"#4f4640"},orna:{f:1,hair:"bob",hairC:"#b4552f",skin:"#f6d3b0",top:"#3f7d6b",pin:"#e9b44c",shirt:"#22304a",skirt:.46,skirtC:"#3f7d6b",eye:"#3f6b4f"},david:{hair:"side",hairC:"#e4e0d8",skin:"#f0c49a",top:"#3b4660",shirt:"#fffaf0",tie:"#a13d52",glasses:"#5a4a3a",beard:1,beardC:"#e4e0d8",pants:"#2c3650"},yael:{f:1,hair:"long",hairC:"#6b3524",skin:"#c98d5e",top:"#f2b33d",pants:"#5b6f9c",shoes:"#fff6e4",h:.95,sleeve:"short",bag:"#2f6f8f"},shira:{f:1,hair:"long",hairC:"#241c28",skin:"#e8b88c",top:"#20273a",shirt:"#fffaf0",skirt:.44,skirtC:"#20273a",glasses:0},moti:{hair:"short",hairC:"#7b746c",skin:"#d59c6c",top:"#c9d3d6",vest:"#2b4a6e",knit:1,pants:"#4b5a74",beard:1,beardC:"#8b857d",collar:"#c9d3d6",build:1.1,shoes:"#5a3423"},wasim:{hair:"swept",hairC:"#231d25",skin:"#c98d5e",top:"#44506e",shirt:"#fffaf0",beard:1,beardC:"#2b2429",pants:"#333d57"},gideon:{hair:"swept",hairC:"#d8d4cc",skin:"#f0c49a",top:"#5a3a4f",pin:"#9fd3e6",shirt:"#fff6e4",tie:"#e9b44c",pants:"#432b3b",h:1.03},noa:{f:1,hair:"long",hairC:"#6e3b25",skin:"#f0c49a",top:"#c8402f",pants:"#22304a",scarf:0,eye:"#3f5f6b",collar:"#c8402f"},itai:{hair:"short",hairC:"#1f1c26",skin:"#e2ab7c",top:"#2b3245",pants:"#3a4256",glasses:"#e8694a",collar:"#3b4460",beard:0,shoes:"#fff6e4"},danny:{hair:"side",hairC:"#2c2230",skin:"#cf9563",top:"#1d2740",shirt:"#fffaf0",tie:"#1d2740",shades:1,build:1.2,h:1.07,pants:"#1d2740"},pmM:{hair:"swept",hairC:"#3a2a26",skin:"#e2ab7c",top:"#17365e",pin:"#fff6e4",shirt:"#fffaf0",tie:"#e8694a",pants:"#17365e"},pmF:{f:1,hair:"bob",hairC:"#3a2430",skin:"#e2ab7c",top:"#17365e",pin:"#e8694a",shirt:"#fffaf0",pants:"#17365e",scarf:0}};Object.assign(Zn,{rina:{f:1,hair:"short",hairC:"#8c4a2c",skin:"#f0c49a",top:"#e9b44c",vest:"#d9603f",pants:"#28405f",cap:"#fff6e4",shoes:"#5a3423"},sima:{f:1,hair:"bun",hairC:"#b9b2a8",skin:"#cf9563",top:"#8b5a86",skirt:.4,skirtC:"#5a3a66",scarf:"#e9b44c",belly:.05,build:1.05},nira:{f:1,hair:"swept",hairC:"#c79a5b",skin:"#f6d3b0",top:"#5b6f9c",shirt:"#fffaf0",glasses:"#a13d52",pants:"#33415c"},boaz:{hair:"short",hairC:"#4b423e",skin:"#e2ab7c",top:"#2c3650",shirt:"#fffaf0",tie:"#7f9438",kippah:"#20242e",beard:1,beardC:"#5b514b",pants:"#2c3650"},lior:{hair:"curly",hairC:"#5a3423",skin:"#e2ab7c",top:"#7f9438",collar:"#7f9438",pants:"#4b5a74",beard:1,beardC:"#5a3423",sleeve:"short"},ilana:{f:1,hair:"bob",hairC:"#2c2230",skin:"#d59c6c",top:"#a13d52",shirt:"#fff6e4",pants:"#33293a",glasses:0},eyal:{hair:"side",hairC:"#2c2230",skin:"#f0c49a",top:"#6a7a94",shirt:"#fff6e4",pants:"#33415c",glasses:"#22304a",h:.98},amal:{f:1,hair:"hijab",hijab:"#3f9484",hairC:"#2c2230",skin:"#d59c6c",top:"#fff2d8",skirt:.2,skirtC:"#44506e",shoes:"#fff6e4"},kid:{hair:"curly",hairC:"#2c2230",skin:"#a56f48",top:"#3b86a0",pants:"#b98552",h:.72,hs:1.4,sleeve:"short",shoes:"#fff6e4"},savta:{f:1,hair:"bun",hairC:"#eee9df",skin:"#e8c3a0",top:"#3f7d6b",skirt:.35,skirtC:"#2f5f52",glasses:"#a13d52",h:.9},tourist:{hair:"side",hairC:"#e0b56a",skin:"#f6d3b0",top:"#f0a04b",pants:"#d8c6a6",cap:"#fff6e4",belly:.07,build:1.12,sleeve:"short"},barber:{hair:"swept",hairC:"#20242e",skin:"#a56f48",top:"#fff6e4",pants:"#22304a",stache:1}});const ff=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),sn=(n,t,e)=>{const i=ff(n),s=ff(t);return"#"+i.map((r,a)=>Math.round(r+(s[a]-r)*e).toString(16).padStart(2,"0")).join("")},uf="#2a2440",ve=(n,t=.3)=>sn(n,"#33204a",t),Pn=(n,t=.3)=>sn(n,"#ffe9c4",t),sx=n=>`<g transform="translate(600 0) scale(-1 1)">${n}</g>`,Qn=n=>n+sx(n),$t=(n,t,e="")=>`<path d="${n}" fill="${t}" ${e}/>`,ae=(n,t,e=2,i=1)=>`<path d="${n}" fill="none" stroke="${t}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" opacity="${i}"/>`,Vc=n=>{const t=n.f,e=(t?90:96)*(n.fw||1),i=(t?66:80)*(n.jaw||1),s=(t?376:386)+(n.chin||0);return{w:e,j:i,y:s}},rx=n=>{const{w:t,j:e,y:i}=Vc(n),s=a=>300-a,r=a=>300+a;return`M${s(t)} 250C${s(t+3)} 118 ${r(t+3)} 118 ${r(t)} 250C${r(t-1)} 300 ${r(e+7)} 330 ${r(e*.66)} ${i-22}C${r(e*.4)} ${i+5} ${s(e*.4)} ${i+5} ${s(e*.66)} ${i-22}C${s(e+7)} 330 ${s(t-1)} 300 ${s(t)} 250Z`},al=(n,t,e)=>n.map(([i,s,r=1],a)=>`<circle cx="${i}" cy="${s}" r="${e*r}" fill="${a%3===1?Pn(t,.09):a%3===2?ve(t,.12):t}"/>`).join(""),ax={swept:n=>["",$t("M197 268C176 196 196 116 292 104C384 94 424 158 403 268C402 242 397 224 386 210C366 188 332 190 306 180C274 190 236 184 214 214C202 230 199 248 197 268Z",n),["M222 200C236 150 290 122 372 142","M240 184C262 148 318 134 386 168","M210 226C212 176 246 128 314 116","M330 178C362 178 386 190 396 222"]],side:n=>["",$t("M196 266C172 190 206 106 302 104C396 104 424 178 404 266C402 240 396 222 384 206C344 214 292 204 256 172C244 200 210 214 196 266Z",n),["M258 168C292 136 350 130 394 172","M264 176C310 160 362 168 392 200","M250 168C232 176 214 192 206 220","M254 158C268 132 300 118 336 116"]],short:n=>["",$t("M199 258C182 184 214 120 300 117C386 120 418 184 401 258C398 232 392 212 376 198C340 184 262 184 224 198C208 212 202 232 199 258Z",n),["M230 188C246 158 282 142 318 142","M270 180C290 160 330 152 362 168","M212 218C214 190 226 166 246 150"]],bald:n=>["",Qn($t("M206 296C186 282 176 236 196 198C206 214 208 252 212 292Z",n)),["M198 214C194 238 198 262 204 280","M402 214C406 238 402 262 396 280"]],curlyM:n=>["",al([[210,226,.8],[204,196],[214,166],[238,140],[270,124],[304,118],[338,126],[366,144],[386,170],[396,200],[390,228,.8],[248,176],[282,160],[318,160],[350,176],[230,204,.8],[372,206,.8]],n,25),[]],curly:n=>[al([[196,200],[180,240],[172,284],[176,328],[188,370],[206,404,.9],[404,200],[420,240],[428,284],[424,328],[412,370],[394,404,.9],[220,160],[380,160],[300,130,1.6]],n,38),al([[206,212,.8],[218,180],[242,150],[274,130],[308,124],[342,134],[370,154],[388,184],[398,216,.8],[256,176,.9],[290,160],[326,162],[358,184,.8]],n,28),[]],bob:n=>[$t("M170 262C158 126 236 90 300 90C364 90 442 126 430 262C434 330 434 372 416 404C390 420 366 408 356 390L244 390C234 408 210 420 184 404C166 372 166 330 170 262Z",ve(n,.16)),$t("M186 330C160 180 206 100 300 98C394 100 440 180 414 330C412 274 398 230 368 204C324 212 280 196 256 170C240 216 200 240 186 330Z",n),["M256 166C292 132 360 134 398 214","M262 174C312 168 368 184 396 246","M250 170C222 184 198 220 190 276","M246 150C272 118 328 108 370 134"]],long:n=>[$t("M172 260C156 126 236 88 300 88C364 88 444 126 428 260C434 360 452 440 440 540C400 566 372 540 360 500L240 500C228 540 200 566 160 540C148 440 166 360 172 260Z",ve(n,.16)),$t("M188 340C158 186 204 98 300 96C396 98 442 186 412 340C414 272 392 222 336 176C330 172 322 166 316 158C292 206 206 226 188 340Z",n),["M318 154C352 168 392 212 404 270","M314 156C284 178 222 204 198 264","M304 122C250 124 204 164 196 232","M328 122C376 130 408 172 410 226"]],bun:n=>[`<circle cx="304" cy="92" r="42" fill="${ve(n,.1)}"/>`+ae("M280 80C296 66 318 70 330 88M284 102C300 88 316 92 324 108",ve(n,.3),2.5,.6),$t("M196 270C174 184 214 112 300 110C386 112 426 184 404 270C402 232 380 204 344 188C318 178 304 170 298 158C288 184 208 190 196 270Z",n),["M298 156C330 168 380 188 398 232","M296 158C262 178 216 190 202 236","M300 130C254 132 216 160 206 204"]],shortF:n=>[$t("M184 250C172 130 240 96 300 96C360 96 428 130 416 250C420 300 410 326 398 336L202 336C190 326 180 300 184 250Z",ve(n,.16)),$t("M190 296C166 180 208 100 300 98C394 98 436 182 410 296C406 250 398 222 378 200C338 206 290 198 262 168C244 208 208 220 190 296Z",n),["M264 164C300 136 356 140 396 196","M268 174C310 168 356 180 388 220","M256 166C230 178 206 204 198 244"]],hijab:n=>[$t("M166 276C152 130 226 84 300 84C374 84 448 130 434 276C440 360 456 420 470 476L130 476C144 420 160 360 166 276Z",ve(n,.2)),'<path fill-rule="evenodd" fill="'+n+'" d="M174 286C158 134 228 92 300 92C372 92 442 134 426 286C426 350 440 402 462 462C420 520 340 540 268 528C210 520 160 490 138 462C160 402 174 350 174 286ZM210 262C206 330 238 392 300 394C362 392 394 330 390 262C388 196 352 168 300 168C248 168 212 196 210 262Z"/>'+$t("M246 158C280 142 324 142 356 160C334 164 268 164 246 158Z",ve(n,.3)),["M186 300C188 380 236 440 330 462","M414 300C410 370 366 430 262 476","M200 200C214 142 262 112 318 110","M160 456C220 500 330 516 440 462"]]},ox=(n,t={})=>{const e=n.top,i=n.shirt||"#fffaf0",s=ve(e,.34),r=t.v||600;let a=$t(`M252 416L300 ${r+10}L348 416L300 446Z`,i)+$t(`M252 416L300 ${r+10}L280 452Z`,ve(i,.2),'opacity=".5"');return n.tie?a+=$t("M287 452L313 452L309 480L322 "+(r-30)+"L300 "+(r+4)+"L282 "+(r-30)+"L291 480Z",n.tie)+$t("M287 452L313 452L308 482L292 482Z",ve(n.tie,.22))+ae("M296 500L312 520M292 540L314 566",Pn(n.tie,.4),3,.5):a+=$t("M268 410L300 500L332 410Z",ve(n.skin,.12)),a+=Qn($t("M262 398L300 "+(n.tie?452:470)+"L276 "+(n.tie?488:506)+"L244 424Z",Pn(i,.1))+ae("M300 "+(n.tie?452:470)+"L276 "+(n.tie?488:506),ve(i,.3),2,.6)),a+=Qn($t(`M250 412C234 424 222 436 212 450L238 494L220 510L300 ${r+44}L300 ${r+2}C276 560 258 480 250 412Z`,Pn(e,.1))+ae(`M212 450L238 494L220 510L300 ${r+44}`,s,2.4,.75)),a+ae(`M300 ${r+44}L302 780`,s,3,.8)+`<circle cx="312" cy="${r+74}" r="6" fill="${s}"/>`+(n.pin?`<circle cx="248" cy="478" r="8" fill="${n.pin}" stroke="${s}" stroke-width="1.5"/>`:"")},lx={suit:ox,open:n=>{const t=n.top;return $t("M262 404L300 520L338 404Z",ve(n.skin,.12))+Qn($t("M260 396L300 500L270 528L238 424Z",Pn(t,.16))+ae("M300 500L270 528L238 424",ve(t,.3),2.2,.7))+ae("M300 512L300 780",ve(t,.3),2.4,.7)+[570,630,690].map(e=>`<circle cx="307" cy="${e}" r="4" fill="${ve(t,.35)}"/>`).join("")},tee:n=>$t("M248 398C256 452 344 452 352 398L360 402C352 474 248 474 240 402Z",ve(n.top,.14)),blouse:n=>$t("M256 404L300 506L344 404Z",ve(n.skin,.1))+Qn(ae("M254 408C264 450 282 486 300 508",ve(n.top,.3),3,.6))},cx={michal:{hair:"curly",wear:"suit",v:560,age:.2},yoav:{hair:"short",wear:"open",age:.6,strap:1,jaw:1.06},ronit:{hair:"bob",wear:"suit",age:.75},avi:{hair:"side",wear:"suit",age:.55,fw:1.05,jaw:1.1,noTie:1,mus:1},orna:{hair:"bob",wear:"suit",age:.5},david:{hair:"bald",wear:"suit",age:.9,beard:"full"},yael:{hair:"long",wear:"tee",age:0,freck:1,strapBag:1,young:1},shira:{hair:"long",wear:"suit",age:.3},moti:{hair:"short",wear:"open",age:.8,beard:"full",fw:1.05,jaw:1.1},wasim:{hair:"swept",wear:"suit",age:.35,beard:"full"},gideon:{hair:"swept",wear:"suit",age:.85,chin:6,fw:.97},noa:{hair:"long",wear:"suit",age:.1,v:540},itai:{hair:"short",wear:"open",age:.1},rina:{hair:"shortF",wear:"open",age:.5,helmet:1,vestC:"#d9603f"},sima:{hair:"bun",wear:"blouse",age:.9,scarfC:"#e9b44c",fw:1.05},nira:{hair:"shortF",wear:"suit",age:.35},boaz:{hair:"short",wear:"suit",age:.45,beard:"full",kip:1},lior:{hair:"curlyM",wear:"open",age:.2,beard:"full"},ilana:{hair:"bob",wear:"suit",age:.6},eyal:{hair:"side",wear:"suit",age:.1,stub:1},amal:{hair:"hijab",wear:"none",age:0},danny:{hair:"side",wear:"suit",age:.3,jaw:1.15,fw:1.05},savta:{hair:"bun",wear:"open",age:1},kid:{hair:"curlyM",wear:"tee",age:0,young:2},tourist:{hair:"side",wear:"open",age:.4,hat:1,fw:1.05},barber:{hair:"swept",wear:"open",age:.3,mus:1}},cc="translate(300 404) scale(1.13) translate(-300 -404)";let hx=0;const fx=n=>{const{w:t,j:e,y:i}=Vc(n);return`M${302-t} 268C${304-t} 312 ${296-e} 340 ${298-e*.66} ${i-18}C${298-e*.4} ${i+13} ${302+e*.4} ${i+13} ${302+e*.66} ${i-18}C${304+e} 340 ${296+t} 312 ${298+t} 268C${292+t} 300 ${286+e*.9} 312 354 322C340 316 324 312 302 314C280 312 262 316 248 322C${314-e*.9} 312 ${308-t} 300 ${302-t} 268ZM274 341C286 337 324 337 336 341C330 359 280 359 274 341Z`},ux=n=>`<g fill="#ffffff1f" stroke="${n}" stroke-width="5"><rect x="232" y="244" width="58" height="48" rx="19"/><rect x="318" y="244" width="58" height="48" rx="19"/><path d="M290 262Q304 253 318 262M232 260L205 254M376 260L395 254" fill="none"/></g>`+ae("M244 256L256 250M330 256L342 250","#ffffff",4,.55);function dx(n,t){const e={...t,...cx[n]},i="f"+ ++hx,s=e.skin,r=sn(s,"#8d3f4c",.34),a=rx(e),{w:o,y:c}=Vc(e),l=e.hair==="hijab"?e.hijab:e.hairC;e.noTie&&(e.tie=0);const[h,f,u]=ax[e.hair](l),p=e.f,g=(p?.88:1)*(e.build||1)*(e.young===2?.78:1);let m=`<defs><clipPath id="${i}h"><path d="${a}"/></clipPath><clipPath id="${i}b"><path d="M254 404C250 436 190 444 150 468C108 494 92 580 86 790L514 790C508 580 492 494 450 468C410 444 350 436 346 404Z"/></clipPath><filter id="${i}s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="13"/></filter><filter id="${i}t" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><linearGradient id="${i}g" x1="1" y1="0" x2="0" y2=".5"><stop offset="0" stop-color="${Pn(s,.36)}"/><stop offset=".55" stop-color="${s}"/><stop offset="1" stop-color="${sn(s,r,.55)}"/></linearGradient><linearGradient id="${i}c" x1="1" y1="0" x2="0" y2=".3"><stop offset="0" stop-color="#fff1cf" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1d1745" stop-opacity=".36"/></linearGradient></defs>`+`<g transform="${cc}">${h}</g>`+$t(`M${p?266:258} 340L${p?266:258} 420Q300 470 ${p?334:342} 420L${p?334:342} 340Z`,sn(s,r,.45))+`<clipPath id="${i}n"><path d="M${p?266:258} 340L${p?266:258} 480L${p?334:342} 480L${p?334:342} 340Z"/></clipPath><g clip-path="url(#${i}n)"><path d="M230 340L370 340L370 ${c+8}Q300 ${c+62} 230 ${c+8}Z" fill="${r}" opacity=".6" filter="url(#${i}t)"/></g>`,d=`<rect x="60" y="390" width="480" height="400" fill="${e.top}"/>`+(e.wear==="none"?"":$t("M246 396L354 396L340 432Q300 470 260 432Z",sn(s,r,.42)))+(lx[e.wear]?.(e,{v:e.v})||"");if(e.vest||e.vestC){const T=e.vestC||e.vest;d+=Qn($t("M176 440C196 520 210 640 206 790L292 790L288 600C270 540 246 480 238 430Z",T)+ae("M238 430C246 480 270 540 288 600L292 790",ve(T,.34),3,.7)+ae("M196 660L288 660",e.vestC?"#fff1b8":Pn(T,.3),e.vestC?16:4,.85))}e.strap&&(d+=Qn($t("M176 452L232 428L240 444L184 470Z",ve(e.top,.3))+'<circle cx="204" cy="449" r="4" fill="#e9b44c"/>')+Qn($t("M196 560h64v70h-64Z",Pn(e.top,.08),`stroke="${ve(e.top,.3)}" stroke-width="2.4"`))),e.strapBag&&(d+=Qn($t("M196 440L228 430C240 520 238 660 230 790L196 790C206 660 206 540 196 440Z",e.bag||"#2f6f8f"))),e.scarfC&&(d+=$t("M240 408C262 452 338 452 360 408L372 440C340 486 262 486 228 440Z",e.scarfC)+$t("M282 462L322 462L340 560L306 540L276 566Z",ve(e.scarfC,.1))),d+=`<rect x="60" y="390" width="480" height="400" fill="url(#${i}c)"/>`+Qn(ae("M146 560C156 640 152 710 148 790",ve(e.top,.4),4,.45))+`<path d="M236 400Q300 ${c+76} 364 400L364 392L236 392Z" fill="#1d1745" opacity=".13" filter="url(#${i}t)"/>`,m+=`<g transform="translate(300 0) scale(${g} 1) translate(-300 0)"><g clip-path="url(#${i}b)">${d}</g></g>`;const M=m;m="",e.hair!=="hijab"&&(m+=Qn(`<ellipse cx="${300-o-2}" cy="272" rx="14" ry="25" fill="${sn(s,r,.3)}"/>`+ae(`M${296-o} 260Q${290-o} 270 ${297-o} 282`,r,2.4,.8))),m+=`<path d="${a}" fill="url(#${i}g)" stroke="${ve(r,.35)}" stroke-width="2.6"/><g clip-path="url(#${i}h)"><ellipse cx="${300-o-14}" cy="290" rx="44" ry="130" fill="${r}" opacity=".5" filter="url(#${i}s)"/><g transform="translate(-3 15)" opacity=".42" filter="url(#${i}t)" style="mix-blend-mode:multiply"><g>${e.hair==="curly"||e.hair==="curlyM"?$t("M190 270C190 150 410 150 410 270C390 200 210 200 190 270Z",r):f.replace(/fill="#[0-9a-f]{6}"/g,`fill="${r}"`)}</g></g><ellipse cx="246" cy="314" rx="24" ry="15" fill="#e0574a" opacity="${p?.3:.2}" filter="url(#${i}s)"/><ellipse cx="358" cy="314" rx="22" ry="15" fill="#e0574a" opacity="${p?.32:.22}" filter="url(#${i}s)"/>`+(p||e.beard?"":`<path d="M${300-o} 330C250 350 350 350 ${300+o} 330L${300+o} 400L${300-o} 400Z" fill="${e.stub?ve(e.hairC,.1):sn(s,"#5a5a78",.4)}" opacity="${e.stub?.34:.16}" filter="url(#${i}s)"/>`)+"</g>";const _=e.age||0;_>.4&&(m+=`<g opacity="${(_*.62).toFixed(2)}">`+ae("M262 322Q250 334 252 350M344 322Q356 334 354 350",r,2.6)+ae("M238 298Q252 305 268 300M340 300Q354 305 368 298",r,2.2)+(_>.7&&e.hair!=="hijab"?ae("M264 214Q302 206 342 214M274 200Q302 194 332 200",r,2.2,.8):"")+"</g>"),e.freck&&(m+=[[250,302],[260,309],[242,311],[348,302],[358,309],[340,310],[296,300],[312,301]].map(T=>`<circle cx="${T[0]}" cy="${T[1]}" r="2" fill="${r}" opacity=".6"/>`).join(""));const x=e.young?.85:1;if(m+=`<path d="M298 262C294 286 ${290-2*x} 296 290 306C294 314 304 316 312 313C304 304 300 286 298 262Z" fill="${r}" opacity=".42"/>`+ae("M289 306C290 314 300 316 306 314M322 306C321 313 316 315 312 314",sn(r,uf,.25),2.8,.8)+`<ellipse cx="311" cy="299" rx="5" ry="6" fill="${Pn(s,.6)}" opacity=".18" transform="rotate(20 311 299)"/>`,e.beard){const T=e.beardC;m+=`<path d="${fx(e)}" fill="${T}" fill-rule="evenodd"/><g clip-path="url(#${i}h)">`+ae("M222 316C226 346 240 366 258 378M236 330C242 352 254 368 270 382M366 330C360 352 350 366 336 380M380 316C376 346 364 364 348 374M290 372C290 380 292 386 294 392M312 372C312 380 311 386 309 392",Pn(T,.28),2.4,.55)+"</g>"}let w=e.mus||e.beard?$t(e.mus?"M304 317C290 311 268 316 254 334C270 336 290 334 304 328C318 334 338 336 352 334C340 316 318 311 304 317Z":"M304 318C290 313 272 318 262 330C276 332 292 331 304 327C316 331 332 332 344 330C336 318 318 313 304 318Z",sn(e.beardC||e.hairC,"#000000",.06))+ae("M296 321C284 321 272 326 264 331M312 321C324 321 336 326 344 331",Pn(e.beardC||e.hairC,.3),2,.5):"";const E=typeof e.glasses=="string"?e.glasses:0;return E&&(w+=ux(E)),e.shades&&(w+='<g fill="#1a1a2b"><rect x="230" y="246" width="62" height="42" rx="14"/><rect x="316" y="246" width="62" height="42" rx="14"/><path d="M290 256h28v7h-28zM206 254h26v7h-26zM376 254h20v7h-20z"/></g>'+ae("M242 256L262 252M328 256L348 252","#fff",4,.4)),w+=f+(u.length?ae(u.join(""),ve(l,.3),2.6,.55)+`<g transform="translate(5 -5)">${ae(u.slice(0,3).join(""),Pn(l,.5),2.6,.5)}</g>`:""),e.kip&&(w+=$t("M238 140C254 104 346 104 362 140C330 128 270 128 238 140Z",e.kippah||"#20242e")),e.helmet&&(w+=$t("M184 206C178 110 244 72 304 72C366 72 424 110 418 206C380 184 222 184 184 206Z","#fff6e4")+$t("M172 210C220 176 384 176 432 210C436 222 430 226 420 224C370 198 236 198 184 224C172 226 168 220 172 210Z","#e9dcc0")+ae("M282 78C276 110 276 146 280 178M326 78C332 110 332 146 328 178","#cdbd9c",4,.8)),e.hat&&(w+=$t("M206 176C204 110 246 82 302 82C358 82 400 110 396 176Z","#f3e2bb")+$t("M206 158L396 158L398 182L204 182Z","#d9603f")+$t("M140 196C200 166 400 166 462 196C466 212 440 214 420 208C360 190 240 190 182 208C160 214 136 210 140 196Z","#e6d1a2")),{body:M+`<path d="M254 404C250 436 190 444 150 468C108 494 92 580 86 790M514 790C508 580 492 494 450 468C410 444 350 436 346 404" fill="none" stroke="${uf}" stroke-width="2.6" opacity=".75" transform="translate(300 0) scale(${g} 1) translate(-300 0)"/>`,head:m,top:w,c:e}}const df={calm:{sm:.46,op:1,bi:0,bo:0,mo:0},happy:{sm:1,op:.8,bi:-3,bo:-3,mo:.16},angry:{sm:-.45,op:.9,bi:8,bo:-4,mo:0},worried:{sm:-.3,op:1.06,bi:-9,bo:3,mo:.04},sly:{sm:.62,op:.82,bi:2,bo:-1,mo:0,as:1},sad:{sm:-.5,op:.78,bi:-9,bo:5,mo:0},firm:{sm:.02,op:.92,bi:4,bo:-1,mo:0},surprised:{sm:.05,op:1.24,bi:-10,bo:-9,mo:.42}};function px(n,t,e="e"){const i=n.skin,s=sn(i,"#8d3f4c",.34),r=n.f,a=268,o=n.young?1.12:1;let c="";for(const[E,T]of[[-1,261],[1,347]]){const L=Math.max(.04,t.op*(1-t.bl))*(E>0&&t.as?.92:1),y=14.5*L*o,b=(9.5-t.sm*2.6)*Math.min(1,L*1.2)*o,R=(r?23:22)*o,N=sn(n.eye||"#5a3a26","#7a5230",.25),F=`M${T-R} ${a+(E<0?0:3)}C${T-R*.5} ${a-y*1.18} ${T+R*.45} ${a-y*1.18} ${T+R} ${a+(E<0?3:0)}C${T+R*.4} ${a+b*1.2} ${T-R*.5} ${a+b*1.2} ${T-R} ${a+(E<0?0:3)}Z`,H=`M${T-R-(E<0?2:0)} ${a+(E<0?-1:3)}C${T-R*.5} ${a-y*1.2} ${T+R*.45} ${a-y*1.2} ${T+R+(E>0?2:0)} ${a+(E<0?3:-1)}`;c+=`<clipPath id="${e}${E}"><path d="${F}"/></clipPath><path d="${F}" fill="#fffaf2"/><g clip-path="url(#${e}${E})"><circle cx="${T+t.lx}" cy="${a-1.5}" r="${11.5*o}" fill="${N}"/><circle cx="${T+t.lx}" cy="${a+2}" r="${7.5*o}" fill="${Pn(N,.4)}" opacity=".55"/><circle cx="${T+t.lx}" cy="${a-1.5}" r="${5.8*o}" fill="#1c1526"/><circle cx="${T+4+t.lx}" cy="${a-6}" r="3.600" fill="#fff"/><path d="${H}L${T+R} ${a-30}L${T-R} ${a-30}Z" transform="translate(0 4)" fill="${s}" opacity=".3"/></g>`+ae(H,"#2b1d2c",r?4.6:3.8)+(r?ae(E<0?`M${T-R-1} ${a-1}L${T-R-8} ${a-6}M${T-R+4} ${a-5*L}L${T-R-3} ${a-11*L}`:`M${T+R+1} ${a-1}L${T+R+8} ${a-6}M${T+R-4} ${a-5*L}L${T+R+3} ${a-11*L}`,"#2b1d2c",2.8):"")+ae(`M${T-R+3} ${a-7-y*.62}C${T-R*.4} ${a-10-y} ${T+R*.4} ${a-10-y} ${T+R-3} ${a-7-y*.62}`,s,2.4,.75)+ae(`M${T-R*.6} ${a+b+2.5}Q${T} ${a+b+5} ${T+R*.6} ${a+b+2}`,s,2,.55);const V=a-33+t.bi+(t.as&&E>0?-7:0),G=a-31+t.bo+(t.as&&E>0?-7:0),tt=n.browC||(n.hair==="hijab"?"#33241f":sn(n.hairC,"#3a2a30",n.age>.8?.25:.4)),$=r?3.4:5.6,ct=T-E*20,mt=T+E*28;c+=$t(`M${ct} ${V-$}C${T-E*4} ${(V+G)/2-9-$} ${T+E*14} ${(V+G)/2-8-$} ${mt} ${G+2}C${T+E*12} ${(V+G)/2-2} ${T-E*4} ${(V+G)/2-2} ${ct} ${V+$}Q${ct-E*3} ${V} ${ct} ${V-$}Z`,tt)}const l=305,h=343,f=(r?27:30)*(1+t.sm*.14)*(1-t.mo*.22),u=-t.sm*7.5,p=t.mo*30,g=t.as?-4:0,v=r?sn(i,"#c23f4a",.62):sn(i,"#a8483f",.42),m=t.sm*4.5,d=h+m-p*.3,M=h+m+p*.8,_=`${l-f} ${h+u-g*.3}`,x=`${l+f} ${h+u+g}`,w=sn(s,"#3a1424",.62);if(c+=$t(`M${_}C${l-f*.5} ${d-6} ${l-8} ${d-(r?10:7)} ${l} ${d-(r?6.5:4.5)}C${l+8} ${d-(r?10:7)} ${l+f*.5} ${d-6} ${x}Q${l} ${d+1} ${_}Z`,sn(v,s,.25))+$t(`M${_}Q${l} ${M+1} ${x}C${l+f*.45} ${M+(r?12:9)} ${l-f*.45} ${M+(r?12:9)} ${_}Z`,v),p>1.5){const E=`M${_}Q${l} ${d*2-(h+u)} ${x}Q${l} ${M*2-(h+u)} ${_}Z`;c+=`<clipPath id="${e}m"><path d="${E}"/></clipPath><path d="${E}" fill="#5a1f2c"/><g clip-path="url(#${e}m)"><ellipse cx="${l}" cy="${M+7}" rx="${f*.6}" ry="9" fill="#d3636a"/><rect x="${l-f}" y="${d-9}" width="${f*2}" height="${8+Math.min(7,p*.5)}" rx="3" fill="#fffaf2"/></g>`}else c+=ae(`M${_}Q${l} ${h+m*2-u*0} ${x}`,w,2.8,.9);return t.sm>.45&&(c+=ae(`M${l-f-5} ${h+u-5}Q${l-f-9} ${h+u} ${l-f-5} ${h+u+6}M${l+f+5} ${h+u+g-5}Q${l+f+9} ${h+u+g} ${l+f+5} ${h+u+g+6}`,s,2.6,t.sm-.4)),c+=`<ellipse cx="${l+7}" cy="${M+(r?6:5)}" rx="8" ry="2" fill="#fff" opacity="${r?.3:.12}"/>`+ae(`M${l-9} ${M+17}Q${l} ${M+20} ${l+9} ${M+17}`,s,2.4,n.beard?0:.5),c}class mx{constructor(t,e){this.cast=e,this.e=document.createElement("div"),this.e.id="port",t.prepend(this.e),this.k=null,this.t=0,this.n=0,this.cache={}}show(t){if(this.k===t){this.e.classList.add("on");return}this.k=t;const e=this.cache[t]||(this.cache[t]=dx(t,this.cast[t])),i=r=>`<svg viewBox="0 0 600 780" aria-hidden="true">${r}</svg>`,s=r=>`<g transform="${cc}">${r}</g>`;this.c=e.c,this.e.innerHTML=`<div class="pb">${i(e.body)}</div><div class="ph">${i(s(e.head))}${i('<g class="lv" transform="'+cc+'"></g>')}${i(s(e.top))}</div>`,this.lv=this.e.querySelector(".lv"),this.h=this.e.querySelector(".ph"),this.b=this.e.querySelector(".pb"),this.q={sm:.3,op:1,bi:0,bo:0,mo:0,as:0,lx:1,bl:0},this.next=1.2,this.old="",this.e.classList.remove("on"),this.e.offsetWidth,this.e.classList.add("on"),this.n=9}hide(){this.e.classList.remove("on")}tick(t,e,i){if(!this.k||!this.e.classList.contains("on"))return;const s=this.t+=t,r=this.q,a=df[e]||df.calm,o=1-Math.exp(-t*9);for(const u of["sm","op","bi","bo"])r[u]+=(a[u]-r[u])*o;r.as=a.as||0;const c=i>0?.12+.5*Math.abs(Math.sin(s*9.1)*Math.sin(s*5.3+1)):a.mo;if(r.mo+=(c-r.mo)*(1-Math.exp(-t*20)),this.next-=t,this.next<0&&(this.next=2.4+Math.random()*3),r.bl=this.next<.16?1-Math.abs(this.next-.08)/.08:0,r.lx=1+Math.sin(s*.43)*1.6+Math.sin(s*.17)*1.4,this.n+=t,this.n<.04)return;this.n=0;const l=px(this.c,r,"lv");l!==this.old&&(this.old=l,this.lv.innerHTML=l);const h=matchMedia("(prefers-reduced-motion: reduce)").matches?0:1,f=Math.sin(s*1.5)*1.6*h;this.b.style.transform=`translateY(${(f*.7).toFixed(2)}px)`,this.h.style.transform=`translateY(${(f+(i>0?Math.sin(s*4.2)*1.3:0)*h).toFixed(2)}px) rotate(${((Math.sin(s*.7)*.6+(r.bi<-6?-1.2:0)+(r.as?1.4:0))*h).toFixed(2)}deg)`}}const Xn={michal:["מיכל הדס","ראשת הסגל שלך"],yoav:['תא"ל יואב שגיא',"המזכיר הצבאי"],ronit:['ד"ר רונית אלמוג',"ראשת המטה לביטחון לאומי"],avi:["אבי גרינפלד",`יו"ר 'קול השכונות', 5 מנדטים`],orna:["אורנה שושני","שרת האוצר"],david:["פרופ' דוד אלקיים","נגיד בנק ישראל"],yael:["יעל אברהם",'יו"ר מועצת התלמידים'],shira:['עו"ד שירה בן חמו',"היועצת המשפטית לממשלה"],moti:["מוטי שדות","ראש עיריית קריית הגליל"],wasim:[`עו"ד וסים ח'טיב`,"ראש מועצת כפר א-זיתון"],gideon:["נחום רז","ראש האופוזיציה"],noa:["נועה שחר","כתבת 'חדשות הבירה'"],itai:["איתי סלע","ראש מערך הסייבר"],rina:['ד"ר מונא חדאד',"מנהלת מתקן ההתפלה"],sima:["סימה","הדוכן הראשון מימין"],nira:["נירה גל",`יו"ר 'אחריות כלכלית', 7 מנדטים`],boaz:['עו"ד בועז פלד',`יו"ר 'כללי המשחק', 8 מנדטים`],lior:["ליאור ביטון",'יו"ר ועד ההורים, קריית הגליל'],ilana:["אילנה דורון","שרת החינוך"],eyal:["אייל דור","היועץ הקרוב שלך"],amal:["אמל נסאר","רכזת הנוער, כפר א-זיתון"],danny:["דני","המאבטח"]},Qr={own:{n:"המפלגה שלך",s:31},yahad:{n:"דרך משותפת",s:13},din:{n:"כללי המשחק",s:8,who:"boaz"},kupa:{n:"אחריות כלכלית",s:7,who:"nira"},avi:{n:"קול השכונות",s:5,who:"avi"}},gx={trust:46,sec:48,rights:50,money:3,avi:2,kupa:2,din:2},Zi=[{id:"m02",who:"ronit",t:"חדירה למתקן ההתפלה",n:"המים",s:"הלילה פרצו למחשבים של מתקן ההתפלה!"},{id:"m03",who:"avi",t:"השותף שמאיים לפרוש",n:"הקואליציה",s:"חמשת המנדטים שלי עם רגל אחת בחוץ."},{id:"m04",who:"orna",t:"התקציב",n:"התקציב",s:"כולם מבקשים תקציב. אין מספיק לכולם."},{id:"m05",who:"yael",t:"התלמידים בכיכר",n:"התלמידים",s:"אנחנו מפגינים מהבוקר, ואף אחד מהממשלה לא בא לשמוע אותנו."},{id:"m07",who:"moti",t:"בתי הספר בצפון",n:"הצפון",s:"התושבים חזרו הביתה, ובתי הספר עדיין הרוסים."},{id:"m08",who:"wasim",t:"הביטחון האישי בכפר א-זיתון",n:"כפר א-זיתון",s:"אצלנו סוגרים את החנויות בשבע בערב מרוב פחד. גם זה באחריות שלך."}],pf={m02:{q:"אזרח מבקש לראות את המסמכים על הפריצה. מה אומר החוק?",ok:"זכותו לקבל מידע, אבל יש חריגים, כמו ביטחון המדינה",no:["הממשלה מחליטה מה לספר, ואין על זה חוק","חייבים לפרסם הכול, תמיד"],why:"חוק חופש המידע מעניק זכות לקבל מידע, וקובע גם חריגים."},m03:{q:"60 חברי כנסת רוצים להפיל את הממשלה. היא נופלת?",ok:"לא. דרושים לפחות 61 שיביעו אמון בממשלה אחרת",no:["כן, כי אין לה רוב של 61","רק אם ראש הממשלה מתפטר"],why:"זה נקרא אי-אמון קונסטרוקטיבי: מפילים ממשלה רק אם מביעים אמון בממשלה אחרת."},m04:{q:"למה לא הורית להוריד את הריבית?",ok:"כי בנק ישראל עצמאי, והוא קובע את הריבית",no:["כי שרת האוצר לא הסכימה","כי צריך לזה אישור של הכנסת"],why:"הוועדה המוניטרית בבנק ישראל קובעת את הריבית. הכנסת מאשרת את התקציב."},m05:{q:"התלמידים האלה עוד לא מצביעים לכנסת. למה להקשיב להם?",ok:"גם לפני גיל 18 מותר להפגין, לעתור ולהשפיע",no:["אין סיבה. משפיעים רק בקלפי","כי בגיל 16 כבר מצביעים לכנסת"],why:"לכנסת מצביעים מגיל 18. להשפיע אפשר הרבה קודם."},m06:{q:"היועצת המשפטית לממשלה אומרת שהמינוי לא חוקי. מה המשמעות?",ok:"לפי פסיקת בית המשפט, חוות הדעת שלה מחייבת את הממשלה",no:["זו עצה בלבד, כמו של כל יועץ",'היא זו שבוחרת את המנכ"ל'],why:"כך פסק בית המשפט. יש על כך גם מחלוקת ציבורית."},m07:{q:"יש חלון שבור בבית הספר. מי אחראי לתקן?",ok:"הרשות המקומית אחראית לתחזוקה, וחלק גדול מהמימון מגיע מהמדינה",no:["רק משרד החינוך","רק ההורים של בית הספר"],why:"השלטון המקומי והשלטון המרכזי חולקים את האחריות."},m08:{q:"למה המדינה צריכה להשקיע בכפר א-זיתון?",ok:"כי כל אזרח זכאי להגנה ולשירותים באופן שווה",no:["כי שם הצביעו למפלגות הקואליציה","אין סיבה. זו אחריות של המועצה בלבד"],why:"זה עקרון השוויון: אותה הגנה ואותם שירותים לכל אזרח."},m09:{q:"למה נפגשת עם ראש האופוזיציה?",ok:"החוק מחייב לעדכן אותו, לפחות פעם בחודש",no:["כי הוא חבר בממשלה","כי בלי אישור שלו אין חוקים"],why:"האופוזיציה מבקרת את הממשלה ומציעה חלופה, ולכן חשוב לעדכן אותה."}},mf=[{n:"אמא",t:"ראיתי אותך בחדשות. אכלת משהו?",a:["לא. אבל לדני יש בייגלה",{trust:1},'"{תגיד|תגידי} לדני שהוא מקסים." גם הציבור חושב כך.'],b:["אמא, אני באמצע משבר",{sec:1},'"ממשבר לא שבעים." השיחה הסתיימה, וחזרת לעבודה.']},{n:"נועה, חדשות הבירה",t:"תגובה קצרה לשידור: המצב בשליטה?",a:["עוד לא. עובדים על זה",{trust:2,sec:-1},"תשובה קצרה וכנה. היא שודרה."],b:["אין תגובה. נדבר בראיון בערב",{sec:1,trust:-1},'גם "אין תגובה" זו כותרת. קטנה.']},{n:"שרת האוצר",t:"אחד המשרדים מבקש פטור ממכרז, כדי לזרז רכישה. לאשר?",a:["לא. שיצאו למכרז",{rights:2,sec:-1},"זה לוקח יותר זמן, אבל לכל הספקים יש הזדמנות שווה."],b:["כן. אין לנו זמן",{sec:2,rights:-2},"הרכישה בוצעה מהר. ספקים שלא קיבלו הזדמנות כבר שואלים למה."]},{n:"המשטרה",t:"המפגינים מבקשים עוד שעה ברחוב הראשי. מה דעתך?",a:["לאשר. זכותם להפגין",{rights:2,trust:-1},"הנהגים צופרים. המפגינים מוחאים כפיים."],b:["להעביר אותם למדרכה. הכביש חסום",{trust:1,rights:-1},"המשטרה הסכימה. הכביש נפתח, וההפגנה נמשכת על המדרכה."]},{n:"ראש העיר השכנה",t:"יש לנו גנרטור פנוי ללילה. צריכים?",a:["כן. נודה לכם בשידור",{sec:2,trust:-1},"יש גיבוי ללילה. בעיר השכנה כבר מספרים מי הציל את מי."],b:["תשאירו אצלכם, נסתדר",{trust:1},"בעיר השכנה נושמים לרווחה, ומשבחים אותך."]},{n:"מספר חסוי",t:"יש לי סרטון מביך של נחום רז. מעניין אותך?",a:["לא. ותמחק אותו",{rights:2},"השיחה נותקה. גם לפוליטיקאים יש זכות לפרטיות."],b:["תשלח, רק אסתכל",{trust:-3},"בתוך עשר דקות זה דלף: לא הסרטון, אלא שביקשת לראות אותו."]}],ri=[{id:"m02",place:"office",open:435,close:600,who:["yoav","ronit"],title:"פריצה למתקן ההתפלה",pin:"חדירה למתקן ההתפלה",concept:{n:"זכות הציבור לדעת",law:'חוק חופש המידע, תשנ"ח-1998: לכל אזרח או תושב יש זכות לקבל מידע מרשות ציבורית. יש חריגים, ובהם מידע שגילויו עלול לפגוע בביטחון המדינה.'},say:[["yoav","firm","בוקר טוב. ב-03:10 זוהתה חדירה למחשבי הבקרה של מתקן ההתפלה. המים ראויים לשתייה. כרגע."],["ronit","worried","אם נפרסם, התוקפים עלולים למחוק עקבות. אם נשתוק וזה יתגלה, הציבור ישאל מה עוד הסתרנו."]],asks:[{q:"עד כמה אנחנו בטוחים שזו מתקפה?",who:"yoav",mood:"calm",a:"שהייתה חדירה? בוודאות. מי עומד מאחוריה? פה אני בטוח רק בשישים אחוז. לא הייתי מאשים אף אחד בשידור.",set:"k_source"},{q:"ידענו שהמערכת פגיעה?",who:"ronit",mood:"sad",a:"כן. לפני שלושה חודשים ביקשנו תקציב לתיקון. הבקשה נדחתה. יש על זה מסמך, ומסמכים נוטים לדלוף.",set:"k_weak",secret:1},{q:"מה יקרה אם נחכה?",who:"yoav",mood:"worried",a:"נקבל תמונה ברורה יותר. אבל יותר מדי אנשים כבר יודעים. סביר שעד הערב זה ידלוף.",set:"k_leak"}],ask:"מה אומרים לציבור?",opts:[{t:"לפרסם הכול עכשיו",pro:"הציבור יודע ומחליט בעצמו",con:"התוקפים מבינים שגילינו אותם",fx:{trust:6,sec:-7,rights:3},f:"pub",tell:"rina",news:'"חדירה למחשבי מתקן ההתפלה": הממשלה פרסמה הכול',end:["yoav","firm","יוצא לדרך. התוקפים כנראה עוקבים אחרי החדשות. כמו כולם."]},{t:"לעדכן רק גופים חיוניים: בתי חולים ורשויות מקומיות",pro:"מי שבסיכון נערך, והחקירה לא נפגעת",con:"שאר הציבור לא יודע שהסתירו ממנו מידע",fx:{sec:4,trust:-1},f:"part",tell:"sima",news:"עדכון סודי נשלח לרשויות. מה מסתירים?",end:["ronit","calm","פתרון ביניים. כולם יכעסו, אבל פחות."]},{t:"לחכות עד שיהיה מידע ודאי",pro:"החקירה מתקדמת בשקט",con:"אם זה ידלוף, הציבור ירגיש מרומה. ואולי לא ידלוף",fx:{sec:8},f:"hold",end:["ronit","worried","בסדר. מעכשיו זה סוד. כלומר, לכמה שעות."]},{t:"לפרסם, להודות במחדל ולתקן מיד",need:"k_weak",pro:"גם שקיפות וגם תיקון לפני הלילה",con:"עולה 100 מיליון, והציבור מגלה שידענו",fx:{trust:1,sec:5,money:-1,kupa:-1},f:"pub",also:"fixed",tell:"nira",news:'"ידענו ולא תיקנו": הודאה נדירה מהממשלה',end:["ronit","happy","את זה לא שומעים כל יום בחדר הזה. אני שולחת צוות."]}],miss:{fx:{sec:-5,trust:-4},f:"hold",t:"הצוות הביטחוני החליט בלעדיך לשתוק. עכשיו זה גם הסוד שלך."}},{id:"m03",place:"knesset",open:510,close:780,who:["avi"],title:"חמישה מנדטים וקפה",pin:"השותף שמאיים לפרוש",concept:{n:"ממשלה קואליציונית",law:"חוק-יסוד: הממשלה, סעיף 28: הכנסת מביעה אי-אמון בממשלה ברוב חבריה (61 לפחות), ורק אם היא מביעה אמון בממשלה אחרת. זה נקרא אי-אמון קונסטרוקטיבי: לא מספיק להתנגד לממשלה, צריך להסכים על חלופה."},say:[["avi","sad","דנה ואורי, זוג צעיר מהעיר שלי, עובדים וחוסכים, ואין להם סיכוי לקנות דירה. אתמול הם התחילו לארוז."],["avi","angry","אני דורש 200 מיליון לדיור בפריפריה, עוד היום. אחרת חמשת חברי הכנסת שלי פורשים, ונשארים לך 59."]],asks:[{q:"מה באמת מטריד אותך, אבי?",who:"avi",mood:"sad",a:n=>n.aviOne?'בעוד חודש המפלגה שלי בוחרת יו"ר, ואני צריך להראות הישג. האמת? גם 100 מיליון, עם יעד ברור ותאריך, יספיקו לי.':"שנמאס לי לחזור הביתה עם הבטחות. פעם התפשרתי, וקיבלתי טקס בלי דירות. הפעם אני לא מתפשר.",set:n=>n.aviOne?"k_avi":"k_avi_no",secret:1},{q:"דיברת עם האופוזיציה?",who:"avi",mood:"surprised",a:"אני מדבר עם כולם. נחום מכין קפה מצוין. זה לא אומר כלום, חוץ מזה שכדאי למהר.",set:"k_avi_gid"},{q:"מאיפה יבוא הכסף?",who:"avi",mood:"sly",a:"שאלה מצוינת לשרת האוצר. אני מביא את הבעיה, היא מביאה את האקסל."}],ask:"מה התשובה שלך?",opts:[{t:"200 מיליון לדיור בפריפריה",pro:"עזרה לזוגות צעירים, והקואליציה יציבה",con:"פחות תקציב לכל נושא אחר",fx:{money:-2,avi:2,kupa:-1,trust:1},f:"house2",tell:"nira",news:"200 מיליון לדיור בפריפריה. מי ישלם?",end:["avi","happy","ככה מדברים! דנה ואורי, תפרקו את הארגזים!"]},{t:"100 מיליון, עם יעד ברור ותאריך",need:"k_avi",pro:"גם דיור, וגם נשאר תקציב",con:"חצי מהדירות, ושני הצדדים קצת מאוכזבים",fx:{money:-1,avi:1,trust:-1},f:"house1",tell:"lior",news:"פשרה בקואליציה: תוכנית דיור מצומצמת, עם תאריך",end:["avi","sly","איך ידעת שזה מה שאני צריך? לא חשוב. סגרנו."]},{t:"להבטיח עכשיו, ולמצוא תקציב אחר כך",pro:"שקט בקואליציה עד הערב",con:"זו הבטחה בלי כיסוי, ובערב יבדקו אותה",fx:{avi:1,kupa:-1},f:"promise",tell:"nira",news:"הובטח תקציב לדיור. באוצר לא יודעים מאיפה",end:["avi","happy","מצוין. אני כבר מצלם סרטון תודה. בלי לחץ."]},{t:"לסרב: אין מקור תקציבי",pro:"התקציב נשמר, והאוצר מרוצה",con:"אבי קרוב לפרישה",fx:{avi:-1,kupa:1,trust:1},f:"nohouse",tell:"sima",news:'"אין תקציב": {ראש|ראשת} הממשלה {סירב|סירבה} לשותף',end:["avi","angry","אז תסבירו את זה לדנה ולאורי. אני הולך לשתות קפה. עם נחום."]}],miss:{fx:{avi:-2},t:"אבי חיכה, הסתכל בשעון, והלך לדבר עם מישהו אחר."}},{id:"m04",place:"bank",open:570,close:870,who:["orna","david"],title:"התקציב לא מספיק לכולם",pin:"התקציב",kind:"budget",concept:{n:"תקציב המדינה ועצמאות בנק ישראל",law:'חוק-יסוד: משק המדינה, סעיף 3: תקציב המדינה נקבע בחוק, כלומר הכנסת מאשרת אותו. חוק בנק ישראל, תש"ע-2010: הבנק עצמאי, והוועדה המוניטרית שלו קובעת את הריבית.'},say:[["orna","firm","ברוכים הבאים לחדר הכי מבוקש במדינה. על כל שקל בתקציב מתחרים שלושה אנשים."],["david","calm","ואני כאן להזכיר בנימוס: הממשלה מציעה תקציב, והכנסת מאשרת אותו. את הריבית קובעים אצלנו."]],asks:[{q:"יש כסף שלא סיפרת לי עליו?",who:"orna",mood:"surprised",a:n=>n.surplus?`טוב. ההכנסות ממסים גבוהות מהתחזית. שמרתי ${n.surplus>1?"200 מיליון":"100 מיליון"} בצד, לשעת חירום.`:"לא. בדקתי פעמיים. לפעמים אין סודות, יש רק חשבון פשוט.",set:n=>n.surplus?"k_surplus":"k_nosurplus",secret:1},{q:"אדוני הנגיד, אפשר להוריד את הריבית? עוד היום?",who:"david",mood:"firm",a:"לא. אם הריבית תרד רק כי ביקשת, איש לא יסמוך על ההחלטות הבאות שלנו. בדיוק בשביל זה הבנק עצמאי.",set:"k_bank"},{q:"ומה אם פשוט ניקח הלוואה?",who:"david",mood:"worried",a:"אפשר, מדינות עושות את זה. אבל על חוב משלמים ריבית, והכסף הזה כבר לא יגיע לבתי הספר.",set:"k_debt"}],ask:"איך מגדילים את התקציב?",opts:[{t:"קיצוץ רוחבי בכל המשרדים",pro:"200 מיליון, בלי חוב ובלי מסים חדשים",con:"השירות לציבור ייפגע קצת, בכל תחום",fx:{money:2,trust:-4,kupa:1},f:"cut",tell:"ilana",news:"קיצוץ רוחבי בכל המשרדים. גם בחינוך",end:["orna","firm","כולם יצעקו באותה עוצמה. זה כמעט צדק."]},{t:"העלאת מסים",pro:"200 מיליון, והשירותים לא נפגעים",con:"לכל משפחה יישאר פחות כסף",fx:{money:2,trust:-5,rights:2},f:"tax",tell:"sima",news:"המסים עולים. בשוק כבר עושים חשבון מחדש",end:["orna","calm","אף אחד לא אוהב מסים. כולם אוהבים כבישים."]},{t:"לקחת הלוואה ולהגדיל את הגירעון",pro:"200 מיליון מיד, ואף אחד לא נפגע היום",con:"הדור הבא ישלם את החוב, ואותו לא שאלו",fx:{money:2,kupa:-1,sec:-1},f:"debt",tell:"nira",news:'הגירעון גדל. "מישהו ישלם את זה"',end:["david","worried","רשמתי לפניי. גם חברות דירוג האשראי רושמות."]},{t:"להשתמש ברזרבה של האוצר",need:"k_surplus",pro:"תוספת תקציב בלי מסים, חוב או קיצוץ",con:"לא תישאר רזרבה לשעת חירום",fx:n=>({money:n.surplus,sec:-4,kupa:-1}),f:"reserve",tell:"nira",news:"האוצר השתמש ברזרבה שנשמרה לשעת חירום",end:["orna","sad","שעת החירום שלי הגיעה מוקדם. בסדר. זה כסף של הציבור."]},{t:"להסתפק בתקציב הקיים",pro:"אף אחד לא משלם יותר",con:"חלק מהבקשות יידחו",fx:{kupa:1,trust:3},f:"nosource",news:"אין מסים חדשים, ואין גם תוספת תקציב",end:["orna","happy","משפט שלא שמעתי פה שנים. אני אמסגר אותו."]}],miss:{fx:{kupa:-1,trust:-3},t:"הדיון על התקציב התקיים בלעדיך, והסתיים בלי פתרון."}},{id:"m05",place:"square",open:660,close:930,who:["yael"],title:"הכיכר של יעל",pin:"התלמידים בכיכר",concept:{n:"השתתפות אזרחית",law:"בבחירות לרשויות המקומיות מצביעים מגיל 17, ולכנסת מגיל 18. אבל להפגין, לעתור לבית המשפט, להיבחר למועצת התלמידים ולפנות לנבחרי ציבור אפשר גם קודם."},say:[["yael","firm","שלום, אני יעל מבאר שבע. לכל מי שמאחוריי יש מבחן מחר, והם בחרו לבוא להפגין."],["yael","calm","אנחנו דורשים שני דברים: עוד יועצים חינוכיים בבתי הספר, ונציג תלמידים בוועדה שמתכננת את הרפורמה בבגרויות."]],asks:[{q:"מה התלמידים עצמם אומרים?",who:"yael",mood:"worried",a:"ערכנו סקר בקרב אלף תלמידים. ארבעה מכל עשרה כתבו שהם מרגישים חרדה כמעט כל יום. עוד לא פרסמנו. רציתי שתשמעו את זה קודם.",set:"k_survey",secret:1},{q:"למה נציג בוועדה, ולא רק פגישה?",who:"yael",mood:"sly",a:"כי בפגישה רק מקשיבים לנו. בוועדה תהיה לנו גם זכות הצבעה."},{q:"ואם התשובה היא לא?",who:"yael",mood:"firm",a:"אז נישאר בכיכר. כחוק, עם רישיון להפגנה ועם מגפון. הזמנו גם פיצה."}],ask:"מה {תגיד|תגידי} ליעל?",opts:[{t:"נציג תלמידים בוועדה, ותקציב ליועצים חינוכיים",pro:"התלמידים שותפים להחלטות, ומקבלים תמיכה",con:"עולה 100 מיליון, ושרת החינוך לא עודכנה מראש",fx:{money:-1,trust:6,rights:4},f:"youth",crowd:.25,tell:"ilana",news:"נציג תלמידים יישב בוועדת הבגרויות",end:["yael","happy","רגע, באמת? אני צריכה להודיע לכולם במגפון."]},{t:"נציג תלמידים בוועדה, בלי תוספת תקציב",pro:"התלמידים שותפים להחלטות, בלי עלות",con:"לא יתווספו יועצים חינוכיים השנה",fx:{trust:2,rights:3},f:"seat",crowd:.6,tell:"ilana",news:"נציג תלמידים בוועדה, אבל בלי תקציב ליועצים",end:["yael","calm","זה חצי ממה שביקשנו. נחזור לבקש את החצי השני."]},{t:"לפרסם איתם את הסקר ולפתוח דיון ציבורי",need:"k_survey",pro:"הבעיה עולה לסדר היום, והתלמידים שותפים",con:"הנתונים מביכים את הממשלה ומדאיגים את הציבור",fx:{trust:-3,rights:6},f:"survey",crowd:.4,tell:"ilana",news:"4 מכל 10 תלמידים מרגישים חרדה: הסקר נחשף בכיכר",end:["yael","happy","ידעתם שזה לא נוח, ועשיתם את זה. אני אספר גם את זה."]},{t:"לא עכשיו. יש משברים דחופים יותר",pro:"נשארים זמן ותקציב למשברים",con:"ההפגנה תגדל. הפגישה מתקצרת בחצי שעה",fx:{trust:-4,sec:3},time:-32,f:"later",crowd:1.6,news:'"אחרי המשברים": התלמידים נשארים בכיכר',end:["yael","angry","את זה אמרו גם לאחותי. היא כבר בת שלושים."]}],miss:{fx:{trust:-4},crowd:1.6,t:"אף אחד לא הגיע לכיכר. השלטים נעשו מצחיקים יותר, ופחות מנומסים."}},{id:"m06",place:"court",open:720,close:960,who:["shira"],title:"חבר טוב, מינוי בעייתי",pin:"המינוי של אייל",concept:{n:"שלטון החוק ומינהל תקין",law:'מנכ"ל משרד ממשלתי מתמנה בידי הממשלה, בלי מכרז, אבל ועדת מינויים בודקת אותו. לפי פסיקת בית המשפט, חוות דעת של היועצת המשפטית לממשלה מחייבת את הממשלה. יש על זה ויכוח ציבורי.'},say:[["shira","firm",'ביקשת למנות את אייל דור, היועץ הקרוב שלך, למנכ"ל משרד החירום. הוא מוכשר. זו לא הבעיה.'],["shira","calm","עד לפני שנה הוא היה שותף בחברה שמוכרת ציוד לאותו משרד. יש כאן חשש לניגוד עניינים, וועדת המינויים עוד לא בדקה אותו."]],asks:[{q:"מה יקרה אם אתעקש?",who:"shira",mood:"worried",a:'כבר מוכנה עתירה לבג"ץ. אם המינוי יישאר כמו שהוא, לא אוכל להגן עליו שם.',set:"k_petition",secret:1},{q:"מישהו אחר יכול למלא את התפקיד?",who:"shira",mood:"calm",a:"אולי, אבל לא בטוח שנמצא מישהו עד הלילה. אייל באמת מבין בסייבר. לכן זו החלטה של ממש, ולא עניין טכני."},{q:"את עובדת אצלי. למה את נגדי?",who:"shira",mood:"sly",a:"אני מייעצת לממשלה, ודואגת שהיא תפעל לפי החוק. לפעמים זה נראה כאילו אני נגדך. בדרך כלל זה חוסך לך כותרת מביכה."}],ask:"מה עושים עם המינוי?",opts:[{t:"לבטל את המינוי",pro:"מחזק את האמון בשירות הציבורי",con:"הלילה לא יהיה מומחה סייבר בתפקיד",fx:{trust:1,din:1,sec:-4},f:"drop",tell:"eyal",news:"המינוי של אייל דור בוטל",end:["shira","calm","תודה. עכשיו החלק הקשה: לספר לאייל לפני שהוא יקרא על זה בחדשות."]},{t:"להעביר לוועדת המינויים, עם הסדר ניגוד עניינים",pro:"גם מומחה וגם הליך תקין",con:"זה לוקח זמן, ולא בטוח שאייל יתמנה",fx:{trust:1,din:1,rights:2},time:35,f:"proper",tell:"eyal",news:"המועמד ייבדק בוועדת המינויים, כמו כולם",end:["shira","happy","שלוש חתימות, הצהרה אחת, ואפס כותרות. היופי שבשעמום."]},{t:"למנות עכשיו. האיום אמיתי",pro:"מומחה בתפקיד כבר הלילה",con:"בית המשפט עלול להקפיא את המינוי",fx:{sec:6,trust:3,din:-1,rights:-5},f:"push",tell:"boaz",news:"המינוי אושר, בניגוד לחוות הדעת",end:["shira","sad","זו החלטה שלך. חוות הדעת שלי תישאר בתיק, והתיק יגיע לבית המשפט."]}],miss:{fx:{din:-1,sec:-2},t:"המינוי נשאר תלוי באוויר. גם אייל."}},{id:"m07",place:"north",open:690,close:990,who:["moti"],title:"כיתה בלי חלונות",pin:"בתי הספר בצפון",concept:{n:"שלטון מקומי ושלטון מרכזי",law:"הרשות המקומית אחראית לשירותים היום-יומיים: תחזוקת מבנים, ניקיון, רישום לבתי הספר. אבל חלק גדול מהמימון ומהסמכויות נמצא בידי הממשלה. לכן הן תלויות זו בזו."},say:[["moti","angry","ברוכים הבאים לקריית הגליל. תסתכלו על הקומה השנייה. זה לא אוורור, אלה חלונות שבורים."],["moti","sad","ביקשתם מהתושבים לחזור, והם חזרו. אני צריך 100 מיליון לשיקום ארבעה בתי ספר. בלי זה הם יעזבו שוב."]],asks:[{q:"מה קרה לתקציב שכבר קיבלתם?",who:"moti",mood:n=>n.moti?"worried":"firm",a:n=>n.moti?"טוב... חלק ממנו הלך לתיקון כביש. הכביש היה מסוכן! אבל כן, התקציב נועד לבתי הספר.":"כל שקל הלך לשיקום בית הספר הראשון. הנה הקבלות. אני מסתובב איתן, כי תמיד שואלים.",set:n=>n.moti?"k_moti":"k_moti_ok",secret:1},{q:"תוך כמה זמן אפשר לפתוח את בתי הספר?",who:"moti",mood:"calm",a:"אם התקציב אצלי, שבועיים. אם הוא עובר דרך שישה משרדי ממשלה, תשאלו את הנכדים שלי."},{q:"מה ההורים אומרים?",who:"moti",mood:"sad",a:"ליאור מוועד ההורים שואל אותי כל בוקר אם לקנות ילקוט או מזוודה."}],ask:"איך עוזרים לקריית הגליל?",opts:[{t:"100 מיליון לעירייה, בלי פיקוח",pro:"הכי מהיר, ומחליט מי שמכיר את השטח",con:"קשה לבדוק לאן הלך הכסף",fx:{money:-1,trust:4,sec:1},f:"northfree",tell:"amal",news:"תקציב לשיקום הצפון, בלי תנאים",end:["moti","happy","שבועיים! רשמתם? תגידו לליאור: ילקוט."]},{t:"100 מיליון, בפיקוח של הממשלה",pro:"אפשר לוודא שהכסף מגיע ליעדו",con:"התהליך איטי יותר, והעירייה נעלבת",fx:{money:-1,trust:2,rights:2,din:1},f:"northctl",tell:"amal",news:"תקציב לשיקום הצפון, בפיקוח צמוד",end:["moti","firm","מפקח. שיביא קסדה וסנדוויץ'. יהיה לו הרבה מה לראות."]},{t:"העירייה תחזיר את כספי הכביש, והממשלה תשלים",need:"k_moti",pro:"פתיחה מהירה ושקיפות מלאה",con:"עולה 100 מיליון וחצי שעה, והטעות של מוטי נחשפת",fx:{money:-1,trust:6},time:30,f:"northdeal",tell:"amal",news:"הסכם עם קריית הגליל: כל הוצאה תפורסם לציבור",end:["moti","calm","לא נעים לי, אבל זה הוגן. בואו נחתום לפני שאתחרט."]},{t:"לדחות את השיקום לשנה הבאה",pro:"התקציב נשאר לצרכים אחרים",con:"משפחות עלולות לעזוב שוב",fx:{trust:-4,kupa:1},f:"northno",news:"שיקום בתי הספר בצפון נדחה לשנה הבאה",end:["moti","angry","אז תגידו לליאור: מזוודה."]}],miss:{fx:{trust:-5},t:"מוטי חיכה ליד שער בית הספר. בסוף הוא הלך, ואמר לכתבים שאף אחד לא בא."}},{id:"m08",place:"kafr",open:750,close:1020,who:["wasim"],title:"הרחוב הראשי נסגר בשבע",pin:"הביטחון האישי בכפר א-זיתון",concept:{n:"עקרון השוויון",law:'הכרזת העצמאות: "שויון זכויות חברתי ומדיני גמור לכל אזרחיה בלי הבדל דת, גזע ומין". הגנה מפני אלימות היא שירות שהמדינה חייבת לכל אזרח. ההכרזה אינה חוק, אבל בתי המשפט נעזרים בה, ופסקו שהשוויון הוא חלק מכבוד האדם.'},say:[["wasim","firm","אהלן. פעם הרחוב הזה היה פתוח עד חצות. היום סוגרים בשבע, כי מפחדים מהירי."],["wasim","angry","אנחנו אזרחים. אנחנו משלמים מסים. כשאני מתקשר למשטרה, אני רוצה שיענו לי כמו בכל עיר אחרת."],["wasim","happy","ויש גם חדשות טובות: נבחרת הרובוטיקה שלנו זכתה בתחרות הארצית. אבל היא מתאמנת במחסן. גם על זה רציתי לדבר."]],asks:[{q:"ומה איתך? אתה עצמך מרגיש בטוח?",who:"wasim",mood:"surprised",a:"...אף אחד לא שואל אותי את זה. בשבוע שעבר מצאתי מכתב איום ברכב. לא סיפרתי, כדי לא להפחיד את התושבים עוד יותר.",set:"k_wasim",secret:1},{q:"תחנת משטרה תפתור את זה?",who:"wasim",mood:"calm",a:"היא תעזור, אם השוטרים ידברו ערבית ויכירו את התושבים. תחנה שרק עוצרת אנשים לא תבנה אמון."},{q:"מה הצעירים צריכים?",who:"wasim",mood:"happy",a:"תדברו עם אמל, רכזת הנוער. היא תגיד לכם: עבודה, מגרש עם תאורה, ומישהו שיאמין בהם לפני שארגוני הפשיעה יגייסו אותם."}],ask:"מה הממשלה תעשה?",opts:[{t:"תחנת משטרה עם שוטרים דוברי ערבית",pro:"מענה קרוב ומהיר לתושבים",con:"עולה 100 מיליון, וצעירים חוששים משיטור יתר",fx:{money:-1,sec:5,trust:3,rights:1},f:"station",tell:"lior",news:"תחנת משטרה חדשה בכפר א-זיתון",end:["wasim","calm","סוף סוף מישהו יענה לטלפון. אני מבקש שגם תושבים יהיו בצוות ההקמה."]},{t:"תקציב לתעסוקה, לנוער ולמעבדת הרובוטיקה",pro:"טיפול בשורשי האלימות",con:"עולה 100 מיליון, ומי שמפחד היום יצטרך לחכות",fx:{money:-1,rights:5,trust:1,sec:-1},f:"jobs",tell:"lior",news:"תקציב לנוער ולתעסוקה בכפר א-זיתון",end:["wasim","happy","אמל תרקוד משמחה, והרובוט איתה. ואני עדיין אסגור את החלון בלילה."]},{t:"תוכנית משותפת, ואבטחה לראש המועצה",need:"k_wasim",pro:"שיטור קהילתי, והתושבים שותפים",con:"עולה 100 מיליון, וכל חלק בתוכנית מקבל פחות",fx:{money:-1,sec:2,rights:3,trust:2},time:15,f:"joint",tell:"lior",news:"כפר א-זיתון: התושבים יתכננו יחד עם המשטרה",end:["wasim","surprised","שאלת מה שלומי, ולא רק על המספרים. זה לא קורה הרבה."]},{t:"מבצע חיפושים נרחב, בלי תוספת תקציב",pro:"תפיסה מהירה של נשק",con:"החיפושים יפגעו גם בחפים מפשע",fx:{sec:5,trust:0,rights:-8},f:"sweep",tell:"boaz",news:"מבצע חיפושים בכפר א-זיתון",end:["wasim","angry","ביקשתי שיגנו על התושבים. לא שיחשדו בכולם."]}],miss:{fx:{rights:-5,trust:-3},t:"וסים אמר לתושבים שהפגישה נדחתה. הם לא הופתעו, וזה החלק העצוב."}},{id:"m09",place:"knesset",open:930,close:1155,who:["gideon"],title:"היריב מזמין לקפה",pin:"ראש האופוזיציה",concept:{n:"תפקיד האופוזיציה",law:"חוק הכנסת, סעיף 13: ראש הממשלה מזמין את ראש האופוזיציה לפחות פעם בחודש ומעדכן אותו בענייני המדינה. האופוזיציה מבקרת את הממשלה, מציגה חלופה לשלטון, ולפעמים גם תומכת בחוקים שלה."},say:[["gideon","sly","שמעתי שעובר עליך יום רגוע. קפה? אבי אומר שהוא מצוין."],["gideon","firm","לחוק הגנת הסייבר אין רוב. אני יכול לעזור, בתנאי אחד: ועדת בדיקה עצמאית שתבדוק מה קרה במתקן ההתפלה."]],asks:[{q:"אבי דיבר איתך?",who:"gideon",mood:"sly",a:"הוא שאל אם יש אצלנו מקום לחמישה. אמרתי שתמיד יש. כשממשלה מאבדת את הרוב, התפקיד שלי הוא להציע ממשלה אחרת.",set:"k_gid",secret:1},{q:"למה חשובה לך ועדה?",who:"gideon",mood:"firm",a:"כי ממשלה לא יכולה לבדוק את עצמה. כשאני הייתי בתפקיד שלך בדקו גם אותי, וגם אני לא אהבתי את זה."},{q:"מה תעשה אם אסרב?",who:"gideon",mood:"calm",a:"אבקר אותך במליאה, אדרוש תשובות ואנסה לגייס רוב. הכול כחוק. ובהנאה."}],ask:"מה עונים לנחום?",opts:[{t:"ועדת בדיקה, תמורת תמיכה בחוק",pro:"החוק יעבור, והציבור יקבל תשובות",con:"גם ההחלטות שלך ייבדקו",fx:{sec:4,trust:3,din:1,kupa:-1},f:"inquiry",tell:"ronit",news:"ועדת בדיקה עצמאית, בהסכמת האופוזיציה",end:["gideon","happy","יפה. אני עדיין רוצה להחליף אותך, אבל קודם שיהיו מים בברז."]},{t:"לעדכן אותו בכנות, בלי עסקה",pro:"יחסי עבודה תקינים",con:"לא בטוח שיהיה רוב לחוק",fx:{trust:2,rights:1,sec:1},f:"update",tell:"avi",news:"{ראש|ראשת} הממשלה {עדכן|עדכנה} את ראש האופוזיציה",end:["gideon","calm","תודה. החוק מחייב אותך לעדכן. הוא לא מחייב שיהיה נעים. והיה כמעט נעים."]},{t:"לסרב ולהתעמת איתו בפומבי",pro:"השותפים מתלכדים סביבך",con:"החוק נתקע, והאופוזיציה תנסה להפיל את הממשלה",fx:{avi:1,kupa:1,trust:1,sec:-3},f:"fight",news:"ויכוח סוער על מדרגות הכנסת",end:["gideon","firm","בסדר. ניפגש במליאה. תביאו רוב."]}],miss:{fx:{sec:-3},f:"nogid",t:"נחום שתה את שתי כוסות הקפה, והלך לבדוק כמה מנדטים חסרים לו."}}],ta={rina:{at:"water",late:["גיליתי מהטלפון שהמתקן שלי בכותרות. העובדים שלי שמעו על זה מהילדים שלהם.",{trust:-3,sec:-3}],hi:"באת בעצמך? מה קרה?".replace("באת","{באת|באת}"),a:["להסביר, ולתת לה לדבר עם התקשורת","תודה שסיפרת לי אישית. אני אדבר עם העובדים, ואחר כך מול המצלמות.",{trust:3,sec:3}],b:["להבטיח שלא יאשימו את העובדים סתם","זה חשוב להם. עכשיו הם ישתפו פעולה עם החקירה, ולא יפחדו ממנה.",{sec:4,din:-1}]},sima:{at:"market",late:["כולם פה כבר יודעים, ורק {מראש|מראשת} הממשלה לא שמענו. {אחלה|אחלה} יחס.".replace("{אחלה|אחלה}","אחלה"),{trust:-5}],hi:"נו, מה כבר עשיתם? תגידו מהר, יש לי תור.",a:["לומר לה את האמת, גם אם היא לא נעימה","לא אהבתי. אבל אמרת לי בפנים. קח עגבנייה.".replace("קח","{קח|קחי}"),{trust:4}],b:["להקשיב לה חמש דקות","חמש דקות בלי טלפון ביד! אני אספר על זה חודש.",{trust:3,rights:1}]},nira:{at:"bank",late:["שמעתי על ההחלטה ברדיו. ב'אחריות כלכלית' לא אוהבים הפתעות.",{kupa:-1,trust:-1}],hi:"אם הגעת לכאן בריצה, סימן שזה עלה כסף. כמה?",a:["להציג לה את כל המספרים","מספרים! סוף סוף. אני לא מסכימה, אבל אני מבינה. אנחנו נשארים.",{kupa:1}],b:["להתחייב שזו ההוצאה האחרונה","רשמתי, עם תאריך, ויש לי גם עד: המאבטח שלך.",{kupa:1,trust:1,vow:1}]},lior:{at:"north",late:["שוב שמענו בחדשות שמישהו אחר קיבל לפנינו. אני כבר מחפש את המזוודה.",{trust:-4}],hi:"{ראש|ראשת} הממשלה? פה? רגע, אני מוריד את המזוודה מהמיטה.",a:["להסביר למה זה היה דחוף יותר","לא כיף לשמוע. אבל כשמסבירים, אפשר לחכות. קצת.",{trust:4}],b:["לשאול מה הילדים צריכים מחר",'הסעה לבית ספר פתוח. זה הכול. תודה ששאלת על מחר, ולא על "בעתיד".',{trust:3,rights:1}]},ilana:{at:"square",late:["שרת החינוך מגלה בטיקטוק מה קורה בחינוך. נהדר.",{trust:-2,rights:-2}],hi:"למה יש לי עשרים שיחות מעיתונאים?",a:["לבקש ממנה להוביל את המהלך","אם זה אצלי, אני אדאג שזה יעבוד. אבל בפעם הבאה תעדכנו אותי חמש דקות קודם.",{trust:3,rights:1}],b:["להתנצל שלא עדכנת אותה קודם","ההתנצלות התקבלה. שרים לא שומעים את זה הרבה. ראשי ממשלה לא אומרים את זה הרבה.",{trust:2,rights:2}]},eyal:{at:"office",late:["שבע שנים אנחנו עובדים יחד, ושמעתי על זה מהתראה בטלפון.",{trust:-2,sec:-4}],hi:"רואים עליך. זה המינוי, נכון?",a:["לומר לו את האמת, בארבע עיניים","כואב. אבל תודה שבאת. אם תצטרכו אותי הלילה, אני זמין.",{sec:4}],b:["לבקש שיעזור כיועץ, בלי תפקיד רשמי","בלי כרטיס ביקור? טוב. את הסיסמאות לא שוכחים.",{sec:5,rights:-2}]},boaz:{at:"knesset",late:["קראתי בחדשות שהממשלה עוקפת את הכללים. המפלגה שלי קמה כדי למנוע את זה.",{din:-1,trust:-1}],hi:"לפני שאני אומר משהו לתקשורת, אני רוצה לשמוע אותך.",a:["לקבוע מועד לבדיקה משפטית","מועד זה דבר טוב. אני אעקוב. בינתיים נישאר.",{din:1,rights:1}],b:["להסביר מה הסכנה הלילה","הבנתי את הלחץ. אבל הלחץ עובר, והתקדים נשאר. אני עוקב.",{din:1}]},amal:{at:"kafr",late:["יישוב אחר קיבל תקציב, ואנחנו שמענו על זה ברדיו. הנוער פה כבר רגיל לזה, וזה מה שמדאיג אותי.",{trust:-2,rights:-3}],hi:"אהלן! הגעתם עד אלינו? אז זה או טוב מאוד, או רע מאוד.",a:["להסביר איך התקבלה ההחלטה","שקיפות זו התחלה טובה. עכשיו תסבירו גם לילדים. השאלות שלהם קשות יותר.",{trust:3,rights:2}],b:["לשמוע מה חסר במגרש","תאורה. הם משחקים עם פנסים של טלפון. אני רושמת שהבטחתם לבדוק.",{rights:4}]},ronit:{at:"office",late:["ועדת בדיקה לאנשים שלי, ואני שומעת על זה מהאופוזיציה.",{sec:-4}],hi:"ועדת בדיקה. לאנשים שלי. נכון?",a:["להסביר שבדיקה תגן גם עליהם","אם יבדקו גם למה דחו את בקשת התקציב, אעיד ראשונה.",{sec:3,trust:1}],b:["לתת לצוות לסיים קודם את הלילה","תודה. קודם מכבים את השרפה, אחר כך כותבים עליה דוח.",{sec:4}]},avi:{at:"market",late:["ישבת עם נחום, ואני שומע על זה ברדיו?",{avi:-1}],hi:"ראיתי אותך עם נחום. גם לך הוא עשה קפה?",a:["לספר לו בדיוק מה נאמר","טוב. כשמספרים לי, אני לא צריך לנחש. ואני גרוע בניחושים.",{avi:1}],b:["לצחוק, ולהזמין אותו לקפה אמיתי","סוכר אחד, ובלי אופוזיציה.",{avi:1}]}},Bn={water:{hid:{q:"יש לי ביד מסמך. ידעתם שמערכת המים פגיעה, והסתרתם מהציבור את הפריצה. למה?",who:"שתיקה"},open:{q:"פרסמתם את הפריצה מיד. לא הבהלתם את הציבור לחינם?"},secret:{q:"שאלה פשוטה. קרה היום משהו במערכת המים שהציבור צריך לדעת עליו?"}},coal:{promise:{q:"הבטחתם דיור לשותף הקואליציוני. באוצר אומרים שאין לזה סעיף בתקציב. יש כסף או אין?"},broken:{q:"שותף פרש לכם מהקואליציה באמצע היום. מי בעצם מנהל פה את המדינה?"},fine:{q:"הקואליציה שלכם מחזיקה מעמד. באיזה מחיר?"}},app:{push:{q:"בית המשפט הקפיא את המינוי של היועץ שלך. התעלמת מהחוק?"},money:{q:"כל אזור במדינה ביקש היום תקציב. מי נשאר בלי, ולמה?"},held:{q:"מינית יועץ קרוב בניגוד לחוות הדעת של היועצת המשפטית. בית המשפט לא עצר את זה. אז הכול בסדר?"}}},vx={hid:["הייתה פריצה, והיה צריך לומר את זה בבוקר","לא אוכל לפרט: כל פרט יעזור לתוקפים","המים ראויים לשתייה. חשוב יותר לדבר על בתי הספר"],secret:["כן. הייתה פריצה למתקן, ובחרתי לא לפרסם","יש אירוע בטיפול. לא אוכל לפרט, כדי לא לעזור לתוקפים","הצוותים שלנו מצוינים, ועל זה צריך לדבר"],open:["אולי הבהלתי. העדפתי שתשמעו את זה ממני","היה מה לפרסם, ויש חלק שלא אוכל לפרט","הציבור שלנו חזק, וזה הסיפור האמיתי"],promise:["הבטחתי לפני שבדקתי אם יש כסף. טעות שלי","המשא ומתן נמשך, ולכן לא אוכל לפרט סכומים","דיור הוא נושא חשוב, ולכולם מגיע בית"],broken:["הממשלה נחלשה היום, וחלק מזה באחריותי","יש שיחות הלילה. לא אוכל לפרט עם מי","היה יום ארוך, והספקנו המון"],fine:["ויתרנו על דברים כדי להישאר יחד, וזה המחיר","ההסכמות גלויות. על השיחות עצמן לא אוכל לפרט","העיקר שיש יציבות, ואפשר לעבוד"],push:["הזהירו אותי, והמשכתי בכל זאת. בית המשפט עצר","העניין בבית המשפט, ולכן לא אוכל לפרט","הוא איש מוכשר, וכולם יודעים את זה"],held:["המינוי בתוקף, אבל אני {מבין|מבינה} למה זה נראה רע","יש חוות דעת, ולא אוכל לפרט ממנה כאן","מה שחשוב הוא שהמשרד עובד"],money:["לא היה מספיק לכולם, ויש מי שנשאר בלי","התקציב עדיין לא נסגר, ולכן לא אוכל לפרט הכול","כל אזור במדינה יקר לנו"]},xx=n=>{const t=[...Object.entries(Bn.water),...Object.entries(Bn.coal),...Object.entries(Bn.app)].find(e=>e[1].q===n)[0];return vx[t].map((e,i)=>({t:e,k:["truth","limit","spin"][i]}))},_x={bad:{truth:["surprised","תשובה ישרה. הכנתי שלוש שאלות המשך, ואני כבר לא צריכה אותן.",{trust:5,sec:-2}],limit:["firm","יש סיבה, והיא נשמעת אמיתית. הצופים יחליטו אם היא מספיקה.",{trust:-1,sec:2}],spin:["angry","שאלתי על משהו אחר. המסמך יעלה לאתר עוד דקה.",{trust:-5,sec:3}]},good:{truth:["calm","ברור. לא מחמיא לכם, אבל ברור.",{trust:4,sec:-1}],limit:["calm","הבנתי מה אי אפשר לומר, וגם למה. זה נדיר.",{trust:1,sec:2}],spin:["sly","תשובה יפה. לשאלה שלא שאלתי.",{trust:-3,sec:2}]}},Mx=[{who:"savta",x:14,z:83,n:"סבתא רחל",l:["יוצאים לעבודה בלי מעיל? {ראש|ראשת} ממשלה עם נזלת זה משבר לאומי.","קחו עוגייה. בחשאי. גם למאבטח."],fx:{trust:1}},{who:"kid",x:42,z:25,n:"תאמר, בן 8",l:["אני יכול להיות ראש ממשלה?","כן? אז אני רוצה את הקורקינט, ושיעור מדעים בחוץ. בסדר, רק את הקורקינט."],fx:{trust:1}},{who:"tourist",x:2,z:29,n:"תייר אבוד",l:["סליחה, אתם עובדים פה? אני מחפש את הים.","ישר עד שנרטבים? מצוין. אתם מאוד נחמדים. תעבדו בתיירות."],fx:{trust:1}},{who:"barber",x:-41,z:69,n:"ספר בשוק",l:["אצלי בכיסא כולם אומרים מה הם חושבים באמת. חינם. התספורת עולה כסף.","רוצים סקר? השבוע: חצי בעד, חצי נגד, וכולם נגד החניה."],fx:{trust:1}},{who:"kid",x:128,z:-117,n:"ג׳וליאן, שוער",l:["אצלנו המגרש חשוך אחרי שש. אז אני שומע את הכדור.","יום אחד אעצור פנדל עם האוזניים. אבל עדיף תאורה."],fx:{rights:1}},{who:"savta",x:-30,z:-151,n:"חוה, גננת לשעבר",l:["לימדתי את ראש העיר להתחלק בצעצועים. את התוצאה רואים בתקציב.","חזרתי לפה ביום הראשון. מישהו צריך להשקות."],fx:{trust:1}},{who:"barber",x:-104,z:53,n:"דייג",l:["הים לא מצביע, ובכל זאת כולם מדברים בשמו.","אם תראו דג עם מחשב, זה כנראה ההאקר."],fx:{sec:1}},{who:"tourist",x:96,z:52,n:"אבא טרי",l:["נולדה לי בת לפני שעה! היא עוד לא קיבלה שום הבטחה מפוליטיקאי. תשאירו את זה ככה.","קוראים לה מאיה. היא תצביע בעוד 18 שנה. תתחילו להתאמץ."],fx:{trust:1}},{who:"savta",x:140,z:-80,n:"אום ח׳אלד",l:["תפאדלו, קפה. לא קפה של פוליטיקאים. קפה אמיתי.","כשאורח ממהר, נותנים לו כוס קטנה. כשהוא מקשיב, גדולה."],fx:{rights:1}},{who:"kid",x:-62,z:-22,n:"מתמחה בחדשות",l:["אפשר סלפי? זה לא לכתבה. טוב, זה קצת לכתבה.",'הכותרת: "{ראש|ראשת} הממשלה {עצר|עצרה} לסלפי". רואים? ככה נראית עיתונות חופשית.'],fx:{trust:1}}],gf={pub:["טוב שסיפרו לנו.","היו צריכים לפרסם? עכשיו כולם קונים מים."],part:["אז עיריות יודעות ואני לא?","אם זה עוזר לחקירה, בסדר."],house2:["אולי סוף סוף תהיה לי דירה!","200 מיליון? מהכיס של מי?"],house1:["יש תאריך! עם תאריך אפשר לתכנן.","זה רק חצי."],promise:["הבטיחו. נחיה ונראה.","יופי, צעד ראשון!"],nohouse:["לפחות לא מבזבזים.","ואיפה אני אגור?"],cut:["כולם מקצצים, גם אני.","התור לרופא יתארך."],tax:["שוב מס...","אם זה הולך לבתי חולים, אני בעד."],debt:["הבת שלי תשלם את זה.","לפחות לא היום."],reserve:["היה כסף כל הזמן?","טוב שמשתמשים בו."],nosource:["בלי מס חדש! יפה.","אז מה, גם בלי שירות?"],youth:["התלמידים עשו את זה!","ומי ישאל את המורים?"],seat:["נציג בוועדה זו התחלה.","נציג בוועדה לא עוזר נגד חרדה."],survey:["ארבעה מכל עשרה... גם אצלנו.","למה לפרסם דבר כזה?"],later:["יש דברים דחופים יותר.","תמיד יש דברים דחופים יותר."],drop:["ככה צריך. לפי הכללים.","חבל, הוא היה מקצוען."],proper:["שייבדק כמו כולם.","ובינתיים מי שומר?"],push:["יש איום, צריך לפעול!","חבר מביא חבר."],northfree:["ראש העיר מכיר את השטח.","מי בודק לאן הלך הכסף?"],northctl:["עם מפקח אני רגועה.","עוד מפקח, עוד עיכוב."],northdeal:["הכול שקוף, עם קבלות. ככה צריך.","הכסף היה צריך להגיע מזמן."],northno:["אי אפשר לממן הכול.","אז שוב הצפון מחכה."],station:["שיענו סוף סוף לטלפון.","רק שלא יעצרו סתם."],jobs:["עבודה לצעירים, זה הפתרון.","ומי ישמור עליי הלילה?"],joint:["התושבים שותפים. מעניין.","יותר מדי ועדות."],sweep:["סוף סוף מחפשים נשק.","חיפשו גם אצלי. למה?"],inquiry:["שיבדקו. גם אותם.","עוד ועדה?"],update:["טוב שהם מדברים.","מה, הם חברים עכשיו?"],fight:["שיעמדו על שלהם!","ומי יעביר את החוק?"],tv:["ראיתי את הראיון.","החלפתי ערוץ."],leak:["ידעו ולא אמרו לנו!","אני כבר לא יודעת למי להאמין."],any:["ראית את זה?","שוב התראה."]},bx=["אני... בסדר... תמשיכו...","יש אוטו משוריין. סתם מזכיר.","הפיזיותרפיסט שלי אוהב אותך.","בקורס אמרו: תמיד צמוד. לא אמרו כמה מהר.","ירידה! סוף סוף ירידה!","אפשר פגישה ארוכה עכשיו?"],yx={early:{h:"הולכים לבחירות",s:"הממשלה שרדה את היום רק אחרי שתמכה בפיזור הכנסת ובהקדמת הבחירות. עכשיו הציבור יחליט.",w:1},thin:{h:"עדיין בתפקיד, בקושי",s:"היום נגמר והממשלה שרדה. אבל רוב היעדים מהבוקר לא הושגו, והציבור שם לב.",w:0},fall:{h:"ממשלה חדשה בירושלים",s:"רוב חברי הכנסת הביעו אמון בממשלה אחרת. המעבר היה מהיר, חוקי, ודי שקט.",w:0},resign:{h:"{ראש|ראשת} הממשלה {התפטר|התפטרה}",s:'"בלי אמון הציבור אי אפשר להמשיך." התפטרות {ראש|ראשת} הממשלה היא התפטרות הממשלה כולה.',w:0},dark:{h:"לילה בלי מחשבים",s:"המתקפה השביתה את רוב המערכות. הצוותים עברו לעבודה ידנית, והציבור דורש תשובות.",w:0},open:{h:"הקלפים על השולחן",s:"היום {סיפר|סיפרה} {ראש|ראשת} הממשלה גם דברים לא נוחים. רבים כעסו. מעטים הופתעו.",w:1},shield:{h:"המתקפה נבלמה",s:"המערכות עובדות. עכשיו מתחיל הוויכוח על המחיר: כמה סמכויות ניתנו, ומי יפקח עליהן.",w:1},rights:{h:"זכויות האזרח נשמרו",s:"גם בלילה של מתקפה, הממשלה הגבילה את עצמה. המבקרים אומרים: אפשר היה לפעול מהר יותר.",w:1},bridge:{h:"הקואליציה החזיקה מעמד, איכשהו",s:"השותפים איימו, התווכחו ונשארו. הם כבר מכינים רשימת דרישות למחר.",w:1}},Di={call:[["itai","worried","סליחה על השעה. התוקפים פרצו שוב, דרך מתקן ההתפלה. המתקפה מתפשטת ממחשב למחשב."],["itai","firm","אפשר לעצור אותה אם ננתק ידנית את המערכות, לפני שהיא מגיעה אליהן. אבל קודם אני צריך אישור: אחרי מה מותר לנו לעקוב?"]],concept:{n:"הגבלת זכויות בשעת חירום",law:'חוק-יסוד: כבוד האדם וחירותו: לכל אדם זכות לפרטיות (סעיף 7), ומותר לפגוע בזכות רק בחוק שהולם את ערכי המדינה, לתכלית ראויה ובמידה שאינה עולה על הנדרש (סעיף 8, "פסקת ההגבלה"). גם תקנות שעת חירום לא יכולות להתיר פגיעה בכבוד האדם (חוק-יסוד: הממשלה, 39(ד)).'},opts:[{t:"רק מערכות שנפגעו, ל-48 שעות, בפיקוח שופט",pro:"הפרטיות נשמרת כמעט לכולם",con:"רואים פחות, והמתקפה מתפשטת מהר יותר",fx:{rights:6},f:"narrow",sp:1.06},{t:"כל תעבורת האינטרנט, ל-48 שעות",pro:"מזהים את התוקפים מהר",con:"גם הודעות של אזרחים מן השורה נסרקות",fx:{rights:-4,sec:3},f:"mid",sp:.95},{t:"כל מה שצריך, בלי הגבלת זמן",pro:"הסיכוי הטוב ביותר לעצור את המתקפה",con:"סמכות בלי תאריך סיום ובלי פיקוח. ספק אם היא חוקית",fx:{rights:-12,sec:5,din:-1},f:"wide",sp:.86}],nodes:[{at:"tv",n:"מרכז השידורים",d:"כדי שאפשר יהיה להזהיר את הציבור"},{at:"office",n:"חדר המצב",d:"כדי שכוחות החירום יוכלו לפעול בתיאום"},{at:"hospital",n:"בית החולים",d:"כדי שהמכשירים ימשיכו לעבוד"}]},Sx=[["חוק-יסוד: הממשלה","https://he.wikisource.org/wiki/חוק_יסוד:_הממשלה"],["חוק-יסוד: כבוד האדם וחירותו","https://he.wikisource.org/wiki/חוק_יסוד:_כבוד_האדם_וחירותו"],["חוק-יסוד: משק המדינה","https://he.wikisource.org/wiki/חוק_יסוד:_משק_המדינה"],["חוק-יסוד: השפיטה","https://he.wikisource.org/wiki/חוק_יסוד:_השפיטה"],["הכרזת העצמאות","https://he.wikisource.org/wiki/מגילת_העצמאות"],["חוק חופש המידע","https://he.wikisource.org/wiki/חוק_חופש_המידע"],["פסק הדין קול העם","https://versa.cardozo.yu.edu/node/518"],["חוק הכנסת","https://he.wikisource.org/wiki/חוק_הכנסת"],["חינוך ברשויות: מבקר המדינה","https://www.mevaker.gov.il/sites/DigitalLibrary/Documents/2023/2023-Shilton/2023-Shilton-304-Schools.pdf"],["חוק בנק ישראל","https://boi.org.il/bank-of-israel/about/boi_law2010/"]];let ue,Ss,Ts,Ln,As=/[?&]mute/.test(location.search);const Pi={},Ex=()=>As;function du(){if(!ue)try{ue=new(window.AudioContext||window.webkitAudioContext),Ss=ue.createGain(),Ss.gain.value=As?0:.8;const n=ue.createDynamicsCompressor();Ss.connect(n),n.connect(ue.destination),Ts=ue.createGain(),Ts.gain.value=.22,Ts.connect(Ss),Ln=ue.createGain(),Ln.gain.value=.6,Ln.connect(Ss);const t=ue.createOscillator(),e=ue.createBiquadFilter(),i=ue.createGain();t.type="sawtooth",t.frequency.value=60,e.type="lowpass",e.frequency.value=320,i.gain.value=0,t.connect(e),e.connect(i),i.connect(Ln),t.start(),Object.assign(Pi,{o:t,f:e,g:i});const s=ue.createBufferSource(),r=ue.createBuffer(1,ue.sampleRate*2,ue.sampleRate),a=r.getChannelData(0);for(let l=0;l<a.length;l++)a[l]=Math.random()*2-1;s.buffer=r,s.loop=!0;const o=ue.createBiquadFilter(),c=ue.createGain();o.type="bandpass",o.frequency.value=700,o.Q.value=.7,c.gain.value=0,s.connect(o),o.connect(c),c.connect(Ln),s.start(),Object.assign(Pi,{nf:o,ng:c,b:r}),gu()}catch{}}function wx(n){return As=!As,Ss&&Ss.gain.setTargetAtTime(As?0:.8,ue.currentTime,.05),As}const pu=(n,t,e,i,s)=>{n.gain.setValueAtTime(0,t),n.gain.linearRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(8e-4,t+e+s)};function Be(n,t=.2,e=.2,i="sine",s=0,r=Ln,a){if(!ue)return;const o=ue.createOscillator(),c=ue.createGain(),l=ue.currentTime+s;o.type=i,o.frequency.setValueAtTime(n,l),a&&o.frequency.exponentialRampToValueAtTime(a,l+t),pu(c,l,.006,e,t),o.connect(c),c.connect(r),o.start(l),o.stop(l+t+.05)}function qi(n,t,e,i,s=0,r=1){if(!ue||!Pi.b)return;const a=ue.createBufferSource(),o=ue.createBiquadFilter(),c=ue.createGain(),l=ue.currentTime+s;a.buffer=Pi.b,o.type="bandpass",o.Q.value=r,o.frequency.setValueAtTime(e,l),o.frequency.exponentialRampToValueAtTime(i,l+n),pu(c,l,n*.25,t,n*.8),a.connect(o),o.connect(c),c.connect(Ln),a.start(l,Math.random()),a.stop(l+n+.1)}const Dr=()=>1+(Math.random()-.5)*.05,hc={hover(){Be(900*Dr(),.04,.04,"triangle")},click(){Be(420*Dr(),.09,.22,"triangle"),Be(840,.05,.08,"sine",.02)},page(){qi(.18,.2,1800,900)},blip(n=1){Be((n<1?230:170)*(n===1?1:1.6)*Dr(),.05,.05,"triangle")},news(){qi(1.6,.35,240,2600),[0,.09,.18].forEach((n,t)=>Be(523*[1,1.26,1.5][t],.5,.12,"triangle",n))},good(){[659,784,988].forEach((n,t)=>Be(n,.35,.14,"triangle",t*.07))},bad(){Be(220,.4,.2,"sawtooth",0,Ln,150),Be(165,.5,.15,"triangle",.08)},coin(){Be(1250*Dr(),.25,.12),Be(1870*Dr(),.35,.08,"sine",.05)},bump(){Be(110,.18,.35,"sine",0,Ln,55),qi(.12,.2,500,200)},phone(){for(let n=0;n<4;n++)Be(n%2?880:1100,.09,.12,"square",n*.1)},alarm(){Be(440,.5,.16,"sawtooth",0,Ln,660),Be(660,.5,.16,"sawtooth",.5,Ln,440)},gavel(){qi(.08,.5,900,300),Be(140,.12,.4,"square",0,Ln,80)},save(){[392,523,659,784].forEach((n,t)=>Be(n,.4,.16,"triangle",t*.06))},dark(){Be(90,1.6,.4,"sawtooth",0,Ln,32),qi(1.2,.3,900,90)},cheer(){for(let n=0;n<6;n++)qi(.7,.12,700+n*160,900+n*140,n*.05,3)}};function mu(n,t,e){if(!ue)return;const i=ue.currentTime;Pi.g.gain.setTargetAtTime(Math.min(.11,n*.009),i,.08),Pi.o.frequency.setTargetAtTime(48+n*7+(t?30:0),i,.08),Pi.f.frequency.setTargetAtTime(200+n*38,i,.1),Pi.ng.gain.setTargetAtTime(Math.min(.09,n*n*3e-4)+(e?0:.04*Math.min(1,n/8)),i,.1),Pi.nf.frequency.setTargetAtTime(500+n*50,i,.1)}let Ga=0,Ms="day";const ha=n=>{Ms=n},vf={dawn:[0,2,4,7,9],day:[0,2,4,7,9,11],eve:[0,1,4,5,7,8],night:[0,2,3,7,8],race:[0,1,3,7,8]};function gu(){const n=Ms==="race"?152:Ms==="night"?76:98,t=60/n/2;if(ue&&!document.hidden&&!As){const e=vf[Ms]||vf.day,i=Ms==="night"||Ms==="race"?146.8:164.8,s=Ga%16,r=[0,5,3,4][(Ga>>4)%4];if(s%8===0&&Be(i/2*2**(e[r%e.length]/12),t*7,.35,"triangle",0,Ts),[0,3,6,8,11,14].includes(s)&&Math.random()<.86){const a=i*2**((e[(r+s*3+(Ga>>5))%e.length]+(s>8?12:0))/12);Be(a*2,.5,.28,"triangle",0,Ts),Be(a*4,.18,.05,"sine",0,Ts)}Ms==="race"?(s%2===0&&Be(i/2,.12,.3,"sawtooth",0,Ts),s%4===0&&qi(.05,.25,4e3,2500)):s%4===2&&qi(.04,.05,5200,4200),Ga++}setTimeout(gu,t*1e3)}const Pt=(n,t=document)=>t.querySelector(n),vu=Pt("#ui");function ce(n,t="",e="div",i=vu){const s=document.createElement(e);return s.className=n,s.innerHTML=t,i&&i.append(s),s}let xu="m";const _u=n=>{xu=n},se=n=>String(n??"").replace(/\{([^|{}]*)\|([^}]*)\}/g,(t,e,i)=>xu==="f"?i:e),xi=n=>(n=Math.floor(n),String(Math.floor(n/60)%24).padStart(2,"0")+":"+String(n%60).padStart(2,"0")),Tx={phone:'<path d="M6 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A16 16 0 0 1 4 5.700 2 2 0 0 1 6 3.500Z"/>',night:'<path d="M19 14.500A8 8 0 0 1 9.500 5 8 8 0 1 0 19 14.500Z"/>',trust:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10C19.5 15.400 12 20 12 20Z"/>',sec:'<path d="M12 3.500l7 2.700v5.300c0 4.500-3 7.600-7 9-4-1.400-7-4.500-7-9V6.200Z"/>',rights:'<path d="M12 4v16M7 20h10M5 7.500h14M5 7.500l-2.500 6h5ZM19 7.500l-2.500 6h5Z"/>',money:'<circle cx="12" cy="12" r="8"/><path d="M12 7.500v9M14.500 9.500c-1-1.500-5-1.300-5 .8 0 2.300 5 1.200 5 3.500 0 2.200-4 2.300-5 .7"/>',map:'<path d="M9 4 3.500 6.500v13.500L9 17.500l6 2.500 5.500-2.500V4L15 6.500 9 4ZM9 4v13.500M15 6.500V20"/>',book:'<path d="M5 4.500h12a2 2 0 0 1 2 2V20H7a2 2 0 0 1-2-2ZM5 18a2 2 0 0 1 2-2h12M9 8.500h6"/>',sound:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',mute:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM16 9.500l5 5M21 9.500l-5 5"/>',seat:'<path d="M7 4v8h10V4M5 12h14v4H5ZM7 16v4M17 16v4"/>',news:'<path d="M4 6h13v13H6a2 2 0 0 1-2-2ZM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 12.500h7M7 16h4"/>'},mi=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${Tx[n]}</svg>`,ao={trust:"אמון",sec:"ביטחון",rights:"זכויות",money:"תקציב"},ol=(()=>{const n=[],t=[[46,16],[57,20],[68,24],[79,28],[90,32]];for(const[e,i]of t)for(let s=0;s<i;s++){const r=Math.PI*(s+.5)/i;n.push([r,e])}return n.sort((e,i)=>e[0]-i[0]),n.slice(0,120)})();function Mu(n){let t=0,e="";const i=a=>n.left.includes(a),s=[];for(const a in Qr)if(!i(a))for(let o=0;o<Qr[a].s;o++)s.push(a);for(const[a,o]of ol){const c=s[t]?"c-"+s[t]:"c-op";e+=`<circle cx="${(100+Math.cos(a)*o).toFixed(1)}" cy="${(98-Math.sin(a)*o).toFixed(1)}" r="4.100" class="${c}"/>`,t++}const r=(ol[59][0]+ol[60][0])/2;return`<svg class="house" viewBox="0 0 200 104">${e}<path d="M${100+Math.cos(r)*36} ${98-Math.sin(r)*36}L${100+Math.cos(r)*97} ${98-Math.sin(r)*97}" class="half"/></svg><b>${s.length}</b><div class="risks">${["avi","kupa","din"].filter(a=>n[a]===1&&!i(a)).map(a=>`<em class="risk">${fc[a]} על הסף</em>`).join("")}</div>`}function De(n,t="",e=4200){const i=ce("toast "+t,n,"div",Pt("#toasts"));for(setTimeout(()=>{i.classList.add("out"),setTimeout(()=>i.remove(),400)},e);Pt("#toasts").children.length>3;)Pt("#toasts").firstChild.remove();return i}const fc={avi:"קול השכונות",kupa:"אחריות כלכלית",din:"כללי המשחק"},gn=n=>Object.entries(n||{}).filter(([t,e])=>fc[t]&&e).map(([t,e])=>`<span class="fx ${e>0?"up":"dn"}">${fc[t]}: ${e>0?"מרוצים יותר":"כועסים יותר"}</span>`).join("")+Object.entries(n||{}).filter(([t,e])=>ao[t]&&e).map(([t,e])=>`<span class="fx ${e>0?"up":"dn"}">${mi(t)}${ao[t]} <i dir="ltr">${e>0?"+":"−"}${t==="money"?Math.abs(e)*100:Math.abs(e)}</i>${t==="money"?" מיליון":""}</span>`).join("");function bu(n,t,e){const i=ce("opts","","div",n);return t.forEach((s,r)=>{const a=ce("opt"+(s.cls?" "+s.cls:""),`<kbd>${r+1}</kbd><span><b>${se(s.t)}</b>${s.pro?`<small><i class="pl">+</i>${se(s.pro)}</small><small><i class="mi">−</i>${se(s.con)}</small>`:""}${s.sub?`<small>${se(s.sub)}</small>`:""}</span>`,"button",i);a.style.animationDelay=r*70+"ms",a.onmouseenter=()=>hc.hover(),a.onclick=()=>{i.dataset.done||(i.dataset.done=1,hc.click(),a.classList.add("picked"),setTimeout(()=>e(s,r),140))}}),n._w=i,i}addEventListener("keydown",n=>{if(/^[1-9]$/.test(n.key)){const t=[...document.querySelectorAll(".opts")].filter(i=>!i.dataset.done&&i.offsetParent).at(-1),e=t&&t.children[+n.key-1];e&&e.click()}});const xn=new URLSearchParams(location.search),zt=hc,Re=(n,t,e)=>Math.max(t,Math.min(e,n)),Me=(n,t,e,i)=>Math.hypot(n-e,t-i),oo=ce("load","<h2>המדינה מתעוררת</h2><i><b></b></i>"),fa=async n=>{Pt("b",oo).style.width=n+"%",await new Promise(t=>setTimeout(t,20))};await fa(15);await Promise.all([document.fonts.load("40px Secular","אב"),document.fonts.load("20px Heebo","אב")]).catch(()=>{});await fa(30);let qe;try{qe=new Fv({canvas:Pt("#c"),antialias:xn.get("fx")==="0",powerPreference:"high-performance"})}catch(n){throw oo.innerHTML="<h2>המחשב לא הצליח להציג תלת-ממד</h2><p>אפשר לנסות דפדפן כרום מעודכן, או להפעיל האצת חומרה בהגדרות.</p>",n}qe.shadowMap.enabled=!0;qe.shadowMap.type=_c;qe.shadowMap.autoUpdate=!1;const Mn=new $f,qt=new Hn(52,innerWidth/innerHeight,.15,900),ea=$v(Mn);await fa(70);ea.group.updateMatrixWorld(!0);ea.group.traverse(n=>{n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1});const ki=Kv(Mn),Ie=Jv(qe),In=ki.sun;Object.assign(In.shadow.camera,{left:-50,right:50,top:50,bottom:-50,near:10,far:420});In.shadow.bias=-7e-4;In.shadow.normalBias=.07;let yu=50,xf=0;const Su=n=>{xf!==n&&(xf=n,Object.assign(In.shadow.camera,{left:-n,right:n,top:n,bottom:-n}),In.shadow.camera.updateProjectionMatrix(),qe.shadowMap.needsUpdate=!0)},Eu=n=>{const t=[1024,1536,2048][n];In.shadow.map&&(In.shadow.map.dispose(),In.shadow.map=null),In.shadow.mapSize.set(t,t),qe.setPixelRatio(Math.min(devicePixelRatio,n===2?1.25:n===1?1:.8)),de.uDot.value=n?1:0,qt.far=n===0?270:n===1?480:900,ki.mesh.scale.setScalar(n===0?.29:n===1?.5:1);const e=n===0?34:50;yu=e,Su(e),qt.updateProjectionMatrix()};Ie.onTier=Eu;Eu(Ie.tier);const wu=()=>{qe.setSize(innerWidth,innerHeight),qt.aspect=innerWidth/innerHeight,qt.updateProjectionMatrix()};addEventListener("resize",wu);wu();const Ax=()=>{const n=Sr(xn.has("seed")?+xn.get("seed"):Math.random()*1e9|0);return{aviOne:n()<.65,moti:n()<.6,surplus:[0,1,1,2][n()*4|0],leak:840+n()*110|0,leaks:n()<.6,freeze:n()<.5,q:n()*6|0}};let A;const Cx=()=>({min:390,...gx,left:[],flags:{},known:{},done:[],picks:[],missed:[],prio:[],notes:[],log:[],told:0,late:0,met:[],v:Ax(),phase:"title",vote:0,head:"יום חדש. מה כבר יכול לקרות?",nodes:{}});A=Cx();const lo=["trust","sec","rights"],Ls=()=>Object.entries(Qr).reduce((n,[t,e])=>n+(A.left.includes(t)?0:e.s),0),nn={},ke=n=>nn[n]||(nn[n]=(()=>{const t=new Hc(Zn[n]);return t.g.visible=!1,Mn.add(t.g),t})()),Ge=(n,t,e,i)=>{n.g.position.set(t,ye(t,e)+.02,e),n.g.rotation.y=i,n.g.visible=!0},B={x:22,z:76,y:0,h:Math.PI,v:0,st:0,b:1,lean:0,shake:0},Sn=new Dn,eo=ix();Sn.add(eo);Mn.add(Sn);let Ci;const Gc=n=>{Ci&&Sn.remove(Ci.g),Ci=new Hc(Zn[n==="f"?"pmF":"pmM"]),Ci.lock=!0,Ci.g.position.set(0,.18,-.06),Ci.u.pose.value.set(.62,1,.62,0),Sn.add(Ci.g)};Gc("m");const Vn=ke("danny");Vn.p={x:20,z:78,v:0,ry:0};Ge(Vn,20,78,0);const uc=Mx.map(n=>{const t=new Hc(Zn[n.who]);return Mn.add(t.g),Ge(t,n.x,n.z,Math.random()*6),t.c=n,t}),cn=Sr(77),os=[];for(let n=0;n<46;n++){const t=si[cn()*si.length|0],e=cn()<.5?1:-1;os.push({k:"walk",p:t,i:cn()*(t.length-1)|0,t:cn(),d:cn()<.5?1:-1,s:e*(4.7+cn()*.5),sp:1.1+cn()*.6,x:0,z:0,y:0,ry:0,v:0})}for(const[n,t]of[[7,"market"],[4,"hospital"],[4,"knesset"],[4,"north"],[5,"kafr"],[3,"court"],[2,"tv"]])for(let e=0;e<n;e++){const i=Ps.map(c=>[Me(c[0],c[1],...Se[t]),c]).sort((c,l)=>c[0]-l[0])[0][1],s=cn()*6.28,r=(t==="market"?.52:.62+cn()*.2)*i[2],a=i[0]+Math.cos(s)*r,o=i[1]+Math.sin(s)*r;os.push({k:"stand",x:a,z:o,y:ye(a,o),ry:cn()*6.28,v:0})}const $c=[];for(let n=0;n<34;n++){const t=n<12?0:n<22?1:2,e=[12,10,12][t],i=Math.PI*(1.12+.76*((n-[0,12,22][t])/(e-1))),s=4.6+t*1.5,r=30+Math.cos(i)*s+(cn()-.5)*.5,a=36.5+Math.sin(i)*s+(cn()-.5)*.5,o={k:"demo",x:r,z:a,y:ye(r,a),ry:Math.PI/2-i+Math.PI+(cn()-.5)*.4,v:0,idx:n,on:n<20,arms:n%3===0?.75:0};o.x0=r,os.push(o),$c.push(o)}const Fr=new nx(Mn,os),Tu=[];{const n=["גם אנחנו פה","יש לי מבחן מחר","מקשיבים?","נציג בוועדה!","גם לנו יש קול","יועצת לכל שכבה","לא רק ציונים"];$c.filter(t=>t.idx%3===1).forEach((t,e)=>{const i=new Ye;i.tube([0,0,0],[0,1.5,0],.022,.022,"#b98552",5),i.box(1.15,.72,.03,"#fff6e4",0,1.3,0,.01);const s=new Dn;s.add(i.mesh(be.wall));const r=new Oe(new vi(1.1,.66),new oa({map:kn(n[e%7],{bg:["#fff6e4","#f2b33d","#e8603f"][e%3],fg:"#17365e",w:256,h:154,font:46}),toneMapped:!1}));r.material.color.set("#d9d4ca"),r.position.set(0,1.66,.03),s.add(r),s.position.set(t.x+Math.sin(t.ry+1.4)*.3,t.y+.9,t.z+Math.cos(t.ry+1.4)*.3),s.rotation.y=t.ry,s.scale.setScalar(.8),Mn.add(s),Tu.push([s,t])})}const Wc=n=>$c.forEach(t=>t.on=t.idx<n),ll=(()=>{const n=new Ye;n.ball(.12,"#7f8ba6",0,.14,0,.8,.8,1.35,7),n.ball(.065,"#5d6a88",0,.26,.13,1,1,1,6),n.box(.02,.02,.05,"#e8a23a",0,.25,.2,.005),n.box(.34,.02,.14,"#93a0ba",0,.19,-.02,.005);const t=n.mesh(be.wall),e=new pr(t.geometry,be.wall,26);return e.frustumCulled=!1,Mn.add(e),{im:e,a:Array.from({length:26},()=>({x:34+cn()*9,z:30+cn()*6,f:0,vx:0,vz:0,y:0,h:cn()*6}))}})(),Js=(()=>{const n=new $n;n.moveTo(-.55,-.3),n.lineTo(0,.35),n.lineTo(.55,-.3),n.lineTo(.55,-.02),n.lineTo(0,.65),n.lineTo(-.55,-.02);const t=new Nc(n);t.rotateX(-Math.PI/2),t.rotateY(Math.PI);const e=new pr(t,new oa({color:"#ff7a4d",transparent:!0,opacity:.92,side:vn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),40);return e.frustumCulled=!1,Mn.add(e),e})(),er=new Oe(new po(1.7,1.7,26,28,1,!0),new Yn({transparent:!0,depthWrite:!1,side:vn,uniforms:{c:{value:new kt("#ff7a4d")},t:de.uTime,a:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;uniform float t,a;void main(){float s=step(.5,fract(v.y*9.-t*.5));gl_FragColor=vec4(c*1.15,pow(1.-v.y,2.2)*(.34+.2*s)*a);}"}));Mn.add(er);const fn=ce("hud off");fn.innerHTML=`<div id="clock" class="plate"><b></b><span></span></div><div id="house"></div><div id="gauges" class="plate"></div><div id="todo"></div><div id="toasts"></div><div id="race"></div><div id="place"></div><div id="act" class="plate"></div><div id="bar"><button class="ib" id="bm" title="מפה (M)">${mi("map")}</button><button class="ib" id="bj" title="יומן (J)">${mi("book")}</button><button class="ib" id="bs" title="קול (N)">${mi(Ex()?"mute":"sound")}</button></div><div id="keys" class="plate"></div><div id="batt" class="plate">סוללת טורבו<u><i></i></u></div><div id="pins"></div>`;Pt("#bm").onclick=()=>Du();Pt("#bj").onclick=()=>jc();Pt("#bs").onclick=()=>{Pt("#bs").innerHTML=mi(wx()?"mute":"sound")};const _f={trust:55,sec:50,rights:55};let gr=0,na=0,cl="";function Is(){gr=7;const n=Pt("#gauges"),t=i=>`<div class="g ${A[i]<22?"low":""}" data-k="${i}"><span class="lb">${mi(i)}${ao[i]}</span><b>${Math.round(A[i])}</b><u class="${A[i]>=_f[i]?"ok":""}"><i style="width:${Re(A[i],0,100)}%"></i><s style="right:${_f[i]}%"></s></u></div>`,e=A.money;n.innerHTML=lo.map(t).join("")+`<div class="g ${e<0?"low":""}" data-k="money"><span class="lb">${mi("money")}תקציב</span><b style="direction:rtl;white-space:nowrap"><span dir="ltr">${e<0?"−":""}${Math.abs(e)*100}</span> <small style="font-size:13px;font-weight:400">מיליון ₪</small></b><div id="coins">${"<i></i>".repeat(Math.max(0,e))}${'<i class="debt"></i>'.repeat(Math.max(0,-e))}</div></div>`,Pt("#house").innerHTML=Mu(A)}function Ce(n,t){const e=typeof n=="function"?n(A.v):n||{};for(const i in e)lo.includes(i)?A[i]=Re(A[i]+e[i],0,100):i==="money"?(A.money+=e[i],A.money<0&&e[i]<0&&(A.trust=Re(A.trust-2,0,100),A.kupa=Re(A.kupa-1,0,4),De("<b>נכנסת לגירעון</b>ההוצאות גדולות מהתקציב, ועל החוב משלמים ריבית.","bad")),zt.coin()):["avi","kupa","din"].includes(i)&&(A[i]=Re(A[i]+e[i],0,4));t&&A.log.push({t:A.min,why:t,fx:e}),Is();for(const i in e){const s=Pt(`#gauges [data-k=${i}]`);s&&s.classList.add("pop")}for(const i of["avi","kupa","din"])A[i]<=0&&!A.left.includes(i)&&(A.leaving=A.leaving||i);return e}let fe=[],Ue=null,sr=new Map;function _o(n){n.o=n.open,n.c=n.close,A.prio.includes(n.id)?(n.o=A.prio[0]===n.id?420:n.o-40,n.c+=50):Zi.some(t=>t.id===n.id)&&(n.c-=90),A.push===n.id&&(n.c=Math.min(n.c,A.min+75))}function Xe(){if(fe=[],A.phase==="day"){for(const e of ri)A.done.includes(e.id)||A.missed.includes(e.id)||A.min>=e.o-60&&fe.push({id:e.id,at:e.place,n:e.pin,m:e,soon:A.min<e.o,left:e.c-A.min,o:e.o});A.min>=1140&&fe.push({id:"tv",at:"tv",n:"ראיון בשידור חי",left:1260-A.min,o:1170,soon:A.min<1170}),Qt&&fe.push({id:"tell",at:ta[Qt.who].at,n:"לספר ל"+Xn[Qt.who][0],tell:1,left:0}),A.vote&&fe.push({id:"vote",at:"knesset",n:"הצבעת אי-אמון",vote:1,left:A.vote-A.min})}if(A.phase==="night")for(const e of Di.nodes)A.nodes[e.at]||fe.push({id:e.at,at:e.at,n:e.n,node:e,left:0,d:e.d});fe.sort((e,i)=>(i.tell?3:i.vote?2:i.soon?0:1)-(e.tell?3:e.vote?2:e.soon?0:1)||e.left-i.left),fe.find(e=>e.id===Ue)||(Ue=(fe.find(e=>!e.soon&&e.id===A.prio[0])||fe.find(e=>!e.soon)||fe[0])?.id||null),Qt&&(Ue="tell");const n=Pt("#todo");n.innerHTML="";{const e=fe.filter(i=>!i.soon).map(i=>i.id).join();e!==cl&&(fe.filter(i=>!i.soon).length>cl.split(",").filter(Boolean).length&&(na=6),cl=e)}const t=fe.length-1;for(const e of[...fe.filter(i=>i.id===Ue),...fe.filter(i=>i.id!==Ue)].slice(0,5)){const i=ce(`td ${e.id===Ue?"sel":""} ${e.tell?"tell":e.vote?"vote":""} ${e.soon?"soon":""} ${!e.tell&&!e.node&&e.left<45?"hot":""}`,`<b>${se(e.n)}</b><small>${Qe[e.at].n}</small><time>${e.tell?"עכשיו":e.node?"":e.soon?xi(e.o):"עד "+xi(A.min+Math.max(0,e.left))}</time>`,"button",n);i.onclick=()=>{Ue=e.id,zt.click(),Xe()}}t>0&&ce("more",`${t===1?"עוד מקום אחד מחכה":`עוד ${t} מקומות מחכים`} <kbd>Tab</kbd>`,"div",n);for(const[e,i]of sr)fe.find(s=>s.id===e)||(i.remove(),sr.delete(e));for(const e of fe){let i=sr.get(e.id);i||(i=ce("pin","<div></div>","div",Pt("#pins")),sr.set(e.id,i)),i.className=`pin ${e.id===Ue?"sel":""} ${e.tell?"tell":e.vote?"vote":""}`,i.t=e}for(const e of ri){const i=A.phase==="day"&&!A.done.includes(e.id)&&!A.missed.includes(e.id)&&A.min>=e.o-60&&!(e.id==="m09"&&!A.done.includes("m03")&&!A.missed.includes("m03"));e.who.forEach((s,r)=>{const a=ke(s);if(i){const o=Se[e.place];Ge(a,o[0]+(r?1.15:0)+(e.id==="m05",0),o[1]+(e.id==="m05"?1.5:-2.2)+(r?.25:0),0)}else!oe&&!(Qt&&Qt.who===s)&&(a.g.visible=!1)})}if(Qt){const e=ke(Qt.who),i=ta[Qt.who].at,s=Se[i];Ge(e,s[0]+2.6,s[1]+1.6,-.4)}if(A.phase==="day"&&A.min>=1140){const e=Se.tv;Ge(ke("noa"),e[0]-.9,e[1]-.9,0)}}const ia=()=>fe.find(n=>n.id===Ue);let Qt=null,sa=[null,null,null],Rx=0;function co(n,t,e,i,s){const r=Rx++%3;sa[r]={x:n,z:t,r:2,sp:e,key:i},de.uW.value[r].set(n,t,2,1),Ie.u.flash.value=.28,zt.news(),s&&(Qt=s,Qt.ring=sa[r]),A.news=i}function Px(n,t,e){const i=Se[t];A.head=se(n.news),Ki();const s=n.tell&&ta[n.tell];let r=14;if(s&&!Qt&&s.at!==t){const a=Se[s.at],o=Me(...i,...a),c=ou(ca(...i,...a));r=o/(c/(A.tut?11:9)+(A.tut?5.6:8)),De(`<b>${A.head}</b>הידיעה יוצאת מכאן ומתפשטת בעיר.`,"news"),co(...i,r,n.f,{who:n.tell,D:o,at:s.at}),A.tut||(A.tut=1,setTimeout(()=>De("<b>להקדים את השמועה</b>מי שישמע את זה ממך, ולא מהשמועה, יגיב אחרת.","good",7e3),900))}else De(`<b>${A.head}</b>הידיעה יוצאת מכאן ומתפשטת בעיר.`,"news"),co(...i,r,n.f);Xe()}const ji=new I;function Lx(n){for(let e=0;e<3;e++){const i=sa[e];if(!i)continue;const s=i.r;i.r+=i.sp*n,de.uW.value[e].z=i.r,de.uW.value[e].w=Re((430-i.r)/80,0,1);for(const r of os){if(r.hide)continue;const a=Me(r.x,r.z,i.x,i.z);a>s&&a<=i.r&&(r.reading=2.2+Math.random()*1.6,Me(r.x,r.z,B.x,B.z)<26&&Math.random()<.42&&Au(r,Dx(i.key)))}i.r>430&&(sa[e]=null,de.uW.value[e].z=-1)}const t=Pt("#race");if(Qt&&A.phase==="day"){const e=Re(Qt.ring.r/Qt.D,0,1),i=ou(ca(B.x,B.z,...Se[Qt.at])),s=Qt.L||(Qt.L=Math.max(i,1)),r=Re(1-i/s,0,1);if(t.className="on",t.innerHTML=`<b>לספר ל${Xn[Qt.who][0]} לפני השמועה</b>${Qe[Qt.at].n}<u><i style="width:${e*100}%"></i><em style="right:${r*100}%"></em></u>`,e>=1){const a=Qt.who,o=ta[a].late;Qt=null,A.late++,zt.bad();const c=Ce(o[1],"איחור: "+Xn[a][0]);De(`<b>${Xn[a][0]} כבר יודע${Xn[a]&&Zn[a].f?"ת":""}</b>"${se(o[0])}"<br>${gn(c)}`,"bad",7e3),ke(a).set("angry"),Xe(),ci()}}else A.phase!=="night"&&(t.className="")}const Dx=n=>{const t=gf[n]||gf.any;return t[Math.random()*t.length|0]},or=[];function Au(n,t,e=3400,i=2){if(or.length>2||oe||or.some(r=>r.s===t))return;const s=ce("bub",`<div>${se(t)}</div>`,"div",Pt("#pins"));or.push({e:s,o:n,h:i,s:t,t:e/1e3})}const Cu=()=>Pt("#toasts").childElementCount>0;function dc(n,t,e,i,s){ji.set(t,e,i).project(qt);const r=innerWidth,a=innerHeight;let o=(ji.x*.5+.5)*r,c=(-ji.y*.5+.5)*a,l=ji.z>1||o<50||o>r-50||c<60||c>a-30;if(ji.z>1&&(o=r-o,c=a),s&&l){const h=r/2,f=a*.54,u=o-h,p=c-f,g=Math.min((r/2-120)/Math.abs(u||1),a*(p>0?.22:.33)/Math.abs(p||1));o=h+u*Math.min(1,g),c=f+p*Math.min(1,g)}return s===2?o:(n.style.display=!s&&l?"none":"",s&&c<400&&(o=Re(o,Cu()?450:100,r-410)),n._x=o,n._y=c,n.style.transform=`translate(${o.toFixed(1)}px,${c.toFixed(1)}px)`,l)}function Ki(){const{c:n,tx:t}=ea.screen,e=n.getContext("2d"),i=n.width,s=n.height;e.fillStyle="#123a66",e.fillRect(0,0,i,s),e.fillStyle="#1b578c";for(let o=0;o<9;o++)e.beginPath(),e.moveTo(i*.8,s*.5),e.arc(i*.8,s*.5,900,o*.7,o*.7+.34),e.fill();e.direction="rtl",e.textAlign="right",e.fillStyle="#e8603f",e.fillRect(i-316,28,288,58),e.fillStyle="#fff6e4",e.font="40px Secular",e.fillText("חדשות הבירה",i-44,71),e.font="62px Secular";let r="",a=190;for(const o of A.head.split(" "))e.measureText(r+o).width>i-120&&(e.fillText(r,i-50,a),r="",a+=76),r+=o+" ";e.fillText(r,i-50,a),e.fillStyle="#fff6e4",e.fillRect(0,s-66,i,66),e.fillStyle="#17365e",e.font="32px Heebo",e.fillText(`${xi(A.min)}  ·  קואליציה: ${Ls()} מתוך 120  ·  אמון הציבור: ${Math.round(A.trust)}`,i-40,s-23),t.needsUpdate=!0}let no=0,hl=0,oe=null,$e=!1;const pe={p:new I,t:new I,f:30,on:0};let ui=[],en=null;const $a=new mx(vu,Zn),Ix=new Map(Object.entries(Zn).map(([n,t])=>[t,n])),Ux=n=>{const t=oe&&en&&Ix.get(en.s);if(t&&Pt(".talk")){$a.show(t),en.g.visible||(en.talk=Math.max(0,en.talk-n)),$a.tick(n,en.mood,en.talk);for(const e of ui)e.g&&(e.g.visible=!1);en.g.visible=!1,$a.e.classList.toggle("late",A.phase==="night"||A.min>1140)}else $a.hide()},Qs=[1,.12,2.5,.12,.22,44];function Xc(n,t=1,e=0){if(ui.length>1&&ui.includes(n)){const p=ui[0].home;Ge(n,p[0],p[1],0),ui.filter(g=>g!==n).forEach((g,v)=>Ge(g,p[0]-.92-v*.7,p[1]-.75,.22))}en!==n&&(en=n,pe.jump=1);for(const p in nn)nn[p].close=!1;n.close=!0;const i=n===nn.yael&&A.phase==="day"&&!(Qt&&Qt.who==="yael");i&&(t=Qs[0],e=1);const s=n.g,r=1.63*(n.s.h||1),a=s.rotation.y,o=a+(i?Qs[1]:.3)*t,c=i?Qs[2]:e?3.6:2.35,l=s.position.x+Math.sin(o)*c,h=s.position.z+Math.cos(o)*c;pe.p.set(l,s.position.y+r-.4,h);const f=Math.cos(o),u=-Math.sin(o);pe.t.set(s.position.x+f*.5*(c/2.35),s.position.y+r-.13,s.position.z+u*.5*(c/2.35)),pe.p.x+=f*.3,pe.p.z+=u*.3,pe.f=36,i&&(pe.p.y=s.position.y+r+Qs[3],pe.t.y=s.position.y+r-Qs[4],pe.f=Qs[5]),n.look=.04}function Us(...n){ui=n,en=null,oe=1,fn.classList.add("off"),En.clear(),B.v=0,pe.on=1,pe.jump=1,Sn.visible=!1,Vn.g.visible=!1,mu(0);for(const t of os)t.hideT=1}function Ns(){oe=null,fn.classList.remove("dec"),Mo(".talk").forEach(n=>n.remove()),fn.classList.remove("off"),pe.on=0,Ii=1,Sn.visible=!0,Vn.g.visible=!0;for(const n of os)n.hideT=0;Xe(),Is(),ci()}const Mo=n=>[...document.querySelectorAll(n)],pc=n=>typeof n=="function"?n(A.v):n;function Ne(n,t,e,i=""){return new Promise(s=>{Mo(".talk").forEach(d=>d.remove());const r=ke(n),[a,o]=Xn[n];Xc(r),r.set(pc(t));const c=se(pc(e)),l=Zn[n].f,h=ce("talk panel",`<div class="who"><b>${a}</b><small>${o}</small></div><p class="line"></p>${i}<button class="next">המשך <kbd>רווח</kbd></button>`),f=Pt(".line",h);let u=0,p=0;r.say(c.length*.032);const g=setInterval(()=>{u+=2,f.textContent=c.slice(0,u),u%6===0&&zt.blip(l?1.5:.8),u>=c.length&&(clearInterval(g),p=1)},34),v=()=>{if(!p){clearInterval(g),f.textContent=c,p=1,r.say(.3);return}removeEventListener("keydown",m),zt.click(),s(h)},m=d=>{(d.code==="Space"||d.code==="Enter"||d.code==="KeyE")&&!d.repeat&&(d.preventDefault(),v())};Pt(".next",h).onclick=v,addEventListener("keydown",m)})}function Ds(n,t,e,i=""){return nn[n]&&en!==nn[n]&&(Xc(nn[n]),nn[n].set("calm")),new Promise(s=>{let r=Pt(".talk");r||(r=ce("talk panel",""));const[a,o]=Xn[n]||["",""];r.innerHTML=`<div class="who"><b>${a}</b><small>${o}</small></div>${i}<div class="ask">${se(t)}</div>`,fn.classList.add("dec"),bu(r,e,(c,l)=>s([c,l]))})}function vr(n){return new Promise(t=>{const e=Pt(".talk");Pt(".next",e)?.remove(),ce("res",n,"div",e);const i=ce("next","לצאת לדרך <kbd>רווח</kbd>","button",e),s=()=>{removeEventListener("keydown",r),zt.click(),t()},r=a=>{(a.code==="Space"||a.code==="Enter")&&!a.repeat&&(a.preventDefault(),s())};i.onclick=s,setTimeout(()=>addEventListener("keydown",r),150),e.scrollTop=9999})}const bo=(n,t)=>(A.notes.find(e=>e.n===n.n)||A.notes.push({n:n.n,law:n.law,what:se(t)}),`<p class="name">המושג באזרחות: <b>${n.n}</b>. הוא נשמר ביומן.</p>`);async function Nx(n){Us(),ui=n.who.map(ke);const t=Se[n.place];n.who.forEach((l,h)=>Ge(ke(l),t[0]+(h?1.15:0),t[1]+(n.id==="m05"?1.5:-2.2)+(h?.25:0),0)),ui[0].home=[t[0],t[1]+(n.id==="m05"?1.5:-2.2)];for(const[l,h,f]of n.say)await Ne(l,h,f);let e=A.prio.includes(n.id)?3:2;const i=new Set,s=n.asks.map((l,h)=>[(h*5+A.v.q*(n.id.charCodeAt(2)%5+1)+h*h*A.v.q)%7+h*.1,l]).sort((l,h)=>l[0]-h[0]).map(l=>l[1]);for(;e>0&&i.size<n.asks.length;){const l=s.filter(f=>!i.has(f)).map(f=>({t:f.q,a:f}));l.push({t:"שמעתי מספיק. להחליט",cls:"end"});const[h]=await Ds(n.who[0],`אפשר לשאול עוד ${e===1?"שאלה אחת":e+" שאלות"}. כל שאלה: 10 דקות.`,l);if(!h.a)break;i.add(h.a),e--,A.min+=10,await Ne(h.a.who,h.a.mood,h.a.a),h.a.set&&(A.known[pc(h.a.set)]=1)}let r=n.opts.filter(l=>!l.need||A.known[l.need]).map(l=>({...l,cls:l.need?"heard":""}));const[a]=await Ds(n.who[0],n.ask,r),o=Ce(a.fx,n.title+": "+se(a.t));A.flags[a.f]=1,a.also&&(A.flags[a.also]=1),A.known.k_leak&&a.f==="hold"&&(A.flags.warned=1),a.f==="nohouse"&&(A.aviBy=1080),A.picks.push([n.id,n.opts.findIndex(l=>l.t===a.t)]),A.done.push(n.id),A.min+=47+(a.time||0),a.crowd!=null&&Wc(Math.round(20*a.crowd)),(a.f==="sweep"||a.f==="later")&&(A.flags.angry=1),await Ne(...a.end);const c=bo(n.concept,"בחרת: "+se(a.t)+". "+se(a.con)+".");await vr(gn(o)+c),Ns(),a.news&&Px(a,n.place),a.f==="push"&&(A.freeze=A.min+110),ls()}async function Fx(){const n=Qt.who,t=ta[n];Qt.ring&&(Qt=null),A.told++,Us(),zt.good(),ke(n).set("surprised"),await Ne(n,"surprised",t.hi);const[i,s]=await Ds(n,"הקדמת את השמועה. מה עושים עם זה?",[{t:t.a[0],r:t.a},{t:t.b[0],r:t.b}]);A.min+=8;const r=Ce(i.r[2],"בזמן: "+Xn[n][0]);await Ne(n,"happy",i.r[1]);const a=Object.keys(i.r[2]).some(o=>["avi","kupa","din"].includes(o)&&i.r[2][o]>0);await vr((gn(r)||"")+(a?'<p class="name">השותפות בקואליציה התחזקה.</p>':"")+'<p class="name">שמעו את זה ממך, ולא מהשמועה.</p>'),Ns(),ls()}async function Ox(n){const t=n.c;Us();for(const s in nn)nn[s].close=!1;Ge(n,t.x,t.z,Math.atan2(B.x-t.x,B.z-t.z));const e="_c";nn[e]=n,Xn[e]=[t.n,"פגישה ברחוב"],Zn[e]=Zn[t.who],await Ne(e,"happy",t.l[0]),await Ne(e,"sly",t.l[1]),A.met.push(t.n),A.min+=4;const i=Ce(t.fx,"ברחוב: "+t.n);delete nn[e],Ns(),De(`<b>${t.n}</b>פגישה ${A.met.length} מתוך 10. ${gn(i)}`,"good"),zt.good(),n.c=null}function ci(){if(!(A.over||oe)){if(A.trust<=0)return Yc("resign");if(A.leaving){const n=A.leaving;A.leaving=null,A.left.push(n),Is();const t=Qr[n],e=Ls();zt.gavel(),e<60&&A.min>=1400?De(`<b>${t.n} מודיעה על פרישה</b>ההצבעה בכנסת תחכה לבוקר. עכשיו חייבים לעצור את המתקפה.`,"bad",7e3):e<60&&!A.vote&&!A.flags.early?(A.vote=A.min+115,zt.phone(),kx(`${t.n} פורשת מהקואליציה`,`בקואליציה נשארו ${e} חברי כנסת, פחות מרוב.<br>מחוץ לקואליציה יש עכשיו ${120-e}. אם 61 מהם יביעו אמון בממשלה אחרת, היא תחליף את הממשלה שלך.<br><br><b>יש לך עד ${xi(A.vote)} להגיע לכנסת ולהשיג שוב רוב.</b>`,"למהר לכנסת",()=>{Ue="vote",Xe()})):De(`<b>${t.n} פרשה</b>נשארו ${e} חברי כנסת בקואליציה.`,"bad",7e3),Xe()}}}async function zx(){Us();const n=A.left.at(-1),t=Qr[n].who,e=ke(t),i=Se.knesset;Ge(e,i[0],i[1]-2.2,0),await Ne(t,"firm",{avi:"באת לשכנע אותי? יש 56 חברי כנסת שמחכים לי באופוזיציה. עם עוגיות.",nira:"פרשתי בגלל התקציב. רק מספרים יחזירו אותי.",boaz:"פרשתי כי הממשלה עקפה את הכללים. תראו לי שזה משתנה, ונדבר."}[t]);const s=n==="avi"?2:1,r=A.trust>=42,[a]=await Ds(t,"איך משיגים שוב רוב?",[{t:n==="avi"?"200 מיליון לדיור, בהסכם חתום":n==="kupa"?"100 מיליון להקטנת החוב":"100 מיליון לחיזוק בתי המשפט ומוסדות הביקורת",k:"pay",pro:"השותף חוזר מיד",con:A.money<s?"אין מספיק בתקציב. זה יגדיל את הגירעון":"פחות תקציב לשאר היום"},{t:"לנאום בפני הציבור, ולקרוא לשותף לחזור",k:"pub",pro:"לא עולה כסף",con:r?"פוגע באמון הציבור, והשותף חוזר בלי התלהבות":"האמון נמוך. זה סיכון גדול"},{t:"הסכם עם נחום רז: להקדים את הבחירות",k:"date",pro:"האופוזיציה מושכת את הצעת אי-האמון",con:"הכהונה שלך תתקצר, והשותפים נפגעים"}]);let o=!0;a.k==="pay"&&(Ce({money:-s},"הסכם להחזרת הרוב"),A[n]=2),a.k==="pub"&&(o=r,o?(A[n]=1,Ce({trust:-7})):Ce({trust:-7})),a.k==="date"&&(A.flags.early=1,Ce({trust:-2,avi:n==="avi"?0:-0})),A.min+=20,o?(A.vote=0,a.k!=="date"&&(A.left=A.left.filter(c=>c!==n)),Is(),a.k==="date"?(Ge(ke("gideon"),i[0],i[1]-2.2,0),e.g.visible=!1,await Ne("gideon","sly","יש תאריך. אני מושך את הצעת אי-האמון, ומתחיל להדפיס שלטים.")):await Ne(t,"calm","בסדר. חוזרים. אבל אני זוכר את היום הזה, ויש לי זיכרון של פוליטיקאי.".replace("אני זוכר",Zn[t].f?"אני זוכרת":"אני זוכר").replace("של פוליטיקאי",Zn[t].f?"של פוליטיקאית":"של פוליטיקאי")),zt.good(),await vr(`<p class="name">${a.k==="date"?"ההצבעה ירדה מסדר היום.":`שוב ${Ls()} חברי כנסת בקואליציה.`} כך עובדת <b>ממשלה קואליציונית</b>.</p>`)):(await Ne(t,"sad","הקהל מחא כפיים. חלש. לא חוזרים בשביל מחיאות כפיים חלשות."),await vr('<p class="name">זה לא עבד. עוד אפשר לנסות דרך אחרת, עד מועד ההצבעה.</p>')),Ns(),ls()}function kx(n,t,e,i){$e=!0,En.clear();const s=ce("sheet",`<div class="page" style="width:min(680px,92vw)"><h2>${n}</h2><p style="font-size:20px">${t}</p><button class="big">${e}</button></div>`),r=()=>{s.remove(),$e=!1,Cs=0,zt.click(),i&&i()};Pt(".big",s).onclick=r,Pt(".big",s).focus()}function Bx(){$e=!0,fn.classList.add("off"),zt.gavel();const n=Ls(),t=ce("sheet",`<div class="page vote"><h2>הכנסת מצביעה</h2><p>האם להביע אמון בממשלה אחרת, בראשות נחום רז?</p><div id="vh">${Mu(A)}</div><p id="vt" style="font:400 30px Secular"></p></div>`),e=Pt("#vh b",t);let i=0;const s=setInterval(()=>{e.textContent=++i,zt.blip(.8),i>=120-n&&(clearInterval(s),zt.gavel(),Pt("#vt",t).textContent=`${120-n} בעד. צריך 61. הממשלה מתחלפת.`,setTimeout(()=>{t.remove(),Yc("fall")},2600))},32)}async function Hx(){Us();const n=Se.tv,t=ke("noa");Ge(t,n[0]-.9,n[1]-.9,0),await Ne("noa","calm","ערב טוב. איתנו {ראש|ראשת} הממשלה, אחרי יום שבו קרה הכול. שלוש שאלות, בלי הנחות.");const e=A.flags,i=e.hold||e.part,s=[[e.hold&&!A.leaked?Bn.water.secret.q:i?Bn.water.hid.q:Bn.water.open.q,i],[A.left.length?Bn.coal.broken.q:e.promise?Bn.coal.promise.q:Bn.coal.fine.q,A.left.length||e.promise],[e.frozen?Bn.app.push.q:e.push?Bn.app.held.q:Bn.app.money.q,e.push||A.missed.length>2]];let r={trust:0,sec:0};for(const[l,h]of s){await Ne("noa",h?"firm":"calm",l);const f=16;let u;const p=await new Promise(d=>{Ds("noa","שידור חי. מה עונים?",xx(l)).then(([x])=>d(x));const M=ce("timer","<i></i>","div",Pt(".talk")),_=Pt("i",M);_.style.transition=`transform ${f}s linear`,requestAnimationFrame(()=>_.style.transform="scaleX(0)"),u=setTimeout(()=>d({k:"silence"}),f*1e3)});if(clearTimeout(u),p.k==="silence"){Ce({trust:-4},"שתיקה בשידור"),r.trust-=4,await Ne("noa","surprised","שתיקה, בשידור חי. גם זו תשובה.");continue}const[g,v,m]=_x[h?"bad":"good"][p.k];Ce(m,"ראיון");for(const d in m)r[d]+=m[d];p.k==="spin"&&(A.flags.spin=(A.flags.spin||0)+1),p.k==="truth"&&(A.flags.truth=(A.flags.truth||0)+1),await Ne("noa",g,v)}const a=A.done.filter(l=>pf[l]).sort((l,h)=>(l.charCodeAt(2)*7+A.v.q*3)%11-(h.charCodeAt(2)*7+A.v.q*3)%11).slice(0,2);a.length&&await Ne("noa","sly",a.length>1?"ועכשיו, שתי שאלות על שיטת הממשל. הצופים בודקים.":"ועכשיו, שאלה אחת על שיטת הממשל. הצופים בודקים.");for(const l of a){const h=pf[l],f=[{t:h.ok,ok:1},...h.no.map(v=>({t:v}))];for(let v=0;v<(A.v.q+l.charCodeAt(2))%3;v++)f.push(f.shift());const[u]=await Ds("noa",h.q,f),p=u.ok?{trust:2}:{trust:-2};u.ok,r.trust+=p.trust,Ce(p,"ראיון"),u.ok?zt.good():zt.bad();const g=A.notes.find(v=>v.n===(ri.find(m=>m.id===l).concept||{}).n);g&&(g.air=u.ok?1:-1),await Ne("noa",u.ok?"happy":"firm",(u.ok?"נכון. ":"לא בדיוק. ")+h.why)}const c=bo({n:"חופש העיתונות",law:'אין בישראל חוק-יסוד מיוחד לחופש העיתונות. בית המשפט העליון הגן עליו בפסק הדין "קול העם" (בג"ץ 73/53), שביטל סגירה של עיתונים. עיתונות חופשית מבקרת את השלטון ושואלת שאלות בשם הציבור.'},"ענית בשידור חי על שלוש שאלות, ולא {בחרת|בחרת} אותן.".replace("{בחרת|בחרת}","בחרת"));await vr(gn(r)+c),A.done.push("tv"),Ns(),co(...Se.tv,22,"tv"),ls(),setTimeout(xr,2600)}let Ae=null,Xi=0,fl=0;async function xr(){if(A.over)return;if(A.vote){fl||(fl=1,setTimeout(()=>{fl=0,xr()},700));return}if(oe){setTimeout(xr,700);return}Qt=null,A.phase="wait",fn.classList.add("off"),En.clear(),await _r(1),A.min=1420,B.x=22,B.z=76,B.h=Math.PI,B.v=0,Ii=1,Pt("#race").className="",ki.at(23.7),Wc(0),Xe(),await _r(0),zt.phone();const n=ke("itai");Us(),Ge(n,22,79,Math.PI),await Ne("itai",...Di.call[0].slice(1)),await Ne("itai",...Di.call[1].slice(1));const[t]=await Ds("itai","אחרי מה מותר לעקוב הלילה?",Di.opts),e=Ce(t.fx,"לילה: "+t.t);A.flags[t.f]=1;const i=bo(Di.concept,"בחרת: "+t.t+". "+t.con+".");await Ne("itai","firm",A.flags.fixed?"קיבלתי. והתיקון מהבוקר עוזר: הם מתקדמים לאט יותר. שלושה מקומות. {רוץ|רוצי}!":"קיבלתי. שלושה מקומות, ולא תמיד נכון להתחיל מהקרוב. החושך מגיע מהים. {רוץ|רוצי}!"),await vr(gn(e)+i+'<p class="name"><b>מי עוזר לך הלילה:</b> צוותי הביטחון, אזרחים שסומכים עליך ומדווחים מהר, ותקציב שלא נוצל. ככל שיש יותר מכל אלה, החושך מתקדם לאט יותר.</p><p class="name"><b>איך זה עובד:</b> להגיע לכל מקום לפני החושך, ולהחזיק <kbd>E</kbd> כדי לנתק.</p>'),Ru(t.sp)}function Ru(n){ho=Math.min(ho,2),A.nsp=n,ls("night"),A.phase="night",A.head="תקלה נרחבת במחשבי המדינה",Ki(),A.nodes={},A.hold=0,ke("itai").g.visible=!1,Ns();const t=(7-(A.sec*.45+A.trust*.32+A.rights*.23+Re(A.money,0,3)*4.5)*.051)*n*(A.flags.fixed?.86:1)*(A.flags.inquiry?.95:1)*(A.flags.drop?1.04:A.flags.held?.88:1);Ae={x:-132,z:64,r:12,sp:Re(t,3.4,6),t:0,hit:{}},zt.dark(),ha("race"),De("<b>החושך מתפשט מהים</b>מה קרוב אליו, ומה קרוב אליך? הסדר קובע.","bad",6e3),Xe()}function Vx(n){if(!Ae||oe||$e)return;Ae.r+=Ae.sp*n,Ae.t+=n,de.uDark.value.set(Ae.x,Ae.z,Ae.r,1),A.min=1420+Ae.t*.35;const t=ia(),e=Pt("#race"),i=Di.nodes.filter(s=>!A.nodes[s.at]);for(const s of i){const r=Me(Ae.x,Ae.z,...Se[s.at]);Ae.r>=r&&(A.nodes[s.at]="lost",zt.dark(),B.shake=.5,De(`<b>${s.n} בחושך</b>הצוות עובר לעבודה ידנית.`,"bad"),Ce({sec:-6,trust:-3},"נפל: "+s.n),Xe())}if(t&&t.node){const s=Me(Ae.x,Ae.z,...Se[t.at]);e.className="on dark",e.innerHTML=`<b>${t.n}</b>${t.d}<u><i style="width:${Re(Ae.r/s,0,1)*100}%"></i></u>`;const r=Me(B.x,B.z,...Se[t.at])<6.5;ra(r?"<kbd>E</kbd> "+(Xi?"מנתקים... "+Math.round(Xi/1.8*100)+"%":"להחזיק כדי לנתק"):""),r&&En.has("KeyE")?(Xi+=n,Xi%.3<n&&zt.blip(1.4),Xi>1.8&&(Xi=0,A.nodes[t.at]="saved",zt.save(),Ie.u.flash.value=.3,De(`<b>${t.n} מנותק ובטוח</b>`,"good"),Xe())):Xi=Math.max(0,Xi-n*2)}if(Ie.u.alarm.value=.16+.1*Math.sin(Ae.t*4),!Di.nodes.some(s=>!A.nodes[s.at])&&!A.over){const s=Object.values(A.nodes).filter(r=>r==="lost").length;A.phase="end",e.className="",ra(""),setTimeout(()=>Yc(s>=2?"dark":null),1700)}}const Pu=()=>Object.values(A.nodes||{}).filter(n=>n==="saved").length,yo=()=>[["אמון 55 ומעלה",A.trust>=55],["ביטחון 50 ומעלה",A.sec>=50],["זכויות 55 ומעלה",A.rights>=55],["קואליציה שלמה",!A.left.length&&A.end!=="fall"],["בלי גירעון",A.money>=0],["שלושת המקומות ניצלו בלילה",Pu()===3]],Or=()=>yo().filter(n=>n[1]).length,Gx=[["trust","אמון","55"],["sec","ביטחון","50"],["rights","זכויות","55"],["seat","קואליציה","שלמה"],["money","תקציב","בלי גירעון"],["night","הלילה","3 מקומות"]],qc=()=>{const n=[A.trust/55,A.sec/50,A.rights/55,A.left.length?0:1,A.money>=0?1:0,Pu()/3],t=yo();return`<div class="medals">${Gx.map((e,i)=>`<div class="${t[i][1]?"ok":""}" title="${t[i][0]}"><span style="--p:${Re(n[i],0,1)*100}%">${mi(e[0])}</span><b>${e[1]}</b><small>${e[2]}</small></div>`).join("")}</div>`},$x=()=>qc()+`<div class="goals" hidden>${yo().map(n=>`<span class="${n[1]?"ok":""}">${n[1]?"✓":"·"} ${n[0]}</span>`).join("")}</div>`;async function Yc(n){if(A.over)return;A.over=1,ls(),await _r(1);const t=n==="dark";n||(A.trust,n=[["open",(A.trust-46)*.7+(A.flags.truth||0)*4-(A.flags.spin||0)*8],["shield",(A.sec-48)*1.2+(A.flags.wide?10:0)],["rights",(A.rights-50)*1.2+(A.flags.narrow?10:0)],["bridge",(Ls()-60)*1.5+(A.flags.inquiry?9:0)+(A.flags.update?5:0)+(A.flags.early?14:0)]].sort((h,f)=>f[1]-h[1])[0][0],A.flags.early?n="early":(A.trust<30||Or()<4)&&(n="thin"));const e={...yx[n]};n==="early"&&Or()<4&&(e.w=0),A.end=n,fn.classList.add("off"),ha("dawn"),de.uDark.value.w=0,de.uDark.value.z=-1,Ie.u.alarm.value=0,Ae=null,$e=!0,ki.at(6.7),qt.position.set(4,30,74),qt.fov=50,qt.updateProjectionMatrix(),qt.lookAt(50,8,-30),ki.mesh.position.copy(qt.position),Bc.forEach(l=>l.visible=!0),gc(45,-15),qe.shadowMap.needsUpdate=!0,Ie.render(Mn,qt);const i=qe.domElement.toDataURL("image/jpeg",.8),s=[...A.log].filter(l=>!/^(ראיון|ברחוב)/.test(l.why)).map(l=>[Object.entries(l.fx).reduce((h,[f,u])=>h+(lo.includes(f)?Math.abs(u):Math.abs(u)*3),0),l]).sort((l,h)=>h[0]-l[0]).slice(0,4).map(l=>l[1]).sort((l,h)=>l.t-h.t),r=ri.filter(l=>!A.done.includes(l.id)),a={fall:"איבדת את הרוב, והוא לא חזר בזמן.",resign:"האמון ירד לאפס.",dark:"יותר ממקום אחד נפל לפני שהגעת."}[n],o=Di.nodes.filter(l=>A.nodes[l.at]==="lost");yo();const c=ce("sheet",`<div class="page paper"><div class="mast"><b>הבוקר שאחרי</b><span>עיתון בדיוני. היום שלך אמיתי.</span></div><h1>${se(e.h)}</h1><p class="lead">${se(e.s)}${a?" <b>"+a+"</b>":o.length?` <b>אבל ${o[0].n} נשאר בחושך עד הבוקר, ותושבים שואלים למה.</b>`:" <b>כל שלושת המקומות עבדו כל הלילה.</b>"}</p><div class="cols"><div><img class="pic" src="${i}" alt="העיר בבוקר"><div class="stats" style="margin-top:12px">${lo.map(l=>`<div><b>${Math.round(A[l])}</b>${ao[l]}</div>`).join("")}<div><b>${Ls()}</b>מנדטים</div><div><b>${A.told}/${A.told+A.late}</b>שמעו ממך קודם</div><div><b>${A.met.length}/10</b>פגישות ברחוב</div></div></div><div><h3>${e.w?'<em class="yes">הצלחת.</em> ':'<em class="nope">הפעם לא.</em> '}${Or()} יעדים מתוך 6${Or()<4?", צריך 4":""}</h3>${qc()}<h3>מה הכריע את היום</h3><ul>${s.map(l=>`<li><span dir="ltr">${xi(l.t)}</span> ${se(l.why)}</li>`).join("")||"<li>היום היה קצר מדי.</li>"}</ul><h3>${r.length?"לאן לא הספקת להגיע":"הספקת לפגוש את כולם"}</h3><ul>${r.slice(0,4).map(l=>`<li>${se(l.pin)}</li>`).join("")||"<li>זה כמעט לא קורה.</li>"}</ul></div></div><div class="acts">${t?'<button class="big" id="rn">לנסות שוב את הלילה</button>':""}<button class="big ${t?"alt":""}" id="rd">יום חדש</button>${A.picks.length?'<button class="big alt" id="wi">איזו החלטה '+se("{היית משנה|היית משנה}")+"?</button>":""}<button class="big alt" id="bk">היומן: ${A.notes.length} מתוך 11 מושגים</button></div></div>`);{const l=h=>{if(!c.isConnected)return removeEventListener("keydown",l);h.code==="Enter"&&!h.repeat&&Mo(".sheet").length===1&&document.activeElement?.tagName!=="BUTTON"&&(h.preventDefault(),Pt(".acts .big",c).click())};addEventListener("keydown",l)}await _r(0),e.w?zt.cheer():zt.bad(),Pt("#rd",c).onclick=()=>{location.href=location.pathname+"?play="+di+(xn.has("mute")?"&mute":"")+(xn.has("fx")?"&fx="+xn.get("fx"):"")+(xn.has("seed")?"&seed="+xn.get("seed"):"")},Pt("#bk",c).onclick=()=>jc(),Pt("#wi",c)&&(Pt("#wi",c).onclick=Xx),t&&(Pt("#rn",c).onclick=()=>{c.remove();const l=JSON.parse(localStorage.getItem("pmwow_night")||"null");l&&(A=l),A.over=0,$e=!1,Cs=0,B.x=22,B.z=76,B.h=Math.PI,B.v=0,Ii=1,Is(),Ru(A.nsp||1)})}const Lu=ce("");Object.assign(Lu.style,{position:"absolute",inset:0,background:"#0f2445",opacity:0,transition:"opacity .5s",zIndex:4,pointerEvents:"none"});const _r=n=>new Promise(t=>{Lu.style.opacity=n,setTimeout(t,540)});function ls(n){try{localStorage.setItem(n==="night"?"pmwow_night":"pmwow",JSON.stringify({...A,phase:"day",g:di}))}catch{}}function Wx(){return new Promise(n=>{const t=new Set,e=Zi.length,i=[24,78.6],s=[];Mo(".talk").forEach(g=>g.remove()),ke("michal").g.visible=!1,Sn.visible=!1,Vn.g.visible=!1,Zi.forEach((g,v)=>{const m=(v-(e-1)/2)*.205,d=ke(g.who);d.x0=[i[0]-Math.sin(m)*6.1,i[1]-Math.cos(m)*6.1+2.2],d.r0=Math.atan2(i[0]-d.x0[0],i[1]+2.4-d.x0[1]),Ge(d,d.x0[0],d.x0[1],d.r0),d.set(["worried","angry","firm","worried","sad","firm"][v]),d.close=!0,d.look=0,d.f=0,s.push(d)}),pe.p.set(i[0],ye(...i)+1.75,i[1]+3.9),pe.t.set(i[0],ye(...i)+1.12,i[1]-4),pe.f=39,ki.at(7.35),pe.jump=1,pe.on=1,en=null;const r=ce("sheet six6",'<h2>כולם מחכים לך. עם מי נפגשים?</h2><p class="how6">בוחרים שלושה. הראשון שבחרת מחכה כבר עכשיו.</p><div class="agenda"></div><div class="quote"></div><button class="big" disabled></button>'),a=Pt(".agenda",r),o=Pt(".big",r),c=Pt(".quote",r);let l=-1;const h=()=>{const g=3-t.size;o.disabled=g>0,o.textContent=g===3?"לבחור שלושה":g===2?"עוד שניים":g===1?"עוד אחד":"יוצאים לדרך"},f=g=>{if(l===g)return;l=g;const v=Zi[g];s[g].say(1.6),c.innerHTML=`<b>${Xn[v.who][0]}</b>${se(v.s)}`,c.classList.add("on"),[...a.children].forEach((m,d)=>m.classList.toggle("hov",d===g))};Zi.forEach((g,v)=>{const m=ce("ag",`<kbd>${v+1}</kbd><b>${g.n}</b><i></i>`,"button",a);m.onmouseenter=()=>{zt.hover(),f(v)},m.onfocus=()=>f(v),m.onclick=()=>{if(f(v),t.has(g.id))t.delete(g.id);else if(t.size<3)t.add(g.id);else return zt.bad();zt.click(),m.classList.toggle("on",t.has(g.id)),s[v].set(t.has(g.id)?"happy":"worried"),h()}}),h();const u=g=>{const v=+g.key;v>=1&&v<=6?(g.stopPropagation(),a.children[v-1].click()):g.code==="Enter"&&!o.disabled&&!g.repeat&&(g.preventDefault(),g.stopPropagation(),o.click())};addEventListener("keydown",u,!0);const p=setInterval(()=>{if(!r.isConnected)return clearInterval(p);s.forEach((g,v)=>{const m=t.has(Zi[v].id)?1:t.size===3?-.55:0;g.f+=(m-g.f)*.16;const d=g.x0[1]+g.f*1.25,M=g.x0[0]+(i[0]-g.x0[0])*g.f*.1;Ge(g,M,d,g.r0+(g.f<-.2?Math.sign(v-2.5)*.35*(g.f+.2)*-2:0)),ji.set(M,ye(M,d)+1.92*(g.s.h||1),d).project(qt);const _=a.children[v];_.style.transform=`translate(-50%,-100%) translate(${((ji.x*.5+.5)*innerWidth).toFixed(1)}px,${((-ji.y*.5+.5)*innerHeight-6).toFixed(1)}px)`})},33);setTimeout(()=>f(0),900),o.onclick=()=>{removeEventListener("keydown",u,!0),clearInterval(p),r.remove(),s.forEach(g=>{g.close=!1,g.g.visible=!1}),Ge(ke("michal"),19.6,79,.2),n([...t])}})}function Zc(n,t){const e=s=>{["Escape","KeyM","KeyJ"].includes(s.code)&&(s.stopPropagation(),i())},i=()=>{n.remove(),removeEventListener("keydown",e,!0),t&&t(),zt.page()};return addEventListener("keydown",e,!0),Pt(".x",n).onclick=i,n.onclick=s=>{s.target===n&&i()},i}function Xx(){zt.page();const n=ce("sheet",'<div class="page"><button class="x">סגירה <kbd>Esc</kbd></button><h2>איזו החלטה היית משנה?</h2><div class="chips"></div><div class="alt2"></div></div>'),t=Pt(".chips",n),e=Pt(".alt2",n);Zc(n);const i=([s,r],a)=>{const o=ri.find(c=>c.id===s);t.querySelectorAll("button").forEach(c=>c.classList.toggle("on",c===a)),e.innerHTML=o.opts.map((c,l)=>`<div class="${l===r?"mine":""}"><b>${se(c.t)}${l===r?" <em>הבחירה שלך</em>":c.need&&!A.known[c.need]?" <em>נחשף רק בשאלה הנכונה</em>":""}</b><p>בעד: ${se(c.pro)}. נגד: ${se(c.con)}.</p>${gn(typeof c.fx=="function"?c.fx(A.v):c.fx||{})}</div>`).join("")+"<p>אין כאן תשובה נכונה אחת. מה היה קורה בהמשך היום, אפשר לגלות רק ביום חדש.</p>"};A.picks.forEach(s=>{const r=ce("",se(ri.find(a=>a.id===s[0]).pin),"button",t);r.onclick=()=>{zt.click(),i(s,r)}}),t.firstChild.click()}function jc(){if(oe&&!A.over)return;const n=$e;$e=!0,zt.page();const t=ce("sheet",`<div class="page"><button class="x">סגירה <kbd>Esc</kbd></button><h2>היומן שלך</h2><h3>יעדי היום: ${Or()} מתוך 6. צריך לפחות 4</h3>${$x()}<div class="nb">${A.notes.map(e=>`<div><h3>${e.n}${e.air===1?" <em>הסברת נכון בשידור</em>":e.air===-1?' <em class="no">לקרוא שוב: טעות בשידור</em>':""}</h3><p><b>${e.what}</b></p><p>${e.law}</p></div>`).join("")||"<p>עוד ריק. כל החלטה תוסיף מושג, אחרי שתתנסה בו.</p>".replace("שתתנסה",se("{שתתנסה|שתתנסי}"))}</div><div class="src"><b>מה אמיתי ומה בדוי:</b> החוקים אמיתיים. האנשים, המפלגות, היישובים, הסכומים והאירועים בדויים. הזמנים מקוצרים: במציאות הצבעת אי-אמון לוקחת ימים, לא שעות.<br>מקורות: ${Sx.map(e=>`<a href="${e[1]}" target="_blank" rel="noopener">${e[0]}</a>`).join(" · ")}</div></div>`);Zc(t,()=>{$e=n,Cs=0})}function Du(){if(oe||A.phase==="title")return;$e=!0,En.clear(),zt.page();const n=o=>(o+165)*2.4,t=o=>(o+215)*2.1,e={home:[0,34],office:[-14,-24],bank:[-30,34],knesset:[0,-26],square:[34,36],court:[30,-26],tv:[0,-24],hospital:[30,34],water:[0,34],market:[0,36],north:[0,-28],kafr:[0,-28]},i=o=>o.map(c=>n(c[0]).toFixed(0)+","+t(c[1]).toFixed(0)).join(" "),s=kc.filter(o=>o.hx>2.2&&o.hz>2.2).map(o=>`<g transform="translate(${n(o.x).toFixed(0)} ${t(o.z).toFixed(0)}) rotate(${(-Math.atan2(o.s,o.c)*57.3).toFixed(0)})"><rect x="${(-o.hx*2.4+2).toFixed(1)}" y="${(-o.hz*2.1+3).toFixed(1)}" width="${(o.hx*4.8).toFixed(1)}" height="${(o.hz*4.2).toFixed(1)}" fill="#6d5f6e" opacity=".45"/><rect x="${(-o.hx*2.4).toFixed(1)}" y="${(-o.hz*2.1).toFixed(1)}" width="${(o.hx*4.8).toFixed(1)}" height="${(o.hz*4.2).toFixed(1)}" fill="${o.hx*o.hz>60?"#5f7fae":"#f3dfba"}" stroke="#7a5a48"/></g>`).join(""),r=ce("sheet",`<div class="page" style="padding:20px 24px;width:min(1000px,92vw)"><button class="x">סגירה <kbd>M</kbd></button><h2 style="margin-bottom:10px">לאן עכשיו?</h2><div class="mapw"><svg viewBox="0 0 900 712" style="max-height:74vh"><path d="M0 0H${n(-146)}Q${n(-139)} 180 ${n(-147)} 356T${n(-146)} 712H0Z" fill="#3f8fae"/><path d="M${n(-146)} 0Q${n(-139)} 180 ${n(-147)} 356T${n(-146)} 712" fill="none" stroke="#fff4de" stroke-width="5"/><g fill="#a9b45c">${Ps.map(o=>`<ellipse cx="${n(o[0])}" cy="${t(o[1])}" rx="${o[2]*3.6}" ry="${o[2]*3}"/>`).join("")}</g><g fill="none" stroke-linejoin="round" stroke-linecap="round">${si.map(o=>`<polyline points="${i(o)}" stroke="#fff4de" stroke-width="18"/>`).join("")}${si.map(o=>`<polyline points="${i(o)}" stroke="#4d5873" stroke-width="10"/>`).join("")}</g><g fill="#f0d9ae" stroke="#cf8660" stroke-width="2">${Ps.map(o=>`<ellipse cx="${n(o[0])}" cy="${t(o[1])}" rx="${o[2]*2.4}" ry="${o[2]*2.1}"/>`).join("")}</g>${s}${ia()?`<polyline points="${i(ca(B.x,B.z,...Se[ia().at]))}" fill="none" stroke="#ff7a4d" stroke-width="5" stroke-dasharray="3 10" stroke-linecap="round"/>`:""}${sa.filter(Boolean).map(o=>`<ellipse cx="${n(o.x)}" cy="${t(o.z)}" rx="${o.r*2.4}" ry="${o.r*2.1}" fill="none" stroke="#00aeef" stroke-width="6"/>`).join("")}${Ae?`<ellipse cx="${n(Ae.x)}" cy="${t(Ae.z)}" rx="${Ae.r*2.4}" ry="${Ae.r*2.1}" fill="#0f1b38" opacity=".8" stroke="#e8603f" stroke-width="5"/>`:""}${Object.entries(Qe).filter(([o])=>Se[o]).map(([o,c])=>{const l=fe.find(g=>g.at===o&&!g.soon)||fe.find(g=>g.at===o),h=Se[o],f=e[o]||[0,-26],u=n(h[0]),p=t(h[1]);return`<g class="mk" data-k="${o}"><circle cx="${u}" cy="${p}" r="${l?19:8}" fill="${l?l.tell?"#00aeef":l.soon?"#e9b44c":"#e8603f":"#17365e"}" stroke="${l&&l.id===Ue?"#fffaf0":"#0f2445"}" stroke-width="${l&&l.id===Ue?5:3}"/>${l&&!l.tell&&!l.node?`<text x="${u}" y="${p+5}" style="font-size:${l.soon?12:15}px;stroke:none;fill:${l.soon?"#0f2445":"#fff"}">${l.soon?xi(l.o):Math.round(l.left)}</text>`:""}<text x="${u+f[0]}" y="${p+f[1]}" style="font-size:18px;stroke-width:5px">${c.n}</text></g>`}).join("")}<g transform="translate(${n(B.x)} ${t(B.z)}) rotate(${180-B.h*57.3})"><path d="M0-19 13 14 0 7-13 14Z" fill="#fffaf0" stroke="#0f2445" stroke-width="3"/></g></svg></div><p style="margin:8px 0 0;font-size:16px">המספר בעיגול: כמה דקות נשארו, או מתי פותחים. לחיצה על מקום מסמנת את הדרך אליו.</p></div>`),a=Zc(r,()=>{$e=!1,Cs=0});r.querySelectorAll(".mk").forEach(o=>o.onclick=()=>{const c=fe.find(l=>l.at===o.dataset.k&&!l.soon)||fe.find(l=>l.at===o.dataset.k);c&&(Ue=c.id,Xe(),a())})}const En=new Set;let mc=0,lr=null;addEventListener("keydown",n=>{if(n.target.tagName!=="INPUT"){if(/^Arrow|Space/.test(n.code)&&n.preventDefault(),!n.repeat&&!oe&&!$e&&(n.code==="KeyE"&&Yx(),n.code==="KeyM"&&Du(),n.code==="KeyJ"&&jc(),n.code==="Tab")){n.preventDefault();const t=fe.findIndex(e=>e.id===Ue);fe.length&&(na=6,gr=Math.max(gr,4),Ue=fe[(t+1)%fe.length].id,zt.click(),Xe())}n.code==="KeyN"&&Pt("#bs").click(),En.add(n.code)}});addEventListener("keyup",n=>En.delete(n.code));addEventListener("blur",()=>En.clear());Pt("#c").addEventListener("pointerdown",n=>{lr=n.clientX});addEventListener("pointermove",n=>{lr!=null&&(mc-=(n.clientX-lr)*.006,lr=n.clientX)});addEventListener("pointerup",()=>{lr=null});let tn=null;const Wa=Pt("#act");function ra(n){Wa._h!==n&&(Wa._h=n,Wa.classList.toggle("on",!!n),n&&(Wa.innerHTML=n))}const Mf=n=>Qt||A.vote&&A.vote<n?{h:`פתוח מ-${xi(n)}`,no:1}:{f:async()=>{oe=1,En.clear(),B.v=0,await _r(1),A.min=Math.max(A.min,n),await _r(0),oe=null,Xe()},h:`לחכות כאן עד ${xi(n)}`};function qx(){if(tn=null,A.phase!=="day")return;const n=t=>Me(B.x,B.z,...Se[t])<7.5;if(Qt&&n(Qt.at))tn={f:Fx,h:`לספר ל${Xn[Qt.who][0]}`};else if(A.vote&&n("knesset"))tn={f:zx,h:"להציל את הקואליציה"};else{const t=fe.find(e=>n(e.at)&&e.m);if(t&&!t.soon)tn={f:()=>Nx(t.m),h:`לדבר עם ${Xn[t.m.who[0]][0]}`};else if(t)tn=Mf(t.o);else if(n("tv")&&A.min>=1140&&!A.done.includes("tv"))tn=A.min<1170?Mf(1170):{f:Hx,h:"לעלות לשידור"};else for(const e of uc)if(e.c&&Me(B.x,B.z,e.c.x,e.c.z)<4.2){tn={f:()=>Ox(e),h:`לדבר עם ${e.c.n}`};break}}ra(tn?(tn.no?"":"<kbd>E</kbd>")+tn.h:"")}function Yx(){if(tn&&tn.f&&!oe&&!$e){const n=tn.f;tn=null,ra(""),n()}}let tr=6,Ii=1,$r=Math.PI,Xa=6,ul=0;const dl=new I,ei=new I;let He=null,zr=0;addEventListener("keydown",n=>{if(n.code!=="Space"||n.repeat||oe||$e||He||fn.classList.contains("off")||!["day","night"].includes(A&&A.phase))return;n.preventDefault();const t=En.has("ArrowLeft")||En.has("KeyA"),e=En.has("ArrowRight")||En.has("KeyD");He={y:.01,v:5.4,t:0,s:t?1:e?-1:0},zt.blip(1.5)});function Zx(n){const t=(...y)=>y.some(b=>En.has(b)),e=t("ArrowUp","KeyW"),i=t("ArrowDown","KeyS"),s=t("ArrowLeft","KeyA"),r=t("ArrowRight","KeyD"),a=t("ShiftLeft","ShiftRight")&&B.b>.02&&e;B.b=Re(B.b+(a?-n*.2:n*.13),0,1);const o=Ni(B.x,B.z),c=o<5.6||Ps.some(y=>Me(B.x,B.z,y[0],y[1])<y[2]),l=(a?21:14.5)*(c?1:.68);e?B.v+=(l-B.v)*Math.min(1,n*(a?2.2:1.7)):i?B.v+=((B.v>.5?-9:-4)-B.v)*Math.min(1,n*2.6):B.v*=Math.exp(-n*(tn&&!tn.no||A.phase==="night"&&Di.nodes.some(y=>!A.nodes[y.at]&&Me(B.x,B.z,...Se[y.at])<13)?4:1.5));const h=(s?1:0)-(r?1:0);B.st+=(h-B.st)*Math.min(1,n*8),B.h+=B.st*n*(2.5-Math.min(1.15,Math.abs(B.v)*.055))*Re(B.v/3.5,-1,1);const f=ye(B.x+Math.sin(B.h),B.z+Math.cos(B.h))-ye(B.x,B.z);B.v-=f*n*7;const u=B.x,p=B.z,g=Math.max(1,Math.ceil(Math.abs(B.v)*n/.35));let v=!1;for(let y=0;y<g;y++)B.x+=Math.sin(B.h)*B.v*n/g,B.z+=Math.cos(B.h)*B.v*n/g,v=lc(B,.55)||v;if(B.x=Re(B.x,-141,212),B.z=Re(B.z,-222,122),v){const y=Me(u,p,B.x,B.z)/Math.max(n,.001);Math.abs(B.v)>8&&y<Math.abs(B.v)*.6&&ul<=0&&(zt.bump(),B.shake=.35,ul=.6),B.v=Math.sign(B.v)*Math.min(Math.abs(B.v),y+1.2)}ul-=n;const m=ye(B.x,B.z);if(He&&(He.t+=n,He.y+=He.v*n,He.v-=15*n,He.y<=0)){const y=He.s;He=null,B.shake=Math.max(B.shake,.12),zt.hover(),Math.abs(B.v)>5&&(B.b=Math.min(1,B.b+(y?.22:.07)),y&&(zt.good(),zr++,(zr===1||zr%6===0)&&Vn.say&&(Xa=0),zr===1&&De("<b>סיבוב מלא!</b>כל סיבוב באוויר ממלא את סוללת הטורבו.","good",4e3)))}const d=m+(He?He.y:0);B.y=m+(He?He.y*.35:0),Sn.position.set(B.x,d+.02,B.z),Sn.rotation.set(He?-.16*Math.sin(He.t*4.2):0,B.h+(He?He.s*Math.min(1,He.t/.66)*Math.PI*2:0),0),B.lean+=(-B.st*Re(B.v/14,-1,1)*.36-B.lean)*Math.min(1,n*9);const M=-Math.atan(f);Sn.rotation.order="YXZ",Sn.rotation.x=M,Sn.rotation.z=B.lean,eo.userData.S.rotation.y=B.st*.35,eo.userData.a.rotation.x+=B.v*n/.115,eo.userData.b.rotation.x+=B.v*n/.115,Ci.g.rotation.x=Re(B.v*.006,0,.12),mu(Math.abs(B.v),a,c),Ie.boost=a,Pt("#batt i").style.width=B.b*100+"%",Pt("#batt").classList.toggle("full",B.b>.99);const _=Vn.p,x=B.x-Math.sin(B.h)*.4+Math.cos(B.h)*2.3,w=B.z-Math.cos(B.h)*.4-Math.sin(B.h)*2.3,E=Me(_.x,_.z,x,w);E>34&&(_.x=x,_.z=w);const T=E>.5?Math.min(E*1.6+Math.abs(B.v)*.6,16.5):0;if(_.v+=(T-_.v)*Math.min(1,n*5),E>.12&&_.v>.15){let b=Math.atan2(x-_.x,w-_.z)-_.ry;b=Math.atan2(Math.sin(b),Math.cos(b)),_.ry+=b*Math.min(1,n*9),_.x+=(x-_.x)/E*Math.min(E,_.v*n),_.z+=(w-_.z)/E*Math.min(E,_.v*n),lc(_,.4)}Ge(Vn,_.x,_.z,_.ry);const L=Vn.u.anim.value;L.x+=n*(_.v>.3?7+_.v*.75:0),L.y+=((_.v>.3?Re(_.v*.11,.35,1.15):0)-L.y)*Math.min(1,n*8),Vn.g.rotation.x=Re(_.v*.012,0,.2),Xa-=n,Xa<0&&Math.abs(((sr.get(Ue)||{})._x??-999)-dc({style:{}},_.x,ye(_.x,_.z)+2.2,_.z,2))>230&&Math.abs(B.v)>9&&A.phase==="day"&&(Xa=24+Math.random()*22,Au(_,bx[Math.random()*6|0],3600,2.25))}function jx(n){if(pe.on){const u=pe.jump?1:1-Math.exp(-n*5);pe.jump=0,qt.position.lerp(pe.p,u),ei.lerp(pe.t,u),u===1&&ei.copy(pe.t),qt.fov+=(pe.f-qt.fov)*u,qt.updateProjectionMatrix(),qt.lookAt(ei);return}lr==null&&(mc*=Math.exp(-n*(Math.abs(B.v)>2?2.2:0)));let t=B.h-$r;t=Math.atan2(Math.sin(t),Math.cos(t)),$r+=t*(Ii?1:1-Math.exp(-n*3.6));const e=$r+mc,i=5.6+Math.abs(B.v)*.075,s=2.35+Math.abs(B.v)*.02;let r=i;for(let u=1;u<=i;u+=.35)if(lc({x:B.x-Math.sin(e)*u,z:B.z-Math.cos(e)*u},.5)){r=Math.max(1.3,u-.35);break}tr+=(r-tr)*(r<tr?1:Math.min(1,n*2.5));let a=B.x-Math.sin(e)*tr,o=B.z-Math.cos(e)*tr;const c=Math.max(ye(a,o)+1.1,B.y+s+Math.max(0,3.4-tr)*.5),l=Ii?1:1-Math.exp(-n*9);dl.set(a,c,o),qt.position.lerp(dl,l),Ii&&qt.position.copy(dl),Ii=0,B.shake=Math.max(0,B.shake-n);const h=B.shake*.28;ei.set(B.x+Math.sin(e)*3.2+(Math.random()-.5)*h,B.y+1.62+(Math.random()-.5)*h,B.z+Math.cos(e)*3.2);const f=54+Math.max(0,Math.abs(B.v)-9)*.95;qt.fov+=(f-qt.fov)*Math.min(1,n*4),qt.updateProjectionMatrix(),qt.lookAt(ei)}const gc=(n,t)=>{In.target.position.set(Math.round(n/1.5)*1.5,ye(n,t),Math.round(t/1.5)*1.5),In.position.copy(In.target.position).addScaledVector(de.uSun.value,200),In.target.updateMatrixWorld()};function Kx(n){for(const e of os){if(e.k==="walk"){const i=e.p,s=i.length-1,r=i[e.i],a=i[e.i+1];if(!a){e.i=0;continue}const o=Math.max(.1,Me(...r,...a)),c=Me(e.x,e.z,B.x,B.z)<3&&Math.abs(B.v)>4&&!oe;e.v=e.reading>0?0:e.sp*(c?1.9:1),$e||(e.t+=e.d*e.v*n/o),e.t>1&&(e.t=0,e.i++,e.i>=s&&(e.i=s-1,e.t=1,e.d=-1)),e.t<0&&(e.t=1,e.i--,e.i<0&&(e.i=0,e.t=0,e.d=1));const l=(a[0]-r[0])/o,h=(a[1]-r[1])/o,f=r[0]+(a[0]-r[0])*e.t-h*e.s,u=r[1]+(a[1]-r[1])*e.t+l*e.s;e.x+=(f-e.x)*(e.x?Math.min(1,n*4):1),e.z+=(u-e.z)*(e.z?Math.min(1,n*4):1),e.y=ye(e.x,e.z);let g=Math.atan2(l*e.d,h*e.d)-e.ry;e.ry+=Math.atan2(Math.sin(g),Math.cos(g))*Math.min(1,n*5)}else e.k==="demo"&&(e.y=e.on?ye(e.x0,e.z)+(e.idx%4===0&&!$e?Math.abs(Math.sin(de.uTime.value*4+e.idx))*.09:0):-40);e.hideT&&(Me(e.x,e.z,ei.x,ei.z)<2.1||Me(e.x,e.z,qt.position.x,qt.position.z)<2.8)&&(e.y=-40)}Fr.near=[8,12,17][Ie.tier],Fr.far=[55,85,115][Ie.tier],Fr.tick(n,qt.position,qt);for(const[e,i]of Tu)e.visible=i.on;const t=Fr.o;ll.a.forEach((e,i)=>{if(e.f<=0&&Me(e.x,e.z,B.x,B.z)<4.5&&Math.abs(B.v)>2){e.f=2.4+Math.random();const s=Math.atan2(e.x-B.x,e.z-B.z)+(Math.random()-.5);e.vx=Math.sin(s)*7,e.vz=Math.cos(s)*7,i%5===0&&zt.page()}e.f>0&&(e.f-=n,e.x+=e.vx*n,e.z+=e.vz*n,e.y=Math.sin(Re(1-e.f/3,0,1)*Math.PI)*5,e.h=Math.atan2(e.vx,e.vz),e.f<=0&&(e.y=0,Me(e.x,e.z,38,32)>12&&(e.x=34+Math.random()*9,e.z=30+Math.random()*6))),t.position.set(e.x,ye(e.x,e.z)+e.y,e.z),t.rotation.set(e.f<=0?Math.max(0,Math.sin(de.uTime.value*3+i*2))*.5:0,e.h,e.f>0?Math.sin(de.uTime.value*30+i)*.7:0),t.scale.setScalar(1),t.updateMatrix(),ll.im.setMatrixAt(i,t.matrix)}),ll.im.instanceMatrix.needsUpdate=!0}let pl=0,Ir=null;function Jx(n){const t=ia();if(!t||oe||A.phase==="title"){er.visible=Js.visible=!1;return}const e=Se[t.at];er.visible=Js.visible=!0,er.material.uniforms.a.value=Re((Me(B.x,B.z,...e)-7)/16,0,1),er.position.set(e[0],ye(...e)+13,e[1]),er.material.uniforms.c.value.set(t.tell?"#00aeef":t.node?"#ffd08a":"#ff7a4d"),Js.material.color.set(t.tell?"#7fdcff":t.node?"#ffd08a":"#ff8a5c"),pl-=n,(pl<0||!Ir)&&(pl=.25,Ir=ca(B.x,B.z,...e));const i=Fr.o;let s=0,r=-(de.uTime.value*3%3.4)+5;for(let a=1;a<Ir.length&&s<40;a++){const o=Ir[a-1],c=Ir[a],l=Me(...o,...c);for(;r<l&&s<40;){const h=Math.max(0,r/l),f=o[0]+(c[0]-o[0])*h,u=o[1]+(c[1]-o[1])*h;i.position.set(f,ye(f,u)+.1,u),i.rotation.set(0,Math.atan2(c[0]-o[0],c[1]-o[1]),0),i.scale.setScalar(1),i.updateMatrix(),Js.setMatrixAt(s++,i.matrix),r+=3.4}r-=l}Js.count=s,Js.instanceMatrix.needsUpdate=!0}let bf=-1,nr="";function Qx(n){A.phase==="day"&&!oe&&!$e&&(A.min+=n*1.3);const t=Math.floor(A.min);if(t!==bf&&(bf=t,Pt("#clock b").textContent=xi(t),Pt("#clock span").textContent=A.phase==="night"?"לילה. המתקפה":t<720?"בוקר":t<1020?"צהריים":t<1140?"אחר הצהריים":"ערב",A.phase==="day")){for(const e of ri)if(!A.done.includes(e.id)&&!A.missed.includes(e.id)&&A.min>e.c){A.missed.push(e.id);const i=Ce(e.miss.fx,"לא הגעת: "+se(e.pin));e.miss.f&&(A.flags[e.miss.f]=1),e.miss.crowd&&Wc(32),zt.bad(),De(`<b>${se(e.pin)}: מאוחר מדי</b>${e.miss.t}<br>${gn(i)}`,"bad",7e3),ci()}if(!A.push&&t>=690){const e=ri.filter(i=>Zi.some(s=>s.id===i.id)&&!A.prio.includes(i.id)&&!A.done.includes(i.id)&&!A.missed.includes(i.id)&&i.c-A.min>90&&A.min>=i.o-30)[0];e?(A.push=e.id,_o(e),zt.phone(),De(`<b>הכותרות בחרו במקומך</b>הנושא "${se(e.pin)}" קפץ לראש החדשות. הזמן שם מתקצר.`,"news",7e3)):t>780&&(A.push="-")}if(A.aviBy&&!A.left.includes("avi")&&(A.avi>=2?A.aviBy=0:t>=990&&!A.aviW?(A.aviW=1,De('<b>אבי מחכה עד 18:00</b>"אם לא תהיה לי סיבה להישאר, אני הולך." אולי הפגישה עם נחום תשנה משהו.',"bad",9e3)):t>=A.aviBy&&(A.aviBy=0,Ce({avi:-3},"אבי לא קיבל סיבה להישאר"),ci())),A.flags.hold&&A.v.leaks&&!A.leaked&&t>=A.v.leak){A.leaked=1;const e=Ce({trust:A.flags.warned?-9:-11},"הדלפה: הפריצה למתקן ההתפלה");A.head="נחשף: הפריצה למתקן ההתפלה הוסתרה מהציבור",Ki(),De(`<b>${A.head}</b>${gn(e)}`,"news",8e3),co(...Se.tv,16,"leak"),ci()}if(A.flags.promise&&!A.prom&&t>=1035)if(A.prom=1,A.money>=2){const e=Ce({money:-2,avi:1},"ההבטחה לאבי מומנה");De(`<b>נמצא תקציב להבטחה לאבי</b>200 מיליון עברו לדיור. ${gn(e)}`,"good",7e3)}else{const e=Ce({trust:-7,avi:-3},"הבטחה בלי כיסוי");De(`<b>ההבטחה לאבי הייתה בלי כיסוי</b>אין תקציב לדיור. ${gn(e)}`,"bad",8e3),ci()}if(A.freeze&&A.min>=A.freeze&&!A.v.freeze){A.freeze=0,zt.gavel(),A.flags.held=1;const e=Ce({sec:3,trust:-1},"בית המשפט לא עצר את המינוי");A.head="בית המשפט: המינוי של אייל דור נשאר בינתיים",Ki(),De(`<b>${A.head}</b>הדיון יימשך. הלילה יש מומחה בתפקיד. ${gn(e)}`,"news",8e3)}if(A.freeze&&A.min>=A.freeze){A.freeze=0,A.flags.frozen=1,zt.gavel();const e=Ce({sec:-6,trust:-5},"בית המשפט הקפיא את המינוי");A.head="בית המשפט הקפיא את המינוי של אייל דור",Ki(),De(`<b>${A.head}</b>השופטים ביקשו לשמוע את הטענות לפני שהוא מתחיל. ${gn(e)}`,"news",8e3),ci()}if(A.flags.northfree&&A.v.moti&&!A.road&&t>=1065){A.road=1;const e=Ce({trust:-6},"כסף לבתי הספר הלך לכביש");A.head="חלק מהכסף לבתי הספר בצפון הלך לכביש",Ki(),De(`<b>${A.head}</b>התקציב הועבר בלי פיקוח. ${gn(e)}`,"news",8e3),ci()}if(A.vote&&A.min>=A.vote)return Bx();!Qt&&A.min>=1260&&!A.done.includes("tv")&&(A.done.push("tv"),Ce({trust:-9},"הכיסא הריק באולפן"),De("<b>נועה ראיינה כיסא ריק</b>הוא היה כנה מאוד.","bad"),setTimeout(xr,2500),A.vote||(A.phase="wait")),n_(t),t===1140&&(zt.phone(),De("<b>מיכל:</b> שידור חי בין 19:30 ל-21:00. נועה כבר שם. גם המסמכים שלה.","",7e3)),Xe(),t%15===0&&Ki()}}let yf=0;function t_(){let n="";for(const t in Qe)Me(B.x,B.z,...Se[t])<20&&(n=t);if(n&&n!==nr&&A.phase==="day"){const t=Pt("#place");t.innerHTML=`<h2>${Qe[n].n}</h2><p>${Qe[n].sub}</p>`,t.classList.add("on"),clearTimeout(yf),yf=setTimeout(()=>t.classList.remove("on"),2600)}nr=n||(nr&&Me(B.x,B.z,...Se[nr])<30?nr:"")}let ho=Re(+xn.get("speed")||1,1,6),Cs=0,oi=0,Sf=0;const vc=[];function Iu(n){requestAnimationFrame(Iu);const t=Cs?n-Cs:16;Cs=n;const e=Math.min(.05,t/1e3);if(vc.push(t)>900&&vc.shift(),oi++,document.hidden||A.over&&$e&&oi%30)return;if(de.uTime.value=n/1e3%1e3,A.phase==="title")Sf+=e,qt.position.set(27.5+Math.sin(Sf*.12)*.5,ye(27,80)+2.1,82.5),qt.fov=44,qt.updateProjectionMatrix(),ei.set(16.4,ye(22,74)+2.6,60),qt.lookAt(ei);else{for(let r=0;r<ho;r++)!oe&&!$e&&((A.phase==="day"||A.phase==="night")&&(Zx(e),s_(),Lx(e),Vx(e),t_()),Qx(e));jx(e)}Ci.tick(e),Vn.tick(e);for(const r in nn)r!=="danny"&&nn[r].g.visible&&nn[r].tick(e);if(oi%2)for(const r of uc)Me(r.g.position.x,r.g.position.z,qt.position.x,qt.position.z)<40&&r.tick(e*2);if((Ie.tier||oi%2)&&Kx(Ie.tier?e:e*2),(Ie.tier||oi%2)&&Jx(Ie.tier?e:e*2),!oe&&!fn.classList.contains("off"))for(const[r,a]of sr){const o=a.t,c=Se[o.at],l=Me(B.x,B.z,...c);a.firstChild.innerHTML=o.id===Ue||l<70?`${se(o.n)}<small>${Math.round(l)} מ'</small>`:se(o.n);const h=dc(a,c[0],ye(...c)+3.4+(o.id===Ue?.6:0),c[1],o.id===Ue);a.classList.toggle("edge",h);const f=innerWidth;(l<9||o.id!==Ue&&l>60&&!fn.classList.contains("list")||o.id!==Ue&&a._y<390&&(a._x>f-390||a._x<430&&Cu()))&&(a.style.display="none")}for(let r=or.length-1;r>=0;r--){const a=or[r];a.t-=e,a.t<0||oe?(a.e.remove(),or.splice(r,1)):dc(a.e,a.o.x,ye(a.o.x,a.o.z)+a.h,a.o.z)}if(!A.over){(oi%4===0||A.phase==="night")&&(ki.at(A.min/60),Ie.tier===0&&(de.uHazeD.value*=2.3));const r=de.uNight.value;ea.bulbMat.color.setRGB(1+r*1.6,.85+r*.9,.56+r*.3),ea.bulbs.visible=!Ae}ki.mesh.position.copy(qt.position);const i=oe?ei.x:B.x+Math.sin($r)*26,s=oe?ei.z:B.z+Math.cos($r)*26;if(Su(oe||A.phase==="title"?18:yu),A.phase==="title"?gc(20,70):gc(i,s),(oi%[6,3,2][Ie.tier]===0||pe.jump)&&(qe.shadowMap.needsUpdate=!0),oi%10===0||pe.jump)for(const r of uc)r.g.visible=(!oe||ui.includes(r)||r===en||!en||Me(r.g.position.x,r.g.position.z,en.g.position.x,en.g.position.z)>13)&&Me(r.g.position.x,r.g.position.z,qt.position.x,qt.position.z)<[45,70,90][Ie.tier];if(oi%20===0)for(const r of Bc){const a=r.geometry.boundingSphere;r.visible=a.center.distanceTo(qt.position)-a.radius<(Ie.tier===2?62:Ie.tier===1?36:14)}Ux(e),Ie.u.flash.value*=Math.exp(-e*4),(ho===1||oi%5===0||window.__draw)&&Ie.render(Mn,qt)}let Ai=0,qa=0;const Ef=["<kbd>↑</kbd><kbd>←</kbd><kbd>→</kbd> נסיעה, לפי החצים שעל הכביש","<kbd>Shift</kbd> טורבו","<kbd>רווח</kbd> קפיצה. עם פנייה זה סיבוב","<kbd>M</kbd> מפה"];function e_(n){const t=Pt("#keys");if(Ai>=Ef.length||tn||Qt||fo){t.style.opacity=0;return}t._s!==Ai&&(t._s=Ai,t.innerHTML=Ef[Ai],qa=0),t.style.opacity=1,n&&(qa+=.5),(qa>[3,5,5,5][Ai]||Ai===1&&qa>1&&B.b<.93||Ai===2&&zr)&&Ai++}let fo=null;function n_(n){if(!A.calls){const i=Sr(A.v.leak*7+A.v.q|0),s=mf.map((r,a)=>[i(),a]).sort((r,a)=>r[0]-a[0]).map(r=>r[1]).slice(0,4);A.calls=s.map((r,a)=>[[505,665,835,1e3][a]+(i()*50|0),r])}if(fo||Qt||oe||$e||tn||A.vote||He)return;const t=A.calls.findIndex(i=>n>=i[0]);if(t<0||Math.abs(B.v)<5&&n<A.calls[t][0]+40)return;const e=mf[A.calls[t][1]];A.calls.splice(t,1),i_(e)}function i_(n){zt.phone();const t=ce("call",`<div class="cn">${mi("phone")}<b>${n.n}</b></div><p>${se(n.t)}</p>`,"div",fn);fo=t;let e=0;const i=()=>{fo=null,setTimeout(()=>{t.classList.add("out"),setTimeout(()=>t.remove(),400)},e===2?3600:300)};bu(t,[{t:n.a[0],r:n.a},{t:n.b[0],r:n.b}],c=>{if(e)return;e=2;const l=Ce(c.r[1],"שיחה: "+n.n);t.innerHTML=`<div class="cn">${mi("phone")}<b>${n.n}</b></div><p>${se(c.r[2])}</p>${gn(l)}`,i(),ci(),ls()});const s=ce("timer","<i></i>","div",t),r=Pt("i",s);let a=13;const o=setInterval(()=>{if(e||!t.isConnected)return clearInterval(o);if(!$e){if(oe){e=1,clearInterval(o),i();return}a-=.1,r.style.transform=`scaleX(${Math.max(0,a/13)})`,a<=0&&(e=1,clearInterval(o),i())}},100)}const s_=()=>{A.phase==="day"?qx():A.phase!=="night"&&ra("")};let di=xn.get("play")||"m";Ki();Is();for(const n of ri)_o(n);Ge(ke("michal"),19.4,77.6,.9);ke("michal").set("calm");Sn.position.set(21.4,ye(21.4,77.5)+.02,77.5);Sn.rotation.y=.5;Ge(Vn,24.2,76.2,.35);ki.at(6.45);async function Uu(n){di=n,_u(di),Gc(di),du(),ha("dawn"),Pt(".title")?.remove(),A.phase="wait",B.x=22,B.z=77,B.h=Math.PI,Us();const t=ke("michal");Ge(t,19.6,79,.2),await Ne("michal","calm","בוקר טוב, {ראש|ראשת} הממשלה. 06:30. הרכב המשוריין בטיפול, אז היום נוסעים על זה. דני ירוץ אחריך."),await Ne("michal","worried","יש שישה משברים ורק יום אחד. אם לא {תבחר|תבחרי} במה לטפל, מישהו אחר יחליט במקומך.");const e=await Wx();A.prio=e,bo({n:"סדר היום הציבורי",law:"אין חוק שקובע מה יעמוד על סדר היום. ראש הממשלה מקדם נושאים, אבל גם עיתונאים, מפגינים, שותפים בקואליציה ואירועים משפיעים עליו."},"בחרת שלושה נושאים: "+e.map(s=>Zi.find(r=>r.id===s).t).join(", ")+".");for(const s of ri)_o(s);await Ne("michal","calm","השלושה שבחרת יחכו יותר. האחרים ייסגרו מוקדם. ויש שישה יעדים ליום הזה. עד הבוקר צריך להגיע לארבעה לפחות.",qc()),Nu(421)}function Nu(n){A.min=n,A.phase="day",ke("michal").g.visible=!1,ha("day"),B.v=0,Ii=1,Ns(),Ai=0,Xe(),Is(),ls(),no=0,gr=0,na=0,nr="home",fn.classList.remove("state","list","still")}const Ji=ce("title",'<h1>ראש הממשלה<em>ליום אחד</em></h1><p>קורקינט אחד, 64 חברי כנסת בקואליציה, ויום שלא מחכה לאף אחד. מה תספיקו עד חצות?</p><p class="how">נוסעים בעיר, מדברים עם אנשים, מחליטים, וחיים עם התוצאות.</p><div class="go"><button class="big" data-g="m"><kbd>1</kbd> אני ראש הממשלה</button><button class="big" data-g="f"><kbd>2</kbd> אני ראשת הממשלה</button></div><small>האנשים, המפלגות והאירועים בדויים. החוקים אמיתיים.</small>');Ji.querySelectorAll(".big").forEach(n=>n.onclick=()=>{zt.click(),Uu(n.dataset.g)});addEventListener("keydown",n=>{if(!Ji.isConnected||n.repeat)return;const t=n.key==="1"?Pt("[data-g=m]",Ji):n.key==="2"?Pt("[data-g=f]",Ji):n.code==="Enter"&&!Ji.contains(document.activeElement)?Pt(".cont",Ji):0;t&&t.click()});function Fu(n){A=n,di=n.g||di,_u(di),Gc(di),du(),Ji.remove();for(const t of ri)_o(t);Nu(A.min),A.done.includes("tv")&&xr()}try{const n=JSON.parse(localStorage.getItem("pmwow"));if(n&&!n.over&&n.prio&&n.prio.length&&!xn.has("resume")&&!xn.has("play")){const t=ce("cont",`להמשיך את היום שלי <span dir="ltr">${xi(n.min)}</span>`,"button",Pt(".go",Ji));t.onclick=()=>{zt.click(),Fu(n)}}}catch{}if(xn.has("teacher")){const n=ce("tch","","div",fn),t=(e,i)=>{const s=ce("",e,"button",n);s.onclick=()=>{oe||i()}};t("09:30",()=>{A.min=570,Xe()}),t("13:00",()=>{A.min=780,Xe()}),t("17:00",()=>{A.min=1020,Xe()}),t("ראיון",()=>{A.min=1175,B.x=-74,B.z=-28,Ii=1,Xe()}),t("לילה",()=>xr())}setInterval(()=>{const n=A.min/60;A.phase==="day"&&ha(n<8?"dawn":n<17.5?"day":"eve")},4e3);await fa(95);qe.compile(Mn,qt);await fa(100);requestAnimationFrame(Iu);setTimeout(()=>{oo.style.opacity=0,setTimeout(()=>oo.remove(),700)},250);if(xn.has("resume"))try{const n=JSON.parse(localStorage.getItem("pmwow"));n&&!n.over&&n.prio&&Fu(n)}catch{}else xn.has("play")&&Uu(di);setInterval(()=>{if(!A||fn.classList.contains("off"))return;const n=fn.classList;n.toggle("night",A.phase==="night");const t=Math.abs(B.v)>3;no=(no||0)+(t?.5:0),hl=t?0:(hl||0)+.5,gr-=.5,na-=.5;const e=hl>1.2&&no>2;n.toggle("state",e||gr>0||!!A.vote&&A.phase==="day"),n.toggle("list",e||na>0),n.toggle("still",e),e_(t)},500);window.__pm={get hop(){return!!He},face:n=>{A.min=750,A.phase="wait",oe=1,pe.on=1,en=null,ui=[];for(const e in nn)nn[e].g.visible=!1;const t=ke(n);Ge(t,24,30,0),Xc(t),pe.t.x-=.5,pe.p.x-=.3},spots:Se,apply:(n,t)=>{Ce(n,t),ci()},scene:Mn,cam:qt,R:qe,get G(){return A},pl:B,get tasks(){return fe},get sel(){return Ue},set sel(n){Ue=n,Xe()},get race(){return Qt},get talking(){return oe},get dark(){return Ae},path:()=>{const n=ia();return n?ca(B.x,B.z,...Se[n.at]):null},stat:vc,F:Ie,coal:Ls,info:()=>{qe.info.autoReset=!1,qe.info.reset(),qe.shadowMap.needsUpdate=!0,Ie.render(Mn,qt);const n={t:qe.info.render.triangles,c:qe.info.render.calls};return qe.info.autoReset=!0,n}};window.ready=1;
