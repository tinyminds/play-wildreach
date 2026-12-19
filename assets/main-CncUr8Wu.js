const xn="srgb",hs="srgb-linear",ea="linear",fe="srgb";const xc="300 es";function Vh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hh(){const i=na("canvas");return i.style.display="block",i}const _c={};function ia(...i){const t="THREE."+i.shift();console.log(t,...i)}function $u(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=$u(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=$u(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ra(...i){const t=i.join(" ");t in _c||(_c[t]=!0,Yt(...i))}function Wh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Xh={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vc=1234567;const qs=Math.PI/180,Ks=180/Math.PI;function oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Bl(i,t){return(i%t+t)%t}function qh(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Yh(i,t,e){return i!==t?(e-i)/(t-i):0}function Ys(i,t,e){return(1-e)*i+e*t}function Zh(i,t,e,n){return Ys(i,t,1-Math.exp(-e*n))}function $h(i,t=1){return t-Math.abs(Bl(i,t*2)-t)}function jh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Kh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qh(i,t){return i+Math.random()*(t-i)}function tf(i){return i*(.5-Math.random())}function ef(i){i!==void 0&&(vc=i);let t=vc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nf(i){return i*qs}function rf(i){return i*Ks}function sf(i){return(i&i-1)===0&&i!==0}function of(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function af(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lf(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),d=s((t-n)/2),h=o((t-n)/2),m=s((n-t)/2),p=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*d,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*m,a*l);break;case"YXY":i.set(c*m,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*m,a*u,a*l);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ne={DEG2RAD:qs,RAD2DEG:Ks,generateUUID:oi,clamp:ie,euclideanModulo:Bl,mapLinear:qh,inverseLerp:Yh,lerp:Ys,damp:Zh,pingpong:$h,smoothstep:jh,smootherstep:Jh,randInt:Kh,randFloat:Qh,randFloatSpread:tf,seededRandom:ef,degToRad:nf,radToDeg:rf,isPowerOfTwo:sf,ceilPowerOfTwo:of,floorPowerOfTwo:af,setQuaternionFromProperEuler:lf,normalize:de,denormalize:Wn};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],m=s[o+1],p=s[o+2],x=s[o+3];if(d!==x||c!==h||l!==m||u!==p){let f=c*h+l*m+u*p+d*x;f<0&&(h=-h,m=-m,p=-p,x=-x,f=-f);let g=1-a;if(f<.9995){const v=Math.acos(f),M=Math.sin(v);g=Math.sin(g*v)/M,a=Math.sin(a*v)/M,c=c*g+h*a,l=l*g+m*a,u=u*g+p*a,d=d*g+x*a}else{c=c*g+h*a,l=l*g+m*a,u=u*g+p*a,d=d*g+x*a;const v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[o],h=s[o+1],m=s[o+2],p=s[o+3];return t[e]=a*p+u*d+c*m-l*h,t[e+1]=c*p+u*h+l*d-a*m,t[e+2]=l*p+u*m+a*h-c*d,t[e+3]=u*p-a*d-c*h-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(s/2),h=c(n/2),m=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*m*p,this._y=l*m*d-h*u*p,this._z=l*u*p+h*m*d,this._w=l*u*d-h*m*p;break;case"YXZ":this._x=h*u*d+l*m*p,this._y=l*m*d-h*u*p,this._z=l*u*p-h*m*d,this._w=l*u*d+h*m*p;break;case"ZXY":this._x=h*u*d-l*m*p,this._y=l*m*d+h*u*p,this._z=l*u*p+h*m*d,this._w=l*u*d-h*m*p;break;case"ZYX":this._x=h*u*d-l*m*p,this._y=l*m*d+h*u*p,this._z=l*u*p-h*m*d,this._w=l*u*d+h*m*p;break;case"YZX":this._x=h*u*d+l*m*p,this._y=l*m*d+h*u*p,this._z=l*u*p-h*m*d,this._w=l*u*d-h*m*p;break;case"XZY":this._x=h*u*d-l*m*p,this._y=l*m*d-h*u*p,this._z=l*u*p+h*m*d,this._w=l*u*d+h*m*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fa=new W,Mc=new nr;class Jt{constructor(t,e,n,r,s,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],m=n[5],p=n[8],x=r[0],f=r[3],g=r[6],v=r[1],M=r[4],_=r[7],E=r[2],w=r[5],C=r[8];return s[0]=o*x+a*v+c*E,s[3]=o*f+a*M+c*w,s[6]=o*g+a*_+c*C,s[1]=l*x+u*v+d*E,s[4]=l*f+u*M+d*w,s[7]=l*g+u*_+d*C,s[2]=h*x+m*v+p*E,s[5]=h*f+m*M+p*w,s[8]=h*g+m*_+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,h=a*c-u*s,m=l*s-o*c,p=e*d+n*h+r*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=d*x,t[1]=(r*l-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=h*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new Jt,yc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cf(){const i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===fe&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ra("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ra("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:yc,fromXYZ:Sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:yc,fromXYZ:Sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const ae=cf();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ar;class uf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ar===void 0&&(Ar=na("canvas")),Ar.width=t.width,Ar.height=t.height;const r=Ar.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=na("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hf=0;class zl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Na(r[o].image)):s.push(Na(r[o]))}else s=Na(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}let ff=0;const Oa=new W;class tn extends vs{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,l=tn.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=oi(),this.name="",this.source=new zl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=300;tn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,r=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],m=c[5],p=c[9],x=c[2],f=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+f)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(m+1)/2,E=(g+1)/2,w=(u+h)/4,C=(d+x)/4,S=(p+f)/4;return M>_&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=C/n):_>E?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=w/r,s=S/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=C/s,r=S/s),this.set(n,r,s,e),this}let v=Math.sqrt((f-p)*(f-p)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(f-p)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class df extends vs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const r={width:t,height:e,depth:n.depth},s=new tn(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new zl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends df{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ju extends tn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pf extends tn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class se{constructor(t,e,n,r,s,o,a,c,l,u,d,h,m,p,x,f){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,d,h,m,p,x,f)}set(t,e,n,r,s,o,a,c,l,u,d,h,m,p,x,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=h,g[3]=m,g[7]=p,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,r=1/Cr.setFromMatrixColumn(t,0).length(),s=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const h=o*u,m=o*d,p=a*u,x=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=m+p*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,m=c*d,p=l*u,x=l*d;e[0]=h+x*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=m*a-p,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,m=c*d,p=l*u,x=l*d;e[0]=h-x*a,e[4]=-o*d,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,m=o*d,p=a*u,x=a*d;e[0]=c*u,e[4]=p*l-m,e[8]=h*l+x,e[1]=c*d,e[5]=x*l+h,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-h*d,e[8]=p*d+m,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*d+p,e[10]=h-x*d}else if(t.order==="XZY"){const h=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+x,e[5]=o*u,e[9]=m*d-p,e[2]=p*d-m,e[6]=a*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,e,n){const r=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ui.crossVectors(n,dn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ui.crossVectors(n,dn)),Ui.normalize(),oo.crossVectors(dn,Ui),r[0]=Ui.x,r[4]=oo.x,r[8]=dn.x,r[1]=Ui.y,r[5]=oo.y,r[9]=dn.y,r[2]=Ui.z,r[6]=oo.z,r[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],m=n[13],p=n[2],x=n[6],f=n[10],g=n[14],v=n[3],M=n[7],_=n[11],E=n[15],w=r[0],C=r[4],S=r[8],b=r[12],G=r[1],P=r[5],H=r[9],D=r[13],N=r[2],I=r[6],F=r[10],L=r[14],X=r[3],z=r[7],q=r[11],Q=r[15];return s[0]=o*w+a*G+c*N+l*X,s[4]=o*C+a*P+c*I+l*z,s[8]=o*S+a*H+c*F+l*q,s[12]=o*b+a*D+c*L+l*Q,s[1]=u*w+d*G+h*N+m*X,s[5]=u*C+d*P+h*I+m*z,s[9]=u*S+d*H+h*F+m*q,s[13]=u*b+d*D+h*L+m*Q,s[2]=p*w+x*G+f*N+g*X,s[6]=p*C+x*P+f*I+g*z,s[10]=p*S+x*H+f*F+g*q,s[14]=p*b+x*D+f*L+g*Q,s[3]=v*w+M*G+_*N+E*X,s[7]=v*C+M*P+_*I+E*z,s[11]=v*S+M*H+_*F+E*q,s[15]=v*b+M*D+_*L+E*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],m=t[14],p=t[3],x=t[7],f=t[11],g=t[15],v=c*m-l*h,M=a*m-l*d,_=a*h-c*d,E=o*m-l*u,w=o*h-c*u,C=o*d-a*u;return e*(x*v-f*M+g*_)-n*(p*v-f*E+g*w)+r*(p*M-x*E+g*C)-s*(p*_-x*w+f*C)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],m=t[11],p=t[12],x=t[13],f=t[14],g=t[15],v=e*a-n*o,M=e*c-r*o,_=e*l-s*o,E=n*c-r*a,w=n*l-s*a,C=r*l-s*c,S=u*x-d*p,b=u*f-h*p,G=u*g-m*p,P=d*f-h*x,H=d*g-m*x,D=h*g-m*f,N=v*D-M*H+_*P+E*G-w*b+C*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/N;return t[0]=(a*D-c*H+l*P)*I,t[1]=(r*H-n*D-s*P)*I,t[2]=(x*C-f*w+g*E)*I,t[3]=(h*w-d*C-m*E)*I,t[4]=(c*G-o*D-l*b)*I,t[5]=(e*D-r*G+s*b)*I,t[6]=(f*_-p*C-g*M)*I,t[7]=(u*C-h*_+m*M)*I,t[8]=(o*H-a*G+l*S)*I,t[9]=(n*G-e*H-s*S)*I,t[10]=(p*w-x*_+g*v)*I,t[11]=(d*_-u*w-m*v)*I,t[12]=(a*b-o*P-c*S)*I,t[13]=(e*P-n*b+r*S)*I,t[14]=(x*M-p*E-f*v)*I,t[15]=(u*E-d*M+h*v)*I,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,d=a+a,h=s*l,m=s*u,p=s*d,x=o*u,f=o*d,g=a*d,v=c*l,M=c*u,_=c*d,E=n.x,w=n.y,C=n.z;return r[0]=(1-(x+g))*E,r[1]=(m+_)*E,r[2]=(p-M)*E,r[3]=0,r[4]=(m-_)*w,r[5]=(1-(h+g))*w,r[6]=(f+v)*w,r[7]=0,r[8]=(p+M)*C,r[9]=(f-v)*C,r[10]=(1-(h+x))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Cr.set(r[0],r[1],r[2]).length();const a=Cr.set(r[4],r[5],r[6]).length(),c=Cr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),On.copy(this);const l=1/o,u=1/a,d=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=d,On.elements[9]*=d,On.elements[10]*=d,e.setFromRotationMatrix(On),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2*s/(e-t),d=2*s/(n-r),h=(e+t)/(e-t),m=(n+r)/(n-r);let p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===2e3)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===2001)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2/(e-t),d=2/(n-r),h=-(e+t)/(e-t),m=-(n+r)/(n-r);let p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===2e3)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===2001)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Cr=new W,On=new se,mf=new W(0,0,0),gf=new W(1,1,1),Ui=new W,oo=new W,dn=new W,bc=new se,Ec=new nr;class Zn{constructor(t=0,e=0,n=0,r=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ec.setFromEuler(this),this.setFromQuaternion(Ec,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";let Gl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xf=0;const wc=new W,Rr=new nr,mi=new se,ao=new W,Ss=new W,_f=new W,vf=new nr,Tc=new W(1,0,0),Ac=new W(0,1,0),Cc=new W(0,0,1),Rc={type:"added"},Mf={type:"removed"},Pr={type:"childadded",child:null},Ba={type:"childremoved",child:null};class _e extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new W,e=new Zn,n=new nr,r=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new se},normalMatrix:{value:new Jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Ac,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Ac,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Ss,ao,this.up):mi.lookAt(ao,Ss,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),Rr.setFromRotationMatrix(mi),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}_e.DEFAULT_UP=new W(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ee extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yf={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,n),g=this._getHandJoint(l,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,p=.005;l.inputState.pinching&&h>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yf)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ga(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ae.workingColorSpace){if(t=Bl(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ga(o,s,t+1/3),this.g=Ga(o,s,t),this.b=Ga(o,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=xn){function n(s){s!==void 0&&parseFloat(s)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=Ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ae.workingToColorSpace(Qe.copy(this),t),Math.round(ie(Qe.r*255,0,255))*65536+Math.round(ie(Qe.g*255,0,255))*256+Math.round(ie(Qe.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Qe.copy(this),e);const n=Qe.r,r=Qe.g,s=Qe.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=xn){ae.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,r=Qe.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(lo);const n=Ys(Ni.h,lo.h,e),r=Ys(Ni.s,lo.s,e),s=Ys(Ni.l,lo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Lt;Lt.NAMES=Ju;class ya{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new ya(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class kl extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Bn=new W,gi=new W,ka=new W,xi=new W,Dr=new W,Lr=new W,Pc=new W,Va=new W,Ha=new W,Wa=new W,Xa=new De,qa=new De,Ya=new De;class Tn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Bn.subVectors(t,e),r.cross(Bn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Bn.subVectors(r,e),gi.subVectors(n,e),ka.subVectors(t,e);const o=Bn.dot(Bn),a=Bn.dot(gi),c=Bn.dot(ka),l=gi.dot(gi),u=gi.dot(ka),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,m=(l*c-a*u)*h,p=(o*u-a*c)*h;return s.set(1-m-p,p,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Xa,s.x),o.addScaledVector(qa,s.y),o.addScaledVector(Ya,s.z),o}static isFrontFacing(t,e,n,r){return Bn.subVectors(n,e),gi.subVectors(t,e),Bn.cross(gi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Bn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Dr.subVectors(r,n),Lr.subVectors(s,n),Va.subVectors(t,n);const c=Dr.dot(Va),l=Lr.dot(Va);if(c<=0&&l<=0)return e.copy(n);Ha.subVectors(t,r);const u=Dr.dot(Ha),d=Lr.dot(Ha);if(u>=0&&d<=u)return e.copy(r);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Dr,o);Wa.subVectors(t,s);const m=Dr.dot(Wa),p=Lr.dot(Wa);if(p>=0&&m<=p)return e.copy(s);const x=m*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Lr,a);const f=u*p-m*d;if(f<=0&&d-u>=0&&m-p>=0)return Pc.subVectors(s,r),a=(d-u)/(d-u+(m-p)),e.copy(r).addScaledVector(Pc,a);const g=1/(f+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(Dr,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ir{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),uo.subVectors(this.max,bs),Ir.subVectors(t.a,bs),Fr.subVectors(t.b,bs),Ur.subVectors(t.c,bs),Oi.subVectors(Fr,Ir),Bi.subVectors(Ur,Fr),or.subVectors(Ir,Ur);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-or.z,or.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,or.z,0,-or.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-or.y,or.x,0];return!Za(e,Ir,Fr,Ur,uo)||(e=[1,0,0,0,1,0,0,0,1],!Za(e,Ir,Fr,Ur,uo))?!1:(ho.crossVectors(Oi,Bi),e=[ho.x,ho.y,ho.z],Za(e,Ir,Fr,Ur,uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const _i=[new W,new W,new W,new W,new W,new W,new W,new W],zn=new W,co=new ir,Ir=new W,Fr=new W,Ur=new W,Oi=new W,Bi=new W,or=new W,bs=new W,uo=new W,ho=new W,ar=new W;function Za(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ar.fromArray(i,s);const a=r.x*Math.abs(ar.x)+r.y*Math.abs(ar.y)+r.z*Math.abs(ar.z),c=t.dot(ar),l=e.dot(ar),u=n.dot(ar);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Oe=new W,fo=new yt;let Sf=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Ku extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qu extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}const bf=new ir,Es=new W,$a=new W;class Er{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);const e=Es.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Es,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add($a)),this.expandByPoint(Es.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ef=0;const Mn=new se,ja=new _e,Nr=new W,pn=new ir,ws=new ir,qe=new W;class oe extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vh(t)?Qu:Ku)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(pn.min,ws.min),pn.expandByPoint(qe),qe.addVectors(pn.max,ws.max),pn.expandByPoint(qe)):(pn.expandByPoint(ws.min),pn.expandByPoint(ws.max))}pn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)qe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(qe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)qe.fromBufferAttribute(a,l),c&&(Nr.fromBufferAttribute(t,l),qe.add(Nr)),r=Math.max(r,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new W,c[S]=new W;const l=new W,u=new W,d=new W,h=new yt,m=new yt,p=new yt,x=new W,f=new W;function g(S,b,G){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,G),h.fromBufferAttribute(s,S),m.fromBufferAttribute(s,b),p.fromBufferAttribute(s,G),u.sub(l),d.sub(l),m.sub(h),p.sub(h);const P=1/(m.x*p.y-p.x*m.y);isFinite(P)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(d,-m.y).multiplyScalar(P),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-p.x).multiplyScalar(P),a[S].add(x),a[b].add(x),a[G].add(x),c[S].add(f),c[b].add(f),c[G].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let S=0,b=v.length;S<b;++S){const G=v[S],P=G.start,H=G.count;for(let D=P,N=P+H;D<N;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new W,_=new W,E=new W,w=new W;function C(S){E.fromBufferAttribute(r,S),w.copy(E);const b=a[S];M.copy(b),M.sub(E.multiplyScalar(E.dot(b))).normalize(),_.crossVectors(w,b);const P=_.dot(c[S])<0?-1:1;o.setXYZW(S,M.x,M.y,M.z,P)}for(let S=0,b=v.length;S<b;++S){const G=v[S],P=G.start,H=G.count;for(let D=P,N=P+H;D<N;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const r=new W,s=new W,o=new W,a=new W,c=new W,l=new W,u=new W,d=new W;if(t)for(let h=0,m=t.count;h<m;h+=3){const p=t.getX(h+0),x=t.getX(h+1),f=t.getX(h+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,m=e.count;h<m;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u);let m=0,p=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let g=0;g<u;g++)h[p++]=l[m++]}return new Le(h,u,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oe,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){const h=l[u],m=t(h,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const m=l[d];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new W;class sa{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ia("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new sa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ia("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Tf=0;class Di extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class th extends Di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Or;const Ts=new W,Br=new W,zr=new W,Gr=new yt,As=new yt,eh=new se,po=new W,Cs=new W,mo=new W,Dc=new yt,Ja=new yt,Lc=new yt;class Af extends _e{constructor(t=new th){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wf(e,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new sa(n,3,0,!1)),Or.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=Or,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),eh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-zr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;go(po.set(-.5,-.5,0),zr,o,Br,r,s),go(Cs.set(.5,-.5,0),zr,o,Br,r,s),go(mo.set(.5,.5,0),zr,o,Br,r,s),Dc.set(0,0),Ja.set(1,0),Lc.set(1,1);let a=t.ray.intersectTriangle(po,Cs,mo,!1,Ts);if(a===null&&(go(Cs.set(-.5,.5,0),zr,o,Br,r,s),Ja.set(0,1),a=t.ray.intersectTriangle(po,mo,Cs,!1,Ts),a===null))return;const c=t.ray.origin.distanceTo(Ts);c<t.near||c>t.far||e.push({distance:c,point:Ts.clone(),uv:Tn.getInterpolation(Ts,po,Cs,mo,Dc,Ja,Lc,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function go(i,t,e,n,r,s){Gr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(As.x=s*Gr.x-r*Gr.y,As.y=r*Gr.x+s*Gr.y):As.copy(Gr),i.copy(t),i.x+=As.x,i.y+=As.y,i.applyMatrix4(eh)}const vi=new W,Ka=new W,xo=new W,zi=new W,Qa=new W,_o=new W,tl=new W;class Sa{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ka.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(Ka);const s=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=zi.dot(this.direction),c=-zi.dot(xo),l=zi.lengthSq(),u=Math.abs(1-o*o);let d,h,m,p;if(u>0)if(d=o*c-a,h=o*a-c,p=s*u,d>=0)if(h>=-p)if(h<=p){const x=1/u;d*=x,h*=x,m=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),m=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-s,-c),s),m=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),m=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ka).addScaledVector(xo,h),m}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const n=vi.dot(this.direction),r=vi.dot(vi)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,r,s){Qa.subVectors(e,t),_o.subVectors(n,t),tl.crossVectors(Qa,_o);let o=this.direction.dot(tl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);const c=a*this.direction.dot(_o.crossVectors(zi,_o));if(c<0)return null;const l=a*this.direction.dot(Qa.cross(zi));if(l<0||c+l>o)return null;const u=-a*zi.dot(tl);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class an extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ic=new se,lr=new Sa,vo=new Er,Fc=new W,Mo=new W,yo=new W,So=new W,el=new W,bo=new W,Uc=new W,Eo=new W;class Qt extends _e{constructor(t=new oe,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){bo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],d=s[c];u!==0&&(el.fromBufferAttribute(d,t),o?bo.addScaledVector(el,u):bo.addScaledVector(el.sub(e),u))}e.add(bo)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),lr.copy(t.ray).recast(t.near),!(vo.containsPoint(lr.origin)===!1&&(lr.intersectSphere(vo,Fc)===null||lr.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Ic.copy(s).invert(),lr.copy(t.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){const f=h[p],g=o[f.materialIndex],v=Math.max(f.start,m.start),M=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let _=v,E=M;_<E;_+=3){const w=a.getX(_),C=a.getX(_+1),S=a.getX(_+2);r=wo(this,g,t,n,l,u,d,w,C,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=p,g=x;f<g;f+=3){const v=a.getX(f),M=a.getX(f+1),_=a.getX(f+2);r=wo(this,o,t,n,l,u,d,v,M,_),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=h.length;p<x;p++){const f=h[p],g=o[f.materialIndex],v=Math.max(f.start,m.start),M=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let _=v,E=M;_<E;_+=3){const w=_,C=_+1,S=_+2;r=wo(this,g,t,n,l,u,d,w,C,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let f=p,g=x;f<g;f+=3){const v=f,M=f+1,_=f+2;r=wo(this,o,t,n,l,u,d,v,M,_),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}}function Cf(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Eo);return l<e.near||l>e.far?null:{distance:l,point:Eo.clone(),object:i}}function wo(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Mo),i.getVertexPosition(c,yo),i.getVertexPosition(l,So);const u=Cf(i,t,e,n,Mo,yo,So,Uc);if(u){const d=new W;Tn.getBarycoord(Uc,Mo,yo,So,d),r&&(u.uv=Tn.getInterpolatedAttribute(r,a,c,l,d,new yt)),s&&(u.uv1=Tn.getInterpolatedAttribute(s,a,c,l,d,new yt)),o&&(u.normal=Tn.getInterpolatedAttribute(o,a,c,l,d,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new W,materialIndex:0};Tn.getNormal(Mo,yo,So,h.normal),u.face=h,u.barycoord=d}return u}class Rf extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ms extends tn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=1003,u=1003,d,h){super(null,o,a,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nc extends Le{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const kr=new se,Oc=new se,To=[],Bc=new ir,Pf=new se,Rs=new Qt,Ps=new Er;class fs extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nc(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Pf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ir),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Bc.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(Bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Ps.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),t.ray.intersectsSphere(Ps)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,kr),Oc.multiplyMatrices(n,kr),Rs.matrixWorld=Oc,Rs.raycast(t,To);for(let o=0,a=To.length;o<a;o++){const c=To[o];c.instanceId=s,c.object=this,e.push(c)}To.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const nl=new W,Df=new W,Lf=new Jt;class Wi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=nl.subVectors(n,e).cross(Df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(nl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Lf.getNormalMatrix(t),r=this.coplanarPoint(nl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new Er,If=new yt(.5,.5),Ao=new W;class ba{constructor(t=new Wi,e=new Wi,n=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],m=s[7],p=s[8],x=s[9],f=s[10],g=s[11],v=s[12],M=s[13],_=s[14],E=s[15];if(r[0].setComponents(l-o,m-u,g-p,E-v).normalize(),r[1].setComponents(l+o,m+u,g+p,E+v).normalize(),r[2].setComponents(l+a,m+d,g+x,E+M).normalize(),r[3].setComponents(l-a,m-d,g-x,E-M).normalize(),n)r[4].setComponents(c,h,f,_).normalize(),r[5].setComponents(l-c,m-h,g-f,E-_).normalize();else if(r[4].setComponents(l-c,m-h,g-f,E-_).normalize(),e===2e3)r[5].setComponents(l+c,m+h,g+f,E+_).normalize();else if(e===2001)r[5].setComponents(c,h,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);const e=If.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Ao.x=r.normal.x>0?t.max.x:t.min.x,Ao.y=r.normal.y>0?t.max.y:t.min.y,Ao.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ea extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const oa=new W,aa=new W,zc=new se,Ds=new Sa,Co=new Er,il=new W,Gc=new W;class Vl extends _e{constructor(t=new oe,e=new Ea){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)oa.fromBufferAttribute(e,r-1),aa.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=oa.distanceTo(aa);t.setAttribute("lineDistance",new Zt(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Co.radius+=s,t.ray.intersectsSphere(Co)===!1)return;zc.copy(r).invert(),Ds.copy(t.ray).applyMatrix4(zc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=m,f=p-1;x<f;x+=l){const g=u.getX(x),v=u.getX(x+1),M=Ro(this,t,Ds,c,g,v,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(p-1),f=u.getX(m),g=Ro(this,t,Ds,c,x,f,p-1);g&&e.push(g)}}else{const m=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=m,f=p-1;x<f;x+=l){const g=Ro(this,t,Ds,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Ro(this,t,Ds,c,p-1,m,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ro(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(oa.fromBufferAttribute(a,r),aa.fromBufferAttribute(a,s),e.distanceSqToSegment(oa,aa,il,Gc)>n)return;il.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(il);if(!(l<t.near||l>t.far))return{distance:l,point:Gc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const kc=new W,Vc=new W;class Ff extends Vl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)kc.fromBufferAttribute(e,r),Vc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+kc.distanceTo(Vc);t.setAttribute("lineDistance",new Zt(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hl extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hc=new se,wl=new Sa,Po=new Er,Do=new W;class nh extends _e{constructor(t=new oe,e=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Po.radius+=s,t.ray.intersectsSphere(Po)===!1)return;Hc.copy(r).invert(),wl.copy(t.ray).applyMatrix4(Hc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=h,x=m;p<x;p++){const f=l.getX(p);Do.fromBufferAttribute(d,f),Wc(Do,f,c,r,t,e,this)}}else{const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let p=h,x=m;p<x;p++)Do.fromBufferAttribute(d,p),Wc(Do,p,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wc(i,t,e,n,r,s,o){const a=wl.distanceSqToPoint(i);if(a<e){const c=new W;wl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ih extends tn{constructor(t=[],e=301,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wl extends tn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ds extends tn{constructor(t,e,n=1014,r,s,o,a=1003,c=1003,l,u=1026,d=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:d};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Uf extends ds{constructor(t,e=1014,n=301,r,s,o=1003,a=1003,c,l=1026){const u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class rh extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ln extends oe{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],d=[];let h=0,m=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,r,o,2),p("x","z","y",1,-1,t,n,-e,r,o,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function p(x,f,g,v,M,_,E,w,C,S,b){const G=_/C,P=E/S,H=_/2,D=E/2,N=w/2,I=C+1,F=S+1;let L=0,X=0;const z=new W;for(let q=0;q<F;q++){const Q=q*P-D;for(let O=0;O<I;O++){const $=O*G-H;z[x]=$*v,z[f]=Q*M,z[g]=N,l.push(z.x,z.y,z.z),z[x]=0,z[f]=0,z[g]=w>0?1:-1,u.push(z.x,z.y,z.z),d.push(O/C),d.push(1-q/S),L+=1}}for(let q=0;q<S;q++)for(let Q=0;Q<C;Q++){const O=h+Q+I*q,$=h+Q+I*(q+1),Z=h+(Q+1)+I*(q+1),nt=h+(Q+1)+I*q;c.push(O,$,nt),c.push($,Z,nt),X+=6}a.addGroup(m,X,b),m+=X,h+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Xl extends oe{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=e/2,d=Math.PI/2*t,h=e,m=2*d+h,p=n*2+s,x=r+1,f=new W,g=new W;for(let v=0;v<=p;v++){let M=0,_=0,E=0,w=0;if(v<=n){const b=v/n,G=b*Math.PI/2;_=-u-t*Math.cos(G),E=t*Math.sin(G),w=-t*Math.cos(G),M=b*d}else if(v<=n+s){const b=(v-n)/s;_=-u+b*e,E=t,w=0,M=d+b*h}else{const b=(v-n-s)/n,G=b*Math.PI/2;_=u+t*Math.sin(G),E=t*Math.cos(G),w=t*Math.sin(G),M=d+h+b*d}const C=Math.max(0,Math.min(1,M/m));let S=0;v===0?S=.5/r:v===p&&(S=-.5/r);for(let b=0;b<=r;b++){const G=b/r,P=G*Math.PI*2,H=Math.sin(P),D=Math.cos(P);g.x=-E*D,g.y=_,g.z=E*H,a.push(g.x,g.y,g.z),f.set(-E*D,w,E*H),f.normalize(),c.push(f.x,f.y,f.z),l.push(G+S,C)}if(v>0){const b=(v-1)*x;for(let G=0;G<r;G++){const P=b+G,H=b+G+1,D=v*x+G,N=v*x+G+1;o.push(P,H,D),o.push(H,N,D)}}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xe extends oe{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],m=[];let p=0;const x=[],f=n/2;let g=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(m,2));function v(){const _=new W,E=new W;let w=0;const C=(e-t)/n;for(let S=0;S<=s;S++){const b=[],G=S/s,P=G*(e-t)+t;for(let H=0;H<=r;H++){const D=H/r,N=D*c+a,I=Math.sin(N),F=Math.cos(N);E.x=P*I,E.y=-G*n+f,E.z=P*F,d.push(E.x,E.y,E.z),_.set(I,C,F).normalize(),h.push(_.x,_.y,_.z),m.push(D,1-G),b.push(p++)}x.push(b)}for(let S=0;S<r;S++)for(let b=0;b<s;b++){const G=x[b][S],P=x[b+1][S],H=x[b+1][S+1],D=x[b][S+1];(t>0||b!==0)&&(u.push(G,P,D),w+=3),(e>0||b!==s-1)&&(u.push(P,H,D),w+=3)}l.addGroup(g,w,0),g+=w}function M(_){const E=p,w=new yt,C=new W;let S=0;const b=_===!0?t:e,G=_===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,f*G,0),h.push(0,G,0),m.push(.5,.5),p++;const P=p;for(let H=0;H<=r;H++){const N=H/r*c+a,I=Math.cos(N),F=Math.sin(N);C.x=b*F,C.y=f*G,C.z=b*I,d.push(C.x,C.y,C.z),h.push(0,G,0),w.x=I*.5+.5,w.y=F*.5*G+.5,m.push(w.x,w.y),p++}for(let H=0;H<r;H++){const D=E+H,N=P+H;_===!0?u.push(N,N+1,D):u.push(N+1,N,D),S+=3}l.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ci extends xe{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ci(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class io extends oe{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new W,_=new W,E=new W;for(let w=0;w<e.length;w+=3)m(e[w+0],M),m(e[w+1],_),m(e[w+2],E),c(M,_,E,v)}function c(v,M,_,E){const w=E+1,C=[];for(let S=0;S<=w;S++){C[S]=[];const b=v.clone().lerp(_,S/w),G=M.clone().lerp(_,S/w),P=w-S;for(let H=0;H<=P;H++)H===0&&S===w?C[S][H]=b:C[S][H]=b.clone().lerp(G,H/P)}for(let S=0;S<w;S++)for(let b=0;b<2*(w-S)-1;b++){const G=Math.floor(b/2);b%2===0?(h(C[S][G+1]),h(C[S+1][G]),h(C[S][G])):(h(C[S][G+1]),h(C[S+1][G+1]),h(C[S+1][G]))}}function l(v){const M=new W;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(v),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function u(){const v=new W;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const _=f(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(_,1-E)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){const M=o[v+0],_=o[v+2],E=o[v+4],w=Math.max(M,_,E),C=Math.min(M,_,E);w>.9&&C<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function m(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){const v=new W,M=new W,_=new W,E=new W,w=new yt,C=new yt,S=new yt;for(let b=0,G=0;b<s.length;b+=9,G+=6){v.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),w.set(o[G+0],o[G+1]),C.set(o[G+2],o[G+3]),S.set(o[G+4],o[G+5]),E.copy(v).add(M).add(_).divideScalar(3);const P=f(E);x(w,G+0,v,P),x(C,G+2,M,P),x(S,G+4,_,P)}}function x(v,M,_,E){E<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=E/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new io(t.vertices,t.indices,t.radius,t.detail)}}class wa extends io{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wa(t.radius,t.detail)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],h=n[r+1]-u,m=(o-u)/h;return(r+m)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new yt:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new W,r=[],s=[],o=[],a=new W,c=new se;for(let m=0;m<=t;m++){const p=m/t;r[m]=this.getTangentAt(p,new W)}s[0]=new W,o[0]=new W;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ie(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,p))}o[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(ie(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(m=-m);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],m*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ql extends fi{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,m=l-this.aY;c=h*u-m*d+this.aX,l=h*d+m*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Nf extends ql{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Yl(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,m*=u,r(o,a,h,m)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Lo=new W,rl=new Yl,sl=new Yl,ol=new Yl;class Zl extends fi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new W){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Lo.subVectors(r[0],r[1]).add(r[0]),l=Lo);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Lo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(h),m),f=Math.pow(h.distanceToSquared(u),m);x<1e-4&&(x=1),p<1e-4&&(p=x),f<1e-4&&(f=x),rl.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,p,x,f),sl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,p,x,f),ol.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,p,x,f)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),sl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),ol.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(rl.calc(c),sl.calc(c),ol.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Xc(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Of(i,t){const e=1-i;return e*e*t}function Bf(i,t){return 2*(1-i)*i*t}function zf(i,t){return i*i*t}function Zs(i,t,e,n){return Of(i,t)+Bf(i,e)+zf(i,n)}function Gf(i,t){const e=1-i;return e*e*e*t}function kf(i,t){const e=1-i;return 3*e*e*i*t}function Vf(i,t){return 3*(1-i)*i*i*t}function Hf(i,t){return i*i*i*t}function $s(i,t,e,n,r){return Gf(i,t)+kf(i,e)+Vf(i,n)+Hf(i,r)}class sh extends fi{constructor(t=new yt,e=new yt,n=new yt,r=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set($s(t,r.x,s.x,o.x,a.x),$s(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wf extends fi{constructor(t=new W,e=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new W){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set($s(t,r.x,s.x,o.x,a.x),$s(t,r.y,s.y,o.y,a.y),$s(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class oh extends fi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends fi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ah extends fi{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Zs(t,r.x,s.x,o.x),Zs(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lh extends fi{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Zs(t,r.x,s.x,o.x),Zs(t,r.y,s.y,o.y),Zs(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ch extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Xc(a,c.x,l.x,u.x,d.x),Xc(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new yt().fromArray(r))}return this}}var la=Object.freeze({__proto__:null,ArcCurve:Nf,CatmullRomCurve3:Zl,CubicBezierCurve:sh,CubicBezierCurve3:Wf,EllipseCurve:ql,LineCurve:oh,LineCurve3:Xf,QuadraticBezierCurve:ah,QuadraticBezierCurve3:lh,SplineCurve:ch});class qf extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new la[r.type]().fromJSON(r))}return this}}class qc extends qf{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new oh(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new ah(this.currentPoint.clone(),new yt(t,e),new yt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new sh(this.currentPoint.clone(),new yt(t,e),new yt(n,r),new yt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ch(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new ql(t,e,n,r,s,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class uh extends qc{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new qc().fromJSON(r))}return this}}function Yf(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=hh(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Kf(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,d=c;for(let h=e;h<r;h+=e){const m=i[h],p=i[h+1];m<a&&(a=m),p<c&&(c=p),m>u&&(u=m),p>d&&(d=p)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return Qs(s,o,e,a,c,l,0),o}function hh(i,t,e,n,r){let s;if(r===cd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Yc(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Yc(o/n|0,i[o],i[o+1],s);return s&&ps(s,s.next)&&(eo(s),s=s.next),s}function br(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ps(e,e.next)||Te(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qs(i,t,e,n,r,s,o){if(!i)return;!o&&s&&id(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?$f(i,n,r,s):Zf(i)){t.push(c.i,i.i,l.i),eo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jf(br(i),t),Qs(i,t,e,n,r,s,2)):o===2&&Jf(i,t,e,n,r,s):Qs(br(i),t,e,n,r,s,1);break}}}function Zf(i){const t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),d=Math.min(a,c,l),h=Math.max(r,s,o),m=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=d&&p.y<=m&&zs(r,a,s,c,o,l,p.x,p.y)&&Te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $f(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Te(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,d=s.y,h=o.y,m=Math.min(a,c,l),p=Math.min(u,d,h),x=Math.max(a,c,l),f=Math.max(u,d,h),g=Tl(m,p,t,e,n),v=Tl(x,f,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=m&&M.x<=x&&M.y>=p&&M.y<=f&&M!==r&&M!==o&&zs(a,u,c,d,l,h,M.x,M.y)&&Te(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=m&&_.x<=x&&_.y>=p&&_.y<=f&&_!==r&&_!==o&&zs(a,u,c,d,l,h,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=x&&M.y>=p&&M.y<=f&&M!==r&&M!==o&&zs(a,u,c,d,l,h,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=p&&_.y<=f&&_!==r&&_!==o&&zs(a,u,c,d,l,h,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jf(i,t){let e=i;do{const n=e.prev,r=e.next.next;!ps(n,r)&&dh(n,e,e.next,r)&&to(n,r)&&to(r,n)&&(t.push(n.i,e.i,r.i),eo(e),eo(e.next),e=i=r),e=e.next}while(e!==i);return br(e)}function Jf(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&od(o,a)){let c=ph(o,a);o=br(o,o.next),c=br(c,c.next),Qs(o,t,e,n,r,s,0),Qs(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Kf(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=hh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(sd(l))}r.sort(Qf);for(let s=0;s<r.length;s++)e=td(r[s],e);return e}function Qf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function td(i,t){const e=ed(i,t);if(!e)return t;const n=ph(e,i);return br(n,n.next),br(e,e.next)}function ed(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(ps(i,e))return e;do{if(ps(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&fh(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const d=Math.abs(r-e.y)/(n-e.x);to(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&nd(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function nd(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function id(i,t,e,n){let r=i;do r.z===0&&(r.z=Tl(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,rd(r)}function rd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Tl(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fh(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function zs(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&fh(i,t,e,n,r,s,o,a)}function od(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ad(i,t)&&(to(i,t)&&to(t,i)&&ld(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||ps(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ps(i,t){return i.x===t.x&&i.y===t.y}function dh(i,t,e,n){const r=Fo(Te(i,t,e)),s=Fo(Te(i,t,n)),o=Fo(Te(e,n,i)),a=Fo(Te(e,n,t));return!!(r!==s&&o!==a||r===0&&Io(i,e,t)||s===0&&Io(i,n,t)||o===0&&Io(e,i,n)||a===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fo(i){return i>0?1:i<0?-1:0}function ad(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function to(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function ld(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ph(i,t){const e=Al(i.i,i.x,i.y),n=Al(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Yc(i,t,e,n){const r=Al(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Al(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class ud{static triangulate(t,e,n=2){return Yf(t,e,n)}}class Qr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return Qr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Zc(t),$c(n,t);let o=t.length;e.forEach(Zc);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,$c(n,e[c]);const a=ud.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Zc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $c(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class $l extends oe{constructor(t=new uh([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Zt(r,3)),this.setAttribute("uv",new Zt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:hd;let M,_=!1,E,w,C,S;if(g){M=g.getSpacedPoints(u),_=!0,h=!1;const tt=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,tt),w=new W,C=new W,S=new W}h||(f=0,m=0,p=0,x=0);const b=a.extractPoints(l);let G=b.shape;const P=b.holes;if(!Qr.isClockWise(G)){G=G.reverse();for(let tt=0,ot=P.length;tt<ot;tt++){const at=P[tt];Qr.isClockWise(at)&&(P[tt]=at.reverse())}}function D(tt){const at=10000000000000001e-36;let pt=tt[0];for(let U=1;U<=tt.length;U++){const wt=U%tt.length,Mt=tt[wt],Y=Mt.x-pt.x,B=Mt.y-pt.y,A=Y*Y+B*B,y=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(pt.x),Math.abs(pt.y)),k=at*y*y;if(A<=k){tt.splice(wt,1),U--;continue}pt=Mt}}D(G),P.forEach(D);const N=P.length,I=G;for(let tt=0;tt<N;tt++){const ot=P[tt];G=G.concat(ot)}function F(tt,ot,at){return ot||re("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ot,at)}const L=G.length;function X(tt,ot,at){let pt,U,wt;const Mt=tt.x-ot.x,Y=tt.y-ot.y,B=at.x-tt.x,A=at.y-tt.y,y=Mt*Mt+Y*Y,k=Mt*A-Y*B;if(Math.abs(k)>Number.EPSILON){const et=Math.sqrt(y),ct=Math.sqrt(B*B+A*A),it=ot.x-Y/et,Et=ot.y+Mt/et,gt=at.x-A/ct,Pt=at.y+B/ct,qt=((gt-it)*A-(Pt-Et)*B)/(Mt*A-Y*B);pt=it+Mt*qt-tt.x,U=Et+Y*qt-tt.y;const xt=pt*pt+U*U;if(xt<=2)return new yt(pt,U);wt=Math.sqrt(xt/2)}else{let et=!1;Mt>Number.EPSILON?B>Number.EPSILON&&(et=!0):Mt<-Number.EPSILON?B<-Number.EPSILON&&(et=!0):Math.sign(Y)===Math.sign(A)&&(et=!0),et?(pt=-Y,U=Mt,wt=Math.sqrt(y)):(pt=Mt,U=Y,wt=Math.sqrt(y/2))}return new yt(pt/wt,U/wt)}const z=[];for(let tt=0,ot=I.length,at=ot-1,pt=tt+1;tt<ot;tt++,at++,pt++)at===ot&&(at=0),pt===ot&&(pt=0),z[tt]=X(I[tt],I[at],I[pt]);const q=[];let Q,O=z.concat();for(let tt=0,ot=N;tt<ot;tt++){const at=P[tt];Q=[];for(let pt=0,U=at.length,wt=U-1,Mt=pt+1;pt<U;pt++,wt++,Mt++)wt===U&&(wt=0),Mt===U&&(Mt=0),Q[pt]=X(at[pt],at[wt],at[Mt]);q.push(Q),O=O.concat(Q)}let $;if(f===0)$=Qr.triangulateShape(I,P);else{const tt=[],ot=[];for(let at=0;at<f;at++){const pt=at/f,U=m*Math.cos(pt*Math.PI/2),wt=p*Math.sin(pt*Math.PI/2)+x;for(let Mt=0,Y=I.length;Mt<Y;Mt++){const B=F(I[Mt],z[Mt],wt);ut(B.x,B.y,-U),pt===0&&tt.push(B)}for(let Mt=0,Y=N;Mt<Y;Mt++){const B=P[Mt];Q=q[Mt];const A=[];for(let y=0,k=B.length;y<k;y++){const et=F(B[y],Q[y],wt);ut(et.x,et.y,-U),pt===0&&A.push(et)}pt===0&&ot.push(A)}}$=Qr.triangulateShape(tt,ot)}const Z=$.length,nt=p+x;for(let tt=0;tt<L;tt++){const ot=h?F(G[tt],O[tt],nt):G[tt];_?(C.copy(E.normals[0]).multiplyScalar(ot.x),w.copy(E.binormals[0]).multiplyScalar(ot.y),S.copy(M[0]).add(C).add(w),ut(S.x,S.y,S.z)):ut(ot.x,ot.y,0)}for(let tt=1;tt<=u;tt++)for(let ot=0;ot<L;ot++){const at=h?F(G[ot],O[ot],nt):G[ot];_?(C.copy(E.normals[tt]).multiplyScalar(at.x),w.copy(E.binormals[tt]).multiplyScalar(at.y),S.copy(M[tt]).add(C).add(w),ut(S.x,S.y,S.z)):ut(at.x,at.y,d/u*tt)}for(let tt=f-1;tt>=0;tt--){const ot=tt/f,at=m*Math.cos(ot*Math.PI/2),pt=p*Math.sin(ot*Math.PI/2)+x;for(let U=0,wt=I.length;U<wt;U++){const Mt=F(I[U],z[U],pt);ut(Mt.x,Mt.y,d+at)}for(let U=0,wt=P.length;U<wt;U++){const Mt=P[U];Q=q[U];for(let Y=0,B=Mt.length;Y<B;Y++){const A=F(Mt[Y],Q[Y],pt);_?ut(A.x,A.y+M[u-1].y,M[u-1].x+at):ut(A.x,A.y,d+at)}}}T(),V();function T(){const tt=r.length/3;if(h){let ot=0,at=L*ot;for(let pt=0;pt<Z;pt++){const U=$[pt];mt(U[2]+at,U[1]+at,U[0]+at)}ot=u+f*2,at=L*ot;for(let pt=0;pt<Z;pt++){const U=$[pt];mt(U[0]+at,U[1]+at,U[2]+at)}}else{for(let ot=0;ot<Z;ot++){const at=$[ot];mt(at[2],at[1],at[0])}for(let ot=0;ot<Z;ot++){const at=$[ot];mt(at[0]+L*u,at[1]+L*u,at[2]+L*u)}}n.addGroup(tt,r.length/3-tt,0)}function V(){const tt=r.length/3;let ot=0;J(I,ot),ot+=I.length;for(let at=0,pt=P.length;at<pt;at++){const U=P[at];J(U,ot),ot+=U.length}n.addGroup(tt,r.length/3-tt,1)}function J(tt,ot){let at=tt.length;for(;--at>=0;){const pt=at;let U=at-1;U<0&&(U=tt.length-1);for(let wt=0,Mt=u+f*2;wt<Mt;wt++){const Y=L*wt,B=L*(wt+1),A=ot+pt+Y,y=ot+U+Y,k=ot+U+B,et=ot+pt+B;_t(A,y,k,et)}}}function ut(tt,ot,at){c.push(tt),c.push(ot),c.push(at)}function mt(tt,ot,at){ht(tt),ht(ot),ht(at);const pt=r.length/3,U=v.generateTopUV(n,r,pt-3,pt-2,pt-1);dt(U[0]),dt(U[1]),dt(U[2])}function _t(tt,ot,at,pt){ht(tt),ht(ot),ht(pt),ht(ot),ht(at),ht(pt);const U=r.length/3,wt=v.generateSideWallUV(n,r,U-6,U-3,U-2,U-1);dt(wt[0]),dt(wt[1]),dt(wt[3]),dt(wt[1]),dt(wt[2]),dt(wt[3])}function ht(tt){r.push(c[tt*3+0]),r.push(c[tt*3+1]),r.push(c[tt*3+2])}function dt(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new la[r.type]().fromJSON(r)),new $l(n,t.options)}}const hd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new yt(s,o),new yt(a,c),new yt(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[r*3],m=t[r*3+1],p=t[r*3+2],x=t[s*3],f=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new yt(o,1-c),new yt(l,1-d),new yt(h,1-p),new yt(x,1-g)]:[new yt(a,1-c),new yt(u,1-d),new yt(m,1-p),new yt(f,1-g)]}};function fd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ui extends io{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ui(t.radius,t.detail)}}class Fn extends io{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fn(t.radius,t.detail)}}class hi extends oe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,d=t/a,h=e/c,m=[],p=[],x=[],f=[];for(let g=0;g<u;g++){const v=g*h-o;for(let M=0;M<l;M++){const _=M*d-s;p.push(_,-v,0),x.push(0,0,1),f.push(M/a),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){const M=v+l*g,_=v+l*(g+1),E=v+1+l*(g+1),w=v+1+l*g;m.push(M,_,w),m.push(_,E,w)}this.setIndex(m),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ge extends oe{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new W,h=new W,m=[],p=[],x=[],f=[];for(let g=0;g<=n;g++){const v=[],M=g/n;let _=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const w=E/e;d.x=-t*Math.cos(r+w*s)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(r+w*s)*Math.sin(o+M*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),f.push(w+_,1-M),v.push(l++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const M=u[g][v+1],_=u[g][v],E=u[g+1][v],w=u[g+1][v+1];(g!==0||o>0)&&m.push(M,_,w),(g!==n-1||c<Math.PI)&&m.push(_,E,w)}this.setIndex(m),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ta extends oe{constructor(t=new lh(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new W,c=new W,l=new yt;let u=new W;const d=[],h=[],m=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(m,2));function x(){for(let M=0;M<e;M++)f(M);f(s===!1?e:0),v(),g()}function f(M){u=t.getPointAt(M/e,u);const _=o.normals[M],E=o.binormals[M];for(let w=0;w<=r;w++){const C=w/r*Math.PI*2,S=Math.sin(C),b=-Math.cos(C);c.x=b*_.x+S*E.x,c.y=b*_.y+S*E.y,c.z=b*_.z+S*E.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=r;_++){const E=(r+1)*(M-1)+(_-1),w=(r+1)*M+(_-1),C=(r+1)*M+_,S=(r+1)*(M-1)+_;p.push(E,w,S),p.push(w,C,S)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=r;_++)l.x=M/e,l.y=_/r,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ta(new la[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function rn(i){const t={};for(let e=0;e<i.length;e++){const n=ms(i[e]);for(const r in n)t[r]=n[r]}return t}function dd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const pd={clone:ms,merge:rn};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xd extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ae extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _d extends Di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vd extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Md extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class jl extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class gh extends jl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const al=new se,jc=new W,Jc=new W;class xh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(jc),Jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jc),e.updateMatrixWorld(),al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===2001||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Uo=new W,No=new nr,jn=new W;class _h extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uo,No,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,No,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Uo,No,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,No,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new W,Kc=new yt,Qc=new yt;class on extends _h{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,Qc),e.subVectors(Qc,Kc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class yd extends xh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}}class ls extends jl{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new yd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Aa extends _h{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Sd extends xh{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bd extends jl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Sd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Vr=-90,Hr=1;class Ed extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new on(Vr,Hr,t,e);r.layers=this.layers,this.add(r);const s=new on(Vr,Hr,t,e);s.layers=this.layers,this.add(s);const o=new on(Vr,Hr,t,e);o.layers=this.layers,this.add(o);const a=new on(Vr,Hr,t,e);a.layers=this.layers,this.add(a);const c=new on(Vr,Hr,t,e);c.layers=this.layers,this.add(c);const l=new on(Vr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class wd extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const tu=new se;class Td{constructor(t,e,n=0,r=1/0){this.ray=new Sa(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Gl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(t,e=!0,n=[]){return Cl(t,this,n,e),n.sort(eu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Cl(t[r],this,n,e);return n.sort(eu),n}}function eu(i,t){return i.distance-t.distance}function Cl(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Cl(s[o],t,e,!0)}}function nu(i,t,e,n){const r=Ad(n);switch(e){case 1021:return i*t;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ad(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function vh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Cd(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,p)=>m.start-p.start);let h=0;for(let m=1;m<d.length;m++){const p=d[h],x=d[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,d[h]=x)}d.length=h+1;for(let m=0,p=d.length;m<p;m++){const x=d[m];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pd=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ud=`#ifdef USE_AOMAP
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
#endif`,Nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Hd=`#ifdef USE_BUMPMAP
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
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$d=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`#define PI 3.141592653589793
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
} // validated`,Qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
#endif`,yp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Ap=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return v;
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cp=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rm=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Nm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,$m=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jm=`#define PHONG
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
}`,Jm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Km=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,t0=`#define TOON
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
}`,e0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,n0=`uniform float size;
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
}`,i0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,s0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,o0=`uniform float rotation;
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
}`,a0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Rd,alphahash_pars_fragment:Pd,alphamap_fragment:Dd,alphamap_pars_fragment:Ld,alphatest_fragment:Id,alphatest_pars_fragment:Fd,aomap_fragment:Ud,aomap_pars_fragment:Nd,batching_pars_vertex:Od,batching_vertex:Bd,begin_vertex:zd,beginnormal_vertex:Gd,bsdfs:kd,iridescence_fragment:Vd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Xd,clipping_planes_pars_vertex:qd,clipping_planes_vertex:Yd,color_fragment:Zd,color_pars_fragment:$d,color_pars_vertex:jd,color_vertex:Jd,common:Kd,cube_uv_reflection_fragment:Qd,defaultnormal_vertex:tp,displacementmap_pars_vertex:ep,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:rp,colorspace_fragment:sp,colorspace_pars_fragment:op,envmap_fragment:ap,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:up,envmap_physical_pars_fragment:yp,envmap_vertex:hp,fog_vertex:fp,fog_pars_vertex:dp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:vp,lights_pars_begin:Mp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:Ep,lights_phong_pars_fragment:wp,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Cp,lights_fragment_maps:Rp,lights_fragment_end:Pp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Fp,map_fragment:Up,map_pars_fragment:Np,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:kp,morphcolor_vertex:Vp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:$p,normal_vertex:jp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:tm,iridescence_pars_fragment:em,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:rm,project_vertex:sm,dithering_fragment:om,dithering_pars_fragment:am,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:hm,shadowmap_vertex:fm,shadowmask_pars_fragment:dm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:xm,specularmap_fragment:_m,specularmap_pars_fragment:vm,tonemapping_fragment:Mm,tonemapping_pars_fragment:ym,transmission_fragment:Sm,transmission_pars_fragment:bm,uv_pars_fragment:Em,uv_pars_vertex:wm,uv_vertex:Tm,worldpos_vertex:Am,background_vert:Cm,background_frag:Rm,backgroundCube_vert:Pm,backgroundCube_frag:Dm,cube_vert:Lm,cube_frag:Im,depth_vert:Fm,depth_frag:Um,distance_vert:Nm,distance_frag:Om,equirect_vert:Bm,equirect_frag:zm,linedashed_vert:Gm,linedashed_frag:km,meshbasic_vert:Vm,meshbasic_frag:Hm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Zm,meshnormal_frag:$m,meshphong_vert:jm,meshphong_frag:Jm,meshphysical_vert:Km,meshphysical_frag:Qm,meshtoon_vert:t0,meshtoon_frag:e0,points_vert:n0,points_frag:i0,shadow_vert:r0,shadow_frag:s0,sprite_vert:o0,sprite_frag:a0},At={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ii={basic:{uniforms:rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:rn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:rn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:rn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:rn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:rn([At.points,At.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:rn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:rn([At.common,At.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:rn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:rn([At.sprite,At.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:rn([At.common,At.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:rn([At.lights,At.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ii.physical={uniforms:rn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Oo={r:0,b:0,g:0},ur=new Zn,l0=new se;function c0(i,t,e,n,r,s){const o=new Lt(0);let a=r===!0?0:1,c,l,u=null,d=0,h=null;function m(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(v){let M=!1;const _=m(v);_===null?f(o,a):_&&_.isColor&&(f(_,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const _=m(M);_&&(_.isCubeTexture||_.mapping===306)?(l===void 0&&(l=new Qt(new ln(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ms(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),ur.copy(M.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l0.makeRotationFromEuler(ur)),l.material.toneMapped=ae.getTransfer(_.colorSpace)!==fe,(u!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Qt(new hi(2,2),new vn({name:"BackgroundMaterial",uniforms:ms(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ae.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,M){v.getRGB(Oo,mh(i)),e.buffers.color.setClear(Oo.r,Oo.g,Oo.b,M,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,f(o,a)},render:p,addToRenderList:x,dispose:g}}function u0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(P,H,D,N,I){let F=!1;const L=d(P,N,D,H);s!==L&&(s=L,l(s.object)),F=m(P,N,D,I),F&&p(P,N,D,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(P,H,D,N),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,H,D,N){const I=N.wireframe===!0;let F=n[H.id];F===void 0&&(F={},n[H.id]=F);const L=P.isInstancedMesh===!0?P.id:0;let X=F[L];X===void 0&&(X={},F[L]=X);let z=X[D.id];z===void 0&&(z={},X[D.id]=z);let q=z[I];return q===void 0&&(q=h(c()),z[I]=q),q}function h(P){const H=[],D=[],N=[];for(let I=0;I<e;I++)H[I]=0,D[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:N,object:P,attributes:{},index:null}}function m(P,H,D,N){const I=s.attributes,F=H.attributes;let L=0;const X=D.getAttributes();for(const z in X)if(X[z].location>=0){const Q=I[z];let O=F[z];if(O===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),Q===void 0||Q.attribute!==O||O&&Q.data!==O.data)return!0;L++}return s.attributesNum!==L||s.index!==N}function p(P,H,D,N){const I={},F=H.attributes;let L=0;const X=D.getAttributes();for(const z in X)if(X[z].location>=0){let Q=F[z];Q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));const O={};O.attribute=Q,Q&&Q.data&&(O.data=Q.data),I[z]=O,L++}s.attributes=I,s.attributesNum=L,s.index=N}function x(){const P=s.newAttributes;for(let H=0,D=P.length;H<D;H++)P[H]=0}function f(P){g(P,0)}function g(P,H){const D=s.newAttributes,N=s.enabledAttributes,I=s.attributeDivisors;D[P]=1,N[P]===0&&(i.enableVertexAttribArray(P),N[P]=1),I[P]!==H&&(i.vertexAttribDivisor(P,H),I[P]=H)}function v(){const P=s.newAttributes,H=s.enabledAttributes;for(let D=0,N=H.length;D<N;D++)H[D]!==P[D]&&(i.disableVertexAttribArray(D),H[D]=0)}function M(P,H,D,N,I,F,L){L===!0?i.vertexAttribIPointer(P,H,D,I,F):i.vertexAttribPointer(P,H,D,N,I,F)}function _(P,H,D,N){x();const I=N.attributes,F=D.getAttributes(),L=H.defaultAttributeValues;for(const X in F){const z=F[X];if(z.location>=0){let q=I[X];if(q===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){const Q=q.normalized,O=q.itemSize,$=t.get(q);if($===void 0)continue;const Z=$.buffer,nt=$.type,T=$.bytesPerElement,V=nt===i.INT||nt===i.UNSIGNED_INT||q.gpuType===1013;if(q.isInterleavedBufferAttribute){const J=q.data,ut=J.stride,mt=q.offset;if(J.isInstancedInterleavedBuffer){for(let _t=0;_t<z.locationSize;_t++)g(z.location+_t,J.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<z.locationSize;_t++)f(z.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _t=0;_t<z.locationSize;_t++)M(z.location+_t,O/z.locationSize,nt,Q,ut*T,(mt+O/z.locationSize*_t)*T,V)}else{if(q.isInstancedBufferAttribute){for(let J=0;J<z.locationSize;J++)g(z.location+J,q.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<z.locationSize;J++)f(z.location+J);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let J=0;J<z.locationSize;J++)M(z.location+J,O/z.locationSize,nt,Q,O*T,O/z.locationSize*J*T,V)}}else if(L!==void 0){const Q=L[X];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}v()}function E(){b();for(const P in n){const H=n[P];for(const D in H){const N=H[D];for(const I in N){const F=N[I];for(const L in F)u(F[L].object),delete F[L];delete N[I]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;const H=n[P.id];for(const D in H){const N=H[D];for(const I in N){const F=N[I];for(const L in F)u(F[L].object),delete F[L];delete N[I]}}delete n[P.id]}function C(P){for(const H in n){const D=n[H];for(const N in D){const I=D[N];if(I[P.id]===void 0)continue;const F=I[P.id];for(const L in F)u(F[L].object),delete F[L];delete I[P.id]}}}function S(P){for(const H in n){const D=n[H],N=P.isInstancedMesh===!0?P.id:0,I=D[N];if(I!==void 0){for(const F in I){const L=I[F];for(const X in L)u(L[X].object),delete L[X];delete I[F]}delete D[N],Object.keys(D).length===0&&delete n[H]}}}function b(){G(),o=!0,s!==r&&(s=r,l(s.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:G,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function h0(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let m=0;for(let p=0;p<d;p++)m+=u[p];e.update(m,n,1)}function c(l,u,d,h){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],u[p],h[p]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x]*h[x];e.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function f0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==1023&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const S=C===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==1009&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!S)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(Yt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:w}}function d0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Wi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const m=d.length!==0||h||n!==0||r;return r=h,n=d.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,m){const p=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!r||p===null||p.length===0||s&&!f)s?u(null):l();else{const v=s?0:n,M=v*4;let _=g.clippingState||null;c.value=_,_=u(p,h,M,m);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,m,p){const x=d!==null?d.length:0;let f=null;if(x!==0){if(f=c.value,p!==!0||f===null){const g=m+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<g)&&(f=new Float32Array(g));for(let M=0,_=m;M!==x;++M,_+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(f,_),f[_+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}const Ji=4,iu=[.125,.215,.35,.446,.526,.582],vr=20,p0=256,Ls=new Aa,ru=new Lt;let ll=null,cl=0,ul=0,hl=!1;const m0=new W;class su{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=m0}=s;ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,cl,ul),this._renderer.xr.enabled=hl,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:hs,depthBuffer:!1},r=ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=g0(s)),this._blurMaterial=_0(s,t,e),this._ggxMaterial=x0(s,t,e)}return r}_compileMaterial(t){const e=new Qt(new oe,t);this._renderer.compile(e,Ls)}_sceneToCubeUV(t,e,n,r,s){const c=new on(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,m=d.toneMapping;d.getClearColor(ru),d.toneMapping=0,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Qt(new ln,new an({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,f=x.material;let g=!1;const v=t.background;v?v.isColor&&(f.color.copy(v),t.background=null,g=!0):(f.color.copy(ru),g=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const E=this._cubeSize;Wr(r,_*E,M>2?E:0,E,E),d.setRenderTarget(r),g&&d.render(x,c),d.render(t,c)}d.toneMapping=m,d.autoClear=h,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ls)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,m=d*h,{_lodMax:p}=this,x=this._sizeLods[n],f=3*x*(n>p-Ji?n-p+Ji:0),g=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=m,c.mipInt.value=p-e,Wr(s,f,g,3*x,2*x),r.setRenderTarget(s),r.render(a,Ls),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=p-n,Wr(t,f,g,3*x,2*x),r.setRenderTarget(t),r.render(a,Ls)}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&re("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[r];d.material=l;const h=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*vr-1),x=s/p,f=isFinite(s)?1+Math.floor(u*x):vr;f>vr&&Yt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${vr}`);const g=[];let v=0;for(let C=0;C<vr;++C){const S=C/x,b=Math.exp(-S*S/2);g.push(b),C===0?v+=b:C<f&&(v+=2*b)}for(let C=0;C<g.length;C++)g[C]=g[C]/v;h.envMap.value=t.texture,h.samples.value=f,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=p,h.mipInt.value=M-n;const _=this._sizeLods[r],E=3*_*(r>M-Ji?r-M+Ji:0),w=4*(this._cubeSize-_);Wr(e,E,w,3*_,2*_),c.setRenderTarget(e),c.render(d,Ls)}}function g0(i){const t=[],e=[],n=[];let r=i;const s=i-Ji+1+iu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Ji?c=iu[o-i+Ji-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,p=6,x=3,f=2,g=1,v=new Float32Array(x*p*m),M=new Float32Array(f*p*m),_=new Float32Array(g*p*m);for(let w=0;w<m;w++){const C=w%3*2/3-1,S=w>2?0:-1,b=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];v.set(b,x*p*w),M.set(h,f*p*w);const G=[w,w,w,w,w,w];_.set(G,g*p*w)}const E=new oe;E.setAttribute("position",new Le(v,x)),E.setAttribute("uv",new Le(M,f)),E.setAttribute("faceIndex",new Le(_,g)),n.push(new Qt(E,null)),r>Ji&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function ou(i,t,e){const n=new In(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function x0(i,t,e){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:p0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ca(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _0(i,t,e){const n=new Float32Array(vr),r=new W(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ca(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function au(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ca(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function lu(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ca(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ca(){return`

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
	`}class Mh extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ih(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new Qt(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Ed(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}function v0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(h,m=!1){return h==null?null:m?o(h):s(h)}function s(h){if(h&&h.isTexture){const m=h.mapping;if(m===303||m===304)if(t.has(h)){const p=t.get(h).texture;return a(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const x=new Mh(p.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){const m=h.mapping,p=m===303||m===304,x=m===301||m===302;if(p||x){let f=e.get(h);const g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new su(i)),f=p?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{const v=h.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new su(i)),f=p?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function a(h,m){return m===303?h.mapping=301:m===304&&(h.mapping=302),h}function c(h){let m=0;const p=6;for(let x=0;x<p;x++)h[x]!==void 0&&m++;return m===p}function l(h){const m=h.target;m.removeEventListener("dispose",l);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(h){const m=h.target;m.removeEventListener("dispose",u);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function M0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ra("WebGLRenderer: "+n+" extension not supported."),r}}}function y0(i,t,e,n){const r={},s=new WeakMap;function o(d){const h=d.target;h.index!==null&&t.remove(h.index);for(const p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",o),delete r[h.id];const m=s.get(h);m&&(t.remove(m),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(d){const h=d.attributes;for(const m in h)t.update(h[m],i.ARRAY_BUFFER)}function l(d){const h=[],m=d.index,p=d.attributes.position;let x=0;if(p===void 0)return;if(m!==null){const v=m.array;x=m.version;for(let M=0,_=v.length;M<_;M+=3){const E=v[M+0],w=v[M+1],C=v[M+2];h.push(E,w,w,C,C,E)}}else{const v=p.array;x=p.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const E=M+0,w=M+1,C=M+2;h.push(E,w,w,C,C,E)}}const f=new(p.count>=65535?Qu:Ku)(h,1);f.version=x;const g=s.get(d);g&&t.remove(g),s.set(d,f)}function u(d){const h=s.get(d);if(h){const m=d.index;m!==null&&h.version<m.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function S0(i,t,e){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,m){i.drawElements(n,m,s,h*o),e.update(m,n,1)}function l(h,m,p){p!==0&&(i.drawElementsInstanced(n,m,s,h*o,p),e.update(m,n,p))}function u(h,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,h,0,p);let f=0;for(let g=0;g<p;g++)f+=m[g];e.update(f,n,1)}function d(h,m,p,x){if(p===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)l(h[g]/o,m[g],x[g]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,s,h,0,x,0,p);let g=0;for(let v=0;v<p;v++)g+=m[v]*x[v];e.update(g,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function b0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function E0(i,t,e){const n=new WeakMap,r=new De;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==d){let G=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",G)};var m=G;h!==void 0&&h.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),f===!0&&(_=3);let E=a.attributes.position.count*_,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*w*4*d),S=new ju(C,E,w,d);S.type=1015,S.needsUpdate=!0;const b=_*4;for(let P=0;P<d;P++){const H=g[P],D=v[P],N=M[P],I=E*w*4*P;for(let F=0;F<H.count;F++){const L=F*b;p===!0&&(r.fromBufferAttribute(H,F),C[I+L+0]=r.x,C[I+L+1]=r.y,C[I+L+2]=r.z,C[I+L+3]=0),x===!0&&(r.fromBufferAttribute(D,F),C[I+L+4]=r.x,C[I+L+5]=r.y,C[I+L+6]=r.z,C[I+L+7]=0),f===!0&&(r.fromBufferAttribute(N,F),C[I+L+8]=r.x,C[I+L+9]=r.y,C[I+L+10]=r.z,C[I+L+11]=N.itemSize===4?r.w:1)}}h={count:d,texture:S,size:new yt(E,w)},n.set(a,h),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let f=0;f<l.length;f++)p+=l[f];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function w0(i,t,e,n,r){let s=new WeakMap;function o(l){const u=r.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return h}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const T0={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function A0(i,t,e,n,r){const s=new In(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),o=new In(t,e,{type:1016,depthBuffer:!1,stencilBuffer:!1}),a=new oe;a.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const c=new xd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new Qt(a,c),u=new Aa(-1,1,1,-1,0,1);let d=null,h=null,m=!1,p,x=null,f=[],g=!1;this.setSize=function(v,M){s.setSize(v,M),o.setSize(v,M);for(let _=0;_<f.length;_++){const E=f[_];E.setSize&&E.setSize(v,M)}},this.setEffects=function(v){f=v,g=f.length>0&&f[0].isRenderPass===!0;const M=s.width,_=s.height;for(let E=0;E<f.length;E++){const w=f[E];w.setSize&&w.setSize(M,_)}},this.begin=function(v,M){if(m||v.toneMapping===0&&f.length===0)return!1;if(x=M,M!==null){const _=M.width,E=M.height;(s.width!==_||s.height!==E)&&this.setSize(_,E)}return g===!1&&v.setRenderTarget(s),p=v.toneMapping,v.toneMapping=0,!0},this.hasRenderPass=function(){return g},this.end=function(v,M){v.toneMapping=p,m=!0;let _=s,E=o;for(let w=0;w<f.length;w++){const C=f[w];if(C.enabled!==!1&&(C.render(v,E,_,M),C.needsSwap!==!1)){const S=_;_=E,E=S}}if(d!==v.outputColorSpace||h!==v.toneMapping){d=v.outputColorSpace,h=v.toneMapping,c.defines={},ae.getTransfer(d)===fe&&(c.defines.SRGB_TRANSFER="");const w=T0[h];w&&(c.defines[w]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(x),v.render(l,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}const yh=new tn,Rl=new ds(1,1),Sh=new ju,bh=new pf,Eh=new ih,cu=[],uu=[],hu=new Float32Array(16),fu=new Float32Array(9),du=new Float32Array(4);function ys(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=cu[r];if(s===void 0&&(s=new Float32Array(r),cu[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ra(i,t){let e=uu[t];e===void 0&&(e=new Int32Array(t),uu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function C0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function P0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function D0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function L0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;du.set(n),i.uniformMatrix2fv(this.addr,!1,du),We(e,n)}}function I0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;fu.set(n),i.uniformMatrix3fv(this.addr,!1,fu),We(e,n)}}function F0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),We(e,n)}}function U0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function O0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function B0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function z0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function H0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Rl.compareFunction=e.isReversedDepthBuffer()?518:515,s=Rl):s=yh,e.setTexture2D(t||s,r)}function W0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||bh,r)}function X0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Eh,r)}function q0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Sh,r)}function Y0(i){switch(i){case 5126:return C0;case 35664:return R0;case 35665:return P0;case 35666:return D0;case 35674:return L0;case 35675:return I0;case 35676:return F0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return z0;case 36294:return G0;case 36295:return k0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}function Z0(i,t){i.uniform1fv(this.addr,t)}function $0(i,t){const e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function j0(i,t){const e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function J0(i,t){const e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function K0(i,t){const e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q0(i,t){const e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tg(i,t){const e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eg(i,t){i.uniform1iv(this.addr,t)}function ng(i,t){i.uniform2iv(this.addr,t)}function ig(i,t){i.uniform3iv(this.addr,t)}function rg(i,t){i.uniform4iv(this.addr,t)}function sg(i,t){i.uniform1uiv(this.addr,t)}function og(i,t){i.uniform2uiv(this.addr,t)}function ag(i,t){i.uniform3uiv(this.addr,t)}function lg(i,t){i.uniform4uiv(this.addr,t)}function cg(i,t,e){const n=this.cache,r=t.length,s=Ra(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rl:o=yh;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function ug(i,t,e){const n=this.cache,r=t.length,s=Ra(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||bh,s[o])}function hg(i,t,e){const n=this.cache,r=t.length,s=Ra(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Eh,s[o])}function fg(i,t,e){const n=this.cache,r=t.length,s=Ra(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Sh,s[o])}function dg(i){switch(i){case 5126:return Z0;case 35664:return $0;case 35665:return j0;case 35666:return J0;case 35674:return K0;case 35675:return Q0;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return rg;case 5125:return sg;case 36294:return og;case 36295:return ag;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return fg}}class pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y0(e.type)}}class mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}}class gg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const fl=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function xg(i,t,e){const n=i.name,r=n.length;for(fl.lastIndex=0;;){const s=fl.exec(n),o=fl.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){pu(e,l===void 0?new pg(a,i,t):new mg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new gg(a),pu(e,d)),e=d}}}class Zo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);xg(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function mu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const _g=37297;let vg=0;function Mg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const gu=new Jt;function yg(i){ae._getMatrix(gu,ae.workingColorSpace,i);const t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Mg(i.getShaderSource(t),a)}else return s}function Sg(i,t){const e=yg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const bg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Eg(i,t){const e=bg[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bo=new W;function wg(){ae.getLuminanceCoefficients(Bo);const i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Ag(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Gs(i){return i!==""}function _u(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(Rg,Dg)}const Pg=new Map;function Dg(i,t){let e=te[t];if(e===void 0){const n=Pg.get(t);if(n!==void 0)e=te[n],Yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pl(e)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(i){return i.replace(Lg,Ig)}function Ig(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Fg={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Ug(i){return Fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ng={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function Og(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Ng[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Bg={302:"ENVMAP_MODE_REFRACTION"};function zg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Gg={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gg[i.combine]||"ENVMAP_BLENDING_NONE"}function Vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hg(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Ug(e),l=Og(e),u=zg(e),d=kg(e),h=Vg(e),m=Tg(e),p=Ag(s),x=r.createProgram();let f,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Gs).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Gs).join(`
`),g.length>0&&(g+=`
`)):(f=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),g=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?te.tonemapping_pars_fragment:"",e.toneMapping!==0?Eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Sg("linearToOutputTexel",e.outputColorSpace),wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),o=Pl(o),o=_u(o,e),o=vu(o,e),a=Pl(a),a=_u(a,e),a=vu(a,e),o=Mu(o),a=Mu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=v+f+o,_=v+g+a,E=mu(r,r.VERTEX_SHADER,M),w=mu(r,r.FRAGMENT_SHADER,_);r.attachShader(x,E),r.attachShader(x,w),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){const H=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(E)||"",N=r.getShaderInfoLog(w)||"",I=H.trim(),F=D.trim(),L=N.trim();let X=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,w);else{const q=xu(r,E,"vertex"),Q=xu(r,w,"fragment");re("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+q+`
`+Q)}else I!==""?Yt("WebGLProgram: Program Info Log:",I):(F===""||L==="")&&(z=!1);z&&(P.diagnostics={runnable:X,programLog:I,vertexShader:{log:F,prefix:f},fragmentShader:{log:L,prefix:g}})}r.deleteShader(E),r.deleteShader(w),S=new Zo(r,x),b=Cg(r,x)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(x,_g)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}let Wg=0;class Xg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new qg(t),e.set(t,n)),n}}class qg{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}}function Yg(i,t,e,n,r,s){const o=new Gl,a=new Xg,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,b,G,P,H){const D=P.fog,N=H.geometry,I=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,F=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,L=t.get(S.envMap||I,F),X=L&&L.mapping===306?L.image.height:null,z=m[S.type];S.precision!==null&&(h=n.getMaxPrecision(S.precision),h!==S.precision&&Yt("WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=q!==void 0?q.length:0;let O=0;N.morphAttributes.position!==void 0&&(O=1),N.morphAttributes.normal!==void 0&&(O=2),N.morphAttributes.color!==void 0&&(O=3);let $,Z,nt,T;if(z){const he=ii[z];$=he.vertexShader,Z=he.fragmentShader}else $=S.vertexShader,Z=S.fragmentShader,a.update(S),nt=a.getVertexShaderID(S),T=a.getFragmentShaderID(S);const V=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ut=H.isInstancedMesh===!0,mt=H.isBatchedMesh===!0,_t=!!S.map,ht=!!S.matcap,dt=!!L,tt=!!S.aoMap,ot=!!S.lightMap,at=!!S.bumpMap,pt=!!S.normalMap,U=!!S.displacementMap,wt=!!S.emissiveMap,Mt=!!S.metalnessMap,Y=!!S.roughnessMap,B=S.anisotropy>0,A=S.clearcoat>0,y=S.dispersion>0,k=S.iridescence>0,et=S.sheen>0,ct=S.transmission>0,it=B&&!!S.anisotropyMap,Et=A&&!!S.clearcoatMap,gt=A&&!!S.clearcoatNormalMap,Pt=A&&!!S.clearcoatRoughnessMap,qt=k&&!!S.iridescenceMap,xt=k&&!!S.iridescenceThicknessMap,St=et&&!!S.sheenColorMap,Ot=et&&!!S.sheenRoughnessMap,zt=!!S.specularMap,Dt=!!S.specularColorMap,ee=!!S.specularIntensityMap,j=ct&&!!S.transmissionMap,Tt=ct&&!!S.thicknessMap,bt=!!S.gradientMap,Ft=!!S.alphaMap,vt=S.alphaTest>0,ft=!!S.alphaHash,Bt=!!S.extensions;let $t=0;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&($t=i.toneMapping);const ve={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:$,fragmentShader:Z,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:T,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:mt,batchingColor:mt&&H._colorsTexture!==null,instancing:ut,instancingColor:ut&&H.instanceColor!==null,instancingMorph:ut&&H.morphTexture!==null,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:hs,alphaToCoverage:!!S.alphaToCoverage,map:_t,matcap:ht,envMap:dt,envMapMode:dt&&L.mapping,envMapCubeUVHeight:X,aoMap:tt,lightMap:ot,bumpMap:at,normalMap:pt,displacementMap:U,emissiveMap:wt,normalMapObjectSpace:pt&&S.normalMapType===1,normalMapTangentSpace:pt&&S.normalMapType===0,metalnessMap:Mt,roughnessMap:Y,anisotropy:B,anisotropyMap:it,clearcoat:A,clearcoatMap:Et,clearcoatNormalMap:gt,clearcoatRoughnessMap:Pt,dispersion:y,iridescence:k,iridescenceMap:qt,iridescenceThicknessMap:xt,sheen:et,sheenColorMap:St,sheenRoughnessMap:Ot,specularMap:zt,specularColorMap:Dt,specularIntensityMap:ee,transmission:ct,transmissionMap:j,thicknessMap:Tt,gradientMap:bt,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:Ft,alphaTest:vt,alphaHash:ft,combine:S.combine,mapUv:_t&&p(S.map.channel),aoMapUv:tt&&p(S.aoMap.channel),lightMapUv:ot&&p(S.lightMap.channel),bumpMapUv:at&&p(S.bumpMap.channel),normalMapUv:pt&&p(S.normalMap.channel),displacementMapUv:U&&p(S.displacementMap.channel),emissiveMapUv:wt&&p(S.emissiveMap.channel),metalnessMapUv:Mt&&p(S.metalnessMap.channel),roughnessMapUv:Y&&p(S.roughnessMap.channel),anisotropyMapUv:it&&p(S.anisotropyMap.channel),clearcoatMapUv:Et&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:gt&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&p(S.sheenRoughnessMap.channel),specularMapUv:zt&&p(S.specularMap.channel),specularColorMapUv:Dt&&p(S.specularColorMap.channel),specularIntensityMapUv:ee&&p(S.specularIntensityMap.channel),transmissionMapUv:j&&p(S.transmissionMap.channel),thicknessMapUv:Tt&&p(S.thicknessMap.channel),alphaMapUv:Ft&&p(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pt||B),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!N.attributes.uv&&(_t||Ft),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||N.attributes.normal===void 0&&pt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:H.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:O,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:_t&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:wt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function f(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const G in S.defines)b.push(G),b.push(S.defines[G]);return S.isRawShaderMaterial===!1&&(g(b,S),v(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function g(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const b=m[S.type];let G;if(b){const P=ii[b];G=pd.clone(P.uniforms)}else G=S.uniforms;return G}function _(S,b){let G=u.get(b);return G!==void 0?++G.usedTimes:(G=new Hg(i,b,S,r),l.push(G),u.set(b,G)),G}function E(S){if(--S.usedTimes===0){const b=l.indexOf(S);l[b]=l[l.length-1],l.pop(),u.delete(S.cacheKey),S.destroy()}}function w(S){a.remove(S)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:M,acquireProgram:_,releaseProgram:E,releaseShaderCache:w,programs:l,dispose:C}}function Zg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function $g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Su(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bu(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function a(h,m,p,x,f,g){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:m,material:p,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:g},i[t]=v):(v.id=h.id,v.object=h,v.geometry=m,v.material=p,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=f,v.group=g),t++,v}function c(h,m,p,x,f,g){const v=a(h,m,p,x,f,g);p.transmission>0?n.push(v):p.transparent===!0?r.push(v):e.push(v)}function l(h,m,p,x,f,g){const v=a(h,m,p,x,f,g);p.transmission>0?n.unshift(v):p.transparent===!0?r.unshift(v):e.unshift(v)}function u(h,m){e.length>1&&e.sort(h||$g),n.length>1&&n.sort(m||Su),r.length>1&&r.sort(m||Su)}function d(){for(let h=t,m=i.length;h<m;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function jg(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new bu,i.set(n,[o])):r>=s.length?(o=new bu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Lt};break;case"SpotLight":e={position:new W,direction:new W,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Kg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Qg=0;function tx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ex(i){const t=new Jg,e=Kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const r=new W,s=new se,o=new se;function a(l){let u=0,d=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,p=0,x=0,f=0,g=0,v=0,M=0,_=0,E=0,w=0,C=0;l.sort(tx);for(let b=0,G=l.length;b<G;b++){const P=l[b],H=P.color,D=P.intensity,N=P.distance;let I=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===1030?I=P.shadow.map.texture:I=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=H.r*D,d+=H.g*D,h+=H.b*D;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],D);C++}else if(P.isDirectionalLight){const F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const L=P.shadow,X=e.get(P);X.shadowIntensity=L.intensity,X.shadowBias=L.bias,X.shadowNormalBias=L.normalBias,X.shadowRadius=L.radius,X.shadowMapSize=L.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=I,n.directionalShadowMatrix[m]=P.shadow.matrix,v++}n.directional[m]=F,m++}else if(P.isSpotLight){const F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(H).multiplyScalar(D),F.distance=N,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[x]=F;const L=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,L.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[x]=L.matrix,P.castShadow){const X=e.get(P);X.shadowIntensity=L.intensity,X.shadowBias=L.bias,X.shadowNormalBias=L.normalBias,X.shadowRadius=L.radius,X.shadowMapSize=L.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=I,_++}x++}else if(P.isRectAreaLight){const F=t.get(P);F.color.copy(H).multiplyScalar(D),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=F,f++}else if(P.isPointLight){const F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const L=P.shadow,X=e.get(P);X.shadowIntensity=L.intensity,X.shadowBias=L.bias,X.shadowNormalBias=L.normalBias,X.shadowRadius=L.radius,X.shadowMapSize=L.mapSize,X.shadowCameraNear=L.camera.near,X.shadowCameraFar=L.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=I,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=F,p++}else if(P.isHemisphereLight){const F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(D),F.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[g]=F,g++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const S=n.hash;(S.directionalLength!==m||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==f||S.hemiLength!==g||S.numDirectionalShadows!==v||S.numPointShadows!==M||S.numSpotShadows!==_||S.numSpotMaps!==E||S.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=f,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,S.directionalLength=m,S.pointLength=p,S.spotLength=x,S.rectAreaLength=f,S.hemiLength=g,S.numDirectionalShadows=v,S.numPointShadows=M,S.numSpotShadows=_,S.numSpotMaps=E,S.numLightProbes=C,n.version=Qg++)}function c(l,u){let d=0,h=0,m=0,p=0,x=0;const f=u.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){const M=l[g];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),d++}else if(M.isSpotLight){const _=n.spot[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(f),m++}else if(M.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(f),h++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function Eu(i){const t=new ex(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function nx(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Eu(i),t.set(r,[a])):s>=o.length?(a=new Eu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],ox=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],wu=new se,Is=new W,dl=new W;function ax(i,t,e){let n=new ba;const r=new yt,s=new yt,o=new De,a=new vd,c=new Md,l={},u=e.maxTextureSize,d={0:1,1:0,2:2},h=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ix,fragmentShader:rx}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const p=new oe;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Qt(p,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;this.render=function(w,C,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===2&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const b=i.getRenderTarget(),G=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),H=i.state;H.setBlending(0),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const D=g!==this.type;D&&C.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(I=>I.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,I=w.length;N<I;N++){const F=w[N],L=F.shadow;if(L===void 0){Yt("WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const X=L.getFrameExtents();r.multiply(X),s.copy(L.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,L.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,L.mapSize.y=s.y));const z=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=z,L.map===null||D===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===3){if(F.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new In(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),L.map.texture.name=F.name+".shadowMap",L.map.depthTexture=new ds(r.x,r.y,1015),L.map.depthTexture.name=F.name+".shadowMapDepth",L.map.depthTexture.format=1026,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=1003,L.map.depthTexture.magFilter=1003}else F.isPointLight?(L.map=new Mh(r.x),L.map.depthTexture=new Uf(r.x,1014)):(L.map=new In(r.x,r.y),L.map.depthTexture=new ds(r.x,r.y,1014)),L.map.depthTexture.name=F.name+".shadowMap",L.map.depthTexture.format=1026,this.type===1?(L.map.depthTexture.compareFunction=z?518:515,L.map.depthTexture.minFilter=1006,L.map.depthTexture.magFilter=1006):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=1003,L.map.depthTexture.magFilter=1003);L.camera.updateProjectionMatrix()}const q=L.map.isWebGLCubeRenderTarget?6:1;for(let Q=0;Q<q;Q++){if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(L.map),i.clear());const O=L.getViewport(Q);o.set(s.x*O.x,s.y*O.y,s.x*O.z,s.y*O.w),H.viewport(o)}if(F.isPointLight){const O=L.camera,$=L.matrix,Z=F.distance||O.far;Z!==O.far&&(O.far=Z,O.updateProjectionMatrix()),Is.setFromMatrixPosition(F.matrixWorld),O.position.copy(Is),dl.copy(O.position),dl.add(sx[Q]),O.up.copy(ox[Q]),O.lookAt(dl),O.updateMatrixWorld(),$.makeTranslation(-Is.x,-Is.y,-Is.z),wu.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),L._frustum.setFromProjectionMatrix(wu,O.coordinateSystem,O.reversedDepth)}else L.updateMatrices(F);n=L.getFrustum(),_(C,S,L.camera,F,this.type)}L.isPointLightShadow!==!0&&this.type===3&&v(L,S),L.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(b,G,P)};function v(w,C){const S=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new In(r.x,r.y,{format:1030,type:1016})),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,S,h,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,S,m,x,null)}function M(w,C,S,b){let G=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)G=P;else if(G=S.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const H=G.uuid,D=C.uuid;let N=l[H];N===void 0&&(N={},l[H]=N);let I=N[D];I===void 0&&(I=G.clone(),N[D]=I,C.addEventListener("dispose",E)),G=I}if(G.visible=C.visible,G.wireframe=C.wireframe,b===3?G.side=C.shadowSide!==null?C.shadowSide:C.side:G.side=C.shadowSide!==null?C.shadowSide:d[C.side],G.alphaMap=C.alphaMap,G.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,G.map=C.map,G.clipShadows=C.clipShadows,G.clippingPlanes=C.clippingPlanes,G.clipIntersection=C.clipIntersection,G.displacementMap=C.displacementMap,G.displacementScale=C.displacementScale,G.displacementBias=C.displacementBias,G.wireframeLinewidth=C.wireframeLinewidth,G.linewidth=C.linewidth,S.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const H=i.properties.get(G);H.light=S}return G}function _(w,C,S,b,G){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&G===3)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const D=t.update(w),N=w.material;if(Array.isArray(N)){const I=D.groups;for(let F=0,L=I.length;F<L;F++){const X=I[F],z=N[X.materialIndex];if(z&&z.visible){const q=M(w,z,b,G);w.onBeforeShadow(i,w,C,S,D,q,X),i.renderBufferDirect(S,null,D,q,w,X),w.onAfterShadow(i,w,C,S,D,q,X)}}}else if(N.visible){const I=M(w,N,b,G);w.onBeforeShadow(i,w,C,S,D,I,null),i.renderBufferDirect(S,null,D,I,w,null),w.onAfterShadow(i,w,C,S,D,I,null)}}const H=w.children;for(let D=0,N=H.length;D<N;D++)_(H[D],C,S,b,G)}function E(w){w.target.removeEventListener("dispose",E);for(const S in l){const b=l[S],G=w.target.uuid;G in b&&(b[G].dispose(),delete b[G])}}}function lx(i,t){function e(){let j=!1;const Tt=new De;let bt=null;const Ft=new De(0,0,0,0);return{setMask:function(vt){bt!==vt&&!j&&(i.colorMask(vt,vt,vt,vt),bt=vt)},setLocked:function(vt){j=vt},setClear:function(vt,ft,Bt,$t,ve){ve===!0&&(vt*=$t,ft*=$t,Bt*=$t),Tt.set(vt,ft,Bt,$t),Ft.equals(Tt)===!1&&(i.clearColor(vt,ft,Bt,$t),Ft.copy(Tt))},reset:function(){j=!1,bt=null,Ft.set(-1,0,0,0)}}}function n(){let j=!1,Tt=!1,bt=null,Ft=null,vt=null;return{setReversed:function(ft){if(Tt!==ft){const Bt=t.get("EXT_clip_control");ft?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Tt=ft;const $t=vt;vt=null,this.setClear($t)}},getReversed:function(){return Tt},setTest:function(ft){ft?V(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(ft){bt!==ft&&!j&&(i.depthMask(ft),bt=ft)},setFunc:function(ft){if(Tt&&(ft=Xh[ft]),Ft!==ft){switch(ft){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=ft}},setLocked:function(ft){j=ft},setClear:function(ft){vt!==ft&&(vt=ft,Tt&&(ft=1-ft),i.clearDepth(ft))},reset:function(){j=!1,bt=null,Ft=null,vt=null,Tt=!1}}}function r(){let j=!1,Tt=null,bt=null,Ft=null,vt=null,ft=null,Bt=null,$t=null,ve=null;return{setTest:function(he){j||(he?V(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(he){Tt!==he&&!j&&(i.stencilMask(he),Tt=he)},setFunc:function(he,di,pi){(bt!==he||Ft!==di||vt!==pi)&&(i.stencilFunc(he,di,pi),bt=he,Ft=di,vt=pi)},setOp:function(he,di,pi){(ft!==he||Bt!==di||$t!==pi)&&(i.stencilOp(he,di,pi),ft=he,Bt=di,$t=pi)},setLocked:function(he){j=he},setClear:function(he){ve!==he&&(i.clearStencil(he),ve=he)},reset:function(){j=!1,Tt=null,bt=null,Ft=null,vt=null,ft=null,Bt=null,$t=null,ve=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},d={},h=new WeakMap,m=[],p=null,x=!1,f=null,g=null,v=null,M=null,_=null,E=null,w=null,C=new Lt(0,0,0),S=0,b=!1,G=null,P=null,H=null,D=null,N=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,L=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=L>=1):X.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=L>=2);let z=null,q={};const Q=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),$=new De().fromArray(Q),Z=new De().fromArray(O);function nt(j,Tt,bt,Ft){const vt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(j,ft),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<bt;Bt++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(Tt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return ft}const T={};T[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),T[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),T[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(3),at(!1),pt(1),V(i.CULL_FACE),tt(0);function V(j){u[j]!==!0&&(i.enable(j),u[j]=!0)}function J(j){u[j]!==!1&&(i.disable(j),u[j]=!1)}function ut(j,Tt){return d[j]!==Tt?(i.bindFramebuffer(j,Tt),d[j]=Tt,j===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Tt),j===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function mt(j,Tt){let bt=m,Ft=!1;if(j){bt=h.get(Tt),bt===void 0&&(bt=[],h.set(Tt,bt));const vt=j.textures;if(bt.length!==vt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Bt=vt.length;ft<Bt;ft++)bt[ft]=i.COLOR_ATTACHMENT0+ft;bt.length=vt.length,Ft=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(bt)}function _t(j){return p!==j?(i.useProgram(j),p=j,!0):!1}const ht={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};ht[103]=i.MIN,ht[104]=i.MAX;const dt={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function tt(j,Tt,bt,Ft,vt,ft,Bt,$t,ve,he){if(j===0){x===!0&&(J(i.BLEND),x=!1);return}if(x===!1&&(V(i.BLEND),x=!0),j!==5){if(j!==f||he!==b){if((g!==100||_!==100)&&(i.blendEquation(i.FUNC_ADD),g=100,_=100),he)switch(j){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",j);break}else switch(j){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",j);break}v=null,M=null,E=null,w=null,C.set(0,0,0),S=0,f=j,b=he}return}vt=vt||Tt,ft=ft||bt,Bt=Bt||Ft,(Tt!==g||vt!==_)&&(i.blendEquationSeparate(ht[Tt],ht[vt]),g=Tt,_=vt),(bt!==v||Ft!==M||ft!==E||Bt!==w)&&(i.blendFuncSeparate(dt[bt],dt[Ft],dt[ft],dt[Bt]),v=bt,M=Ft,E=ft,w=Bt),($t.equals(C)===!1||ve!==S)&&(i.blendColor($t.r,$t.g,$t.b,ve),C.copy($t),S=ve),f=j,b=!1}function ot(j,Tt){j.side===2?J(i.CULL_FACE):V(i.CULL_FACE);let bt=j.side===1;Tt&&(bt=!bt),at(bt),j.blending===1&&j.transparent===!1?tt(0):tt(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);const Ft=j.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),wt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(j){G!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),G=j)}function pt(j){j!==0?(V(i.CULL_FACE),j!==P&&(j===1?i.cullFace(i.BACK):j===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),P=j}function U(j){j!==H&&(F&&i.lineWidth(j),H=j)}function wt(j,Tt,bt){j?(V(i.POLYGON_OFFSET_FILL),(D!==Tt||N!==bt)&&(D=Tt,N=bt,o.getReversed()&&(Tt=-Tt),i.polygonOffset(Tt,bt))):J(i.POLYGON_OFFSET_FILL)}function Mt(j){j?V(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Y(j){j===void 0&&(j=i.TEXTURE0+I-1),z!==j&&(i.activeTexture(j),z=j)}function B(j,Tt,bt){bt===void 0&&(z===null?bt=i.TEXTURE0+I-1:bt=z);let Ft=q[bt];Ft===void 0&&(Ft={type:void 0,texture:void 0},q[bt]=Ft),(Ft.type!==j||Ft.texture!==Tt)&&(z!==bt&&(i.activeTexture(bt),z=bt),i.bindTexture(j,Tt||T[j]),Ft.type=j,Ft.texture=Tt)}function A(){const j=q[z];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(j){re("WebGLState:",j)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(j){re("WebGLState:",j)}}function et(){try{i.texSubImage2D(...arguments)}catch(j){re("WebGLState:",j)}}function ct(){try{i.texSubImage3D(...arguments)}catch(j){re("WebGLState:",j)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(j){re("WebGLState:",j)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(j){re("WebGLState:",j)}}function gt(){try{i.texStorage2D(...arguments)}catch(j){re("WebGLState:",j)}}function Pt(){try{i.texStorage3D(...arguments)}catch(j){re("WebGLState:",j)}}function qt(){try{i.texImage2D(...arguments)}catch(j){re("WebGLState:",j)}}function xt(){try{i.texImage3D(...arguments)}catch(j){re("WebGLState:",j)}}function St(j){$.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),$.copy(j))}function Ot(j){Z.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),Z.copy(j))}function zt(j,Tt){let bt=l.get(Tt);bt===void 0&&(bt=new WeakMap,l.set(Tt,bt));let Ft=bt.get(j);Ft===void 0&&(Ft=i.getUniformBlockIndex(Tt,j.name),bt.set(j,Ft))}function Dt(j,Tt){const Ft=l.get(Tt).get(j);c.get(Tt)!==Ft&&(i.uniformBlockBinding(Tt,Ft,j.__bindingPointIndex),c.set(Tt,Ft))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},z=null,q={},d={},h=new WeakMap,m=[],p=null,x=!1,f=null,g=null,v=null,M=null,_=null,E=null,w=null,C=new Lt(0,0,0),S=0,b=!1,G=null,P=null,H=null,D=null,N=null,$.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:V,disable:J,bindFramebuffer:ut,drawBuffers:mt,useProgram:_t,setBlending:tt,setMaterial:ot,setFlipSided:at,setCullFace:pt,setLineWidth:U,setPolygonOffset:wt,setScissorTest:Mt,activeTexture:Y,bindTexture:B,unbindTexture:A,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:qt,texImage3D:xt,updateUBOMapping:zt,uniformBlockBinding:Dt,texStorage2D:gt,texStorage3D:Pt,texSubImage2D:et,texSubImage3D:ct,compressedTexSubImage2D:it,compressedTexSubImage3D:Et,scissor:St,viewport:Ot,reset:ee}}function cx(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,u=new WeakMap;let d;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,y){return m?new OffscreenCanvas(A,y):na("canvas")}function x(A,y,k){let et=1;const ct=B(A);if((ct.width>k||ct.height>k)&&(et=k/Math.max(ct.width,ct.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const it=Math.floor(et*ct.width),Et=Math.floor(et*ct.height);d===void 0&&(d=p(it,Et));const gt=y?p(it,Et):d;return gt.width=it,gt.height=Et,gt.getContext("2d").drawImage(A,0,0,it,Et),Yt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+it+"x"+Et+")."),gt}else return"data"in A&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),A;return A}function f(A){return A.generateMipmaps}function g(A){i.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,y,k,et,ct=!1){if(A!==null){if(i[A]!==void 0)return i[A];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let it=y;if(y===i.RED&&(k===i.FLOAT&&(it=i.R32F),k===i.HALF_FLOAT&&(it=i.R16F),k===i.UNSIGNED_BYTE&&(it=i.R8)),y===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(it=i.R8UI),k===i.UNSIGNED_SHORT&&(it=i.R16UI),k===i.UNSIGNED_INT&&(it=i.R32UI),k===i.BYTE&&(it=i.R8I),k===i.SHORT&&(it=i.R16I),k===i.INT&&(it=i.R32I)),y===i.RG&&(k===i.FLOAT&&(it=i.RG32F),k===i.HALF_FLOAT&&(it=i.RG16F),k===i.UNSIGNED_BYTE&&(it=i.RG8)),y===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(it=i.RG8UI),k===i.UNSIGNED_SHORT&&(it=i.RG16UI),k===i.UNSIGNED_INT&&(it=i.RG32UI),k===i.BYTE&&(it=i.RG8I),k===i.SHORT&&(it=i.RG16I),k===i.INT&&(it=i.RG32I)),y===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(it=i.RGB8UI),k===i.UNSIGNED_SHORT&&(it=i.RGB16UI),k===i.UNSIGNED_INT&&(it=i.RGB32UI),k===i.BYTE&&(it=i.RGB8I),k===i.SHORT&&(it=i.RGB16I),k===i.INT&&(it=i.RGB32I)),y===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),k===i.UNSIGNED_INT&&(it=i.RGBA32UI),k===i.BYTE&&(it=i.RGBA8I),k===i.SHORT&&(it=i.RGBA16I),k===i.INT&&(it=i.RGBA32I)),y===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),y===i.RGBA){const Et=ct?ea:ae.getTransfer(et);k===i.FLOAT&&(it=i.RGBA32F),k===i.HALF_FLOAT&&(it=i.RGBA16F),k===i.UNSIGNED_BYTE&&(it=Et===fe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(A,y){let k;return A?y===null||y===1014||y===1020?k=i.DEPTH24_STENCIL8:y===1015?k=i.DEPTH32F_STENCIL8:y===1012&&(k=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===1014||y===1020?k=i.DEPTH_COMPONENT24:y===1015?k=i.DEPTH_COMPONENT32F:y===1012&&(k=i.DEPTH_COMPONENT16),k}function E(A,y){return f(A)===!0||A.isFramebufferTexture&&A.minFilter!==1003&&A.minFilter!==1006?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function w(A){const y=A.target;y.removeEventListener("dispose",w),S(y),y.isVideoTexture&&u.delete(y)}function C(A){const y=A.target;y.removeEventListener("dispose",C),G(y)}function S(A){const y=n.get(A);if(y.__webglInit===void 0)return;const k=A.source,et=h.get(k);if(et){const ct=et[y.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(A),Object.keys(et).length===0&&h.delete(k)}n.remove(A)}function b(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const k=A.source,et=h.get(k);delete et[y.__cacheKey],o.memory.textures--}function G(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(y.__webglFramebuffer[et]))for(let ct=0;ct<y.__webglFramebuffer[et].length;ct++)i.deleteFramebuffer(y.__webglFramebuffer[et][ct]);else i.deleteFramebuffer(y.__webglFramebuffer[et]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[et])}else{if(Array.isArray(y.__webglFramebuffer))for(let et=0;et<y.__webglFramebuffer.length;et++)i.deleteFramebuffer(y.__webglFramebuffer[et]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let et=0;et<y.__webglColorRenderbuffer.length;et++)y.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[et]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const k=A.textures;for(let et=0,ct=k.length;et<ct;et++){const it=n.get(k[et]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(k[et])}n.remove(A)}let P=0;function H(){P=0}function D(){const A=P;return A>=r.maxTextures&&Yt("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),P+=1,A}function N(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function I(A,y){const k=n.get(A);if(A.isVideoTexture&&Mt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const et=A.image;if(et===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{T(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+y)}function F(A,y){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){T(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+y)}function L(A,y){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){T(k,A,y);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+y)}function X(A,y){const k=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&k.__version!==A.version){V(k,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+y)}const z={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},q={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},Q={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function O(A,y){if(y.type===1015&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===1006||y.magFilter===1007||y.magFilter===1005||y.magFilter===1008||y.minFilter===1006||y.minFilter===1007||y.minFilter===1005||y.minFilter===1008)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,z[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,z[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,z[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,q[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,q[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Q[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===1003||y.minFilter!==1005&&y.minFilter!==1008||y.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function $(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",w));const et=y.source;let ct=h.get(et);ct===void 0&&(ct={},h.set(et,ct));const it=N(y);if(it!==A.__cacheKey){ct[it]===void 0&&(ct[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ct[it].usedTimes++;const Et=ct[A.__cacheKey];Et!==void 0&&(ct[A.__cacheKey].usedTimes--,Et.usedTimes===0&&b(y)),A.__cacheKey=it,A.__webglTexture=ct[it].texture}return k}function Z(A,y,k){return Math.floor(Math.floor(A/k)/y)}function nt(A,y,k,et){const it=A.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,k,et,y.data);else{it.sort((xt,St)=>xt.start-St.start);let Et=0;for(let xt=1;xt<it.length;xt++){const St=it[Et],Ot=it[xt],zt=St.start+St.count,Dt=Z(Ot.start,y.width,4),ee=Z(St.start,y.width,4);Ot.start<=zt+1&&Dt===ee&&Z(Ot.start+Ot.count-1,y.width,4)===Dt?St.count=Math.max(St.count,Ot.start+Ot.count-St.start):(++Et,it[Et]=Ot)}it.length=Et+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let xt=0,St=it.length;xt<St;xt++){const Ot=it[xt],zt=Math.floor(Ot.start/4),Dt=Math.ceil(Ot.count/4),ee=zt%y.width,j=Math.floor(zt/y.width),Tt=Dt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,j),e.texSubImage2D(i.TEXTURE_2D,0,ee,j,Tt,bt,k,et,y.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function T(A,y,k){let et=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=i.TEXTURE_3D);const ct=$(A,y),it=y.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+k);const Et=n.get(it);if(it.version!==Et.__version||ct===!0){e.activeTexture(i.TEXTURE0+k);const gt=ae.getPrimaries(ae.workingColorSpace),Pt=y.colorSpace===""?null:ae.getPrimaries(y.colorSpace),qt=y.colorSpace===""||gt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let xt=x(y.image,!1,r.maxTextureSize);xt=Y(y,xt);const St=s.convert(y.format,y.colorSpace),Ot=s.convert(y.type);let zt=M(y.internalFormat,St,Ot,y.colorSpace,y.isVideoTexture);O(et,y);let Dt;const ee=y.mipmaps,j=y.isVideoTexture!==!0,Tt=Et.__version===void 0||ct===!0,bt=it.dataReady,Ft=E(y,xt);if(y.isDepthTexture)zt=_(y.format===1027,y.type),Tt&&(j?e.texStorage2D(i.TEXTURE_2D,1,zt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,zt,xt.width,xt.height,0,St,Ot,null));else if(y.isDataTexture)if(ee.length>0){j&&Tt&&e.texStorage2D(i.TEXTURE_2D,Ft,zt,ee[0].width,ee[0].height);for(let vt=0,ft=ee.length;vt<ft;vt++)Dt=ee[vt],j?bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Dt.width,Dt.height,St,Ot,Dt.data):e.texImage2D(i.TEXTURE_2D,vt,zt,Dt.width,Dt.height,0,St,Ot,Dt.data);y.generateMipmaps=!1}else j?(Tt&&e.texStorage2D(i.TEXTURE_2D,Ft,zt,xt.width,xt.height),bt&&nt(y,xt,St,Ot)):e.texImage2D(i.TEXTURE_2D,0,zt,xt.width,xt.height,0,St,Ot,xt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){j&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,zt,ee[0].width,ee[0].height,xt.depth);for(let vt=0,ft=ee.length;vt<ft;vt++)if(Dt=ee[vt],y.format!==1023)if(St!==null)if(j){if(bt)if(y.layerUpdates.size>0){const Bt=nu(Dt.width,Dt.height,y.format,y.type);for(const $t of y.layerUpdates){const ve=Dt.data.subarray($t*Bt/Dt.data.BYTES_PER_ELEMENT,($t+1)*Bt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,$t,Dt.width,Dt.height,1,St,ve)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Dt.width,Dt.height,xt.depth,St,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,zt,Dt.width,Dt.height,xt.depth,0,Dt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,Dt.width,Dt.height,xt.depth,St,Ot,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,zt,Dt.width,Dt.height,xt.depth,0,St,Ot,Dt.data)}else{j&&Tt&&e.texStorage2D(i.TEXTURE_2D,Ft,zt,ee[0].width,ee[0].height);for(let vt=0,ft=ee.length;vt<ft;vt++)Dt=ee[vt],y.format!==1023?St!==null?j?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,Dt.width,Dt.height,St,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,zt,Dt.width,Dt.height,0,Dt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Dt.width,Dt.height,St,Ot,Dt.data):e.texImage2D(i.TEXTURE_2D,vt,zt,Dt.width,Dt.height,0,St,Ot,Dt.data)}else if(y.isDataArrayTexture)if(j){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,zt,xt.width,xt.height,xt.depth),bt)if(y.layerUpdates.size>0){const vt=nu(xt.width,xt.height,y.format,y.type);for(const ft of y.layerUpdates){const Bt=xt.data.subarray(ft*vt/xt.data.BYTES_PER_ELEMENT,(ft+1)*vt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,xt.width,xt.height,1,St,Ot,Bt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,St,Ot,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,xt.width,xt.height,xt.depth,0,St,Ot,xt.data);else if(y.isData3DTexture)j?(Tt&&e.texStorage3D(i.TEXTURE_3D,Ft,zt,xt.width,xt.height,xt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,St,Ot,xt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,xt.width,xt.height,xt.depth,0,St,Ot,xt.data);else if(y.isFramebufferTexture){if(Tt)if(j)e.texStorage2D(i.TEXTURE_2D,Ft,zt,xt.width,xt.height);else{let vt=xt.width,ft=xt.height;for(let Bt=0;Bt<Ft;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,zt,vt,ft,0,St,Ot,null),vt>>=1,ft>>=1}}else if(ee.length>0){if(j&&Tt){const vt=B(ee[0]);e.texStorage2D(i.TEXTURE_2D,Ft,zt,vt.width,vt.height)}for(let vt=0,ft=ee.length;vt<ft;vt++)Dt=ee[vt],j?bt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,St,Ot,Dt):e.texImage2D(i.TEXTURE_2D,vt,zt,St,Ot,Dt);y.generateMipmaps=!1}else if(j){if(Tt){const vt=B(xt);e.texStorage2D(i.TEXTURE_2D,Ft,zt,vt.width,vt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ot,xt)}else e.texImage2D(i.TEXTURE_2D,0,zt,St,Ot,xt);f(y)&&g(et),Et.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function V(A,y,k){if(y.image.length!==6)return;const et=$(A,y),ct=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);const it=n.get(ct);if(ct.version!==it.__version||et===!0){e.activeTexture(i.TEXTURE0+k);const Et=ae.getPrimaries(ae.workingColorSpace),gt=y.colorSpace===""?null:ae.getPrimaries(y.colorSpace),Pt=y.colorSpace===""||Et===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const qt=y.isCompressedTexture||y.image[0].isCompressedTexture,xt=y.image[0]&&y.image[0].isDataTexture,St=[];for(let ft=0;ft<6;ft++)!qt&&!xt?St[ft]=x(y.image[ft],!0,r.maxCubemapSize):St[ft]=xt?y.image[ft].image:y.image[ft],St[ft]=Y(y,St[ft]);const Ot=St[0],zt=s.convert(y.format,y.colorSpace),Dt=s.convert(y.type),ee=M(y.internalFormat,zt,Dt,y.colorSpace),j=y.isVideoTexture!==!0,Tt=it.__version===void 0||et===!0,bt=ct.dataReady;let Ft=E(y,Ot);O(i.TEXTURE_CUBE_MAP,y);let vt;if(qt){j&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ee,Ot.width,Ot.height);for(let ft=0;ft<6;ft++){vt=St[ft].mipmaps;for(let Bt=0;Bt<vt.length;Bt++){const $t=vt[Bt];y.format!==1023?zt!==null?j?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,0,0,$t.width,$t.height,zt,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,ee,$t.width,$t.height,0,$t.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,0,0,$t.width,$t.height,zt,Dt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt,ee,$t.width,$t.height,0,zt,Dt,$t.data)}}}else{if(vt=y.mipmaps,j&&Tt){vt.length>0&&Ft++;const ft=B(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ee,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(xt){j?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,St[ft].width,St[ft].height,zt,Dt,St[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ee,St[ft].width,St[ft].height,0,zt,Dt,St[ft].data);for(let Bt=0;Bt<vt.length;Bt++){const ve=vt[Bt].image[ft].image;j?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,0,0,ve.width,ve.height,zt,Dt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,ee,ve.width,ve.height,0,zt,Dt,ve.data)}}else{j?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,zt,Dt,St[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ee,zt,Dt,St[ft]);for(let Bt=0;Bt<vt.length;Bt++){const $t=vt[Bt];j?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,0,0,zt,Dt,$t.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Bt+1,ee,zt,Dt,$t.image[ft])}}}f(y)&&g(i.TEXTURE_CUBE_MAP),it.__version=ct.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function J(A,y,k,et,ct,it){const Et=s.convert(k.format,k.colorSpace),gt=s.convert(k.type),Pt=M(k.internalFormat,Et,gt,k.colorSpace),qt=n.get(y),xt=n.get(k);if(xt.__renderTarget=y,!qt.__hasExternalTextures){const St=Math.max(1,y.width>>it),Ot=Math.max(1,y.height>>it);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,it,Pt,St,Ot,y.depth,0,Et,gt,null):e.texImage2D(ct,it,Pt,St,Ot,0,Et,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),wt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,ct,xt.__webglTexture,0,U(y)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,ct,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(A,y,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const et=y.depthTexture,ct=et&&et.isDepthTexture?et.type:null,it=_(y.stencilBuffer,ct),Et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(y),it,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(y),it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,A)}else{const et=y.textures;for(let ct=0;ct<et.length;ct++){const it=et[ct],Et=s.convert(it.format,it.colorSpace),gt=s.convert(it.type),Pt=M(it.internalFormat,Et,gt,it.colorSpace);wt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(y),Pt,y.width,y.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(y),Pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(A,y,k){const et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=n.get(y.depthTexture);if(ct.__renderTarget=y,(!ct.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),et){if(ct.__webglInit===void 0&&(ct.__webglInit=!0,y.depthTexture.addEventListener("dispose",w)),ct.__webglTexture===void 0){ct.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),O(i.TEXTURE_CUBE_MAP,y.depthTexture);const qt=s.convert(y.depthTexture.format),xt=s.convert(y.depthTexture.type);let St;y.depthTexture.format===1026?St=i.DEPTH_COMPONENT24:y.depthTexture.format===1027&&(St=i.DEPTH24_STENCIL8);for(let Ot=0;Ot<6;Ot++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,St,y.width,y.height,0,qt,xt,null)}}else I(y.depthTexture,0);const it=ct.__webglTexture,Et=U(y),gt=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Pt=y.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===1026)wt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,gt,it,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,gt,it,0);else if(y.depthTexture.format===1027)wt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,gt,it,0,Et):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,gt,it,0);else throw new Error("Unknown depthTexture format")}function _t(A){const y=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const et=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){const ct=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",ct)};et.addEventListener("dispose",ct),y.__depthDisposeCallback=ct}y.__boundDepthTexture=et}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let et=0;et<6;et++)mt(y.__webglFramebuffer[et],A,et);else{const et=A.texture.mipmaps;et&&et.length>0?mt(y.__webglFramebuffer[0],A,0):mt(y.__webglFramebuffer,A,0)}else if(k){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=i.createRenderbuffer(),ut(y.__webglDepthbuffer[et],A,!1);else{const ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,it)}}else{const et=A.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ut(y.__webglDepthbuffer,A,!1);else{const ct=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(A,y,k){const et=n.get(A);y!==void 0&&J(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&_t(A)}function dt(A){const y=A.texture,k=n.get(A),et=n.get(y);A.addEventListener("dispose",C);const ct=A.textures,it=A.isWebGLCubeRenderTarget===!0,Et=ct.length>1;if(Et||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=y.version,o.memory.textures++),it){k.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[gt]=[];for(let Pt=0;Pt<y.mipmaps.length;Pt++)k.__webglFramebuffer[gt][Pt]=i.createFramebuffer()}else k.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let gt=0;gt<y.mipmaps.length;gt++)k.__webglFramebuffer[gt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Et)for(let gt=0,Pt=ct.length;gt<Pt;gt++){const qt=n.get(ct[gt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&wt(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let gt=0;gt<ct.length;gt++){const Pt=ct[gt];k.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[gt]);const qt=s.convert(Pt.format,Pt.colorSpace),xt=s.convert(Pt.type),St=M(Pt.internalFormat,qt,xt,Pt.colorSpace,A.isXRRenderTarget===!0),Ot=U(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,St,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,k.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),O(i.TEXTURE_CUBE_MAP,y);for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)J(k.__webglFramebuffer[gt][Pt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt);else J(k.__webglFramebuffer[gt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);f(y)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let gt=0,Pt=ct.length;gt<Pt;gt++){const qt=ct[gt],xt=n.get(qt);let St=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(St=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,xt.__webglTexture),O(St,qt),J(k.__webglFramebuffer,A,qt,i.COLOR_ATTACHMENT0+gt,St,0),f(qt)&&g(St)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(gt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,et.__webglTexture),O(gt,y),y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)J(k.__webglFramebuffer[Pt],A,y,i.COLOR_ATTACHMENT0,gt,Pt);else J(k.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,gt,0);f(y)&&g(gt),e.unbindTexture()}A.depthBuffer&&_t(A)}function tt(A){const y=A.textures;for(let k=0,et=y.length;k<et;k++){const ct=y[k];if(f(ct)){const it=v(A),Et=n.get(ct).__webglTexture;e.bindTexture(it,Et),g(it),e.unbindTexture()}}}const ot=[],at=[];function pt(A){if(A.samples>0){if(wt(A)===!1){const y=A.textures,k=A.width,et=A.height;let ct=i.COLOR_BUFFER_BIT;const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(A),gt=y.length>1;if(gt)for(let qt=0;qt<y.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const Pt=A.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let qt=0;qt<y.length;qt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[qt]);const xt=n.get(y[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,k,et,0,0,k,et,ct,i.NEAREST),c===!0&&(ot.length=0,at.length=0,ot.push(i.COLOR_ATTACHMENT0+qt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ot.push(it),at.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let qt=0;qt<y.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[qt]);const xt=n.get(y[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function U(A){return Math.min(r.maxSamples,A.samples)}function wt(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mt(A){const y=o.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function Y(A,y){const k=A.colorSpace,et=A.format,ct=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==hs&&k!==""&&(ae.getTransfer(k)===fe?(et!==1023||ct!==1009)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",k)),y}function B(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=H,this.setTexture2D=I,this.setTexture2DArray=F,this.setTexture3D=L,this.setTextureCube=X,this.rebindTextures=ht,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=J,this.useMultisampledRTT=wt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function ux(i,t){function e(n,r=""){let s;const o=ae.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return s.COMPRESSED_R11_EAC;if(n===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return s.COMPRESSED_RG11_EAC;if(n===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`;class dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new rh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new vn({vertexShader:hx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class px extends vs{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,m=null,p=null;const x=typeof XRWebGLBinding<"u",f=new dx,g={},v=e.getContextAttributes();let M=null,_=null;const E=[],w=[],C=new yt;let S=null;const b=new on;b.viewport=new De;const G=new on;G.viewport=new De;const P=[b,G],H=new wd;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let V=E[T];return V===void 0&&(V=new za,E[T]=V),V.getTargetRaySpace()},this.getControllerGrip=function(T){let V=E[T];return V===void 0&&(V=new za,E[T]=V),V.getGripSpace()},this.getHand=function(T){let V=E[T];return V===void 0&&(V=new za,E[T]=V),V.getHandSpace()};function I(T){const V=w.indexOf(T.inputSource);if(V===-1)return;const J=E[V];J!==void 0&&(J.update(T.inputSource,T.frame,l||o),J.dispatchEvent({type:T.type,data:T.inputSource}))}function F(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",L);for(let T=0;T<E.length;T++){const V=w[T];V!==null&&(w[T]=null,E[T].disconnect(V))}D=null,N=null,f.reset();for(const T in g)delete g[T];t.setRenderTarget(M),m=null,h=null,d=null,r=null,_=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){s=T,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(T){l=T},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(T){if(r=T,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",F),r.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ut=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=v.stencil?1027:1026,ut=v.stencil?1020:1014);const _t={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(_t),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new In(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new ds(h.textureWidth,h.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new In(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),nt.setContext(r),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function L(T){for(let V=0;V<T.removed.length;V++){const J=T.removed[V],ut=w.indexOf(J);ut>=0&&(w[ut]=null,E[ut].disconnect(J))}for(let V=0;V<T.added.length;V++){const J=T.added[V];let ut=w.indexOf(J);if(ut===-1){for(let _t=0;_t<E.length;_t++)if(_t>=w.length){w.push(J),ut=_t;break}else if(w[_t]===null){w[_t]=J,ut=_t;break}if(ut===-1)break}const mt=E[ut];mt&&mt.connect(J)}}const X=new W,z=new W;function q(T,V,J){X.setFromMatrixPosition(V.matrixWorld),z.setFromMatrixPosition(J.matrixWorld);const ut=X.distanceTo(z),mt=V.projectionMatrix.elements,_t=J.projectionMatrix.elements,ht=mt[14]/(mt[10]-1),dt=mt[14]/(mt[10]+1),tt=(mt[9]+1)/mt[5],ot=(mt[9]-1)/mt[5],at=(mt[8]-1)/mt[0],pt=(_t[8]+1)/_t[0],U=ht*at,wt=ht*pt,Mt=ut/(-at+pt),Y=Mt*-at;if(V.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Y),T.translateZ(Mt),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),mt[10]===-1)T.projectionMatrix.copy(V.projectionMatrix),T.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const B=ht+Mt,A=dt+Mt,y=U-Y,k=wt+(ut-Y),et=tt*dt/A*B,ct=ot*dt/A*B;T.projectionMatrix.makePerspective(y,k,et,ct,B,A),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function Q(T,V){V===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(V.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(r===null)return;let V=T.near,J=T.far;f.texture!==null&&(f.depthNear>0&&(V=f.depthNear),f.depthFar>0&&(J=f.depthFar)),H.near=G.near=b.near=V,H.far=G.far=b.far=J,(D!==H.near||N!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,N=H.far),H.layers.mask=T.layers.mask|6,b.layers.mask=H.layers.mask&-5,G.layers.mask=H.layers.mask&-3;const ut=T.parent,mt=H.cameras;Q(H,ut);for(let _t=0;_t<mt.length;_t++)Q(mt[_t],ut);mt.length===2?q(H,b,G):H.projectionMatrix.copy(b.projectionMatrix),O(T,H,ut)};function O(T,V,J){J===null?T.matrix.copy(V.matrixWorld):(T.matrix.copy(J.matrixWorld),T.matrix.invert(),T.matrix.multiply(V.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(V.projectionMatrix),T.projectionMatrixInverse.copy(V.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Ks*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(T){c=T,h!==null&&(h.fixedFoveation=T),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=T)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(H)},this.getCameraTexture=function(T){return g[T]};let $=null;function Z(T,V){if(u=V.getViewerPose(l||o),p=V,u!==null){const J=u.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let ut=!1;J.length!==H.cameras.length&&(H.cameras.length=0,ut=!0);for(let dt=0;dt<J.length;dt++){const tt=J[dt];let ot=null;if(m!==null)ot=m.getViewport(tt);else{const pt=d.getViewSubImage(h,tt);ot=pt.viewport,dt===0&&(t.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(_))}let at=P[dt];at===void 0&&(at=new on,at.layers.enable(dt),at.viewport=new De,P[dt]=at),at.matrix.fromArray(tt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(tt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ot.x,ot.y,ot.width,ot.height),dt===0&&(H.matrix.copy(at.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ut===!0&&H.cameras.push(at)}const mt=r.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const dt=d.getDepthInformation(J[0]);dt&&dt.isValid&&dt.texture&&f.init(dt,r.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let dt=0;dt<J.length;dt++){const tt=J[dt].camera;if(tt){let ot=g[tt];ot||(ot=new rh,g[tt]=ot);const at=d.getCameraImage(tt);ot.sourceTexture=at}}}}for(let J=0;J<E.length;J++){const ut=w[J],mt=E[J];ut!==null&&mt!==void 0&&mt.update(ut,V,l||o)}$&&$(T,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),p=null}const nt=new vh;nt.setAnimationLoop(Z),this.setAnimationLoop=function(T){$=T},this.dispose=function(){}}}const hr=new Zn,mx=new se;function gx(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,mh(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function r(f,g,v,M,_){g.isMeshBasicMaterial?s(f,g):g.isMeshLambertMaterial?(s(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(f,g),d(f,g)):g.isMeshPhongMaterial?(s(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(f,g),h(f,g),g.isMeshPhysicalMaterial&&m(f,g,_)):g.isMeshMatcapMaterial?(s(f,g),p(f,g)):g.isMeshDepthMaterial?s(f,g):g.isMeshDistanceMaterial?(s(f,g),x(f,g)):g.isMeshNormalMaterial?s(f,g):g.isLineBasicMaterial?(o(f,g),g.isLineDashedMaterial&&a(f,g)):g.isPointsMaterial?c(f,g,v,M):g.isSpriteMaterial?l(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===1&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===1&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);const v=t.get(g),M=v.envMap,_=v.envMapRotation;M&&(f.envMap.value=M,hr.copy(_),hr.x*=-1,hr.y*=-1,hr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),f.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(hr)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function o(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function a(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function c(f,g,v,M){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*v,f.scale.value=M*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function l(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function m(f,g,v){f.ior.value=g.ior,g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===1&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){const v=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function xx(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=r[v.id];_===void 0&&(p(v),_=u(v),r[v.id]=_,v.addEventListener("dispose",f));const E=M.program;n.updateUBOMapping(v,E);const w=t.render.frame;s[v.id]!==w&&(h(v),s[v.id]=w)}function u(v){const M=d();v.__bindingPointIndex=M;const _=i.createBuffer(),E=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){const M=r[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,C=_.length;w<C;w++){const S=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,G=S.length;b<G;b++){const P=S[b];if(m(P,w,b,E)===!0){const H=P.__offset,D=Array.isArray(P.value)?P.value:[P.value];let N=0;for(let I=0;I<D.length;I++){const F=D[I],L=x(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,H+N,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,N),N+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,M,_,E){const w=v.value,C=M+"_"+_;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{const S=E[C];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return E[C]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function p(v){const M=v.uniforms;let _=0;const E=16;for(let C=0,S=M.length;C<S;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let G=0,P=b.length;G<P;G++){const H=b[G],D=Array.isArray(H.value)?H.value:[H.value];for(let N=0,I=D.length;N<I;N++){const F=D[N],L=x(F),X=_%E,z=X%L.boundary,q=X+z;_+=z,q!==0&&E-q<L.storage&&(_+=E-q),H.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=L.storage}}}const w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Yt("WebGLRenderer: Unsupported uniform value type.",v),M}function f(v){const M=v.target;M.removeEventListener("dispose",f);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(const v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:g}}const _x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Jn=null;function vx(){return Jn===null&&(Jn=new Ms(_x,16,16,1030,1016),Jn.name="DFG_LUT",Jn.minFilter=1006,Jn.magFilter=1006,Jn.wrapS=1001,Jn.wrapT=1001,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}class Mx{constructor(t={}){const{canvas:e=Hh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=1009}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=m,f=new Set([1033,1031,1029]),g=new Set([1009,1014,1012,1020,1017,1018]),v=new Uint32Array(4),M=new Int32Array(4);let _=null,E=null;const w=[],C=[];let S=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let G=!1;this._outputColorSpace=xn;let P=0,H=0,D=null,N=-1,I=null;const F=new De,L=new De;let X=null;const z=new Lt(0);let q=0,Q=e.width,O=e.height,$=1,Z=null,nt=null;const T=new De(0,0,Q,O),V=new De(0,0,Q,O);let J=!1;const ut=new ba;let mt=!1,_t=!1;const ht=new se,dt=new W,tt=new De,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function pt(){return D===null?$:1}let U=n;function wt(R,K){return e.getContext(R,K)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r183"),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",ve,!1),U===null){const K="webgl2";if(U=wt(K,R),U===null)throw wt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw re("WebGLRenderer: "+R.message),R}let Mt,Y,B,A,y,k,et,ct,it,Et,gt,Pt,qt,xt,St,Ot,zt,Dt,ee,j,Tt,bt,Ft;function vt(){Mt=new M0(U),Mt.init(),Tt=new ux(U,Mt),Y=new f0(U,Mt,t,Tt),B=new lx(U,Mt),Y.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),A=new b0(U),y=new Zg,k=new cx(U,Mt,B,y,Y,Tt,A),et=new v0(b),ct=new Cd(U),bt=new u0(U,ct),it=new y0(U,ct,A,bt),Et=new w0(U,it,ct,bt,A),Dt=new E0(U,Y,k),St=new d0(y),gt=new Yg(b,et,Mt,Y,bt,St),Pt=new gx(b,y),qt=new jg,xt=new nx(Mt),zt=new c0(b,et,B,Et,p,c),Ot=new ax(b,Et,Y),Ft=new xx(U,A,Y,B),ee=new h0(U,Mt,A),j=new S0(U,Mt,A),A.programs=gt.programs,b.capabilities=Y,b.extensions=Mt,b.properties=y,b.renderLists=qt,b.shadowMap=Ot,b.state=B,b.info=A}vt(),x!==1009&&(S=new A0(x,e.width,e.height,r,s));const ft=new px(b,U);this.xr=ft,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(Q,O,!1))},this.getSize=function(R){return R.set(Q,O)},this.setSize=function(R,K,lt=!0){if(ft.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,O=K,e.width=Math.floor(R*$),e.height=Math.floor(K*$),lt===!0&&(e.style.width=R+"px",e.style.height=K+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(Q*$,O*$).floor()},this.setDrawingBufferSize=function(R,K,lt){Q=R,O=K,$=lt,e.width=Math.floor(R*lt),e.height=Math.floor(K*lt),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(x===1009){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(T)},this.setViewport=function(R,K,lt,st){R.isVector4?T.set(R.x,R.y,R.z,R.w):T.set(R,K,lt,st),B.viewport(F.copy(T).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,K,lt,st){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,K,lt,st),B.scissor(L.copy(V).multiplyScalar($).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(R){B.setScissorTest(J=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,lt=!0){let st=0;if(R){let rt=!1;if(D!==null){const Ct=D.texture.format;rt=f.has(Ct)}if(rt){const Ct=D.texture.type,It=g.has(Ct),Rt=zt.getClearColor(),Gt=zt.getClearAlpha(),Ht=Rt.r,jt=Rt.g,ne=Rt.b;It?(v[0]=Ht,v[1]=jt,v[2]=ne,v[3]=Gt,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=Ht,M[1]=jt,M[2]=ne,M[3]=Gt,U.clearBufferiv(U.COLOR,0,M))}else st|=U.COLOR_BUFFER_BIT}K&&(st|=U.DEPTH_BUFFER_BIT),lt&&(st|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&U.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",ve,!1),zt.dispose(),qt.dispose(),xt.dispose(),y.dispose(),et.dispose(),Et.dispose(),bt.dispose(),Ft.dispose(),gt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",cc),ft.removeEventListener("sessionend",uc),rr.stop()};function Bt(R){R.preventDefault(),ia("WebGLRenderer: Context Lost."),G=!0}function $t(){ia("WebGLRenderer: Context Restored."),G=!1;const R=A.autoReset,K=Ot.enabled,lt=Ot.autoUpdate,st=Ot.needsUpdate,rt=Ot.type;vt(),A.autoReset=R,Ot.enabled=K,Ot.autoUpdate=lt,Ot.needsUpdate=st,Ot.type=rt}function ve(R){re("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){const K=R.target;K.removeEventListener("dispose",he),di(K)}function di(R){pi(R),y.remove(R)}function pi(R){const K=y.get(R).programs;K!==void 0&&(K.forEach(function(lt){gt.releaseProgram(lt)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,lt,st,rt,Ct){K===null&&(K=ot);const It=rt.isMesh&&rt.matrixWorld.determinant()<0,Rt=Nh(R,K,lt,st,rt);B.setMaterial(st,It);let Gt=lt.index,Ht=1;if(st.wireframe===!0){if(Gt=it.getWireframeAttribute(lt),Gt===void 0)return;Ht=2}const jt=lt.drawRange,ne=lt.attributes.position;let Wt=jt.start*Ht,pe=(jt.start+jt.count)*Ht;Ct!==null&&(Wt=Math.max(Wt,Ct.start*Ht),pe=Math.min(pe,(Ct.start+Ct.count)*Ht)),Gt!==null?(Wt=Math.max(Wt,0),pe=Math.min(pe,Gt.count)):ne!=null&&(Wt=Math.max(Wt,0),pe=Math.min(pe,ne.count));const Ie=pe-Wt;if(Ie<0||Ie===1/0)return;bt.setup(rt,st,Rt,lt,Gt);let Ce,me=ee;if(Gt!==null&&(Ce=ct.get(Gt),me=j,me.setIndex(Ce)),rt.isMesh)st.wireframe===!0?(B.setLineWidth(st.wireframeLinewidth*pt()),me.setMode(U.LINES)):me.setMode(U.TRIANGLES);else if(rt.isLine){let Je=st.linewidth;Je===void 0&&(Je=1),B.setLineWidth(Je*pt()),rt.isLineSegments?me.setMode(U.LINES):rt.isLineLoop?me.setMode(U.LINE_LOOP):me.setMode(U.LINE_STRIP)}else rt.isPoints?me.setMode(U.POINTS):rt.isSprite&&me.setMode(U.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)ra("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(Mt.get("WEBGL_multi_draw"))me.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const Je=rt._multiDrawStarts,Vt=rt._multiDrawCounts,fn=rt._multiDrawCount,le=Gt?ct.get(Gt).bytesPerElement:1,Nn=y.get(st).currentProgram.getUniforms();for(let $n=0;$n<fn;$n++)Nn.setValue(U,"_gl_DrawID",$n),me.render(Je[$n]/le,Vt[$n])}else if(rt.isInstancedMesh)me.renderInstances(Wt,Ie,rt.count);else if(lt.isInstancedBufferGeometry){const Je=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Vt=Math.min(lt.instanceCount,Je);me.renderInstances(Wt,Ie,Vt)}else me.render(Wt,Ie)};function lc(R,K,lt){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,so(R,K,lt),R.side=0,R.needsUpdate=!0,so(R,K,lt),R.side=2):so(R,K,lt)}this.compile=function(R,K,lt=null){lt===null&&(lt=R),E=xt.get(lt),E.init(K),C.push(E),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(E.pushLight(rt),rt.castShadow&&E.pushShadow(rt))}),R!==lt&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(E.pushLight(rt),rt.castShadow&&E.pushShadow(rt))}),E.setupLights();const st=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Ct=rt.material;if(Ct)if(Array.isArray(Ct))for(let It=0;It<Ct.length;It++){const Rt=Ct[It];lc(Rt,lt,rt),st.add(Rt)}else lc(Ct,lt,rt),st.add(Ct)}),E=C.pop(),st},this.compileAsync=function(R,K,lt=null){const st=this.compile(R,K,lt);return new Promise(rt=>{function Ct(){if(st.forEach(function(It){y.get(It).currentProgram.isReady()&&st.delete(It)}),st.size===0){rt(R);return}setTimeout(Ct,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let La=null;function Uh(R){La&&La(R)}function cc(){rr.stop()}function uc(){rr.start()}const rr=new vh;rr.setAnimationLoop(Uh),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(R){La=R,ft.setAnimationLoop(R),R===null?rr.stop():rr.start()},ft.addEventListener("sessionstart",cc),ft.addEventListener("sessionend",uc),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;const lt=ft.enabled===!0&&ft.isPresenting===!0,st=S!==null&&(D===null||lt)&&S.begin(b,D);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(K),K=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,K,D),E=xt.get(R,C.length),E.init(K),C.push(E),ht.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ut.setFromProjectionMatrix(ht,2e3,K.reversedDepth),_t=this.localClippingEnabled,mt=St.init(this.clippingPlanes,_t),_=qt.get(R,w.length),_.init(),w.push(_),ft.enabled===!0&&ft.isPresenting===!0){const It=b.xr.getDepthSensingMesh();It!==null&&Ia(It,K,-1/0,b.sortObjects)}Ia(R,K,0,b.sortObjects),_.finish(),b.sortObjects===!0&&_.sort(Z,nt),at=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,at&&zt.addToRenderList(_,R),this.info.render.frame++,mt===!0&&St.beginShadows();const rt=E.state.shadowsArray;if(Ot.render(rt,R,K),mt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset(),(st&&S.hasRenderPass())===!1){const It=_.opaque,Rt=_.transmissive;if(E.setupLights(),K.isArrayCamera){const Gt=K.cameras;if(Rt.length>0)for(let Ht=0,jt=Gt.length;Ht<jt;Ht++){const ne=Gt[Ht];fc(It,Rt,R,ne)}at&&zt.render(R);for(let Ht=0,jt=Gt.length;Ht<jt;Ht++){const ne=Gt[Ht];hc(_,R,ne,ne.viewport)}}else Rt.length>0&&fc(It,Rt,R,K),at&&zt.render(R),hc(_,R,K)}D!==null&&H===0&&(k.updateMultisampleRenderTarget(D),k.updateRenderTargetMipmap(D)),st&&S.end(b),R.isScene===!0&&R.onAfterRender(b,R,K),bt.resetDefaultState(),N=-1,I=null,C.pop(),C.length>0?(E=C[C.length-1],mt===!0&&St.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function Ia(R,K,lt,st){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ut.intersectsSprite(R)){st&&tt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);const It=Et.update(R),Rt=R.material;Rt.visible&&_.push(R,It,Rt,lt,tt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ut.intersectsObject(R))){const It=Et.update(R),Rt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),tt.copy(R.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),tt.copy(It.boundingSphere.center)),tt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Rt)){const Gt=It.groups;for(let Ht=0,jt=Gt.length;Ht<jt;Ht++){const ne=Gt[Ht],Wt=Rt[ne.materialIndex];Wt&&Wt.visible&&_.push(R,It,Wt,lt,tt.z,ne)}}else Rt.visible&&_.push(R,It,Rt,lt,tt.z,null)}}const Ct=R.children;for(let It=0,Rt=Ct.length;It<Rt;It++)Ia(Ct[It],K,lt,st)}function hc(R,K,lt,st){const{opaque:rt,transmissive:Ct,transparent:It}=R;E.setupLightsView(lt),mt===!0&&St.setGlobalState(b.clippingPlanes,lt),st&&B.viewport(F.copy(st)),rt.length>0&&ro(rt,K,lt),Ct.length>0&&ro(Ct,K,lt),It.length>0&&ro(It,K,lt),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function fc(R,K,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[st.id]===void 0){const Wt=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[st.id]=new In(1,1,{generateMipmaps:!0,type:Wt?1016:1009,minFilter:1008,samples:Y.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const Ct=E.state.transmissionRenderTarget[st.id],It=st.viewport||F;Ct.setSize(It.z*b.transmissionResolutionScale,It.w*b.transmissionResolutionScale);const Rt=b.getRenderTarget(),Gt=b.getActiveCubeFace(),Ht=b.getActiveMipmapLevel();b.setRenderTarget(Ct),b.getClearColor(z),q=b.getClearAlpha(),q<1&&b.setClearColor(16777215,.5),b.clear(),at&&zt.render(lt);const jt=b.toneMapping;b.toneMapping=0;const ne=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),E.setupLightsView(st),mt===!0&&St.setGlobalState(b.clippingPlanes,st),ro(R,lt,st),k.updateMultisampleRenderTarget(Ct),k.updateRenderTargetMipmap(Ct),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let pe=0,Ie=K.length;pe<Ie;pe++){const Ce=K[pe],{object:me,geometry:Je,material:Vt,group:fn}=Ce;if(Vt.side===2&&me.layers.test(st.layers)){const le=Vt.side;Vt.side=1,Vt.needsUpdate=!0,dc(me,lt,st,Je,Vt,fn),Vt.side=le,Vt.needsUpdate=!0,Wt=!0}}Wt===!0&&(k.updateMultisampleRenderTarget(Ct),k.updateRenderTargetMipmap(Ct))}b.setRenderTarget(Rt,Gt,Ht),b.setClearColor(z,q),ne!==void 0&&(st.viewport=ne),b.toneMapping=jt}function ro(R,K,lt){const st=K.isScene===!0?K.overrideMaterial:null;for(let rt=0,Ct=R.length;rt<Ct;rt++){const It=R[rt],{object:Rt,geometry:Gt,group:Ht}=It;let jt=It.material;jt.allowOverride===!0&&st!==null&&(jt=st),Rt.layers.test(lt.layers)&&dc(Rt,K,lt,Gt,jt,Ht)}}function dc(R,K,lt,st,rt,Ct){R.onBeforeRender(b,K,lt,st,rt,Ct),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(b,K,lt,st,R,Ct),rt.transparent===!0&&rt.side===2&&rt.forceSinglePass===!1?(rt.side=1,rt.needsUpdate=!0,b.renderBufferDirect(lt,K,st,rt,R,Ct),rt.side=0,rt.needsUpdate=!0,b.renderBufferDirect(lt,K,st,rt,R,Ct),rt.side=2):b.renderBufferDirect(lt,K,st,rt,R,Ct),R.onAfterRender(b,K,lt,st,rt,Ct)}function so(R,K,lt){K.isScene!==!0&&(K=ot);const st=y.get(R),rt=E.state.lights,Ct=E.state.shadowsArray,It=rt.state.version,Rt=gt.getParameters(R,rt.state,Ct,K,lt),Gt=gt.getProgramCacheKey(Rt);let Ht=st.programs;st.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,st.fog=K.fog;const jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;st.envMap=et.get(R.envMap||st.environment,jt),st.envMapRotation=st.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",he),Ht=new Map,st.programs=Ht);let ne=Ht.get(Gt);if(ne!==void 0){if(st.currentProgram===ne&&st.lightsStateVersion===It)return mc(R,Rt),ne}else Rt.uniforms=gt.getUniforms(R),R.onBeforeCompile(Rt,b),ne=gt.acquireProgram(Rt,Gt),Ht.set(Gt,ne),st.uniforms=Rt.uniforms;const Wt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Wt.clippingPlanes=St.uniform),mc(R,Rt),st.needsLights=Bh(R),st.lightsStateVersion=It,st.needsLights&&(Wt.ambientLightColor.value=rt.state.ambient,Wt.lightProbe.value=rt.state.probe,Wt.directionalLights.value=rt.state.directional,Wt.directionalLightShadows.value=rt.state.directionalShadow,Wt.spotLights.value=rt.state.spot,Wt.spotLightShadows.value=rt.state.spotShadow,Wt.rectAreaLights.value=rt.state.rectArea,Wt.ltc_1.value=rt.state.rectAreaLTC1,Wt.ltc_2.value=rt.state.rectAreaLTC2,Wt.pointLights.value=rt.state.point,Wt.pointLightShadows.value=rt.state.pointShadow,Wt.hemisphereLights.value=rt.state.hemi,Wt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Wt.spotLightMatrix.value=rt.state.spotLightMatrix,Wt.spotLightMap.value=rt.state.spotLightMap,Wt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.currentProgram=ne,st.uniformsList=null,ne}function pc(R){if(R.uniformsList===null){const K=R.currentProgram.getUniforms();R.uniformsList=Zo.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function mc(R,K){const lt=y.get(R);lt.outputColorSpace=K.outputColorSpace,lt.batching=K.batching,lt.batchingColor=K.batchingColor,lt.instancing=K.instancing,lt.instancingColor=K.instancingColor,lt.instancingMorph=K.instancingMorph,lt.skinning=K.skinning,lt.morphTargets=K.morphTargets,lt.morphNormals=K.morphNormals,lt.morphColors=K.morphColors,lt.morphTargetsCount=K.morphTargetsCount,lt.numClippingPlanes=K.numClippingPlanes,lt.numIntersection=K.numClipIntersection,lt.vertexAlphas=K.vertexAlphas,lt.vertexTangents=K.vertexTangents,lt.toneMapping=K.toneMapping}function Nh(R,K,lt,st,rt){K.isScene!==!0&&(K=ot),k.resetTextureUnits();const Ct=K.fog,It=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?K.environment:null,Rt=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:hs,Gt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Ht=et.get(st.envMap||It,Gt),jt=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,ne=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Wt=!!lt.morphAttributes.position,pe=!!lt.morphAttributes.normal,Ie=!!lt.morphAttributes.color;let Ce=0;st.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ce=b.toneMapping);const me=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Je=me!==void 0?me.length:0,Vt=y.get(st),fn=E.state.lights;if(mt===!0&&(_t===!0||R!==I)){const Xe=R===I&&st.id===N;St.setState(st,R,Xe)}let le=!1;st.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==fn.state.version||Vt.outputColorSpace!==Rt||rt.isBatchedMesh&&Vt.batching===!1||!rt.isBatchedMesh&&Vt.batching===!0||rt.isBatchedMesh&&Vt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&Vt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&Vt.instancing===!1||!rt.isInstancedMesh&&Vt.instancing===!0||rt.isSkinnedMesh&&Vt.skinning===!1||!rt.isSkinnedMesh&&Vt.skinning===!0||rt.isInstancedMesh&&Vt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Vt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Vt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Vt.instancingMorph===!1&&rt.morphTexture!==null||Vt.envMap!==Ht||st.fog===!0&&Vt.fog!==Ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==St.numPlanes||Vt.numIntersection!==St.numIntersection)||Vt.vertexAlphas!==jt||Vt.vertexTangents!==ne||Vt.morphTargets!==Wt||Vt.morphNormals!==pe||Vt.morphColors!==Ie||Vt.toneMapping!==Ce||Vt.morphTargetsCount!==Je)&&(le=!0):(le=!0,Vt.__version=st.version);let Nn=Vt.currentProgram;le===!0&&(Nn=so(st,K,rt));let $n=!1,sr=!1,wr=!1;const ge=Nn.getUniforms(),$e=Vt.uniforms;if(B.useProgram(Nn.program)&&($n=!0,sr=!0,wr=!0),st.id!==N&&(N=st.id,sr=!0),$n||I!==R){B.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ge.setValue(U,"projectionMatrix",R.projectionMatrix),ge.setValue(U,"viewMatrix",R.matrixWorldInverse);const Fi=ge.map.cameraPosition;Fi!==void 0&&Fi.setValue(U,dt.setFromMatrixPosition(R.matrixWorld)),Y.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ge.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),I!==R&&(I=R,sr=!0,wr=!0)}if(Vt.needsLights&&(fn.state.directionalShadowMap.length>0&&ge.setValue(U,"directionalShadowMap",fn.state.directionalShadowMap,k),fn.state.spotShadowMap.length>0&&ge.setValue(U,"spotShadowMap",fn.state.spotShadowMap,k),fn.state.pointShadowMap.length>0&&ge.setValue(U,"pointShadowMap",fn.state.pointShadowMap,k)),rt.isSkinnedMesh){ge.setOptional(U,rt,"bindMatrix"),ge.setOptional(U,rt,"bindMatrixInverse");const Xe=rt.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ge.setValue(U,"boneTexture",Xe.boneTexture,k))}rt.isBatchedMesh&&(ge.setOptional(U,rt,"batchingTexture"),ge.setValue(U,"batchingTexture",rt._matricesTexture,k),ge.setOptional(U,rt,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",rt._indirectTexture,k),ge.setOptional(U,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",rt._colorsTexture,k));const Ii=lt.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&Dt.update(rt,lt,Nn),(sr||Vt.receiveShadow!==rt.receiveShadow)&&(Vt.receiveShadow=rt.receiveShadow,ge.setValue(U,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&K.environment!==null&&($e.envMapIntensity.value=K.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=vx()),sr&&(ge.setValue(U,"toneMappingExposure",b.toneMappingExposure),Vt.needsLights&&Oh($e,wr),Ct&&st.fog===!0&&Pt.refreshFogUniforms($e,Ct),Pt.refreshMaterialUniforms($e,st,$,O,E.state.transmissionRenderTarget[R.id]),Zo.upload(U,pc(Vt),$e,k)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Zo.upload(U,pc(Vt),$e,k),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ge.setValue(U,"center",rt.center),ge.setValue(U,"modelViewMatrix",rt.modelViewMatrix),ge.setValue(U,"normalMatrix",rt.normalMatrix),ge.setValue(U,"modelMatrix",rt.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Xe=st.uniformsGroups;for(let Fi=0,Tr=Xe.length;Fi<Tr;Fi++){const gc=Xe[Fi];Ft.update(gc,Nn),Ft.bind(gc,Nn)}}return Nn}function Oh(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function Bh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(R,K,lt){const st=y.get(R);st.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),y.get(R.texture).__webglTexture=K,y.get(R.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){const lt=y.get(R);lt.__webglFramebuffer=K,lt.__useDefaultFramebuffer=K===void 0};const zh=U.createFramebuffer();this.setRenderTarget=function(R,K=0,lt=0){D=R,P=K,H=lt;let st=null,rt=!1,Ct=!1;if(R){const Rt=y.get(R);if(Rt.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(U.FRAMEBUFFER,Rt.__webglFramebuffer),F.copy(R.viewport),L.copy(R.scissor),X=R.scissorTest,B.viewport(F),B.scissor(L),B.setScissorTest(X),N=-1;return}else if(Rt.__webglFramebuffer===void 0)k.setupRenderTarget(R);else if(Rt.__hasExternalTextures)k.rebindTextures(R,y.get(R.texture).__webglTexture,y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const jt=R.depthTexture;if(Rt.__boundDepthTexture!==jt){if(jt!==null&&y.has(jt)&&(R.width!==jt.image.width||R.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(R)}}const Gt=R.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ct=!0);const Ht=y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[K])?st=Ht[K][lt]:st=Ht[K],rt=!0):R.samples>0&&k.useMultisampledRTT(R)===!1?st=y.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?st=Ht[lt]:st=Ht,F.copy(R.viewport),L.copy(R.scissor),X=R.scissorTest}else F.copy(T).multiplyScalar($).floor(),L.copy(V).multiplyScalar($).floor(),X=J;if(lt!==0&&(st=zh),B.bindFramebuffer(U.FRAMEBUFFER,st)&&B.drawBuffers(R,st),B.viewport(F),B.scissor(L),B.setScissorTest(X),rt){const Rt=y.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,Rt.__webglTexture,lt)}else if(Ct){const Rt=K;for(let Gt=0;Gt<R.textures.length;Gt++){const Ht=y.get(R.textures[Gt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Gt,Ht.__webglTexture,lt,Rt)}}else if(R!==null&&lt!==0){const Rt=y.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,lt)}N=-1},this.readRenderTargetPixels=function(R,K,lt,st,rt,Ct,It,Rt=0){if(!(R&&R.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Gt=Gt[It]),Gt){B.bindFramebuffer(U.FRAMEBUFFER,Gt);try{const Ht=R.textures[Rt],jt=Ht.format,ne=Ht.type;if(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt),!Y.textureFormatReadable(jt)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(ne)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-st&&lt>=0&&lt<=R.height-rt&&U.readPixels(K,lt,st,rt,Tt.convert(jt),Tt.convert(ne),Ct)}finally{const Ht=D!==null?y.get(D).__webglFramebuffer:null;B.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,K,lt,st,rt,Ct,It,Rt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&It!==void 0&&(Gt=Gt[It]),Gt)if(K>=0&&K<=R.width-st&&lt>=0&&lt<=R.height-rt){B.bindFramebuffer(U.FRAMEBUFFER,Gt);const Ht=R.textures[Rt],jt=Ht.format,ne=Ht.type;if(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt),!Y.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Wt),U.bufferData(U.PIXEL_PACK_BUFFER,Ct.byteLength,U.STREAM_READ),U.readPixels(K,lt,st,rt,Tt.convert(jt),Tt.convert(ne),0);const pe=D!==null?y.get(D).__webglFramebuffer:null;B.bindFramebuffer(U.FRAMEBUFFER,pe);const Ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wh(U,Ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ct),U.deleteBuffer(Wt),U.deleteSync(Ie),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,lt=0){const st=Math.pow(2,-lt),rt=Math.floor(R.image.width*st),Ct=Math.floor(R.image.height*st),It=K!==null?K.x:0,Rt=K!==null?K.y:0;k.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,lt,0,0,It,Rt,rt,Ct),B.unbindTexture()};const Gh=U.createFramebuffer(),kh=U.createFramebuffer();this.copyTextureToTexture=function(R,K,lt=null,st=null,rt=0,Ct=0){let It,Rt,Gt,Ht,jt,ne,Wt,pe,Ie;const Ce=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(lt!==null)It=lt.max.x-lt.min.x,Rt=lt.max.y-lt.min.y,Gt=lt.isBox3?lt.max.z-lt.min.z:1,Ht=lt.min.x,jt=lt.min.y,ne=lt.isBox3?lt.min.z:0;else{const $e=Math.pow(2,-rt);It=Math.floor(Ce.width*$e),Rt=Math.floor(Ce.height*$e),R.isDataArrayTexture?Gt=Ce.depth:R.isData3DTexture?Gt=Math.floor(Ce.depth*$e):Gt=1,Ht=0,jt=0,ne=0}st!==null?(Wt=st.x,pe=st.y,Ie=st.z):(Wt=0,pe=0,Ie=0);const me=Tt.convert(K.format),Je=Tt.convert(K.type);let Vt;K.isData3DTexture?(k.setTexture3D(K,0),Vt=U.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(k.setTexture2DArray(K,0),Vt=U.TEXTURE_2D_ARRAY):(k.setTexture2D(K,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);const fn=U.getParameter(U.UNPACK_ROW_LENGTH),le=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Nn=U.getParameter(U.UNPACK_SKIP_PIXELS),$n=U.getParameter(U.UNPACK_SKIP_ROWS),sr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ne);const wr=R.isDataArrayTexture||R.isData3DTexture,ge=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){const $e=y.get(R),Ii=y.get(K),Xe=y.get($e.__renderTarget),Fi=y.get(Ii.__renderTarget);B.bindFramebuffer(U.READ_FRAMEBUFFER,Xe.__webglFramebuffer),B.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Tr=0;Tr<Gt;Tr++)wr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,y.get(R).__webglTexture,rt,ne+Tr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,y.get(K).__webglTexture,Ct,Ie+Tr)),U.blitFramebuffer(Ht,jt,It,Rt,Wt,pe,It,Rt,U.DEPTH_BUFFER_BIT,U.NEAREST);B.bindFramebuffer(U.READ_FRAMEBUFFER,null),B.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||y.has(R)){const $e=y.get(R),Ii=y.get(K);B.bindFramebuffer(U.READ_FRAMEBUFFER,Gh),B.bindFramebuffer(U.DRAW_FRAMEBUFFER,kh);for(let Xe=0;Xe<Gt;Xe++)wr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$e.__webglTexture,rt,ne+Xe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,$e.__webglTexture,rt),ge?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ii.__webglTexture,Ct,Ie+Xe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ii.__webglTexture,Ct),rt!==0?U.blitFramebuffer(Ht,jt,It,Rt,Wt,pe,It,Rt,U.COLOR_BUFFER_BIT,U.NEAREST):ge?U.copyTexSubImage3D(Vt,Ct,Wt,pe,Ie+Xe,Ht,jt,It,Rt):U.copyTexSubImage2D(Vt,Ct,Wt,pe,Ht,jt,It,Rt);B.bindFramebuffer(U.READ_FRAMEBUFFER,null),B.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ge?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Vt,Ct,Wt,pe,Ie,It,Rt,Gt,me,Je,Ce.data):K.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,Ct,Wt,pe,Ie,It,Rt,Gt,me,Ce.data):U.texSubImage3D(Vt,Ct,Wt,pe,Ie,It,Rt,Gt,me,Je,Ce):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ct,Wt,pe,It,Rt,me,Je,Ce.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ct,Wt,pe,Ce.width,Ce.height,me,Ce.data):U.texSubImage2D(U.TEXTURE_2D,Ct,Wt,pe,It,Rt,me,Je,Ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,fn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Nn),U.pixelStorei(U.UNPACK_SKIP_ROWS,$n),U.pixelStorei(U.UNPACK_SKIP_IMAGES,sr),Ct===0&&K.generateMipmaps&&U.generateMipmap(Vt),B.unbindTexture()},this.initRenderTarget=function(R){y.get(R).__webglFramebuffer===void 0&&k.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?k.setTextureCube(R,0):R.isData3DTexture?k.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?k.setTexture2DArray(R,0):k.setTexture2D(R,0),B.unbindTexture()},this.resetState=function(){P=0,H=0,D=null,B.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const Rn=265,ca=2/3,Hn=new Float32Array(Rn*Rn),gs=new Ms(new Uint8Array(Rn*Rn),Rn,Rn,1028);gs.minFilter=gs.magFilter=1006;gs.needsUpdate=!0;let js,wh;function yx(i){js=i,wh=i.attributes.position.array.slice(),js.setAttribute("cut",new Le(Hn,1))}function Sx(i,t){return Math.round((t+88)/ca)*Rn+Math.round((i+88)/ca)}function ue(i,t){if(Math.abs(i)>=88||Math.abs(t)>=88)return 0;const e=(i+88)/ca,n=(t+88)/ca,r=e%1,s=n%1,o=Math.floor(e)+Rn*Math.floor(n);return r+s<=1?Hn[o]*(1-r-s)+Hn[o+1]*r+Hn[o+Rn]*s:Hn[o+Rn+1]*(r+s-1)+Hn[o+1]*(1-s)+Hn[o+Rn]*(1-r)}function bx(i,t,e){const n=t.edits,r=t.found,s=js.attributes.position;function o(l,u){Hn[l]=u,gs.image.data[l]=Math.min(255,u*1100),s.setY(l,wh[l*3+1]-u)}function a(){s.needsUpdate=js.attributes.cut.needsUpdate=gs.needsUpdate=!0,js.computeVertexNormals()}for(const[l,u]of Object.entries(n))o(+l,u);a();function c(l,u,d){const h=Sx(l,u);let m=!1;for(let g=-5;g<=5;g++)for(let v=-5;v<=5;v++){const M=h+g*Rn+v,_=s.getX(M),E=s.getZ(M),w=Math.hypot(l-_,u-E);if(w>=2.92||!d&&e(_,E))continue;const C=1-Ne.smoothstep(w,1.22,2.92),S=d?Math.max(0,Hn[M]-1.2):Math.min(6,Hn[M]+.75*C),b=Math.round(S*100)/100;Math.abs(b-Hn[M])<.005||(b?n[M]=b:delete n[M],o(M,b),m=!0)}m&&a();const p=Math.round(ue(l,u)/.75),x=Math.round(l/3)+","+Math.round(u/3),f=m&&!d&&p>(r[x]||0);return f&&(r[x]=p),{changed:m,fresh:f,level:p}}return c}const ua=new Ms(new Uint8Array(512*512),512,512,1028);ua.needsUpdate=!0;function Tu(i){const t=ua.image.data;t.fill(0);for(const e of i){const n=256+e.x*2.85,r=256+e.z*2.85,s=e.kind==="fire"?3:2;for(let o=Math.floor(n-s);o<=n+s;o++)for(let a=Math.floor(r-s);a<=r+s;a++)Math.hypot(o+.5-n,a+.5-r)<s&&(t[a*512+o]=255)}ua.needsUpdate=!0}function Ex(i,t,e){const n=Jl();return i.customProgramCacheKey=()=>t,i.onBeforeCompile=r=>{r.uniforms.landTime=e,r.uniforms.grain={value:n},r.vertexShader=`varying vec3 land;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),t==="terrain"&&(r.vertexShader=`attribute float cut; varying float dug;
`+r.vertexShader.replace("land=position;","land=position;dug=cut;")),r.uniforms.excavationMap={value:gs},t==="props"&&(r.uniforms.footprints={value:ua},r.vertexShader=`uniform sampler2D footprints;
`+r.vertexShader.replace("land=position;","land=position; transformed.y-=.95*texture2D(footprints,position.xz*(2.85/512.)+.5).r;")),r.fragmentShader=`
   ${t==="terrain"?"varying float dug;":""}
   uniform sampler2D excavationMap;
   varying vec3 land;
   uniform float landTime;
   uniform sampler2D grain;
   float n(vec2 p){return texture2D(grain,p/256.).r-.5;}
   `+r.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=land.xz+land.y*vec2(.62,.89);
   float broad=n(p*.83)+.52*n(p*2.14)+.24*n(p*5.6);
   float grit=n(p*14.)+.65*n(p*48.);
   ${t==="terrain"?`
    float x=land.x,z=land.z;
    float edge=broad*.59+grit*.15;
    float route=abs(x+5.-3.*sin((z-33.)*.24));
    vec3 meadow=mix(vec3(.046,.098,.044),vec3(.333,.285,.085),clamp(.48+broad*.47+n(p*.19),0.,1.));
    vec3 soil=vec3(.45,.242,.104)*(.98+.25*broad);
    meadow=mix(meadow,soil,(1.-smoothstep(.86,1.42,route+edge))*smoothstep(20.,22.,z));
    meadow=mix(meadow,vec3(.048,.205,.067),1.-smoothstep(-27.,-23.,x-3.*cos(z*.19)+edge));
    meadow=mix(meadow,vec3(.81,.424,.158),smoothstep(37.,41.,x-3.*sin(z*.21)+edge));
    meadow=mix(meadow,vec3(.79,.887,.96),1.-smoothstep(-35.,-31.,z-4.*sin(x*.17)+edge));
    meadow=mix(meadow,vec3(.255,.22,.175),smoothstep(79.,88.,max(abs(x),abs(z))+edge));
    diffuseColor.rgb=mix(vec3(.74,.61,.35),meadow,smoothstep(.24,.72,land.y+edge*.45));
    diffuseColor.rgb*=1.+.19*broad+.22*grit;
    if(dug>.005){
     float band=dug+.065*broad+.047*sin(land.x*2.+land.z);
     vec3 cutSoil=mix(vec3(.215,.083,.031),vec3(.47,.176,.065),smoothstep(.56,.75,band));
     cutSoil=mix(cutSoil,vec3(.53,.307,.157),smoothstep(1.8,2.,band));
     cutSoil=mix(cutSoil,vec3(.29,.173,.123),smoothstep(3.21,3.38,band));
     cutSoil=mix(cutSoil,vec3(.164,.153,.146),smoothstep(4.76,4.96,band));
     float seam=sin(band*18.+broad*1.6)+.52*sin(band*37.);
     cutSoil*=.95+.15*seam+.26*grit+.33*broad;
     diffuseColor.rgb=mix(diffuseColor.rgb,cutSoil,smoothstep(.01,.19,dug));
    }else if(land.y<0.0){
     vec2 q=land.xz*2.3;
     float t=landTime;
     float r=sin(q.x+.9*sin(q.y+t)+t)+sin(q.y+.8*sin(q.x-t)+t*.6);
     diffuseColor.rgb=vec3(.055,.255,.224)*(.91+.42*broad)+vec3(.12,.25,.21)*pow(1.-abs(r)*.5,9.);
    }`:t==="cliff"?`
    float veins=n(vec2(p.x*2.,land.y*.49)+broad)+.45*grit;
    float snow=smoothstep(26.,40.,land.y+10.*broad+veins*4.)*(1.-smoothstep(-58.,-30.,land.z));
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.38*broad+.28*veins),vec3(.64,.716,.85),snow);
    `:`
    if(texture2D(excavationMap,(land.xz*1.5+132.5)/265.).r>.09)discard;
    bool wood=diffuseColor.r>diffuseColor.g*1.35;
    float rings=n(vec2((land.x+land.z)*2.,land.y*34.+broad*3.));
    diffuseColor.rgb*=1.+.16*broad+.13*grit+(wood?.31*rings:0.);
    `}
   `)},i}let Kn;function Jl(){if(Kn)return Kn;let i=92;const t=Uint8Array.from({length:65536},()=>(i=i*16807%2147483647)%256);return Kn=new Ms(t,256,256,1028),Kn.wrapS=Kn.wrapT=1e3,Kn.generateMipmaps=!0,Kn.minFilter=1008,Kn.magFilter=1006,Kn.needsUpdate=!0,Kn}function wx(i,t){const e=new yt,n=new In(1,1,{samples:t?0:2});n.texture.colorSpace=xn,n.depthTexture=new ds(1,1);const r=new kl,s=new Aa(-1,1,1,-1,0,1),o={paint:{value:n.texture},depthMap:{value:n.depthTexture},paper:{value:Jl()},size:{value:e}},a=new vn({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 uniform sampler2D paint,depthMap,paper;
 uniform vec2 size;
 varying vec2 st;
 float grain(vec2 p){return texture2D(paper,p/256.).r-.5;}
 float luma(vec3 c){return dot(c,vec3(.28,.57,.15));}
 float value(vec2 p){return sqrt(max(0.,luma(texture2D(paint,p).rgb)));}
 float depthAt(vec2 p){return max(.00017,1.00016-texture2D(depthMap,p).r);}
 void main(){
  vec2 p=st*size;
  float g=grain(p),smudge=grain(p*.073)+.28*grain(p*.41);
  vec2 uv=st+vec2(smudge,g)*.63/size;
  vec2 x=vec2(1.,0.)*(1.08+.37*smudge)/size;
  vec2 y=vec2(0.,1.)*(1.08+.37*smudge)/size;
  float diff=abs(value(uv+x)-value(uv-x))+abs(value(uv+y)-value(uv-y));
  float z=depthAt(uv);
  float silhouette=(abs(depthAt(uv+x)-depthAt(uv-x))+abs(depthAt(uv+y)-depthAt(uv-y)))/z;
  float line=max(smoothstep(.16,.52,diff),smoothstep(.09,.48,silhouette));
  vec3 rgb=sqrt(texture2D(paint,st).rgb);
  float v=luma(rgb);
  vec3 c=mix(vec3(v),rgb,.69);
  c=c*vec3(1.09,1.02,.98)+vec3(-.049,-.032,-.017);
  c=mix(c,vec3(.105,.11,.16),.34*(1.-smoothstep(.01,.38,v)));
  c=mix(c,vec3(.94,.794,.575),.13*smoothstep(.52,.97,v));
  float stroke=sin((p.x+p.y*.76)*1.22+2.6*smudge);
  float crossline=sin((p.x*.6-p.y)*1.46+smudge*2.);
  float hatch=smoothstep(.71,.96,stroke)*(1.-smoothstep(.22,.49,v+.07*smudge));
  hatch+=smoothstep(.78,.98,crossline)*(1.-smoothstep(.11,.26,v));
  c*=1.-.147*hatch;
  c=mix(c,vec3(.039,.036,.069),line*(.56+smudge*.19+g*.16));
  c+=(g*.054+smudge*.02);
  c*=1.-.29*smoothstep(.18,.74,length(st-.5));
  gl_FragColor=vec4(clamp(c,.021,1.),1.);
 }`});return r.add(new Qt(new hi(2,2),a)),{begin(){i.getDrawingBufferSize(e),(n.width!==e.x||n.height!==e.y)&&n.setSize(e.x,e.y),i.setRenderTarget(n)},finish(){i.setRenderTarget(null),i.render(r,s)}}}function no(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new oe;let l=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(e){let u=0;const d=[];for(let h=0;h<i.length;++h){const m=i[h].index;for(let p=0;p<m.count;++p)d.push(m.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(const u in s){const d=Au(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){const m=[];for(let x=0;x<o[u].length;++x)m.push(o[u][x][h]);const p=Au(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Au(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Le(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const d=c/e;for(let h=0,m=u.count;h<m;h++)for(let p=0;p<e;p++){const x=u.getComponent(h,p);a.setComponent(h+d,p,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function Tx(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),c={},l={},u=[],d=["getX","getY","getZ","getW"],h=["setX","setY","setZ","setW"];for(let v=0,M=a.length;v<M;v++){const _=a[v],E=i.attributes[_];c[_]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const w=i.morphAttributes[_];w&&(l[_]||(l[_]=[]),w.forEach((C,S)=>{const b=new C.array.constructor(C.count*C.itemSize);l[_][S]=new C.constructor(b,C.itemSize,C.normalized)}))}const m=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),f=m*x;for(let v=0;v<s;v++){const M=n?n.getX(v):v;let _="";for(let E=0,w=a.length;E<w;E++){const C=a[E],S=i.getAttribute(C),b=S.itemSize;for(let G=0;G<b;G++)_+=`${~~(S[d[G]](M)*x+f)},`}if(_ in e)u.push(e[_]);else{for(let E=0,w=a.length;E<w;E++){const C=a[E],S=i.getAttribute(C),b=i.morphAttributes[C],G=S.itemSize,P=c[C],H=l[C];for(let D=0;D<G;D++){const N=d[D],I=h[D];if(P[I](o,S[N](M)),b)for(let F=0,L=b.length;F<L;F++)H[F][I](o,b[F][N](M))}}e[_]=o,u.push(o),o++}}const g=i.clone();for(const v in i.attributes){const M=c[v];if(g.setAttribute(v,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),v in l)for(let _=0;_<l[v].length;_++){const E=l[v][_];g.morphAttributes[v][_]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return g.setIndex(u),g}const ki=new Ae({color:16499555,metalness:.42,roughness:.34,emissive:7418624}),zo=new Ae({color:9520675}),Cu=new Ae({color:4006171}),Ax=new an({color:16767844}),Cx=new ln,Rx=new xe(.093,.093,.03,14);function Th(){const i=new Ee,t=new Ee,e=new Ee;i.add(t,e),t.position.set(0,.59,-.364);function n(l,u,d,h,m,p,x,f){const g=new Qt(Cx,f);return g.position.set(u,d,h),g.scale.set(m,p,x),l.add(g),g}n(i,0,.083,0,1.16,.08,.72,Cu);for(let l=-2;l<=2;l++)n(i,l*.21,.127,0,.201,.022,.66,zo);for(const l of[-1,1]){n(i,l*.572,.29,0,.07,.58,.76,zo);for(let u=0;u<3;u++)n(i,0,.104+u*.192,l*.36,1.223,.182,.065,zo);for(const u of[-1,1])n(i,l*.44,.305,u*.377,.082,.61,.055,ki);n(t,l*.44,.129,.364,.092,.263,.827,ki)}n(i,0,.041,0,1.247,.067,.803,ki);for(const l of[-1,1])n(i,0,.563,l*.36,1.247,.067,.083,ki),n(i,l*.575,.563,0,.097,.067,.72,ki);n(t,0,.126,.364,1.224,.242,.786,zo),n(t,0,.235,.364,1.27,.059,.82,ki),n(t,0,0,.773,.19,.238,.061,ki),n(t,0,-.014,.811,.046,.088,.015,Cu);for(let l=0;l<12;l++){const u=new Qt(Rx,l%3?ki:Ax);u.position.set(.46*Math.sin(l*13),.56+.102*Math.cos(l*7)**2,.241*Math.cos(l*31)),u.rotation.x=Math.sin(l*5)*.61,e.add(u)}let r=0,s=1/0,o,a;function c(l,u,d="vault"){if(o!==d?(o=d,s=1/0,r=u?-1.91:0):u&&!a&&(s=0),a=u,r=Ne.damp(r,u?-1.91:0,6,l),t.rotation.x=r,s+=l,e.visible=u&&s<.72,e.visible){const h=Ne.clamp((s-.15)/.57,0,1);e.position.y=h*.98,e.rotation.y=h*2;for(const m of e.children)m.scale.setScalar(1-h*h)}}return e.visible=!1,{group:i,update:c}}const{PI:Xr,sin:Ri,cos:Mr,hypot:pl,exp:Px}=Math,ml=(i,t,e)=>Px(-(((i-t)/e)**2)),ks=i=>2.21+4.5*ml(i,6,5.2)+5.75*ml(i,21,4.35)+4.88*ml(i,36,4.74),wn=i=>1.24*Ri(i*.247),Jr=(i,t)=>.083*Mr(i*2.36+t)+.176*Ri(t*.84)+.07*Mr(i*4-t*.5)-.045*t,Vi=i=>document.getElementById(i);function Dx(){let i=18713;const t=()=>(i=i*16807%2147483647)/2147483647,e=new kl,n=new Map;e.background=new Lt(463905),e.fog=new ya(1057849,.047);const r=new Ae({vertexColors:!0,roughness:.69,side:2,flatShading:!0}),s=new an({vertexColors:!0,side:2});function o(D,N){const I=new Float32Array(D.attributes.position.count*3);for(let F=0;F<I.length;F+=3)N.toArray(I,F);D.setAttribute("color",new Le(I,3))}function a(D,N,I,F,L,X,z,q,Q=0,O=r){const $=D.index?D.toNonIndexed():D.clone();$.deleteAttribute("uv"),$.deleteAttribute("normal"),$.scale(X,z,q).rotateY(D===g?t()*Xr:0).rotateZ(Q).translate(I,F,L),o($,new Lt(N).multiplyScalar(.74+t()*.41)),n.has(O)||n.set(O,[]),n.get(O).push($)}const c=[],l=[],u=32;function d(D,N,I){c.push(...D,...N,...I);const F=new Lt(5466492).lerp(new Lt(5849949),t()*.66).multiplyScalar(.68+t()*.43);for(let L=0;L<3;L++)l.push(...F.toArray())}let h;for(let D=0;D<=92;D++){const N=D*.5-4,I=wn(N),F=ks(N),L=[];for(let X=0;X<u;X++){const z=X*Xr*2/u,q=1+.079*Ri(5*z+N*.6)+.092*t(),Q=I+F*Mr(z)*q;L.push([Q,1.28+N*-.045+(F*.91+1)*Ri(z)*q,-N])}if(h)for(let X=0;X<u;X++){const z=(X+1)%u;d(h[X],L[X],h[z]),d(L[X],L[z],h[z])}if(D===0||D===92)for(let X=0;X<u;X++)d(L[X],L[(X+1)%u],[I,1.4-N*.045,-N]);h=L}const m=new oe;m.setAttribute("position",new Zt(c,3)),m.setAttribute("color",new Zt(l,3)),m.computeVertexNormals(),e.add(new Qt(m,r));const p=new hi(23,46,72,154).rotateX(-Xr/2).translate(0,0,-19),x=p.attributes.position;for(let D=0;D<x.count;D++)x.setY(D,Jr(x.getX(D),-x.getZ(D)));p.computeVertexNormals();const f=new Ae({color:4608098,roughness:.48});f.onBeforeCompile=D=>{D.vertexShader=`varying vec3 groundPos;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=position;`),D.fragmentShader=`varying vec3 groundPos;
`+D.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=groundPos.xz;
   float stripe=sin(p.y*5.+p.x*2.+2.*sin(3.*p.x+p.y)+.55*sin(p.x*14.));
   diffuseColor.rgb*=.91+.15*stripe+.07*sin(p.x*27.+stripe)*sin(p.y*41.);
  `)},e.add(new Qt(p,f));const g=new wa,v=new ci(1,1,8),M=new xe(.86,1,1,6),_=new Ge(1,10,5,0,Xr*2,0,Xr/2);for(let D=0;D<640;D++){const N=t()*44-3,I=ks(N),F=wn(N)+(D%2?1:-1)*(I-.04-t()*.86),L=Jr(F,N),X=.14+t()**2*1.08;if(a(g,4741481,F,L,-N,X,X*1.21,X*.79,t()),D%2===0){const z=(t()-.5)*1.6,q=(.31+t()**3*2.36)*Math.min(1,I*.19);a(v,7235448,wn(N)+I*z,1.3-.045*N+(I*.91+1)*Math.sqrt(1-z*z)-q*.26,-N,q*.19,q,q*.19,Xr)}}const E=[];for(let D=0;D<23;D++){const N=.7+D*1.82,I=wn(N),F=ks(N),L=D%2?1:-1,X=I+L*(F-1.06),z=Jr(X,N),q=N<14?3597823:N<29?12680959:16758349;for(let Q=0;Q<8;Q++){const O=X+t()-.5,$=-N+t()-.5,Z=(.25+t()**2*1.7)*Math.min(1,F*.23),nt=Z*.159+.042,T=L*(.17+t()*.41);a(M,q,O,z+Z*.34,$,nt,Z*.84,nt,T),a(v,q,O-.546*Z*Ri(T),z+Z*.34+.546*Z*Mr(T),$,nt*.94,Z*.274,nt*.94,T,s)}if(D%3===0){const Q=new ls(q,23,9,1.62);Q.position.set(X-L*.84,z+1.38,-N),e.add(Q),E.push(Q)}for(let Q=0;Q<11;Q++){const O=I+L*(F-1.28-t()*.94),$=N+t()*1.47,Z=.11+t()*.27,nt=Jr(O,$);a(M,15517335,O,nt+Z*.48,-$,.031,Z,.031),a(_,D%3?6352860:16750937,O,nt+Z,-$,Z*.57,Z*.36,Z*.57,0,s)}}for(const[D,N]of n){const I=no(N);I.computeVertexNormals(),e.add(new Qt(I,D))}const w=new ls(16762234,8,8,1.58);e.add(w,new gh(12241404,7954552,.77));const C=new oe,S=[];for(let D=0;D<310;D++){const N=t()*42;S.push(wn(N)+ks(N)*(t()-.5)*1.64,t()*4-N*.045,-N)}C.setAttribute("position",new Zt(S,3));const b=new nh(C,new Hl({color:16772249,size:.038,transparent:!0,opacity:.85}));e.add(b);const G=Th();G.group.position.set(wn(37),Jr(wn(37),37),-37),G.group.scale.setScalar(1.39),e.add(G.group);const P=new ls(16755249,9,8);P.position.copy(G.group.position),P.position.y+=1.4,P.position.z+=.8,e.add(P);const H=[6,21].map((D,N)=>{const I=new Qt(new Fn(.322),new Ae({color:N?16742634:7929855,emissive:N?10103954:34961,metalness:.35,roughness:.26}));return I.position.set(wn(D),1,-D),I.scale.y=1.66,e.add(I),I});return{scene:e,torch:w,nodes:H,relic:G,lights:E,specks:b}}function Lx(i,t,e,n){let r,s=null,o=-1;const a=i.position;function c(h,m){r??=Dx(),s={pos:a.clone(),yaw:h,pitch:m},a.set(0,1.66,0),n(0,-.082),document.body.classList.add("below"),Vi("underground").hidden=!1,e("Follow the crystals into the mountain")}function l(){s&&(a.copy(s.pos),n(s.yaw,s.pitch),s=null,document.body.classList.remove("below"),Vi("underground").hidden=!0)}Vi("returnPit").onclick=l,Vi("claim").onclick=()=>{o<0||(o===2?(t.loot("vault",[[14,30],[17,1]]),e("30 gold coins · Crown of the deep")):(t.loot("gem"+o,[[15+o,1]]),e(o?"Violet geode found":"Glowstone found")),Vi("claim").hidden=!0,o=-1)};function u(h,m,p,x,f){const g=x*f/Math.max(1,pl(h,m)),v=Ne.clamp(-a.z+(h*Mr(p)-m*Ri(p))*g,-2.7,40.6),M=ks(v)-1.22,_=Ne.clamp(a.x+(h*Ri(p)+m*Mr(p))*g,wn(v)-M,wn(v)+M);pl(_-wn(37),v-37)>1.34&&(a.x=_,a.z=-v),a.y=Jr(a.x,-a.z)+1.64}function d(h,m,p){const{scene:x,lights:f,torch:g,nodes:v,relic:M,specks:_}=r;g.position.copy(a),g.position.y-=.24,f.forEach((C,S)=>C.intensity=22+3*Ri(m*1.7+S)),_.position.y=.25*Ri(.67*m);const E=-a.z;Vi("region").textContent=E<14?"Glowstone Hollow":E<29?"Violet Grotto":"Amber Vault",o=-1,v.forEach((C,S)=>{C.visible=!t.opened["gem"+S],C.rotation.y=m,C.position.y=1.24+.16*Mr(m*2)+C.position.z*.045,C.visible&&a.distanceTo(C.position)<2.89&&(o=S)});const w=!!t.opened.vault;!w&&pl(a.x-wn(37),E-37)<3.3&&(o=2),M.update(p,w),Vi("claim").hidden=o<0,Vi("claim").lastChild.textContent=o===2?"Open chest":"Collect gem",h.render(x,i)}return{enter:c,leave:l,move:u,render:d,active:()=>!!s}}const Ah={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Ch=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e?.length&&e.forEach(r=>{const s=Ch(r);n.appendChild(s)}),n},Ix=(i,t={})=>{const n={...Ah,...t};return Ch(["svg",n,i])};const Fx=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const Ru=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const Ux=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const Nx=i=>{const t=Ux(i);return t.charAt(0).toUpperCase()+t.slice(1)};const Ox=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Pu=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Du=(i,{nameAttr:t,icons:e,attrs:n})=>{const r=i.getAttribute(t);if(r==null)return;const s=Nx(r),o=e[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=Ox(i),c=Ru(a)||Ru(n)?{}:{"aria-hidden":"true"},l={...Ah,"data-lucide":r,...c,...n,...a},u=Pu(a),d=Pu(n),h=Fx("lucide",`lucide-${r}`,...u,...d);h&&Object.assign(l,{class:h});const m=Ix(o,l);return i.parentNode?.replaceChild(m,i)};const Bx=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];const zx=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const Gx=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const kx=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];const Vx=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];const Hx=[["path",{d:"M20 6 9 17l-5-5"}]];const Wx=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const Xx=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const qx=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];const Yx=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const Zx=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];const $x=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];const jx=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const Jx=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];const Kx=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];const Qx=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];const t1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const e1=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const n1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const i1=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const r1=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const s1=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];const o1=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const a1=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];const l1=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];const c1=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const u1=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];const h1=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const f1=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const d1=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const p1=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const m1=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];const Kl=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(o=>Du(o,{nameAttr:t,icons:i,attrs:e})),r&&Array.from(n.querySelectorAll("template")).forEach(a=>Kl({icons:i,nameAttr:t,attrs:e,root:a.content,inTemplates:r})),t==="data-lucide"){const o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>Du(a,{nameAttr:"icon-name",icons:i,attrs:e})))}};function g1(i,t){function a(p,x,f,g,v,M,_,E=0,w=0){i(p-8,x+1.95,f+25,g,v,M,_,w,0,E)}const c=new xe(1,1,.1,32).rotateX(Math.PI/2);function l(p,x,f,g,v){t(c,p-8,x+1.95,f+25,g,g,1,v)}const u=new ui(1,0);function d(p,x,f,g){for(let v=0;v<g;v++){const M=p+.68*Math.sin(v*4.62),_=x+.124*Math.cos(v*16),E=f+.128*Math.cos(v*8);t(u,M-8,_+1.95,E+25,.183,.164,.16,v%2?4748073:2840366),t(u,M-8,_+2.048,E+25.1,.084,.085,.089,[16733512,16746389,16766826,16775132][v%4])}}a(0,1.58,-2.31,5.9,3.26,.2,16770483),a(-2.435,1.58,2.31,1.03,3.26,.2,16770483),a(-.21,1.58,2.31,.74,3.26,.2,16770483),a(2.51,1.58,2.31,.88,3.26,.2,16770483),a(-1.25,2.873,2.31,1.36,.68,.2,16770483),a(1.12,.5,2.31,1.94,1.03,.2,16770483),a(1.12,2.89,2.31,1.94,.63,.2,16770483);for(const p of[-1,1]){const x=p*2.85;a(x,.445,0,.2,.98,4.62,16770483),a(x,2.85,0,.2,.73,4.62,16770483),a(x,1.71,0,.2,1.56,1.05,16770483);for(const f of[-1,1])a(x,1.71,f*1.99,.2,1.56,.5,16770483)}for(let p=0;p<3;p++)for(let x=0;x<11;x++)x>=2&&x<=4||a(-2.78+x*.552,.083+p*.215,2.427,.539,.205,.164,[8681832,11508604,7957341][(x+p*2)%3]);for(let p=0;p<22;p++)a(0,3.21+.116*p,0,5.95-p*.266,.13,4.77,16770483);function h(p,x,f,g,v,M,_,E){const w=Math.atan2(g,v),C=Math.hypot(g,v);for(const S of[-1,1]){a(p+S*v*.5,x-g*.5,f,C+.08,.195,M,5844512,-S*w);for(let b=0;b<_;b++){const G=(b+.5)/_;for(let P=0;P<E;P++){const H=new Lt(2967638).multiplyScalar(1.04+.26*Math.sin(b*73+P*53));a(p+S*(G*v+.087),x-g*G+.136,f+((P+.5)/E-.5)*M,C/_+.067,.092,M/E-.009,H,-S*(w-.095))}}a(p+S*v*.5,x-g*.5,f+M*.5+.052,C+.19,.201,.158,8605746,-S*w),a(p+S*v*.5,x-g*.5-.074,f+M*.5+.146,C+.13,.032,.048,16107398,-S*w)}a(p,x+.169,f,.294,.176,M+.16,2967638)}h(0,5.86,0,3.07,3.61,6.18,16,19);for(const p of[-1,1]){a(2.82*p,1.76,2.444,.17,3.08,.15,5844512),a(p*1.94,3.53,2.431,1.43,.147,.156,5844512,p*.68),a(2.97*p,1.55,-2.3,.14,3.1,.17,5844512);for(let x=0;x<2;x++){const f=-1.13+x*2.26;for(const g of[-1,1])a(2.87*p,1.71,f+g*.582,.35,1.6,.114,5844512),a(2.87*p,1.71+g*.733,f,.41,.128,1.29,5844512);a(2.87*p,1.71,f,.18,1.44,.054,8605746),a(2.87*p,1.71,f,.18,.057,1.1,8605746)}}a(0,3.08,2.45,5.9,.166,.205,5844512),l(0,4.17,2.448,.678,5844512),l(0,4.17,2.509,.567,16761171),a(0,4.17,2.576,.071,1.18,.082,5844512),a(0,4.17,2.576,1.18,.071,.082,5844512);const m=-1.25;for(let p=0;p<3;p++)a(m,.058+p*.098,3.49-p*.254,2.26,.144+p*.092,.514,10918017);for(const p of[-1,1])a(m+p*.932,1.425,3.193,.146,2.43,.149,5844512),a(m+p*.693,2.396,3.197,.756,.112,.126,8605746,-p*.72);a(m,2.632,3.17,2.32,.172,.172,5844512),a(m,2.92,2.95,2.61,.134,1.48,2967638,0,.348);for(const p of[-1,1])a(m+.69*p,1.436,2.37,.13,2.3,.45,5844512),a(1.12+p*.905,1.8,2.38,.14,1.64,.43,5844512),a(1.12,1.8+p*.75,2.38,1.942,.136,.51,5844512),a(1.12+p*.288,1.8,2.39,.054,1.42,.145,8605746),a(1.12,1.8+p*.222,2.39,1.822,.056,.145,8605746);a(m,2.534,2.37,1.49,.146,.43,5844512),a(m,.17,2.53,1.46,.33,.53,8605746);for(const p of[-.065,2.318])for(let x=0;x<8;x++)a(p,1.177+.18*x,2.543,.375,.169,.11,1400927,-.029);a(1.115,.924,2.667,2.25,.305,.494,8605746),d(1.12,1.158,2.822,31);for(const p of[-2.534,2.54]){d(p,.344,2.924,17);for(let x=0;x<14;x++){const f=p+.167*Math.sin(x*4.71);t(u,f-8,2.37+x*.184,27.575,.19,.169,.114,x%2?5731364:2774566),x%3===0&&t(u,f-8,2.42+x*.184,27.703,.097,.079,.093,15960461)}}for(let p=0;p<14;p++)a(1.74,3.436+p*.212,-.71,.784,.207,.832,p%2?10254180:8873559);a(1.74,6.405,-.71,.954,.226,.996,4799288)}function x1(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.lineCap="round";let e=942;const n=()=>(e=e*16807%2147483647)/2147483647;function r(s,o,a,c,l){const u=Math.sin(a)*c,d=-Math.cos(a)*c;if(t.strokeStyle=l===0?"#ecffee":l===1?"#b6d5bf":"#789784",t.lineWidth=[2.4,5,8,12][l],t.beginPath(),t.moveTo(s,o),t.lineTo(s+u,o+d),t.stroke(),!l)return;const h=l===3?34:l===2?19:11;for(let m=0;m<h;m++){const p=(m+n())/h,x=a+(m%2?1:-1)*(.38+.75*n())*(1-.32*p);r(s+u*p,o+d*p,x,c*(.34+n()*.18)*(1-.74*p),l-1)}}return r(192,506,0,488,3),new Wl(i)}function _1(i,t){const e=x1(),n=new _d({map:e,alphaTest:.3,side:2,alphaToCoverage:!0,vertexColors:!0}),s=matchMedia("(pointer:coarse)").matches?54:84,o=new oe,a=[],c=[],l=[],u=[];for(let p=0;p<=3;p++){const x=p/3;for(let f=-1;f<=1;f++){a.push(f*.53,.14*Math.sin(x*Math.PI)-.135*Math.abs(f)-.19*x,x);const g=.49+.51*x-.1*Math.abs(f);c.push(g,g,g),l.push(f*.5+.5,x);const v=p*3+f+1;p&&f>-1&&u.push(v-4,v-1,v,v-4,v,v-3)}}o.setAttribute("position",new Zt(a,3)),o.setAttribute("uv",new Zt(l,2)),o.setAttribute("color",new Zt(c,3)),o.setIndex(u),o.computeVertexNormals();const d=new Map;for(const p of t){const x=Math.floor(p.x/32)+","+Math.floor(p.z/32);d.has(x)||d.set(x,[]),d.get(x).push(p)}const h=new _e,m=new Lt;for(const p of d.values()){const x=new fs(o,n,p.length*s);let f=0;for(const{x:g,y:v,z:M,h:_,snow:E,phase:w}of p){const C=.205+.083*w;for(let S=0;S<s;S++){const b=S/s,G=S*2.4+w*21,P=C*_*(1-.89*b)*(.9+.17*Math.sin(G*7));h.position.set(g,v+_*(.22+.77*b),M),h.rotation.set(.22-.88*b+.24*Math.sin(G*2),G,.16*Math.cos(G),"YXZ"),h.scale.set(P*1.21,P*1.35,P),h.updateMatrix(),x.setMatrixAt(f,h.matrix),m.set(E&&Math.sin(G*12)>-.44?15135999:1323827),E||m.lerp(new Lt(4551781),b*b*.73),x.setColorAt(f++,m.multiplyScalar(.84+w*.42+.18*Math.cos(G)))}}x.castShadow=x.receiveShadow=!0,i.add(x)}}const{sin:Se,cos:kn,abs:sn,hypot:qi,max:Ki,min:Dl,PI:Yi}=Math,Kt=(i,t=0,e=1)=>Dl(e,Ki(t,i)),hn=i=>i-176*Math.floor((i+88)/176);let ha=2133;const kt=()=>(ha=ha*16807%2147483647)/2147483647,Ll=i=>-5+3*Se((i-33)*.24),Rh=(i,t)=>qi((i-12)/24,t/32)-1+.044*Se(.41*i+.22*t)+.037*Se(.65*t);function Xt(i,t){i=hn(i),t=hn(t);const e=Rh(i,t),n=qi(i,t),r=Se(i*.19+t*.09)+.65*kn(t*.27)+.32*Se(.56*i-.33*t),s=Kt((t-27)/16)*Kt((i+23)/16)*Kt((19-i)/17);let o=Dl(2.2+r*.7,e*10)+s*3.2+Ki(0,-t-33)*.36+Ki(0,n-57)*.23;o+=Kt((i-39)/10)*1.4*Se(.32*t+.09*i),o+=Kt((-i-24)/16)*1.8*kn(.28*i+.17*t);const a=Kt((qi(i+8,t-25)-5)/4),c=Ki(o*a+1.95*(1-a),Dl(.85,e*8)),l=Ne.smoothstep(Ki(sn(i),sn(t)),70,88);if(!l)return c;const u=i*Yi/88,d=t*Yi/88;return c*(1-l)+l*(6+1.6*Se(4*u+3*d)+1.1*kn(6*d-u)+.55*Se(8*u-7*d))}const Pn=(i,t)=>t<-33+4*Se(i*.17)?3:i>39+3*Se(t*.21)?2:i<-25+3*kn(t*.19)?1:0,ai=[["Amber Fields",0,42,0],["Emerald Jungle",-44,16,.5],["Sunstone Desert",54,21,-.18],["Frostpeak",5,-42,3.03],["Glasswater Lake",12,10,0],["Cottage porch",-9.25,29.72,0]];function v1(i,t,e){if(e<.43)return e<-.9?1608597:14929812;const n=Pn(i,t);return n?[0,5608263,15314016,14939647][n]:t>21&&sn(i-Ll(t))<1.22+.25*Se(2*t)?14394460:Se(.38*i+.3*t)+Se(t*.8-i*.16)>.5?11713860:9549369}const li=[];ai.push(["Horizon Pass",81,0,Yi/2]);function M1(i,t){const e=[],n=O=>Ex(new Ae({vertexColors:!0,roughness:1,side:2}),O,t),r=n("props"),s=new Map,o=new ln,a=new ui(1,2),c=new Fn(1),l=new xe(.58,1,1,12).toNonIndexed(),u=a.attributes.position;for(let O=0;O<u.count;O++){const $=u.getX(O),Z=u.getY(O),nt=u.getZ(O),T=1+.105*Se(4*$+Z)*kn(3*nt-Z)+.05*kn(Z*7+nt);u.setXYZ(O,$*T,Z*T,nt*T)}function d(O,$,Z,nt,T,V,J,ut,mt=0,_t=0,ht=0){const dt=O.index?O.toNonIndexed():O.clone();dt.deleteAttribute("uv"),dt.scale(T,V,J).rotateX(mt).rotateZ(ht).rotateY(_t).translate($,Z,nt);const tt=new Lt(ut),ot=new Float32Array(dt.attributes.position.count*3);for(let pt=0;pt<ot.length;pt+=3)tt.toArray(ot,pt);dt.setAttribute("color",new Le(ot,3));const at=Math.floor($/24)+","+Math.floor(nt/24);s.has(at)||s.set(at,[]),s.get(at).push(dt)}const h=(...O)=>d(o,...O),m=(...O)=>d(a,...O),p=[],x=[],f=new Lt;function g(O,$,Z,nt,T=1){p.push(...O,...$,...Z),f.set(nt).multiplyScalar(T);for(let V=0;V<3;V++)x.push(f.r,f.g,f.b)}const v=new hi(176,176,264,264).rotateX(-Yi/2),M=v.attributes.position;for(let O=0;O<M.count;O++)M.setY(O,Xt(M.getX(O),M.getZ(O)));yx(v),v.computeVertexNormals(),v.setAttribute("color",new Le(new Float32Array(M.count*3).fill(1),3));const _=L(v,n("terrain")),E=[_.clone(),_.clone(),_.clone()];E.forEach(O=>{O.castShadow=!1,i.add(O)});for(let O=0;O<30976*2;O++)kt();for(let O=0;O<51;O++){const $=O*2.4,Z=84+kt()*38,nt=Se($)*Z,T=kn($)*Z,V=15+kt()*26+(T<-55?9:0),J=20+kt()*24;let ut;const mt=Array.from({length:17},()=>.64+kt()*.52);for(let _t=0;_t<6;_t++){const ht=mt.map((dt,tt)=>{const ot=tt*2*Yi/17,at=_t/5,pt=J*dt*(1-at)**1.37,U=nt+kn(ot)*pt+13*at*Se($*8),wt=T+Se(ot)*pt,Mt=Ki(1,73/qi(U,wt));return[U*Mt,V*at+(_t&&_t<5?kt()*11-6:2*Se($*7)*at),wt*Mt]});if(ut)for(let dt=0;dt<17;dt++){const tt=(dt+1)%17;for(const ot of[[ut[dt],ht[dt],ut[tt]],[ut[tt],ht[dt],ht[tt]]]){let pt=function(y,k){const et=(y[0]+k[0])*.5,ct=(y[1]+k[1])*.5,it=(y[2]+k[2])*.5;return[et,ct+2.14*Se(et*4.3+it*.81+ct)*kn(it*1.35),it]};var Q=pt;const at=nt>50&&T>-45?11689790:5728121;kt();const[U,wt,Mt]=ot,Y=pt(U,wt),B=pt(wt,Mt),A=pt(Mt,U);for(const y of[[U,Y,A],[wt,B,Y],[Mt,A,B],[Y,B,A]])g(...y,at)}}ut=ht}}const w=new oe;w.setAttribute("position",new Zt(p,3)),w.setAttribute("color",new Zt(x,3)),p.length=x.length=0;const C=Tx(w);C.computeVertexNormals();const S=L(C,n("cliff"));S.castShadow=!1;const b=new xe(.055,1,1,10).toNonIndexed();function G(O,$,Z,nt,T){if(T&&sn(O-6)<3.6&&Z>-42&&Z<-30){for(let V=0;V<8;V++)kt();return}d(b,O,$+.446*nt,Z,nt*.024,nt*1.07,nt*.024,5453349),e.push({x:O,y:$,z:Z,h:nt,snow:T,phase:kt()});for(let V=1;V<(T?8:4);V++)kt();li.push([O,Z,nt*.04])}const P=new oe,H=[];for(let O=0;O<12;O++){const $=O/12,Z=(O+1)/12,nt=(T,V)=>[V*.34*Ki(0,Se(Yi*(.09+.86*T)))**.64,.53*Se(T*Yi)-T*.45-sn(V)*.21,T*2];for(const T of[-1,1]){const V=nt($,0),J=nt(Z,0),ut=nt($+.077,T),mt=nt(Z+.046,T);H.push(...V,...ut,...J,...J,...ut,...mt)}}P.setAttribute("position",new Zt(H,3)),P.computeVertexNormals();const D=new Xl(.5,1,4,12).toNonIndexed();function N(O,$,Z,nt){d(l,O,$+nt*.46,Z,.25,nt*1.11,.25,6636594,0,0,.09);for(let T=0;T<10;T++){const V=T*2.4;d(P,O-nt*.09,$+nt,Z,2.14,1.74,1.92,T%2?1344330:6991673,kt()-.54,V)}li.push([O,Z,.22])}for(let O=0;O<1100;O++){const $=kt()*144-72,Z=kt()*144-72,nt=Xt($,Z),T=Pn($,Z);if(!(nt<.55||!T&&Z>17&&$>-15&&$<17&&Z<48||ai.some(([,V,J])=>qi($-V,Z-J)<3)))if(T===2){if(kt()<.72)continue;const V=1+kt()*3;d(D,$,nt+V*.43,Z,.47,V*.59,.47,4228178);for(const J of[-1,1]){const ut=nt+V*(.32+kt()*.25);d(D,$+J*.26,ut,Z,.24,.35,.23,3568964,0,0,J*1.42),d(D,$+J*.51,ut+.29,Z,.255,.42,.255,5345360)}}else T===1?N($,nt,Z,4+kt()*7):kt()<.72&&G($,nt-.22,Z,3+kt()*9,T===3)}for(const[O,$,Z]of[[-9,34,12],[-12,33,9],[-13,27,13],[-3,21,8],[-5,19,11],[10,35,11],[13,36,8],[6,33,6]])G(O,Xt(O,$)-.3,$,Z);for(let O=0;O<680;O++){const $=kt()*6.28,Z=.89+kt()*.24,nt=O<210?12+24*Z*kn($):kt()*136-68,T=O<210?32*Z*Se($):kt()*136-68,V=Xt(nt,T);if(V<-1.1||T>21&&sn(nt-Ll(T))<2||qi(nt+8,T-25)<6)continue;const J=Pn(nt,T),ut=.15+kt()**3*(J===2?4:1.55),mt=J===2?12149814:J===3?12243933:kt()<.5?6780025:8950154,_t=kt()*.4,ht=kt();ai.some(([,dt,tt])=>qi(nt-dt,T-tt)<ut+3)||(m(nt,V,T,ut,ut*(J===2?2:.78),ut*.83,mt,_t,ht),ut>1&&li.push([nt,T,ut*(J===2?1.04:.84)]))}g1(h,d);for(let O=0;O<8;O++){const $=-1.65+.24*O,Z=29+O*.99,nt=Xt($,Z);if(h($,nt+.47,Z,.15,1.23,.15,7356710,0,0,.07*Se(O)),O<7)for(const T of[.39,.81])h($+.12,(nt+Xt($+.24,Z+.99))/2+T,Z+.49,.12,.12,1.12,9851948,Math.atan(nt-Xt($+.24,Z+.99)),.24)}const I=no(Array.from({length:7},(O,$)=>new Fn(1).scale(.395,.22,.58).rotateX(-.34).translate(0,.18,.55).rotateY($*Yi*2/7)));for(let O=0;O<22500;O++){const $=O<7800,Z=$?kt()*22-11:kt()*124-62,nt=$?28+kt()*18:kt()*116-58,T=Xt(Z,nt),V=Pn(Z,nt);if(T<.42||V>=2||qi(Z+8,nt-25)<4)continue;if(nt>21&&sn(Z-Ll(nt))<1.25){kt()<.09&&m(Z,T,nt,.09,.048,.075,11237702);continue}const J=.12+kt()*.38,ut=[6447929,10262590,12225852,3428934][O%4];for(let mt=-1;mt<=1;mt++){const _t=Z+mt*.086;g([_t-.025,T-.08,nt],[_t+mt*.16,T+J*kt()+.09,nt-.06],[_t+.025,T-.08,nt],ut)}if(kt()<.055){const mt=[14979360,16772034,14235425,8936341][Math.floor(kt()*4)];for(let _t=0;_t<3;_t++){const ht=Z+kt()*.45,dt=J+kt()*.24;g([ht-.018,T,nt],[ht,T+dt,nt+.12],[ht+.018,T,nt],4747299),d(I,ht,T+dt,nt+.12,.083,.083,.083,mt,.4,_t),d(c,ht,T+dt+.014,nt+.12,.034,.032,.034,16758831)}}}for(let O=0;O<540;O++){const $=kt()*44-10,Z=kt()*58-29,nt=Xt($,Z);if(nt>-1.5)continue;const T=.18+kt()**3*1.25;m($,nt,Z,T,T*.82,T*.7,4614249,.1,kt());for(let V=0;V<6;V++){const J=$+kt()*1.6-.8,ut=.4+kt()*1.6;g([J-.09,nt-.18,Z],[J+Se(V)*.34,nt+ut,Z+.1],[J+.09,nt-.18,Z],V%2?3839828:8698434)}}for(let O=0;O<480;O++){const $=-30-kt()*34,Z=kt()*87-32,nt=Xt($,Z);for(let T=0;T<7;T++){const V=T*2.4,J=.35+kt()*.76;d(c,$+Se(V)*J*.61,nt+J*.43,Z+kn(V)*J*.61,.27,.1,J,T%2?1275460:6338606,-.64,V)}}const F=new oe;F.setAttribute("position",new Zt(p,3)),F.setAttribute("color",new Zt(x,3));function L(O,$=r){O.attributes.normal||O.computeVertexNormals();const Z=new Qt(O,$);return Z.castShadow=Z.receiveShadow=!0,i.add(Z),Z}L(F);const X=i.children.length,z=ha;for(let O=0;O<440;O++){const $=kt()*169-84.5,Z=(72+kt()*12.5)*(kt()<.5?-1:1),nt=O%2?$:Z,T=O%2?Z:$,V=Xt(nt,T),J=Pn(nt,T);sn(nt)>72&&sn(T)<3.5||(J===2?d(D,nt,V+.94,T,.42,1.35,.42,4419667):J===1&&O%3===0?N(nt,V,T,4+kt()*4):kt()<.73?G(nt,V-.2,T,3+kt()*5,J===3):d(c,nt,V+.17,T,.7,.9,.51,6905944))}ha=z,_1(i,e);for(const O of s.values())L(no(O));const q=i.children.slice(X).map(O=>{O.isInstancedMesh?O.computeBoundingSphere():O.geometry.computeBoundingSphere();const{center:$}=O.isInstancedMesh?O.boundingSphere:O.geometry.boundingSphere;return{m:O,x:$.x,z:$.z}});return O=>{const{x:$,z:Z}=O,nt=Ki(sn($),sn(Z)),T=Ne.smoothstep(nt,46,83),V=176*Math.sign($),J=176*Math.sign(Z),[ut,mt,_t]=E;ut.visible=sn($)>32,mt.visible=sn(Z)>32,_t.visible=ut.visible&&mt.visible,ut.position.x=V,mt.position.z=J,_t.position.set(V,0,J),S.position.set($*T,0,Z*T);for(const ht of q){const dt=ht.x-$,tt=ht.z-Z;ht.m.position.set(sn($)>54?hn(dt)-dt:0,0,sn(Z)>54?hn(tt)-tt:0)}return T}}const{sin:yn,cos:fr,hypot:Fs,abs:dr,PI:qr}=Math,Qn=i=>document.getElementById(i),y1={0:"Stone",8:"Earthworm",9:"Copper ore",10:"Iron ore",11:"Ammonite fossil",12:"Quartz crystal",13:"Fossil tooth"},S1=["Topsoil","Clay","Sandstone","Shale","Bedrock"];function b1(i,t,e,n,r,s,o){const a=t.position,c=new W;let l=[],u=!1,d=0,h=0,m=0,p=-10,x=null,f=!1;function g(ht,dt){return Math.max(dr(ht),dr(dt))>84||Xt(ht,dt)<.78||dr(ht+8)<4.05&&dr(dt-25)<4.79||dt>27&&dt<38&&dr(ht+1.65-.24*(dt-29))<.88||l.some(tt=>Fs(tt.x-ht,tt.z-dt)<1.86)?!0:li.some(([tt,ot,at])=>dr(ht-tt)<at+.62&&Fs(ht-tt,dt-ot)<at+.62)}const v=bx(Xt,e.soil,g),M=(ht,dt)=>Xt(ht,dt)-ue(ht,dt),_=!e.soil.caches,E=e.soil.caches??=[];if(_)for(const[ht,dt]of Object.entries(e.soil.edits).sort((tt,ot)=>ot[1]-tt[1])){if(dt<3.6)break;const tt=ht%265*2/3-88,ot=Math.floor(ht/265)*2/3-88;E.some(at=>Fs(at.x-tt,at.z-ot)<4.5)||E.push({x:tt,z:ot})}const w=Th();i.add(w.group);let C=null,S=0;function b(){E.some(ht=>Fs(ht.x-h,ht.z-m)<4.5)||E.push({x:h,z:m})}Qn("treasure").onclick=()=>{!C||e.opened[C]||(e.loot(C,[[14,8],[18,1]]),n("8 gold coins · Trilobite fossil"),Qn("treasure").hidden=!0)};function G(ht){C=null;let dt=6.4;for(let tt=0;tt<E.length;tt++){const ot=E[tt],at=Fs(a.x-ot.x,a.z-ot.z);at>=dt||ue(ot.x,ot.z)<3.57||(dt=at,C="cache"+tt,w.group.position.set(ot.x,M(ot.x,ot.z)+.05,ot.z))}w.group.visible=!!C,w.update(Math.max(0,d-S),!!e.opened[C],C),S=d,Qn("treasure").hidden=!ht||!C||!!e.opened[C]||!!x,Qn("descend").hidden=!ht||!!x||Math.max(ue(a.x,a.z),ue(h,m))<5.7}const P=new oe().setAttribute("position",new Le(new Float32Array(291),3)),H=new Vl(P,new Ea({color:16765047,transparent:!0,opacity:.89}));H.frustumCulled=!1,i.add(H);const D=new Ee;i.add(D);function N(ht,dt,tt,ot,at=0){const pt=new Qt(dt,new Ae({color:tt,side:2,roughness:.66}));return pt.position.set(0,ot,at),ht.add(pt),pt}N(D,new xe(.025,.023,.86,9),10643001,0),N(D,new xe(.042,.032,.137,10),4476506,-.385);const I=new uh;I.moveTo(-.142,0),I.lineTo(-.129,-.188),I.quadraticCurveTo(-.104,-.271,0,-.319),I.quadraticCurveTo(.104,-.271,.129,-.188),I.lineTo(.142,0),I.closePath(),N(D,new $l(I,{depth:.009,bevelSize:.005,bevelThickness:.006,bevelSegments:2}),10464690,-.433),N(D,new ln(.278,.027,.039),3688785,-.441);const F=new fs(new ui(1,0),new Ae({color:9981996}),29);F.frustumCulled=!1,i.add(F);const L=new _e,X=new W,z=new Map;for(const ht of[0,8,9,10,11,12,13]){const dt=new Ee;if(ht===11||ht===8){const tt=[];for(let ot=0;ot<=48;ot++){const at=ot*.29,pt=.016+ot*.0041;tt.push(ht===11?new W(fr(at)*pt,yn(at)*pt,0):new W(ot*.009-.21,yn(at*.64)*.052,0))}N(dt,new Ta(new Zl(tt),64,ht===11?.042:.026,9,!1),ht===11?16768150:16291201,0),ht===11&&N(dt,new xe(.223,.214,.063,28).rotateX(qr/2),8608055,0,-.041)}else if(ht===13)N(dt,new ci(.117,.338,10).rotateZ(qr),16772027,0),N(dt,new ln(.27,.081,.165),7754300,.161);else if(ht===12)for(let tt=-1;tt<=1;tt++){const ot=N(dt,new Fn(.116),10415871,0);ot.scale.y=2.13,ot.position.x=tt*.09,ot.rotation.z=-tt*.46}else if(N(dt,new wa(.174),7431771,0),ht)for(let tt=0;tt<9;tt++){const ot=N(dt,new ui(.061),ht===9?16090934:10134717,.119*yn(tt*2),.128*fr(tt*2));ot.position.x=.104*yn(tt*5)}i.add(dt),dt.visible=!1,z.set(ht,dt)}let q=null,Q=3.05,O=null;function $(ht=!1){if(!f||x)return;u||(u=!0);const dt=M(h,m);ue(h,m)>=3.6&&b();const{changed:tt,fresh:ot,level:at}=v(h,m,ht);if(!tt){ut=null,n(ht?"Already filled":"Bedrock · move to widen the pit");return}if(O=-Kt(Math.atan2(a.y-M(h,m),Q),.46,1.42),o(O),X.set(h,dt,m),p=d,s.shadowMap.needsUpdate=!0,q=null,ot){const pt=Math.abs(Math.floor(h/3)*17+Math.floor(m/3)*5);if(at===2&&pt%3===0){q=0;for(let U=0;U<12;U++){const wt=U*2.4,Mt=h+2.94*yn(wt),Y=m+2.94*fr(wt);if(!g(Mt,Y)&&ue(Mt,Y)<.16){r.burrow(Mt,Y),q=null,n("A rabbit bolted from its burrow!");break}}}else q=[0,8,pt%2?0:8,9,11,10,12,pt%2?9:11,13][Math.min(8,at)],n("+1 · "+y1[q])}ue(h,m)>=3.6&&b(),e.dug(q)}let Z=null;function nt(){if(ue(a.x,a.z)<.32||x)return;if(Z&&ue(Z.x,Z.z)<.05&&Z.distanceTo(a)<13&&!g(Z.x,Z.z)){x={start:a.clone(),end:Z.clone(),at:d},o(-.48),J();return}const ht=Math.atan2(c.x,c.z);for(let dt=1;dt<=20;dt+=.45)for(let tt=0;tt<24;tt++){const ot=ht+tt*(tt%2?1:-1)*qr/24,at=a.x+yn(ot)*dt,pt=a.z+fr(ot)*dt;if(!g(at,pt)&&ue(at,pt)<.05){x={start:a.clone(),end:new W(at,M(at,pt)+1.72,pt),at:d},o(-.31),J();return}}n("Fill beneath your feet to climb up")}function T(){if(!x)return!1;const ht=Kt((d-x.at)/1.3);return a.lerpVectors(x.start,x.end,Ne.smoothstep(ht,.45,1)),a.y=V(x.start.y,x.end.y,ht),ht>=1&&(x=null),!0}function V(ht,dt,tt){const ot=Math.max(ht,dt)+.86;return ht+(ot-ht)*Ne.smoothstep(tt,0,.55)-(ot-dt)*Ne.smoothstep(tt,.78,1)}function J(){u=!1,ut=null,O=null}let ut=null;const mt=Qn("dig");mt.onpointerdown=ht=>{ht.button===0&&(mt.setPointerCapture(ht.pointerId),ut=d+.58,$())},mt.onlostpointercapture=()=>ut=null,mt.onclick=ht=>{ht.detail===0&&$()},Qn("fill").onclick=()=>$(!0),Qn("finish").onclick=J,Qn("climb").onclick=nt,addEventListener("keydown",ht=>{ht.repeat||(ht.code==="KeyF"&&!mt.hidden&&!document.body.classList.contains("below")&&(ut=d+.58,$()),ht.code==="Escape"&&J())}),addEventListener("keyup",ht=>{ht.code==="KeyF"&&(ut=null)}),addEventListener("blur",()=>ut=null);function _t(ht,dt,tt,ot){d=ht,l=tt,t.getWorldDirection(c);const at=Math.atan2(c.x,-c.z);O!==null&&dr(O-t.rotation.x)>.015&&(O=null),O===null&&(Q=Kt(3.05+Math.min(0,t.rotation.x+.68)*3.88,.03,3.05)),h=a.x+yn(at)*Q,m=a.z-fr(at)*Q,f=dt&&!x&&!g(h,m);const pt=ue(h,m),U=ue(a.x,a.z);if(!x&&dt&&U<.01&&!g(a.x,a.z)&&(Z=a.clone(),Z.y=Xt(a.x,a.z)+1.72),!dt&&!x&&U<.08&&J(),ut!==null&&d>=ut&&(ut=d+.36,f&&$()),G(dt),ot("dig",f,u?"Scoop":"Dig"),ot("fill",f&&pt>.02,"Fill in"),ot("climb",U>.32&&!x,"Climb out"),ot("finish",u,"Done"),Qn("soil").hidden=!u,Qn("soil").textContent=f?S1[pt<.61?0:pt<1.9?1:pt<3.3?2:pt<4.85?3:4]+" · "+pt.toFixed(1)+" m  /  6 m":"Aim at open ground",H.visible=u&&f,H.visible){const Y=P.attributes.position;for(let B=0;B<=96;B++){const A=h+.98*fr(B*qr/48),y=m+.98*yn(B*qr/48);Y.setXYZ(B,A,M(A,y)+.065,y)}Y.needsUpdate=!0}const wt=d-p,Mt=yn(qr*Kt(wt/.42));if(D.visible=u,D.position.set(Math.min(.52,.341*t.aspect),-.445+Mt*.08,-.608-Mt*.142).applyQuaternion(t.quaternion).add(a),D.quaternion.copy(t.quaternion),D.rotateX(2.24-Mt*.35),D.rotateZ(-.31),D.rotateY(.27),F.visible=wt<.83,F.visible){for(let Y=0;Y<F.count;Y++){const B=Y*2.4,A=.418+wt*(.71+Y%5*.41);L.position.copy(X),L.position.x+=A*yn(B),L.position.z+=A*fr(B),L.position.y+=wt*(1.6+Y%6*.45)-5.2*wt*wt,L.rotation.set(B,wt*8,B+wt*4),L.scale.setScalar((.032+.019*(Y%4))*(1-wt/.83)),L.updateMatrix(),F.setMatrixAt(Y,L.matrix)}F.instanceMatrix.needsUpdate=!0}for(const[Y,B]of z)B.visible=Y===q&&wt<1.55,B.visible&&(B.position.set(-.135,.092+.036*yn(wt*4),-1.27).applyQuaternion(t.quaternion).add(a),B.quaternion.copy(t.quaternion),B.rotateY(.73*yn(wt*5)),B.scale.setScalar(Math.min(1,wt*7,(1.55-wt)*4)*.68));return u||!!x||f&&pt>.02}return{update:_t,move:T,reset(){J(),Z=null,x=null,p=-10},active:()=>u}}const pr=i=>document.getElementById(i),gl=["Stones","Twigs","Acorns","Wildflowers","Rainbow trout","Yellow perch","Lake char","Moon carp","Earthworms","Copper ore","Iron ore","Ammonites","Quartz crystals","Fossil teeth","Gold coins","Glowstone","Violet geodes","Crown of the deep","Trilobites"],Go=[12172480,12878913,11494962,16741522],Lu="wildreach.pack.1";function E1(i,t,e){let n;try{n=JSON.parse(localStorage.getItem(Lu))}catch{}for(n?.items||(n={items:[10,5,0,0,0,0,0,0],taken:{},best:[0,0,0,0],sites:[]});n.items.length<gl.length;)n.items.push(0);n.dig??={edits:{},found:{}},n.opened??={};const r=n.trail??={planes:[],boats:[],food:[0,0],until:0},s=()=>r.until>Date.now(),o=()=>n.sites.filter(F=>F.lantern).length>=4;function a(F,L){if(!n.opened[F]){for(const[X,z]of L)n.items[X]+=z;n.opened[F]=!0,l()}}let c=!0;function l(){try{localStorage.setItem(Lu,JSON.stringify(n))}catch{c=!1}u()}function u(){pr("packItems").innerHTML=gl.map((F,L)=>(L===4?"<h3>Fish · personal best</h3>":L===8?"<h3>Excavation finds</h3>":L===14?"<h3>Treasure</h3>":"")+'<div class="packRow"><span>'+F+"</span><small>"+(n.best[L-4]?n.best[L-4]+" cm":"")+"</small><b>"+n.items[L]+"</b></div>").join(""),pr("saveStatus").textContent=c?"Saved in this browser":"Session only · storage unavailable",pr("total").textContent=n.items.reduce((F,L)=>F+L,0)}function d(F,L){n.items[F+4]++,n.best[F]=Math.max(L,n.best[F]),l(),e(gl[F+4]+" · "+L+" cm")}function h(F,L){return n.items[0]<F||n.items[1]<L?(e("Need "+F+(F===1?" stone":" stones")+(L?" and "+L+" twigs":"")),!1):(n.items[0]-=F,n.items[1]-=L,!0)}function m(F){n.items[0]+=F.kind==="cairn"?F.stack:2}function p(F){n.sites=F.map(({x:L,y:X,z,kind:q,stack:Q,lit:O,lantern:$,fallen:Z,planted:nt,harvest:T})=>({x:L,y:X,z,kind:q,stack:Q,lit:O,lantern:$,fallen:Z,planted:nt,harvest:T})),l()}const x=[],f=new _e,g=new fs(new ui(1,1),new Ae,10500);g.frustumCulled=!1,i.add(g);const v=new Qt(new Fn(.086),new an({color:16768121}));i.add(v);const M=new se().makeScale(0,0,0);let _=91245,E=0,w;const C=()=>(_=_*16807%2147483647)/2147483647;function S(F,L,X){const z=Xt(F,L);if(z<.42||Math.abs(F+8)<4.1&&Math.abs(L-25)<5||li.some(([O,$,Z])=>Math.hypot(F-O,L-$)<Z+.44))return;const q={x:F,y:z,z:L,type:X,index:x.length,parts:[]};x.push(q);function Q(O,$,Z,nt,T,V,J,ut=0,mt=0){f.position.set(F+O,z+$,L+Z),f.scale.set(nt,T,V),f.rotation.set(0,mt,ut,"YXZ"),f.updateMatrix(),g.setColorAt(E,new Lt(J)),q.parts.push([E++,f.matrix.clone()])}if(X===0)Q(0,.107,0,.287,.162,.192,Go[0],.13),Q(.162,.062,.133,.155,.103,.147,8616566);else if(X===1)for(let O=0;O<3;O++)Q(0,.081+O*.028,O*.064,.487,.035,.035,O===1?8999989:Go[1],.08,O*.42);else if(X===2)for(let O=0;O<2;O++)Q(O*.18,.12,0,.096,.143,.103,Go[2],.37),Q(O*.18-.034,.203,0,.109,.068,.113,5519651,.37);else{Q(0,.306,0,.024,.36,.024,4227368);for(let O=0;O<6;O++)Q(.091*Math.cos(O*1.047),.624,.091*Math.sin(O*1.047),.093,.054,.083,Go[3]);Q(0,.658,0,.074,.067,.079,16764466)}}for(const F of[[-2.6,39.4,0],[-3.66,37,1],[-5.2,34.1,2],[-1.75,35.7,3],[3,42,1]])S(...F);for(let F=0;F<1030;F++){const L=C()*6.283,X=Math.sqrt(C())*68,z=Math.sin(L)*X,q=Math.cos(L)*X,Q=Pn(z,q),O=C();S(z,q,Q===2?0:Q===3?O<.62?0:1:Math.floor(O*4))}for(let F=0;F<740;F++){const L=C()*168-84,X=C()*168-84;Math.hypot(L,X)>68&&S(L,X,Math.floor(C()*4))}g.count=E;function b(F){const L=n.taken[F.index]>Date.now()||ue(F.x,F.z)>.05;if(F.missing!==L){F.missing=L;for(const[X,z]of F.parts)g.setMatrixAt(X,L?M:z);g.instanceMatrix.needsUpdate=!0}}x.forEach(b);let G=0;const P=["stones","twigs","acorn","wildflower"];function H(F){const L=[0,0,0,0];for(const X of F){if(X.missing)continue;const z=X.type<2?3:1;n.items[X.type]+=z,L[X.type]+=z,n.taken[X.index]=Date.now()+18e4,b(X)}L.some(Boolean)&&(e(L.map((X,z)=>X?"+"+X+" "+P[z]+(z===2&&X>1?"s":""):"").filter(Boolean).join(" · ")),l())}function D(F,L,X=!1){w=null;const z=[],q=t.position,Q=Date.now();let O=3.65;const $=new W;t.getWorldDirection($);for(const Z of x){if(Q>G&&Z.missing&&b(Z),Z.missing||Math.abs(Z.x-q.x)>Math.max(O,1.05))continue;const nt=Z.x-q.x,T=Z.z-q.z,V=Math.hypot(nt,T);if(X&&Z.type!==3&&V<1.05&&Math.abs(q.y-1.72-Z.y)<.65){z.push(Z);continue}L&&V<O&&(V<1.3||nt*$.x+T*$.z>.49*V)&&(w=Z,O=V)}if(z.length&&H(z),Q>G&&(G=Q+2e3),v.visible=!!w,w){const{x:Z,y:nt,z:T,type:V}=w;v.position.set(Z,nt+(V===3?.94:.64)+.061*Math.sin(F*3),T),v.rotation.y=F*2,v.scale.set(.69,1.34,.69),pr("gather").lastChild.textContent=V===3?"Pick flower":"Pick up "+P[V]}pr("gather").hidden=!w}pr("gather").onclick=()=>{w&&(H([w]),w=null,v.visible=!1,pr("gather").hidden=!0)},u();function N(F){F!==null&&n.items[F]++,x.forEach(b),l()}function I(){return n.items[8]?(n.items[8]--,l(),!0):!1}return{trail:r,save:l,fed:s,complete:o,opened:n.opened,loot:a,dug:N,bait:I,soil:n.dig,items:n.items,update:D,catchFish:d,spend:h,reclaim:m,commit:p,initial:n.sites}}const{sin:Zi,cos:ko,atan2:Iu,hypot:w1}=Math;function xs(i,t,e,n){return(.028+.045*n)*(Zi(i*2+e)+Zi(t*2.6+e*1.4)+.3*Zi(t*5+i*3-e))}const Il=Array.from({length:8},()=>new W(0,0,-50));let T1=0;function yr(i,t,e){Il[T1++%Il.length].set(i,t,e)}function A1(){const i=[],t=[];function e(r,s,o,a){i.push(...r,...s,...o);for(let c=0;c<3;c++)t.push(a,a,a)}for(const r of[-1,1]){const s=[r*.67,.36,0],o=[r*.36,-.048,0],a=[0,.55,0];for(const c of[-1,1]){const l=[0,.195,.235*c],u=[0,-.046,.135*c],d=[r*.32,.115,0];e(s,l,o,r===c?.95:.78),e(l,o,u,.66),e(a,d,[0,.11,.106*c],r>0?1:.72),e(d,o,s,.46)}}const n=new oe;return n.setAttribute("position",new Zt(i,3)),n.setAttribute("color",new Zt(t,3)),n.computeVertexNormals(),n}function C1(i,t){const e=document.querySelector("#toast"),n=[],r=[],s=A1(),o=new ui(.105,1),a=new Ae({color:5852231}),c=[16774874,16742750,16766049,8774399,16172529].map(D=>new Ae({color:D,vertexColors:!0,side:2}));let l=0,u=0,d=0,h;const m=t.position;let p,x=0;function f({x:D,z:N,dx:I,dz:F,angle:L,color:X,born:z}){const q=c[X].clone();q.transparent=!0;const Q=new Qt(s,q);Q.position.set(D,0,N),Q.rotation.order="YXZ",Q.rotation.y=L,i.add(Q),n.push({boat:Q,dx:I,dz:F,born:z,color:X})}function g(){p.trail.boats=n.map(({boat:D,dx:N,dz:I,born:F,color:L})=>({x:D.position.x,z:D.position.z,angle:D.rotation.y,dx:N,dz:I,born:F,color:L})),p.save()}function v(D){p=D;for(const N of p.trail.boats)Date.now()-N.born<75e3&&f(N);n.length!==p.trail.boats.length&&g(),addEventListener("pagehide",()=>{n.length&&g()})}function M(D){if(m.y<.12||D.y>.36)return null;const N=Iu(D.x,D.z),I=Zi(N),F=ko(N),L=X=>Xt(m.x+I*X,m.z+F*X)<-.55;for(let X=Math.max(2.4,m.y*1.45);X<=10;X+=.4){if(!L(X)||!L(X+.7))continue;const z=X+.7;if(Math.abs(Math.atan2(m.y,z)+Math.asin(D.y))>t.fov*.0085)return null;for(let q=.4;q<z;q+=.4)if(Xt(m.x+I*q,m.z+F*q)>m.y*(1-q/z)-.09)return null;return z}return null}const _=new W;function E(){return M(t.getWorldDirection(_))!==null}function w(D){clearTimeout(h),e.textContent=D,h=setTimeout(()=>e.textContent="",2400)}function C(D,N,I=.49){if(m.y<.12||document.querySelector("#boat").hidden)return;t.updateMatrixWorld();const F=new Td;F.setFromCamera(N||new yt,t);const L=F.ray.direction,X=Iu(L.x,L.z),z=Zi(X),q=ko(X);let Q=N&&L.y<0?-m.y/L.y*w1(L.x,L.z):Math.max(2.4,m.y*1.45);if(N&&(L.y>=0||Q>12)||N&&!(nt=>Xt(m.x+z*nt,m.z+q*nt)<-.55)(Q)||!N&&(Q=M(L),Q===null))return;const $=m.x+z*Q,Z=m.z+q*Q;if(D==="boat"){if(n.length>=16){w("Wait for a boat to dissolve");return}f({x:$,z:Z,dx:z,dz:q,angle:X,color:d++%c.length,born:Date.now()}),g(),yr($,Z,l),w("Paper boat launched")}else{const nt=new Qt(o,a);nt.scale.y=.39,nt.position.copy(m),nt.position.y-=.15;const T=10+I*9,V=Q/T;r.push({stone:nt,dx:z,dz:q,speed:T,vy:4.9*V-nt.position.y/V,count:0}),i.add(nt),r.length>5&&i.remove(r.shift().stone)}}document.querySelector("#boat").onclick=()=>C("boat");const S=document.querySelector("#skip");let b=null;function G(D){b||S.hidden||!E()||(b={id:D,at:performance.now()})}function P(D,N=!1){if(b?.id!==D)return;const I=performance.now()-b.at;b=null,S.style.background="",N||C("stone",null,I<210?.49:Kt(I/1200))}S.onpointerdown=D=>{S.setPointerCapture(D.pointerId),G(D.pointerId)},S.onpointerup=D=>P(D.pointerId),S.onlostpointercapture=D=>P(D.pointerId,!0),S.onclick=D=>{D.detail===0&&C("stone")},addEventListener("blur",()=>{b&&P(b.id,!0)}),addEventListener("keyup",D=>{D.code==="KeyK"&&P("keyboard")}),addEventListener("keydown",D=>{D.repeat||(D.code==="KeyB"&&C("boat"),D.code==="KeyK"&&G("keyboard"))});function H(D,N,I){if(l=D,u=I,b){const X=Kt((performance.now()-b.at)/1200)*100;S.style.background="linear-gradient(90deg,#99702b "+X+"%,#102433ee "+X+"%)"}const F=Date.now();let L=!1;for(let X=n.length-1;X>=0;X--){const{boat:z,dx:q,dz:Q,born:O,color:$}=n[X],Z=z.position,nt=Math.max(0,(F-O)/1e3),T=Kt((nt-18)/45),V=Kt((nt-61)/14);if(V>=1){yr(Z.x,Z.z,l),i.remove(z),z.material.dispose(),n.splice(X,1),L=!0;continue}z.material.color.copy(c[$].color).multiplyScalar(1-.58*T),z.material.opacity=1-V,z.scale.set(1-V*.62,1-T*.74,.98-V*.4);const J=.82*Math.exp(-nt*.51)+.12,ut=Z.x+N*(q*J+u*.24+.08*Zi(l*.51+Z.z)),mt=Z.z+N*(Q*J-u*.21+.07*ko(l*.72+Z.x));Xt(ut,mt)<-.34&&(Z.x=ut,Z.z=mt),Z.y=xs(Z.x,Z.z,l,u)+.022-.085*V,z.rotation.y+=N*(.08*Zi(l*.79+X)+.032),z.rotation.x=.095*Zi(l*1.7+Z.z)+T*.21,z.rotation.z=.11*ko(l*1.8+Z.x)+V*.37}(L||n.length&&F>x)&&(g(),x=F+1e4);for(let X=r.length-1;X>=0;X--){const z=r[X],q=z.stone.position;let Q=!1;const O=Math.ceil(N/.012);for(let $=0;$<O&&!Q;$++){const Z=N/O;q.x+=z.dx*z.speed*Z,q.z+=z.dz*z.speed*Z,q.y+=z.vy*Z-4.9*Z*Z,z.vy-=9.8*Z,z.stone.rotation.z+=Z*13;const nt=xs(q.x,q.z,l,u);if(Xt(q.x,q.z)>q.y){Q=!0;break}q.y<=nt&&z.vy<0&&(yr(q.x,q.z,l),z.count++,q.y=nt+.036,z.speed*=.855,z.vy=2.95*Math.pow(.8,z.count-1),Q=z.speed<5.3,w(z.count+(z.count===1?" skip":" skips")+(Q?" · sunk":"")))}Q&&(i.remove(z.stone),r.splice(X,1))}}return{restore:v,update:H,available:E,message:w,tap:(D,N)=>C("boat",new yt(D/innerWidth*2-1,1-N/innerHeight*2))}}const{sin:Mi,cos:mr,PI:Vo,hypot:xl}=Math,Yr=i=>document.getElementById(i);function R1(i,t,e,n,r){const s=t.position,o=new Ee;i.add(o),o.position.set(12,0,24);const a=11892031,c=7157277,l=1532772;function u(z,q,Q,O,$,Z,nt,T=0,V=o){const J=new Qt(new ln(O,$,Z),new Ae({color:nt}));return J.position.set(z,q,Q),J.rotation.y=T,V.add(J),J}const d=[.568,.718,.771,.664,.385,.026];for(let z=0;z<5;z++){const q=1.4-z*.7,Q=d[z],O=d[z+1],$=new oe;$.setAttribute("position",new Zt([-Q,.094,q+.35,Q,.094,q+.35,-O,.094,q-.35,O,.094,q-.35],3)),$.setIndex([0,1,2,2,1,3]),$.computeVertexNormals(),o.add(new Qt($,new Ae({color:z%2?a:c,side:2})));for(const Z of[-1,1]){const nt=Z*Math.atan2(Q-O,.7),T=xl(Q-O,.7)+.052;u(Z*(Q+O)/2,.115,q,.083,.526,T,l,nt),u(Z*(Q+O)/2,.396,q,.115,.076,T,a,nt)}}u(0,.127,1.75,1.21,.51,.098,l);for(const z of[-.89,.466,1.26])u(0,.342,z,z<0?1.18:1.382,.078,.299,a);const h=[-1,1].map(z=>{const q=new Ee;return o.add(q),q.position.set(.74*z,.428,-.22),u(.276*z,0,0,1.97,.062,.061,c,0,q),u(1.135*z,0,0,.603,.063,.202,a,0,q),q}),m=new Ee;i.add(m);for(const z of[1,-1]){const q=new Qt(new Ge(.122,14,10,0,Vo*2,z>0?0:Vo/2,Vo/2),new an({color:z>0?16729125:16774076}));m.add(q)}const p=new Qt(new xe(.01,.03,1,9),new Ae({color:9459499})),x=new Vl(new oe().setFromPoints([new W,new W,new W]),new Ea({color:16776669,transparent:!0,opacity:.75}));x.frustumCulled=!1,i.add(p,x);let f=!1,g=null,v=0,M=0,_=0,E=0,w=0,C=0,S=null;const b=new W,G=new W,P=new W(0,1,0);function H(z,q){return Xt(z,q)<-.94&&Xt(z+1.34,q)<-.38&&Xt(z-1.34,q)<-.38&&Xt(z,q+1.52)<-.38&&Xt(z,q-1.52)<-.38}function D(z){t.getWorldDirection(b),b.y=0,b.normalize();for(let q=z;q<14;q+=.45){const Q=s.x+b.x*q,O=s.z+b.z*q;if(H(Q,O))return new W(Q,0,O)}}function N(){g=null,m.visible=x.visible=p.visible=!1,Yr("bite").hidden=!0}N();function I(){N(),f=!1}Yr("row").onclick=()=>{if(N(),f){const z=o.position;let q=null;for(let Q=0;Q<28;Q++){const O=w+Q*Vo/14,$=z.x+2.45*Mi(O),Z=z.z-2.45*mr(O);(!q||Xt($,Z)>Xt(q.x,q.z))&&(q={x:$,z:Z})}Xt(q.x,q.z)<-.6&&(q.x=z.x+mr(w)*1.43,q.z=z.z+Mi(w)*1.43),s.set(q.x,Math.max(.49,Xt(q.x,q.z)+1.72),q.z),f=!1,r(-.15);return}S&&(w=Math.atan2(b.x,-b.z),H(s.x,s.z)?o.position.set(s.x,0,s.z):o.position.copy(S),f=!0,r(-.265),n("Move to row · Drag to steer"))};function F(z,q,Q,O){const $=o.position;w=Q;const Z=O*(g?0:3.62)/Math.max(1,xl(z,q)),nt=$.x+(Mi(Q)*z+mr(Q)*q)*Z,T=$.z+(Mi(Q)*q-mr(Q)*z)*Z;if(H(nt,T)?($.x=nt,$.z=T):H(nt,$.z)?$.x=nt:H($.x,T)&&($.z=T),(z||q)&&!g){const V=C;C+=O*4.55,Math.floor(V/6.28)!==Math.floor(C/6.28)&&yr($.x,$.z,v)}s.set($.x-Mi(Q)*.45,1.238+o.position.y,$.z+mr(Q)*.45)}function L(){if(g){if(v>=g.bite&&v<g.bite+2.55){const O=(_<6||_>18)&&Math.random()<.72?3:E===2||E===3?2:Math.random()<.48?0:1;e.catchFish(O,Math.round([26,13,32,38][O]+Math.random()*32))}else n("Line reeled in");N();return}const z=D(f?5:3.6);if(!z)return;const q=e.bait();g={p:z,bait:q,bite:v+(q?1:2.1)+Math.random()*(q?1:2.8),origin:s.clone()},yr(z.x,z.z,v),r(-Math.atan2(s.y,xl(z.x-s.x,z.z-s.z))+.068)}Yr("fish").onclick=L;function X(z,q,Q,O,$,Z){v=z,M=q,_=Q,E=O;const nt=o.position;if(nt.y=xs(nt.x,nt.z,z,M),o.rotation.set(.031*Mi(z*1.8),-w,.05*mr(z*1.77),"YXZ"),h.forEach((T,V)=>{const J=V?1:-1;T.rotation.set(0,J*.59*Mi(C),J*(-.31+.221*mr(C)),"YXZ")}),S=$?D(2.4):null,g&&(g.origin.distanceTo(s)>1.7||s.y<.12)&&N(),g){const T=z>=g.bite,V=m.position.copy(g.p);V.y=xs(V.x,V.z,z,M)+(T?.09*Mi(z*21):.057),x.visible=m.visible=p.visible=!0,t.getWorldDirection(b),G.crossVectors(b,P).normalize();const J=s.clone().addScaledVector(G,.241).addScaledVector(b,.33);J.y-=.24;const ut=s.clone().addScaledVector(b,1.42).addScaledVector(G,.456);ut.y+=.236+.08*Mi(z*(T?16:3));const mt=ut.clone().sub(J);p.position.lerpVectors(J,ut,.5),p.scale.y=mt.length(),p.quaternion.setFromUnitVectors(P,mt.normalize());const _t=x.geometry.attributes.position;_t.setXYZ(0,ut.x,ut.y,ut.z),_t.setXYZ(1,(ut.x+V.x)*.5,(ut.y+V.y)*.5-.16,(ut.z+V.z)*.5),_t.setXYZ(2,V.x,V.y,V.z),_t.needsUpdate=!0,Yr("bite").hidden=!1,Yr("bite").textContent=T?"Bite! Reel in now":"Watching the float…",T&&!g.splash&&(g.splash=!0,yr(V.x,V.z,z)),z>g.bite+2.55&&(N(),n("It got away"))}Z("row",!g&&(f||S),f?"Get out":"Rowboat"),Z("fish",g||f&&D(5)||$&&D(3.6),g?"Reel in":"Fish"),Yr("fish").classList.toggle("strike",!!g&&z>=g.bite)}return{move:F,update:X,reset:I,aboard:()=>f,hull:()=>f?o.position:null,fishing:()=>!!g}}function P1(i,t){const e=new Ee;e.position.set(.071,2.363,-1.97),i.add(e);const n=7356452,r=14789450,s=[],o=(f,g,v,M,_,E)=>{const w=new Ae({color:v,roughness:.49,metalness:v===r?.41:.032,emissive:new Lt(v).multiplyScalar(.21)}),C=new Qt(g,w);return C.position.set(M,_,E),f.add(C),C};function a(f,g,v,M,_,E,w){o(e,new ln(M,_,E),w,f,g,v)}a(0,0,-.159,1.173,1.132,.05,1060664);for(const f of[-1,0,1])a(0,.54*f,0,1.246,.048,.37,n),a(0,.54*f,.19,1.232,.012,.009,r);for(const f of[-1,1])a(f*.578,0,0,.061,1.13,.372,n),a(f*.578,0,.188,.015,1.12,.016,r),a(f*.18,0,-.044,.016,1.073,.229,4335899);const c=[[11,"Ammonite","A coiled shell from the sandstone layer."],[13,"Fossil tooth","A sharp tooth unearthed at bedrock."],[18,"Trilobite","An armoured fossil from a buried chest."],[15,"Glowstone","A luminous crystal from the first chamber."],[16,"Violet geode","Found deep in the violet grotto."],[17,"Crown of the deep","Recovered from the Amber Vault."]];for(let f=0;f<6;f++){const g=(f%3-1)*.364,v=f<3?.26:-.28,M=new Ee;if(M.position.set(g,v,.025),e.add(M),s.push(M),a(g,v-.17,.02,.291,.064,.253,4532507),a(g,v-.172,.155,.159,.04,.008,r),f===0){const _=[];for(let E=0;E<=63;E++){const w=E*.247,C=.01+E*.0019;_.push(new W(C*Math.cos(w),C*Math.sin(w),.039))}o(M,new xe(.144,.138,.045,30),10844238,0,0,0).rotation.x=Math.PI/2,o(M,new Ta(new Zl(_),90,.019,8,!1),16770476,0,0,0)}else if(f===1){o(M,new ci(.095,.236,12),16771516,0,-.007,0).rotation.z=3.33;for(const _ of[-1,1])o(M,new Ge(.07,12,8),11958867,_*.061,.121,0).scale.y=.69}else if(f===2){for(let _=0;_<11;_++)o(M,new Ge(1,12,7),_%2?13142087:14923127,0,.132-.025*_,0).scale.set(.12-.0023*(_-4)**2,.022,.054);o(M,new Ge(1,14,8),9000242,0,.014,.05).scale.set(.033,.143,.026)}else if(f===5){o(M,new xe(.128,.115,.082,18),r,0,-.076,0);for(let _=0;_<8;_++){const E=.111*Math.sin(_*Math.PI/4),w=.111*Math.cos(_*Math.PI/4);o(M,new ci(.053,.15,6),r,E,.034,w),o(M,new Fn(.024),_%2?16731430:2485497,E,.113,w)}}else for(let _=-1;_<=1;_++){const E=o(M,new Fn(.067),f===3?4915194:12276735,_*.065,_?-.018:.032,0);E.scale.y=_?1.86:2.51,E.rotation.z=-_*.31}}const l=o(e,new ln(1.1,1.06,.009),11529727,0,0,.176);l.material.transparent=!0,l.material.opacity=.088,l.material.depthWrite=!1;const u=f=>document.getElementById(f),d=new on(49,1,.02,3);let h=!1;function m(f){h=f,document.body.classList.toggle("inspecting",f),u("exhibit").hidden=!f,f&&(u("catalogue").innerHTML=c.map(([g,v,M])=>'<div class="'+(t.items[g]?"owned":"")+'"><b>'+v+"</b><span>"+M+"</span></div>").join(""),u("tally").textContent=s.filter((g,v)=>t.items[c[v][0]]).length+" / 6")}u("cabinet").onclick=()=>m(!0),u("backRoom").onclick=()=>m(!1),addEventListener("keydown",f=>{f.code==="Escape"&&m(!1)});function p(){s.forEach((f,g)=>f.visible=t.items[c[g][0]]>0)}function x(f,g){const v=innerWidth/innerHeight,M=innerWidth<740&&innerHeight>innerWidth,_=M?Math.max(2.62,1.62/v):Math.max(1.79,2.69/v);d.aspect=v,d.updateProjectionMatrix();const E=e.getWorldPosition(new W);d.position.copy(E),d.position.z+=1.51,d.fov=2*Math.atan(_/3.02)*180/Math.PI,d.updateProjectionMatrix();const w=d.projectionMatrix.elements;w[8]=M?0:.302,w[9]=M?-.352:0,f.render(g,d)}return{update:p,render:x,active:()=>h}}const Us=new W;function Sn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Us.copy(t),Us[n]=0,Us.normalize();const l=.5*o/(o+a),u=1-Us.angleTo(i)/c;return Math.sign(Us[e])===1?u*l:a/(o+a)+l+l*(1-u)}class Ql extends ln{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new W,l=new W,u=new W(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,p=d.length/6,x=new W,f=.5/o;for(let g=0,v=0;g<d.length;g+=3,v+=2)switch(c.fromArray(d,g),l.copy(c),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),d[g+0]=u.x*Math.sign(c.x)+l.x*s,d[g+1]=u.y*Math.sign(c.y)+l.y*s,d[g+2]=u.z*Math.sign(c.z)+l.z*s,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),m[v+0]=Sn(x,l,"z","y",s,n),m[v+1]=1-Sn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),m[v+0]=1-Sn(x,l,"z","y",s,n),m[v+1]=1-Sn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),m[v+0]=1-Sn(x,l,"x","z",s,t),m[v+1]=Sn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),m[v+0]=1-Sn(x,l,"x","z",s,t),m[v+1]=1-Sn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),m[v+0]=1-Sn(x,l,"x","y",s,t),m[v+1]=1-Sn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),m[v+0]=Sn(x,l,"x","y",s,t),m[v+1]=1-Sn(x,l,"y","x",s,e);break}}static fromJSON(t){return new Ql(t.width,t.height,t.depth,t.segments,t.radius)}}const{abs:cn,sin:Gn,cos:Zr,PI:yi,hypot:Fu}=Math;function D1(i,t,e,n,r){const s=new Ee,o=t.position;s.position.set(-8,1.95,25),i.add(s);const a=8866860,c=4991262,l=16771257,u=1532776,d=11814693,h=12683577,m=new Ae({vertexColors:!0,roughness:.85}),p=[];function x(T,V,J,ut,mt,_t=0,ht=0,dt=0){T.index&&(T=T.toNonIndexed()),T.deleteAttribute("uv"),T.rotateX(_t).rotateY(ht).rotateZ(dt).translate(J,ut,mt);const tt=new Float32Array(T.attributes.position.count*3),ot=new Lt(V);for(let at=0;at<tt.length;at+=3)ot.toArray(tt,at);T.setAttribute("color",new Le(tt,3)),p.push(T)}function f(T,V,J,ut,mt,_t,ht,dt=0){x(dt?new Ql(ut,mt,_t,2,dt):new ln(ut,mt,_t),ht,T,V,J)}function g(T){const V=new Qt(no(p),m);p.length=0,V.receiveShadow=V.castShadow=!0,T.add(V)}function v(T,V,J,ut,mt,_t=s){const ht=new Qt(T,V);return ht.position.set(J,ut,mt),_t.add(ht),ht}f(0,.115,0,5.8,.26,4.74,c);for(let T=0;T<21;T++)f(0,.283,(T-10)*.219,5.59,.099,.215,new Lt(11825475).multiplyScalar(.81+.19*Gn(T*2.1))),f(0,3.119,(T-10)*.219,5.59,.14,.214,a);for(let T=-2;T<=2;T++)f(T*1.25,2.99,0,.154,.194,4.62,c);for(const T of[-1,1]){f(0,.49,2.18*T,5.58,.31,.07,a),f(T*2.72,.49,0,.085,.31,4.48,a),f(T*2.7,1.65,-2.12,.164,2.85,.174,c);for(const V of[-1.13,1.13])f(T*2.701,.949,V,.28,.113,1.49,a),f(T*2.701,2.504,V,.24,.111,1.49,c)}f(.02,.345,.19,2.41,.025,2.32,d),f(.02,.36,.19,2.23,.008,2.15,l),f(.02,.369,.19,2.14,.012,2.05,u);for(let T=-1;T<=1;T++)for(let V=-1;V<=1;V++)for(const[J,ut]of[[.403,l],[.317,d],[.164,h]])x(new ln(J,.005,J),ut,V*.675,.381-J*.014,T*.64+.19,0,yi/4);f(-1.92,.604,-1.021,1.42,.27,2.15,c,.039),f(-1.92,1.033,-2.03,1.48,1.04,.128,a,.043),f(-1.92,.805,-1.02,1.41,.245,2.03,l,.09);for(const T of[-1,1])f(-1.92+.327*T,1.016,-1.663,.616,.207,.472,16773069,.092),f(-1.92+.606*T,.474,-.055,.119,.32,.12,c);f(-1.92,.895,-.663,1.47,.246,1.461,u,.089);for(let T=0;T<3;T++)f(-1.92,1.022,-.18-T*.083,1.33,.011,.044,T===1?d:l);f(-.858,.643,-1.868,.58,.63,.583,a,.03),f(-.858,.959,-1.868,.65,.064,.642,c);for(const T of[.52,.796])f(-.858,T,-1.562,.5,.224,.054,11495738),f(-.858,T,-1.512,.074,.057,.065,h);for(const T of[-.455,.598])f(T,1.05,-1.98,.07,1.46,.401,c);for(let T=0;T<4;T++)if(f(.07,.38+.452*T,-1.98,1.09,.072,.438,a),T<3)for(let V=0;V<8;V++){const J=.254+.116*Math.abs(Gn(V*7+T));f(-.345+.117*V,.416+T*.452+J*.5,-1.965,.103,J,.293,[d,c,u,4746565,h][(V+T*3)%5]),f(-.345+.117*V,.476+T*.452,-1.813,.095,.012,.013,h)}f(-1.43,2.169,-2.157,1.892,.911,.083,c),f(-1.43,2.169,-2.106,1.748,.796,.022,6920612),x(new xe(.15,.15,.03,24),16760393,-1.88,2.367,-2.078,yi/2);for(let T=0;T<3;T++)x(new ci(.44,.51+.18*Gn(T*2),4),[3630179,2377547,4289908][T],-1.92+T*.49,1.995,-2.054+T*.019,0,yi/4);f(-1.43,1.835,-2.008,1.77,.126,.07,2638403),f(1.32,1.097,1.797,2.065,.126,.735,a,.037);for(const T of[.438,2.204])for(const V of[1.54,2.041])f(T,.71,V,.091,.766,.096,c);f(1.26,.797,.979,.55,.123,.53,u,.047);for(const T of[1.042,1.478])f(T,.92,.762,.068,1.15,.071,c),f(T,.557,1.17,.064,.459,.06,a);f(1.26,1.379,.769,.549,.227,.092,a,.018);for(const T of[1.095,1.396])f(T,1.19,1.715,.293,.048,.337,l);x(new xe(.139,.091,.229,12),d,2.001,1.274,1.842);for(let T=0;T<9;T++)x(new Ge(1,8,6).scale(.071,.21,.039),T%2?4882751:7509826,2.001+.1*Gn(T*2.4),1.499,1.842+.1*Zr(T*2.4),.75,T*2.4);f(1.699,.429,-1.728,1.884,.182,.947,5851206,.031),f(1.699,1.04,-2.128,1.73,1.165,.136,2693656);for(let T=0;T<6;T++)for(const V of[-1,1])f(1.7+V*.714,.613+T*.183,-1.871,.365,.179,.612,T%2?9730153:8482142,.024);f(1.699,1.505,-1.873,1.213,.249,.613,11835e3,.03),f(1.699,1.671,-1.864,1.912,.138,.757,c,.026),f(1.699,2.397,-1.97,1.366,1.29,.432,12227191);for(let T=0;T<3;T++)x(new xe(.09,.09,.816,9),c,1.7,.614+T*.052,-1.641,0,0,yi/2+T*.131);for(const T of[-.858,1.137,2.199])x(new xe(.079,.082,.213,12),l,T,T<0?1.101:1.851,-1.613);x(new xe(.018,.018,.335,8),c,0,2.834,.014),x(new xe(.097,.326,.188,28),h,0,2.673,.014),g(s);const M=new an({color:12380927,transparent:!0,opacity:.09,depthWrite:!1,side:2});for(const T of[-2.862,2.862])for(const V of[-1.13,1.13])v(new hi(1.17,1.47),M,T,1.71,V).rotation.y=yi/2;v(new hi(1.814,1.49),M,1.12,1.8,2.376);const _=new Ee;_.position.set(-1.882,0,2.354),s.add(_);for(let T=0;T<8;T++)f(.079+T*.158,1.39,0,.157,2.154,.103,T%2?u:2120027);for(const T of[-1,1]){for(const[V,J,ut]of[[.275,c,.063],[.211,h,.083]])x(new xe(V,V,.034,32),J,.632,1.895,ut*T,yi/2);x(new Ge(.067,12,9),h,1.067,1.284,.113*T),f(.634,.642,T*.056,1.25,.099,.052,c)}g(_);const E=new ls(16760680,0,5.1,1.56),w=new ls(16738852,0,3.4,1.43);E.position.set(.06,2.38,.05),w.position.set(1.71,.939,-1.351),s.add(E,w);const C=new an({color:16768896});v(new Ge(.12,18,12),C,0,2.54,.014);for(const T of[-.858,1.137,2.199])v(new Ge(.042,8,6),C,T,T<0?1.245:1.993,-1.613).scale.y=1.7;const S=Array.from({length:9},(T,V)=>v(new ci(.122,1,10),new an({color:[16736801,16756272,16768102][V%3]}),1.34+V*.091,.859,-1.68+.061*Gn(V))),b=new Ee;s.add(b),x(new xe(.069,.11,.222,16),3171973,.584,1.274,1.82),x(new xe(.184,.091,.096,18),11758642,1.69,1.207,1.835),g(b);const G=[],P=[];for(let T=0;T<7;T++){const V=T*2.4,J=.236+.056*Gn(T*3.42),ut=.185+.333*Zr(V),mt=new Ee;b.add(mt),x(new xe(.006,.007,J,5),3695406,0,J/2,0);for(let ht=0;ht<6;ht++)x(new Ge(.032,6,5),[16737140,l,15896614][T%3],.035*Zr(ht*yi/3),J,.035*Gn(ht*yi/3));x(new Ge(.028,6,5),h,0,J+.02,0),g(mt),mt.position.set(.584,1.359,1.82),mt.rotation.set(ut,V,0,"YXZ"),G.push(mt);const _t=new Ee;b.add(_t),x(new Ge(1,9,6).scale(.039,.054,.038),12679489,0,0,0),x(new Ge(1,9,6).scale(.042,.027,.042),c,0,.034,0),g(_t),_t.position.set(1.69+.102*Gn(V),1.283+.009*T,1.835+.085*Zr(V)),_t.rotation.z=T,P.push(_t)}const H=P1(s,r);let D=!1,N=!0,I=!0;const F=T=>document.getElementById(T),L=()=>Math.abs(o.x+8)<2.95&&Math.abs(o.z-25)<2.41,X=()=>Fu(o.x+9.25,o.z-27.35)<2.71&&o.x>-11.04,z=()=>o.z>25.91&&o.z<27.75&&cn(o.x+9.25)<.89;function q(){!X()||D&&z()||(D=!D)}F("door").onclick=q,F("lamp").onclick=()=>N=!N,F("hearth").onclick=()=>I=!I,F("sleep").onclick=()=>{n(),e("Morning · 07:00")},addEventListener("keydown",T=>{!H.active()&&!T.repeat&&T.code==="KeyE"&&q()});function Q(T){const V=L(),J=X();return T("door",J&&(!D||!z()),D?"Close door":"Open door"),T("cabinet",V,"Cabinet"),T("lamp",V,N?"Lights off":"Lights on"),T("hearth",V&&o.x>-7.85&&o.z<25.67,I?"Put out":"Light hearth"),T("sleep",V&&o.x<-8.57&&o.z<26.03&&!X(),"Sleep"),V||J}function O(T,V){H.update();for(let J=0;J<7;J++)G[J].visible=J<r.items[3],P[J].visible=J<r.items[2];_.rotation.y=Ne.damp(_.rotation.y,D?yi/2:0,12,V),E.intensity=N?5.7:0,C.color.set(N?16768902:6443072),w.intensity=I?2+.39*Gn(T*13)+.21*Zr(18*T):0;for(const[J,ut]of S.entries())ut.visible=I,ut.scale.y=.351+.119*Gn(13*T+J)+.087*Zr(17*T+J*4),ut.position.y=.676+ut.scale.y/2,ut.rotation.z=.2*Gn(T*9+J)}function $(T,V){return cn(T)>3.42||cn(V)>3.68?!1:cn(T)<3.19&&cn(V)<2.633&&(cn(T)>2.51||V<-1.98||V>1.966&&(cn(T+1.25)>.423||_.rotation.y<1.275)||V<.274&&T<-.99||V<-1.341&&T<.65||V<-1.047&&T>.539||T>.036&&V>1.181||T>.765&&T<1.765&&V>.48||_.rotation.y>.25&&V>.943&&cn(T+1.88)<.217)?!0:cn(cn(T+1.25)-.932)<.25&&cn(V-3.193)<.25}function Z(T,V){let J=o.x+8,ut=o.z-25;const mt=Math.max(1,Math.ceil(Fu(T-o.x,V-o.z)/.09)),_t=(T-o.x)/mt,ht=(V-o.z)/mt;for(let dt=0;dt<mt;dt++)$(J+_t,ut)||(J+=_t),$(J,ut+ht)||(ut+=ht);return[J-8,ut+25]}function nt(T,V,J){return cn(T+8)<2.95&&cn(V-25)<2.41?2.29:cn(T+9.25)<1.14&&V>=27.41&&V<28.76?1.95+(V<28.22?.33:V<28.49?.25:.128):J}return{exhibit:H,inside:L,near:X,context:Q,update:O,resolve:Z,floor:nt,burning:()=>I}}const ti=i=>document.getElementById(i),L1=["Acorn cakes","Grilled fish"],Uu=[2,4],Vs=i=>Date.now()>=i.harvest;function I1(i,t,e,n,r,s){const{items:o,trail:a}=i,c=ti("journal");let l="",u=0,d,h,m=!1,p=!1;function x(){const f=ai.slice(0,4).map((N,I)=>t.find(F=>F.lantern&&Pn(F.x,F.z)===I)),g=f.filter(Boolean).length,v=d?.lantern,M=d?.kind==="cairn"&&!d.fallen,_=M&&d.stack===8&&!v,E=d?.kind==="grove",w=_?Pn(d.x,d.z):null,C=[9,10,12].find(N=>o[N]),S=[4,5,6,7].find(N=>o[N]),b=Math.ceil((a.until-Date.now())/1e3),G=JSON.stringify([o.slice(0,15),f.map(Boolean),m,p,!!h,M,v,_,w,E,d?.stack,E&&Vs(d),a.food,b>0]);if(l===G)return;l=G,c.replaceChildren();function P(N,I,F=c){const L=document.createElement(N);return L.textContent=I,F.append(L),L}function H(N,I,F,L){const X=P("button",N,L);return X.disabled=!I,X.onclick=()=>{!X.isConnected||X.disabled||(F(),i.commit(t),l="",x())},X}P("h3","The four lanterns · "+g+" / 4"),P("p",g===4?"The northern lights are awake. Look up after dark.":"Stack 8 stones in each region. Bind each cairn with a wildflower and copper, iron or quartz to light a permanent travel lantern. Light all four to wake the northern lights.");const D=P("div","");D.className="stamps",f.forEach((N,I)=>H((N?"✦ ":"◇ ")+ai[I][0],!!N,()=>i.visit(N),D)),g&&P("p","Tap a lit lantern above to travel."),_&&(f[w]?P("p","This region already has a lantern."):H("Light lantern · 1 flower + 1 mineral",!!C&&o[3]>0,()=>{o[C]--,o[3]--,r(d),e(g===3?"All four lit · look up tonight":"Lantern lit · travel unlocked")})),E?(H(Vs(d)?"Harvest · 3 acorns + 1 flower":"Growing · ready in about a minute",Vs(d),()=>{d.harvest=Date.now()+9e4,o[2]+=3,o[3]++,e("Harvested acorns and a flower")}),H("Uproot grove · recover 1 acorn",!0,()=>{s(d),o[2]++,d=null,e("Grove cleared")})):h&&H("Plant a grove · 1 acorn + 1 flower",o[2]>0&&o[3]>0,()=>{n()&&(o[2]--,o[3]--,h=null,e("Planted · come back in a minute"))}),P("h3","Camp kitchen"),m?(H("Bake acorn cakes · 2 acorns",o[2]>=2,()=>{o[2]-=2,a.food[0]++,e("Acorn cakes packed")}),H("Grill "+(S?["rainbow trout","yellow perch","lake char","moon carp"][S-4]:"fish")+" · 1 fish",!!S,()=>{o[S]--,a.food[1]++,e("Grilled fish packed")})):P("p","Stand by a lit campfire or cottage hearth to cook. Meals give you 35% more speed. You never have to eat."),L1.forEach((N,I)=>{a.food[I]&&H("Eat · "+N+" × "+a.food[I]+"  /  +"+Uu[I]+" min",!0,()=>{a.food[I]--,a.until=Math.max(Date.now(),a.until)+Uu[I]*6e4,e("Trail speed +35%")})}),b>0&&P("p","Trail speed +35% · active"),p?(P("h3","Cottage supplies · "+o[14]+" gold"),H("2 gold · 4 stones + 3 twigs",o[14]>=2,()=>{o[14]-=2,o[0]+=4,o[1]+=3,e("Supplies packed")}),H("3 gold · 2 acorns + 1 flower",o[14]>=3,()=>{o[14]-=3,o[2]+=2,o[3]++,e("Seeds packed")})):o[14]&&P("p","Spend gold on seeds and supplies at the cottage porch."),!h&&!E&&P("p","On flat ground, plant an acorn and a flower to grow a harvestable grove.")}return ti("project").onclick=()=>{ti("pack").hidden=!1,ti("travel").hidden=ti("panel").hidden=!0,ti("pack").scrollTop=0,l="",x()},(f,g,v,M,_=!1)=>{d=f,h=g,m=v,p=_;const E=m?"Cook":_&&o[14]?"Supplies":f?.kind==="grove"?Vs(f)?"Harvest":"Grove":f?.kind==="cairn"&&f.stack===8&&!f.fallen&&!f.lantern?"Lantern":h&&o[2]&&o[3]?"Plant":"";ti("project").hidden=!M||!E,ti("project").textContent!==E&&(ti("project").textContent=E),!ti("pack").hidden&&performance.now()>u&&(u=performance.now()+180,x())}}const{sin:Re,cos:nn,hypot:Ho,abs:bn,atan2:Wo}=Math,Hi=i=>document.getElementById(i);function F1(i,t,e,n,r,s,o,a){const c=t.position,l=new W,u=[],d=[],h=new ui(1,2),m=new xe(.074,.085,.91,9),p=new Ge(1,12,12),x=p.attributes.position;for(let Y=0;Y<x.count;Y++){const B=x.getY(Y),A=(1-B)*.71;x.setXYZ(Y,x.getX(Y)*A+.25*B*B,B,x.getZ(Y)*A)}const f=new Map;function g(Y,B,A,y,k,et,ct=1,it=1,Et=1,gt=!1){f.has(A)||f.set(A,gt?new an({color:A}):new Ae({color:A}));const Pt=new Qt(B,f.get(A));return Pt.position.set(y,k,et),Pt.scale.set(ct,it,Et),Y.add(Pt),Pt}const v=new ls(16751164,0,10,1.65);i.add(v);let M=!1,_=null,E=null,w=0,C=0,S=0;function b(Y,B,A){return Math.max(bn(Y),bn(B))>85||bn(Y+8)<3.35+A&&bn(B-25)<3.97+A||B>28&&B<37&&bn(Y+1.65-.24*(B-29))<.29+A?!1:!li.some(([y,k,et])=>bn(y-Y)<et+A&&Ho(y-Y,k-B)<et+A)}function G(){const Y=Wo(l.x,l.z);for(const B of[3.6,3.1,4.2,2.6,4.8]){const A=c.x+Re(Y)*B,y=c.z+nn(Y)*B,k=Xt(A,y);if(ue(A,y)>.01||k<.52||bn(Wo(k-c.y+.35,B)-Math.asin(l.y))>.56||!b(A,y,.88)||u.some(ct=>Ho(A-ct.x,y-ct.z)<1.82))continue;let et=0;for(let ct=0;ct<8;ct++)et=Math.max(et,bn(Xt(A+.67*nn(ct*.785),y+.67*Re(ct*.785))-k));if(et<.216)return{x:A,y:k,z:y}}}function P(Y){if(!E)return;const B={...E,kind:Y,group:new Ee,stack:0,top:-.063,lit:!1};return B.group.position.set(B.x,B.y,B.z),i.add(B.group),u.push(B),M||n(),Tu(u),B}function H(Y){Y.kind!=="grove"&&s.reclaim(Y),i.remove(Y.group),u.splice(u.indexOf(Y),1),Tu(u)}function D(){if(_){if(_.lantern||_.kind==="grove")return;if(_.kind==="fire"||_.fallen||_.stack===8){H(_);return}}if(!M&&!s.spend(1,0))return;const Y=_||P("cairn");if(!Y)return;const B=Y.stack++,A=.63-.058*B,y=.173-.008*B,k=[6643803,11441795,7108983,11510931,8873816,12500658,5662580,14396534][B];g(Y.group,h,k,.03*Re(B*4),Y.top+y,0,A,y,A*.76).rotation.set(.045*Re(B),B*1.26,.05*nn(B)),Y.top+=y*1.93,M||e.message(Y.stack===8?"Cairn complete · light a lantern":Y.stack+" / 8 stones")}const N=new Fn(.27),I=new xe(.07,.17,1.7,6),F=new ui(1,1),L=new oe,X=[],z=[];for(let Y=0;Y<160;Y++){const B=Y*2.4,A=.32+.64*Math.sqrt(Y%29/29),y=nn(B)*A,k=Re(B)*A,et=1.78+.87*(1-A)+.41*Re(13*Y),ct=.29*nn(B),it=.29*Re(B),Et=new Lt([6190640,10721084,7638069,11899969,4220467][Y%5]);for(const gt of[-1,1]){X.push(y,et,k,y+ct*.64+gt*it*.36,et+.08,k+it*.64-gt*ct*.36,y+ct,et+.17*Re(Y*7),k+it);for(let Pt=0;Pt<3;Pt++)z.push(Et.r,Et.g,Et.b)}}L.setAttribute("position",new Zt(X,3)),L.setAttribute("color",new Zt(z,3)),L.computeVertexNormals();const q=new Ae({vertexColors:!0,side:2});function Q(Y){Y.lantern=!0;const B=[16760148,7798706,16742218,8451327][Pn(Y.x,Y.z)],A=document.createElement("i");A.className="lanternPin",A.style.cssText="left:"+(50+Y.x*.38)+"%;top:"+(50+Y.z*.38)+"%;background:#"+B.toString(16),Hi("map").append(A),Y.beacon=g(Y.group,N,B,0,Y.top+.49,0,.8,1.42,.8,!0);const y=new th({map:nt,color:B,depthWrite:!1,transparent:!0,opacity:.58,blending:2}),k=new Af(y);k.scale.setScalar(2.3),Y.beacon.add(k)}const O=document.createElement("canvas");O.width=O.height=64;const $=O.getContext("2d"),Z=$.createRadialGradient(32,32,0,32,32,32);Z.addColorStop(0,"white"),Z.addColorStop(1,"#ffffff00"),$.fillStyle=Z,$.fillRect(0,0,64,64);const nt=new Wl(O);function T(){const Y=P("grove");Y.planted=Date.now(),Y.harvest=Y.planted+6e4,g(Y.group,I,5780519,0,.86,0,.69,1.09,.69),Y.group.add(new Qt(L,q));for(let B=0;B<7;B++){const A=nn(B*2.4)*.56,y=Re(B*2.4)*.56,k=1.62+B*.124;g(Y.group,I,6570282,A*.5,k-.34,y*.5,.34,.52,.34).quaternion.setFromUnitVectors(new W(0,1,0),new W(A,.68,y).normalize()),g(Y.group,F,B%2?3622689:6121766,A,k,y,.51,.35,.54).rotation.y=B,g(Y.group,N,15769736,A*2,.106,y*2,.41,.5,.45)}Y.fruit=new Ee,Y.group.add(Y.fruit);for(let B=0;B<7;B++)g(Y.fruit,F,13596465,.92*nn(B*2.4),1.38+B*.124,.92*Re(B*2.4),.077,.11,.077);return Y}function V(Y){for(const B of u)B.group.position.set(c.x+hn(B.x-c.x),B.y,c.z+hn(B.z-c.z)),B.beacon?(B.beacon.rotation.y=w,B.beacon.position.y=B.top+.52+.071*Re(w*2)):B.kind==="grove"?(B.group.scale.setScalar(.18+.82*Kt((Date.now()-B.planted)/6e4)),B.fruit.visible=Vs(B)):B.kind==="cairn"&&(!B.fallen&&B.stack>=3&&Y&&Ho(c.x-B.x,c.z-B.z)<.81&&bn(c.y-1.72-B.y)<.72&&(B.fallen=!0,B.fell=w,s.commit(u),e.message("Cairn toppled · gather the stones")),B.fallen&&B.group.children.forEach((A,y)=>{const k=Kt((w-(B.fell??-2)-y*.023)/.78),et=y*2.4,ct=.42+y*.16,it=Re(et)*ct,Et=nn(et)*ct,gt=Xt(B.x+it,B.z+Et)-B.y+.112;A.position.set(it*k,gt+(1-k*k)*(.08+y*.28-gt)+.18*bn(Re(k*6.28)),Et*k),A.rotation.z=k*.17,A.rotation.y=y*1.26+k}))}function J(){if(!M&&!_&&!s.spend(2,3))return;const Y=_||P("fire");if(Y){if(!Y.flames){for(let B=0;B<12;B++){const A=B*Math.PI/6,y=.612*Re(A),k=.612*nn(A);g(Y.group,h,B%2?6445908:9668987,y,Xt(Y.x+y,Y.z+k)-Y.y+.06,k,.21,.158,.19).rotation.y=A}for(let B=0;B<6;B++)g(Y.group,m,B%2?4662554:6634276,0,.134+B*.046,0).rotation.set(Math.PI*.5,B*1.96,.14,"YXZ");Y.flames=new Ee,Y.group.add(Y.flames);for(let B=0;B<17;B++){const A=g(Y.flames,p,[16731664,16755738,16771963][B%3],0,0,0,1,1,1,!0);A.material.transparent=!0,A.material.depthWrite=!1,A.material.opacity=.79,A.renderOrder=3+B%3}}Y.lit=!Y.lit,M||e.message(Y.lit?"Campfire lit":"Fire out")}}function ut(){let Y=1/0;v.intensity=0;for(const B of u){if(!B.flames||(B.lit&&(C===2||C===3)&&(B.lit=!1,s.commit(u),e.message("Rain put out the fire")),B.flames.visible=B.lit,!B.lit))continue;const A=c.distanceTo(B.group.position);A<Y&&(v.position.set(B.x,B.y+.93,B.z),Y=A,v.intensity=7+.85*Re(w*15)+.67*nn(w*23)),B.flames.children.forEach((y,k)=>{const et=(w*(.7+.14*nn(k))+k*.392)%1;if(k>=10)y.scale.setScalar(.019*(1-et)),y.position.set(.27*nn(k)+et*S,.55+et*1.64,.24*Re(k+w));else{const ct=.32+.113*Re(13*w+k)+.064*nn(w*17+k*4)-.05*(k%3);y.scale.set(.163,ct,.174),y.position.set(.227*nn(k*2.4)+ct*S,.26+ct,.214*Re(k*2.4)),y.rotation.z=-S*.43+.27*Re(w*9+k)}})}}const mt=new oe,_t=[],ht=[];for(const Y of[-1,1])for(const[B,A]of[[[Y*.54,.11,.428],Y>0?16776168:16770477],[[0,-.14,.43],15035191]]){_t.push(0,0,-.72,Y*.044,0,.49,...B);for(let y=0;y<3;y++)ht.push(...new Lt(A).toArray())}mt.setAttribute("position",new Zt(_t,3)),mt.setAttribute("color",new Zt(ht,3)),mt.computeVertexNormals();const dt=new Ae({side:2,vertexColors:!0});function tt(){s.trail.planes=d.filter(Y=>Y.landed).map(({x:Y,z:B,angle:A,wet:y})=>({x:Y,z:B,angle:A,wet:y})),s.save()}for(const Y of s.trail.planes){if(Y.wet&&Date.now()-Y.wet>6e4)continue;const B=new Qt(mt,dt);B.rotation.y=-Y.angle,i.add(B),d.push({...Y,m:B,landed:!0})}d.length!==s.trail.planes.length&&tt();function ot(){const Y=new Qt(mt,dt);Y.position.copy(c).addScaledVector(l,.85),Y.position.y-=.18,i.add(Y),d.push({m:Y,born:w,angle:Wo(l.x,-l.z),vy:l.y*7+1.7,turn:d.length%2?1:-1}),d.length>24&&(i.remove(d.shift().m),tt())}function at(Y){for(const B of[...d]){const A=B.m,y=A.position,k=w-B.born;if(B.landed){if(y.x=c.x+hn(B.x-c.x),y.z=c.z+hn(B.z-c.z),y.y=Xt(B.x,B.z)-ue(B.x,B.z)+.104,B.wet){const Pt=Kt((B.wet+6e4-Date.now())/12e3);A.scale.setScalar(Pt),y.y=xs(y.x,y.z,w,S)+.025,Pt||(i.remove(A),d.splice(d.indexOf(B),1),tt())}continue}const et=8.9*Math.exp(-.21*k)+2,ct=B.turn*(.2+.14*Re(k*2.6));B.angle+=Y*ct*(.65+S),B.vy=Ne.damp(B.vy,-.71-.082*k+.26*Re(k*3),2.2,Y),y.x+=Y*(Re(B.angle)*et+S*1.4),y.z-=Y*nn(B.angle)*et,y.y+=Y*B.vy,A.rotation.set(Wo(B.vy,et),-B.angle,-ct,"YXZ"),y.x=c.x+hn(y.x-c.x),y.z=c.z+hn(y.z-c.z);const it=hn(y.x),Et=hn(y.z),gt=Xt(it,Et)-ue(it,Et);(y.y<Math.max(.03,gt+.12)||Math.max(bn(it),bn(Et))<85&&!b(it,Et,.08)&&y.y<gt+4.6)&&(B.landed=!0,B.wet=gt<0&&!ue(it,Et)?Date.now():0,B.x=it,B.z=Et,tt(),y.y=Math.max(.04,gt+.104),A.rotation.x=A.rotation.z=0,B.wet&&yr(y.x,y.z,w))}}function pt(Y,B,A){const y=Hi(Y);y.hidden=!B,A&&y.lastChild.textContent!==A&&(y.lastChild.textContent=A)}M=!0;for(const Y of s.initial)if(E={x:Y.x,y:Y.y,z:Y.z},_=Y.kind==="grove"?T():P(Y.kind),Y.kind==="grove")_.planted=Y.planted,_.harvest=Y.harvest;else if(Y.kind==="cairn"){for(let B=0;B<Y.stack;B++)D();Y.lantern&&Q(_),_.fallen=Y.fallen}else J(),_.lit=Y.lit;M=!1,E=_=null;const U=I1(s,u,e.message,T,Q,H);let wt=16;function Mt(Y=!1){t.getWorldDirection(l);const B=r.context(pt),A=!a.active()&&ue(c.x,c.z)<.1&&!B&&!o.aboard()&&e.available();o.update(w,S,wt,C,A,pt);const y=A&&!o.fishing(),k=!B&&!o.aboard()&&!o.fishing()&&Xt(c.x,c.z)>.18&&c.y-Xt(c.x,c.z)<2.12;if(a.update(w,k&&!A,u,pt)||ue(c.x,c.z)>.25){U(null,null,!1,!1),s.update(w,!1);for(const it of["boat","skip","cairn","fire","plane"])pt(it,!1);Hi("play").hidden=!Array.from(Hi("play").children).some(it=>!it.hidden);return}const ct=C===2||C===3;_=k&&u.find(it=>{const Et=it.x-c.x,gt=it.z-c.z,Pt=Ho(Et,gt);return Pt<5.45&&(Pt<1.4||Et*l.x+gt*l.z>Pt*.72)}),E=k&&!_&&!y&&u.length<40&&G(),U(_,E,_?.lit||r.inside()&&r.burning(),!0,B),s.update(w,k&&!A&&!_,Y&&k),pt("boat",y),pt("skip",y),pt("cairn",_?!_.lantern&&_.kind!=="grove"&&(_.fallen||_.kind==="fire"||_.stack===8||s.items[0]>0):E&&s.items[0]>0,_?_.kind==="fire"?"Pack up":_.fallen?"Recover stones":_.stack===8?"Take down":"Add stone":"Build cairn"),pt("fire",_?_.kind==="fire"&&!ct:E&&!ct&&s.items[0]>=2&&s.items[1]>=3,_?_.lit?"Put out":"Relight":"Campfire"),pt("plane",k&&!y&&!ct&&l.y>-.72&&b(c.x+l.x,c.z+l.z,.06),"Fly plane"),Hi("play").hidden=!Array.from(Hi("play").children).some(it=>!it.hidden)}for(const[Y,B]of[["cairn",D],["fire",J],["plane",ot]])Hi(Y).onclick=()=>{Mt(),Hi(Y).hidden||(B(),Y!=="plane"&&s.commit(u)),Mt()};return(Y,B,A,y,k,et)=>{wt=k,w=Y,C=y,S=A,V(et>.01),ut(),at(B),Mt(et>.01)}}const{sin:$r,cos:Xo,hypot:_l,PI:Nu}=Math,Ci=(i,t)=>Xt(i,t)-ue(i,t),vl=()=>new W;function U1(){const i=[];for(const s of[-1,1])for(const o of[-1,1])i.push({end:s,side:o,at:vl(),from:vl(),to:vl(),swing:!1,offset:(o===1?.5:0)+(s===1?.75:0)});let t=null,e=0,n=0;function r(s,o,a){const c=t?s.x-t.x:0,l=t?s.z-t.z:0,u=t?Math.atan2($r(s.dir-t.dir),Xo(s.dir-t.dir)):0,d=_l(c,l),h=_l(d/o,.52*u),m=a?d/a:0;n=Ne.damp(n,Kt((m-1)/3),10,a);const p=.94+n*1.18;e+=h/p;for(const x of i){const{end:f,side:g}=x,v=(e+x.offset+n*(g*.144+f*.085)+2)%1,M=.61-.32*n,_=f*.44,E=g*.146,w=s.x+o*(_*Xo(s.dir)+E*$r(s.dir)),C=s.z+o*(E*Xo(s.dir)-_*$r(s.dir)),S=_l(x.at.x-w,x.at.z-C)/o;if(!t)x.at.set(w,Ci(w,C),C);else if(x.recover||!x.swing&&S>.65&&v<M){x.recover||(x.from.copy(x.at),x.recover=0,x.swing=!0);const b=x.recover=Math.min(1,x.recover+a/.115);x.to.set(w,Ci(w,C),C),x.at.lerpVectors(x.from,x.to,b*b*(3-2*b)),x.at.y+=.12*o*$r(Nu*b),b===1&&(x.recover=0,x.swing=!1)}else if(h>2e-4&&v>=M){x.swing||(x.from.copy(x.at),x.swing=!0);const b=(v-M)/(1-M),G=Kt((1-b)*(1-M)+M*.5,0,.66)*p*o,P=s.dir+Kt(u*.42/Math.max(h,.001),-.49,.49);x.to.set(w+Xo(P)*G*d/(h*o),0,C-$r(P)*G*d/(h*o)),x.to.y=Ci(x.to.x,x.to.z),x.at.lerpVectors(x.from,x.to,b*b*(3-2*b)),x.at.y=Math.max(x.at.y,Ci(x.at.x,x.at.z))+o*(.119+.165*n)*$r(Nu*b)}else x.swing&&(h>2e-4&&x.at.copy(x.to),x.swing=!1),x.at.y=Ci(x.at.x,x.at.z)}return t={x:s.x,z:s.z,dir:s.dir},{cycle:e,feet:i,speed:m,run:n}}return r}const{sin:Me,cos:_n,hypot:Fl,PI:fa}=Math,ye=(...i)=>new W(...i),N1=ye(0,-1,0),O1=ye(0,1,0),B1=new Ae({vertexColors:!0,roughness:1,flatShading:!0,side:2}),_s=2169381,cs=15059351;function z1(i){const t=-.44999999999999996,e=29+.99*5,n=Xt(t,e)+1.085,r=Pe(i,"Raven"),s=Pe(r,"Breast",0,.25),o=Pe(s,"Head",.14,.095),a=[],c=2565688;Ue(s,c,[[-.49,-.042,.009,.07],[-.19,0,.061,.067],[0,0,.14,.125],[.14,0,.113,.091],[.207,.041,0,0]]),Ue(o,c,[[-.115,0,0,0],[-.022,.014,.107,.099],[.071,.019,.076,.073],[.097,0,0,0]]),Ue(o,4801873,[[.055,.009,.047,.053],[.175,.002,.024,.025],[.219,-.03,0,0]]);const l=ec(o,.04,.036,.088,.019);for(const h of[-1,1]){An(r,ye(-.045,.2,.053*h),ye(0,.015,.053*h),.022,.011,_s),An(r,ye(-.04,.015,.053*h),ye(.082,.01,.053*h),.015,.005,_s);const m=Pe(s,"Wing",.084,.034,.081*h);Ue(m,3486535,[[-.43,.013,0,0],[-.18,0,.076,.063],[-.056,0,.09,.052],[.026,0,0,0]]);const p=Pe(m,"Primaries",-.225,0);for(let x=0;x<5;x++){const f=(x-2)*.026;Ue(p,x%2?2565429:1645096,[[-.36+.023*x,f*2.35,0,0],[0,f,.029,.02],[.094,f,0,0]],4)}a.push({wing:m,tips:p,side:h})}tc(r);let u=0,d=0;return(h,m,p,x)=>{const f=Fl(x.x-t,x.z-e);!u&&f<2.6&&h>d&&(u=.001),u&&(u+=m,u>=9&&(u=0,d=h+3));const g=u*2*fa/9,v=Kt(Math.min(u,9-u)*4);r.position.set(t+7*Me(g),n+6*Me(g*.5)+v*.09*Me(h*14),e-10*(1-_n(g))),r.rotation.y=Math.atan2(10*Me(g),7*_n(g)),s.rotation.z=.48*(1-v)+.018*Me(h*4)+v*.26*_n(g*.5),o.rotation.y=(1-v)*Kt(Math.atan2(e-x.z,x.x-t),-1.25,1.25),o.rotation.z=-.42*(1-v)+.34*Math.max(0,Me(1.8*h))**8;for(const{wing:M,tips:_,side:E}of a)M.rotation.set(E*v*(.85*Me(h*14)+.17),E*v*1.52,0,"XYZ"),_.rotation.y=E*v*(-.34+.27*_n(h*14)),_.scale.x=.55+.45*v;l(h,p,f<4)}}function Pe(i,t,e=0,n=0,r=0){const s=new Rf;return s.name=t,s.position.set(e,n,r),i.add(s),s}function Ue(i,t,e,n=8){const r=[],s=[];let o;for(const[c,l,u,d,h=0]of e){const m=Array.from({length:n},(p,x)=>{const f=x*fa*2/n;return[c,l+_n(f)*u,h+Me(f)*d]});if(o)for(let p=0;p<n;p++){const x=(p+1)%n,f=new Lt(t).multiplyScalar(.84+.22*_n((p+.5)*fa*2/n));r.push(...o[p],...o[x],...m[p],...m[p],...o[x],...m[x]);for(let g=0;g<6;g++)s.push(...f.toArray())}o=m}const a=new oe;a.setAttribute("position",new Zt(r,3)),a.setAttribute("color",new Zt(s,3)),a.computeVertexNormals(),i.userData.parts??=[],i.userData.parts.push(a)}function An(i,t,e,n,r,s){const o=e.clone().sub(t),a=new xe(r,n,o.length(),6).toNonIndexed();a.deleteAttribute("uv");const c=t.clone().lerp(e,.5);a.applyQuaternion(new nr().setFromUnitVectors(O1,o.normalize())).translate(...c.toArray());const l=new Lt(s),u=new Float32Array(a.attributes.position.count*3);for(let d=0;d<u.length;d+=3)l.toArray(u,d);a.setAttribute("color",new Le(u,3)),i.userData.parts??=[],i.userData.parts.push(a)}function tc(i){i.traverse(t=>{if(!t.userData.parts)return;const e=new Qt(no(t.userData.parts),B1);e.receiveShadow=!0,t.add(e),delete t.userData.parts})}function ec(i,t,e,n,r){const s=new an({color:_s}),o=new Ee;i.add(o),o.position.set(t,e,0);for(const a of[-1,1]){const c=new Qt(new Fn(r),s);c.position.z=n*a,c.scale.set(1.24,.74,.77),o.add(c)}return(a,c,l)=>{o.scale.y=1-.95*Math.pow(Math.max(0,_n(a*1.59)),220),s.color.set(_s).lerp(new Lt(l?16730642:16758342),1-c)}}function G1(i,t,e){const n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(N1,n.normalize()),i.position.copy(t)}function k1(i,t,e,n){const r=Pe(i,t===1?"Shoulder":"Hip"),s=Pe(r,t===1?"Carpus":"Hock"),o=Pe(s,"Hoof"),a=Pe(o,"Fetlock"),c=ye(0,-1,0);An(r,ye(0,.058,0),c,t===1?.11:.15,.048,n),An(s,ye(0,.06,0),c,.053,.027,6502444),An(o,ye(0,.075,0),c,.034,.026,3678758),Ue(a,_s,[[-.049,.04,0,0],[-.027,.044,.044,.04],[.072,.033,.034,.043],[.103,.01,0,0]],6);const l=[r,s,o];function u(d,h,m){const p=h.clone().add(ye(-.038,.158+m*.028,0)),x=p.clone().sub(d),f=x.length(),g=ye(-x.y,x.x,0).normalize(),v=Math.sqrt(Math.max(.003,.488**2-f**2*.25)),M=d.clone().lerp(p,.52).addScaledVector(g,v*(t===1?.42:-.85)),_=[d,M,p,h.clone().add(ye(0,.055,0))],E=new nr;for(let w=0;w<3;w++){const C=l[w];G1(C,_[w],_[w+1]);const S=C.quaternion.clone();if(w){const b=E.clone().invert();C.position.sub(_[w-1]).applyQuaternion(b),C.quaternion.premultiply(b)}E.copy(S),C.children.find(b=>b.isMesh).scale.y=C.scale.y,C.scale.y=1}a.position.copy(h).sub(p).applyQuaternion(E.clone().invert()),a.quaternion.copy(E).invert()}return u}function V1(i,t,e){const n=Pe(i,"Stag"),r=Pe(n,"Spine"),s=Pe(r,"Neck",.377,.054),o=Pe(s,"Skull",.567,.025),a=t?8601639:11231805;n.scale.setScalar(e),Ue(r,a,[[-.712,.052,0,0],[-.625,.021,.189,.17],[-.448,.008,.268,.212],[-.256,.02,.207,.157],[.058,-.021,.232,.194],[.32,-.01,.307,.206],[.49,.027,.267,.177],[.602,.03,.112,.132],[.614,.053,0,0]]),Ue(r,14402203,[[-.4,-.132,0,0],[.236,-.206,.082,.135],[.48,-.15,0,0]]);const c=Pe(r,"Tail",-.636,.127);Ue(c,cs,[[-.206,-.128,0,0],[-.07,-.046,.072,.064],[.032,0,0,0]]),Ue(s,a,[[-.09,0,.132,.143],[.094,-.008,.224,.168],[.348,.002,.142,.119],[.594,.023,.093,.095]]),Ue(s,cs,[[.132,-.157,0,0],[.32,-.116,.044,.069],[.54,-.071,0,0]]),Ue(o,a,[[-.124,.036,0,0],[-.064,.028,.151,.104],[.062,.033,.158,.123],[.168,.019,.098,.086],[.31,-.027,.057,.057]]),Ue(o,_s,[[.281,-.015,.054,.062],[.33,-.021,.044,.059],[.353,-.025,0,0]]),Ue(o,cs,[[.026,-.067,0,0],[.121,-.084,.032,.072],[.3,-.071,0,0]]);const l=[],u=ec(o,.117,.057,.104,.027);for(const p of[-1,1]){const x=Pe(o,"Pinna",-.029,.127,p*.068);if(l.push(x),Ue(x,a,[[0,0,.023,.026],[.116,0,.057,.039],[.251,.032,0,0]],6),Ue(x,13797992,[[.037,0,0,0,p*.02],[.115,.005,.04,.016,p*.033],[.222,.031,0,0,p*.016]],5),t){let f=ye(.031,.129,.062*p);for(const[g,[v,M,_]]of[[.045,.244,.111],[-.136,.396,.166],[-.219,.539,.214],[-.186,.71,.286]].entries()){const E=ye(v,M,_*p);An(o,f,E,.033-.006*g,g===3?.001:.027-.006*g,4664617),g<3&&An(o,E,ye(v+.145,M+.104+g*.055,p*(_+.069)),.019,.001,6504242),f=E}}}const d=U1(),h=[-1,1].flatMap(p=>[-1,1].map(x=>k1(n,p,x,a)));tc(n);let m=.65;return(p,x,f,g,v)=>{const{feet:M,cycle:_,speed:E,run:w}=d(p,e,f);n.position.set(p.x,Ci(p.x,p.z),p.z),n.rotation.y=p.dir,n.visible=Fl(v.x-p.x,v.z-p.z)<53;const C=_*2*fa,S=Kt(E*2),b=(Ci(p.x+.44*_n(p.dir),p.z-.44*Me(p.dir))-Ci(p.x-.44*_n(p.dir),p.z+.44*Me(p.dir)))/.88;r.rotation.z=Kt(Math.atan(b),-.39,.39)+.095*w*Me(C),r.position.y=.98+.012*Me(x*2.1)+S*(.022*_n(2*C)+.074*w*Me(C)),r.scale.z=1+.026*Me(x*2.1);const G=p.fear>0||Fl(v.x-p.x,v.z-p.z)<6,P=!G&&E<.07&&Me(x*.65)<-.06;m=Ne.damp(m,(P?-1.19:G?1.19:.82)-w*.64,5,f),s.rotation.z=m+.052*Me(C)*S+.024*_n(x*2.1),P&&(r.position.y-=.087*Kt(-m));const H=Math.atan2(p.z-v.z,v.x-p.x)-p.dir;o.rotation.set(0,G&&!p.fear?Kt(Math.atan2(Me(H),_n(H)),-.72,.72):.147*Me(x*1.4),-m-(P?1.08:.41)+.055*Me(x*2),"YXZ"),l.forEach((N,I)=>N.rotation.set(0,(I?1:-1)*(.64+.22*Me(x*3+I)**13),1.59+.12*Me(x+I)+.48*w,"YXZ")),c.rotation.z=w*-.9+.21*Me(x*3)**11,u(x,g,G),n.updateMatrix(),r.updateMatrix();const D=n.matrix.clone().invert();M.forEach((N,I)=>{const F=ye(N.end*.44,.012,N.side*.138).applyMatrix4(r.matrix),L=N.at.clone().applyMatrix4(D);h[I](F,L,w)})}}function H1(i,t){const e=Pe(i,"Hare"),n=Pe(e,"Back"),r=Pe(n,"Skull",.173,.146);e.visible=!1,Ue(n,t,[[-.254,.032,0,0],[-.195,.022,.138,.129],[-.046,.018,.176,.14],[.137,.027,.103,.083],[.2,.092,0,0]]),Ue(n,cs,[[-.305,.068,0,0],[-.233,.061,.064,.052],[-.16,.058,0,0]]),Ue(r,t,[[-.122,0,0,0],[0,.014,.126,.113],[.089,0,.074,.076],[.154,-.037,0,0]]);const s=ec(r,.052,.043,.103,.022),o=[];for(const a of[-1,1]){const c=Pe(r,"Ear",-.044,.092,a*.043);Ue(c,t,[[0,0,.018,.02],[.149,0,.043,.034],[.32,.01,0,0]]),Ue(c,14129276,[[.027,0,0,0,a*.022],[.132,.006,.031,.017,a*.023],[.277,0,0,0,a*.012]]);const l=Pe(n,"Haunch",-.156,.038,.083*a),u=Pe(l,"Ankle",.06,-.122),d=Pe(n,"Foreleg",.12,.011,.067*a);An(l,ye(),u.position,.085,.043,t),An(u,ye(),ye(-.113,-.074,0),.046,.023,t),An(u,ye(-.113,-.074,0),ye(.047,-.08,0),.028,.023,cs),An(d,ye(),ye(.045,-.168,0),.035,.02,t),An(d,ye(.045,-.168,0),ye(.125,-.174,0),.02,.022,cs),o.push({ear:c,thigh:l,ankle:u,fore:d})}return tc(e),(a,c,l)=>{e.visible=!0;const u=Math.pow((1+_n(a.phase))*.5,1.35)*Kt(a.speed*1.6),d=Me(a.phase)*Kt(a.speed);e.position.set(a.x,Ci(a.x,a.z),a.z),e.rotation.y=a.dir,n.position.y=.178+u*(.219+.032*a.speed)+.006*Me(c*5),n.rotation.z=-d*.25,r.rotation.z=.11+.051*Me(c*7)+d*.153,o.forEach(({ear:h,thigh:m,ankle:p,fore:x},f)=>{h.rotation.set(0,f?.28:-.28,1.75+u*.87+.32*Me(c*3+f)**11,"YXZ"),m.rotation.z=-u*.79,p.rotation.z=u*.59,x.rotation.z=u*.89-d*.239}),s(c,l,!!a.fear)}}const{sin:qo,cos:Ns,hypot:da,abs:ts,atan2:Ml}=Math;function Si(i,t,e,n=!1){return{x:i,z:t,homeX:i,homeZ:t,dir:e,goal:e,rabbit:n,speed:0,fear:0,next:0,phase:0,rest:0}}function Ou(i,t){return ue(i,t)>.52||da(i,t)>66||Xt(i,t)<.54||ts(i+8)<4.15&&ts(t-25)<4.8||t>28&&t<38&&ts(i+1.65-.24*(t-29))<.94?!1:!li.some(([e,n,r])=>ts(i-e)<r+.52&&da(i-e,t-n)<r+.52)}function Bu(i,t,e,n,r,s,o){const a=i.x-t.x,c=i.z-t.z,l=da(a,c),u=e>6?14:e>2?8.5:e>.2?3.15:2.1,d=Ml(-c,a),h=Ml(i.z-i.homeZ,i.homeX-i.x),m=o===3||o===2||s<5||s>21,p=ts(s-6)<2||ts(s-18)<2;if(i.fear=Math.max(0,i.fear-n),l<u*(i.rabbit?.8:1)&&(i.fear=i.rabbit?1.85:2.9),i.fear>0)i.goal=d+.25*qo(r*3),i.next=r+1.6,i.rest=r+.45;else if(r>=i.next){const b=da(i.x-i.homeX,i.z-i.homeZ);i.goal=b>(m?3:13)?h:i.dir+Math.random()*3.6-1.8,i.rest=r+(m?7:p?.7:2)+Math.random()*4,i.next=i.rest+2+Math.random()*5}const x=i.fear?i.rabbit?4.8:6.35:r<i.rest?0:i.rabbit?1.1:.68,f=.6+i.speed*.17;let g=null;for(const b of[0,.42,-.42,.85,-.85,1.36,-1.36,2,-2,Math.PI]){const G=i.goal+b;if(Ou(i.x+Ns(G)*f,i.z-qo(G)*f)){g=G;break}}const v=(g??h)-i.dir,M=Ml(qo(v),Ns(v)),_=n*(i.fear?5.6:1.68);x>0&&(i.dir+=Math.max(-_,Math.min(_,M)));const E=g===null?0:x*Math.max(0,Ns(M));if(i.speed+=(E-i.speed)*(1-Math.exp(-9*n)),i.speed<.025){i.speed=0;return}const w=i.speed*n*(i.rabbit?1+.94*Ns(i.phase):1),C=i.x+Ns(i.dir)*w,S=i.z-qo(i.dir)*w;if(!Ou(C,S)){i.speed=0,i.goal=g??h;return}i.x=C,i.z=S,i.phase+=i.speed*n*(i.rabbit?6:3.2)}const{sin:gr,cos:Os,hypot:xr,atan2:Yo,exp:W1}=Math;function X1(){const i=[];let t,e;return(n,r,s,o,a)=>{const c=s&&r?(s.x-t)/r:0,l=s&&r?(s.z-e)/r:0;t=s?.x,e=s?.z;const u=xr(c,l),d=u>.1&&u<5,h=d?c/u:0,m=d?l/u:0;for(let p=0;p<2;p++)for(let x=0;x<4;x++){const f=n*.151+p*2.4-x*.205,g=5+.18*gr(x*2),v=(p?17:11)+g*gr(f),M=(p?-10:14)+3.2*Os(f)+.21*gr(x*4),_=p*4+x,E=i[_]??={x:v,z:M,yaw:Yo(3.2*gr(f),g*Os(f))};let w=(v-E.x)*1.45+g*.151*Os(f),C=(M-E.z)*1.45-3.2*.151*gr(f);const S=Math.max(1,xr(w,C)/1.85);if(w/=S,C/=S,s){const H=E.x-s.x,D=E.z-s.z,N=xr(H,D)||.001,I=H*h+D*m,F=D*h-H*m,L=Kt((8-I)/3)*Kt(I/1.6)*Kt((4-Math.abs(F))/1.8),X=Math.sign(F)||1,z=Kt((5-N)/2);w=w*(1-z)+4.6*z*H/N-4*L*m*X,C=C*(1-z)+4.6*z*D/N+4*L*h*X}for(let H=p*4;H<_;H++){const D=i[H],N=E.x-D.x,I=E.z-D.z,F=xr(N,I)||.001,L=Math.max(0,(H===p*4?.94:.66)-F)*6/F;w+=N*L,C+=I*L}const b=r/Math.max(1,xr(w,C)/5);let G=E.x+w*b,P=E.z+C*b;if(s){const H=G-s.x,D=P-s.z;if(xr(H,D)<2.45){const I=Yo(D,H);G=s.x+2.45*Os(I),P=s.z+2.45*gr(I)}}if(Xt(G,P)>-.22){const H=G<12?1:-1;G=E.x+H*r*3,P=E.z-Math.sign(E.z)*r*3}if(xr(G-E.x,P-E.z)>.001){const H=Yo(E.z-P,G-E.x)-E.yaw;E.yaw+=Yo(gr(H),Os(H))*(1-W1(-r*12))}E.x=G,E.z=P,(!p||o)&&a(G,P,E.yaw,x?.52:1,x!==0)}}}const{sin:Fe,cos:ei,hypot:zu}=Math,Bs=1448225,Gu=16774357,ku=16358705;function q1(i,t){const e=z1(i),n=new fs(new Ge(1,10,7),new Ae({roughness:.89}),1250);n.frustumCulled=!1,n.instanceMatrix.setUsage(35048),i.add(n);const r=new _e,s=new _e,o=new se,a=new Lt;let c=0;function l(M,_,E,w=0,C=1){r.position.set(M,_,E),r.scale.setScalar(C),r.rotation.set(0,w,0),r.updateMatrix()}function u(M,_,E,w,C,S,b,G=0,P=0,H=0){s.position.set(M,_,E),s.scale.set(w,C,S),s.rotation.set(P,H,G,"YXZ"),s.updateMatrix(),n.setMatrixAt(c,o.multiplyMatrices(r.matrix,s.matrix)),n.setColorAt(c++,a.set(b))}function d(M,_,E,w,C,S,b){l(M,xs(M,_,S,b)+.07*w,_,E,w),u(0,.03,0,.414,.192,.201,C?14856013:8867894),u(-.11,.09,0,.33,.136,.218,C?12093252:11905696);const P=.039*Fe(S*3.4+E*4);u(.256,.177+P*.5,0,.109,.14,.109,Gu),u(.277,.304+P,0,.146,.149,.142,C?16042856:1270353),u(.445,.278+P,0,.122,.048,.073,ku);for(const H of[-1,1])u(.35,.34+P,H*.117,.019,.022,.018,Bs)}const h=new fs(new Ge(.023,5,4),new an({color:16772453}),76);h.frustumCulled=!1,i.add(h);const m=[Si(8,38,.24),Si(19,-40,2.6),Si(-31,12,.71),Si(-18,-21,1.3)],p=[Si(-13,34,.72,!0),Si(6,-45,.1,!0),Si(51,13,1.6,!0),Si(29,37,-.6,!0)],x=m.map((M,_)=>V1(i,_%2===0,_%2?.86:1)),f=Array.from({length:9},(M,_)=>H1(i,[9988422,Gu,10318151,8414025][_%4])),g=X1();function v(M,_,E,w,C,S,b,G,P){e(M,C,E,t.position),c=0;for(const[I,F]of m.entries())Bu(F,t.position,S,C,M,b,G),x[I](F,M+I*3,C,E,t.position);for(const[I,F]of p.entries())Bu(F,t.position,S,C,M,b,G),f[I](F,M+I,E);const H=Math.abs(b-18)<1.8||Math.abs(b-6)<1.8;g(M,C,P,G===2,(I,F,L,X,z)=>d(I,F,L,X,z,M,_));const D=E<.35,N=G===3?0:G===2||G===4?2:D?3:H?9:4;for(let I=0;I<N;I++){const F=I*1.91+M*(D?.44:.185),L=10+I*1.9,X=12+Fe(F)*L,z=ei(F)*L,q=Math.max(Xt(X,z)+2.8,(D?3:4+I*.91)+1.74*Fe(F*3+I));l(X,q,z,F,.61+.16*Fe(I));const Q=D?2564917:16051420,O=.85*Fe(M*(D?17:9)+I)*Math.max(.08,Fe(M*.9+I));u(0,0,0,.27,.069,.073,Q),u(.2,.046,0,.088,.077,.08,Q),u(.29,.037,0,.069,.023,.023,D?Bs:ku),u(-.249,.047,0,.124,.019,.091,Bs,-.23);for(const $ of[-1,1])u(0,.19*Fe(O),$*.19*ei(O),.117,.032,.23,D?3747397:14082027,0,-$*O),u(-.08,.38*Fe(O)+.15*Fe(O-.31),$*(.38*ei(O)+.14*ei(O-.31)),.067,.022,.21,2701127,0,-$*(O-.31),-$*.45)}h.visible=E<.55&&G<2,h.count=0;for(let I=0;I<76;I++){const F=M*(.61+.14*Fe(I))+I*5.41,L=(I<36?-2:I<56?-43:14)+Fe(I*22)*12+3.1*Fe(F),X=(I<36?35:I<56?14:-2)+ei(I*7)*10+2.7*ei(F*.86),z=Math.max(.1,Xt(L,X))+.95+.44*Fe(F*2)+.2*Fe(F*4);if(h.visible&&I%3===0)s.position.set(L,z,X),s.scale.setScalar(.68+.55*Fe(I+3*M)),s.updateMatrix(),h.setMatrixAt(h.count++,s.matrix);else if(E>.65&&G<2&&I%6===0&&Fe(.27*M+I)>.04&&zu(L-t.position.x,X-t.position.z)>1.8&&zu(L-t.position.x,X-t.position.z)<19){l(L,z,X,F,(.47+.13*ei(I))*Math.min(1,4*Fe(.27*M+I)));const q=.47+Fe(M*17+I)*.87;u(0,0,0,.069,.012,.013,Bs);for(const Q of[-1,1]){const O=[16748053,16767538,5098239,16772832][I%4];u(.026,.074*Fe(q),Q*.074*ei(q),.066,.009,.099,Bs,0,-Q*q),u(.026,.074*Fe(q),Q*.074*ei(q),.056,.013,.084,O,0,-Q*q),u(-.045,.051*Fe(q),Q*.051*ei(q),.041,.009,.063,O,0,-Q*q)}}}h.instanceMatrix.needsUpdate=!0,n.visible=c>0,n.count=c,n.instanceMatrix.needsUpdate=!0,c&&(n.instanceColor.needsUpdate=!0)}return v.burrow=(M,_)=>{const E=Si(M,_,Math.random()*6.28,!0);E.fear=3,p.length>=9&&p.splice(4,1),p.push(E)},v}function Y1(i,t,e,n){const r=new In(n?384:768,n?256:512),s=new on,o=new Uint8Array(256*256);for(let f=0;f<o.length;f++)o[f]=Ne.clamp((Xt(12+(f%256-128)*.32,((f>>8)-128)*.32)+10)*16,0,255);const a=new Ms(o,256,256,1028);a.magFilter=a.minFilter=1006,a.needsUpdate=!0;const c={clock:{value:0},wind:{value:0},ground:{value:a},reflection:{value:r.texture},vp:{value:new se},light:{value:1},sun:{value:new W}};c.rings={value:Il};const l=new vn({transparent:!0,side:2,uniforms:c,vertexShader:`
 uniform float clock,wind;
 varying vec3 pos;
 void main(){
 pos=position;
 pos.y=(.028+.045*wind)*(sin(pos.x*2.+clock)+sin(pos.z*2.6+clock*1.4)+.3*sin(pos.z*5.+pos.x*3.-clock));
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,fragmentShader:`
 uniform float clock,wind,light;
 uniform sampler2D reflection,ground;
 uniform mat4 vp;
 uniform vec3 sun;
 uniform vec3 rings[8];
 varying vec3 pos;
 float wave(vec2 p){
 return sin(p.y*4.+clock+sin(p.x*1.7+clock))+.42*sin(p.x*4.+p.y*7.-clock*1.7)+.26*sin(p.y*14.+p.x*2.+clock*2.+sin(p.x*5.));
 }
 void main(){
 vec2 p=pos.xz;
 float depth=10.+pos.y-texture2D(ground,(p-vec2(12.,0.))/81.92+vec2(.502)).r*15.9375;
 if(depth<-.24)discard;
 float w=wave(p);
 vec3 n=normalize(vec3(w-wave(p+vec2(.04,0)),1.7-wind,w-wave(p+vec2(0,.04))));
 vec3 eye=normalize(cameraPosition-pos);
 float fr=pow(1.-abs(dot(n,eye)),3.);
 vec4 uv=vp*vec4(pos.x,0.,pos.z,1.);
 vec3 ref=texture2D(reflection,clamp(uv.xy/uv.w*.5+.5+n.xz*.085,.003,.997)).rgb;
 vec3 col=mix(vec3(.079,.429,.36),vec3(.007,.08,.138),smoothstep(0.,4.,depth))*light;
 col=mix(col,ref,.12+.48*fr);
 float foam=1.-smoothstep(.08,.24,depth+.09*w);
 for(int i=0;i<8;i++){
  float age=clock-rings[i].z;
  if(age>=0.&&age<2.){
   float dist=length(p-rings[i].xy)-age*1.13;
   foam+=(1.-smoothstep(.012,.068,abs(dist))+.48*(1.-smoothstep(.01,.04,abs(dist+.23))))*(1.-.5*age);
  }
 }
 foam+=.65*(1.-smoothstep(.015,.052,abs(depth-.44+.1*w)));
 float glint=pow(max(0.,dot(reflect(-eye,n),sun)),180.);
 col+=light*(vec3(.77,.96,1.)*(foam+.29*smoothstep(1.44,1.64,w))+vec3(1.,.92,.6)*glint*3.);
 if(cameraPosition.y<0.)col=mix(vec3(.04,.48,.51)*light,vec3(.45,.9,.92)*light,abs(eye.y));
 gl_FragColor=vec4(col,clamp(.43+.24*depth+fr+foam,.48,.98));
 #include <colorspace_fragment>
 }`}),u=new Qt(new hi(60,76,128,160).rotateX(-Math.PI/2).translate(12,0,0),l);u.renderOrder=1,i.add(u);const d=[new Wi(new W(0,1,0),0)],h=new ba,m=new se,p=new ir(new W(-15,-.2,-35),new W(39,.2,35));let x=0;return(f,g,v,M)=>{c.clock.value=f,c.wind.value=g,c.light.value=v,c.sun.value.copy(M).normalize(),!(e.position.y<0||n&&x++%2)&&(e.updateMatrixWorld(),h.setFromProjectionMatrix(m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),h.intersectsBox(p)&&(s.copy(e),s.position.y*=-1,s.rotation.order="YXZ",s.rotation.x=-e.rotation.x,s.updateMatrixWorld(),c.vp.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),u.visible=!1,t.clippingPlanes=d,t.setRenderTarget(r),t.render(i,s),t.setRenderTarget(null),t.clippingPlanes=[],u.visible=!0))}}const{hypot:es,sin:Vu,cos:yl,abs:ns}=Math;function Z1(i,t,e){const n=e?38:19,r=li.filter(([l,u,d])=>es(i.x-l,i.z-u)<n+d+6);function s(l,u,d,h){let m=es(l+8,u-25)<10?10:0;for(const[p,x,f]of r){const g=p-l,v=x-u,M=Kt(g*d+v*h,0,3),_=es(g-d*M,v-h*M)-f;m=Math.max(m,4*Math.max(0,2.35-_))}return m}function o(l,u,d,h){for(const[m,p,x]of r){const f=m-l.x,g=p-l.z,v=Kt(f*u+g*d,0,h);if(v>0&&es(f-v*u,g-v*d)<x+.32)return!1}return!0}function a(l,u){let d=null,h=1/0;for(let m=0;m<72;m++){const p=t+m*Math.PI/36,x=Vu(p),f=-yl(p),g=1.6*(1-yl(p-t));for(let v=.4;v<=u&&v+g<h;v+=.4){const M=l.x+x*v,_=l.z+f*v;if(ns(M+8)<3.6&&ns(_-25)<4||ue(M,_)>.04)break;const E=Xt(M,_);if(e?E>.45:E<-2.65){if(o(l,x,f,v)){const w=v+g+(e?s(M,_,x,f):0);w<h&&(d={x:M,z:_},h=w)}break}}}return d}const c=a(i,n);if(c)return[c];for(const l of[1,-1,2,-2,0,3,-3,4]){const u=t+l*Math.PI/4,d=Vu(u),h=-yl(u);if(!o(i,d,h,2))continue;const m={x:i.x+d*2,z:i.z+h*2};if(ue(m.x,m.z)>.04||ns(m.x+8)<4&&ns(m.z-25)<5)continue;const p=a(m,n);if(p)return[m,p]}return[]}function $1(i,t){const e=es(i,t);if(e<.14)return[0,0];const n=Kt((e-.14)/.86)**1.32,r=Math.sign(i)*Math.max(0,ns(i)-.16*e),s=Math.sign(t)*Math.max(0,ns(t)-.16*e),o=n/es(r,s);return[r*o,s*o]}const Nt=i=>document.querySelector(i),{sin:ze,cos:Xn,PI:pa,hypot:Vn}=Math,tr=matchMedia("(pointer:coarse)").matches||innerWidth<760,Dn=new Mx({canvas:Nt("#view"),antialias:!tr,powerPreference:"high-performance"}),jr=wx(Dn,tr),ke=new on(65,1,.055,340),be=new kl,Ut=ke.position;ke.rotation.order="YXZ";function Ph(){Dn.setPixelRatio(Math.min(devicePixelRatio,tr?1.2:1.5)),Dn.setSize(innerWidth,innerHeight),ke.aspect=innerWidth/innerHeight,ke.fov=tr&&ke.aspect<1?76:65,ke.updateProjectionMatrix()}Ph();addEventListener("resize",Ph);const Js=new Lt,ma=new Lt,Ul=new gh(15004671,16768173,1.55),Ln=new bd(16772038,2.1);be.fog=new ya(ma,.009);be.background=Js;be.add(Ul,Ln,Ln.target);Dn.shadowMap.enabled=!0;Dn.shadowMap.autoUpdate=!1;Dn.shadowMap.type=1;Ln.castShadow=!0;Object.assign(Ln.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:205});Ln.shadow.mapSize.setScalar(tr?1024:2048);Ln.shadow.normalBias=.035;Ln.shadow.bias=-2e-4;Ln.shadow.camera.updateProjectionMatrix();const Dh={value:0},j1=M1(be,Dh),J1=Y1(be,Dn,ke,tr),Un=C1(be,ke),Lh=q1(be,ke),Li=E1(be,ke,Un.message);Un.restore(Li);const Ve=D1(be,ke,Un.message,()=>{je=7},Li),qn=R1(be,ke,Li,Un.message,i=>{we=i,Ai=mn=0}),Sr=b1(be,ke,Li,Un.message,Lh,Dn,i=>we=i),K1=F1(be,ke,Un,()=>{we=Math.min(we,-.39)},Ve,Li,qn,Sr),us=new fs(new Fn,new Ae({flatShading:!0}),96);us.frustumCulled=!1;for(let i=0;i<96;i++)us.setColorAt(i,new Lt(i%2?16152097:i%6?16757042:6614239));be.add(us);function Q1(){for(let i=0;i<48;i++){const t=i*2.39+Ye*.19,e=4+8*ze(i*9)**2,n=12+e*ze(t),r=1+e*Xn(t),s=-1.6-3.4*ze(i*6.68)**2+.22*ze(Ye*2+i);bi.position.set(n,s,r),bi.rotation.set(0,t,0),bi.scale.set(.43,.17,.11),bi.updateMatrix(),us.setMatrixAt(i*2,bi.matrix),bi.position.set(n-.43*Xn(t),s,r+.43*ze(t)+.07*ze(12*Ye+i)),bi.scale.set(.13,.19,.045),bi.updateMatrix(),us.setMatrixAt(i*2+1,bi.matrix)}us.instanceMatrix.needsUpdate=!0}const Ti=new Qt(new Ge(260,40,32),new vn({side:1,depthWrite:!1,uniforms:{aurora:{value:0},cloudNoise:{value:Jl()},cloudOffset:{value:0},cover:{value:0},sky:{value:Js},foggy:{value:ma},sun:{value:new W},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sky,foggy,sun;uniform float night,cloudOffset,cover;
 uniform sampler2D cloudNoise;
 uniform float aurora;
 float vapour(vec2 p){
  return dot(vec4(texture2D(cloudNoise,p).r,texture2D(cloudNoise,p*2.1).r,texture2D(cloudNoise,p*4.3).r,texture2D(cloudNoise,p*9.1).r),vec4(.49,.28,.15,.08));
 }
 void main(){
 vec3 d=normalize(dir);
 vec3 c=mix(foggy,sky,smoothstep(.055,.53,d.y));
 float b=distance(d,sun);
 c+=vec3(1.,.77,.43)*.37*exp(-5.*b);
 vec2 st=d.xz/(.1+max(d.y,0.))*125.;
 float r=fract(sin(dot(floor(st),vec2(31.7,127.1)))*43758.);
 c+=night*step(.993,r)*(1.-smoothstep(.05,.21,length(fract(st)-.5)));
 if(d.y>.035){
  vec2 p=d.xz/(.12+d.y)*.008+vec2(.42+cloudOffset,.63);
  float density=vapour(p);
  float edge=vapour(p+vec2(.00065,.001))-density;
  float mask=smoothstep(.445,.60,density+cover*.29)*smoothstep(.04,.23,d.y);
  vec3 cloud=mix(vec3(.065,.085,.151),vec3(.74,.49,.32),smoothstep(-.09,.065,edge));
  cloud=mix(cloud,vec3(.16,.21,.29),cover);
  float disk=distance(d,normalize(vec3(.167,.32,-1.)));
  c+=vec3(1.,.58,.22)*(1.-cover)*(1.-night*.65)*(.54*exp(-7.*disk)+2.8*(1.-smoothstep(.057,.059,disk)));
  c=mix(c,cloud*(1.-night*.91),mask*.91);
  if(aurora>0.){
   float a=atan(d.z,d.x),phase=cloudOffset*65.;
   float ribbon=d.y-.45-.1*sin(3.*a+phase)-.05*sin(7.*a-phase);
   float rays=.68+.32*sin(84.*a+4.*sin(25.*a)+phase);
   c+=aurora*night*(1.-cover)*rays*exp(-abs(ribbon)*8.)*mix(vec3(.04,.66,.45),vec3(.47,.17,.85),smoothstep(-.04,.18,ribbon));
  }
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));Ti.renderOrder=-10;be.add(Ti);const t_=new Ge(1,12,8),bi=new _e,e_=Array.from({length:9},()=>{const i=new Qt(t_,new an({color:16774887,transparent:!0,depthWrite:!1}));return be.add(i),i}),is=new Ee;for(let i=0;i<12;i++){const t=new Ee;t.position.set(kt()*18,kt()*4,kt()*8);for(const e of[-1,1]){const n=new Qt(new ci(.13,.69,3).rotateZ(-e*pa/2).translate(e*.32,0,0),new an({color:1649980}));t.add(n)}is.add(t)}be.add(is);const Be=new Float32Array((tr?2600:3900)*3);for(let i=0;i<Be.length;i++)Be[i]=kt()*32-16;const nc=new oe;nc.setAttribute("position",new Le(Be,3));const ga=document.createElement("canvas");ga.width=ga.height=32;const ic=ga.getContext("2d"),Pa=ic.createRadialGradient(16,16,0,16,16,16);Pa.addColorStop(0,"white");Pa.addColorStop(.49,"#fffffff2");Pa.addColorStop(1,"#ffffff00");ic.fillStyle=Pa;ic.fillRect(0,0,32,32);const Xi=new nh(nc,new Hl({map:new Wl(ga),size:.147,color:16777215,transparent:!0,opacity:.94,depthWrite:!1}));Xi.frustumCulled=!1;be.add(Xi);const xa=new oe,_r=new Float32Array(Be.length*2);xa.setAttribute("position",new Le(_r,3));const rs=new Ff(xa,new Ea({color:13035007,transparent:!0,opacity:.47,depthWrite:!1}));rs.frustumCulled=!1;be.add(rs);const n_=Array.from({length:14},()=>{const i=new Qt(new ci(.27,15,6),new an({color:16768921}));return be.add(i),i});let je=16,En=.35,wi=0,un=0,Kr=0,Hs=100,Nl=100,Ye=0,Cn=!1,ce=0,we=-.135,mn=0,Ai=0,ni=!1,gn={},$o=0,jo=0,Ze=[],Yn=!1,Jo=0,$i=0,ji=0,_a=!1,Ol=0,ri=!1,Ko=!1;const Ws=Nt("#cross"),Qo=Nt("#dive");function er(){Ze=[],Jo=0}Ws.onclick=()=>{if(Ze.length){er();return}Yn=!1,ri=!0,Ze=Z1(Ut,ce,Xt(Ut.x,Ut.z)<0),Ze.length||Un.message("Move past the rocks and try again")};Qo.onclick=()=>{er(),ri=!0,Yn=!(Yn||Cn)};function i_(){const i=Xt(Ut.x,Ut.z),t=qn.aboard(),e=!t&&!qn.fishing()&&!Ve.inside()&&!Ve.near()&&!Sr.active()&&!Qi.active()&&ue(Ut.x,Ut.z)<.04;document.body.classList.toggle("aboard",t),document.body.classList.toggle("swimming",e&&i<0),Ws.hidden=!e||!Ze.length&&Rh(Ut.x,Ut.z)>.23,Qo.hidden=!e||Ze.length>0||!Cn&&!Yn&&i>-2.5;const n=Ze.length?"Stop":i<0?"To shore":"Swim",r=Yn||Cn?"Surface":"Dive";Ws.textContent!==n&&(Ws.textContent=n),Qo.textContent!==r&&(Qo.textContent=r),Ws.classList.toggle("active",!!Ze.length)}const Qi=Lx(ke,Li,Un.message,(i,t)=>{ce=i,we=t,ni=!1,Ai=mn=0});Nt("#descend").onclick=()=>{Sr.reset(),Qi.enter(ce,we)};const Ih={Gem:Jx,KeyRound:Qx,ArrowDown:zx,Archive:Bx,Shovel:u1,Mountain:s1,Check:Hx,Undo2:p1,Backpack:kx,Ship:c1,Fish:$x,Hand:Kx,DoorOpen:Yx,Lightbulb:e1,Bed:Vx,Flame:jx,Layers:t1,Send:l1,Feather:Zx,Sailboat:a1,Waves:m1,MapPin:n1,Sun:d1,Cloud:qx,CloudRain:Xx,CloudLightning:Wx,Snowflake:f1,Maximize:i1,Mouse:o1,SlidersHorizontal:h1,ArrowUp:Gx,Moon:r1},r_=["Clear","Cloudy","Rain","Storm","Snow"],va=Nt("#weatherChoice");function Fh(i){wi=i,va.value=String(i),document.querySelectorAll("nav button").forEach((t,e)=>{t.classList.toggle("active",e===i),t.setAttribute("aria-pressed",String(e===i))}),i===3&&(Kr=1)}va.onchange=()=>Fh(Number(va.value));r_.forEach((i,t)=>{const e=document.createElement("button");e.innerHTML='<i data-lucide="'+["sun","cloud","cloud-rain","cloud-lightning","snowflake"][t]+'"></i>'+i,va.add(new Option(i,t)),e.onclick=()=>Fh(t),Nt("nav").append(e)});Nt("nav button").click();Kl({icons:Ih});const s_=["N","NE","E","SE","S","SW","W","NW"];for(let i=-12;i<=84;i++){const t=document.createElement("span");t.style.left=i*14+"px",i%9===0&&(t.className="major",t.textContent=s_[(i/9+8)%8]),Nt("#ticks").append(t)}function rc(i){er(),Yn=!1,$i=ji=0,ri=!1,qn.reset(),Sr.reset();const[,t,e,n]=ai[i];Ut.set(t,Math.max(.49,Xt(t,e)+1.75)-ue(t,e),e),ce=!i&&innerWidth<innerHeight?-.31:n,we=-.085,Ai=mn=0,Nt("#travel").hidden=!0}ai.forEach(([i],t)=>{const e=document.createElement("button");e.textContent=i,e.onclick=()=>rc(t),Nt("#travel").append(e)});rc(0);const Ma=Nt("#map canvas").getContext("2d");for(let i=0;i<360;i+=2)for(let t=0;t<360;t+=2){const e=(i-180)/1.43,n=(t-180)/1.43,r=Xt(e,n),s=new Lt(r<0?2526625:v1(e,n,r));s.multiplyScalar(.68+.27*kt()+.31*(r-Xt(e+1,n))),Ma.fillStyle="#"+s.getHexString(),Ma.fillRect(i,t,2,2)}Ma.fillStyle="#6b2c13";Ma.fillRect(163,211,10,9);Li.visit=i=>{rc(Pn(i.x,i.z));for(let t=0;t<25;t++){const e=t*2.4,n=t===24?0:2.8,r=i.x-ze(e)*n,s=i.z+Xn(e)*n;if(!(n&&(Xt(r,s)<.35||ue(r,s)>.1||li.some(([o,a,c])=>Vn(r-o,s-a)<c+.32)))){ce=e,we=-.2,Ut.set(r,Xt(r,s)+1.72,s);break}}Nt("#pack").hidden=!0};function Da(i){const t=Nt(i).hidden;Nt("#pack").hidden=Nt("#panel").hidden=Nt("#travel").hidden=!0,Nt(i).hidden=!t}Nt("#settings").onclick=Nt("#time").onclick=()=>Da("#panel");Nt("#bag").onclick=()=>Da("#pack");Nt("#map").onclick=()=>Da("#travel");Nt("#help").onclick=()=>Nt("#panel p").hidden=!Nt("#panel p").hidden;Nt("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Nt("#flock").onclick=()=>{Hs=0,Nt("#panel").hidden=!0};Nt("#meteor").onclick=()=>{je=22,Nl=0,we=.29,Nt("#panel").hidden=!0};const Hu=()=>[Math.floor(je),Math.floor(je%1*60)].map(i=>String(i).padStart(2,"0")).join(":");Nt("#hour").oninput=i=>je=+i.target.value;Nt("#wind").oninput=i=>En=i.target.value/100;let Ei,Sl,ss;Nt("#sound").oninput=()=>{if(!Ei){Ei=new AudioContext;const i=Ei.createBuffer(1,Ei.sampleRate*3,Ei.sampleRate),t=i.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=kt()*2-1;const e=Ei.createBufferSource();e.buffer=i,e.loop=!0,ss=Ei.createBiquadFilter(),Sl=Ei.createGain(),e.connect(ss).connect(Sl).connect(Ei.destination),e.start()}Sl.gain.value=Nt("#sound").value*.003};addEventListener("keydown",i=>{Ve.exhibit.active()||(/^(Arrow|Key[WASDC]$|Space$)/.test(i.code)&&(er(),ri=!1,Yn=!1),gn[i.code]=!0,i.code==="Space"&&!i.repeat&&(ni=!0,i.preventDefault()),i.code==="KeyI"&&!i.repeat&&Da("#pack"),i.code==="KeyH"&&!i.repeat&&document.body.classList.toggle("hidden"),i.code==="Escape"&&(Nt("#pack").hidden=Nt("#panel").hidden=Nt("#travel").hidden=!0))});addEventListener("keyup",i=>gn[i.code]=!1);addEventListener("blur",()=>{gn={},er(),$i=ji=0});function sc(i,t,e,n){let r;i.onpointerdown=o=>{r==null&&(r=o.pointerId,i.setPointerCapture(r),t(o))},i.onpointermove=o=>{r===o.pointerId&&e(o)};function s(){r!=null&&(r=null,n())}i.onlostpointercapture=i.onpointercancel=o=>{r===o.pointerId&&s()},addEventListener("blur",s)}let bl,El,si;Nt("#view").addEventListener("pointerup",i=>{!Qi.active()&&!qn.aboard()&&!qn.fishing()&&!Ve.inside()&&si&&si.id===i.pointerId&&Vn(i.clientX-si.x,i.clientY-si.y)<6&&Un.tap(i.clientX,i.clientY),si=null});sc(Nt("#view"),i=>{_a=!0,si=Nt("#pack").hidden&&Nt("#travel").hidden&&Nt("#panel").hidden?{x:i.clientX,y:i.clientY,id:i.pointerId}:null,bl=i.clientX,El=i.clientY,Nt("#pack").hidden=Nt("#travel").hidden=Nt("#panel").hidden=!0},i=>{const t=i.clientX-bl,e=i.clientY-El;i.pointerType==="touch"?($i+=t*.0054,ji-=e*.0033,Ol=Ye,Ko=!1,si&&Vn(i.clientX-si.x,i.clientY-si.y)>6&&(si=null)):(ce+=t*.005,we=Kt(we-e*.005,-1.47,1.47)),bl=i.clientX,El=i.clientY},()=>{_a=!1,Ol=Ye});let oc=0,ac=0;function Wu(i){const t=Nt("#stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,r=Math.max(43,Vn(e,n));[oc,ac]=$1(e/r,-n/r),ri=!0,er(),Nt("#stick b").style.transform="translate("+38*e/r+"px,"+38*n/r+"px)"}sc(Nt("#stick"),Wu,Wu,()=>{oc=ac=$o=jo=0,Nt("#stick b").style.transform=""});sc(Nt("#jump"),()=>{ni=gn.Space=!0},()=>{},()=>gn.Space=!1);let os=0,Xs=!1;Nt("#quiet").onclick=()=>{Xs=!Xs,Nt("#quiet").classList.toggle("active",Xs),Nt("#quiet").setAttribute("aria-pressed",Xs)};function Xu(i){const t=1-Math.exp(-28*i);($i||ji)&&(ce+=$i*t,we=Kt(we+ji*t,-1.47,1.47),$i*=1-t,ji*=1-t,Vn($i,ji)<1e-4&&($i=ji=0)),$o=Ne.damp($o,oc,17,i),jo=Ne.damp(jo,ac,17,i),(qn.aboard()||qn.fishing()||Sr.active()||Qi.active())&&(er(),Yn=!1);const e=(s,o)=>+!!(gn[s]||gn[o]),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown")+jo,r=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft")+$o;if(Qi.active())Qi.move(n,r,ce,i,gn.ShiftLeft?8:4.5),ke.rotation.set(we,-ce,0,"YXZ"),ni=!1,mn=0;else if(Sr.move())ni=!1,Ai=mn=os=0,Cn=!1,ke.rotation.set(we,-ce,0,"YXZ");else if(qn.aboard())qn.move(n,r,ce,i),ni=!1,Ai=mn=os=0,Cn=!1,ke.rotation.set(we,-ce,0,"YXZ"),Nt("#region").textContent="Glasswater Lake";else{const s=(Xs||gn.KeyZ?1.2:gn.ShiftLeft||gn.ShiftRight?9:ri?3.85:4.4)*(Li.fed()?1.35:1)*i/Math.max(1,Vn(n,r));let o=Ut.x+(ze(ce)*n+Xn(ce)*r)*s,a=Ut.z+(ze(ce)*r-Xn(ce)*n)*s;if(Ze.length){const d=Ze[0].x-Ut.x,h=Ze[0].z-Ut.z,m=Vn(d,h),p=Math.atan2(d,-h)-ce;_a||(ce+=Kt(Math.atan2(ze(p),Xn(p)),-3*i,3*i));const x=Math.min(1,i*4.4/Math.max(.001,m));o=Ut.x+d*x,a=Ut.z+h*x}ri&&!_a&&!Sr.active()&&!Yn&&(Ze.length||Ye-Ol>.85&&n>.2)&&(Math.abs(we)>.48&&(Ko=!0),(Ze.length||Ko)&&(we=Ne.damp(we,-.12,Ze.length?4:2,i)),Math.abs(we+.12)<.02&&(Ko=!1));for(const[d,h,m]of li){const p=Vn(o-d,a-h);p<m+.23&&p>0&&(o=d+(o-d)*(m+.23)/p,a=h+(a-h)*(m+.23)/p)}[o,a]=Ve.resolve(o,a);const c=ue(Ut.x,Ut.z);c>.04&&c-ue(o,a)>Vn(o-Ut.x,a-Ut.z)*1.15+.008&&Ut.y<=Xt(Ut.x,Ut.z)-c+1.82&&!ni&&(o=Ut.x,a=Ut.z),os=i>0?Vn(Ut.x-o,Ut.z-a)/i:0,Ze.length&&(Vn(o-Ze[0].x,a-Ze[0].z)<.08&&Ze.shift(),Jo=os<.4?Jo+i:0,Jo>.45&&(er(),Un.message("Path blocked · try a different angle"))),Ut.x=hn(o),Ut.z=hn(a),(Ut.x!==o||Ut.z!==a)&&(o=Ut.x,a=Ut.z,Un.message("Over the horizon · "+ai[Pn(o,a)][0]));const l=ue(o,a),u=Ve.floor(o,a,Xt(o,a)-l)+1.72;if(u>-.12&&(Yn=!1),!l&&u<.49&&Ut.y<.75){const d=gn.Space?-5:gn.KeyC?4:ri?Yn?2.6:-4:n&&Math.abs(we)>.23?-n*ze(we)*5:0;Ai=Kt(Ai+i*d,0,.49-u),Ut.y=Ne.damp(Ut.y,.49-Ai,9,i),mn=0}else Ai=0,ni&&!Ve.inside()&&!Ve.near()&&Ut.y<=u+.12&&(mn=6.7),ri&&!l&&mn===0&&!ni&&Ut.y-u<.35?Ut.y=Ne.damp(Ut.y,u,19,i):(mn-=19*i,Ut.y+=mn*i),Ut.y<u&&(Ut.y=ri&&!l&&!Ve.near()&&mn===0?Math.max(Ut.y,u-.13):u,mn=0);(Ve.inside()||Ve.near())&&(Ut.y=Math.min(Ut.y,u+.14)),ni=!1,Cn=!l&&Ut.y<0,ke.rotation.set(we,-ce,0,"YXZ"),Nt("#region").textContent=Ve.inside()?"Lake Cottage":Cn?"Underwater":l>.32?"Pit · "+Math.max(0,Xt(o,a)+1.72-Ut.y).toFixed(1)+" m":u<1.4?ai[4][0]:ai[Pn(o,a)][0]}tr&&i_(),Nt("#ticks").style.transform="translateX("+-((ce/(2*pa)%1+1)%1)*1008+"px)",Nt("#map span").style.transform="translate(-50%,-50%) rotate("+ce+"rad)",Nt("#map span").style.left=50+Ut.x*.38+"%",Nt("#map span").style.top=50+Ut.z*.38+"%"}let qu=performance.now(),Yu=new W(100,0,0),Zu=-1;function ta(i){const t=Kt((i-qu)/1e3,0,.06);if(qu=i,Ye+=t,Hs+=t,Nl+=t,Ve.exhibit.active()){jr.begin(),Ve.exhibit.render(Dn,be),jr.finish(),requestAnimationFrame(ta);return}if(Qi.active()){Xu(t),jr.begin(),Qi.render(Dn,Ye,t),jr.finish(),ss&&(ss.frequency.value=180),requestAnimationFrame(ta);return}Ve.update(Ye,t),Xu(t),Dh.value=Ye,Q1(),Nt("#cycle").checked&&(je=(je+t*.12)%24),Nt("#hour").value=je,Nt("#time span").textContent=Hu();const e=je>=6&&je<18?"sun":"moon";Nt("#time svg").getAttribute("data-lucide")!==e&&(Nt("#time svg").setAttribute("data-lucide",e),Kl({icons:Ih})),document.querySelectorAll("output").forEach((c,l)=>c.value=[Hu(),Math.round(En*100)+"%",Nt("#sound").value+"%"][l]),un=Ne.damp(un,[0,.46,.72,.9,.46][wi],6,t),wi===3&&kt()<t*.27&&(Kr=1),Kr=Math.max(0,Kr-t*4);const n=Kt((ze((je-6)*pa/12)+.14)*2.4),r=Math.exp(-(((Math.abs(je-12)-5.8)*1.25)**2)),s=n*(1-un*.73),o=(je-12)*pa/12,a=Ti.material.uniforms.sun.value;if(a.set(ze(o),Math.abs(Xn(o))+.18,.38).normalize(),Ln.position.copy(Ut).addScaledVector(a,104),Ln.target.position.copy(Ut),Ln.color.set(16766109).lerp(new Lt(16742195),r),Ln.intensity=.18+n*2.65*(1-un)+Kr*2,Ul.intensity=.38+s*.94+Kr*2,Ul.color.set(8625657).lerp(new Lt(11979245),n),Js.set(1055810).lerp(new Lt(4547707),n).lerp(new Lt(3684684),un),ma.set(2504025).lerp(new Lt(16767922),n).lerp(new Lt(16750183),r).lerp(new Lt(7436423),un),be.fog.color.copy(ma),be.fog.density=.009+un*.021+j1(Ut)*.032,Ti.material.uniforms.aurora.value=Li.complete()?1:0,Cn&&(Js.set(554634),be.fog.color.copy(Js),be.fog.density=.087),Ti.visible=!Cn,Ti.position.copy(Ut),Ti.material.uniforms.night.value=1-n,Ti.material.uniforms.cloudOffset.value+=t*(7e-5+En*51e-5),Ti.material.uniforms.cover.value=un,e_.forEach((c,l)=>{c.visible=Ve.burning();const u=(Ye*.18+l/9)%1;c.position.set(-6.26+u*u*En*9,8.4+4*u,24.29),c.scale.setScalar(.25+u*.69),c.material.opacity=(.13+.19*n)*(1-u)}),is.position.set(Ut.x+ze(ce)*37+Xn(ce)*(Hs*3-18),Ut.y+9,Ut.z-Xn(ce)*37+ze(ce)*(Hs*3-18)),is.rotation.y=-ce,is.visible=Hs<20,is.children.forEach((c,l)=>c.children.forEach((u,d)=>u.rotation.z=(d?1:-1)*(.25+.6*ze(Ye*5+l)))),n_.forEach((c,l)=>{const u=Nl-l*.39;c.visible=u>0&&u<1.9,c.position.set(Ut.x+ze(ce)*58+Xn(ce)*(u*24-35+l%4*12),Ut.y+51-25*u,Ut.z-Xn(ce)*58+ze(ce)*(u*24-35+l%4*12)),c.rotation.set(0,-ce,.76,"YXZ")}),Xi.visible=wi===4&&!Cn&&!Ve.inside(),rs.visible=(wi===2||wi===3)&&!Cn&&!Ve.inside(),Xi.visible||rs.visible){rs.position.copy(Ut),Xi.position.copy(Ut);const c=wi===3;xa.setDrawRange(0,Math.floor(Be.length/3*(c?1:.73))*2),rs.material.opacity=c?.61:.47;for(let l=0;l<Be.length;l+=3)Be[l]+=t*(Xi.visible?En*2+.52*ze(l+Ye*1.8):En*8+(c?5:0)),Be[l]>16&&(Be[l]-=32),Be[l]<-16&&(Be[l]+=32),Be[l+1]-=t*(Xi.visible?1.25+l%7*.18:c?24:17),Be[l+1]<-16&&(Be[l+1]+=32),_r[l*2]=Be[l],_r[l*2+1]=Be[l+1],_r[l*2+2]=Be[l+2],_r[l*2+3]=Be[l]-.23*En-(c?.15:0),_r[l*2+4]=Be[l+1]+(c?.63:.45),_r[l*2+5]=Be[l+2];Xi.visible?nc.attributes.position.needsUpdate=!0:xa.attributes.position.needsUpdate=!0}ss&&(ss.frequency.value=Cn?150:420+En*300+un*1800+100*ze(Ye)),(Yu.distanceTo(Ut)>8||Math.abs(Zu-je)>.12)&&(Yu.copy(Ut),Zu=je,Dn.shadowMap.needsUpdate=!0),Un.update(Ye,t,En+un*.5),K1(Ye,t,En+un*.5,wi,je,os),Lh(Ye,En+un*.5,n,un,t,os,je,wi,qn.hull()),J1(Ye,En+un*.5,s+.13,a),jr.begin(),Dn.render(be,ke),jr.finish(),requestAnimationFrame(ta)}requestAnimationFrame(i=>{ta(i),requestAnimationFrame(()=>window.dispatchEvent(new Event("wildreach-ready")))});
