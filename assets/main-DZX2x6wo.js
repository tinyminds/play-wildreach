const vn="srgb",ds="srgb-linear",aa="linear",he="srgb";const yc="300 es";function Zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){const i=la("canvas");return i.style.display="block",i}const Sc={};function ca(...i){const t="THREE."+i.shift();console.log(t,...i)}function tf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=tf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=tf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ua(...i){const t=i.join(" ");t in Sc||(Sc[t]=!0,Yt(...i))}function jf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Jf={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bc=1234567;const $s=Math.PI/180,eo=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Vl(i,t){return(i%t+t)%t}function Kf(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Qf(i,t,e){return i!==t?(e-i)/(t-i):0}function js(i,t,e){return(1-e)*i+e*t}function th(i,t,e,n){return js(i,t,1-Math.exp(-e*n))}function eh(i,t=1){return t-Math.abs(Vl(i,t*2)-t)}function nh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ih(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sh(i,t){return i+Math.random()*(t-i)}function oh(i){return i*(.5-Math.random())}function ah(i){i!==void 0&&(bc=i);let t=bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lh(i){return i*$s}function ch(i){return i*eo}function uh(i){return(i&i-1)===0&&i!==0}function fh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dh(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),d=s((t-n)/2),f=o((t-n)/2),g=s((n-t)/2),p=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*g,a*l);break;case"YXY":i.set(c*g,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*g,a*u,a*l);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ne={DEG2RAD:$s,RAD2DEG:eo,generateUUID:ui,clamp:ie,euclideanModulo:Vl,mapLinear:Kf,inverseLerp:Qf,lerp:js,damp:th,pingpong:eh,smoothstep:nh,smootherstep:ih,randInt:rh,randFloat:sh,randFloatSpread:oh,seededRandom:ah,degToRad:lh,radToDeg:ch,isPowerOfTwo:uh,ceilPowerOfTwo:fh,floorPowerOfTwo:hh,setQuaternionFromProperEuler:dh,normalize:de,denormalize:Yn};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],f=s[o+0],g=s[o+1],p=s[o+2],x=s[o+3];if(d!==x||c!==f||l!==g||u!==p){let h=c*f+l*g+u*p+d*x;h<0&&(f=-f,g=-g,p=-p,x=-x,h=-h);let m=1-a;if(h<.9995){const v=Math.acos(h),M=Math.sin(v);m=Math.sin(m*v)/M,a=Math.sin(a*v)/M,c=c*m+f*a,l=l*m+g*a,u=u*m+p*a,d=d*m+x*a}else{c=c*m+f*a,l=l*m+g*a,u=u*m+p*a,d=d*m+x*a;const v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[o],f=s[o+1],g=s[o+2],p=s[o+3];return t[e]=a*p+u*d+c*g-l*f,t[e+1]=c*p+u*f+l*d-a*g,t[e+2]=l*p+u*g+a*f-c*d,t[e+3]=u*p-a*d-c*f-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(s/2),f=c(n/2),g=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=f*u*d+l*g*p,this._y=l*g*d-f*u*p,this._z=l*u*p+f*g*d,this._w=l*u*d-f*g*p;break;case"YXZ":this._x=f*u*d+l*g*p,this._y=l*g*d-f*u*p,this._z=l*u*p-f*g*d,this._w=l*u*d+f*g*p;break;case"ZXY":this._x=f*u*d-l*g*p,this._y=l*g*d+f*u*p,this._z=l*u*p+f*g*d,this._w=l*u*d-f*g*p;break;case"ZYX":this._x=f*u*d-l*g*p,this._y=l*g*d+f*u*p,this._z=l*u*p-f*g*d,this._w=l*u*d+f*g*p;break;case"YZX":this._x=f*u*d+l*g*p,this._y=l*g*d+f*u*p,this._z=l*u*p-f*g*d,this._w=l*u*d-f*g*p;break;case"XZY":this._x=f*u*d-l*g*p,this._y=l*g*d-f*u*p,this._z=l*u*p+f*g*d,this._w=l*u*d+f*g*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-l)*g,this._z=(o-r)*g}else if(n>a&&n>d){const g=2*Math.sqrt(1+n-a-d);this._w=(u-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+l)/g}else if(a>d){const g=2*Math.sqrt(1+a-n-d);this._w=(s-l)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+u)/g}else{const g=2*Math.sqrt(1+d-n-a);this._w=(o-r)/g,this._x=(s+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new H,Ec=new rr;class Qt{constructor(t,e,n,r,s,o,a,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],g=n[5],p=n[8],x=r[0],h=r[3],m=r[6],v=r[1],M=r[4],_=r[7],T=r[2],A=r[5],C=r[8];return s[0]=o*x+a*v+c*T,s[3]=o*h+a*M+c*A,s[6]=o*m+a*_+c*C,s[1]=l*x+u*v+d*T,s[4]=l*h+u*M+d*A,s[7]=l*m+u*_+d*C,s[2]=f*x+g*v+p*T,s[5]=f*h+g*M+p*A,s[8]=f*m+g*_+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,f=a*c-u*s,g=l*s-o*c,p=e*d+n*f+r*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=d*x,t[1]=(r*l-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=f*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=g*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ka.makeScale(t,e)),this}rotate(t){return this.premultiply(ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new Qt,wc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ph(){const i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===he&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(r.r=cs(r.r),r.g=cs(r.g),r.b=cs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ua("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ua("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:t,whitePoint:n,transfer:aa,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:he,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}const oe=ph();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Rr;class mh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rr===void 0&&(Rr=la("canvas")),Rr.width=t.width,Rr.height=t.height;const r=Rr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=la("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Li(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gh=0;class Hl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Va(r[o].image)):s.push(Va(r[o]))}else s=Va(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}let xh=0;const Ha=new H;class tn extends ys{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,l=tn.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=ui(),this.name="",this.source=new Hl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=300;tn.DEFAULT_ANISOTROPY=1;class De{constructor(t=0,e=0,n=0,r=1){De.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],g=c[5],p=c[9],x=c[2],h=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-h)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+h)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(g+1)/2,T=(m+1)/2,A=(u+f)/4,C=(d+x)/4,S=(p+h)/4;return M>_&&M>T?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=C/n):_>T?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=A/r,s=S/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=C/s,r=S/s),this.set(n,r,s,e),this}let v=Math.sqrt((h-p)*(h-p)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(h-p)/v,this.y=(d-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _h extends ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];const r={width:t,height:e,depth:n.depth},s=new tn(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Hl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends _h{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ef extends tn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vh extends tn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ae{constructor(t,e,n,r,s,o,a,c,l,u,d,f,g,p,x,h){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,d,f,g,p,x,h)}set(t,e,n,r,s,o,a,c,l,u,d,f,g,p,x,h){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=g,m[7]=p,m[11]=x,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,r=1/Pr.setFromMatrixColumn(t,0).length(),s=1/Pr.setFromMatrixColumn(t,1).length(),o=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const f=o*u,g=o*d,p=a*u,x=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=g+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+g*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,g=c*d,p=l*u,x=l*d;e[0]=f+x*a,e[4]=p*a-g,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=g*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,g=c*d,p=l*u,x=l*d;e[0]=f-x*a,e[4]=-o*d,e[8]=p+g*a,e[1]=g+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,g=o*d,p=a*u,x=a*d;e[0]=c*u,e[4]=p*l-g,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=g*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,g=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-f*d,e[8]=p*d+g,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=g*d+p,e[10]=f-x*d}else if(t.order==="XZY"){const f=o*c,g=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+x,e[5]=o*u,e[9]=g*d-p,e[2]=p*d-g,e[6]=a*u,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mh,t,yh)}lookAt(t,e,n){const r=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ni.crossVectors(n,pn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ni.crossVectors(n,pn)),Ni.normalize(),co.crossVectors(pn,Ni),r[0]=Ni.x,r[4]=co.x,r[8]=pn.x,r[1]=Ni.y,r[5]=co.y,r[9]=pn.y,r[2]=Ni.z,r[6]=co.z,r[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],g=n[13],p=n[2],x=n[6],h=n[10],m=n[14],v=n[3],M=n[7],_=n[11],T=n[15],A=r[0],C=r[4],S=r[8],E=r[12],G=r[1],P=r[5],V=r[9],N=r[13],W=r[2],z=r[6],O=r[10],L=r[14],$=r[3],k=r[7],I=r[11],q=r[15];return s[0]=o*A+a*G+c*W+l*$,s[4]=o*C+a*P+c*z+l*k,s[8]=o*S+a*V+c*O+l*I,s[12]=o*E+a*N+c*L+l*q,s[1]=u*A+d*G+f*W+g*$,s[5]=u*C+d*P+f*z+g*k,s[9]=u*S+d*V+f*O+g*I,s[13]=u*E+d*N+f*L+g*q,s[2]=p*A+x*G+h*W+m*$,s[6]=p*C+x*P+h*z+m*k,s[10]=p*S+x*V+h*O+m*I,s[14]=p*E+x*N+h*L+m*q,s[3]=v*A+M*G+_*W+T*$,s[7]=v*C+M*P+_*z+T*k,s[11]=v*S+M*V+_*O+T*I,s[15]=v*E+M*N+_*L+T*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],g=t[14],p=t[3],x=t[7],h=t[11],m=t[15],v=c*g-l*f,M=a*g-l*d,_=a*f-c*d,T=o*g-l*u,A=o*f-c*u,C=o*d-a*u;return e*(x*v-h*M+m*_)-n*(p*v-h*T+m*A)+r*(p*M-x*T+m*C)-s*(p*_-x*A+h*C)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],g=t[11],p=t[12],x=t[13],h=t[14],m=t[15],v=e*a-n*o,M=e*c-r*o,_=e*l-s*o,T=n*c-r*a,A=n*l-s*a,C=r*l-s*c,S=u*x-d*p,E=u*h-f*p,G=u*m-g*p,P=d*h-f*x,V=d*m-g*x,N=f*m-g*h,W=v*N-M*V+_*P+T*G-A*E+C*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/W;return t[0]=(a*N-c*V+l*P)*z,t[1]=(r*V-n*N-s*P)*z,t[2]=(x*C-h*A+m*T)*z,t[3]=(f*A-d*C-g*T)*z,t[4]=(c*G-o*N-l*E)*z,t[5]=(e*N-r*G+s*E)*z,t[6]=(h*_-p*C-m*M)*z,t[7]=(u*C-f*_+g*M)*z,t[8]=(o*V-a*G+l*S)*z,t[9]=(n*G-e*V-s*S)*z,t[10]=(p*A-x*_+m*v)*z,t[11]=(d*_-u*A-g*v)*z,t[12]=(a*E-o*P-c*S)*z,t[13]=(e*P-n*E+r*S)*z,t[14]=(x*M-p*T-h*v)*z,t[15]=(u*T-d*M+f*v)*z,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,d=a+a,f=s*l,g=s*u,p=s*d,x=o*u,h=o*d,m=a*d,v=c*l,M=c*u,_=c*d,T=n.x,A=n.y,C=n.z;return r[0]=(1-(x+m))*T,r[1]=(g+_)*T,r[2]=(p-M)*T,r[3]=0,r[4]=(g-_)*A,r[5]=(1-(f+m))*A,r[6]=(h+v)*A,r[7]=0,r[8]=(p+M)*C,r[9]=(h-v)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Pr.set(r[0],r[1],r[2]).length();const a=Pr.set(r[4],r[5],r[6]).length(),c=Pr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Gn.copy(this);const l=1/o,u=1/a,d=1/c;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,e.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2*s/(e-t),d=2*s/(n-r),f=(e+t)/(e-t),g=(n+r)/(n-r);let p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===2e3)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===2001)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2/(e-t),d=2/(n-r),f=-(e+t)/(e-t),g=-(n+r)/(n-r);let p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===2e3)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===2001)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pr=new H,Gn=new ae,Mh=new H(0,0,0),yh=new H(1,1,1),Ni=new H,co=new H,pn=new H,Ac=new ae,Cc=new rr;class Qn{constructor(t=0,e=0,n=0,r=Qn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qn.DEFAULT_ORDER="XYZ";let Wl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sh=0;const Rc=new H,Dr=new rr,_i=new ae,uo=new H,Es=new H,bh=new H,Eh=new rr,Pc=new H(1,0,0),Dc=new H(0,1,0),Lc=new H(0,0,1),Ic={type:"added"},wh={type:"removed"},Lr={type:"childadded",child:null},Wa={type:"childremoved",child:null};class _e extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new H,e=new Qn,n=new rr,r=new H(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new Qt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Rc.copy(t).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Es,uo,this.up):_i.lookAt(uo,Es,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(_i),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wh),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Eh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),g=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}_e.DEFAULT_UP=new H(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Se extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Th={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const h=e.getJointPose(x,n),m=this._getHandJoint(l,x);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),g=.02,p=.005;l.inputState.pinching&&f>g+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=g-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Th)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=oe.workingColorSpace){if(t=Vl(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=qa(o,s,t+1/3),this.g=qa(o,s,t),this.b=qa(o,s,t-1/3)}return oe.colorSpaceToWorking(this,r),this}setStyle(t,e=vn){function n(s){s!==void 0&&parseFloat(s)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){const n=nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return oe.workingToColorSpace(Qe.copy(this),t),Math.round(ie(Qe.r*255,0,255))*65536+Math.round(ie(Qe.g*255,0,255))*256+Math.round(ie(Qe.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Qe.copy(this),e);const n=Qe.r,r=Qe.g,s=Qe.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=vn){oe.workingToColorSpace(Qe.copy(this),t);const e=Qe.r,n=Qe.g,r=Qe.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(fo);const n=js(Oi.h,fo.h,e),r=js(Oi.s,fo.s,e),s=js(Oi.l,fo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new Lt;Lt.NAMES=nf;class Aa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new Aa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xl extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const kn=new H,vi=new H,Ya=new H,Mi=new H,Ir=new H,Fr=new H,Fc=new H,Za=new H,$a=new H,ja=new H,Ja=new De,Ka=new De,Qa=new De;class Pn{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),kn.subVectors(t,e),r.cross(kn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){kn.subVectors(r,e),vi.subVectors(n,e),Ya.subVectors(t,e);const o=kn.dot(kn),a=kn.dot(vi),c=kn.dot(Ya),l=vi.dot(vi),u=vi.dot(Ya),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,g=(l*c-a*u)*f,p=(o*u-a*c)*f;return s.set(1-g-p,p,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ja.setScalar(0),Ka.setScalar(0),Qa.setScalar(0),Ja.fromBufferAttribute(t,e),Ka.fromBufferAttribute(t,n),Qa.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ja,s.x),o.addScaledVector(Ka,s.y),o.addScaledVector(Qa,s.z),o}static isFrontFacing(t,e,n,r){return kn.subVectors(n,e),vi.subVectors(t,e),kn.cross(vi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),kn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Ir.subVectors(r,n),Fr.subVectors(s,n),Za.subVectors(t,n);const c=Ir.dot(Za),l=Fr.dot(Za);if(c<=0&&l<=0)return e.copy(n);$a.subVectors(t,r);const u=Ir.dot($a),d=Fr.dot($a);if(u>=0&&d<=u)return e.copy(r);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ir,o);ja.subVectors(t,s);const g=Ir.dot(ja),p=Fr.dot(ja);if(p>=0&&g<=p)return e.copy(s);const x=g*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Fr,a);const h=u*p-g*d;if(h<=0&&d-u>=0&&g-p>=0)return Fc.subVectors(s,r),a=(d-u)/(d-u+(g-p)),e.copy(r).addScaledVector(Fc,a);const m=1/(h+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Ir,o).addScaledVector(Fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class sr{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),po.subVectors(this.max,ws),Ur.subVectors(t.a,ws),Nr.subVectors(t.b,ws),Or.subVectors(t.c,ws),Bi.subVectors(Nr,Ur),zi.subVectors(Or,Nr),lr.subVectors(Ur,Or);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-lr.z,lr.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,lr.z,0,-lr.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-lr.y,lr.x,0];return!tl(e,Ur,Nr,Or,po)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,Ur,Nr,Or,po))?!1:(mo.crossVectors(Bi,zi),e=[mo.x,mo.y,mo.z],tl(e,Ur,Nr,Or,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const yi=[new H,new H,new H,new H,new H,new H,new H,new H],Vn=new H,ho=new sr,Ur=new H,Nr=new H,Or=new H,Bi=new H,zi=new H,lr=new H,ws=new H,po=new H,mo=new H,cr=new H;function tl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){cr.fromArray(i,s);const a=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),c=t.dot(cr),l=e.dot(cr),u=n.dot(cr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Oe=new H,go=new yt;let Ah=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ah++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class rf extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sf extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ch=new sr,Ts=new H,el=new H;class Tr{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ch.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ts,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(el)),this.expandByPoint(Ts.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Rh=0;const bn=new ae,nl=new _e,Br=new H,mn=new sr,As=new sr,qe=new H;class se extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zf(t)?sf:rf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];As.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(mn.min,As.min),mn.expandByPoint(qe),qe.addVectors(mn.max,As.max),mn.expandByPoint(qe)):(mn.expandByPoint(As.min),mn.expandByPoint(As.max))}mn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)qe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(qe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)qe.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(t,l),qe.add(Br)),r=Math.max(r,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new H,c[S]=new H;const l=new H,u=new H,d=new H,f=new yt,g=new yt,p=new yt,x=new H,h=new H;function m(S,E,G){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,G),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,E),p.fromBufferAttribute(s,G),u.sub(l),d.sub(l),g.sub(f),p.sub(f);const P=1/(g.x*p.y-p.x*g.y);isFinite(P)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(d,-g.y).multiplyScalar(P),h.copy(d).multiplyScalar(g.x).addScaledVector(u,-p.x).multiplyScalar(P),a[S].add(x),a[E].add(x),a[G].add(x),c[S].add(h),c[E].add(h),c[G].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let S=0,E=v.length;S<E;++S){const G=v[S],P=G.start,V=G.count;for(let N=P,W=P+V;N<W;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new H,_=new H,T=new H,A=new H;function C(S){T.fromBufferAttribute(r,S),A.copy(T);const E=a[S];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),_.crossVectors(A,E);const P=_.dot(c[S])<0?-1:1;o.setXYZW(S,M.x,M.y,M.z,P)}for(let S=0,E=v.length;S<E;++S){const G=v[S],P=G.start,V=G.count;for(let N=P,W=P+V;N<W;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);const r=new H,s=new H,o=new H,a=new H,c=new H,l=new H,u=new H,d=new H;if(t)for(let f=0,g=t.count;f<g;f+=3){const p=t.getX(f+0),x=t.getX(f+1),h=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,h),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,h),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let f=0,g=e.count;f<g;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u);let g=0,p=0;for(let x=0,h=c.length;x<h;x++){a.isInterleavedBufferAttribute?g=c[x]*a.data.stride+a.offset:g=c[x]*u;for(let m=0;m<u;m++)f[p++]=l[g++]}return new Le(f,u,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new se,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){const f=l[u],g=t(f,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const g=l[d];u.push(g.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],d=s[l];for(let f=0,g=d.length;f<g;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ph{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new H;class fa{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),r=de(r,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Dh=0;class Ii extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class of extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let zr;const Cs=new H,Gr=new H,kr=new H,Vr=new yt,Rs=new yt,af=new ae,xo=new H,Ps=new H,_o=new H,Uc=new yt,il=new yt,Nc=new yt;class Lh extends _e{constructor(t=new of){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ph(e,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new fa(n,3,0,!1)),zr.setAttribute("uv",new fa(n,2,3,!1))}this.geometry=zr,this.material=t,this.center=new yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-kr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;vo(xo.set(-.5,-.5,0),kr,o,Gr,r,s),vo(Ps.set(.5,-.5,0),kr,o,Gr,r,s),vo(_o.set(.5,.5,0),kr,o,Gr,r,s),Uc.set(0,0),il.set(1,0),Nc.set(1,1);let a=t.ray.intersectTriangle(xo,Ps,_o,!1,Cs);if(a===null&&(vo(Ps.set(-.5,.5,0),kr,o,Gr,r,s),il.set(0,1),a=t.ray.intersectTriangle(xo,_o,Ps,!1,Cs),a===null))return;const c=t.ray.origin.distanceTo(Cs);c<t.near||c>t.far||e.push({distance:c,point:Cs.clone(),uv:Pn.getInterpolation(Cs,xo,Ps,_o,Uc,il,Nc,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function vo(i,t,e,n,r,s){Vr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Rs.x=s*Vr.x-r*Vr.y,Rs.y=r*Vr.x+s*Vr.y):Rs.copy(Vr),i.copy(t),i.x+=Rs.x,i.y+=Rs.y,i.applyMatrix4(af)}const Si=new H,rl=new H,Mo=new H,Gi=new H,sl=new H,yo=new H,ol=new H;class Ca{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){rl.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(rl);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=Gi.dot(this.direction),c=-Gi.dot(Mo),l=Gi.lengthSq(),u=Math.abs(1-o*o);let d,f,g,p;if(u>0)if(d=o*c-a,f=o*a-c,p=s*u,d>=0)if(f>=-p)if(f<=p){const x=1/u;d*=x,f*=x,g=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=s,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f=-s,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-c),s),g=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-s,-c),s),g=f*(f+2*c)+l):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-c),s),g=-d*d+f*(f+2*c)+l);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),g=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(rl).addScaledVector(Mo,f),g}intersectSphere(t,e){Si.subVectors(t.center,this.origin);const n=Si.dot(this.direction),r=Si.dot(Si)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,r,s){sl.subVectors(e,t),yo.subVectors(n,t),ol.crossVectors(sl,yo);let o=this.direction.dot(ol),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);const c=a*this.direction.dot(yo.crossVectors(Gi,yo));if(c<0)return null;const l=a*this.direction.dot(sl.cross(Gi));if(l<0||c+l>o)return null;const u=-a*Gi.dot(ol);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oc=new ae,ur=new Ca,So=new Tr,Bc=new H,bo=new H,Eo=new H,wo=new H,al=new H,To=new H,zc=new H,Ao=new H;class jt extends _e{constructor(t=new se,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){To.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],d=s[c];u!==0&&(al.fromBufferAttribute(d,t),o?To.addScaledVector(al,u):To.addScaledVector(al.sub(e),u))}e.add(To)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),ur.copy(t.ray).recast(t.near),!(So.containsPoint(ur.origin)===!1&&(ur.intersectSphere(So,Bc)===null||ur.origin.distanceToSquared(Bc)>(t.far-t.near)**2))&&(Oc.copy(s).invert(),ur.copy(t.ray).applyMatrix4(Oc),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const h=f[p],m=o[h.materialIndex],v=Math.max(h.start,g.start),M=Math.min(a.count,Math.min(h.start+h.count,g.start+g.count));for(let _=v,T=M;_<T;_+=3){const A=a.getX(_),C=a.getX(_+1),S=a.getX(_+2);r=Co(this,m,t,n,l,u,d,A,C,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=h.materialIndex,e.push(r))}}else{const p=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let h=p,m=x;h<m;h+=3){const v=a.getX(h),M=a.getX(h+1),_=a.getX(h+2);r=Co(this,o,t,n,l,u,d,v,M,_),r&&(r.faceIndex=Math.floor(h/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const h=f[p],m=o[h.materialIndex],v=Math.max(h.start,g.start),M=Math.min(c.count,Math.min(h.start+h.count,g.start+g.count));for(let _=v,T=M;_<T;_+=3){const A=_,C=_+1,S=_+2;r=Co(this,m,t,n,l,u,d,A,C,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=h.materialIndex,e.push(r))}}else{const p=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let h=p,m=x;h<m;h+=3){const v=h,M=h+1,_=h+2;r=Co(this,o,t,n,l,u,d,v,M,_),r&&(r.faceIndex=Math.floor(h/3),e.push(r))}}}}function Ih(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;Ao.copy(a),Ao.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ao);return l<e.near||l>e.far?null:{distance:l,point:Ao.clone(),object:i}}function Co(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,bo),i.getVertexPosition(c,Eo),i.getVertexPosition(l,wo);const u=Ih(i,t,e,n,bo,Eo,wo,zc);if(u){const d=new H;Pn.getBarycoord(zc,bo,Eo,wo,d),r&&(u.uv=Pn.getInterpolatedAttribute(r,a,c,l,d,new yt)),s&&(u.uv1=Pn.getInterpolatedAttribute(s,a,c,l,d,new yt)),o&&(u.normal=Pn.getInterpolatedAttribute(o,a,c,l,d,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new H,materialIndex:0};Pn.getNormal(bo,Eo,wo,f.normal),u.face=f,u.barycoord=d}return u}class Fh extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ss extends tn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=1003,u=1003,d,f){super(null,o,a,c,l,u,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gc extends Le{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hr=new ae,kc=new ae,Ro=[],Vc=new sr,Uh=new ae,Ds=new jt,Ls=new Tr;class ps extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gc(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Uh)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new sr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hr),Vc.copy(t.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Vc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hr),Ls.copy(t.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),t.ray.intersectsSphere(Ls)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Hr),kc.multiplyMatrices(n,Hr),Ds.matrixWorld=kc,Ds.raycast(t,Ro);for(let o=0,a=Ro.length;o<a;o++){const c=Ro[o];c.instanceId=s,c.object=this,e.push(c)}Ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ll=new H,Nh=new H,Oh=new Qt;class Wi{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=ll.subVectors(n,e).cross(Nh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ll),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Oh.getNormalMatrix(t),r=this.coplanarPoint(ll).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fr=new Tr,Bh=new yt(.5,.5),Po=new H;class Ra{constructor(t=new Wi,e=new Wi,n=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],f=s[6],g=s[7],p=s[8],x=s[9],h=s[10],m=s[11],v=s[12],M=s[13],_=s[14],T=s[15];if(r[0].setComponents(l-o,g-u,m-p,T-v).normalize(),r[1].setComponents(l+o,g+u,m+p,T+v).normalize(),r[2].setComponents(l+a,g+d,m+x,T+M).normalize(),r[3].setComponents(l-a,g-d,m-x,T-M).normalize(),n)r[4].setComponents(c,f,h,_).normalize(),r[5].setComponents(l-c,g-f,m-h,T-_).normalize();else if(r[4].setComponents(l-c,g-f,m-h,T-_).normalize(),e===2e3)r[5].setComponents(l+c,g+f,m+h,T+_).normalize();else if(e===2001)r[5].setComponents(c,f,h,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);const e=Bh.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Po.x=r.normal.x>0?t.max.x:t.min.x,Po.y=r.normal.y>0?t.max.y:t.min.y,Po.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pa extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ha=new H,da=new H,Hc=new ae,Is=new Ca,Do=new Tr,cl=new H,Wc=new H;class ql extends _e{constructor(t=new se,e=new Pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ha.fromBufferAttribute(e,r-1),da.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ha.distanceTo(da);t.setAttribute("lineDistance",new Zt(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),Do.radius+=s,t.ray.intersectsSphere(Do)===!1)return;Hc.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Hc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const g=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=g,h=p-1;x<h;x+=l){const m=u.getX(x),v=u.getX(x+1),M=Lo(this,t,Is,c,m,v,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(p-1),h=u.getX(g),m=Lo(this,t,Is,c,x,h,p-1);m&&e.push(m)}}else{const g=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=g,h=p-1;x<h;x+=l){const m=Lo(this,t,Is,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Lo(this,t,Is,c,p-1,g,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Lo(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(ha.fromBufferAttribute(a,r),da.fromBufferAttribute(a,s),e.distanceSqToSegment(ha,da,cl,Wc)>n)return;cl.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(cl);if(!(l<t.near||l>t.far))return{distance:l,point:Wc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xc=new H,qc=new H;class zh extends ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Xc.fromBufferAttribute(e,r),qc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Xc.distanceTo(qc);t.setAttribute("lineDistance",new Zt(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yl extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yc=new ae,Rl=new Ca,Io=new Tr,Fo=new H;class lf extends _e{constructor(t=new se,e=new Yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Io.radius+=s,t.ray.intersectsSphere(Io)===!1)return;Yc.copy(r).invert(),Rl.copy(t.ray).applyMatrix4(Yc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let p=f,x=g;p<x;p++){const h=l.getX(p);Fo.fromBufferAttribute(d,h),Zc(Fo,h,c,r,t,e,this)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let p=f,x=g;p<x;p++)Fo.fromBufferAttribute(d,p),Zc(Fo,p,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zc(i,t,e,n,r,s,o){const a=Rl.distanceSqToPoint(i);if(a<e){const c=new H;Rl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class cf extends tn{constructor(t=[],e=301,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zl extends tn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ms extends tn{constructor(t,e,n=1014,r,s,o,a=1003,c=1003,l,u=1026,d=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:d};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Gh extends ms{constructor(t,e=1014,n=301,r,s,o=1003,a=1003,c,l=1026){const u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class uf extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class cn extends se{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],d=[];let f=0,g=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,r,o,2),p("x","z","y",1,-1,t,n,-e,r,o,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function p(x,h,m,v,M,_,T,A,C,S,E){const G=_/C,P=T/S,V=_/2,N=T/2,W=A/2,z=C+1,O=S+1;let L=0,$=0;const k=new H;for(let I=0;I<O;I++){const q=I*P-N;for(let D=0;D<z;D++){const Y=D*G-V;k[x]=Y*v,k[h]=q*M,k[m]=W,l.push(k.x,k.y,k.z),k[x]=0,k[h]=0,k[m]=A>0?1:-1,u.push(k.x,k.y,k.z),d.push(D/C),d.push(1-I/S),L+=1}}for(let I=0;I<S;I++)for(let q=0;q<C;q++){const D=f+q+z*I,Y=f+q+z*(I+1),j=f+(q+1)+z*(I+1),Q=f+(q+1)+z*I;c.push(D,Y,Q),c.push(Y,j,Q),$+=6}a.addGroup(g,$,E),g+=$,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class $l extends se{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=e/2,d=Math.PI/2*t,f=e,g=2*d+f,p=n*2+s,x=r+1,h=new H,m=new H;for(let v=0;v<=p;v++){let M=0,_=0,T=0,A=0;if(v<=n){const E=v/n,G=E*Math.PI/2;_=-u-t*Math.cos(G),T=t*Math.sin(G),A=-t*Math.cos(G),M=E*d}else if(v<=n+s){const E=(v-n)/s;_=-u+E*e,T=t,A=0,M=d+E*f}else{const E=(v-n-s)/n,G=E*Math.PI/2;_=u+t*Math.sin(G),T=t*Math.cos(G),A=t*Math.sin(G),M=d+f+E*d}const C=Math.max(0,Math.min(1,M/g));let S=0;v===0?S=.5/r:v===p&&(S=-.5/r);for(let E=0;E<=r;E++){const G=E/r,P=G*Math.PI*2,V=Math.sin(P),N=Math.cos(P);m.x=-T*N,m.y=_,m.z=T*V,a.push(m.x,m.y,m.z),h.set(-T*N,A,T*V),h.normalize(),c.push(h.x,h.y,h.z),l.push(G+S,C)}if(v>0){const E=(v-1)*x;for(let G=0;G<r;G++){const P=E+G,V=E+G+1,N=v*x+G,W=v*x+G+1;o.push(P,V,N),o.push(V,W,N)}}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $l(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xe extends se{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],g=[];let p=0;const x=[],h=n/2;let m=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(g,2));function v(){const _=new H,T=new H;let A=0;const C=(e-t)/n;for(let S=0;S<=s;S++){const E=[],G=S/s,P=G*(e-t)+t;for(let V=0;V<=r;V++){const N=V/r,W=N*c+a,z=Math.sin(W),O=Math.cos(W);T.x=P*z,T.y=-G*n+h,T.z=P*O,d.push(T.x,T.y,T.z),_.set(z,C,O).normalize(),f.push(_.x,_.y,_.z),g.push(N,1-G),E.push(p++)}x.push(E)}for(let S=0;S<r;S++)for(let E=0;E<s;E++){const G=x[E][S],P=x[E+1][S],V=x[E+1][S+1],N=x[E][S+1];(t>0||E!==0)&&(u.push(G,P,N),A+=3),(e>0||E!==s-1)&&(u.push(P,V,N),A+=3)}l.addGroup(m,A,0),m+=A}function M(_){const T=p,A=new yt,C=new H;let S=0;const E=_===!0?t:e,G=_===!0?1:-1;for(let V=1;V<=r;V++)d.push(0,h*G,0),f.push(0,G,0),g.push(.5,.5),p++;const P=p;for(let V=0;V<=r;V++){const W=V/r*c+a,z=Math.cos(W),O=Math.sin(W);C.x=E*O,C.y=h*G,C.z=E*z,d.push(C.x,C.y,C.z),f.push(0,G,0),A.x=z*.5+.5,A.y=O*.5*G+.5,g.push(A.x,A.y),p++}for(let V=0;V<r;V++){const N=T+V,W=P+V;_===!0?u.push(W,W+1,N):u.push(W+1,W,N),S+=3}l.addGroup(m,S,_===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hi extends xe{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new hi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oo extends se{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const M=new H,_=new H,T=new H;for(let A=0;A<e.length;A+=3)g(e[A+0],M),g(e[A+1],_),g(e[A+2],T),c(M,_,T,v)}function c(v,M,_,T){const A=T+1,C=[];for(let S=0;S<=A;S++){C[S]=[];const E=v.clone().lerp(_,S/A),G=M.clone().lerp(_,S/A),P=A-S;for(let V=0;V<=P;V++)V===0&&S===A?C[S][V]=E:C[S][V]=E.clone().lerp(G,V/P)}for(let S=0;S<A;S++)for(let E=0;E<2*(A-S)-1;E++){const G=Math.floor(E/2);E%2===0?(f(C[S][G+1]),f(C[S+1][G]),f(C[S][G])):(f(C[S][G+1]),f(C[S+1][G+1]),f(C[S+1][G]))}}function l(v){const M=new H;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(v),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function u(){const v=new H;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const _=h(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(_,1-T)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){const M=o[v+0],_=o[v+2],T=o[v+4],A=Math.max(M,_,T),C=Math.min(M,_,T);A>.9&&C<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function g(v,M){const _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){const v=new H,M=new H,_=new H,T=new H,A=new yt,C=new yt,S=new yt;for(let E=0,G=0;E<s.length;E+=9,G+=6){v.set(s[E+0],s[E+1],s[E+2]),M.set(s[E+3],s[E+4],s[E+5]),_.set(s[E+6],s[E+7],s[E+8]),A.set(o[G+0],o[G+1]),C.set(o[G+2],o[G+3]),S.set(o[G+4],o[G+5]),T.copy(v).add(M).add(_).divideScalar(3);const P=h(T);x(A,G+0,v,P),x(C,G+2,M,P),x(S,G+4,_,P)}}function x(v,M,_,T){T<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=T/2/Math.PI+.5)}function h(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.vertices,t.indices,t.radius,t.detail)}}class Da extends oo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Da(t.radius,t.detail)}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,g=(o-u)/f;return(r+g)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new yt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,r=[],s=[],o=[],a=new H,c=new ae;for(let g=0;g<=t;g++){const p=g/t;r[g]=this.getTangentAt(p,new H)}s[0]=new H,o[0]=new H;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=t;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(r[g-1],r[g]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ie(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(c.makeRotationAxis(a,p))}o[g].crossVectors(r[g],s[g])}if(e===!0){let g=Math.acos(ie(s[0].dot(s[t]),-1,1));g/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(g=-g);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],g*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jl extends mi{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new yt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,g=l-this.aY;c=f*u-g*d+this.aX,l=f*d+g*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kh extends jl{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Jl(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,g=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,g*=u,r(o,a,f,g)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Uo=new H,ul=new Jl,fl=new Jl,hl=new Jl;class Kl extends mi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new H){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Uo.subVectors(r[0],r[1]).add(r[0]),l=Uo);const d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Uo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),g),x=Math.pow(d.distanceToSquared(f),g),h=Math.pow(f.distanceToSquared(u),g);x<1e-4&&(x=1),p<1e-4&&(p=x),h<1e-4&&(h=x),ul.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,p,x,h),fl.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,p,x,h),hl.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,p,x,h)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),fl.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),hl.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(ul.calc(c),fl.calc(c),hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new H().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $c(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Vh(i,t){const e=1-i;return e*e*t}function Hh(i,t){return 2*(1-i)*i*t}function Wh(i,t){return i*i*t}function Js(i,t,e,n){return Vh(i,t)+Hh(i,e)+Wh(i,n)}function Xh(i,t){const e=1-i;return e*e*e*t}function qh(i,t){const e=1-i;return 3*e*e*i*t}function Yh(i,t){return 3*(1-i)*i*i*t}function Zh(i,t){return i*i*i*t}function Ks(i,t,e,n,r){return Xh(i,t)+qh(i,e)+Yh(i,n)+Zh(i,r)}class ff extends mi{constructor(t=new yt,e=new yt,n=new yt,r=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,r.x,s.x,o.x,a.x),Ks(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $h extends mi{constructor(t=new H,e=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new H){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,r.x,s.x,o.x,a.x),Ks(t,r.y,s.y,o.y,a.y),Ks(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hf extends mi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jh extends mi{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class df extends mi{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Js(t,r.x,s.x,o.x),Js(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pf extends mi{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Js(t,r.x,s.x,o.x),Js(t,r.y,s.y,o.y),Js(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mf extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set($c(a,c.x,l.x,u.x,d.x),$c(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new yt().fromArray(r))}return this}}var pa=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:Kl,CubicBezierCurve:ff,CubicBezierCurve3:$h,EllipseCurve:jl,LineCurve:hf,LineCurve3:jh,QuadraticBezierCurve:df,QuadraticBezierCurve3:pf,SplineCurve:mf});class Jh extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new pa[r.type]().fromJSON(r))}return this}}class jc extends Jh{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hf(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new df(this.currentPoint.clone(),new yt(t,e),new yt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new ff(this.currentPoint.clone(),new yt(t,e),new yt(n,r),new yt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new mf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new jl(t,e,n,r,s,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class gf extends jc{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new jc().fromJSON(r))}return this}}function Kh(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=xf(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=id(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,d=c;for(let f=e;f<r;f+=e){const g=i[f],p=i[f+1];g<a&&(a=g),p<c&&(c=p),g>u&&(u=g),p>d&&(d=p)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return no(s,o,e,a,c,l,0),o}function xf(i,t,e,n,r){let s;if(r===pd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Jc(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Jc(o/n|0,i[o],i[o+1],s);return s&&gs(s,s.next)&&(ro(s),s=s.next),s}function wr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gs(e,e.next)||Ae(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(i,t,e,n,r,s,o){if(!i)return;!o&&s&&ld(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?td(i,n,r,s):Qh(i)){t.push(c.i,i.i,l.i),ro(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ed(wr(i),t),no(i,t,e,n,r,s,2)):o===2&&nd(i,t,e,n,r,s):no(wr(i),t,e,n,r,s,1);break}}}function Qh(i){const t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),d=Math.min(a,c,l),f=Math.max(r,s,o),g=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=g&&Vs(r,a,s,c,o,l,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function td(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Ae(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,d=s.y,f=o.y,g=Math.min(a,c,l),p=Math.min(u,d,f),x=Math.max(a,c,l),h=Math.max(u,d,f),m=Pl(g,p,t,e,n),v=Pl(x,h,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=g&&M.x<=x&&M.y>=p&&M.y<=h&&M!==r&&M!==o&&Vs(a,u,c,d,l,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=g&&_.x<=x&&_.y>=p&&_.y<=h&&_!==r&&_!==o&&Vs(a,u,c,d,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=g&&M.x<=x&&M.y>=p&&M.y<=h&&M!==r&&M!==o&&Vs(a,u,c,d,l,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=g&&_.x<=x&&_.y>=p&&_.y<=h&&_!==r&&_!==o&&Vs(a,u,c,d,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ed(i,t){let e=i;do{const n=e.prev,r=e.next.next;!gs(n,r)&&vf(n,e,e.next,r)&&io(n,r)&&io(r,n)&&(t.push(n.i,e.i,r.i),ro(e),ro(e.next),e=i=r),e=e.next}while(e!==i);return wr(e)}function nd(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fd(o,a)){let c=Mf(o,a);o=wr(o,o.next),c=wr(c,c.next),no(o,t,e,n,r,s,0),no(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function id(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=xf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(ud(l))}r.sort(rd);for(let s=0;s<r.length;s++)e=sd(r[s],e);return e}function rd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function sd(i,t){const e=od(i,t);if(!e)return t;const n=Mf(e,i);return wr(n,n.next),wr(e,e.next)}function od(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(gs(i,e))return e;do{if(gs(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&_f(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const d=Math.abs(r-e.y)/(n-e.x);io(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&ad(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function ad(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function ld(i,t,e,n){let r=i;do r.z===0&&(r.z=Pl(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,cd(r)}function cd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Pl(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ud(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _f(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Vs(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&_f(i,t,e,n,r,s,o,a)}function fd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hd(i,t)&&(io(i,t)&&io(t,i)&&dd(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||gs(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gs(i,t){return i.x===t.x&&i.y===t.y}function vf(i,t,e,n){const r=Oo(Ae(i,t,e)),s=Oo(Ae(i,t,n)),o=Oo(Ae(e,n,i)),a=Oo(Ae(e,n,t));return!!(r!==s&&o!==a||r===0&&No(i,e,t)||s===0&&No(i,n,t)||o===0&&No(e,i,n)||a===0&&No(e,t,n))}function No(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oo(i){return i>0?1:i<0?-1:0}function hd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function io(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function dd(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mf(i,t){const e=Dl(i.i,i.x,i.y),n=Dl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Jc(i,t,e,n){const r=Dl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class md{static triangulate(t,e,n=2){return Kh(t,e,n)}}class es{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return es.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];Kc(t),Qc(n,t);let o=t.length;e.forEach(Kc);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Qc(n,e[c]);const a=md.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Kc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ql extends se{constructor(t=new gf([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Zt(r,3)),this.setAttribute("uv",new Zt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:g-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,h=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gd;let M,_=!1,T,A,C,S;if(m){M=m.getSpacedPoints(u),_=!0,f=!1;const et=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,et),A=new H,C=new H,S=new H}f||(h=0,g=0,p=0,x=0);const E=a.extractPoints(l);let G=E.shape;const P=E.holes;if(!es.isClockWise(G)){G=G.reverse();for(let et=0,at=P.length;et<at;et++){const lt=P[et];es.isClockWise(lt)&&(P[et]=lt.reverse())}}function N(et){const lt=10000000000000001e-36;let pt=et[0];for(let F=1;F<=et.length;F++){const Et=F%et.length,vt=et[Et],Tt=vt.x-pt.x,X=vt.y-pt.y,b=Tt*Tt+X*X,y=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(pt.x),Math.abs(pt.y)),B=lt*y*y;if(b<=B){et.splice(Et,1),F--;continue}pt=vt}}N(G),P.forEach(N);const W=P.length,z=G;for(let et=0;et<W;et++){const at=P[et];G=G.concat(at)}function O(et,at,lt){return at||re("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(at,lt)}const L=G.length;function $(et,at,lt){let pt,F,Et;const vt=et.x-at.x,Tt=et.y-at.y,X=lt.x-et.x,b=lt.y-et.y,y=vt*vt+Tt*Tt,B=vt*b-Tt*X;if(Math.abs(B)>Number.EPSILON){const J=Math.sqrt(y),ct=Math.sqrt(X*X+b*b),nt=at.x-Tt/J,Mt=at.y+vt/J,gt=lt.x-b/ct,Pt=lt.y+X/ct,It=((gt-nt)*b-(Pt-Mt)*X)/(vt*b-Tt*X);pt=nt+vt*It-et.x,F=Mt+Tt*It-et.y;const xt=pt*pt+F*F;if(xt<=2)return new yt(pt,F);Et=Math.sqrt(xt/2)}else{let J=!1;vt>Number.EPSILON?X>Number.EPSILON&&(J=!0):vt<-Number.EPSILON?X<-Number.EPSILON&&(J=!0):Math.sign(Tt)===Math.sign(b)&&(J=!0),J?(pt=-Tt,F=vt,Et=Math.sqrt(y)):(pt=vt,F=Tt,Et=Math.sqrt(y/2))}return new yt(pt/Et,F/Et)}const k=[];for(let et=0,at=z.length,lt=at-1,pt=et+1;et<at;et++,lt++,pt++)lt===at&&(lt=0),pt===at&&(pt=0),k[et]=$(z[et],z[lt],z[pt]);const I=[];let q,D=k.concat();for(let et=0,at=W;et<at;et++){const lt=P[et];q=[];for(let pt=0,F=lt.length,Et=F-1,vt=pt+1;pt<F;pt++,Et++,vt++)Et===F&&(Et=0),vt===F&&(vt=0),q[pt]=$(lt[pt],lt[Et],lt[vt]);I.push(q),D=D.concat(q)}let Y;if(h===0)Y=es.triangulateShape(z,P);else{const et=[],at=[];for(let lt=0;lt<h;lt++){const pt=lt/h,F=g*Math.cos(pt*Math.PI/2),Et=p*Math.sin(pt*Math.PI/2)+x;for(let vt=0,Tt=z.length;vt<Tt;vt++){const X=O(z[vt],k[vt],Et);it(X.x,X.y,-F),pt===0&&et.push(X)}for(let vt=0,Tt=W;vt<Tt;vt++){const X=P[vt];q=I[vt];const b=[];for(let y=0,B=X.length;y<B;y++){const J=O(X[y],q[y],Et);it(J.x,J.y,-F),pt===0&&b.push(J)}pt===0&&at.push(b)}}Y=es.triangulateShape(et,at)}const j=Y.length,Q=p+x;for(let et=0;et<L;et++){const at=f?O(G[et],D[et],Q):G[et];_?(C.copy(T.normals[0]).multiplyScalar(at.x),A.copy(T.binormals[0]).multiplyScalar(at.y),S.copy(M[0]).add(C).add(A),it(S.x,S.y,S.z)):it(at.x,at.y,0)}for(let et=1;et<=u;et++)for(let at=0;at<L;at++){const lt=f?O(G[at],D[at],Q):G[at];_?(C.copy(T.normals[et]).multiplyScalar(lt.x),A.copy(T.binormals[et]).multiplyScalar(lt.y),S.copy(M[et]).add(C).add(A),it(S.x,S.y,S.z)):it(lt.x,lt.y,d/u*et)}for(let et=h-1;et>=0;et--){const at=et/h,lt=g*Math.cos(at*Math.PI/2),pt=p*Math.sin(at*Math.PI/2)+x;for(let F=0,Et=z.length;F<Et;F++){const vt=O(z[F],k[F],pt);it(vt.x,vt.y,d+lt)}for(let F=0,Et=P.length;F<Et;F++){const vt=P[F];q=I[F];for(let Tt=0,X=vt.length;Tt<X;Tt++){const b=O(vt[Tt],q[Tt],pt);_?it(b.x,b.y+M[u-1].y,M[u-1].x+lt):it(b.x,b.y,d+lt)}}}w(),U();function w(){const et=r.length/3;if(f){let at=0,lt=L*at;for(let pt=0;pt<j;pt++){const F=Y[pt];ft(F[2]+lt,F[1]+lt,F[0]+lt)}at=u+h*2,lt=L*at;for(let pt=0;pt<j;pt++){const F=Y[pt];ft(F[0]+lt,F[1]+lt,F[2]+lt)}}else{for(let at=0;at<j;at++){const lt=Y[at];ft(lt[2],lt[1],lt[0])}for(let at=0;at<j;at++){const lt=Y[at];ft(lt[0]+L*u,lt[1]+L*u,lt[2]+L*u)}}n.addGroup(et,r.length/3-et,0)}function U(){const et=r.length/3;let at=0;Z(z,at),at+=z.length;for(let lt=0,pt=P.length;lt<pt;lt++){const F=P[lt];Z(F,at),at+=F.length}n.addGroup(et,r.length/3-et,1)}function Z(et,at){let lt=et.length;for(;--lt>=0;){const pt=lt;let F=lt-1;F<0&&(F=et.length-1);for(let Et=0,vt=u+h*2;Et<vt;Et++){const Tt=L*Et,X=L*(Et+1),b=at+pt+Tt,y=at+F+Tt,B=at+F+X,J=at+pt+X;mt(b,y,B,J)}}}function it(et,at,lt){c.push(et),c.push(at),c.push(lt)}function ft(et,at,lt){st(et),st(at),st(lt);const pt=r.length/3,F=v.generateTopUV(n,r,pt-3,pt-2,pt-1);ht(F[0]),ht(F[1]),ht(F[2])}function mt(et,at,lt,pt){st(et),st(at),st(pt),st(at),st(lt),st(pt);const F=r.length/3,Et=v.generateSideWallUV(n,r,F-6,F-3,F-2,F-1);ht(Et[0]),ht(Et[1]),ht(Et[3]),ht(Et[1]),ht(Et[2]),ht(Et[3])}function st(et){r.push(c[et*3+0]),r.push(c[et*3+1]),r.push(c[et*3+2])}function ht(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new pa[r.type]().fromJSON(r)),new Ql(n,t.options)}}const gd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new yt(s,o),new yt(a,c),new yt(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[r*3],g=t[r*3+1],p=t[r*3+2],x=t[s*3],h=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new yt(o,1-c),new yt(l,1-d),new yt(f,1-p),new yt(x,1-m)]:[new yt(a,1-c),new yt(u,1-d),new yt(g,1-p),new yt(h,1-m)]}};function xd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class di extends oo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new di(t.radius,t.detail)}}class On extends oo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new On(t.radius,t.detail)}}class pi extends se{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,d=t/a,f=e/c,g=[],p=[],x=[],h=[];for(let m=0;m<u;m++){const v=m*f-o;for(let M=0;M<l;M++){const _=M*d-s;p.push(_,-v,0),x.push(0,0,1),h.push(M/a),h.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const M=v+l*m,_=v+l*(m+1),T=v+1+l*(m+1),A=v+1+l*m;g.push(M,_,A),g.push(_,T,A)}this.setIndex(g),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ge extends se{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],d=new H,f=new H,g=[],p=[],x=[],h=[];for(let m=0;m<=n;m++){const v=[],M=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const A=T/e;d.x=-t*Math.cos(r+A*s)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(r+A*s)*Math.sin(o+M*a),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),h.push(A+_,1-M),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=u[m][v+1],_=u[m][v],T=u[m+1][v],A=u[m+1][v+1];(m!==0||o>0)&&g.push(M,_,A),(m!==n-1||c<Math.PI)&&g.push(_,T,A)}this.setIndex(g),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class La extends se{constructor(t=new pf(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,c=new H,l=new yt;let u=new H;const d=[],f=[],g=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(g,2));function x(){for(let M=0;M<e;M++)h(M);h(s===!1?e:0),v(),m()}function h(M){u=t.getPointAt(M/e,u);const _=o.normals[M],T=o.binormals[M];for(let A=0;A<=r;A++){const C=A/r*Math.PI*2,S=Math.sin(C),E=-Math.cos(C);c.x=E*_.x+S*T.x,c.y=E*_.y+S*T.y,c.z=E*_.z+S*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let _=1;_<=r;_++){const T=(r+1)*(M-1)+(_-1),A=(r+1)*M+(_-1),C=(r+1)*M+_,S=(r+1)*(M-1)+_;p.push(T,A,S),p.push(A,C,S)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=r;_++)l.x=M/e,l.y=_/r,g.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new La(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function xs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=xs(i[e]);for(const r in n)t[r]=n[r]}return t}function _d(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const vd={clone:xs,merge:sn};var Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Sd extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class we extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bd extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ed extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wd extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class tc extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Sf extends tc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const dl=new ae,tu=new H,eu=new H;class bf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===2001||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bo=new H,zo=new rr,ei=new H;class Ef extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,zo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Bo,zo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ki=new H,nu=new yt,iu=new yt;class an extends Ef{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Td extends bf{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}}class us extends tc{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ia extends Ef{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ad extends bf{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Cd extends tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Ad}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Wr=-90,Xr=1;class Rd extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new an(Wr,Xr,t,e);r.layers=this.layers,this.add(r);const s=new an(Wr,Xr,t,e);s.layers=this.layers,this.add(s);const o=new an(Wr,Xr,t,e);o.layers=this.layers,this.add(o);const a=new an(Wr,Xr,t,e);a.layers=this.layers,this.add(a);const c=new an(Wr,Xr,t,e);c.layers=this.layers,this.add(c);const l=new an(Wr,Xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;t.isWebGLRenderer===!0?h=t.state.buffers.depth.getReversed():h=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),h&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,g),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Pd extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ru=new ae;class Dd{constructor(t,e,n=0,r=1/0){this.ray=new Ca(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ru.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ru),this}intersectObject(t,e=!0,n=[]){return Ll(t,this,n,e),n.sort(su),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Ll(t[r],this,n,e);return n.sort(su),n}}function su(i,t){return i.distance-t.distance}function Ll(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Ll(s[o],t,e,!0)}}function ou(i,t,e,n){const r=Ld(n);switch(e){case 1021:return i*t;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ld(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function wf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Id(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((g,p)=>g.start-p.start);let f=0;for(let g=1;g<d.length;g++){const p=d[f],x=d[g];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let g=0,p=d.length;g<p;g++){const x=d[g];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Zd=`#ifdef USE_BUMPMAP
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,up="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yp=`#ifdef USE_GRADIENTMAP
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
}`,Sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wp=`uniform bool receiveShadow;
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
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Lp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hp=`#if defined( USE_POINTS_UV )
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
#endif`,Wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nm=`#ifdef USE_NORMALMAP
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
#endif`,im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_m=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Vm=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,t0=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,n0=`#define PHONG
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
}`,i0=`#define STANDARD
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
}`,r0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,o0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,u0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Fd,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Od,alphatest_fragment:Bd,alphatest_pars_fragment:zd,aomap_fragment:Gd,aomap_pars_fragment:kd,batching_pars_vertex:Vd,batching_vertex:Hd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:qd,iridescence_fragment:Yd,bumpmap_pars_fragment:Zd,clipping_planes_fragment:$d,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:Kd,color_fragment:Qd,color_pars_fragment:tp,color_pars_vertex:ep,color_vertex:np,common:ip,cube_uv_reflection_fragment:rp,defaultnormal_vertex:sp,displacementmap_pars_vertex:op,displacementmap_vertex:ap,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:up,colorspace_pars_fragment:fp,envmap_fragment:hp,envmap_common_pars_fragment:dp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Tp,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:_p,fog_fragment:vp,fog_pars_fragment:Mp,gradientmap_pars_fragment:yp,lightmap_pars_fragment:Sp,lights_lambert_fragment:bp,lights_lambert_pars_fragment:Ep,lights_pars_begin:wp,lights_toon_fragment:Ap,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Pp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Ip,lights_fragment_maps:Fp,lights_fragment_end:Up,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:zp,map_fragment:Gp,map_pars_fragment:kp,map_particle_fragment:Vp,map_particle_pars_fragment:Hp,metalnessmap_fragment:Wp,metalnessmap_pars_fragment:Xp,morphinstance_vertex:qp,morphcolor_vertex:Yp,morphnormal_vertex:Zp,morphtarget_pars_vertex:$p,morphtarget_vertex:jp,normal_fragment_begin:Jp,normal_fragment_maps:Kp,normal_pars_fragment:Qp,normal_pars_vertex:tm,normal_vertex:em,normalmap_pars_fragment:nm,clearcoat_normal_fragment_begin:im,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:sm,iridescence_pars_fragment:om,opaque_fragment:am,packing:lm,premultiplied_alpha_fragment:cm,project_vertex:um,dithering_fragment:fm,dithering_pars_fragment:hm,roughnessmap_fragment:dm,roughnessmap_pars_fragment:pm,shadowmap_pars_fragment:mm,shadowmap_pars_vertex:gm,shadowmap_vertex:xm,shadowmask_pars_fragment:_m,skinbase_vertex:vm,skinning_pars_vertex:Mm,skinning_vertex:ym,skinnormal_vertex:Sm,specularmap_fragment:bm,specularmap_pars_fragment:Em,tonemapping_fragment:wm,tonemapping_pars_fragment:Tm,transmission_fragment:Am,transmission_pars_fragment:Cm,uv_pars_fragment:Rm,uv_pars_vertex:Pm,uv_vertex:Dm,worldpos_vertex:Lm,background_vert:Im,background_frag:Fm,backgroundCube_vert:Um,backgroundCube_frag:Nm,cube_vert:Om,cube_frag:Bm,depth_vert:zm,depth_frag:Gm,distance_vert:km,distance_frag:Vm,equirect_vert:Hm,equirect_frag:Wm,linedashed_vert:Xm,linedashed_frag:qm,meshbasic_vert:Ym,meshbasic_frag:Zm,meshlambert_vert:$m,meshlambert_frag:jm,meshmatcap_vert:Jm,meshmatcap_frag:Km,meshnormal_vert:Qm,meshnormal_frag:t0,meshphong_vert:e0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:r0,meshtoon_vert:s0,meshtoon_frag:o0,points_vert:a0,points_frag:l0,shadow_vert:c0,shadow_frag:u0,sprite_vert:f0,sprite_frag:h0},At={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ai={basic:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:sn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:sn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:sn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Lt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:sn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:sn([At.points,At.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:sn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:sn([At.common,At.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:sn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:sn([At.sprite,At.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:sn([At.common,At.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:sn([At.lights,At.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ai.physical={uniforms:sn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Go={r:0,b:0,g:0},hr=new Qn,d0=new ae;function p0(i,t,e,n,r,s){const o=new Lt(0);let a=r===!0?0:1,c,l,u=null,d=0,f=null;function g(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(v){let M=!1;const _=g(v);_===null?h(o,a):_&&_.isColor&&(h(_,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===306)?(l===void 0&&(l=new jt(new cn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:xs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),hr.copy(M.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d0.makeRotationFromEuler(hr)),l.material.toneMapped=oe.getTransfer(_.colorSpace)!==he,(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new jt(new pi(2,2),new yn({name:"BackgroundMaterial",uniforms:xs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function h(v,M){v.getRGB(Go,yf(i)),e.buffers.color.setClear(Go.r,Go.g,Go.b,M,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,h(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,h(o,a)},render:p,addToRenderList:x,dispose:m}}function m0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(P,V,N,W,z){let O=!1;const L=d(P,W,N,V);s!==L&&(s=L,l(s.object)),O=g(P,W,N,z),O&&p(P,W,N,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(P,V,N,W),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,V,N,W){const z=W.wireframe===!0;let O=n[V.id];O===void 0&&(O={},n[V.id]=O);const L=P.isInstancedMesh===!0?P.id:0;let $=O[L];$===void 0&&($={},O[L]=$);let k=$[N.id];k===void 0&&(k={},$[N.id]=k);let I=k[z];return I===void 0&&(I=f(c()),k[z]=I),I}function f(P){const V=[],N=[],W=[];for(let z=0;z<e;z++)V[z]=0,N[z]=0,W[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:N,attributeDivisors:W,object:P,attributes:{},index:null}}function g(P,V,N,W){const z=s.attributes,O=V.attributes;let L=0;const $=N.getAttributes();for(const k in $)if($[k].location>=0){const q=z[k];let D=O[k];if(D===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(D=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(D=P.instanceColor)),q===void 0||q.attribute!==D||D&&q.data!==D.data)return!0;L++}return s.attributesNum!==L||s.index!==W}function p(P,V,N,W){const z={},O=V.attributes;let L=0;const $=N.getAttributes();for(const k in $)if($[k].location>=0){let q=O[k];q===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));const D={};D.attribute=q,q&&q.data&&(D.data=q.data),z[k]=D,L++}s.attributes=z,s.attributesNum=L,s.index=W}function x(){const P=s.newAttributes;for(let V=0,N=P.length;V<N;V++)P[V]=0}function h(P){m(P,0)}function m(P,V){const N=s.newAttributes,W=s.enabledAttributes,z=s.attributeDivisors;N[P]=1,W[P]===0&&(i.enableVertexAttribArray(P),W[P]=1),z[P]!==V&&(i.vertexAttribDivisor(P,V),z[P]=V)}function v(){const P=s.newAttributes,V=s.enabledAttributes;for(let N=0,W=V.length;N<W;N++)V[N]!==P[N]&&(i.disableVertexAttribArray(N),V[N]=0)}function M(P,V,N,W,z,O,L){L===!0?i.vertexAttribIPointer(P,V,N,z,O):i.vertexAttribPointer(P,V,N,W,z,O)}function _(P,V,N,W){x();const z=W.attributes,O=N.getAttributes(),L=V.defaultAttributeValues;for(const $ in O){const k=O[$];if(k.location>=0){let I=z[$];if(I===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(I=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(I=P.instanceColor)),I!==void 0){const q=I.normalized,D=I.itemSize,Y=t.get(I);if(Y===void 0)continue;const j=Y.buffer,Q=Y.type,w=Y.bytesPerElement,U=Q===i.INT||Q===i.UNSIGNED_INT||I.gpuType===1013;if(I.isInterleavedBufferAttribute){const Z=I.data,it=Z.stride,ft=I.offset;if(Z.isInstancedInterleavedBuffer){for(let mt=0;mt<k.locationSize;mt++)m(k.location+mt,Z.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let mt=0;mt<k.locationSize;mt++)h(k.location+mt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let mt=0;mt<k.locationSize;mt++)M(k.location+mt,D/k.locationSize,Q,q,it*w,(ft+D/k.locationSize*mt)*w,U)}else{if(I.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)m(k.location+Z,I.meshPerAttribute);P.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let Z=0;Z<k.locationSize;Z++)h(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Z=0;Z<k.locationSize;Z++)M(k.location+Z,D/k.locationSize,Q,q,D*w,D/k.locationSize*Z*w,U)}}else if(L!==void 0){const q=L[$];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(k.location,q);break;case 3:i.vertexAttrib3fv(k.location,q);break;case 4:i.vertexAttrib4fv(k.location,q);break;default:i.vertexAttrib1fv(k.location,q)}}}}v()}function T(){E();for(const P in n){const V=n[P];for(const N in V){const W=V[N];for(const z in W){const O=W[z];for(const L in O)u(O[L].object),delete O[L];delete W[z]}}delete n[P]}}function A(P){if(n[P.id]===void 0)return;const V=n[P.id];for(const N in V){const W=V[N];for(const z in W){const O=W[z];for(const L in O)u(O[L].object),delete O[L];delete W[z]}}delete n[P.id]}function C(P){for(const V in n){const N=n[V];for(const W in N){const z=N[W];if(z[P.id]===void 0)continue;const O=z[P.id];for(const L in O)u(O[L].object),delete O[L];delete z[P.id]}}}function S(P){for(const V in n){const N=n[V],W=P.isInstancedMesh===!0?P.id:0,z=N[W];if(z!==void 0){for(const O in z){const L=z[O];for(const $ in L)u(L[$].object),delete L[$];delete z[O]}delete N[W],Object.keys(N).length===0&&delete n[V]}}}function E(){G(),o=!0,s!==r&&(s=r,l(s.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:G,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:h,disableUnusedAttributes:v}}function g0(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let g=0;for(let p=0;p<d;p++)g+=u[p];e.update(g,n,1)}function c(l,u,d,f){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x]*f[x];e.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function x0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==1023&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const S=C===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==1009&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!S)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(Yt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:T,samples:A}}function _0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Wi,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const g=d.length!==0||f||n!==0||r;return r=f,n=d.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,g){const p=d.clippingPlanes,x=d.clipIntersection,h=d.clipShadows,m=i.get(d);if(!r||p===null||p.length===0||s&&!h)s?u(null):l();else{const v=s?0:n,M=v*4;let _=m.clippingState||null;c.value=_,_=u(p,f,M,g);for(let T=0;T!==M;++T)_[T]=e[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,g,p){const x=d!==null?d.length:0;let h=null;if(x!==0){if(h=c.value,p!==!0||h===null){const m=g+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<m)&&(h=new Float32Array(m));for(let M=0,_=g;M!==x;++M,_+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(h,_),h[_+3]=o.constant}c.value=h,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,h}}const Ji=4,au=[.125,.215,.35,.446,.526,.582],Sr=20,v0=256,Fs=new Ia,lu=new Lt;let pl=null,ml=0,gl=0,xl=!1;const M0=new H;class cu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=M0}=s;pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(pl,ml,gl),this._renderer.xr.enabled=xl,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pl=this._renderer.getRenderTarget(),ml=this._renderer.getActiveCubeFace(),gl=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:ds,depthBuffer:!1},r=uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=y0(s)),this._blurMaterial=b0(s,t,e),this._ggxMaterial=S0(s,t,e)}return r}_compileMaterial(t){const e=new jt(new se,t);this._renderer.compile(e,Fs)}_sceneToCubeUV(t,e,n,r,s){const c=new an(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,g=d.toneMapping;d.getClearColor(lu),d.toneMapping=0,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new jt(new cn,new en({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,h=x.material;let m=!1;const v=t.background;v?v.isColor&&(h.color.copy(v),t.background=null,m=!0):(h.color.copy(lu),m=!0);for(let M=0;M<6;M++){const _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const T=this._cubeSize;qr(r,_*T,M>2?T:0,T,T),d.setRenderTarget(r),m&&d.render(x,c),d.render(t,c)}d.toneMapping=g,d.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Fs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),f=0+l*1.25,g=d*f,{_lodMax:p}=this,x=this._sizeLods[n],h=3*x*(n>p-Ji?n-p+Ji:0),m=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=g,c.mipInt.value=p-e,qr(s,h,m,3*x,2*x),r.setRenderTarget(s),r.render(a,Fs),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=p-n,qr(t,h,m,3*x,2*x),r.setRenderTarget(t),r.render(a,Fs)}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&re("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[r];d.material=l;const f=l.uniforms,g=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Sr-1),x=s/p,h=isFinite(s)?1+Math.floor(u*x):Sr;h>Sr&&Yt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Sr}`);const m=[];let v=0;for(let C=0;C<Sr;++C){const S=C/x,E=Math.exp(-S*S/2);m.push(E),C===0?v+=E:C<h&&(v+=2*E)}for(let C=0;C<m.length;C++)m[C]=m[C]/v;f.envMap.value=t.texture,f.samples.value=h,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;const _=this._sizeLods[r],T=3*_*(r>M-Ji?r-M+Ji:0),A=4*(this._cubeSize-_);qr(e,T,A,3*_,2*_),c.setRenderTarget(e),c.render(d,Fs)}}function y0(i){const t=[],e=[],n=[];let r=i;const s=i-Ji+1+au.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Ji?c=au[o-i+Ji-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],g=6,p=6,x=3,h=2,m=1,v=new Float32Array(x*p*g),M=new Float32Array(h*p*g),_=new Float32Array(m*p*g);for(let A=0;A<g;A++){const C=A%3*2/3-1,S=A>2?0:-1,E=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];v.set(E,x*p*A),M.set(f,h*p*A);const G=[A,A,A,A,A,A];_.set(G,m*p*A)}const T=new se;T.setAttribute("position",new Le(v,x)),T.setAttribute("uv",new Le(M,h)),T.setAttribute("faceIndex",new Le(_,m)),n.push(new jt(T,null)),r>Ji&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function uu(i,t,e){const n=new Nn(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function S0(i,t,e){return new yn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:v0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function b0(i,t,e){const n=new Float32Array(Sr),r=new H(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function fu(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function hu(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Fa(){return`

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
	`}class Tf extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new cf(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cn(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new jt(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Rd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}function E0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,g=!1){return f==null?null:g?o(f):s(f)}function s(f){if(f&&f.isTexture){const g=f.mapping;if(g===303||g===304)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Tf(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){const g=f.mapping,p=g===303||g===304,x=g===301||g===302;if(p||x){let h=e.get(f);const m=h!==void 0?h.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new cu(i)),h=p?n.fromEquirectangular(f,h):n.fromCubemap(f,h),h.texture.pmremVersion=f.pmremVersion,e.set(f,h),h.texture;if(h!==void 0)return h.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new cu(i)),h=p?n.fromEquirectangular(f):n.fromCubemap(f),h.texture.pmremVersion=f.pmremVersion,e.set(f,h),f.addEventListener("dispose",u),h.texture):null}}}return f}function a(f,g){return g===303?f.mapping=301:g===304&&(f.mapping=302),f}function c(f){let g=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&g++;return g===p}function l(f){const g=f.target;g.removeEventListener("dispose",l);const p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function u(f){const g=f.target;g.removeEventListener("dispose",u);const p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function w0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ua("WebGLRenderer: "+n+" extension not supported."),r}}}function T0(i,t,e,n){const r={},s=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete r[f.id];const g=s.get(f);g&&(t.remove(g),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER)}function l(d){const f=[],g=d.index,p=d.attributes.position;let x=0;if(p===void 0)return;if(g!==null){const v=g.array;x=g.version;for(let M=0,_=v.length;M<_;M+=3){const T=v[M+0],A=v[M+1],C=v[M+2];f.push(T,A,A,C,C,T)}}else{const v=p.array;x=p.version;for(let M=0,_=v.length/3-1;M<_;M+=3){const T=M+0,A=M+1,C=M+2;f.push(T,A,A,C,C,T)}}const h=new(p.count>=65535?sf:rf)(f,1);h.version=x;const m=s.get(d);m&&t.remove(m),s.set(d,h)}function u(d){const f=s.get(d);if(f){const g=d.index;g!==null&&f.version<g.version&&l(d)}else l(d);return s.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function A0(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,g){i.drawElements(n,g,s,f*o),e.update(g,n,1)}function l(f,g,p){p!==0&&(i.drawElementsInstanced(n,g,s,f*o,p),e.update(g,n,p))}function u(f,g,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,s,f,0,p);let h=0;for(let m=0;m<p;m++)h+=g[m];e.update(h,n,1)}function d(f,g,p,x){if(p===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<f.length;m++)l(f[m]/o,g[m],x[m]);else{h.multiDrawElementsInstancedWEBGL(n,g,0,s,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=g[v]*x[v];e.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function C0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function R0(i,t,e){const n=new WeakMap,r=new De;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let G=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",G)};var g=G;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,h=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),h===!0&&(_=3);let T=a.attributes.position.count*_,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*d),S=new ef(C,T,A,d);S.type=1015,S.needsUpdate=!0;const E=_*4;for(let P=0;P<d;P++){const V=m[P],N=v[P],W=M[P],z=T*A*4*P;for(let O=0;O<V.count;O++){const L=O*E;p===!0&&(r.fromBufferAttribute(V,O),C[z+L+0]=r.x,C[z+L+1]=r.y,C[z+L+2]=r.z,C[z+L+3]=0),x===!0&&(r.fromBufferAttribute(N,O),C[z+L+4]=r.x,C[z+L+5]=r.y,C[z+L+6]=r.z,C[z+L+7]=0),h===!0&&(r.fromBufferAttribute(W,O),C[z+L+8]=r.x,C[z+L+9]=r.y,C[z+L+10]=r.z,C[z+L+11]=W.itemSize===4?r.w:1)}}f={count:d,texture:S,size:new yt(T,A)},n.set(a,f),a.addEventListener("dispose",G)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let h=0;h<l.length;h++)p+=l[h];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function P0(i,t,e,n,r){let s=new WeakMap;function o(l){const u=r.render.frame,d=l.geometry,f=t.get(l,d);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const g=l.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return f}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const D0={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function L0(i,t,e,n,r){const s=new Nn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),o=new Nn(t,e,{type:1016,depthBuffer:!1,stencilBuffer:!1}),a=new se;a.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const c=new Sd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new jt(a,c),u=new Ia(-1,1,1,-1,0,1);let d=null,f=null,g=!1,p,x=null,h=[],m=!1;this.setSize=function(v,M){s.setSize(v,M),o.setSize(v,M);for(let _=0;_<h.length;_++){const T=h[_];T.setSize&&T.setSize(v,M)}},this.setEffects=function(v){h=v,m=h.length>0&&h[0].isRenderPass===!0;const M=s.width,_=s.height;for(let T=0;T<h.length;T++){const A=h[T];A.setSize&&A.setSize(M,_)}},this.begin=function(v,M){if(g||v.toneMapping===0&&h.length===0)return!1;if(x=M,M!==null){const _=M.width,T=M.height;(s.width!==_||s.height!==T)&&this.setSize(_,T)}return m===!1&&v.setRenderTarget(s),p=v.toneMapping,v.toneMapping=0,!0},this.hasRenderPass=function(){return m},this.end=function(v,M){v.toneMapping=p,g=!0;let _=s,T=o;for(let A=0;A<h.length;A++){const C=h[A];if(C.enabled!==!1&&(C.render(v,T,_,M),C.needsSwap!==!1)){const S=_;_=T,T=S}}if(d!==v.outputColorSpace||f!==v.toneMapping){d=v.outputColorSpace,f=v.toneMapping,c.defines={},oe.getTransfer(d)===he&&(c.defines.SRGB_TRANSFER="");const A=D0[f];A&&(c.defines[A]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(x),v.render(l,u),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}const Af=new tn,Il=new ms(1,1),Cf=new ef,Rf=new vh,Pf=new cf,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=du[r];if(s===void 0&&(s=new Float32Array(r),du[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=pu[t];e===void 0&&(e=new Int32Array(t),pu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function I0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function O0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),We(e,n)}}function B0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),We(e,n)}}function z0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),We(e,n)}}function G0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function W0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Z0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Il.compareFunction=e.isReversedDepthBuffer()?518:515,s=Il):s=Af,e.setTexture2D(t||s,r)}function $0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Rf,r)}function j0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Pf,r)}function J0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Cf,r)}function K0(i){switch(i){case 5126:return I0;case 35664:return F0;case 35665:return U0;case 35666:return N0;case 35674:return O0;case 35675:return B0;case 35676:return z0;case 5124:case 35670:return G0;case 35667:case 35671:return k0;case 35668:case 35672:return V0;case 35669:case 35673:return H0;case 5125:return W0;case 36294:return X0;case 36295:return q0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return J0}}function Q0(i,t){i.uniform1fv(this.addr,t)}function tg(i,t){const e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function eg(i,t){const e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function ng(i,t){const e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function ig(i,t){const e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){const e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sg(i,t){const e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function og(i,t){i.uniform1iv(this.addr,t)}function ag(i,t){i.uniform2iv(this.addr,t)}function lg(i,t){i.uniform3iv(this.addr,t)}function cg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function hg(i,t){i.uniform3uiv(this.addr,t)}function dg(i,t){i.uniform4uiv(this.addr,t)}function pg(i,t,e){const n=this.cache,r=t.length,s=Ua(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Il:o=Af;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function mg(i,t,e){const n=this.cache,r=t.length,s=Ua(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Rf,s[o])}function gg(i,t,e){const n=this.cache,r=t.length,s=Ua(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Pf,s[o])}function xg(i,t,e){const n=this.cache,r=t.length,s=Ua(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Cf,s[o])}function _g(i){switch(i){case 5126:return Q0;case 35664:return tg;case 35665:return eg;case 35666:return ng;case 35674:return ig;case 35675:return rg;case 35676:return sg;case 5124:case 35670:return og;case 35667:case 35671:return ag;case 35668:case 35672:return lg;case 35669:case 35673:return cg;case 5125:return ug;case 36294:return fg;case 36295:return hg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return pg;case 35679:case 36299:case 36307:return mg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return xg}}class vg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K0(e.type)}}class Mg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}}class yg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function Sg(i,t,e){const n=i.name,r=n.length;for(_l.lastIndex=0;;){const s=_l.exec(n),o=_l.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){_u(e,l===void 0?new vg(a,i,t):new Mg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new yg(a),_u(e,d)),e=d}}}class Ko{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Sg(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function vu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const bg=37297;let Eg=0;function wg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Mu=new Qt;function Tg(i){oe._getMatrix(Mu,oe.workingColorSpace,i);const t=`mat3( ${Mu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+wg(i.getShaderSource(t),a)}else return s}function Ag(i,t){const e=Tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Cg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Rg(i,t){const e=Cg[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ko=new H;function Pg(){oe.getLuminanceCoefficients(ko);const i=ko.x.toFixed(4),t=ko.y.toFixed(4),e=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function Lg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ig(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hs(i){return i!==""}function Su(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(Fg,Ng)}const Ug=new Map;function Ng(i,t){let e=te[t];if(e===void 0){const n=Ug.get(t);if(n!==void 0)e=te[n],Yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}const Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(i){return i.replace(Og,Bg)}function Bg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const zg={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Gg(i){return zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kg={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function Vg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":kg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Hg={302:"ENVMAP_MODE_REFRACTION"};function Wg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xg={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function qg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xg[i.combine]||"ENVMAP_BLENDING_NONE"}function Yg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Zg(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Gg(e),l=Vg(e),u=Wg(e),d=qg(e),f=Yg(e),g=Dg(e),p=Lg(s),x=r.createProgram();let h,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Hs).join(`
`),h.length>0&&(h+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Hs).join(`
`),m.length>0&&(m+=`
`)):(h=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),m=[wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?te.tonemapping_pars_fragment:"",e.toneMapping!==0?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),Pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),o=Fl(o),o=Su(o,e),o=bu(o,e),a=Fl(a),a=Su(a,e),a=bu(a,e),o=Eu(o),a=Eu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,m=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=v+h+o,_=v+m+a,T=vu(r,r.VERTEX_SHADER,M),A=vu(r,r.FRAGMENT_SHADER,_);r.attachShader(x,T),r.attachShader(x,A),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){const V=r.getProgramInfoLog(x)||"",N=r.getShaderInfoLog(T)||"",W=r.getShaderInfoLog(A)||"",z=V.trim(),O=N.trim(),L=W.trim();let $=!0,k=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,A);else{const I=yu(r,T,"vertex"),q=yu(r,A,"fragment");re("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+I+`
`+q)}else z!==""?Yt("WebGLProgram: Program Info Log:",z):(O===""||L==="")&&(k=!1);k&&(P.diagnostics={runnable:$,programLog:z,vertexShader:{log:O,prefix:h},fragmentShader:{log:L,prefix:m}})}r.deleteShader(T),r.deleteShader(A),S=new Ko(r,x),E=Ig(r,x)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(x,bg)),G},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let $g=0;class jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Jg(t),e.set(t,n)),n}}class Jg{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}}function Kg(i,t,e,n,r,s){const o=new Wl,a=new jg,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,E,G,P,V){const N=P.fog,W=V.geometry,z=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,O=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,L=t.get(S.envMap||z,O),$=L&&L.mapping===306?L.image.height:null,k=g[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&Yt("WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const I=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,q=I!==void 0?I.length:0;let D=0;W.morphAttributes.position!==void 0&&(D=1),W.morphAttributes.normal!==void 0&&(D=2),W.morphAttributes.color!==void 0&&(D=3);let Y,j,Q,w;if(k){const fe=ai[k];Y=fe.vertexShader,j=fe.fragmentShader}else Y=S.vertexShader,j=S.fragmentShader,a.update(S),Q=a.getVertexShaderID(S),w=a.getFragmentShaderID(S);const U=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),it=V.isInstancedMesh===!0,ft=V.isBatchedMesh===!0,mt=!!S.map,st=!!S.matcap,ht=!!L,et=!!S.aoMap,at=!!S.lightMap,lt=!!S.bumpMap,pt=!!S.normalMap,F=!!S.displacementMap,Et=!!S.emissiveMap,vt=!!S.metalnessMap,Tt=!!S.roughnessMap,X=S.anisotropy>0,b=S.clearcoat>0,y=S.dispersion>0,B=S.iridescence>0,J=S.sheen>0,ct=S.transmission>0,nt=X&&!!S.anisotropyMap,Mt=b&&!!S.clearcoatMap,gt=b&&!!S.clearcoatNormalMap,Pt=b&&!!S.clearcoatRoughnessMap,It=B&&!!S.iridescenceMap,xt=B&&!!S.iridescenceThicknessMap,St=J&&!!S.sheenColorMap,Bt=J&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Dt=!!S.specularColorMap,ee=!!S.specularIntensityMap,K=ct&&!!S.transmissionMap,wt=ct&&!!S.thicknessMap,bt=!!S.gradientMap,Nt=!!S.alphaMap,_t=S.alphaTest>0,dt=!!S.alphaHash,zt=!!S.extensions;let $t=0;S.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&($t=i.toneMapping);const ve={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:Y,fragmentShader:j,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:w,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ft,batchingColor:ft&&V._colorsTexture!==null,instancing:it,instancingColor:it&&V.instanceColor!==null,instancingMorph:it&&V.morphTexture!==null,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ds,alphaToCoverage:!!S.alphaToCoverage,map:mt,matcap:st,envMap:ht,envMapMode:ht&&L.mapping,envMapCubeUVHeight:$,aoMap:et,lightMap:at,bumpMap:lt,normalMap:pt,displacementMap:F,emissiveMap:Et,normalMapObjectSpace:pt&&S.normalMapType===1,normalMapTangentSpace:pt&&S.normalMapType===0,metalnessMap:vt,roughnessMap:Tt,anisotropy:X,anisotropyMap:nt,clearcoat:b,clearcoatMap:Mt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Pt,dispersion:y,iridescence:B,iridescenceMap:It,iridescenceThicknessMap:xt,sheen:J,sheenColorMap:St,sheenRoughnessMap:Bt,specularMap:Gt,specularColorMap:Dt,specularIntensityMap:ee,transmission:ct,transmissionMap:K,thicknessMap:wt,gradientMap:bt,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:Nt,alphaTest:_t,alphaHash:dt,combine:S.combine,mapUv:mt&&p(S.map.channel),aoMapUv:et&&p(S.aoMap.channel),lightMapUv:at&&p(S.lightMap.channel),bumpMapUv:lt&&p(S.bumpMap.channel),normalMapUv:pt&&p(S.normalMap.channel),displacementMapUv:F&&p(S.displacementMap.channel),emissiveMapUv:Et&&p(S.emissiveMap.channel),metalnessMapUv:vt&&p(S.metalnessMap.channel),roughnessMapUv:Tt&&p(S.roughnessMap.channel),anisotropyMapUv:nt&&p(S.anisotropyMap.channel),clearcoatMapUv:Mt&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:gt&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&p(S.sheenRoughnessMap.channel),specularMapUv:Gt&&p(S.specularMap.channel),specularColorMapUv:Dt&&p(S.specularColorMap.channel),specularIntensityMapUv:ee&&p(S.specularIntensityMap.channel),transmissionMapUv:K&&p(S.transmissionMap.channel),thicknessMapUv:wt&&p(S.thicknessMap.channel),alphaMapUv:Nt&&p(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(pt||X),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(mt||Nt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||W.attributes.normal===void 0&&pt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Z,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:D,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:mt&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function h(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const G in S.defines)E.push(G),E.push(S.defines[G]);return S.isRawShaderMaterial===!1&&(m(E,S),v(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function m(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function v(S,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const E=g[S.type];let G;if(E){const P=ai[E];G=vd.clone(P.uniforms)}else G=S.uniforms;return G}function _(S,E){let G=u.get(E);return G!==void 0?++G.usedTimes:(G=new Zg(i,E,S,r),l.push(G),u.set(E,G)),G}function T(S){if(--S.usedTimes===0){const E=l.indexOf(S);l[E]=l[l.length-1],l.pop(),u.delete(S.cacheKey),S.destroy()}}function A(S){a.remove(S)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:h,getUniforms:M,acquireProgram:_,releaseProgram:T,releaseShaderCache:A,programs:l,dispose:C}}function Qg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Tu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Au(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function a(f,g,p,x,h,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:g,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:h,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=g,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=h,v.group=m),t++,v}function c(f,g,p,x,h,m){const v=a(f,g,p,x,h,m);p.transmission>0?n.push(v):p.transparent===!0?r.push(v):e.push(v)}function l(f,g,p,x,h,m){const v=a(f,g,p,x,h,m);p.transmission>0?n.unshift(v):p.transparent===!0?r.unshift(v):e.unshift(v)}function u(f,g){e.length>1&&e.sort(f||tx),n.length>1&&n.sort(g||Tu),r.length>1&&r.sort(g||Tu)}function d(){for(let f=t,g=i.length;f<g;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function ex(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Au,i.set(n,[o])):r>=s.length?(o=new Au,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function nx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Lt};break;case"SpotLight":e={position:new H,direction:new H,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function ix(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let rx=0;function sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ox(i){const t=new nx,e=ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const r=new H,s=new ae,o=new ae;function a(l){let u=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let g=0,p=0,x=0,h=0,m=0,v=0,M=0,_=0,T=0,A=0,C=0;l.sort(sx);for(let E=0,G=l.length;E<G;E++){const P=l[E],V=P.color,N=P.intensity,W=P.distance;let z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===1030?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=V.r*N,d+=V.g*N,f+=V.b*N;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],N);C++}else if(P.isDirectionalLight){const O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const L=P.shadow,$=e.get(P);$.shadowIntensity=L.intensity,$.shadowBias=L.bias,$.shadowNormalBias=L.normalBias,$.shadowRadius=L.radius,$.shadowMapSize=L.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=P.shadow.matrix,v++}n.directional[g]=O,g++}else if(P.isSpotLight){const O=t.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(V).multiplyScalar(N),O.distance=W,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[x]=O;const L=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,L.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=L.matrix,P.castShadow){const $=e.get(P);$.shadowIntensity=L.intensity,$.shadowBias=L.bias,$.shadowNormalBias=L.normalBias,$.shadowRadius=L.radius,$.shadowMapSize=L.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=z,_++}x++}else if(P.isRectAreaLight){const O=t.get(P);O.color.copy(V).multiplyScalar(N),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[h]=O,h++}else if(P.isPointLight){const O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){const L=P.shadow,$=e.get(P);$.shadowIntensity=L.intensity,$.shadowBias=L.bias,$.shadowNormalBias=L.normalBias,$.shadowRadius=L.radius,$.shadowMapSize=L.mapSize,$.shadowCameraNear=L.camera.near,$.shadowCameraFar=L.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=P.shadow.matrix,M++}n.point[p]=O,p++}else if(P.isHemisphereLight){const O=t.get(P);O.skyColor.copy(P.color).multiplyScalar(N),O.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[m]=O,m++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const S=n.hash;(S.directionalLength!==g||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==h||S.hemiLength!==m||S.numDirectionalShadows!==v||S.numPointShadows!==M||S.numSpotShadows!==_||S.numSpotMaps!==T||S.numLightProbes!==C)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=h,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,S.directionalLength=g,S.pointLength=p,S.spotLength=x,S.rectAreaLength=h,S.hemiLength=m,S.numDirectionalShadows=v,S.numPointShadows=M,S.numSpotShadows=_,S.numSpotMaps=T,S.numLightProbes=C,n.version=rx++)}function c(l,u){let d=0,f=0,g=0,p=0,x=0;const h=u.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const M=l[m];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(h),d++}else if(M.isSpotLight){const _=n.spot[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(h),_.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(h),g++}else if(M.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(h),o.identity(),s.copy(M.matrixWorld),s.premultiply(h),o.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(h),f++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(h),x++}}}return{setup:a,setupView:c,state:n}}function Cu(i){const t=new ox(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function ax(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Cu(i),t.set(r,[a])):s>=o.length?(a=new Cu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`,ux=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],fx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ru=new ae,Us=new H,vl=new H;function hx(i,t,e){let n=new Ra;const r=new yt,s=new yt,o=new De,a=new Ed,c=new wd,l={},u=e.maxTextureSize,d={0:1,1:0,2:2},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const p=new se;p.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new jt(p,f),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(A,C,S){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||A.length===0)return;this.type===2&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const E=i.getRenderTarget(),G=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),V=i.state;V.setBlending(0),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const N=m!==this.type;N&&C.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(z=>z.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,z=A.length;W<z;W++){const O=A[W],L=O.shadow;if(L===void 0){Yt("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const $=L.getFrameExtents();r.multiply($),s.copy(L.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,L.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,L.mapSize.y=s.y));const k=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=k,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===3){if(O.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Nn(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),L.map.texture.name=O.name+".shadowMap",L.map.depthTexture=new ms(r.x,r.y,1015),L.map.depthTexture.name=O.name+".shadowMapDepth",L.map.depthTexture.format=1026,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=1003,L.map.depthTexture.magFilter=1003}else O.isPointLight?(L.map=new Tf(r.x),L.map.depthTexture=new Gh(r.x,1014)):(L.map=new Nn(r.x,r.y),L.map.depthTexture=new ms(r.x,r.y,1014)),L.map.depthTexture.name=O.name+".shadowMap",L.map.depthTexture.format=1026,this.type===1?(L.map.depthTexture.compareFunction=k?518:515,L.map.depthTexture.minFilter=1006,L.map.depthTexture.magFilter=1006):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=1003,L.map.depthTexture.magFilter=1003);L.camera.updateProjectionMatrix()}const I=L.map.isWebGLCubeRenderTarget?6:1;for(let q=0;q<I;q++){if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,q),i.clear();else{q===0&&(i.setRenderTarget(L.map),i.clear());const D=L.getViewport(q);o.set(s.x*D.x,s.y*D.y,s.x*D.z,s.y*D.w),V.viewport(o)}if(O.isPointLight){const D=L.camera,Y=L.matrix,j=O.distance||D.far;j!==D.far&&(D.far=j,D.updateProjectionMatrix()),Us.setFromMatrixPosition(O.matrixWorld),D.position.copy(Us),vl.copy(D.position),vl.add(ux[q]),D.up.copy(fx[q]),D.lookAt(vl),D.updateMatrixWorld(),Y.makeTranslation(-Us.x,-Us.y,-Us.z),Ru.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Ru,D.coordinateSystem,D.reversedDepth)}else L.updateMatrices(O);n=L.getFrustum(),_(C,S,L.camera,O,this.type)}L.isPointLightShadow!==!0&&this.type===3&&v(L,S),L.needsUpdate=!1}m=this.type,h.needsUpdate=!1,i.setRenderTarget(E,G,P)};function v(A,C){const S=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Nn(r.x,r.y,{format:1030,type:1016})),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,S,f,x,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value=A.mapSize,g.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,S,g,x,null)}function M(A,C,S,E){let G=null;const P=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)G=P;else if(G=S.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const V=G.uuid,N=C.uuid;let W=l[V];W===void 0&&(W={},l[V]=W);let z=W[N];z===void 0&&(z=G.clone(),W[N]=z,C.addEventListener("dispose",T)),G=z}if(G.visible=C.visible,G.wireframe=C.wireframe,E===3?G.side=C.shadowSide!==null?C.shadowSide:C.side:G.side=C.shadowSide!==null?C.shadowSide:d[C.side],G.alphaMap=C.alphaMap,G.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,G.map=C.map,G.clipShadows=C.clipShadows,G.clippingPlanes=C.clippingPlanes,G.clipIntersection=C.clipIntersection,G.displacementMap=C.displacementMap,G.displacementScale=C.displacementScale,G.displacementBias=C.displacementBias,G.wireframeLinewidth=C.wireframeLinewidth,G.linewidth=C.linewidth,S.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const V=i.properties.get(G);V.light=S}return G}function _(A,C,S,E,G){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const N=t.update(A),W=A.material;if(Array.isArray(W)){const z=N.groups;for(let O=0,L=z.length;O<L;O++){const $=z[O],k=W[$.materialIndex];if(k&&k.visible){const I=M(A,k,E,G);A.onBeforeShadow(i,A,C,S,N,I,$),i.renderBufferDirect(S,null,N,I,A,$),A.onAfterShadow(i,A,C,S,N,I,$)}}}else if(W.visible){const z=M(A,W,E,G);A.onBeforeShadow(i,A,C,S,N,z,null),i.renderBufferDirect(S,null,N,z,A,null),A.onAfterShadow(i,A,C,S,N,z,null)}}const V=A.children;for(let N=0,W=V.length;N<W;N++)_(V[N],C,S,E,G)}function T(A){A.target.removeEventListener("dispose",T);for(const S in l){const E=l[S],G=A.target.uuid;G in E&&(E[G].dispose(),delete E[G])}}}function dx(i,t){function e(){let K=!1;const wt=new De;let bt=null;const Nt=new De(0,0,0,0);return{setMask:function(_t){bt!==_t&&!K&&(i.colorMask(_t,_t,_t,_t),bt=_t)},setLocked:function(_t){K=_t},setClear:function(_t,dt,zt,$t,ve){ve===!0&&(_t*=$t,dt*=$t,zt*=$t),wt.set(_t,dt,zt,$t),Nt.equals(wt)===!1&&(i.clearColor(_t,dt,zt,$t),Nt.copy(wt))},reset:function(){K=!1,bt=null,Nt.set(-1,0,0,0)}}}function n(){let K=!1,wt=!1,bt=null,Nt=null,_t=null;return{setReversed:function(dt){if(wt!==dt){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),wt=dt;const $t=_t;_t=null,this.setClear($t)}},getReversed:function(){return wt},setTest:function(dt){dt?U(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(dt){bt!==dt&&!K&&(i.depthMask(dt),bt=dt)},setFunc:function(dt){if(wt&&(dt=Jf[dt]),Nt!==dt){switch(dt){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=dt}},setLocked:function(dt){K=dt},setClear:function(dt){_t!==dt&&(_t=dt,wt&&(dt=1-dt),i.clearDepth(dt))},reset:function(){K=!1,bt=null,Nt=null,_t=null,wt=!1}}}function r(){let K=!1,wt=null,bt=null,Nt=null,_t=null,dt=null,zt=null,$t=null,ve=null;return{setTest:function(fe){K||(fe?U(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(fe){wt!==fe&&!K&&(i.stencilMask(fe),wt=fe)},setFunc:function(fe,gi,xi){(bt!==fe||Nt!==gi||_t!==xi)&&(i.stencilFunc(fe,gi,xi),bt=fe,Nt=gi,_t=xi)},setOp:function(fe,gi,xi){(dt!==fe||zt!==gi||$t!==xi)&&(i.stencilOp(fe,gi,xi),dt=fe,zt=gi,$t=xi)},setLocked:function(fe){K=fe},setClear:function(fe){ve!==fe&&(i.clearStencil(fe),ve=fe)},reset:function(){K=!1,wt=null,bt=null,Nt=null,_t=null,dt=null,zt=null,$t=null,ve=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},d={},f=new WeakMap,g=[],p=null,x=!1,h=null,m=null,v=null,M=null,_=null,T=null,A=null,C=new Lt(0,0,0),S=0,E=!1,G=null,P=null,V=null,N=null,W=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,L=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec($)[1]),O=L>=1):$.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),O=L>=2);let k=null,I={};const q=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),Y=new De().fromArray(q),j=new De().fromArray(D);function Q(K,wt,bt,Nt){const _t=new Uint8Array(4),dt=i.createTexture();i.bindTexture(K,dt),i.texParameteri(K,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(K,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<bt;zt++)K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?i.texImage3D(wt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(wt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return dt}const w={};w[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(3),lt(!1),pt(1),U(i.CULL_FACE),et(0);function U(K){u[K]!==!0&&(i.enable(K),u[K]=!0)}function Z(K){u[K]!==!1&&(i.disable(K),u[K]=!1)}function it(K,wt){return d[K]!==wt?(i.bindFramebuffer(K,wt),d[K]=wt,K===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=wt),K===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=wt),!0):!1}function ft(K,wt){let bt=g,Nt=!1;if(K){bt=f.get(wt),bt===void 0&&(bt=[],f.set(wt,bt));const _t=K.textures;if(bt.length!==_t.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,zt=_t.length;dt<zt;dt++)bt[dt]=i.COLOR_ATTACHMENT0+dt;bt.length=_t.length,Nt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(bt)}function mt(K){return p!==K?(i.useProgram(K),p=K,!0):!1}const st={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};st[103]=i.MIN,st[104]=i.MAX;const ht={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function et(K,wt,bt,Nt,_t,dt,zt,$t,ve,fe){if(K===0){x===!0&&(Z(i.BLEND),x=!1);return}if(x===!1&&(U(i.BLEND),x=!0),K!==5){if(K!==h||fe!==E){if((m!==100||_!==100)&&(i.blendEquation(i.FUNC_ADD),m=100,_=100),fe)switch(K){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",K);break}else switch(K){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",K);break}v=null,M=null,T=null,A=null,C.set(0,0,0),S=0,h=K,E=fe}return}_t=_t||wt,dt=dt||bt,zt=zt||Nt,(wt!==m||_t!==_)&&(i.blendEquationSeparate(st[wt],st[_t]),m=wt,_=_t),(bt!==v||Nt!==M||dt!==T||zt!==A)&&(i.blendFuncSeparate(ht[bt],ht[Nt],ht[dt],ht[zt]),v=bt,M=Nt,T=dt,A=zt),($t.equals(C)===!1||ve!==S)&&(i.blendColor($t.r,$t.g,$t.b,ve),C.copy($t),S=ve),h=K,E=!1}function at(K,wt){K.side===2?Z(i.CULL_FACE):U(i.CULL_FACE);let bt=K.side===1;wt&&(bt=!bt),lt(bt),K.blending===1&&K.transparent===!1?et(0):et(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),o.setFunc(K.depthFunc),o.setTest(K.depthTest),o.setMask(K.depthWrite),s.setMask(K.colorWrite);const Nt=K.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(K.stencilWriteMask),a.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),a.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Et(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(K){G!==K&&(K?i.frontFace(i.CW):i.frontFace(i.CCW),G=K)}function pt(K){K!==0?(U(i.CULL_FACE),K!==P&&(K===1?i.cullFace(i.BACK):K===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),P=K}function F(K){K!==V&&(O&&i.lineWidth(K),V=K)}function Et(K,wt,bt){K?(U(i.POLYGON_OFFSET_FILL),(N!==wt||W!==bt)&&(N=wt,W=bt,o.getReversed()&&(wt=-wt),i.polygonOffset(wt,bt))):Z(i.POLYGON_OFFSET_FILL)}function vt(K){K?U(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Tt(K){K===void 0&&(K=i.TEXTURE0+z-1),k!==K&&(i.activeTexture(K),k=K)}function X(K,wt,bt){bt===void 0&&(k===null?bt=i.TEXTURE0+z-1:bt=k);let Nt=I[bt];Nt===void 0&&(Nt={type:void 0,texture:void 0},I[bt]=Nt),(Nt.type!==K||Nt.texture!==wt)&&(k!==bt&&(i.activeTexture(bt),k=bt),i.bindTexture(K,wt||w[K]),Nt.type=K,Nt.texture=wt)}function b(){const K=I[k];K!==void 0&&K.type!==void 0&&(i.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(K){re("WebGLState:",K)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(K){re("WebGLState:",K)}}function J(){try{i.texSubImage2D(...arguments)}catch(K){re("WebGLState:",K)}}function ct(){try{i.texSubImage3D(...arguments)}catch(K){re("WebGLState:",K)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(K){re("WebGLState:",K)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(K){re("WebGLState:",K)}}function gt(){try{i.texStorage2D(...arguments)}catch(K){re("WebGLState:",K)}}function Pt(){try{i.texStorage3D(...arguments)}catch(K){re("WebGLState:",K)}}function It(){try{i.texImage2D(...arguments)}catch(K){re("WebGLState:",K)}}function xt(){try{i.texImage3D(...arguments)}catch(K){re("WebGLState:",K)}}function St(K){Y.equals(K)===!1&&(i.scissor(K.x,K.y,K.z,K.w),Y.copy(K))}function Bt(K){j.equals(K)===!1&&(i.viewport(K.x,K.y,K.z,K.w),j.copy(K))}function Gt(K,wt){let bt=l.get(wt);bt===void 0&&(bt=new WeakMap,l.set(wt,bt));let Nt=bt.get(K);Nt===void 0&&(Nt=i.getUniformBlockIndex(wt,K.name),bt.set(K,Nt))}function Dt(K,wt){const Nt=l.get(wt).get(K);c.get(wt)!==Nt&&(i.uniformBlockBinding(wt,Nt,K.__bindingPointIndex),c.set(wt,Nt))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,I={},d={},f=new WeakMap,g=[],p=null,x=!1,h=null,m=null,v=null,M=null,_=null,T=null,A=null,C=new Lt(0,0,0),S=0,E=!1,G=null,P=null,V=null,N=null,W=null,Y.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:U,disable:Z,bindFramebuffer:it,drawBuffers:ft,useProgram:mt,setBlending:et,setMaterial:at,setFlipSided:lt,setCullFace:pt,setLineWidth:F,setPolygonOffset:Et,setScissorTest:vt,activeTexture:Tt,bindTexture:X,unbindTexture:b,compressedTexImage2D:y,compressedTexImage3D:B,texImage2D:It,texImage3D:xt,updateUBOMapping:Gt,uniformBlockBinding:Dt,texStorage2D:gt,texStorage3D:Pt,texSubImage2D:J,texSubImage3D:ct,compressedTexSubImage2D:nt,compressedTexSubImage3D:Mt,scissor:St,viewport:Bt,reset:ee}}function px(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,u=new WeakMap;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,y){return g?new OffscreenCanvas(b,y):la("canvas")}function x(b,y,B){let J=1;const ct=X(b);if((ct.width>B||ct.height>B)&&(J=B/Math.max(ct.width,ct.height)),J<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const nt=Math.floor(J*ct.width),Mt=Math.floor(J*ct.height);d===void 0&&(d=p(nt,Mt));const gt=y?p(nt,Mt):d;return gt.width=nt,gt.height=Mt,gt.getContext("2d").drawImage(b,0,0,nt,Mt),Yt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+nt+"x"+Mt+")."),gt}else return"data"in b&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),b;return b}function h(b){return b.generateMipmaps}function m(b){i.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(b,y,B,J,ct=!1){if(b!==null){if(i[b]!==void 0)return i[b];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let nt=y;if(y===i.RED&&(B===i.FLOAT&&(nt=i.R32F),B===i.HALF_FLOAT&&(nt=i.R16F),B===i.UNSIGNED_BYTE&&(nt=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(nt=i.R8UI),B===i.UNSIGNED_SHORT&&(nt=i.R16UI),B===i.UNSIGNED_INT&&(nt=i.R32UI),B===i.BYTE&&(nt=i.R8I),B===i.SHORT&&(nt=i.R16I),B===i.INT&&(nt=i.R32I)),y===i.RG&&(B===i.FLOAT&&(nt=i.RG32F),B===i.HALF_FLOAT&&(nt=i.RG16F),B===i.UNSIGNED_BYTE&&(nt=i.RG8)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(nt=i.RG8UI),B===i.UNSIGNED_SHORT&&(nt=i.RG16UI),B===i.UNSIGNED_INT&&(nt=i.RG32UI),B===i.BYTE&&(nt=i.RG8I),B===i.SHORT&&(nt=i.RG16I),B===i.INT&&(nt=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),B===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),B===i.UNSIGNED_INT&&(nt=i.RGB32UI),B===i.BYTE&&(nt=i.RGB8I),B===i.SHORT&&(nt=i.RGB16I),B===i.INT&&(nt=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),B===i.UNSIGNED_INT&&(nt=i.RGBA32UI),B===i.BYTE&&(nt=i.RGBA8I),B===i.SHORT&&(nt=i.RGBA16I),B===i.INT&&(nt=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),y===i.RGBA){const Mt=ct?aa:oe.getTransfer(J);B===i.FLOAT&&(nt=i.RGBA32F),B===i.HALF_FLOAT&&(nt=i.RGBA16F),B===i.UNSIGNED_BYTE&&(nt=Mt===he?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(b,y){let B;return b?y===null||y===1014||y===1020?B=i.DEPTH24_STENCIL8:y===1015?B=i.DEPTH32F_STENCIL8:y===1012&&(B=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===1014||y===1020?B=i.DEPTH_COMPONENT24:y===1015?B=i.DEPTH_COMPONENT32F:y===1012&&(B=i.DEPTH_COMPONENT16),B}function T(b,y){return h(b)===!0||b.isFramebufferTexture&&b.minFilter!==1003&&b.minFilter!==1006?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function A(b){const y=b.target;y.removeEventListener("dispose",A),S(y),y.isVideoTexture&&u.delete(y)}function C(b){const y=b.target;y.removeEventListener("dispose",C),G(y)}function S(b){const y=n.get(b);if(y.__webglInit===void 0)return;const B=b.source,J=f.get(B);if(J){const ct=J[y.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&E(b),Object.keys(J).length===0&&f.delete(B)}n.remove(b)}function E(b){const y=n.get(b);i.deleteTexture(y.__webglTexture);const B=b.source,J=f.get(B);delete J[y.__cacheKey],o.memory.textures--}function G(b){const y=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let ct=0;ct<y.__webglFramebuffer[J].length;ct++)i.deleteFramebuffer(y.__webglFramebuffer[J][ct]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const B=b.textures;for(let J=0,ct=B.length;J<ct;J++){const nt=n.get(B[J]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(B[J])}n.remove(b)}let P=0;function V(){P=0}function N(){const b=P;return b>=r.maxTextures&&Yt("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),P+=1,b}function W(b){const y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function z(b,y){const B=n.get(b);if(b.isVideoTexture&&vt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){const J=b.image;if(J===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{w(B,b,y);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function O(b,y){const B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){w(B,b,y);return}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function L(b,y){const B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){w(B,b,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function $(b,y){const B=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&B.__version!==b.version){U(B,b,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}const k={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},I={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},q={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function D(b,y){if(y.type===1015&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===1006||y.magFilter===1007||y.magFilter===1005||y.magFilter===1008||y.minFilter===1006||y.minFilter===1007||y.minFilter===1005||y.minFilter===1008)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,k[y.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,k[y.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,k[y.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,I[y.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,I[y.minFilter]),y.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,q[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===1003||y.minFilter!==1005&&y.minFilter!==1008||y.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Y(b,y){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",A));const J=y.source;let ct=f.get(J);ct===void 0&&(ct={},f.set(J,ct));const nt=W(y);if(nt!==b.__cacheKey){ct[nt]===void 0&&(ct[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ct[nt].usedTimes++;const Mt=ct[b.__cacheKey];Mt!==void 0&&(ct[b.__cacheKey].usedTimes--,Mt.usedTimes===0&&E(y)),b.__cacheKey=nt,b.__webglTexture=ct[nt].texture}return B}function j(b,y,B){return Math.floor(Math.floor(b/B)/y)}function Q(b,y,B,J){const nt=b.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,J,y.data);else{nt.sort((xt,St)=>xt.start-St.start);let Mt=0;for(let xt=1;xt<nt.length;xt++){const St=nt[Mt],Bt=nt[xt],Gt=St.start+St.count,Dt=j(Bt.start,y.width,4),ee=j(St.start,y.width,4);Bt.start<=Gt+1&&Dt===ee&&j(Bt.start+Bt.count-1,y.width,4)===Dt?St.count=Math.max(St.count,Bt.start+Bt.count-St.start):(++Mt,nt[Mt]=Bt)}nt.length=Mt+1;const gt=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let xt=0,St=nt.length;xt<St;xt++){const Bt=nt[xt],Gt=Math.floor(Bt.start/4),Dt=Math.ceil(Bt.count/4),ee=Gt%y.width,K=Math.floor(Gt/y.width),wt=Dt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,K),e.texSubImage2D(i.TEXTURE_2D,0,ee,K,wt,bt,B,J,y.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function w(b,y,B){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);const ct=Y(b,y),nt=y.source;e.bindTexture(J,b.__webglTexture,i.TEXTURE0+B);const Mt=n.get(nt);if(nt.version!==Mt.__version||ct===!0){e.activeTexture(i.TEXTURE0+B);const gt=oe.getPrimaries(oe.workingColorSpace),Pt=y.colorSpace===""?null:oe.getPrimaries(y.colorSpace),It=y.colorSpace===""||gt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let xt=x(y.image,!1,r.maxTextureSize);xt=Tt(y,xt);const St=s.convert(y.format,y.colorSpace),Bt=s.convert(y.type);let Gt=M(y.internalFormat,St,Bt,y.colorSpace,y.isVideoTexture);D(J,y);let Dt;const ee=y.mipmaps,K=y.isVideoTexture!==!0,wt=Mt.__version===void 0||ct===!0,bt=nt.dataReady,Nt=T(y,xt);if(y.isDepthTexture)Gt=_(y.format===1027,y.type),wt&&(K?e.texStorage2D(i.TEXTURE_2D,1,Gt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,xt.width,xt.height,0,St,Bt,null));else if(y.isDataTexture)if(ee.length>0){K&&wt&&e.texStorage2D(i.TEXTURE_2D,Nt,Gt,ee[0].width,ee[0].height);for(let _t=0,dt=ee.length;_t<dt;_t++)Dt=ee[_t],K?bt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Dt.width,Dt.height,St,Bt,Dt.data):e.texImage2D(i.TEXTURE_2D,_t,Gt,Dt.width,Dt.height,0,St,Bt,Dt.data);y.generateMipmaps=!1}else K?(wt&&e.texStorage2D(i.TEXTURE_2D,Nt,Gt,xt.width,xt.height),bt&&Q(y,xt,St,Bt)):e.texImage2D(i.TEXTURE_2D,0,Gt,xt.width,xt.height,0,St,Bt,xt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){K&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Gt,ee[0].width,ee[0].height,xt.depth);for(let _t=0,dt=ee.length;_t<dt;_t++)if(Dt=ee[_t],y.format!==1023)if(St!==null)if(K){if(bt)if(y.layerUpdates.size>0){const zt=ou(Dt.width,Dt.height,y.format,y.type);for(const $t of y.layerUpdates){const ve=Dt.data.subarray($t*zt/Dt.data.BYTES_PER_ELEMENT,($t+1)*zt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,$t,Dt.width,Dt.height,1,St,ve)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Dt.width,Dt.height,xt.depth,St,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,Gt,Dt.width,Dt.height,xt.depth,0,Dt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Dt.width,Dt.height,xt.depth,St,Bt,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,Gt,Dt.width,Dt.height,xt.depth,0,St,Bt,Dt.data)}else{K&&wt&&e.texStorage2D(i.TEXTURE_2D,Nt,Gt,ee[0].width,ee[0].height);for(let _t=0,dt=ee.length;_t<dt;_t++)Dt=ee[_t],y.format!==1023?St!==null?K?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Dt.width,Dt.height,St,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,Gt,Dt.width,Dt.height,0,Dt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?bt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Dt.width,Dt.height,St,Bt,Dt.data):e.texImage2D(i.TEXTURE_2D,_t,Gt,Dt.width,Dt.height,0,St,Bt,Dt.data)}else if(y.isDataArrayTexture)if(K){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Gt,xt.width,xt.height,xt.depth),bt)if(y.layerUpdates.size>0){const _t=ou(xt.width,xt.height,y.format,y.type);for(const dt of y.layerUpdates){const zt=xt.data.subarray(dt*_t/xt.data.BYTES_PER_ELEMENT,(dt+1)*_t/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,xt.width,xt.height,1,St,Bt,zt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,St,Bt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,xt.width,xt.height,xt.depth,0,St,Bt,xt.data);else if(y.isData3DTexture)K?(wt&&e.texStorage3D(i.TEXTURE_3D,Nt,Gt,xt.width,xt.height,xt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,St,Bt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,xt.width,xt.height,xt.depth,0,St,Bt,xt.data);else if(y.isFramebufferTexture){if(wt)if(K)e.texStorage2D(i.TEXTURE_2D,Nt,Gt,xt.width,xt.height);else{let _t=xt.width,dt=xt.height;for(let zt=0;zt<Nt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Gt,_t,dt,0,St,Bt,null),_t>>=1,dt>>=1}}else if(ee.length>0){if(K&&wt){const _t=X(ee[0]);e.texStorage2D(i.TEXTURE_2D,Nt,Gt,_t.width,_t.height)}for(let _t=0,dt=ee.length;_t<dt;_t++)Dt=ee[_t],K?bt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,St,Bt,Dt):e.texImage2D(i.TEXTURE_2D,_t,Gt,St,Bt,Dt);y.generateMipmaps=!1}else if(K){if(wt){const _t=X(xt);e.texStorage2D(i.TEXTURE_2D,Nt,Gt,_t.width,_t.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Bt,xt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,St,Bt,xt);h(y)&&m(J),Mt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function U(b,y,B){if(y.image.length!==6)return;const J=Y(b,y),ct=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);const nt=n.get(ct);if(ct.version!==nt.__version||J===!0){e.activeTexture(i.TEXTURE0+B);const Mt=oe.getPrimaries(oe.workingColorSpace),gt=y.colorSpace===""?null:oe.getPrimaries(y.colorSpace),Pt=y.colorSpace===""||Mt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const It=y.isCompressedTexture||y.image[0].isCompressedTexture,xt=y.image[0]&&y.image[0].isDataTexture,St=[];for(let dt=0;dt<6;dt++)!It&&!xt?St[dt]=x(y.image[dt],!0,r.maxCubemapSize):St[dt]=xt?y.image[dt].image:y.image[dt],St[dt]=Tt(y,St[dt]);const Bt=St[0],Gt=s.convert(y.format,y.colorSpace),Dt=s.convert(y.type),ee=M(y.internalFormat,Gt,Dt,y.colorSpace),K=y.isVideoTexture!==!0,wt=nt.__version===void 0||J===!0,bt=ct.dataReady;let Nt=T(y,Bt);D(i.TEXTURE_CUBE_MAP,y);let _t;if(It){K&&wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ee,Bt.width,Bt.height);for(let dt=0;dt<6;dt++){_t=St[dt].mipmaps;for(let zt=0;zt<_t.length;zt++){const $t=_t[zt];y.format!==1023?Gt!==null?K?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt,0,0,$t.width,$t.height,Gt,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt,ee,$t.width,$t.height,0,$t.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt,0,0,$t.width,$t.height,Gt,Dt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt,ee,$t.width,$t.height,0,Gt,Dt,$t.data)}}}else{if(_t=y.mipmaps,K&&wt){_t.length>0&&Nt++;const dt=X(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ee,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(xt){K?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,St[dt].width,St[dt].height,Gt,Dt,St[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ee,St[dt].width,St[dt].height,0,Gt,Dt,St[dt].data);for(let zt=0;zt<_t.length;zt++){const ve=_t[zt].image[dt].image;K?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt+1,0,0,ve.width,ve.height,Gt,Dt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt+1,ee,ve.width,ve.height,0,Gt,Dt,ve.data)}}else{K?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Gt,Dt,St[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ee,Gt,Dt,St[dt]);for(let zt=0;zt<_t.length;zt++){const $t=_t[zt];K?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt+1,0,0,Gt,Dt,$t.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,zt+1,ee,Gt,Dt,$t.image[dt])}}}h(y)&&m(i.TEXTURE_CUBE_MAP),nt.__version=ct.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Z(b,y,B,J,ct,nt){const Mt=s.convert(B.format,B.colorSpace),gt=s.convert(B.type),Pt=M(B.internalFormat,Mt,gt,B.colorSpace),It=n.get(y),xt=n.get(B);if(xt.__renderTarget=y,!It.__hasExternalTextures){const St=Math.max(1,y.width>>nt),Bt=Math.max(1,y.height>>nt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,nt,Pt,St,Bt,y.depth,0,Mt,gt,null):e.texImage2D(ct,nt,Pt,St,Bt,0,Mt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),Et(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ct,xt.__webglTexture,0,F(y)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ct,xt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(b,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),y.depthBuffer){const J=y.depthTexture,ct=J&&J.isDepthTexture?J.type:null,nt=_(y.stencilBuffer,ct),Mt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F(y),nt,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,F(y),nt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,nt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,b)}else{const J=y.textures;for(let ct=0;ct<J.length;ct++){const nt=J[ct],Mt=s.convert(nt.format,nt.colorSpace),gt=s.convert(nt.type),Pt=M(nt.internalFormat,Mt,gt,nt.colorSpace);Et(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F(y),Pt,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,F(y),Pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(b,y,B){const J=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=n.get(y.depthTexture);if(ct.__renderTarget=y,(!ct.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J){if(ct.__webglInit===void 0&&(ct.__webglInit=!0,y.depthTexture.addEventListener("dispose",A)),ct.__webglTexture===void 0){ct.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),D(i.TEXTURE_CUBE_MAP,y.depthTexture);const It=s.convert(y.depthTexture.format),xt=s.convert(y.depthTexture.type);let St;y.depthTexture.format===1026?St=i.DEPTH_COMPONENT24:y.depthTexture.format===1027&&(St=i.DEPTH24_STENCIL8);for(let Bt=0;Bt<6;Bt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,St,y.width,y.height,0,It,xt,null)}}else z(y.depthTexture,0);const nt=ct.__webglTexture,Mt=F(y),gt=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,Pt=y.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===1026)Et(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,gt,nt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,gt,nt,0);else if(y.depthTexture.format===1027)Et(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,gt,nt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,gt,nt,0);else throw new Error("Unknown depthTexture format")}function mt(b){const y=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){const J=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){const ct=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",ct)};J.addEventListener("dispose",ct),y.__depthDisposeCallback=ct}y.__boundDepthTexture=J}if(b.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let J=0;J<6;J++)ft(y.__webglFramebuffer[J],b,J);else{const J=b.texture.mipmaps;J&&J.length>0?ft(y.__webglFramebuffer[0],b,0):ft(y.__webglFramebuffer,b,0)}else if(B){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),it(y.__webglDepthbuffer[J],b,!1);else{const ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}else{const J=b.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),it(y.__webglDepthbuffer,b,!1);else{const ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(b,y,B){const J=n.get(b);y!==void 0&&Z(J.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&mt(b)}function ht(b){const y=b.texture,B=n.get(b),J=n.get(y);b.addEventListener("dispose",C);const ct=b.textures,nt=b.isWebGLCubeRenderTarget===!0,Mt=ct.length>1;if(Mt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,o.memory.textures++),nt){B.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[gt]=[];for(let Pt=0;Pt<y.mipmaps.length;Pt++)B.__webglFramebuffer[gt][Pt]=i.createFramebuffer()}else B.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let gt=0;gt<y.mipmaps.length;gt++)B.__webglFramebuffer[gt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let gt=0,Pt=ct.length;gt<Pt;gt++){const It=n.get(ct[gt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&Et(b)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let gt=0;gt<ct.length;gt++){const Pt=ct[gt];B.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[gt]);const It=s.convert(Pt.format,Pt.colorSpace),xt=s.convert(Pt.type),St=M(Pt.internalFormat,It,xt,Pt.colorSpace,b.isXRRenderTarget===!0),Bt=F(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,St,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,B.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),it(B.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),D(i.TEXTURE_CUBE_MAP,y);for(let gt=0;gt<6;gt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)Z(B.__webglFramebuffer[gt][Pt],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt);else Z(B.__webglFramebuffer[gt],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);h(y)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let gt=0,Pt=ct.length;gt<Pt;gt++){const It=ct[gt],xt=n.get(It);let St=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(St=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,xt.__webglTexture),D(St,It),Z(B.__webglFramebuffer,b,It,i.COLOR_ATTACHMENT0+gt,St,0),h(It)&&m(St)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(gt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,J.__webglTexture),D(gt,y),y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)Z(B.__webglFramebuffer[Pt],b,y,i.COLOR_ATTACHMENT0,gt,Pt);else Z(B.__webglFramebuffer,b,y,i.COLOR_ATTACHMENT0,gt,0);h(y)&&m(gt),e.unbindTexture()}b.depthBuffer&&mt(b)}function et(b){const y=b.textures;for(let B=0,J=y.length;B<J;B++){const ct=y[B];if(h(ct)){const nt=v(b),Mt=n.get(ct).__webglTexture;e.bindTexture(nt,Mt),m(nt),e.unbindTexture()}}}const at=[],lt=[];function pt(b){if(b.samples>0){if(Et(b)===!1){const y=b.textures,B=b.width,J=b.height;let ct=i.COLOR_BUFFER_BIT;const nt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(b),gt=y.length>1;if(gt)for(let It=0;It<y.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const Pt=b.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let It=0;It<y.length;It++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[It]);const xt=n.get(y[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,ct,i.NEAREST),c===!0&&(at.length=0,lt.length=0,at.push(i.COLOR_ATTACHMENT0+It),b.depthBuffer&&b.resolveDepthBuffer===!1&&(at.push(nt),lt.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let It=0;It<y.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[It]);const xt=n.get(y[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function F(b){return Math.min(r.maxSamples,b.samples)}function Et(b){const y=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function vt(b){const y=o.render.frame;u.get(b)!==y&&(u.set(b,y),b.update())}function Tt(b,y){const B=b.colorSpace,J=b.format,ct=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==ds&&B!==""&&(oe.getTransfer(B)===he?(J!==1023||ct!==1009)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",B)),y}function X(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=V,this.setTexture2D=z,this.setTexture2DArray=O,this.setTexture3D=L,this.setTextureCube=$,this.rebindTextures=st,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Et,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function mx(i,t){function e(n,r=""){let s;const o=oe.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return s.COMPRESSED_R11_EAC;if(n===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return s.COMPRESSED_RG11_EAC;if(n===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`;class _x{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new uf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new yn({vertexShader:gx,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vx extends ys{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,g=null,p=null;const x=typeof XRWebGLBinding<"u",h=new _x,m={},v=e.getContextAttributes();let M=null,_=null;const T=[],A=[],C=new yt;let S=null;const E=new an;E.viewport=new De;const G=new an;G.viewport=new De;const P=[E,G],V=new Pd;let N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let U=T[w];return U===void 0&&(U=new Xa,T[w]=U),U.getTargetRaySpace()},this.getControllerGrip=function(w){let U=T[w];return U===void 0&&(U=new Xa,T[w]=U),U.getGripSpace()},this.getHand=function(w){let U=T[w];return U===void 0&&(U=new Xa,T[w]=U),U.getHandSpace()};function z(w){const U=A.indexOf(w.inputSource);if(U===-1)return;const Z=T[U];Z!==void 0&&(Z.update(w.inputSource,w.frame,l||o),Z.dispatchEvent({type:w.type,data:w.inputSource}))}function O(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",L);for(let w=0;w<T.length;w++){const U=A[w];U!==null&&(A[w]=null,T[w].disconnect(U))}N=null,W=null,h.reset();for(const w in m)delete m[w];t.setRenderTarget(M),g=null,f=null,d=null,r=null,_=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){s=w,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(w){l=w},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(w){if(r=w,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",O),r.addEventListener("inputsourceschange",L),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,it=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=v.stencil?1027:1026,it=v.stencil?1020:1014);const mt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(mt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Nn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new ms(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Z={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,Z),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),_=new Nn(g.framebufferWidth,g.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Q.setContext(r),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function L(w){for(let U=0;U<w.removed.length;U++){const Z=w.removed[U],it=A.indexOf(Z);it>=0&&(A[it]=null,T[it].disconnect(Z))}for(let U=0;U<w.added.length;U++){const Z=w.added[U];let it=A.indexOf(Z);if(it===-1){for(let mt=0;mt<T.length;mt++)if(mt>=A.length){A.push(Z),it=mt;break}else if(A[mt]===null){A[mt]=Z,it=mt;break}if(it===-1)break}const ft=T[it];ft&&ft.connect(Z)}}const $=new H,k=new H;function I(w,U,Z){$.setFromMatrixPosition(U.matrixWorld),k.setFromMatrixPosition(Z.matrixWorld);const it=$.distanceTo(k),ft=U.projectionMatrix.elements,mt=Z.projectionMatrix.elements,st=ft[14]/(ft[10]-1),ht=ft[14]/(ft[10]+1),et=(ft[9]+1)/ft[5],at=(ft[9]-1)/ft[5],lt=(ft[8]-1)/ft[0],pt=(mt[8]+1)/mt[0],F=st*lt,Et=st*pt,vt=it/(-lt+pt),Tt=vt*-lt;if(U.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Tt),w.translateZ(vt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),ft[10]===-1)w.projectionMatrix.copy(U.projectionMatrix),w.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const X=st+vt,b=ht+vt,y=F-Tt,B=Et+(it-Tt),J=et*ht/b*X,ct=at*ht/b*X;w.projectionMatrix.makePerspective(y,B,J,ct,X,b),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function q(w,U){U===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(U.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(r===null)return;let U=w.near,Z=w.far;h.texture!==null&&(h.depthNear>0&&(U=h.depthNear),h.depthFar>0&&(Z=h.depthFar)),V.near=G.near=E.near=U,V.far=G.far=E.far=Z,(N!==V.near||W!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,W=V.far),V.layers.mask=w.layers.mask|6,E.layers.mask=V.layers.mask&-5,G.layers.mask=V.layers.mask&-3;const it=w.parent,ft=V.cameras;q(V,it);for(let mt=0;mt<ft.length;mt++)q(ft[mt],it);ft.length===2?I(V,E,G):V.projectionMatrix.copy(E.projectionMatrix),D(w,V,it)};function D(w,U,Z){Z===null?w.matrix.copy(U.matrixWorld):(w.matrix.copy(Z.matrixWorld),w.matrix.invert(),w.matrix.multiply(U.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(U.projectionMatrix),w.projectionMatrixInverse.copy(U.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=eo*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(w){c=w,f!==null&&(f.fixedFoveation=w),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=w)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(V)},this.getCameraTexture=function(w){return m[w]};let Y=null;function j(w,U){if(u=U.getViewerPose(l||o),p=U,u!==null){const Z=u.views;g!==null&&(t.setRenderTargetFramebuffer(_,g.framebuffer),t.setRenderTarget(_));let it=!1;Z.length!==V.cameras.length&&(V.cameras.length=0,it=!0);for(let ht=0;ht<Z.length;ht++){const et=Z[ht];let at=null;if(g!==null)at=g.getViewport(et);else{const pt=d.getViewSubImage(f,et);at=pt.viewport,ht===0&&(t.setRenderTargetTextures(_,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(_))}let lt=P[ht];lt===void 0&&(lt=new an,lt.layers.enable(ht),lt.viewport=new De,P[ht]=lt),lt.matrix.fromArray(et.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(et.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(at.x,at.y,at.width,at.height),ht===0&&(V.matrix.copy(lt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),it===!0&&V.cameras.push(lt)}const ft=r.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const ht=d.getDepthInformation(Z[0]);ht&&ht.isValid&&ht.texture&&h.init(ht,r.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let ht=0;ht<Z.length;ht++){const et=Z[ht].camera;if(et){let at=m[et];at||(at=new uf,m[et]=at);const lt=d.getCameraImage(et);at.sourceTexture=lt}}}}for(let Z=0;Z<T.length;Z++){const it=A[Z],ft=T[Z];it!==null&&ft!==void 0&&ft.update(it,U,l||o)}Y&&Y(w,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),p=null}const Q=new wf;Q.setAnimationLoop(j),this.setAnimationLoop=function(w){Y=w},this.dispose=function(){}}}const dr=new Qn,Mx=new ae;function yx(i,t){function e(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function n(h,m){m.color.getRGB(h.fogColor.value,yf(i)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function r(h,m,v,M,_){m.isMeshBasicMaterial?s(h,m):m.isMeshLambertMaterial?(s(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(h,m),d(h,m)):m.isMeshPhongMaterial?(s(h,m),u(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(h,m),f(h,m),m.isMeshPhysicalMaterial&&g(h,m,_)):m.isMeshMatcapMaterial?(s(h,m),p(h,m)):m.isMeshDepthMaterial?s(h,m):m.isMeshDistanceMaterial?(s(h,m),x(h,m)):m.isMeshNormalMaterial?s(h,m):m.isLineBasicMaterial?(o(h,m),m.isLineDashedMaterial&&a(h,m)):m.isPointsMaterial?c(h,m,v,M):m.isSpriteMaterial?l(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,e(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,e(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===1&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,e(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===1&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,e(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,e(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(h.envMap.value=M,dr.copy(_),dr.x*=-1,dr.y*=-1,dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),h.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(dr)),h.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,h.aoMapTransform))}function o(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,e(m.map,h.mapTransform))}function a(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function c(h,m,v,M){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*v,h.scale.value=M*.5,m.map&&(h.map.value=m.map,e(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function l(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,e(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,e(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function u(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function d(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function f(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function g(h,m,v){h.ior.value=m.ior,m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,h.specularIntensityMapTransform))}function p(h,m){m.matcap&&(h.matcap.value=m.matcap)}function x(h,m){const v=t.get(m).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Sx(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const _=M.program;n.uniformBlockBinding(v,_)}function l(v,M){let _=r[v.id];_===void 0&&(p(v),_=u(v),r[v.id]=_,v.addEventListener("dispose",h));const T=M.program;n.updateUBOMapping(v,T);const A=t.render.frame;s[v.id]!==A&&(f(v),s[v.id]=A)}function u(v){const M=d();v.__bindingPointIndex=M;const _=i.createBuffer(),T=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=r[v.id],_=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,C=_.length;A<C;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,G=S.length;E<G;E++){const P=S[E];if(g(P,A,E,T)===!0){const V=P.__offset,N=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let z=0;z<N.length;z++){const O=N[z],L=x(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,V+W,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,W),W+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(v,M,_,T){const A=v.value,C=M+"_"+_;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const S=T[C];if(typeof A=="number"||typeof A=="boolean"){if(S!==A)return T[C]=A,!0}else if(S.equals(A)===!1)return S.copy(A),!0}return!1}function p(v){const M=v.uniforms;let _=0;const T=16;for(let C=0,S=M.length;C<S;C++){const E=Array.isArray(M[C])?M[C]:[M[C]];for(let G=0,P=E.length;G<P;G++){const V=E[G],N=Array.isArray(V.value)?V.value:[V.value];for(let W=0,z=N.length;W<z;W++){const O=N[W],L=x(O),$=_%T,k=$%L.boundary,I=$+k;_+=k,I!==0&&T-I<L.storage&&(_+=T-I),V.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=L.storage}}}const A=_%T;return A>0&&(_+=T-A),v.__size=_,v.__cache={},this}function x(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Yt("WebGLRenderer: Unsupported uniform value type.",v),M}function h(v){const M=v.target;M.removeEventListener("dispose",h);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(const v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}const bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ni=null;function Ex(){return ni===null&&(ni=new Ss(bx,16,16,1030,1016),ni.name="DFG_LUT",ni.minFilter=1006,ni.magFilter=1006,ni.wrapS=1001,ni.wrapT=1001,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}class wx{constructor(t={}){const{canvas:e=$f(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:g=1009}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=g,h=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),v=new Uint32Array(4),M=new Int32Array(4);let _=null,T=null;const A=[],C=[];let S=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let G=!1;this._outputColorSpace=vn;let P=0,V=0,N=null,W=-1,z=null;const O=new De,L=new De;let $=null;const k=new Lt(0);let I=0,q=e.width,D=e.height,Y=1,j=null,Q=null;const w=new De(0,0,q,D),U=new De(0,0,q,D);let Z=!1;const it=new Ra;let ft=!1,mt=!1;const st=new ae,ht=new H,et=new De,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function pt(){return N===null?Y:1}let F=n;function Et(R,tt){return e.getContext(R,tt)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r183"),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",ve,!1),F===null){const tt="webgl2";if(F=Et(tt,R),F===null)throw Et(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw re("WebGLRenderer: "+R.message),R}let vt,Tt,X,b,y,B,J,ct,nt,Mt,gt,Pt,It,xt,St,Bt,Gt,Dt,ee,K,wt,bt,Nt;function _t(){vt=new w0(F),vt.init(),wt=new mx(F,vt),Tt=new x0(F,vt,t,wt),X=new dx(F,vt),Tt.reversedDepthBuffer&&f&&X.buffers.depth.setReversed(!0),b=new C0(F),y=new Qg,B=new px(F,vt,X,y,Tt,wt,b),J=new E0(E),ct=new Id(F),bt=new m0(F,ct),nt=new T0(F,ct,b,bt),Mt=new P0(F,nt,ct,bt,b),Dt=new R0(F,Tt,B),St=new _0(y),gt=new Kg(E,J,vt,Tt,bt,St),Pt=new yx(E,y),It=new ex,xt=new ax(vt),Gt=new p0(E,J,X,Mt,p,c),Bt=new hx(E,Mt,Tt),Nt=new Sx(F,b,Tt,X),ee=new g0(F,vt,b),K=new A0(F,vt,b),b.programs=gt.programs,E.capabilities=Tt,E.extensions=vt,E.properties=y,E.renderLists=It,E.shadowMap=Bt,E.state=X,E.info=b}_t(),x!==1009&&(S=new L0(x,e.width,e.height,r,s));const dt=new vx(E,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(q,D,!1))},this.getSize=function(R){return R.set(q,D)},this.setSize=function(R,tt,ut=!0){if(dt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}q=R,D=tt,e.width=Math.floor(R*Y),e.height=Math.floor(tt*Y),ut===!0&&(e.style.width=R+"px",e.style.height=tt+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,R,tt)},this.getDrawingBufferSize=function(R){return R.set(q*Y,D*Y).floor()},this.setDrawingBufferSize=function(R,tt,ut){q=R,D=tt,Y=ut,e.width=Math.floor(R*ut),e.height=Math.floor(tt*ut),this.setViewport(0,0,R,tt)},this.setEffects=function(R){if(x===1009){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let tt=0;tt<R.length;tt++)if(R[tt].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(w)},this.setViewport=function(R,tt,ut,ot){R.isVector4?w.set(R.x,R.y,R.z,R.w):w.set(R,tt,ut,ot),X.viewport(O.copy(w).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(U)},this.setScissor=function(R,tt,ut,ot){R.isVector4?U.set(R.x,R.y,R.z,R.w):U.set(R,tt,ut,ot),X.scissor(L.copy(U).multiplyScalar(Y).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(R){X.setScissorTest(Z=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(R=!0,tt=!0,ut=!0){let ot=0;if(R){let rt=!1;if(N!==null){const Ct=N.texture.format;rt=h.has(Ct)}if(rt){const Ct=N.texture.type,Ft=m.has(Ct),Rt=Gt.getClearColor(),kt=Gt.getClearAlpha(),Wt=Rt.r,Jt=Rt.g,ne=Rt.b;Ft?(v[0]=Wt,v[1]=Jt,v[2]=ne,v[3]=kt,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Wt,M[1]=Jt,M[2]=ne,M[3]=kt,F.clearBufferiv(F.COLOR,0,M))}else ot|=F.COLOR_BUFFER_BIT}tt&&(ot|=F.DEPTH_BUFFER_BIT),ut&&(ot|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&F.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",ve,!1),Gt.dispose(),It.dispose(),xt.dispose(),y.dispose(),J.dispose(),Mt.dispose(),bt.dispose(),Nt.dispose(),gt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",dc),dt.removeEventListener("sessionend",pc),or.stop()};function zt(R){R.preventDefault(),ca("WebGLRenderer: Context Lost."),G=!0}function $t(){ca("WebGLRenderer: Context Restored."),G=!1;const R=b.autoReset,tt=Bt.enabled,ut=Bt.autoUpdate,ot=Bt.needsUpdate,rt=Bt.type;_t(),b.autoReset=R,Bt.enabled=tt,Bt.autoUpdate=ut,Bt.needsUpdate=ot,Bt.type=rt}function ve(R){re("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function fe(R){const tt=R.target;tt.removeEventListener("dispose",fe),gi(tt)}function gi(R){xi(R),y.remove(R)}function xi(R){const tt=y.get(R).programs;tt!==void 0&&(tt.forEach(function(ut){gt.releaseProgram(ut)}),R.isShaderMaterial&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,tt,ut,ot,rt,Ct){tt===null&&(tt=at);const Ft=rt.isMesh&&rt.matrixWorld.determinant()<0,Rt=Vf(R,tt,ut,ot,rt);X.setMaterial(ot,Ft);let kt=ut.index,Wt=1;if(ot.wireframe===!0){if(kt=nt.getWireframeAttribute(ut),kt===void 0)return;Wt=2}const Jt=ut.drawRange,ne=ut.attributes.position;let Xt=Jt.start*Wt,pe=(Jt.start+Jt.count)*Wt;Ct!==null&&(Xt=Math.max(Xt,Ct.start*Wt),pe=Math.min(pe,(Ct.start+Ct.count)*Wt)),kt!==null?(Xt=Math.max(Xt,0),pe=Math.min(pe,kt.count)):ne!=null&&(Xt=Math.max(Xt,0),pe=Math.min(pe,ne.count));const Ie=pe-Xt;if(Ie<0||Ie===1/0)return;bt.setup(rt,ot,Rt,ut,kt);let Ce,me=ee;if(kt!==null&&(Ce=ct.get(kt),me=K,me.setIndex(Ce)),rt.isMesh)ot.wireframe===!0?(X.setLineWidth(ot.wireframeLinewidth*pt()),me.setMode(F.LINES)):me.setMode(F.TRIANGLES);else if(rt.isLine){let Je=ot.linewidth;Je===void 0&&(Je=1),X.setLineWidth(Je*pt()),rt.isLineSegments?me.setMode(F.LINES):rt.isLineLoop?me.setMode(F.LINE_LOOP):me.setMode(F.LINE_STRIP)}else rt.isPoints?me.setMode(F.POINTS):rt.isSprite&&me.setMode(F.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)ua("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))me.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const Je=rt._multiDrawStarts,Ht=rt._multiDrawCounts,dn=rt._multiDrawCount,le=kt?ct.get(kt).bytesPerElement:1,zn=y.get(ot).currentProgram.getUniforms();for(let ti=0;ti<dn;ti++)zn.setValue(F,"_gl_DrawID",ti),me.render(Je[ti]/le,Ht[ti])}else if(rt.isInstancedMesh)me.renderInstances(Xt,Ie,rt.count);else if(ut.isInstancedBufferGeometry){const Je=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Ht=Math.min(ut.instanceCount,Je);me.renderInstances(Xt,Ie,Ht)}else me.render(Xt,Ie)};function hc(R,tt,ut){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,lo(R,tt,ut),R.side=0,R.needsUpdate=!0,lo(R,tt,ut),R.side=2):lo(R,tt,ut)}this.compile=function(R,tt,ut=null){ut===null&&(ut=R),T=xt.get(ut),T.init(tt),C.push(T),ut.traverseVisible(function(rt){rt.isLight&&rt.layers.test(tt.layers)&&(T.pushLight(rt),rt.castShadow&&T.pushShadow(rt))}),R!==ut&&R.traverseVisible(function(rt){rt.isLight&&rt.layers.test(tt.layers)&&(T.pushLight(rt),rt.castShadow&&T.pushShadow(rt))}),T.setupLights();const ot=new Set;return R.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Ct=rt.material;if(Ct)if(Array.isArray(Ct))for(let Ft=0;Ft<Ct.length;Ft++){const Rt=Ct[Ft];hc(Rt,ut,rt),ot.add(Rt)}else hc(Ct,ut,rt),ot.add(Ct)}),T=C.pop(),ot},this.compileAsync=function(R,tt,ut=null){const ot=this.compile(R,tt,ut);return new Promise(rt=>{function Ct(){if(ot.forEach(function(Ft){y.get(Ft).currentProgram.isReady()&&ot.delete(Ft)}),ot.size===0){rt(R);return}setTimeout(Ct,10)}vt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ba=null;function kf(R){Ba&&Ba(R)}function dc(){or.stop()}function pc(){or.start()}const or=new wf;or.setAnimationLoop(kf),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(R){Ba=R,dt.setAnimationLoop(R),R===null?or.stop():or.start()},dt.addEventListener("sessionstart",dc),dt.addEventListener("sessionend",pc),this.render=function(R,tt){if(tt!==void 0&&tt.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;const ut=dt.enabled===!0&&dt.isPresenting===!0,ot=S!==null&&(N===null||ut)&&S.begin(E,N);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(tt),tt=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,tt,N),T=xt.get(R,C.length),T.init(tt),C.push(T),st.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),it.setFromProjectionMatrix(st,2e3,tt.reversedDepth),mt=this.localClippingEnabled,ft=St.init(this.clippingPlanes,mt),_=It.get(R,A.length),_.init(),A.push(_),dt.enabled===!0&&dt.isPresenting===!0){const Ft=E.xr.getDepthSensingMesh();Ft!==null&&za(Ft,tt,-1/0,E.sortObjects)}za(R,tt,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(j,Q),lt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,lt&&Gt.addToRenderList(_,R),this.info.render.frame++,ft===!0&&St.beginShadows();const rt=T.state.shadowsArray;if(Bt.render(rt,R,tt),ft===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ot&&S.hasRenderPass())===!1){const Ft=_.opaque,Rt=_.transmissive;if(T.setupLights(),tt.isArrayCamera){const kt=tt.cameras;if(Rt.length>0)for(let Wt=0,Jt=kt.length;Wt<Jt;Wt++){const ne=kt[Wt];gc(Ft,Rt,R,ne)}lt&&Gt.render(R);for(let Wt=0,Jt=kt.length;Wt<Jt;Wt++){const ne=kt[Wt];mc(_,R,ne,ne.viewport)}}else Rt.length>0&&gc(Ft,Rt,R,tt),lt&&Gt.render(R),mc(_,R,tt)}N!==null&&V===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),ot&&S.end(E),R.isScene===!0&&R.onAfterRender(E,R,tt),bt.resetDefaultState(),W=-1,z=null,C.pop(),C.length>0?(T=C[C.length-1],ft===!0&&St.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?_=A[A.length-1]:_=null};function za(R,tt,ut,ot){if(R.visible===!1)return;if(R.layers.test(tt.layers)){if(R.isGroup)ut=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(tt);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||it.intersectsSprite(R)){ot&&et.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);const Ft=Mt.update(R),Rt=R.material;Rt.visible&&_.push(R,Ft,Rt,ut,et.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||it.intersectsObject(R))){const Ft=Mt.update(R),Rt=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),et.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),et.copy(Ft.boundingSphere.center)),et.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Rt)){const kt=Ft.groups;for(let Wt=0,Jt=kt.length;Wt<Jt;Wt++){const ne=kt[Wt],Xt=Rt[ne.materialIndex];Xt&&Xt.visible&&_.push(R,Ft,Xt,ut,et.z,ne)}}else Rt.visible&&_.push(R,Ft,Rt,ut,et.z,null)}}const Ct=R.children;for(let Ft=0,Rt=Ct.length;Ft<Rt;Ft++)za(Ct[Ft],tt,ut,ot)}function mc(R,tt,ut,ot){const{opaque:rt,transmissive:Ct,transparent:Ft}=R;T.setupLightsView(ut),ft===!0&&St.setGlobalState(E.clippingPlanes,ut),ot&&X.viewport(O.copy(ot)),rt.length>0&&ao(rt,tt,ut),Ct.length>0&&ao(Ct,tt,ut),Ft.length>0&&ao(Ft,tt,ut),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function gc(R,tt,ut,ot){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ot.id]===void 0){const Xt=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ot.id]=new Nn(1,1,{generateMipmaps:!0,type:Xt?1016:1009,minFilter:1008,samples:Tt.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace})}const Ct=T.state.transmissionRenderTarget[ot.id],Ft=ot.viewport||O;Ct.setSize(Ft.z*E.transmissionResolutionScale,Ft.w*E.transmissionResolutionScale);const Rt=E.getRenderTarget(),kt=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(k),I=E.getClearAlpha(),I<1&&E.setClearColor(16777215,.5),E.clear(),lt&&Gt.render(ut);const Jt=E.toneMapping;E.toneMapping=0;const ne=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),T.setupLightsView(ot),ft===!0&&St.setGlobalState(E.clippingPlanes,ot),ao(R,ut,ot),B.updateMultisampleRenderTarget(Ct),B.updateRenderTargetMipmap(Ct),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let pe=0,Ie=tt.length;pe<Ie;pe++){const Ce=tt[pe],{object:me,geometry:Je,material:Ht,group:dn}=Ce;if(Ht.side===2&&me.layers.test(ot.layers)){const le=Ht.side;Ht.side=1,Ht.needsUpdate=!0,xc(me,ut,ot,Je,Ht,dn),Ht.side=le,Ht.needsUpdate=!0,Xt=!0}}Xt===!0&&(B.updateMultisampleRenderTarget(Ct),B.updateRenderTargetMipmap(Ct))}E.setRenderTarget(Rt,kt,Wt),E.setClearColor(k,I),ne!==void 0&&(ot.viewport=ne),E.toneMapping=Jt}function ao(R,tt,ut){const ot=tt.isScene===!0?tt.overrideMaterial:null;for(let rt=0,Ct=R.length;rt<Ct;rt++){const Ft=R[rt],{object:Rt,geometry:kt,group:Wt}=Ft;let Jt=Ft.material;Jt.allowOverride===!0&&ot!==null&&(Jt=ot),Rt.layers.test(ut.layers)&&xc(Rt,tt,ut,kt,Jt,Wt)}}function xc(R,tt,ut,ot,rt,Ct){R.onBeforeRender(E,tt,ut,ot,rt,Ct),R.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),rt.onBeforeRender(E,tt,ut,ot,R,Ct),rt.transparent===!0&&rt.side===2&&rt.forceSinglePass===!1?(rt.side=1,rt.needsUpdate=!0,E.renderBufferDirect(ut,tt,ot,rt,R,Ct),rt.side=0,rt.needsUpdate=!0,E.renderBufferDirect(ut,tt,ot,rt,R,Ct),rt.side=2):E.renderBufferDirect(ut,tt,ot,rt,R,Ct),R.onAfterRender(E,tt,ut,ot,rt,Ct)}function lo(R,tt,ut){tt.isScene!==!0&&(tt=at);const ot=y.get(R),rt=T.state.lights,Ct=T.state.shadowsArray,Ft=rt.state.version,Rt=gt.getParameters(R,rt.state,Ct,tt,ut),kt=gt.getProgramCacheKey(Rt);let Wt=ot.programs;ot.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?tt.environment:null,ot.fog=tt.fog;const Jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ot.envMap=J.get(R.envMap||ot.environment,Jt),ot.envMapRotation=ot.environment!==null&&R.envMap===null?tt.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",fe),Wt=new Map,ot.programs=Wt);let ne=Wt.get(kt);if(ne!==void 0){if(ot.currentProgram===ne&&ot.lightsStateVersion===Ft)return vc(R,Rt),ne}else Rt.uniforms=gt.getUniforms(R),R.onBeforeCompile(Rt,E),ne=gt.acquireProgram(Rt,kt),Wt.set(kt,ne),ot.uniforms=Rt.uniforms;const Xt=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=St.uniform),vc(R,Rt),ot.needsLights=Wf(R),ot.lightsStateVersion=Ft,ot.needsLights&&(Xt.ambientLightColor.value=rt.state.ambient,Xt.lightProbe.value=rt.state.probe,Xt.directionalLights.value=rt.state.directional,Xt.directionalLightShadows.value=rt.state.directionalShadow,Xt.spotLights.value=rt.state.spot,Xt.spotLightShadows.value=rt.state.spotShadow,Xt.rectAreaLights.value=rt.state.rectArea,Xt.ltc_1.value=rt.state.rectAreaLTC1,Xt.ltc_2.value=rt.state.rectAreaLTC2,Xt.pointLights.value=rt.state.point,Xt.pointLightShadows.value=rt.state.pointShadow,Xt.hemisphereLights.value=rt.state.hemi,Xt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=rt.state.spotLightMatrix,Xt.spotLightMap.value=rt.state.spotLightMap,Xt.pointShadowMatrix.value=rt.state.pointShadowMatrix),ot.currentProgram=ne,ot.uniformsList=null,ne}function _c(R){if(R.uniformsList===null){const tt=R.currentProgram.getUniforms();R.uniformsList=Ko.seqWithValue(tt.seq,R.uniforms)}return R.uniformsList}function vc(R,tt){const ut=y.get(R);ut.outputColorSpace=tt.outputColorSpace,ut.batching=tt.batching,ut.batchingColor=tt.batchingColor,ut.instancing=tt.instancing,ut.instancingColor=tt.instancingColor,ut.instancingMorph=tt.instancingMorph,ut.skinning=tt.skinning,ut.morphTargets=tt.morphTargets,ut.morphNormals=tt.morphNormals,ut.morphColors=tt.morphColors,ut.morphTargetsCount=tt.morphTargetsCount,ut.numClippingPlanes=tt.numClippingPlanes,ut.numIntersection=tt.numClipIntersection,ut.vertexAlphas=tt.vertexAlphas,ut.vertexTangents=tt.vertexTangents,ut.toneMapping=tt.toneMapping}function Vf(R,tt,ut,ot,rt){tt.isScene!==!0&&(tt=at),B.resetTextureUnits();const Ct=tt.fog,Ft=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?tt.environment:null,Rt=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ds,kt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Wt=J.get(ot.envMap||Ft,kt),Jt=ot.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,ne=!!ut.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Xt=!!ut.morphAttributes.position,pe=!!ut.morphAttributes.normal,Ie=!!ut.morphAttributes.color;let Ce=0;ot.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ce=E.toneMapping);const me=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Je=me!==void 0?me.length:0,Ht=y.get(ot),dn=T.state.lights;if(ft===!0&&(mt===!0||R!==z)){const Xe=R===z&&ot.id===W;St.setState(ot,R,Xe)}let le=!1;ot.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==dn.state.version||Ht.outputColorSpace!==Rt||rt.isBatchedMesh&&Ht.batching===!1||!rt.isBatchedMesh&&Ht.batching===!0||rt.isBatchedMesh&&Ht.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&Ht.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&Ht.instancing===!1||!rt.isInstancedMesh&&Ht.instancing===!0||rt.isSkinnedMesh&&Ht.skinning===!1||!rt.isSkinnedMesh&&Ht.skinning===!0||rt.isInstancedMesh&&Ht.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Ht.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Ht.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Ht.instancingMorph===!1&&rt.morphTexture!==null||Ht.envMap!==Wt||ot.fog===!0&&Ht.fog!==Ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==St.numPlanes||Ht.numIntersection!==St.numIntersection)||Ht.vertexAlphas!==Jt||Ht.vertexTangents!==ne||Ht.morphTargets!==Xt||Ht.morphNormals!==pe||Ht.morphColors!==Ie||Ht.toneMapping!==Ce||Ht.morphTargetsCount!==Je)&&(le=!0):(le=!0,Ht.__version=ot.version);let zn=Ht.currentProgram;le===!0&&(zn=lo(ot,tt,rt));let ti=!1,ar=!1,Ar=!1;const ge=zn.getUniforms(),$e=Ht.uniforms;if(X.useProgram(zn.program)&&(ti=!0,ar=!0,Ar=!0),ot.id!==W&&(W=ot.id,ar=!0),ti||z!==R){X.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ge.setValue(F,"projectionMatrix",R.projectionMatrix),ge.setValue(F,"viewMatrix",R.matrixWorldInverse);const Ui=ge.map.cameraPosition;Ui!==void 0&&Ui.setValue(F,ht.setFromMatrixPosition(R.matrixWorld)),Tt.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&ge.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),z!==R&&(z=R,ar=!0,Ar=!0)}if(Ht.needsLights&&(dn.state.directionalShadowMap.length>0&&ge.setValue(F,"directionalShadowMap",dn.state.directionalShadowMap,B),dn.state.spotShadowMap.length>0&&ge.setValue(F,"spotShadowMap",dn.state.spotShadowMap,B),dn.state.pointShadowMap.length>0&&ge.setValue(F,"pointShadowMap",dn.state.pointShadowMap,B)),rt.isSkinnedMesh){ge.setOptional(F,rt,"bindMatrix"),ge.setOptional(F,rt,"bindMatrixInverse");const Xe=rt.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ge.setValue(F,"boneTexture",Xe.boneTexture,B))}rt.isBatchedMesh&&(ge.setOptional(F,rt,"batchingTexture"),ge.setValue(F,"batchingTexture",rt._matricesTexture,B),ge.setOptional(F,rt,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",rt._indirectTexture,B),ge.setOptional(F,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",rt._colorsTexture,B));const Fi=ut.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&Dt.update(rt,ut,zn),(ar||Ht.receiveShadow!==rt.receiveShadow)&&(Ht.receiveShadow=rt.receiveShadow,ge.setValue(F,"receiveShadow",rt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&tt.environment!==null&&($e.envMapIntensity.value=tt.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Ex()),ar&&(ge.setValue(F,"toneMappingExposure",E.toneMappingExposure),Ht.needsLights&&Hf($e,Ar),Ct&&ot.fog===!0&&Pt.refreshFogUniforms($e,Ct),Pt.refreshMaterialUniforms($e,ot,Y,D,T.state.transmissionRenderTarget[R.id]),Ko.upload(F,_c(Ht),$e,B)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Ko.upload(F,_c(Ht),$e,B),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&ge.setValue(F,"center",rt.center),ge.setValue(F,"modelViewMatrix",rt.modelViewMatrix),ge.setValue(F,"normalMatrix",rt.normalMatrix),ge.setValue(F,"modelMatrix",rt.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Xe=ot.uniformsGroups;for(let Ui=0,Cr=Xe.length;Ui<Cr;Ui++){const Mc=Xe[Ui];Nt.update(Mc,zn),Nt.bind(Mc,zn)}}return zn}function Hf(R,tt){R.ambientLightColor.needsUpdate=tt,R.lightProbe.needsUpdate=tt,R.directionalLights.needsUpdate=tt,R.directionalLightShadows.needsUpdate=tt,R.pointLights.needsUpdate=tt,R.pointLightShadows.needsUpdate=tt,R.spotLights.needsUpdate=tt,R.spotLightShadows.needsUpdate=tt,R.rectAreaLights.needsUpdate=tt,R.hemisphereLights.needsUpdate=tt}function Wf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(R,tt,ut){const ot=y.get(R);ot.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),y.get(R.texture).__webglTexture=tt,y.get(R.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ut,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,tt){const ut=y.get(R);ut.__webglFramebuffer=tt,ut.__useDefaultFramebuffer=tt===void 0};const Xf=F.createFramebuffer();this.setRenderTarget=function(R,tt=0,ut=0){N=R,P=tt,V=ut;let ot=null,rt=!1,Ct=!1;if(R){const Rt=y.get(R);if(Rt.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(F.FRAMEBUFFER,Rt.__webglFramebuffer),O.copy(R.viewport),L.copy(R.scissor),$=R.scissorTest,X.viewport(O),X.scissor(L),X.setScissorTest($),W=-1;return}else if(Rt.__webglFramebuffer===void 0)B.setupRenderTarget(R);else if(Rt.__hasExternalTextures)B.rebindTextures(R,y.get(R.texture).__webglTexture,y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Jt=R.depthTexture;if(Rt.__boundDepthTexture!==Jt){if(Jt!==null&&y.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(R)}}const kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ct=!0);const Wt=y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[tt])?ot=Wt[tt][ut]:ot=Wt[tt],rt=!0):R.samples>0&&B.useMultisampledRTT(R)===!1?ot=y.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?ot=Wt[ut]:ot=Wt,O.copy(R.viewport),L.copy(R.scissor),$=R.scissorTest}else O.copy(w).multiplyScalar(Y).floor(),L.copy(U).multiplyScalar(Y).floor(),$=Z;if(ut!==0&&(ot=Xf),X.bindFramebuffer(F.FRAMEBUFFER,ot)&&X.drawBuffers(R,ot),X.viewport(O),X.scissor(L),X.setScissorTest($),rt){const Rt=y.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt.__webglTexture,ut)}else if(Ct){const Rt=tt;for(let kt=0;kt<R.textures.length;kt++){const Wt=y.get(R.textures[kt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+kt,Wt.__webglTexture,ut,Rt)}}else if(R!==null&&ut!==0){const Rt=y.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,ut)}W=-1},this.readRenderTargetPixels=function(R,tt,ut,ot,rt,Ct,Ft,Rt=0){if(!(R&&R.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(kt=kt[Ft]),kt){X.bindFramebuffer(F.FRAMEBUFFER,kt);try{const Wt=R.textures[Rt],Jt=Wt.format,ne=Wt.type;if(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Rt),!Tt.textureFormatReadable(Jt)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(ne)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=R.width-ot&&ut>=0&&ut<=R.height-rt&&F.readPixels(tt,ut,ot,rt,wt.convert(Jt),wt.convert(ne),Ct)}finally{const Wt=N!==null?y.get(N).__webglFramebuffer:null;X.bindFramebuffer(F.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,tt,ut,ot,rt,Ct,Ft,Rt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&(kt=kt[Ft]),kt)if(tt>=0&&tt<=R.width-ot&&ut>=0&&ut<=R.height-rt){X.bindFramebuffer(F.FRAMEBUFFER,kt);const Wt=R.textures[Rt],Jt=Wt.format,ne=Wt.type;if(R.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Rt),!Tt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.bufferData(F.PIXEL_PACK_BUFFER,Ct.byteLength,F.STREAM_READ),F.readPixels(tt,ut,ot,rt,wt.convert(Jt),wt.convert(ne),0);const pe=N!==null?y.get(N).__webglFramebuffer:null;X.bindFramebuffer(F.FRAMEBUFFER,pe);const Ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await jf(F,Ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Xt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ct),F.deleteBuffer(Xt),F.deleteSync(Ie),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,tt=null,ut=0){const ot=Math.pow(2,-ut),rt=Math.floor(R.image.width*ot),Ct=Math.floor(R.image.height*ot),Ft=tt!==null?tt.x:0,Rt=tt!==null?tt.y:0;B.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,ut,0,0,Ft,Rt,rt,Ct),X.unbindTexture()};const qf=F.createFramebuffer(),Yf=F.createFramebuffer();this.copyTextureToTexture=function(R,tt,ut=null,ot=null,rt=0,Ct=0){let Ft,Rt,kt,Wt,Jt,ne,Xt,pe,Ie;const Ce=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(ut!==null)Ft=ut.max.x-ut.min.x,Rt=ut.max.y-ut.min.y,kt=ut.isBox3?ut.max.z-ut.min.z:1,Wt=ut.min.x,Jt=ut.min.y,ne=ut.isBox3?ut.min.z:0;else{const $e=Math.pow(2,-rt);Ft=Math.floor(Ce.width*$e),Rt=Math.floor(Ce.height*$e),R.isDataArrayTexture?kt=Ce.depth:R.isData3DTexture?kt=Math.floor(Ce.depth*$e):kt=1,Wt=0,Jt=0,ne=0}ot!==null?(Xt=ot.x,pe=ot.y,Ie=ot.z):(Xt=0,pe=0,Ie=0);const me=wt.convert(tt.format),Je=wt.convert(tt.type);let Ht;tt.isData3DTexture?(B.setTexture3D(tt,0),Ht=F.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(B.setTexture2DArray(tt,0),Ht=F.TEXTURE_2D_ARRAY):(B.setTexture2D(tt,0),Ht=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,tt.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,tt.unpackAlignment);const dn=F.getParameter(F.UNPACK_ROW_LENGTH),le=F.getParameter(F.UNPACK_IMAGE_HEIGHT),zn=F.getParameter(F.UNPACK_SKIP_PIXELS),ti=F.getParameter(F.UNPACK_SKIP_ROWS),ar=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Wt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ne);const Ar=R.isDataArrayTexture||R.isData3DTexture,ge=tt.isDataArrayTexture||tt.isData3DTexture;if(R.isDepthTexture){const $e=y.get(R),Fi=y.get(tt),Xe=y.get($e.__renderTarget),Ui=y.get(Fi.__renderTarget);X.bindFramebuffer(F.READ_FRAMEBUFFER,Xe.__webglFramebuffer),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Cr=0;Cr<kt;Cr++)Ar&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,y.get(R).__webglTexture,rt,ne+Cr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,y.get(tt).__webglTexture,Ct,Ie+Cr)),F.blitFramebuffer(Wt,Jt,Ft,Rt,Xt,pe,Ft,Rt,F.DEPTH_BUFFER_BIT,F.NEAREST);X.bindFramebuffer(F.READ_FRAMEBUFFER,null),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(rt!==0||R.isRenderTargetTexture||y.has(R)){const $e=y.get(R),Fi=y.get(tt);X.bindFramebuffer(F.READ_FRAMEBUFFER,qf),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,Yf);for(let Xe=0;Xe<kt;Xe++)Ar?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,rt,ne+Xe):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,rt),ge?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fi.__webglTexture,Ct,Ie+Xe):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fi.__webglTexture,Ct),rt!==0?F.blitFramebuffer(Wt,Jt,Ft,Rt,Xt,pe,Ft,Rt,F.COLOR_BUFFER_BIT,F.NEAREST):ge?F.copyTexSubImage3D(Ht,Ct,Xt,pe,Ie+Xe,Wt,Jt,Ft,Rt):F.copyTexSubImage2D(Ht,Ct,Xt,pe,Wt,Jt,Ft,Rt);X.bindFramebuffer(F.READ_FRAMEBUFFER,null),X.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ge?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Ht,Ct,Xt,pe,Ie,Ft,Rt,kt,me,Je,Ce.data):tt.isCompressedArrayTexture?F.compressedTexSubImage3D(Ht,Ct,Xt,pe,Ie,Ft,Rt,kt,me,Ce.data):F.texSubImage3D(Ht,Ct,Xt,pe,Ie,Ft,Rt,kt,me,Je,Ce):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ct,Xt,pe,Ft,Rt,me,Je,Ce.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ct,Xt,pe,Ce.width,Ce.height,me,Ce.data):F.texSubImage2D(F.TEXTURE_2D,Ct,Xt,pe,Ft,Rt,me,Je,Ce);F.pixelStorei(F.UNPACK_ROW_LENGTH,dn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le),F.pixelStorei(F.UNPACK_SKIP_PIXELS,zn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ti),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ar),Ct===0&&tt.generateMipmaps&&F.generateMipmap(Ht),X.unbindTexture()},this.initRenderTarget=function(R){y.get(R).__webglFramebuffer===void 0&&B.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?B.setTextureCube(R,0):R.isData3DTexture?B.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?B.setTexture2DArray(R,0):B.setTexture2D(R,0),X.unbindTexture()},this.resetState=function(){P=0,V=0,N=null,X.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const In=265,ma=2/3,qn=new Float32Array(In*In),_s=new Ss(new Uint8Array(In*In),In,In,1028);_s.minFilter=_s.magFilter=1006;_s.needsUpdate=!0;let Qs,Df;function Tx(i){Qs=i,Df=i.attributes.position.array.slice(),Qs.setAttribute("cut",new Le(qn,1))}function Ax(i,t){return Math.round((t+88)/ma)*In+Math.round((i+88)/ma)}function ue(i,t){if(Math.abs(i)>=88||Math.abs(t)>=88)return 0;const e=(i+88)/ma,n=(t+88)/ma,r=e%1,s=n%1,o=Math.floor(e)+In*Math.floor(n);return r+s<=1?qn[o]*(1-r-s)+qn[o+1]*r+qn[o+In]*s:qn[o+In+1]*(r+s-1)+qn[o+1]*(1-s)+qn[o+In]*(1-r)}function Cx(i,t,e){const n=t.edits,r=t.found,s=Qs.attributes.position;function o(l,u){qn[l]=u,_s.image.data[l]=Math.min(255,u*1100),s.setY(l,Df[l*3+1]-u)}function a(){s.needsUpdate=Qs.attributes.cut.needsUpdate=_s.needsUpdate=!0,Qs.computeVertexNormals()}for(const[l,u]of Object.entries(n))o(+l,u);a();function c(l,u,d){const f=Ax(l,u);let g=!1;for(let m=-5;m<=5;m++)for(let v=-5;v<=5;v++){const M=f+m*In+v,_=s.getX(M),T=s.getZ(M),A=Math.hypot(l-_,u-T);if(A>=2.92||!d&&e(_,T))continue;const C=1-Ne.smoothstep(A,1.22,2.92),S=d?Math.max(0,qn[M]-1.2):Math.min(6,qn[M]+.75*C),E=Math.round(S*100)/100;Math.abs(E-qn[M])<.005||(E?n[M]=E:delete n[M],o(M,E),g=!0)}g&&a();const p=Math.round(ue(l,u)/.75),x=Math.round(l/3)+","+Math.round(u/3),h=g&&!d&&p>(r[x]||0);return h&&(r[x]=p),{changed:g,fresh:h,level:p}}return c}const ga=new Ss(new Uint8Array(512*512),512,512,1028);ga.needsUpdate=!0;function Pu(i){const t=ga.image.data;t.fill(0);for(const e of i){const n=256+e.x*2.85,r=256+e.z*2.85,s=e.kind==="fire"?3:2;for(let o=Math.floor(n-s);o<=n+s;o++)for(let a=Math.floor(r-s);a<=r+s;a++)Math.hypot(o+.5-n,a+.5-r)<s&&(t[a*512+o]=255)}ga.needsUpdate=!0}function Rx(i,t,e){const n=ec();return i.customProgramCacheKey=()=>t,i.onBeforeCompile=r=>{r.uniforms.landTime=e,r.uniforms.grain={value:n},r.vertexShader=`varying vec3 land;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),t==="terrain"&&(r.vertexShader=`attribute float cut; varying float dug;
`+r.vertexShader.replace("land=position;","land=position;dug=cut;")),r.uniforms.excavationMap={value:_s},t==="props"&&(r.uniforms.footprints={value:ga},r.vertexShader=`uniform sampler2D footprints;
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
   `)},i}let ii;function ec(){if(ii)return ii;let i=92;const t=Uint8Array.from({length:65536},()=>(i=i*16807%2147483647)%256);return ii=new Ss(t,256,256,1028),ii.wrapS=ii.wrapT=1e3,ii.generateMipmaps=!0,ii.minFilter=1008,ii.magFilter=1006,ii.needsUpdate=!0,ii}function Px(i,t){const e=new yt,n=new Nn(1,1,{samples:t?0:2});n.texture.colorSpace=vn,n.depthTexture=new ms(1,1);const r=new Xl,s=new Ia(-1,1,1,-1,0,1),o={paint:{value:n.texture},depthMap:{value:n.depthTexture},paper:{value:ec()},size:{value:e}};o.dream={value:new H};const a=new yn({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
 void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 uniform sampler2D paint,depthMap,paper;
 uniform vec3 dream;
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
  if(dream.z>0.)c+=vec3(.16,.23,.2)*dream.z*(1.-smoothstep(.05,.58,v));
  if(dream.x>0.){
   // Flow colour through the print without moving geometry or the HUD.
   float time=dream.y;
   float phase=3.5*st.x+4.8*st.y+1.2*sin(5.*st.x+time)+.75*sin(st.y*8.-time);
   vec3 dye=.5+.5*cos(phase+time+v*6.+vec3(0.,2.094,4.189));
   vec3 edges=.5+.5*cos(phase-time+vec3(4.,2.,0.));
   vec3 wash=mix(c,dye*(.3+.99*v),.72)+edges*(.34*line+.084);
   c=mix(c,wash,dream.x);
  }
  c*=1.-.29*smoothstep(.18,.74,length(st-.5));
  gl_FragColor=vec4(clamp(c,.021,1.),1.);
 }`});return r.add(new jt(new pi(2,2),a)),{tint(c,l,u){o.dream.value.set(c,l,u?1:0)},begin(){i.getDrawingBufferSize(e),(n.width!==e.x||n.height!==e.y)&&n.setSize(e.x,e.y),i.setRenderTarget(n)},finish(){i.setRenderTarget(null),i.render(r,s)}}}function so(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new se;let l=0;for(let u=0;u<i.length;++u){const d=i[u];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(d.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in d.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g])}if(t){let g;if(e)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(e){let u=0;const d=[];for(let f=0;f<i.length;++f){const g=i[f].index;for(let p=0;p<g.count;++p)d.push(g.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(d)}for(const u in s){const d=Du(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const g=[];for(let x=0;x<o[u].length;++x)g.push(o[u][x][f]);const p=Du(g);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Du(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Le(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const d=c/e;for(let f=0,g=u.count;f<g;f++)for(let p=0;p<e;p++){const x=u.getComponent(f,p);a.setComponent(f+d,p,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function Dx(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),c={},l={},u=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,M=a.length;v<M;v++){const _=a[v],T=i.attributes[_];c[_]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const A=i.morphAttributes[_];A&&(l[_]||(l[_]=[]),A.forEach((C,S)=>{const E=new C.array.constructor(C.count*C.itemSize);l[_][S]=new C.constructor(E,C.itemSize,C.normalized)}))}const g=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),h=g*x;for(let v=0;v<s;v++){const M=n?n.getX(v):v;let _="";for(let T=0,A=a.length;T<A;T++){const C=a[T],S=i.getAttribute(C),E=S.itemSize;for(let G=0;G<E;G++)_+=`${~~(S[d[G]](M)*x+h)},`}if(_ in e)u.push(e[_]);else{for(let T=0,A=a.length;T<A;T++){const C=a[T],S=i.getAttribute(C),E=i.morphAttributes[C],G=S.itemSize,P=c[C],V=l[C];for(let N=0;N<G;N++){const W=d[N],z=f[N];if(P[z](o,S[W](M)),E)for(let O=0,L=E.length;O<L;O++)V[O][z](o,E[O][W](M))}}e[_]=o,u.push(o),o++}}const m=i.clone();for(const v in i.attributes){const M=c[v];if(m.setAttribute(v,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),v in l)for(let _=0;_<l[v].length;_++){const T=l[v][_];m.morphAttributes[v][_]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return m.setIndex(u),m}const Vi=new we({color:16499555,metalness:.42,roughness:.34,emissive:7418624}),Vo=new we({color:9520675}),Lu=new we({color:4006171}),Lx=new en({color:16767844}),Ix=new cn,Fx=new xe(.093,.093,.03,14);function Lf(){const i=new Se,t=new Se,e=new Se;i.add(t,e),t.position.set(0,.59,-.364);function n(l,u,d,f,g,p,x,h){const m=new jt(Ix,h);return m.position.set(u,d,f),m.scale.set(g,p,x),l.add(m),m}n(i,0,.083,0,1.16,.08,.72,Lu);for(let l=-2;l<=2;l++)n(i,l*.21,.127,0,.201,.022,.66,Vo);for(const l of[-1,1]){n(i,l*.572,.29,0,.07,.58,.76,Vo);for(let u=0;u<3;u++)n(i,0,.104+u*.192,l*.36,1.223,.182,.065,Vo);for(const u of[-1,1])n(i,l*.44,.305,u*.377,.082,.61,.055,Vi);n(t,l*.44,.129,.364,.092,.263,.827,Vi)}n(i,0,.041,0,1.247,.067,.803,Vi);for(const l of[-1,1])n(i,0,.563,l*.36,1.247,.067,.083,Vi),n(i,l*.575,.563,0,.097,.067,.72,Vi);n(t,0,.126,.364,1.224,.242,.786,Vo),n(t,0,.235,.364,1.27,.059,.82,Vi),n(t,0,0,.773,.19,.238,.061,Vi),n(t,0,-.014,.811,.046,.088,.015,Lu);for(let l=0;l<12;l++){const u=new jt(Fx,l%3?Vi:Lx);u.position.set(.46*Math.sin(l*13),.56+.102*Math.cos(l*7)**2,.241*Math.cos(l*31)),u.rotation.x=Math.sin(l*5)*.61,e.add(u)}let r=0,s=1/0,o,a;function c(l,u,d="vault"){if(o!==d?(o=d,s=1/0,r=u?-1.91:0):u&&!a&&(s=0),a=u,r=Ne.damp(r,u?-1.91:0,6,l),t.rotation.x=r,s+=l,e.visible=u&&s<.72,e.visible){const f=Ne.clamp((s-.15)/.57,0,1);e.position.y=f*.98,e.rotation.y=f*2;for(const g of e.children)g.scale.setScalar(1-f*f)}}return e.visible=!1,{group:i,update:c}}const er=[["Honeycap","Amber Fields",15310134],["Sunplum","Emerald Jungle",16742484],["Fan cap","Emerald Jungle",16671103],["Thorn pear","Sunstone Desert",15287672],["Ember root","Sunstone Desert",15697982],["Frostberry","Frostpeak",6786047],["Snowcap","Frostpeak",13036799],["Prismcap","Violet Grotto",15373823],["Glowbell","Caves",6946764]];function Iu(i,t){return[[0,0,1,1,2,2,3,3,19,19],[0,1,1,3,20,20,20,21,21,21],[0,0,0,1,22,22,22,23,23,23],[0,0,1,1,24,24,24,25,25,25]][i][Math.floor(t*10)]}function Ux(i,t){const e=er[i-19][2];if([19,21,25].includes(i))for(let n=0;n<3;n++){const r=[0,-.22,.19][n],s=[-.09,.12,.16][n],o=[.46,.26,.32][n],a=(n-1)*.21;t(r,o*.45,s,.057,o*.62,.057,16768939,a),t(r-a*o*.4,o-.033,s,o*.54,.052,o*.5,16768159,a),t(r-a*o*.4,o+.033,s,o*.61,o*(i===21?.2:.37),o*.53,e,a)}else if(i===23){for(let n=0;n<3;n++)t(.12*(n-1),.1,.052*n,.111,.21,.104,e,(1-n)*.44);for(let n=0;n<4;n++)t(.09*(n-1.5),.36,0,.045,.28,.064,10597195,(1.5-n)*.51,n*.15)}else{const n=i===22;for(let r=0;r<3;r++){const s=.19*(r-1);t(s,.21,.07*r,n?.16:.19,n?.34:.09,.095,n?4955521:5736012,-s*3.4,r*.45);const o=n?.53:.36;t(s*1.29,o,.07*r,.108,n?.155:.103,.107,e,-s*2),i===24&&t(s*1.29,o+.107,.07*r,.059,.029,.059,12116735)}}}const Qo=[["Acorn cakes",[[2,2]],2],["Grilled fish",[["fish",1]],4],["Honeycap crumble",[[19,1],[2,1]],4,"forage"],["Sunplum skewers",[[20,1],[21,1]],5,"angler"],["Dune stew",[[22,1],[23,1]],5,"forage"],["Frostberry buns",[[24,1],[25,1]],5,"angler"],["Glowbell chowder",[[27,1],["fish",1]],6,"glow"],["Prism tea",[[26,1]],0,"prism"],["Horizon feast",[[19,1],[20,1],[22,1],[24,1]],10,"feast"]],Ns={forage:"Double picked produce",angler:"Quick bites without worms",glow:"Brighter shadows",prism:"30 seconds of shifting colours · stop anytime",feast:"Double produce and quick bites"};function Nx(i,t){return i[1].map(([e,n])=>{const r=e==="fish"?[4,5,6,7].find(o=>t[o]):e,s=e==="fish"?"fish":e===2?n===1?"acorn":"acorns":er[e-19][0];return{item:r,n,name:s,have:t[r]||0,place:e==="fish"?"Glasswater Lake":e===2?"Amber Fields":er[e-19][1]}})}const{PI:Yr,sin:Zn,cos:Qi,hypot:Ho,exp:Ox}=Math,Ml=(i,t,e)=>Ox(-(((i-t)/e)**2)),Ws=i=>2.21+4.5*Ml(i,6,5.2)+5.75*Ml(i,21,4.35)+4.88*Ml(i,36,4.74),Rn=i=>1.24*Zn(i*.247),Kr=(i,t)=>.083*Qi(i*2.36+t)+.176*Zn(t*.84)+.07*Qi(i*4-t*.5)-.045*t,En=i=>document.getElementById(i);function Bx(){let i=18713;const t=()=>(i=i*16807%2147483647)/2147483647,e=new Xl,n=new Map;e.background=new Lt(463905),e.fog=new Aa(1057849,.047);const r=new we({vertexColors:!0,roughness:.69,side:2,flatShading:!0}),s=new en({vertexColors:!0,side:2});function o(O,L){const $=new Float32Array(O.attributes.position.count*3);for(let k=0;k<$.length;k+=3)L.toArray($,k);O.setAttribute("color",new Le($,3))}function a(O,L,$,k,I,q,D,Y,j=0,Q=r){const w=O.index?O.toNonIndexed():O.clone();w.deleteAttribute("uv"),w.deleteAttribute("normal"),w.scale(q,D,Y).rotateY(O===m?t()*Yr:0).rotateZ(j).translate($,k,I),o(w,new Lt(L).multiplyScalar(.74+t()*.41)),n.has(Q)||n.set(Q,[]),n.get(Q).push(w)}const c=[],l=[],u=32;function d(O,L,$){c.push(...O,...L,...$);const k=new Lt(5466492).lerp(new Lt(5849949),t()*.66).multiplyScalar(.68+t()*.43);for(let I=0;I<3;I++)l.push(...k.toArray())}let f;for(let O=0;O<=92;O++){const L=O*.5-4,$=Rn(L),k=Ws(L),I=[];for(let q=0;q<u;q++){const D=q*Yr*2/u,Y=1+.079*Zn(5*D+L*.6)+.092*t(),j=$+k*Qi(D)*Y;I.push([j,1.28+L*-.045+(k*.91+1)*Zn(D)*Y,-L])}if(f)for(let q=0;q<u;q++){const D=(q+1)%u;d(f[q],I[q],f[D]),d(I[q],I[D],f[D])}if(O===0||O===92)for(let q=0;q<u;q++)d(I[q],I[(q+1)%u],[$,1.4-L*.045,-L]);f=I}const g=new se;g.setAttribute("position",new Zt(c,3)),g.setAttribute("color",new Zt(l,3)),g.computeVertexNormals(),e.add(new jt(g,r));const p=new pi(23,46,72,154).rotateX(-Yr/2).translate(0,0,-19),x=p.attributes.position;for(let O=0;O<x.count;O++)x.setY(O,Kr(x.getX(O),-x.getZ(O)));p.computeVertexNormals();const h=new we({color:4608098,roughness:.48});h.onBeforeCompile=O=>{O.vertexShader=`varying vec3 groundPos;
`+O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=position;`),O.fragmentShader=`varying vec3 groundPos;
`+O.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=groundPos.xz;
   float stripe=sin(p.y*5.+p.x*2.+2.*sin(3.*p.x+p.y)+.55*sin(p.x*14.));
   diffuseColor.rgb*=.91+.15*stripe+.07*sin(p.x*27.+stripe)*sin(p.y*41.);
  `)},e.add(new jt(p,h));const m=new Da,v=new hi(1,1,8),M=new xe(.86,1,1,6),_=new Ge(1,10,5,0,Yr*2,0,Yr/2);for(let O=0;O<640;O++){const L=t()*44-3,$=Ws(L),k=Rn(L)+(O%2?1:-1)*($-.04-t()*.86),I=Kr(k,L),q=.14+t()**2*1.08;if(a(m,4741481,k,I,-L,q,q*1.21,q*.79,t()),O%2===0){const D=(t()-.5)*1.6,Y=(.31+t()**3*2.36)*Math.min(1,$*.19);a(v,7235448,Rn(L)+$*D,1.3-.045*L+($*.91+1)*Math.sqrt(1-D*D)-Y*.26,-L,Y*.19,Y,Y*.19,Yr)}}const T=[],A=[],C=[26,27].map(O=>new en({color:er[O-19][2],side:2})),S=new we({color:16768187});for(let O=0;O<23;O++){const L=.7+O*1.82,$=Rn(L),k=Ws(L),I=O%2?1:-1,q=$+I*(k-1.06),D=Kr(q,L),Y=L<14?3597823:L<29?12680959:16758349;for(let U=0;U<8;U++){const Z=q+t()-.5,it=-L+t()-.5,ft=(.25+t()**2*1.7)*Math.min(1,k*.23),mt=ft*.159+.042,st=I*(.17+t()*.41);a(M,Y,Z,D+ft*.34,it,mt,ft*.84,mt,st),a(v,Y,Z-.546*ft*Zn(st),D+ft*.34+.546*ft*Qi(st),it,mt*.94,ft*.274,mt*.94,st,s)}if(O%3===0){const U=new us(Y,23,9,1.62);U.position.set(q-I*.84,D+1.38,-L),e.add(U),T.push(U)}const j=L>=14&&L<29?26:27,Q=new Se,w=$+I*Math.min(1.7,k*.55);Q.position.set(w,Kr(w,L),-L);for(let U=0;U<4;U++){const Z=.54-U*.095,it=U?.32*Qi(U*2.4):0,ft=U?.28*Zn(U*2.4):0,mt=new jt(M,S),st=new jt(_,C[j-26]);mt.scale.set(.052,Z+.06,.052),mt.position.set(it,Z*.5-.03,ft),st.scale.set(Z*.55,Z*(j===26?.68:.4),Z*.55),st.position.set(it,Z,ft),st.rotation.z=.17*Zn(O+U),Q.add(mt,st)}e.add(Q),A.push({patch:Q,type:j})}for(const[O,L]of n){const $=so(L);$.computeVertexNormals(),e.add(new jt($,O))}const E=new us(16762234,8,8,1.58);e.add(E,new Sf(12241404,7954552,.77));const G=new se,P=[];for(let O=0;O<310;O++){const L=t()*42;P.push(Rn(L)+Ws(L)*(t()-.5)*1.64,t()*4-L*.045,-L)}G.setAttribute("position",new Zt(P,3));const V=new lf(G,new Yl({color:16772249,size:.038,transparent:!0,opacity:.85}));e.add(V);const N=Lf();N.group.position.set(Rn(37),Kr(Rn(37),37),-37),N.group.scale.setScalar(1.39),e.add(N.group);const W=new us(16755249,9,8);W.position.copy(N.group.position),W.position.y+=1.4,W.position.z+=.8,e.add(W);const z=[6,21].map((O,L)=>{const $=new jt(new On(.322),new we({color:L?16742634:7929855,emissive:L?10103954:34961,metalness:.35,roughness:.26}));return $.position.set(Rn(O),1,-O),$.scale.y=1.66,e.add($),$});return{scene:e,torch:E,nodes:z,relic:N,lights:T,specks:V,patches:A}}function zx(i,t,e,n){let r,s=null,o=-1;const a=i.position,c=t.trail.caps??={};let l=-1;En("pickCap").onclick=()=>{if(!s||l<0||c[l]>Date.now())return;const{type:p,patch:x}=r.patches[l],h=t.active("forage")?2:1;t.items[p]+=h,c[l]=Date.now()+18e4,x.visible=!1,l=-1,En("pickCap").hidden=!0,t.save(),e("+"+h+" "+er[p-19][0])};function u(p,x){r??=Bx(),s={pos:a.clone(),yaw:p,pitch:x},a.set(0,1.66,0),n(0,-.082),document.body.classList.add("below"),En("underground").hidden=!1,e("Follow the crystals into the mountain")}function d(){s&&(a.copy(s.pos),n(s.yaw,s.pitch),s=null,document.body.classList.remove("below"),En("underground").hidden=!0)}En("returnPit").onclick=d,En("claim").onclick=()=>{o<0||(o===2?(t.loot("vault",[[14,30],[17,1]]),e("30 gold coins · Crown of the deep")):(t.loot("gem"+o,[[15+o,1]]),e(o?"Violet geode found":"Glowstone found")),En("claim").hidden=!0,o=-1)};function f(p,x,h,m,v){const M=m*v/Math.max(1,Ho(p,x)),_=Ne.clamp(-a.z+(p*Qi(h)-x*Zn(h))*M,-2.7,40.6),T=Ws(_)-1.22,A=Ne.clamp(a.x+(p*Zn(h)+x*Qi(h))*M,Rn(_)-T,Rn(_)+T);Ho(A-Rn(37),_-37)>1.34&&(a.x=A,a.z=-_),a.y=Kr(a.x,-a.z)+1.64}function g(p,x,h){const{scene:m,lights:v,torch:M,nodes:_,relic:T,specks:A}=r;M.position.copy(a),M.position.y-=.24,v.forEach((P,V)=>P.intensity=22+3*Zn(x*1.7+V)),A.position.y=.25*Zn(.67*x);const C=-a.z;let S=2.75;l=-1;const E=Date.now();r.patches.forEach(({patch:P},V)=>{P.visible=!(c[V]>E);const N=Ho(a.x-P.position.x,a.z-P.position.z);P.visible&&N<S&&(S=N,l=V)}),En("pickCap").hidden=l<0,l>=0&&(En("pickCap").textContent="Pick "+er[r.patches[l].type-19][0]),En("region").textContent=C<14?"Glowstone Hollow":C<29?"Violet Grotto":"Amber Vault",o=-1,_.forEach((P,V)=>{P.visible=!t.opened["gem"+V],P.rotation.y=x,P.position.y=1.24+.16*Qi(x*2)+P.position.z*.045,P.visible&&a.distanceTo(P.position)<2.89&&(o=V)});const G=!!t.opened.vault;!G&&Ho(a.x-Rn(37),C-37)<3.3&&(o=2),T.update(h,G),En("claim").hidden=o<0,En("claim").lastChild.textContent=o===2?"Open chest":"Collect gem",p.render(m,i)}return{enter:u,leave:d,move:f,render:g,active:()=>!!s}}const If={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Ff=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e?.length&&e.forEach(r=>{const s=Ff(r);n.appendChild(s)}),n},Gx=(i,t={})=>{const n={...If,...t};return Ff(["svg",n,i])};const kx=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const Fu=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const Vx=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const Hx=i=>{const t=Vx(i);return t.charAt(0).toUpperCase()+t.slice(1)};const Wx=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Uu=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Nu=(i,{nameAttr:t,icons:e,attrs:n})=>{const r=i.getAttribute(t);if(r==null)return;const s=Hx(r),o=e[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=Wx(i),c=Fu(a)||Fu(n)?{}:{"aria-hidden":"true"},l={...If,"data-lucide":r,...c,...n,...a},u=Uu(a),d=Uu(n),f=kx("lucide",`lucide-${r}`,...u,...d);f&&Object.assign(l,{class:f});const g=Gx(o,l);return i.parentNode?.replaceChild(g,i)};const Xx=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];const qx=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const Yx=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const Zx=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];const $x=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];const jx=[["path",{d:"M20 6 9 17l-5-5"}]];const Jx=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const Kx=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const Qx=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];const t1=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const e1=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];const n1=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];const i1=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const r1=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];const s1=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];const o1=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];const a1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const l1=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const c1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const u1=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const f1=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const h1=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];const d1=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const p1=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];const m1=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];const g1=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const x1=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];const _1=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const v1=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const M1=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const y1=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const S1=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];const nc=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(o=>Nu(o,{nameAttr:t,icons:i,attrs:e})),r&&Array.from(n.querySelectorAll("template")).forEach(a=>nc({icons:i,nameAttr:t,attrs:e,root:a.content,inTemplates:r})),t==="data-lucide"){const o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>Nu(a,{nameAttr:"icon-name",icons:i,attrs:e})))}};function b1(i,t){function a(p,x,h,m,v,M,_,T=0,A=0){i(p-8,x+1.95,h+25,m,v,M,_,A,0,T)}const c=new xe(1,1,.1,32).rotateX(Math.PI/2);function l(p,x,h,m,v){t(c,p-8,x+1.95,h+25,m,m,1,v)}const u=new di(1,0);function d(p,x,h,m){for(let v=0;v<m;v++){const M=p+.68*Math.sin(v*4.62),_=x+.124*Math.cos(v*16),T=h+.128*Math.cos(v*8);t(u,M-8,_+1.95,T+25,.183,.164,.16,v%2?4748073:2840366),t(u,M-8,_+2.048,T+25.1,.084,.085,.089,[16733512,16746389,16766826,16775132][v%4])}}a(0,1.58,-2.31,5.9,3.26,.2,16770483),a(-2.435,1.58,2.31,1.03,3.26,.2,16770483),a(-.21,1.58,2.31,.74,3.26,.2,16770483),a(2.51,1.58,2.31,.88,3.26,.2,16770483),a(-1.25,2.873,2.31,1.36,.68,.2,16770483),a(1.12,.5,2.31,1.94,1.03,.2,16770483),a(1.12,2.89,2.31,1.94,.63,.2,16770483);for(const p of[-1,1]){const x=p*2.85;a(x,.445,0,.2,.98,4.62,16770483),a(x,2.85,0,.2,.73,4.62,16770483),a(x,1.71,0,.2,1.56,1.05,16770483);for(const h of[-1,1])a(x,1.71,h*1.99,.2,1.56,.5,16770483)}for(let p=0;p<3;p++)for(let x=0;x<11;x++)x>=2&&x<=4||a(-2.78+x*.552,.083+p*.215,2.427,.539,.205,.164,[8681832,11508604,7957341][(x+p*2)%3]);for(let p=0;p<22;p++)a(0,3.21+.116*p,0,5.95-p*.266,.13,4.77,16770483);function f(p,x,h,m,v,M,_,T){const A=Math.atan2(m,v),C=Math.hypot(m,v);for(const S of[-1,1]){a(p+S*v*.5,x-m*.5,h,C+.08,.195,M,5844512,-S*A);for(let E=0;E<_;E++){const G=(E+.5)/_;for(let P=0;P<T;P++){const V=new Lt(2967638).multiplyScalar(1.04+.26*Math.sin(E*73+P*53));a(p+S*(G*v+.087),x-m*G+.136,h+((P+.5)/T-.5)*M,C/_+.067,.092,M/T-.009,V,-S*(A-.095))}}a(p+S*v*.5,x-m*.5,h+M*.5+.052,C+.19,.201,.158,8605746,-S*A),a(p+S*v*.5,x-m*.5-.074,h+M*.5+.146,C+.13,.032,.048,16107398,-S*A)}a(p,x+.169,h,.294,.176,M+.16,2967638)}f(0,5.86,0,3.07,3.61,6.18,16,19);for(const p of[-1,1]){a(2.82*p,1.76,2.444,.17,3.08,.15,5844512),a(p*1.94,3.53,2.431,1.43,.147,.156,5844512,p*.68),a(2.97*p,1.55,-2.3,.14,3.1,.17,5844512);for(let x=0;x<2;x++){const h=-1.13+x*2.26;for(const m of[-1,1])a(2.87*p,1.71,h+m*.582,.35,1.6,.114,5844512),a(2.87*p,1.71+m*.733,h,.41,.128,1.29,5844512);a(2.87*p,1.71,h,.18,1.44,.054,8605746),a(2.87*p,1.71,h,.18,.057,1.1,8605746)}}a(0,3.08,2.45,5.9,.166,.205,5844512),l(0,4.17,2.448,.678,5844512),l(0,4.17,2.509,.567,16761171),a(0,4.17,2.576,.071,1.18,.082,5844512),a(0,4.17,2.576,1.18,.071,.082,5844512);const g=-1.25;for(let p=0;p<3;p++)a(g,.058+p*.098,3.49-p*.254,2.26,.144+p*.092,.514,10918017);for(const p of[-1,1])a(g+p*.932,1.425,3.193,.146,2.43,.149,5844512),a(g+p*.693,2.396,3.197,.756,.112,.126,8605746,-p*.72);a(g,2.632,3.17,2.32,.172,.172,5844512),a(g,2.92,2.95,2.61,.134,1.48,2967638,0,.348);for(const p of[-1,1])a(g+.69*p,1.436,2.37,.13,2.3,.45,5844512),a(1.12+p*.905,1.8,2.38,.14,1.64,.43,5844512),a(1.12,1.8+p*.75,2.38,1.942,.136,.51,5844512),a(1.12+p*.288,1.8,2.39,.054,1.42,.145,8605746),a(1.12,1.8+p*.222,2.39,1.822,.056,.145,8605746);a(g,2.534,2.37,1.49,.146,.43,5844512),a(g,.17,2.53,1.46,.33,.53,8605746);for(const p of[-.065,2.318])for(let x=0;x<8;x++)a(p,1.177+.18*x,2.543,.375,.169,.11,1400927,-.029);a(1.115,.924,2.667,2.25,.305,.494,8605746),d(1.12,1.158,2.822,31);for(const p of[-2.534,2.54]){d(p,.344,2.924,17);for(let x=0;x<14;x++){const h=p+.167*Math.sin(x*4.71);t(u,h-8,2.37+x*.184,27.575,.19,.169,.114,x%2?5731364:2774566),x%3===0&&t(u,h-8,2.42+x*.184,27.703,.097,.079,.093,15960461)}}for(let p=0;p<14;p++)a(1.74,3.436+p*.212,-.71,.784,.207,.832,p%2?10254180:8873559);a(1.74,6.405,-.71,.954,.226,.996,4799288)}function E1(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.lineCap="round";let e=942;const n=()=>(e=e*16807%2147483647)/2147483647;function r(s,o,a,c,l){const u=Math.sin(a)*c,d=-Math.cos(a)*c;if(t.strokeStyle=l===0?"#ecffee":l===1?"#b6d5bf":"#789784",t.lineWidth=[2.4,5,8,12][l],t.beginPath(),t.moveTo(s,o),t.lineTo(s+u,o+d),t.stroke(),!l)return;const f=l===3?34:l===2?19:11;for(let g=0;g<f;g++){const p=(g+n())/f,x=a+(g%2?1:-1)*(.38+.75*n())*(1-.32*p);r(s+u*p,o+d*p,x,c*(.34+n()*.18)*(1-.74*p),l-1)}}return r(192,506,0,488,3),new Zl(i)}function w1(i,t){const e=E1(),n=new bd({map:e,alphaTest:.3,side:2,alphaToCoverage:!0,vertexColors:!0}),s=matchMedia("(pointer:coarse)").matches?54:84,o=new se,a=[],c=[],l=[],u=[];for(let p=0;p<=3;p++){const x=p/3;for(let h=-1;h<=1;h++){a.push(h*.53,.14*Math.sin(x*Math.PI)-.135*Math.abs(h)-.19*x,x);const m=.49+.51*x-.1*Math.abs(h);c.push(m,m,m),l.push(h*.5+.5,x);const v=p*3+h+1;p&&h>-1&&u.push(v-4,v-1,v,v-4,v,v-3)}}o.setAttribute("position",new Zt(a,3)),o.setAttribute("uv",new Zt(l,2)),o.setAttribute("color",new Zt(c,3)),o.setIndex(u),o.computeVertexNormals();const d=new Map;for(const p of t){const x=Math.floor(p.x/32)+","+Math.floor(p.z/32);d.has(x)||d.set(x,[]),d.get(x).push(p)}const f=new _e,g=new Lt;for(const p of d.values()){const x=new ps(o,n,p.length*s);let h=0;for(const{x:m,y:v,z:M,h:_,snow:T,phase:A}of p){const C=.205+.083*A;for(let S=0;S<s;S++){const E=S/s,G=S*2.4+A*21,P=C*_*(1-.89*E)*(.9+.17*Math.sin(G*7));f.position.set(m,v+_*(.22+.77*E),M),f.rotation.set(.22-.88*E+.24*Math.sin(G*2),G,.16*Math.cos(G),"YXZ"),f.scale.set(P*1.21,P*1.35,P),f.updateMatrix(),x.setMatrixAt(h,f.matrix),g.set(T&&Math.sin(G*12)>-.44?15135999:1323827),T||g.lerp(new Lt(4551781),E*E*.73),x.setColorAt(h++,g.multiplyScalar(.84+A*.42+.18*Math.cos(G)))}}x.castShadow=x.receiveShadow=!0,i.add(x)}}const{sin:be,cos:Wn,abs:on,hypot:qi,max:Ki,min:Ul,PI:Yi}=Math,Kt=(i,t=0,e=1)=>Ul(e,Ki(t,i)),hn=i=>i-176*Math.floor((i+88)/176);let xa=2133;const Vt=()=>(xa=xa*16807%2147483647)/2147483647,Nl=i=>-5+3*be((i-33)*.24),Uf=(i,t)=>qi((i-12)/24,t/32)-1+.044*be(.41*i+.22*t)+.037*be(.65*t);function qt(i,t){i=hn(i),t=hn(t);const e=Uf(i,t),n=qi(i,t),r=be(i*.19+t*.09)+.65*Wn(t*.27)+.32*be(.56*i-.33*t),s=Kt((t-27)/16)*Kt((i+23)/16)*Kt((19-i)/17);let o=Ul(2.2+r*.7,e*10)+s*3.2+Ki(0,-t-33)*.36+Ki(0,n-57)*.23;o+=Kt((i-39)/10)*1.4*be(.32*t+.09*i),o+=Kt((-i-24)/16)*1.8*Wn(.28*i+.17*t);const a=Kt((qi(i+8,t-25)-5)/4),c=Ki(o*a+1.95*(1-a),Ul(.85,e*8)),l=Ne.smoothstep(Ki(on(i),on(t)),70,88);if(!l)return c;const u=i*Yi/88,d=t*Yi/88;return c*(1-l)+l*(6+1.6*be(4*u+3*d)+1.1*Wn(6*d-u)+.55*be(8*u-7*d))}const ln=(i,t)=>t<-33+4*be(i*.17)?3:i>39+3*be(t*.21)?2:i<-25+3*Wn(t*.19)?1:0,Kn=[["Amber Fields",0,42,0],["Emerald Jungle",-44,16,.5],["Sunstone Desert",54,21,-.18],["Frostpeak",5,-42,3.03],["Glasswater Lake",12,10,0],["Cottage porch",-9.25,29.72,0]];function T1(i,t,e){if(e<.43)return e<-.9?1608597:14929812;const n=ln(i,t);return n?[0,5608263,15314016,14939647][n]:t>21&&on(i-Nl(t))<1.22+.25*be(2*t)?14394460:be(.38*i+.3*t)+be(t*.8-i*.16)>.5?11713860:9549369}const fi=[];Kn.push(["Horizon Pass",81,0,Yi/2]);function A1(i,t){const e=[],n=D=>Rx(new we({vertexColors:!0,roughness:1,side:2}),D,t),r=n("props"),s=new Map,o=new cn,a=new di(1,2),c=new On(1),l=new xe(.58,1,1,12).toNonIndexed(),u=a.attributes.position;for(let D=0;D<u.count;D++){const Y=u.getX(D),j=u.getY(D),Q=u.getZ(D),w=1+.105*be(4*Y+j)*Wn(3*Q-j)+.05*Wn(j*7+Q);u.setXYZ(D,Y*w,j*w,Q*w)}function d(D,Y,j,Q,w,U,Z,it,ft=0,mt=0,st=0){const ht=D.index?D.toNonIndexed():D.clone();ht.deleteAttribute("uv"),ht.scale(w,U,Z).rotateX(ft).rotateZ(st).rotateY(mt).translate(Y,j,Q);const et=new Lt(it),at=new Float32Array(ht.attributes.position.count*3);for(let pt=0;pt<at.length;pt+=3)et.toArray(at,pt);ht.setAttribute("color",new Le(at,3));const lt=Math.floor(Y/24)+","+Math.floor(Q/24);s.has(lt)||s.set(lt,[]),s.get(lt).push(ht)}const f=(...D)=>d(o,...D),g=(...D)=>d(a,...D),p=[],x=[],h=new Lt;function m(D,Y,j,Q,w=1){p.push(...D,...Y,...j),h.set(Q).multiplyScalar(w);for(let U=0;U<3;U++)x.push(h.r,h.g,h.b)}const v=new pi(176,176,264,264).rotateX(-Yi/2),M=v.attributes.position;for(let D=0;D<M.count;D++)M.setY(D,qt(M.getX(D),M.getZ(D)));Tx(v),v.computeVertexNormals(),v.setAttribute("color",new Le(new Float32Array(M.count*3).fill(1),3));const _=L(v,n("terrain")),T=[_.clone(),_.clone(),_.clone()];T.forEach(D=>{D.castShadow=!1,i.add(D)});for(let D=0;D<30976*2;D++)Vt();for(let D=0;D<51;D++){const Y=D*2.4,j=84+Vt()*38,Q=be(Y)*j,w=Wn(Y)*j,U=15+Vt()*26+(w<-55?9:0),Z=20+Vt()*24;let it;const ft=Array.from({length:17},()=>.64+Vt()*.52);for(let mt=0;mt<6;mt++){const st=ft.map((ht,et)=>{const at=et*2*Yi/17,lt=mt/5,pt=Z*ht*(1-lt)**1.37,F=Q+Wn(at)*pt+13*lt*be(Y*8),Et=w+be(at)*pt,vt=Ki(1,73/qi(F,Et));return[F*vt,U*lt+(mt&&mt<5?Vt()*11-6:2*be(Y*7)*lt),Et*vt]});if(it)for(let ht=0;ht<17;ht++){const et=(ht+1)%17;for(const at of[[it[ht],st[ht],it[et]],[it[et],st[ht],st[et]]]){let pt=function(y,B){const J=(y[0]+B[0])*.5,ct=(y[1]+B[1])*.5,nt=(y[2]+B[2])*.5;return[J,ct+2.14*be(J*4.3+nt*.81+ct)*Wn(nt*1.35),nt]};var q=pt;const lt=Q>50&&w>-45?11689790:5728121;Vt();const[F,Et,vt]=at,Tt=pt(F,Et),X=pt(Et,vt),b=pt(vt,F);for(const y of[[F,Tt,b],[Et,X,Tt],[vt,b,X],[Tt,X,b]])m(...y,lt)}}it=st}}const A=new se;A.setAttribute("position",new Zt(p,3)),A.setAttribute("color",new Zt(x,3)),p.length=x.length=0;const C=Dx(A);C.computeVertexNormals();const S=L(C,n("cliff"));S.castShadow=!1;const E=new xe(.055,1,1,10).toNonIndexed();function G(D,Y,j,Q,w){if(w&&on(D-6)<3.6&&j>-42&&j<-30){for(let U=0;U<8;U++)Vt();return}d(E,D,Y+.446*Q,j,Q*.024,Q*1.07,Q*.024,5453349),e.push({x:D,y:Y,z:j,h:Q,snow:w,phase:Vt()});for(let U=1;U<(w?8:4);U++)Vt();fi.push([D,j,Q*.04])}const P=new se,V=[];for(let D=0;D<12;D++){const Y=D/12,j=(D+1)/12,Q=(w,U)=>[U*.34*Ki(0,be(Yi*(.09+.86*w)))**.64,.53*be(w*Yi)-w*.45-on(U)*.21,w*2];for(const w of[-1,1]){const U=Q(Y,0),Z=Q(j,0),it=Q(Y+.077,w),ft=Q(j+.046,w);V.push(...U,...it,...Z,...Z,...it,...ft)}}P.setAttribute("position",new Zt(V,3)),P.computeVertexNormals();const N=new $l(.5,1,4,12).toNonIndexed();function W(D,Y,j,Q){d(l,D,Y+Q*.46,j,.25,Q*1.11,.25,6636594,0,0,.09);for(let w=0;w<10;w++){const U=w*2.4;d(P,D-Q*.09,Y+Q,j,2.14,1.74,1.92,w%2?1344330:6991673,Vt()-.54,U)}fi.push([D,j,.22])}for(let D=0;D<1100;D++){const Y=Vt()*144-72,j=Vt()*144-72,Q=qt(Y,j),w=ln(Y,j);if(!(Q<.55||!w&&j>17&&Y>-15&&Y<17&&j<48||Kn.some(([,U,Z])=>qi(Y-U,j-Z)<3)))if(w===2){if(Vt()<.72)continue;const U=1+Vt()*3;d(N,Y,Q+U*.43,j,.47,U*.59,.47,4228178);for(const Z of[-1,1]){const it=Q+U*(.32+Vt()*.25);d(N,Y+Z*.26,it,j,.24,.35,.23,3568964,0,0,Z*1.42),d(N,Y+Z*.51,it+.29,j,.255,.42,.255,5345360)}}else w===1?W(Y,Q,j,4+Vt()*7):Vt()<.72&&G(Y,Q-.22,j,3+Vt()*9,w===3)}for(const[D,Y,j]of[[-9,34,12],[-12,33,9],[-13,27,13],[-3,21,8],[-5,19,11],[10,35,11],[13,36,8],[6,33,6]])G(D,qt(D,Y)-.3,Y,j);for(let D=0;D<680;D++){const Y=Vt()*6.28,j=.89+Vt()*.24,Q=D<210?12+24*j*Wn(Y):Vt()*136-68,w=D<210?32*j*be(Y):Vt()*136-68,U=qt(Q,w);if(U<-1.1||w>21&&on(Q-Nl(w))<2||qi(Q+8,w-25)<6)continue;const Z=ln(Q,w),it=.15+Vt()**3*(Z===2?4:1.55),ft=Z===2?12149814:Z===3?12243933:Vt()<.5?6780025:8950154,mt=Vt()*.4,st=Vt();Kn.some(([,ht,et])=>qi(Q-ht,w-et)<it+3)||(g(Q,U,w,it,it*(Z===2?2:.78),it*.83,ft,mt,st),it>1&&fi.push([Q,w,it*(Z===2?1.04:.84)]))}b1(f,d);for(let D=0;D<8;D++){const Y=-1.65+.24*D,j=29+D*.99,Q=qt(Y,j);if(f(Y,Q+.47,j,.15,1.23,.15,7356710,0,0,.07*be(D)),D<7)for(const w of[.39,.81])f(Y+.12,(Q+qt(Y+.24,j+.99))/2+w,j+.49,.12,.12,1.12,9851948,Math.atan(Q-qt(Y+.24,j+.99)),.24)}const z=so(Array.from({length:7},(D,Y)=>new On(1).scale(.395,.22,.58).rotateX(-.34).translate(0,.18,.55).rotateY(Y*Yi*2/7)));for(let D=0;D<22500;D++){const Y=D<7800,j=Y?Vt()*22-11:Vt()*124-62,Q=Y?28+Vt()*18:Vt()*116-58,w=qt(j,Q),U=ln(j,Q);if(w<.42||U>=2||qi(j+8,Q-25)<4)continue;if(Q>21&&on(j-Nl(Q))<1.25){Vt()<.09&&g(j,w,Q,.09,.048,.075,11237702);continue}const Z=.12+Vt()*.38,it=[6447929,10262590,12225852,3428934][D%4];for(let ft=-1;ft<=1;ft++){const mt=j+ft*.086;m([mt-.025,w-.08,Q],[mt+ft*.16,w+Z*Vt()+.09,Q-.06],[mt+.025,w-.08,Q],it)}if(Vt()<.055){const ft=[14979360,16772034,14235425,8936341][Math.floor(Vt()*4)];for(let mt=0;mt<3;mt++){const st=j+Vt()*.45,ht=Z+Vt()*.24;m([st-.018,w,Q],[st,w+ht,Q+.12],[st+.018,w,Q],4747299),d(z,st,w+ht,Q+.12,.083,.083,.083,ft,.4,mt),d(c,st,w+ht+.014,Q+.12,.034,.032,.034,16758831)}}}for(let D=0;D<540;D++){const Y=Vt()*44-10,j=Vt()*58-29,Q=qt(Y,j);if(Q>-1.5)continue;const w=.18+Vt()**3*1.25;g(Y,Q,j,w,w*.82,w*.7,4614249,.1,Vt());for(let U=0;U<6;U++){const Z=Y+Vt()*1.6-.8,it=.4+Vt()*1.6;m([Z-.09,Q-.18,j],[Z+be(U)*.34,Q+it,j+.1],[Z+.09,Q-.18,j],U%2?3839828:8698434)}}for(let D=0;D<480;D++){const Y=-30-Vt()*34,j=Vt()*87-32,Q=qt(Y,j);for(let w=0;w<7;w++){const U=w*2.4,Z=.35+Vt()*.76;d(c,Y+be(U)*Z*.61,Q+Z*.43,j+Wn(U)*Z*.61,.27,.1,Z,w%2?1275460:6338606,-.64,U)}}const O=new se;O.setAttribute("position",new Zt(p,3)),O.setAttribute("color",new Zt(x,3));function L(D,Y=r){D.attributes.normal||D.computeVertexNormals();const j=new jt(D,Y);return j.castShadow=j.receiveShadow=!0,i.add(j),j}L(O);const $=i.children.length,k=xa;for(let D=0;D<440;D++){const Y=Vt()*169-84.5,j=(72+Vt()*12.5)*(Vt()<.5?-1:1),Q=D%2?Y:j,w=D%2?j:Y,U=qt(Q,w),Z=ln(Q,w);on(Q)>72&&on(w)<3.5||(Z===2?d(N,Q,U+.94,w,.42,1.35,.42,4419667):Z===1&&D%3===0?W(Q,U,w,4+Vt()*4):Vt()<.73?G(Q,U-.2,w,3+Vt()*5,Z===3):d(c,Q,U+.17,w,.7,.9,.51,6905944))}xa=k,w1(i,e);for(const D of s.values())L(so(D));const I=i.children.slice($).map(D=>{D.isInstancedMesh?D.computeBoundingSphere():D.geometry.computeBoundingSphere();const{center:Y}=D.isInstancedMesh?D.boundingSphere:D.geometry.boundingSphere;return{m:D,x:Y.x,z:Y.z}});return D=>{const{x:Y,z:j}=D,Q=Ki(on(Y),on(j)),w=Ne.smoothstep(Q,46,83),U=176*Math.sign(Y),Z=176*Math.sign(j),[it,ft,mt]=T;it.visible=on(Y)>32,ft.visible=on(j)>32,mt.visible=it.visible&&ft.visible,it.position.x=U,ft.position.z=Z,mt.position.set(U,0,Z),S.position.set(Y*w,0,j*w);for(const st of I){const ht=st.x-Y,et=st.z-j;st.m.position.set(on(Y)>54?hn(ht)-ht:0,0,on(j)>54?hn(et)-et:0)}return w}}const{sin:wn,cos:pr,hypot:Os,abs:mr,PI:Zr}=Math,ri=i=>document.getElementById(i),C1={0:"Stone",8:"Earthworm",9:"Copper ore",10:"Iron ore",11:"Ammonite fossil",12:"Quartz crystal",13:"Fossil tooth"},R1=["Topsoil","Clay","Sandstone","Shale","Bedrock"];function P1(i,t,e,n,r,s,o){const a=t.position,c=new H;let l=[],u=!1,d=0,f=0,g=0,p=-10,x=null,h=!1;function m(st,ht){return Math.max(mr(st),mr(ht))>84||qt(st,ht)<.78||mr(st+8)<4.05&&mr(ht-25)<4.79||ht>27&&ht<38&&mr(st+1.65-.24*(ht-29))<.88||l.some(et=>Os(et.x-st,et.z-ht)<1.86)?!0:fi.some(([et,at,lt])=>mr(st-et)<lt+.62&&Os(st-et,ht-at)<lt+.62)}const v=Cx(qt,e.soil,m),M=(st,ht)=>qt(st,ht)-ue(st,ht),_=!e.soil.caches,T=e.soil.caches??=[];if(_)for(const[st,ht]of Object.entries(e.soil.edits).sort((et,at)=>at[1]-et[1])){if(ht<3.6)break;const et=st%265*2/3-88,at=Math.floor(st/265)*2/3-88;T.some(lt=>Os(lt.x-et,lt.z-at)<4.5)||T.push({x:et,z:at})}const A=Lf();i.add(A.group);let C=null,S=0;function E(){T.some(st=>Os(st.x-f,st.z-g)<4.5)||T.push({x:f,z:g})}ri("treasure").onclick=()=>{!C||e.opened[C]||(e.loot(C,[[14,8],[18,1]]),n("8 gold coins · Trilobite fossil"),ri("treasure").hidden=!0)};function G(st){C=null;let ht=6.4;for(let et=0;et<T.length;et++){const at=T[et],lt=Os(a.x-at.x,a.z-at.z);lt>=ht||ue(at.x,at.z)<3.57||(ht=lt,C="cache"+et,A.group.position.set(at.x,M(at.x,at.z)+.05,at.z))}A.group.visible=!!C,A.update(Math.max(0,d-S),!!e.opened[C],C),S=d,ri("treasure").hidden=!st||!C||!!e.opened[C]||!!x,ri("descend").hidden=!st||!!x||Math.max(ue(a.x,a.z),ue(f,g))<5.7}const P=new se().setAttribute("position",new Le(new Float32Array(291),3)),V=new ql(P,new Pa({color:16765047,transparent:!0,opacity:.89}));V.frustumCulled=!1,i.add(V);const N=new Se;i.add(N);function W(st,ht,et,at,lt=0){const pt=new jt(ht,new we({color:et,side:2,roughness:.66}));return pt.position.set(0,at,lt),st.add(pt),pt}W(N,new xe(.025,.023,.86,9),10643001,0),W(N,new xe(.042,.032,.137,10),4476506,-.385);const z=new gf;z.moveTo(-.142,0),z.lineTo(-.129,-.188),z.quadraticCurveTo(-.104,-.271,0,-.319),z.quadraticCurveTo(.104,-.271,.129,-.188),z.lineTo(.142,0),z.closePath(),W(N,new Ql(z,{depth:.009,bevelSize:.005,bevelThickness:.006,bevelSegments:2}),10464690,-.433),W(N,new cn(.278,.027,.039),3688785,-.441);const O=new ps(new di(1,0),new we({color:9981996}),29);O.frustumCulled=!1,i.add(O);const L=new _e,$=new H,k=new Map;for(const st of[0,8,9,10,11,12,13]){const ht=new Se;if(st===11||st===8){const et=[];for(let at=0;at<=48;at++){const lt=at*.29,pt=.016+at*.0041;et.push(st===11?new H(pr(lt)*pt,wn(lt)*pt,0):new H(at*.009-.21,wn(lt*.64)*.052,0))}W(ht,new La(new Kl(et),64,st===11?.042:.026,9,!1),st===11?16768150:16291201,0),st===11&&W(ht,new xe(.223,.214,.063,28).rotateX(Zr/2),8608055,0,-.041)}else if(st===13)W(ht,new hi(.117,.338,10).rotateZ(Zr),16772027,0),W(ht,new cn(.27,.081,.165),7754300,.161);else if(st===12)for(let et=-1;et<=1;et++){const at=W(ht,new On(.116),10415871,0);at.scale.y=2.13,at.position.x=et*.09,at.rotation.z=-et*.46}else if(W(ht,new Da(.174),7431771,0),st)for(let et=0;et<9;et++){const at=W(ht,new di(.061),st===9?16090934:10134717,.119*wn(et*2),.128*pr(et*2));at.position.x=.104*wn(et*5)}i.add(ht),ht.visible=!1,k.set(st,ht)}let I=null,q=3.05,D=null;function Y(st=!1){if(!h||x)return;u||(u=!0);const ht=M(f,g);ue(f,g)>=3.6&&E();const{changed:et,fresh:at,level:lt}=v(f,g,st);if(!et){it=null,n(st?"Already filled":"Bedrock · move to widen the pit");return}if(D=-Kt(Math.atan2(a.y-M(f,g),q),.46,1.42),o(D),$.set(f,ht,g),p=d,s.shadowMap.needsUpdate=!0,I=null,at){const pt=Math.abs(Math.floor(f/3)*17+Math.floor(g/3)*5);if(lt===2&&pt%3===0){I=0;for(let F=0;F<12;F++){const Et=F*2.4,vt=f+2.94*wn(Et),Tt=g+2.94*pr(Et);if(!m(vt,Tt)&&ue(vt,Tt)<.16){r.burrow(vt,Tt),I=null,n("A rabbit bolted from its burrow!");break}}}else I=[0,8,pt%2?0:8,9,11,10,12,pt%2?9:11,13][Math.min(8,lt)],n("+1 · "+C1[I])}ue(f,g)>=3.6&&E(),e.dug(I)}let j=null;function Q(){if(ue(a.x,a.z)<.32||x)return;if(j&&ue(j.x,j.z)<.05&&j.distanceTo(a)<13&&!m(j.x,j.z)){x={start:a.clone(),end:j.clone(),at:d},o(-.48),Z();return}const st=Math.atan2(c.x,c.z);for(let ht=1;ht<=20;ht+=.45)for(let et=0;et<24;et++){const at=st+et*(et%2?1:-1)*Zr/24,lt=a.x+wn(at)*ht,pt=a.z+pr(at)*ht;if(!m(lt,pt)&&ue(lt,pt)<.05){x={start:a.clone(),end:new H(lt,M(lt,pt)+1.72,pt),at:d},o(-.31),Z();return}}n("Fill beneath your feet to climb up")}function w(){if(!x)return!1;const st=Kt((d-x.at)/1.3);return a.lerpVectors(x.start,x.end,Ne.smoothstep(st,.45,1)),a.y=U(x.start.y,x.end.y,st),st>=1&&(x=null),!0}function U(st,ht,et){const at=Math.max(st,ht)+.86;return st+(at-st)*Ne.smoothstep(et,0,.55)-(at-ht)*Ne.smoothstep(et,.78,1)}function Z(){u=!1,it=null,D=null}let it=null;const ft=ri("dig");ft.onpointerdown=st=>{st.button===0&&(ft.setPointerCapture(st.pointerId),it=d+.58,Y())},ft.onlostpointercapture=()=>it=null,ft.onclick=st=>{st.detail===0&&Y()},ri("fill").onclick=()=>Y(!0),ri("finish").onclick=Z,ri("climb").onclick=Q,addEventListener("keydown",st=>{st.repeat||(st.code==="KeyF"&&!ft.hidden&&!document.body.classList.contains("below")&&(it=d+.58,Y()),st.code==="Escape"&&Z())}),addEventListener("keyup",st=>{st.code==="KeyF"&&(it=null)}),addEventListener("blur",()=>it=null);function mt(st,ht,et,at){d=st,l=et,t.getWorldDirection(c);const lt=Math.atan2(c.x,-c.z);D!==null&&mr(D-t.rotation.x)>.015&&(D=null),D===null&&(q=Kt(3.05+Math.min(0,t.rotation.x+.68)*3.88,.03,3.05)),f=a.x+wn(lt)*q,g=a.z-pr(lt)*q,h=ht&&!x&&!m(f,g);const pt=ue(f,g),F=ue(a.x,a.z);if(!x&&ht&&F<.01&&!m(a.x,a.z)&&(j=a.clone(),j.y=qt(a.x,a.z)+1.72),!ht&&!x&&F<.08&&Z(),it!==null&&d>=it&&(it=d+.36,h&&Y()),G(ht),at("dig",h,u?"Scoop":"Dig"),at("fill",h&&pt>.02,"Fill in"),at("climb",F>.32&&!x,"Climb out"),at("finish",u,"Done"),ri("soil").hidden=!u,ri("soil").textContent=h?R1[pt<.61?0:pt<1.9?1:pt<3.3?2:pt<4.85?3:4]+" · "+pt.toFixed(1)+" m  /  6 m":"Aim at open ground",V.visible=u&&h,V.visible){const Tt=P.attributes.position;for(let X=0;X<=96;X++){const b=f+.98*pr(X*Zr/48),y=g+.98*wn(X*Zr/48);Tt.setXYZ(X,b,M(b,y)+.065,y)}Tt.needsUpdate=!0}const Et=d-p,vt=wn(Zr*Kt(Et/.42));if(N.visible=u,N.position.set(Math.min(.52,.341*t.aspect),-.445+vt*.08,-.608-vt*.142).applyQuaternion(t.quaternion).add(a),N.quaternion.copy(t.quaternion),N.rotateX(2.24-vt*.35),N.rotateZ(-.31),N.rotateY(.27),O.visible=Et<.83,O.visible){for(let Tt=0;Tt<O.count;Tt++){const X=Tt*2.4,b=.418+Et*(.71+Tt%5*.41);L.position.copy($),L.position.x+=b*wn(X),L.position.z+=b*pr(X),L.position.y+=Et*(1.6+Tt%6*.45)-5.2*Et*Et,L.rotation.set(X,Et*8,X+Et*4),L.scale.setScalar((.032+.019*(Tt%4))*(1-Et/.83)),L.updateMatrix(),O.setMatrixAt(Tt,L.matrix)}O.instanceMatrix.needsUpdate=!0}for(const[Tt,X]of k)X.visible=Tt===I&&Et<1.55,X.visible&&(X.position.set(-.135,.092+.036*wn(Et*4),-1.27).applyQuaternion(t.quaternion).add(a),X.quaternion.copy(t.quaternion),X.rotateY(.73*wn(Et*5)),X.scale.setScalar(Math.min(1,Et*7,(1.55-Et)*4)*.68));return u||!!x||h&&pt>.02}return{update:mt,move:w,reset(){Z(),j=null,x=null,p=-10},active:()=>u}}const gr=i=>document.getElementById(i),Qr=["Stones","Twigs","Acorns","Wildflowers","Rainbow trout","Yellow perch","Lake char","Moon carp","Earthworms","Copper ore","Iron ore","Ammonites","Quartz crystals","Fossil teeth","Gold coins","Glowstone","Violet geodes","Crown of the deep","Trilobites"],Wo=[12172480,12878913,11494962,16741522],Ou="wildreach.pack.1";Qr.push(...er.map(([i])=>i));function D1(i,t,e){let n;try{n=JSON.parse(localStorage.getItem(Ou))}catch{}for(n?.items||(n={items:[10,5,0,0,0,0,0,0],taken:{},best:[0,0,0,0],sites:[]});n.items.length<Qr.length;)n.items.push(0);n.dig??={edits:{},found:{}},n.opened??={};const r=n.trail??={planes:[],boats:[],food:[0,0],until:0};for(;r.food.length<Qo.length;)r.food.push(0);r.effects??={};const s=I=>r.effects[I]>Date.now(),o=()=>r.until>Date.now(),a=()=>n.sites.filter(I=>I.lantern).length>=4;function c(I,q){if(!n.opened[I]){for(const[D,Y]of q)n.items[D]+=Y;n.opened[I]=!0,u()}}let l=!0;function u(){try{localStorage.setItem(Ou,JSON.stringify(n))}catch{l=!1}d()}function d(){gr("packItems").innerHTML=Qr.map((I,q)=>(q===4?"<h3>Fish · personal best</h3>":q===8?"<h3>Excavation finds</h3>":q===14?"<h3>Treasure</h3>":q===19?"<h3>Foraging guide</h3>":"")+'<div class="packRow"><span>'+I+"</span><small>"+(q>=19?er[q-19][1]:n.best[q-4]?n.best[q-4]+" cm":"")+"</small><b>"+n.items[q]+"</b></div>").join(""),gr("saveStatus").textContent=l?"Saved in this browser":"Session only · storage unavailable",gr("total").textContent=n.items.reduce((I,q)=>I+q,0)}function f(I,q){n.items[I+4]++,n.best[I]=Math.max(q,n.best[I]),u(),e(Qr[I+4]+" · "+q+" cm")}function g(I,q){return n.items[0]<I||n.items[1]<q?(e("Need "+I+(I===1?" stone":" stones")+(q?" and "+q+" twigs":"")),!1):(n.items[0]-=I,n.items[1]-=q,!0)}function p(I){n.items[0]+=I.kind==="cairn"?I.stack:2}function x(I){n.sites=I.map(({x:q,y:D,z:Y,kind:j,stack:Q,lit:w,lantern:U,fallen:Z,planted:it,harvest:ft})=>({x:q,y:D,z:Y,kind:j,stack:Q,lit:w,lantern:U,fallen:Z,planted:it,harvest:ft})),u()}const h=[],m=new _e,v=new ps(new di(1,1),new we,4200);v.frustumCulled=!1,i.add(v);const M=new jt(new On(.086),new en({color:16768121}));i.add(M);let _=91245,T,A=!0,C=1/0,S=1/0;const E=()=>(_=_*16807%2147483647)/2147483647;function G(I,q,D){const Y=qt(I,q);if(Y<.42||Math.abs(I+8)<4.1&&Math.abs(q-25)<5||fi.some(([w,U,Z])=>Math.hypot(I-w,q-U)<Z+.44))return;const j={x:I,y:Y,z:q,type:D,index:h.length,parts:[]};h.push(j);function Q(w,U,Z,it,ft,mt,st,ht=0,et=0){m.position.set(I+w,Y+U,q+Z),m.scale.set(it,ft,mt),m.rotation.set(0,et,ht,"YXZ"),m.updateMatrix(),j.parts.push([new Lt(st),m.matrix.clone()])}if(D>=19)Ux(D,Q);else if(D===0)Q(0,.107,0,.287,.162,.192,Wo[0],.13),Q(.162,.062,.133,.155,.103,.147,8616566);else if(D===1)for(let w=0;w<3;w++)Q(0,.081+w*.028,w*.064,.487,.035,.035,w===1?8999989:Wo[1],.08,w*.42);else if(D===2)for(let w=0;w<2;w++)Q(w*.18,.12,0,.096,.143,.103,Wo[2],.37),Q(w*.18-.034,.203,0,.109,.068,.113,5519651,.37);else{Q(0,.306,0,.024,.36,.024,4227368);for(let w=0;w<6;w++)Q(.091*Math.cos(w*1.047),.624,.091*Math.sin(w*1.047),.093,.054,.083,Wo[3]);Q(0,.658,0,.074,.067,.079,16764466)}}for(const I of[[-2.6,39.4,0],[-3.66,37,1],[-5.2,34.1,2],[-1.75,35.7,3],[3,42,1]])G(...I);for(let I=0;I<1030;I++){const q=E()*6.283,D=Math.sqrt(E())*68,Y=Math.sin(q)*D,j=Math.cos(q)*D,Q=ln(Y,j),w=E();G(Y,j,Iu(Q,w))}for(let I=0;I<740;I++){const q=E()*168-84,D=E()*168-84;Math.hypot(q,D)>68&&G(q,D,Iu(ln(q,D),E()))}for(const[I,q]of[[0,[19]],[1,[20,21]],[2,[22,23]],[3,[24,25]]]){const[,D,Y,j]=Kn[I];q.forEach((Q,w)=>{const U=j+(w?.23:-.23),Z=I?2.65:4.8;G(D+Z*Math.sin(U),Y-Z*Math.cos(U),Q)})}function P(I){if(!A&&Math.hypot(I.x-C,I.z-S)<5)return;let q=0;for(const D of h)if(!(D.missing||(D.x-I.x)**2+(D.z-I.z)**2>36**2))for(const[Y,j]of D.parts)v.setColorAt(q,Y),v.setMatrixAt(q++,j);v.count=q,v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),C=I.x,S=I.z,A=!1}function V(I){const q=n.taken[I.index]>Date.now()||ue(I.x,I.z)>.05;I.missing!==q&&(I.missing=q,A=!0)}h.forEach(V);let N=0;const W=["stones","twigs","acorn","wildflower"],z=I=>W[I]||Qr[I];function O(I){const q=Array(Qr.length).fill(0);for(const D of I){if(D.missing)continue;const Y=D.type<2?3:s("forage")?2:1;n.items[D.type]+=Y,q[D.type]+=Y,n.taken[D.index]=Date.now()+18e4,V(D)}q.some(Boolean)&&(e(q.map((D,Y)=>D?"+"+D+" "+z(Y)+(Y===2&&D>1?"s":""):"").filter(Boolean).join(" · ")),u())}function L(I,q,D=!1){T=null;const Y=[],j=t.position,Q=Date.now();let w=3.65;const U=ln(j.x,j.z),Z=new H;t.getWorldDirection(Z);for(const it of h){if(Q>N&&it.missing&&V(it),it.missing||Math.abs(it.x-j.x)>3.65)continue;const ft=it.x-j.x,mt=it.z-j.z,st=Math.hypot(ft,mt);if(D&&it.type!==3&&st<1.05&&Math.abs(j.y-1.72-it.y)<.65){Y.push(it);continue}const ht=it.type>=19&&U!==0&&ln(it.x,it.z)===U?st-3.65:st;q&&st<3.65&&ht<w&&(st<1.3||ft*Z.x+mt*Z.z>.49*st)&&(T=it,w=ht)}if(Y.length&&O(Y),P(j),Q>N&&(N=Q+2e3),M.visible=!!T,T){const{x:it,y:ft,z:mt,type:st}=T;M.position.set(it,ft+(st===3||st>=19?.94:.64)+.061*Math.sin(I*3),mt),M.rotation.y=I*2,M.scale.set(.69,1.34,.69),gr("gather").lastChild.textContent=st===3?"Pick flower":(st>=19?"Pick ":"Pick up ")+z(st)}gr("gather").hidden=!T}gr("gather").onclick=()=>{T&&(O([T]),T=null,M.visible=!1,gr("gather").hidden=!0)},d();function $(I){I!==null&&n.items[I]++,h.forEach(V),u()}function k(){return s("angler")?!0:n.items[8]?(n.items[8]--,u(),!0):!1}return{trail:r,save:u,fed:o,active:s,complete:a,opened:n.opened,loot:c,dug:$,bait:k,soil:n.dig,items:n.items,update:L,catchFish:f,spend:g,reclaim:p,commit:x,initial:n.sites}}const{sin:Zi,cos:Xo,atan2:Bu,hypot:L1}=Math;function vs(i,t,e,n){return(.028+.045*n)*(Zi(i*2+e)+Zi(t*2.6+e*1.4)+.3*Zi(t*5+i*3-e))}const Ol=Array.from({length:8},()=>new H(0,0,-50));let I1=0;function br(i,t,e){Ol[I1++%Ol.length].set(i,t,e)}function F1(){const i=[],t=[];function e(r,s,o,a){i.push(...r,...s,...o);for(let c=0;c<3;c++)t.push(a,a,a)}for(const r of[-1,1]){const s=[r*.67,.36,0],o=[r*.36,-.048,0],a=[0,.55,0];for(const c of[-1,1]){const l=[0,.195,.235*c],u=[0,-.046,.135*c],d=[r*.32,.115,0];e(s,l,o,r===c?.95:.78),e(l,o,u,.66),e(a,d,[0,.11,.106*c],r>0?1:.72),e(d,o,s,.46)}}const n=new se;return n.setAttribute("position",new Zt(i,3)),n.setAttribute("color",new Zt(t,3)),n.computeVertexNormals(),n}function U1(i,t){const e=document.querySelector("#toast"),n=[],r=[],s=F1(),o=new di(.105,1),a=new we({color:5852231}),c=[16774874,16742750,16766049,8774399,16172529].map(N=>new we({color:N,vertexColors:!0,side:2}));let l=0,u=0,d=0,f;const g=t.position;let p,x=0;function h({x:N,z:W,dx:z,dz:O,angle:L,color:$,born:k}){const I=c[$].clone();I.transparent=!0;const q=new jt(s,I);q.position.set(N,0,W),q.rotation.order="YXZ",q.rotation.y=L,i.add(q),n.push({boat:q,dx:z,dz:O,born:k,color:$})}function m(){p.trail.boats=n.map(({boat:N,dx:W,dz:z,born:O,color:L})=>({x:N.position.x,z:N.position.z,angle:N.rotation.y,dx:W,dz:z,born:O,color:L})),p.save()}function v(N){p=N;for(const W of p.trail.boats)Date.now()-W.born<75e3&&h(W);n.length!==p.trail.boats.length&&m(),addEventListener("pagehide",()=>{n.length&&m()})}function M(N){if(g.y<.12||N.y>.36)return null;const W=Bu(N.x,N.z),z=Zi(W),O=Xo(W),L=$=>qt(g.x+z*$,g.z+O*$)<-.55;for(let $=Math.max(2.4,g.y*1.45);$<=10;$+=.4){if(!L($)||!L($+.7))continue;const k=$+.7;if(Math.abs(Math.atan2(g.y,k)+Math.asin(N.y))>t.fov*.0085)return null;for(let I=.4;I<k;I+=.4)if(qt(g.x+z*I,g.z+O*I)>g.y*(1-I/k)-.09)return null;return k}return null}const _=new H;function T(){return M(t.getWorldDirection(_))!==null}function A(N){clearTimeout(f),e.textContent=N,f=setTimeout(()=>e.textContent="",2400)}function C(N,W,z=.49){if(g.y<.12||document.querySelector("#boat").hidden)return;t.updateMatrixWorld();const O=new Dd;O.setFromCamera(W||new yt,t);const L=O.ray.direction,$=Bu(L.x,L.z),k=Zi($),I=Xo($);let q=W&&L.y<0?-g.y/L.y*L1(L.x,L.z):Math.max(2.4,g.y*1.45);if(W&&(L.y>=0||q>12)||W&&!(Q=>qt(g.x+k*Q,g.z+I*Q)<-.55)(q)||!W&&(q=M(L),q===null))return;const Y=g.x+k*q,j=g.z+I*q;if(N==="boat"){if(n.length>=16){A("Wait for a boat to dissolve");return}h({x:Y,z:j,dx:k,dz:I,angle:$,color:d++%c.length,born:Date.now()}),m(),br(Y,j,l),A("Paper boat launched")}else{const Q=new jt(o,a);Q.scale.y=.39,Q.position.copy(g),Q.position.y-=.15;const w=10+z*9,U=q/w;r.push({stone:Q,dx:k,dz:I,speed:w,vy:4.9*U-Q.position.y/U,count:0}),i.add(Q),r.length>5&&i.remove(r.shift().stone)}}document.querySelector("#boat").onclick=()=>C("boat");const S=document.querySelector("#skip");let E=null;function G(N){E||S.hidden||!T()||(E={id:N,at:performance.now()})}function P(N,W=!1){if(E?.id!==N)return;const z=performance.now()-E.at;E=null,S.style.background="",W||C("stone",null,z<210?.49:Kt(z/1200))}S.onpointerdown=N=>{S.setPointerCapture(N.pointerId),G(N.pointerId)},S.onpointerup=N=>P(N.pointerId),S.onlostpointercapture=N=>P(N.pointerId,!0),S.onclick=N=>{N.detail===0&&C("stone")},addEventListener("blur",()=>{E&&P(E.id,!0)}),addEventListener("keyup",N=>{N.code==="KeyK"&&P("keyboard")}),addEventListener("keydown",N=>{N.repeat||(N.code==="KeyB"&&C("boat"),N.code==="KeyK"&&G("keyboard"))});function V(N,W,z){if(l=N,u=z,E){const $=Kt((performance.now()-E.at)/1200)*100;S.style.background="linear-gradient(90deg,#99702b "+$+"%,#102433ee "+$+"%)"}const O=Date.now();let L=!1;for(let $=n.length-1;$>=0;$--){const{boat:k,dx:I,dz:q,born:D,color:Y}=n[$],j=k.position,Q=Math.max(0,(O-D)/1e3),w=Kt((Q-18)/45),U=Kt((Q-61)/14);if(U>=1){br(j.x,j.z,l),i.remove(k),k.material.dispose(),n.splice($,1),L=!0;continue}k.material.color.copy(c[Y].color).multiplyScalar(1-.58*w),k.material.opacity=1-U,k.scale.set(1-U*.62,1-w*.74,.98-U*.4);const Z=.82*Math.exp(-Q*.51)+.12,it=j.x+W*(I*Z+u*.24+.08*Zi(l*.51+j.z)),ft=j.z+W*(q*Z-u*.21+.07*Xo(l*.72+j.x));qt(it,ft)<-.34&&(j.x=it,j.z=ft),j.y=vs(j.x,j.z,l,u)+.022-.085*U,k.rotation.y+=W*(.08*Zi(l*.79+$)+.032),k.rotation.x=.095*Zi(l*1.7+j.z)+w*.21,k.rotation.z=.11*Xo(l*1.8+j.x)+U*.37}(L||n.length&&O>x)&&(m(),x=O+1e4);for(let $=r.length-1;$>=0;$--){const k=r[$],I=k.stone.position;let q=!1;const D=Math.ceil(W/.012);for(let Y=0;Y<D&&!q;Y++){const j=W/D;I.x+=k.dx*k.speed*j,I.z+=k.dz*k.speed*j,I.y+=k.vy*j-4.9*j*j,k.vy-=9.8*j,k.stone.rotation.z+=j*13;const Q=vs(I.x,I.z,l,u);if(qt(I.x,I.z)>I.y){q=!0;break}I.y<=Q&&k.vy<0&&(br(I.x,I.z,l),k.count++,I.y=Q+.036,k.speed*=.855,k.vy=2.95*Math.pow(.8,k.count-1),q=k.speed<5.3,A(k.count+(k.count===1?" skip":" skips")+(q?" · sunk":"")))}q&&(i.remove(k.stone),r.splice($,1))}}return{restore:v,update:V,available:T,message:A,tap:(N,W)=>C("boat",new yt(N/innerWidth*2-1,1-W/innerHeight*2))}}const{sin:bi,cos:xr,PI:qo,hypot:yl}=Math,$r=i=>document.getElementById(i);function N1(i,t,e,n,r){const s=t.position,o=new Se;i.add(o),o.position.set(12,0,24);const a=11892031,c=7157277,l=1532772;function u(k,I,q,D,Y,j,Q,w=0,U=o){const Z=new jt(new cn(D,Y,j),new we({color:Q}));return Z.position.set(k,I,q),Z.rotation.y=w,U.add(Z),Z}const d=[.568,.718,.771,.664,.385,.026];for(let k=0;k<5;k++){const I=1.4-k*.7,q=d[k],D=d[k+1],Y=new se;Y.setAttribute("position",new Zt([-q,.094,I+.35,q,.094,I+.35,-D,.094,I-.35,D,.094,I-.35],3)),Y.setIndex([0,1,2,2,1,3]),Y.computeVertexNormals(),o.add(new jt(Y,new we({color:k%2?a:c,side:2})));for(const j of[-1,1]){const Q=j*Math.atan2(q-D,.7),w=yl(q-D,.7)+.052;u(j*(q+D)/2,.115,I,.083,.526,w,l,Q),u(j*(q+D)/2,.396,I,.115,.076,w,a,Q)}}u(0,.127,1.75,1.21,.51,.098,l);for(const k of[-.89,.466,1.26])u(0,.342,k,k<0?1.18:1.382,.078,.299,a);const f=[-1,1].map(k=>{const I=new Se;return o.add(I),I.position.set(.74*k,.428,-.22),u(.276*k,0,0,1.97,.062,.061,c,0,I),u(1.135*k,0,0,.603,.063,.202,a,0,I),I}),g=new Se;i.add(g);for(const k of[1,-1]){const I=new jt(new Ge(.122,14,10,0,qo*2,k>0?0:qo/2,qo/2),new en({color:k>0?16729125:16774076}));g.add(I)}const p=new jt(new xe(.01,.03,1,9),new we({color:9459499})),x=new ql(new se().setFromPoints([new H,new H,new H]),new Pa({color:16776669,transparent:!0,opacity:.75}));x.frustumCulled=!1,i.add(p,x);let h=!1,m=null,v=0,M=0,_=0,T=0,A=0,C=0,S=null;const E=new H,G=new H,P=new H(0,1,0);function V(k,I){return qt(k,I)<-.94&&qt(k+1.34,I)<-.38&&qt(k-1.34,I)<-.38&&qt(k,I+1.52)<-.38&&qt(k,I-1.52)<-.38}function N(k){t.getWorldDirection(E),E.y=0,E.normalize();for(let I=k;I<14;I+=.45){const q=s.x+E.x*I,D=s.z+E.z*I;if(V(q,D))return new H(q,0,D)}}function W(){m=null,g.visible=x.visible=p.visible=!1,$r("bite").hidden=!0}W();function z(){W(),h=!1}$r("row").onclick=()=>{if(W(),h){const k=o.position;let I=null;for(let q=0;q<28;q++){const D=A+q*qo/14,Y=k.x+2.45*bi(D),j=k.z-2.45*xr(D);(!I||qt(Y,j)>qt(I.x,I.z))&&(I={x:Y,z:j})}qt(I.x,I.z)<-.6&&(I.x=k.x+xr(A)*1.43,I.z=k.z+bi(A)*1.43),s.set(I.x,Math.max(.49,qt(I.x,I.z)+1.72),I.z),h=!1,r(-.15);return}S&&(A=Math.atan2(E.x,-E.z),V(s.x,s.z)?o.position.set(s.x,0,s.z):o.position.copy(S),h=!0,r(-.265),n("Move to row · Drag to steer"))};function O(k,I,q,D){const Y=o.position;A=q;const j=D*(m?0:3.62)/Math.max(1,yl(k,I)),Q=Y.x+(bi(q)*k+xr(q)*I)*j,w=Y.z+(bi(q)*I-xr(q)*k)*j;if(V(Q,w)?(Y.x=Q,Y.z=w):V(Q,Y.z)?Y.x=Q:V(Y.x,w)&&(Y.z=w),(k||I)&&!m){const U=C;C+=D*4.55,Math.floor(U/6.28)!==Math.floor(C/6.28)&&br(Y.x,Y.z,v)}s.set(Y.x-bi(q)*.45,1.238+o.position.y,Y.z+xr(q)*.45)}function L(){if(m){if(v>=m.bite&&v<m.bite+2.55){const D=(_<6||_>18)&&Math.random()<.72?3:T===2||T===3?2:Math.random()<.48?0:1;e.catchFish(D,Math.round([26,13,32,38][D]+Math.random()*32))}else n("Line reeled in");W();return}const k=N(h?5:3.6);if(!k)return;const I=e.bait();m={p:k,bait:I,bite:v+(I?1:2.1)+Math.random()*(I?1:2.8),origin:s.clone()},br(k.x,k.z,v),r(-Math.atan2(s.y,yl(k.x-s.x,k.z-s.z))+.068)}$r("fish").onclick=L;function $(k,I,q,D,Y,j){v=k,M=I,_=q,T=D;const Q=o.position;if(Q.y=vs(Q.x,Q.z,k,M),o.rotation.set(.031*bi(k*1.8),-A,.05*xr(k*1.77),"YXZ"),f.forEach((w,U)=>{const Z=U?1:-1;w.rotation.set(0,Z*.59*bi(C),Z*(-.31+.221*xr(C)),"YXZ")}),S=Y?N(2.4):null,m&&(m.origin.distanceTo(s)>1.7||s.y<.12)&&W(),m){const w=k>=m.bite,U=g.position.copy(m.p);U.y=vs(U.x,U.z,k,M)+(w?.09*bi(k*21):.057),x.visible=g.visible=p.visible=!0,t.getWorldDirection(E),G.crossVectors(E,P).normalize();const Z=s.clone().addScaledVector(G,.241).addScaledVector(E,.33);Z.y-=.24;const it=s.clone().addScaledVector(E,1.42).addScaledVector(G,.456);it.y+=.236+.08*bi(k*(w?16:3));const ft=it.clone().sub(Z);p.position.lerpVectors(Z,it,.5),p.scale.y=ft.length(),p.quaternion.setFromUnitVectors(P,ft.normalize());const mt=x.geometry.attributes.position;mt.setXYZ(0,it.x,it.y,it.z),mt.setXYZ(1,(it.x+U.x)*.5,(it.y+U.y)*.5-.16,(it.z+U.z)*.5),mt.setXYZ(2,U.x,U.y,U.z),mt.needsUpdate=!0,$r("bite").hidden=!1,$r("bite").textContent=w?"Bite! Reel in now":"Watching the float…",w&&!m.splash&&(m.splash=!0,br(U.x,U.z,k)),k>m.bite+2.55&&(W(),n("It got away"))}j("row",!m&&(h||S),h?"Get out":"Rowboat"),j("fish",m||h&&N(5)||Y&&N(3.6),m?"Reel in":"Fish"),$r("fish").classList.toggle("strike",!!m&&k>=m.bite)}return{move:O,update:$,reset:z,aboard:()=>h,hull:()=>h?o.position:null,fishing:()=>!!m}}function O1(i,t){const e=new Se;e.position.set(.071,2.363,-1.97),i.add(e);const n=7356452,r=14789450,s=[],o=(h,m,v,M,_,T)=>{const A=new we({color:v,roughness:.49,metalness:v===r?.41:.032,emissive:new Lt(v).multiplyScalar(.21)}),C=new jt(m,A);return C.position.set(M,_,T),h.add(C),C};function a(h,m,v,M,_,T,A){o(e,new cn(M,_,T),A,h,m,v)}a(0,0,-.159,1.173,1.132,.05,1060664);for(const h of[-1,0,1])a(0,.54*h,0,1.246,.048,.37,n),a(0,.54*h,.19,1.232,.012,.009,r);for(const h of[-1,1])a(h*.578,0,0,.061,1.13,.372,n),a(h*.578,0,.188,.015,1.12,.016,r),a(h*.18,0,-.044,.016,1.073,.229,4335899);const c=[[11,"Ammonite","A coiled shell from the sandstone layer."],[13,"Fossil tooth","A sharp tooth unearthed at bedrock."],[18,"Trilobite","An armoured fossil from a buried chest."],[15,"Glowstone","A luminous crystal from the first chamber."],[16,"Violet geode","Found deep in the violet grotto."],[17,"Crown of the deep","Recovered from the Amber Vault."]];for(let h=0;h<6;h++){const m=(h%3-1)*.364,v=h<3?.26:-.28,M=new Se;if(M.position.set(m,v,.025),e.add(M),s.push(M),a(m,v-.17,.02,.291,.064,.253,4532507),a(m,v-.172,.155,.159,.04,.008,r),h===0){const _=[];for(let T=0;T<=63;T++){const A=T*.247,C=.01+T*.0019;_.push(new H(C*Math.cos(A),C*Math.sin(A),.039))}o(M,new xe(.144,.138,.045,30),10844238,0,0,0).rotation.x=Math.PI/2,o(M,new La(new Kl(_),90,.019,8,!1),16770476,0,0,0)}else if(h===1){o(M,new hi(.095,.236,12),16771516,0,-.007,0).rotation.z=3.33;for(const _ of[-1,1])o(M,new Ge(.07,12,8),11958867,_*.061,.121,0).scale.y=.69}else if(h===2){for(let _=0;_<11;_++)o(M,new Ge(1,12,7),_%2?13142087:14923127,0,.132-.025*_,0).scale.set(.12-.0023*(_-4)**2,.022,.054);o(M,new Ge(1,14,8),9000242,0,.014,.05).scale.set(.033,.143,.026)}else if(h===5){o(M,new xe(.128,.115,.082,18),r,0,-.076,0);for(let _=0;_<8;_++){const T=.111*Math.sin(_*Math.PI/4),A=.111*Math.cos(_*Math.PI/4);o(M,new hi(.053,.15,6),r,T,.034,A),o(M,new On(.024),_%2?16731430:2485497,T,.113,A)}}else for(let _=-1;_<=1;_++){const T=o(M,new On(.067),h===3?4915194:12276735,_*.065,_?-.018:.032,0);T.scale.y=_?1.86:2.51,T.rotation.z=-_*.31}}const l=o(e,new cn(1.1,1.06,.009),11529727,0,0,.176);l.material.transparent=!0,l.material.opacity=.088,l.material.depthWrite=!1;const u=h=>document.getElementById(h),d=new an(49,1,.02,3);let f=!1;function g(h){f=h,document.body.classList.toggle("inspecting",h),u("exhibit").hidden=!h,h&&(u("catalogue").innerHTML=c.map(([m,v,M])=>'<div class="'+(t.items[m]?"owned":"")+'"><b>'+v+"</b><span>"+M+"</span></div>").join(""),u("tally").textContent=s.filter((m,v)=>t.items[c[v][0]]).length+" / 6")}u("cabinet").onclick=()=>g(!0),u("backRoom").onclick=()=>g(!1),addEventListener("keydown",h=>{h.code==="Escape"&&g(!1)});function p(){s.forEach((h,m)=>h.visible=t.items[c[m][0]]>0)}function x(h,m){const v=innerWidth/innerHeight,M=innerWidth<740&&innerHeight>innerWidth,_=M?Math.max(2.62,1.62/v):Math.max(1.79,2.69/v);d.aspect=v,d.updateProjectionMatrix();const T=e.getWorldPosition(new H);d.position.copy(T),d.position.z+=1.51,d.fov=2*Math.atan(_/3.02)*180/Math.PI,d.updateProjectionMatrix();const A=d.projectionMatrix.elements;A[8]=M?0:.302,A[9]=M?-.352:0,h.render(m,d)}return{update:p,render:x,active:()=>f}}const Bs=new H;function Tn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Bs.copy(t),Bs[n]=0,Bs.normalize();const l=.5*o/(o+a),u=1-Bs.angleTo(i)/c;return Math.sign(Bs[e])===1?u*l:a/(o+a)+l+l*(1-u)}class ic extends cn{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new H,l=new H,u=new H(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,g=this.attributes.uv.array,p=d.length/6,x=new H,h=.5/o;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*h,l.y-=Math.sign(l.y)*h,l.z-=Math.sign(l.z)*h,l.normalize(),d[m+0]=u.x*Math.sign(c.x)+l.x*s,d[m+1]=u.y*Math.sign(c.y)+l.y*s,d[m+2]=u.z*Math.sign(c.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),g[v+0]=Tn(x,l,"z","y",s,n),g[v+1]=1-Tn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),g[v+0]=1-Tn(x,l,"z","y",s,n),g[v+1]=1-Tn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),g[v+0]=1-Tn(x,l,"x","z",s,t),g[v+1]=Tn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),g[v+0]=1-Tn(x,l,"x","z",s,t),g[v+1]=1-Tn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),g[v+0]=1-Tn(x,l,"x","y",s,t),g[v+1]=1-Tn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),g[v+0]=Tn(x,l,"x","y",s,t),g[v+1]=1-Tn(x,l,"y","x",s,e);break}}static fromJSON(t){return new ic(t.width,t.height,t.depth,t.segments,t.radius)}}const{abs:un,sin:Hn,cos:jr,PI:Ei,hypot:zu}=Math;function B1(i,t,e,n,r){const s=new Se,o=t.position;s.position.set(-8,1.95,25),i.add(s);const a=8866860,c=4991262,l=16771257,u=1532776,d=11814693,f=12683577,g=new we({vertexColors:!0,roughness:.85}),p=[];function x(w,U,Z,it,ft,mt=0,st=0,ht=0){w.index&&(w=w.toNonIndexed()),w.deleteAttribute("uv"),w.rotateX(mt).rotateY(st).rotateZ(ht).translate(Z,it,ft);const et=new Float32Array(w.attributes.position.count*3),at=new Lt(U);for(let lt=0;lt<et.length;lt+=3)at.toArray(et,lt);w.setAttribute("color",new Le(et,3)),p.push(w)}function h(w,U,Z,it,ft,mt,st,ht=0){x(ht?new ic(it,ft,mt,2,ht):new cn(it,ft,mt),st,w,U,Z)}function m(w){const U=new jt(so(p),g);p.length=0,U.receiveShadow=U.castShadow=!0,w.add(U)}function v(w,U,Z,it,ft,mt=s){const st=new jt(w,U);return st.position.set(Z,it,ft),mt.add(st),st}h(0,.115,0,5.8,.26,4.74,c);for(let w=0;w<21;w++)h(0,.283,(w-10)*.219,5.59,.099,.215,new Lt(11825475).multiplyScalar(.81+.19*Hn(w*2.1))),h(0,3.119,(w-10)*.219,5.59,.14,.214,a);for(let w=-2;w<=2;w++)h(w*1.25,2.99,0,.154,.194,4.62,c);for(const w of[-1,1]){h(0,.49,2.18*w,5.58,.31,.07,a),h(w*2.72,.49,0,.085,.31,4.48,a),h(w*2.7,1.65,-2.12,.164,2.85,.174,c);for(const U of[-1.13,1.13])h(w*2.701,.949,U,.28,.113,1.49,a),h(w*2.701,2.504,U,.24,.111,1.49,c)}h(.02,.345,.19,2.41,.025,2.32,d),h(.02,.36,.19,2.23,.008,2.15,l),h(.02,.369,.19,2.14,.012,2.05,u);for(let w=-1;w<=1;w++)for(let U=-1;U<=1;U++)for(const[Z,it]of[[.403,l],[.317,d],[.164,f]])x(new cn(Z,.005,Z),it,U*.675,.381-Z*.014,w*.64+.19,0,Ei/4);h(-1.92,.604,-1.021,1.42,.27,2.15,c,.039),h(-1.92,1.033,-2.03,1.48,1.04,.128,a,.043),h(-1.92,.805,-1.02,1.41,.245,2.03,l,.09);for(const w of[-1,1])h(-1.92+.327*w,1.016,-1.663,.616,.207,.472,16773069,.092),h(-1.92+.606*w,.474,-.055,.119,.32,.12,c);h(-1.92,.895,-.663,1.47,.246,1.461,u,.089);for(let w=0;w<3;w++)h(-1.92,1.022,-.18-w*.083,1.33,.011,.044,w===1?d:l);h(-.858,.643,-1.868,.58,.63,.583,a,.03),h(-.858,.959,-1.868,.65,.064,.642,c);for(const w of[.52,.796])h(-.858,w,-1.562,.5,.224,.054,11495738),h(-.858,w,-1.512,.074,.057,.065,f);for(const w of[-.455,.598])h(w,1.05,-1.98,.07,1.46,.401,c);for(let w=0;w<4;w++)if(h(.07,.38+.452*w,-1.98,1.09,.072,.438,a),w<3)for(let U=0;U<8;U++){const Z=.254+.116*Math.abs(Hn(U*7+w));h(-.345+.117*U,.416+w*.452+Z*.5,-1.965,.103,Z,.293,[d,c,u,4746565,f][(U+w*3)%5]),h(-.345+.117*U,.476+w*.452,-1.813,.095,.012,.013,f)}h(-1.43,2.169,-2.157,1.892,.911,.083,c),h(-1.43,2.169,-2.106,1.748,.796,.022,6920612),x(new xe(.15,.15,.03,24),16760393,-1.88,2.367,-2.078,Ei/2);for(let w=0;w<3;w++)x(new hi(.44,.51+.18*Hn(w*2),4),[3630179,2377547,4289908][w],-1.92+w*.49,1.995,-2.054+w*.019,0,Ei/4);h(-1.43,1.835,-2.008,1.77,.126,.07,2638403),h(1.32,1.097,1.797,2.065,.126,.735,a,.037);for(const w of[.438,2.204])for(const U of[1.54,2.041])h(w,.71,U,.091,.766,.096,c);h(1.26,.797,.979,.55,.123,.53,u,.047);for(const w of[1.042,1.478])h(w,.92,.762,.068,1.15,.071,c),h(w,.557,1.17,.064,.459,.06,a);h(1.26,1.379,.769,.549,.227,.092,a,.018);for(const w of[1.095,1.396])h(w,1.19,1.715,.293,.048,.337,l);x(new xe(.139,.091,.229,12),d,2.001,1.274,1.842);for(let w=0;w<9;w++)x(new Ge(1,8,6).scale(.071,.21,.039),w%2?4882751:7509826,2.001+.1*Hn(w*2.4),1.499,1.842+.1*jr(w*2.4),.75,w*2.4);h(1.699,.429,-1.728,1.884,.182,.947,5851206,.031),h(1.699,1.04,-2.128,1.73,1.165,.136,2693656);for(let w=0;w<6;w++)for(const U of[-1,1])h(1.7+U*.714,.613+w*.183,-1.871,.365,.179,.612,w%2?9730153:8482142,.024);h(1.699,1.505,-1.873,1.213,.249,.613,11835e3,.03),h(1.699,1.671,-1.864,1.912,.138,.757,c,.026),h(1.699,2.397,-1.97,1.366,1.29,.432,12227191);for(let w=0;w<3;w++)x(new xe(.09,.09,.816,9),c,1.7,.614+w*.052,-1.641,0,0,Ei/2+w*.131);for(const w of[-.858,1.137,2.199])x(new xe(.079,.082,.213,12),l,w,w<0?1.101:1.851,-1.613);x(new xe(.018,.018,.335,8),c,0,2.834,.014),x(new xe(.097,.326,.188,28),f,0,2.673,.014),m(s);const M=new en({color:12380927,transparent:!0,opacity:.09,depthWrite:!1,side:2});for(const w of[-2.862,2.862])for(const U of[-1.13,1.13])v(new pi(1.17,1.47),M,w,1.71,U).rotation.y=Ei/2;v(new pi(1.814,1.49),M,1.12,1.8,2.376);const _=new Se;_.position.set(-1.882,0,2.354),s.add(_);for(let w=0;w<8;w++)h(.079+w*.158,1.39,0,.157,2.154,.103,w%2?u:2120027);for(const w of[-1,1]){for(const[U,Z,it]of[[.275,c,.063],[.211,f,.083]])x(new xe(U,U,.034,32),Z,.632,1.895,it*w,Ei/2);x(new Ge(.067,12,9),f,1.067,1.284,.113*w),h(.634,.642,w*.056,1.25,.099,.052,c)}m(_);const T=new us(16760680,0,5.1,1.56),A=new us(16738852,0,3.4,1.43);T.position.set(.06,2.38,.05),A.position.set(1.71,.939,-1.351),s.add(T,A);const C=new en({color:16768896});v(new Ge(.12,18,12),C,0,2.54,.014);for(const w of[-.858,1.137,2.199])v(new Ge(.042,8,6),C,w,w<0?1.245:1.993,-1.613).scale.y=1.7;const S=Array.from({length:9},(w,U)=>v(new hi(.122,1,10),new en({color:[16736801,16756272,16768102][U%3]}),1.34+U*.091,.859,-1.68+.061*Hn(U))),E=new Se;s.add(E),x(new xe(.069,.11,.222,16),3171973,.584,1.274,1.82),x(new xe(.184,.091,.096,18),11758642,1.69,1.207,1.835),m(E);const G=[],P=[];for(let w=0;w<7;w++){const U=w*2.4,Z=.236+.056*Hn(w*3.42),it=.185+.333*jr(U),ft=new Se;E.add(ft),x(new xe(.006,.007,Z,5),3695406,0,Z/2,0);for(let st=0;st<6;st++)x(new Ge(.032,6,5),[16737140,l,15896614][w%3],.035*jr(st*Ei/3),Z,.035*Hn(st*Ei/3));x(new Ge(.028,6,5),f,0,Z+.02,0),m(ft),ft.position.set(.584,1.359,1.82),ft.rotation.set(it,U,0,"YXZ"),G.push(ft);const mt=new Se;E.add(mt),x(new Ge(1,9,6).scale(.039,.054,.038),12679489,0,0,0),x(new Ge(1,9,6).scale(.042,.027,.042),c,0,.034,0),m(mt),mt.position.set(1.69+.102*Hn(U),1.283+.009*w,1.835+.085*jr(U)),mt.rotation.z=w,P.push(mt)}const V=O1(s,r);let N=!1,W=!0,z=!0;const O=w=>document.getElementById(w),L=()=>Math.abs(o.x+8)<2.95&&Math.abs(o.z-25)<2.41,$=()=>zu(o.x+9.25,o.z-27.35)<2.71&&o.x>-11.04,k=()=>o.z>25.91&&o.z<27.75&&un(o.x+9.25)<.89;function I(){!$()||N&&k()||(N=!N)}O("door").onclick=I,O("lamp").onclick=()=>W=!W,O("hearth").onclick=()=>z=!z,O("sleep").onclick=()=>{n(),e("Morning · 07:00")},addEventListener("keydown",w=>{!V.active()&&!w.repeat&&w.code==="KeyE"&&I()});function q(w){const U=L(),Z=$();return w("door",Z&&(!N||!k()),N?"Close door":"Open door"),w("cabinet",U,"Cabinet"),w("lamp",U,W?"Lights off":"Lights on"),w("hearth",U&&o.x>-7.85&&o.z<25.67,z?"Put out":"Light hearth"),w("sleep",U&&o.x<-8.57&&o.z<26.03&&!$(),"Sleep"),U||Z}function D(w,U){V.update();for(let Z=0;Z<7;Z++)G[Z].visible=Z<r.items[3],P[Z].visible=Z<r.items[2];_.rotation.y=Ne.damp(_.rotation.y,N?Ei/2:0,12,U),T.intensity=W?5.7:0,C.color.set(W?16768902:6443072),A.intensity=z?2+.39*Hn(w*13)+.21*jr(18*w):0;for(const[Z,it]of S.entries())it.visible=z,it.scale.y=.351+.119*Hn(13*w+Z)+.087*jr(17*w+Z*4),it.position.y=.676+it.scale.y/2,it.rotation.z=.2*Hn(w*9+Z)}function Y(w,U){return un(w)>3.42||un(U)>3.68?!1:un(w)<3.19&&un(U)<2.633&&(un(w)>2.51||U<-1.98||U>1.966&&(un(w+1.25)>.423||_.rotation.y<1.275)||U<.274&&w<-.99||U<-1.341&&w<.65||U<-1.047&&w>.539||w>.036&&U>1.181||w>.765&&w<1.765&&U>.48||_.rotation.y>.25&&U>.943&&un(w+1.88)<.217)?!0:un(un(w+1.25)-.932)<.25&&un(U-3.193)<.25}function j(w,U){let Z=o.x+8,it=o.z-25;const ft=Math.max(1,Math.ceil(zu(w-o.x,U-o.z)/.09)),mt=(w-o.x)/ft,st=(U-o.z)/ft;for(let ht=0;ht<ft;ht++)Y(Z+mt,it)||(Z+=mt),Y(Z,it+st)||(it+=st);return[Z-8,it+25]}function Q(w,U,Z){return un(w+8)<2.95&&un(U-25)<2.41?2.29:un(w+9.25)<1.14&&U>=27.41&&U<28.76?1.95+(U<28.22?.33:U<28.49?.25:.128):Z}return{exhibit:V,inside:L,near:$,context:q,update:D,resolve:j,floor:Q,burning:()=>z}}const gn=i=>document.getElementById(i),Xs=i=>Date.now()>=i.harvest;function z1(i,t,e,n,r,s){const{items:o,trail:a}=i,c=gn("journal");let l="",u=0,d,f,g=!1,p=!1,x=!1;function h(){const m=Kn.slice(0,4).map(($,k)=>t.find(I=>I.lantern&&ln(I.x,I.z)===k)),v=m.filter(Boolean).length,M=d?.lantern,_=d?.kind==="cairn"&&!d.fallen,T=_&&d.stack===8&&!M,A=d?.kind==="grove",C=T?ln(d.x,d.z):null,S=[9,10,12].find($=>o[$]),E=[4,5,6,7].find($=>o[$]),G=Math.ceil((a.until-Date.now())/1e3),P=["forage","angler","glow","prism"].filter(i.active),V=document.body.classList.contains("below"),N=JSON.stringify([o,m.map(Boolean),g,p,!!f,_,M,T,C,A,d?.stack,A&&Xs(d),a.food,G>0,P,V]);if(l===N)return;l=N,c.replaceChildren();function W($,k,I=c){const q=document.createElement($);return q.textContent=k,I.append(q),q}function z($,k,I,q){const D=W("button",$,q);return D.disabled=!k,D.onclick=()=>{!D.isConnected||D.disabled||(I(),i.commit(t),l="",h())},D}W("h3","The four lanterns · "+v+" / 4"),W("p",v===4?"The northern lights are awake. Look up after dark.":"Stack 8 stones in each region. Bind each cairn with a wildflower and copper, iron or quartz to light a permanent travel lantern. Light all four to wake the northern lights.");const O=W("div","");O.className="stamps",m.forEach(($,k)=>z(($?"✦ ":"◇ ")+Kn[k][0],!!$&&!V,()=>i.visit($),O)),v&&W("p","Tap a lit lantern above to travel."),T&&(m[C]?W("p","This region already has a lantern."):z("Light lantern · 1 flower + 1 mineral",!!S&&o[3]>0,()=>{o[S]--,o[3]--,r(d),e(v===3?"All four lit · look up tonight":"Lantern lit · travel unlocked")})),A?(z(Xs(d)?"Harvest · 3 acorns + 1 flower":"Growing · ready in about a minute",Xs(d),()=>{d.harvest=Date.now()+9e4,o[2]+=3,o[3]++,e("Harvested acorns and a flower")}),z("Uproot grove · recover 1 acorn",!0,()=>{s(d),o[2]++,d=null,e("Grove cleared")})):f&&z("Plant a grove · 1 acorn + 1 flower",o[2]>0&&o[3]>0,()=>{n()&&(o[2]--,o[3]--,f=null,e("Planted · come back in a minute"))}),W("h3","Camp kitchen").id="kitchen",g||W("p","Cook by a lit campfire or cottage hearth. Find the glowing mushrooms in caves below deep pits."),Qo.forEach(([$,,k,I],q)=>{if(!a.food[q])return;const D=I==="prism",Y=z((D?"Drink":"Eat")+" · "+$+" × "+a.food[q],!D||!i.active("prism"),()=>{a.food[q]--;const j=Date.now(),Q=k*6e4;if(D){a.effects.prism=j+3e4,gn("pack").hidden=!0,e("Prism tea · 30 seconds");return}if(a.until=Math.max(j,a.until)+Q,I)for(const w of I==="feast"?["forage","angler"]:[I])a.effects[w]=Math.max(j,a.effects[w]||0)+Q;e(I?Ns[I]:"Trail speed +35%")});Y.className=D?"tea":"meal",W("small",D?Ns.prism:k+" min · "+(Ns[I]||"Trail speed +35%"),Y)}),G>0&&W("p","Trail speed +35% · active");for(const $ of P)$!=="prism"&&W("p",Ns[$]+" · active");const L=W("details","");L.open=g||x,L.ontoggle=()=>{L.isConnected&&!g&&(x=L.open)},W("summary","Recipe book · "+Qo.length+" recipes",L),W("p","Meals boost speed by 35%. Missing ingredients show where to look.",L),Qo.forEach(($,k)=>{const[I,,q,D]=$,Y=Nx($,o),j=Y.every(U=>U.have>=U.n),Q=k===0?"Bake acorn cakes":k===1?"Grill "+(E?["rainbow trout","yellow perch","lake char","moon carp"][E-4]:"fish"):D==="prism"?"Brew prism tea":I,w=z(Q,g&&j,()=>{if(!(!g||Y.some(U=>!(o[U.item]>=U.n)))){for(const U of Y)o[U.item]-=U.n;a.food[k]++,e(I+" packed"),requestAnimationFrame(()=>gn("kitchen")?.scrollIntoView({block:"start"}))}},L);w.className="dish",W("small",Y.map(U=>U.n+" "+U.name+(U.have<U.n?" ("+U.place+")":" ✓")).join(" · "),w),W("small",(q?q+" min":"")+(D?(q?" · ":"")+Ns[D]:""),w)}),p?(W("h3","Cottage supplies · "+o[14]+" gold"),z("2 gold · 4 stones + 3 twigs",o[14]>=2,()=>{o[14]-=2,o[0]+=4,o[1]+=3,e("Supplies packed")}),z("3 gold · 2 acorns + 1 flower",o[14]>=3,()=>{o[14]-=3,o[2]+=2,o[3]++,e("Seeds packed")})):o[14]&&W("p","Spend gold on seeds and supplies at the cottage porch."),!f&&!A&&W("p","On flat ground, plant an acorn and a flower to grow a harvestable grove.")}return gn("project").onclick=()=>{gn("pack").hidden=!1,gn("travel").hidden=gn("panel").hidden=!0,gn("pack").scrollTop=0,l="",h(),g&&gn("kitchen").scrollIntoView({block:"start"})},(m,v,M,_,T=!1)=>{d=m,f=v,g=M,p=T;const A=g?"Cook":T&&o[14]?"Supplies":m?.kind==="grove"?Xs(m)?"Harvest":"Grove":m?.kind==="cairn"&&m.stack===8&&!m.fallen&&!m.lantern?"Lantern":f&&o[2]&&o[3]?"Plant":"";gn("project").hidden=!_||!A,gn("project").textContent!==A&&(gn("project").textContent=A),!gn("pack").hidden&&performance.now()>u&&(u=performance.now()+180,h())}}const{sin:Re,cos:rn,hypot:Yo,abs:An,atan2:Zo}=Math,Hi=i=>document.getElementById(i);function G1(i,t,e,n,r,s,o,a){const c=t.position,l=new H,u=[],d=[],f=new di(1,2),g=new xe(.074,.085,.91,9),p=new Ge(1,12,12),x=p.attributes.position;for(let X=0;X<x.count;X++){const b=x.getY(X),y=(1-b)*.71;x.setXYZ(X,x.getX(X)*y+.25*b*b,b,x.getZ(X)*y)}const h=new Map;function m(X,b,y,B,J,ct,nt=1,Mt=1,gt=1,Pt=!1){h.has(y)||h.set(y,Pt?new en({color:y}):new we({color:y}));const It=new jt(b,h.get(y));return It.position.set(B,J,ct),It.scale.set(nt,Mt,gt),X.add(It),It}const v=new us(16751164,0,10,1.65);i.add(v);let M=!1,_=null,T=null,A=0,C=0,S=0;function E(X,b,y){return Math.max(An(X),An(b))>85||An(X+8)<3.35+y&&An(b-25)<3.97+y||b>28&&b<37&&An(X+1.65-.24*(b-29))<.29+y?!1:!fi.some(([B,J,ct])=>An(B-X)<ct+y&&Yo(B-X,J-b)<ct+y)}function G(){const X=Zo(l.x,l.z);for(const b of[3.6,3.1,4.2,2.6,4.8]){const y=c.x+Re(X)*b,B=c.z+rn(X)*b,J=qt(y,B);if(ue(y,B)>.01||J<.52||An(Zo(J-c.y+.35,b)-Math.asin(l.y))>.56||!E(y,B,.88)||u.some(nt=>Yo(y-nt.x,B-nt.z)<1.82))continue;let ct=0;for(let nt=0;nt<8;nt++)ct=Math.max(ct,An(qt(y+.67*rn(nt*.785),B+.67*Re(nt*.785))-J));if(ct<.216)return{x:y,y:J,z:B}}}function P(X){if(!T)return;const b={...T,kind:X,group:new Se,stack:0,top:-.063,lit:!1};return b.group.position.set(b.x,b.y,b.z),i.add(b.group),u.push(b),M||n(),Pu(u),b}function V(X){X.kind!=="grove"&&s.reclaim(X),i.remove(X.group),u.splice(u.indexOf(X),1),Pu(u)}function N(){if(_){if(_.lantern||_.kind==="grove")return;if(_.kind==="fire"||_.fallen||_.stack===8){V(_);return}}if(!M&&!s.spend(1,0))return;const X=_||P("cairn");if(!X)return;const b=X.stack++,y=.63-.058*b,B=.173-.008*b,J=[6643803,11441795,7108983,11510931,8873816,12500658,5662580,14396534][b];m(X.group,f,J,.03*Re(b*4),X.top+B,0,y,B,y*.76).rotation.set(.045*Re(b),b*1.26,.05*rn(b)),X.top+=B*1.93,M||e.message(X.stack===8?"Cairn complete · light a lantern":X.stack+" / 8 stones")}const W=new On(.27),z=new xe(.07,.17,1.7,6),O=new di(1,1),L=new se,$=[],k=[];for(let X=0;X<160;X++){const b=X*2.4,y=.32+.64*Math.sqrt(X%29/29),B=rn(b)*y,J=Re(b)*y,ct=1.78+.87*(1-y)+.41*Re(13*X),nt=.29*rn(b),Mt=.29*Re(b),gt=new Lt([6190640,10721084,7638069,11899969,4220467][X%5]);for(const Pt of[-1,1]){$.push(B,ct,J,B+nt*.64+Pt*Mt*.36,ct+.08,J+Mt*.64-Pt*nt*.36,B+nt,ct+.17*Re(X*7),J+Mt);for(let It=0;It<3;It++)k.push(gt.r,gt.g,gt.b)}}L.setAttribute("position",new Zt($,3)),L.setAttribute("color",new Zt(k,3)),L.computeVertexNormals();const I=new we({vertexColors:!0,side:2});function q(X){X.lantern=!0;const b=[16760148,7798706,16742218,8451327][ln(X.x,X.z)],y=document.createElement("i");y.className="lanternPin",y.style.cssText="left:"+(50+X.x*.38)+"%;top:"+(50+X.z*.38)+"%;background:#"+b.toString(16),Hi("map").append(y),X.beacon=m(X.group,W,b,0,X.top+.49,0,.8,1.42,.8,!0);const B=new of({map:Q,color:b,depthWrite:!1,transparent:!0,opacity:.58,blending:2}),J=new Lh(B);J.scale.setScalar(2.3),X.beacon.add(J)}const D=document.createElement("canvas");D.width=D.height=64;const Y=D.getContext("2d"),j=Y.createRadialGradient(32,32,0,32,32,32);j.addColorStop(0,"white"),j.addColorStop(1,"#ffffff00"),Y.fillStyle=j,Y.fillRect(0,0,64,64);const Q=new Zl(D);function w(){const X=P("grove");X.planted=Date.now(),X.harvest=X.planted+6e4,m(X.group,z,5780519,0,.86,0,.69,1.09,.69),X.group.add(new jt(L,I));for(let b=0;b<7;b++){const y=rn(b*2.4)*.56,B=Re(b*2.4)*.56,J=1.62+b*.124;m(X.group,z,6570282,y*.5,J-.34,B*.5,.34,.52,.34).quaternion.setFromUnitVectors(new H(0,1,0),new H(y,.68,B).normalize()),m(X.group,O,b%2?3622689:6121766,y,J,B,.51,.35,.54).rotation.y=b,m(X.group,W,15769736,y*2,.106,B*2,.41,.5,.45)}X.fruit=new Se,X.group.add(X.fruit);for(let b=0;b<7;b++)m(X.fruit,O,13596465,.92*rn(b*2.4),1.38+b*.124,.92*Re(b*2.4),.077,.11,.077);return X}function U(X){for(const b of u)b.group.position.set(c.x+hn(b.x-c.x),b.y,c.z+hn(b.z-c.z)),b.beacon?(b.beacon.rotation.y=A,b.beacon.position.y=b.top+.52+.071*Re(A*2)):b.kind==="grove"?(b.group.scale.setScalar(.18+.82*Kt((Date.now()-b.planted)/6e4)),b.fruit.visible=Xs(b)):b.kind==="cairn"&&(!b.fallen&&b.stack>=3&&X&&Yo(c.x-b.x,c.z-b.z)<.81&&An(c.y-1.72-b.y)<.72&&(b.fallen=!0,b.fell=A,s.commit(u),e.message("Cairn toppled · gather the stones")),b.fallen&&b.group.children.forEach((y,B)=>{const J=Kt((A-(b.fell??-2)-B*.023)/.78),ct=B*2.4,nt=.42+B*.16,Mt=Re(ct)*nt,gt=rn(ct)*nt,Pt=qt(b.x+Mt,b.z+gt)-b.y+.112;y.position.set(Mt*J,Pt+(1-J*J)*(.08+B*.28-Pt)+.18*An(Re(J*6.28)),gt*J),y.rotation.z=J*.17,y.rotation.y=B*1.26+J}))}function Z(){if(!M&&!_&&!s.spend(2,3))return;const X=_||P("fire");if(X){if(!X.flames){for(let b=0;b<12;b++){const y=b*Math.PI/6,B=.612*Re(y),J=.612*rn(y);m(X.group,f,b%2?6445908:9668987,B,qt(X.x+B,X.z+J)-X.y+.06,J,.21,.158,.19).rotation.y=y}for(let b=0;b<6;b++)m(X.group,g,b%2?4662554:6634276,0,.134+b*.046,0).rotation.set(Math.PI*.5,b*1.96,.14,"YXZ");X.flames=new Se,X.group.add(X.flames);for(let b=0;b<17;b++){const y=m(X.flames,p,[16731664,16755738,16771963][b%3],0,0,0,1,1,1,!0);y.material.transparent=!0,y.material.depthWrite=!1,y.material.opacity=.79,y.renderOrder=3+b%3}}X.lit=!X.lit,M||e.message(X.lit?"Campfire lit":"Fire out")}}function it(){let X=1/0;v.intensity=0;for(const b of u){if(!b.flames||(b.lit&&(C===2||C===3)&&(b.lit=!1,s.commit(u),e.message("Rain put out the fire")),b.flames.visible=b.lit,!b.lit))continue;const y=c.distanceTo(b.group.position);y<X&&(v.position.set(b.x,b.y+.93,b.z),X=y,v.intensity=7+.85*Re(A*15)+.67*rn(A*23)),b.flames.children.forEach((B,J)=>{const ct=(A*(.7+.14*rn(J))+J*.392)%1;if(J>=10)B.scale.setScalar(.019*(1-ct)),B.position.set(.27*rn(J)+ct*S,.55+ct*1.64,.24*Re(J+A));else{const nt=.32+.113*Re(13*A+J)+.064*rn(A*17+J*4)-.05*(J%3);B.scale.set(.163,nt,.174),B.position.set(.227*rn(J*2.4)+nt*S,.26+nt,.214*Re(J*2.4)),B.rotation.z=-S*.43+.27*Re(A*9+J)}})}}const ft=new se,mt=[],st=[];for(const X of[-1,1])for(const[b,y]of[[[X*.54,.11,.428],X>0?16776168:16770477],[[0,-.14,.43],15035191]]){mt.push(0,0,-.72,X*.044,0,.49,...b);for(let B=0;B<3;B++)st.push(...new Lt(y).toArray())}ft.setAttribute("position",new Zt(mt,3)),ft.setAttribute("color",new Zt(st,3)),ft.computeVertexNormals();const ht=new we({side:2,vertexColors:!0});function et(){s.trail.planes=d.filter(X=>X.landed).map(({x:X,z:b,angle:y,wet:B})=>({x:X,z:b,angle:y,wet:B})),s.save()}for(const X of s.trail.planes){if(X.wet&&Date.now()-X.wet>6e4)continue;const b=new jt(ft,ht);b.rotation.y=-X.angle,i.add(b),d.push({...X,m:b,landed:!0})}d.length!==s.trail.planes.length&&et();function at(){const X=new jt(ft,ht);X.position.copy(c).addScaledVector(l,.85),X.position.y-=.18,i.add(X),d.push({m:X,born:A,angle:Zo(l.x,-l.z),vy:l.y*7+1.7,turn:d.length%2?1:-1}),d.length>24&&(i.remove(d.shift().m),et())}function lt(X){for(const b of[...d]){const y=b.m,B=y.position,J=A-b.born;if(b.landed){if(B.x=c.x+hn(b.x-c.x),B.z=c.z+hn(b.z-c.z),B.y=qt(b.x,b.z)-ue(b.x,b.z)+.104,b.wet){const It=Kt((b.wet+6e4-Date.now())/12e3);y.scale.setScalar(It),B.y=vs(B.x,B.z,A,S)+.025,It||(i.remove(y),d.splice(d.indexOf(b),1),et())}continue}const ct=8.9*Math.exp(-.21*J)+2,nt=b.turn*(.2+.14*Re(J*2.6));b.angle+=X*nt*(.65+S),b.vy=Ne.damp(b.vy,-.71-.082*J+.26*Re(J*3),2.2,X),B.x+=X*(Re(b.angle)*ct+S*1.4),B.z-=X*rn(b.angle)*ct,B.y+=X*b.vy,y.rotation.set(Zo(b.vy,ct),-b.angle,-nt,"YXZ"),B.x=c.x+hn(B.x-c.x),B.z=c.z+hn(B.z-c.z);const Mt=hn(B.x),gt=hn(B.z),Pt=qt(Mt,gt)-ue(Mt,gt);(B.y<Math.max(.03,Pt+.12)||Math.max(An(Mt),An(gt))<85&&!E(Mt,gt,.08)&&B.y<Pt+4.6)&&(b.landed=!0,b.wet=Pt<0&&!ue(Mt,gt)?Date.now():0,b.x=Mt,b.z=gt,et(),B.y=Math.max(.04,Pt+.104),y.rotation.x=y.rotation.z=0,b.wet&&br(B.x,B.z,A))}}function pt(X,b,y){const B=Hi(X);B.hidden=!b,y&&B.lastChild.textContent!==y&&(B.lastChild.textContent=y)}M=!0;for(const X of s.initial)if(T={x:X.x,y:X.y,z:X.z},_=X.kind==="grove"?w():P(X.kind),X.kind==="grove")_.planted=X.planted,_.harvest=X.harvest;else if(X.kind==="cairn"){for(let b=0;b<X.stack;b++)N();X.lantern&&q(_),_.fallen=X.fallen}else Z(),_.lit=X.lit;M=!1,T=_=null;const F=z1(s,u,e.message,w,q,V);let Et=16;function vt(X=!1){t.getWorldDirection(l);const b=r.context(pt),y=!a.active()&&ue(c.x,c.z)<.1&&!b&&!o.aboard()&&e.available();o.update(A,S,Et,C,y,pt);const B=y&&!o.fishing(),J=!b&&!o.aboard()&&!o.fishing()&&qt(c.x,c.z)>.18&&c.y-qt(c.x,c.z)<2.12;if(a.update(A,J&&!y,u,pt)||ue(c.x,c.z)>.25){F(null,null,!1,!1),s.update(A,!1);for(const Mt of["boat","skip","cairn","fire","plane"])pt(Mt,!1);Hi("play").hidden=!Array.from(Hi("play").children).some(Mt=>!Mt.hidden);return}const nt=C===2||C===3;_=J&&u.find(Mt=>{const gt=Mt.x-c.x,Pt=Mt.z-c.z,It=Yo(gt,Pt);return It<5.45&&(It<1.4||gt*l.x+Pt*l.z>It*.72)}),T=J&&!_&&!B&&u.length<40&&G(),F(_,T,_?.lit||r.inside()&&r.burning(),!0,b),s.update(A,J&&!y&&!_,X&&J),pt("boat",B),pt("skip",B),pt("cairn",_?!_.lantern&&_.kind!=="grove"&&(_.fallen||_.kind==="fire"||_.stack===8||s.items[0]>0):T&&s.items[0]>0,_?_.kind==="fire"?"Pack up":_.fallen?"Recover stones":_.stack===8?"Take down":"Add stone":"Build cairn"),pt("fire",_?_.kind==="fire"&&!nt:T&&!nt&&s.items[0]>=2&&s.items[1]>=3,_?_.lit?"Put out":"Relight":"Campfire"),pt("plane",J&&!B&&!nt&&l.y>-.72&&E(c.x+l.x,c.z+l.z,.06),"Fly plane"),Hi("play").hidden=!Array.from(Hi("play").children).some(Mt=>!Mt.hidden)}for(const[X,b]of[["cairn",N],["fire",Z],["plane",at]])Hi(X).onclick=()=>{vt(),Hi(X).hidden||(b(),X!=="plane"&&s.commit(u)),vt()};function Tt(X,b,y,B,J,ct){Et=J,A=X,C=B,S=y,U(ct>.01),it(),lt(b),vt(ct>.01)}return Tt.underground=()=>F(null,null,!1,!1),Tt}const{sin:Jr,cos:$o,hypot:Sl,PI:Gu}=Math,Di=(i,t)=>qt(i,t)-ue(i,t),bl=()=>new H;function k1(){const i=[];for(const s of[-1,1])for(const o of[-1,1])i.push({end:s,side:o,at:bl(),from:bl(),to:bl(),swing:!1,offset:(o===1?.5:0)+(s===1?.75:0)});let t=null,e=0,n=0;function r(s,o,a){const c=t?s.x-t.x:0,l=t?s.z-t.z:0,u=t?Math.atan2(Jr(s.dir-t.dir),$o(s.dir-t.dir)):0,d=Sl(c,l),f=Sl(d/o,.52*u),g=a?d/a:0;n=Ne.damp(n,Kt((g-1)/3),10,a);const p=.94+n*1.18;e+=f/p;for(const x of i){const{end:h,side:m}=x,v=(e+x.offset+n*(m*.144+h*.085)+2)%1,M=.61-.32*n,_=h*.44,T=m*.146,A=s.x+o*(_*$o(s.dir)+T*Jr(s.dir)),C=s.z+o*(T*$o(s.dir)-_*Jr(s.dir)),S=Sl(x.at.x-A,x.at.z-C)/o;if(!t)x.at.set(A,Di(A,C),C);else if(x.recover||!x.swing&&S>.65&&v<M){x.recover||(x.from.copy(x.at),x.recover=0,x.swing=!0);const E=x.recover=Math.min(1,x.recover+a/.115);x.to.set(A,Di(A,C),C),x.at.lerpVectors(x.from,x.to,E*E*(3-2*E)),x.at.y+=.12*o*Jr(Gu*E),E===1&&(x.recover=0,x.swing=!1)}else if(f>2e-4&&v>=M){x.swing||(x.from.copy(x.at),x.swing=!0);const E=(v-M)/(1-M),G=Kt((1-E)*(1-M)+M*.5,0,.66)*p*o,P=s.dir+Kt(u*.42/Math.max(f,.001),-.49,.49);x.to.set(A+$o(P)*G*d/(f*o),0,C-Jr(P)*G*d/(f*o)),x.to.y=Di(x.to.x,x.to.z),x.at.lerpVectors(x.from,x.to,E*E*(3-2*E)),x.at.y=Math.max(x.at.y,Di(x.at.x,x.at.z))+o*(.119+.165*n)*Jr(Gu*E)}else x.swing&&(f>2e-4&&x.at.copy(x.to),x.swing=!1),x.at.y=Di(x.at.x,x.at.z)}return t={x:s.x,z:s.z,dir:s.dir},{cycle:e,feet:i,speed:g,run:n}}return r}const{sin:Me,cos:Mn,hypot:Bl,PI:_a}=Math,ye=(...i)=>new H(...i),V1=ye(0,-1,0),H1=ye(0,1,0),W1=new we({vertexColors:!0,roughness:1,flatShading:!0,side:2}),Ms=2169381,fs=15059351;function X1(i){const t=-.44999999999999996,e=29+.99*5,n=qt(t,e)+1.085,r=Pe(i,"Raven"),s=Pe(r,"Breast",0,.25),o=Pe(s,"Head",.14,.095),a=[],c=2565688;Ue(s,c,[[-.49,-.042,.009,.07],[-.19,0,.061,.067],[0,0,.14,.125],[.14,0,.113,.091],[.207,.041,0,0]]),Ue(o,c,[[-.115,0,0,0],[-.022,.014,.107,.099],[.071,.019,.076,.073],[.097,0,0,0]]),Ue(o,4801873,[[.055,.009,.047,.053],[.175,.002,.024,.025],[.219,-.03,0,0]]);const l=sc(o,.04,.036,.088,.019);for(const f of[-1,1]){Dn(r,ye(-.045,.2,.053*f),ye(0,.015,.053*f),.022,.011,Ms),Dn(r,ye(-.04,.015,.053*f),ye(.082,.01,.053*f),.015,.005,Ms);const g=Pe(s,"Wing",.084,.034,.081*f);Ue(g,3486535,[[-.43,.013,0,0],[-.18,0,.076,.063],[-.056,0,.09,.052],[.026,0,0,0]]);const p=Pe(g,"Primaries",-.225,0);for(let x=0;x<5;x++){const h=(x-2)*.026;Ue(p,x%2?2565429:1645096,[[-.36+.023*x,h*2.35,0,0],[0,h,.029,.02],[.094,h,0,0]],4)}a.push({wing:g,tips:p,side:f})}rc(r);let u=0,d=0;return(f,g,p,x)=>{const h=Bl(x.x-t,x.z-e);!u&&h<2.6&&f>d&&(u=.001),u&&(u+=g,u>=9&&(u=0,d=f+3));const m=u*2*_a/9,v=Kt(Math.min(u,9-u)*4);r.position.set(t+7*Me(m),n+6*Me(m*.5)+v*.09*Me(f*14),e-10*(1-Mn(m))),r.rotation.y=Math.atan2(10*Me(m),7*Mn(m)),s.rotation.z=.48*(1-v)+.018*Me(f*4)+v*.26*Mn(m*.5),o.rotation.y=(1-v)*Kt(Math.atan2(e-x.z,x.x-t),-1.25,1.25),o.rotation.z=-.42*(1-v)+.34*Math.max(0,Me(1.8*f))**8;for(const{wing:M,tips:_,side:T}of a)M.rotation.set(T*v*(.85*Me(f*14)+.17),T*v*1.52,0,"XYZ"),_.rotation.y=T*v*(-.34+.27*Mn(f*14)),_.scale.x=.55+.45*v;l(f,p,h<4)}}function Pe(i,t,e=0,n=0,r=0){const s=new Fh;return s.name=t,s.position.set(e,n,r),i.add(s),s}function Ue(i,t,e,n=8){const r=[],s=[];let o;for(const[c,l,u,d,f=0]of e){const g=Array.from({length:n},(p,x)=>{const h=x*_a*2/n;return[c,l+Mn(h)*u,f+Me(h)*d]});if(o)for(let p=0;p<n;p++){const x=(p+1)%n,h=new Lt(t).multiplyScalar(.84+.22*Mn((p+.5)*_a*2/n));r.push(...o[p],...o[x],...g[p],...g[p],...o[x],...g[x]);for(let m=0;m<6;m++)s.push(...h.toArray())}o=g}const a=new se;a.setAttribute("position",new Zt(r,3)),a.setAttribute("color",new Zt(s,3)),a.computeVertexNormals(),i.userData.parts??=[],i.userData.parts.push(a)}function Dn(i,t,e,n,r,s){const o=e.clone().sub(t),a=new xe(r,n,o.length(),6).toNonIndexed();a.deleteAttribute("uv");const c=t.clone().lerp(e,.5);a.applyQuaternion(new rr().setFromUnitVectors(H1,o.normalize())).translate(...c.toArray());const l=new Lt(s),u=new Float32Array(a.attributes.position.count*3);for(let d=0;d<u.length;d+=3)l.toArray(u,d);a.setAttribute("color",new Le(u,3)),i.userData.parts??=[],i.userData.parts.push(a)}function rc(i){i.traverse(t=>{if(!t.userData.parts)return;const e=new jt(so(t.userData.parts),W1);e.receiveShadow=!0,t.add(e),delete t.userData.parts})}function sc(i,t,e,n,r){const s=new en({color:Ms}),o=new Se;i.add(o),o.position.set(t,e,0);for(const a of[-1,1]){const c=new jt(new On(r),s);c.position.z=n*a,c.scale.set(1.24,.74,.77),o.add(c)}return(a,c,l)=>{o.scale.y=1-.95*Math.pow(Math.max(0,Mn(a*1.59)),220),s.color.set(Ms).lerp(new Lt(l?16730642:16758342),1-c)}}function q1(i,t,e){const n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(V1,n.normalize()),i.position.copy(t)}function Y1(i,t,e,n){const r=Pe(i,t===1?"Shoulder":"Hip"),s=Pe(r,t===1?"Carpus":"Hock"),o=Pe(s,"Hoof"),a=Pe(o,"Fetlock"),c=ye(0,-1,0);Dn(r,ye(0,.058,0),c,t===1?.11:.15,.048,n),Dn(s,ye(0,.06,0),c,.053,.027,6502444),Dn(o,ye(0,.075,0),c,.034,.026,3678758),Ue(a,Ms,[[-.049,.04,0,0],[-.027,.044,.044,.04],[.072,.033,.034,.043],[.103,.01,0,0]],6);const l=[r,s,o];function u(d,f,g){const p=f.clone().add(ye(-.038,.158+g*.028,0)),x=p.clone().sub(d),h=x.length(),m=ye(-x.y,x.x,0).normalize(),v=Math.sqrt(Math.max(.003,.488**2-h**2*.25)),M=d.clone().lerp(p,.52).addScaledVector(m,v*(t===1?.42:-.85)),_=[d,M,p,f.clone().add(ye(0,.055,0))],T=new rr;for(let A=0;A<3;A++){const C=l[A];q1(C,_[A],_[A+1]);const S=C.quaternion.clone();if(A){const E=T.clone().invert();C.position.sub(_[A-1]).applyQuaternion(E),C.quaternion.premultiply(E)}T.copy(S),C.children.find(E=>E.isMesh).scale.y=C.scale.y,C.scale.y=1}a.position.copy(f).sub(p).applyQuaternion(T.clone().invert()),a.quaternion.copy(T).invert()}return u}function Z1(i,t,e){const n=Pe(i,"Stag"),r=Pe(n,"Spine"),s=Pe(r,"Neck",.377,.054),o=Pe(s,"Skull",.567,.025),a=t?8601639:11231805;n.scale.setScalar(e),Ue(r,a,[[-.712,.052,0,0],[-.625,.021,.189,.17],[-.448,.008,.268,.212],[-.256,.02,.207,.157],[.058,-.021,.232,.194],[.32,-.01,.307,.206],[.49,.027,.267,.177],[.602,.03,.112,.132],[.614,.053,0,0]]),Ue(r,14402203,[[-.4,-.132,0,0],[.236,-.206,.082,.135],[.48,-.15,0,0]]);const c=Pe(r,"Tail",-.636,.127);Ue(c,fs,[[-.206,-.128,0,0],[-.07,-.046,.072,.064],[.032,0,0,0]]),Ue(s,a,[[-.09,0,.132,.143],[.094,-.008,.224,.168],[.348,.002,.142,.119],[.594,.023,.093,.095]]),Ue(s,fs,[[.132,-.157,0,0],[.32,-.116,.044,.069],[.54,-.071,0,0]]),Ue(o,a,[[-.124,.036,0,0],[-.064,.028,.151,.104],[.062,.033,.158,.123],[.168,.019,.098,.086],[.31,-.027,.057,.057]]),Ue(o,Ms,[[.281,-.015,.054,.062],[.33,-.021,.044,.059],[.353,-.025,0,0]]),Ue(o,fs,[[.026,-.067,0,0],[.121,-.084,.032,.072],[.3,-.071,0,0]]);const l=[],u=sc(o,.117,.057,.104,.027);for(const p of[-1,1]){const x=Pe(o,"Pinna",-.029,.127,p*.068);if(l.push(x),Ue(x,a,[[0,0,.023,.026],[.116,0,.057,.039],[.251,.032,0,0]],6),Ue(x,13797992,[[.037,0,0,0,p*.02],[.115,.005,.04,.016,p*.033],[.222,.031,0,0,p*.016]],5),t){let h=ye(.031,.129,.062*p);for(const[m,[v,M,_]]of[[.045,.244,.111],[-.136,.396,.166],[-.219,.539,.214],[-.186,.71,.286]].entries()){const T=ye(v,M,_*p);Dn(o,h,T,.033-.006*m,m===3?.001:.027-.006*m,4664617),m<3&&Dn(o,T,ye(v+.145,M+.104+m*.055,p*(_+.069)),.019,.001,6504242),h=T}}}const d=k1(),f=[-1,1].flatMap(p=>[-1,1].map(x=>Y1(n,p,x,a)));rc(n);let g=.65;return(p,x,h,m,v)=>{const{feet:M,cycle:_,speed:T,run:A}=d(p,e,h);n.position.set(p.x,Di(p.x,p.z),p.z),n.rotation.y=p.dir,n.visible=Bl(v.x-p.x,v.z-p.z)<53;const C=_*2*_a,S=Kt(T*2),E=(Di(p.x+.44*Mn(p.dir),p.z-.44*Me(p.dir))-Di(p.x-.44*Mn(p.dir),p.z+.44*Me(p.dir)))/.88;r.rotation.z=Kt(Math.atan(E),-.39,.39)+.095*A*Me(C),r.position.y=.98+.012*Me(x*2.1)+S*(.022*Mn(2*C)+.074*A*Me(C)),r.scale.z=1+.026*Me(x*2.1);const G=p.fear>0||Bl(v.x-p.x,v.z-p.z)<6,P=!G&&T<.07&&Me(x*.65)<-.06;g=Ne.damp(g,(P?-1.19:G?1.19:.82)-A*.64,5,h),s.rotation.z=g+.052*Me(C)*S+.024*Mn(x*2.1),P&&(r.position.y-=.087*Kt(-g));const V=Math.atan2(p.z-v.z,v.x-p.x)-p.dir;o.rotation.set(0,G&&!p.fear?Kt(Math.atan2(Me(V),Mn(V)),-.72,.72):.147*Me(x*1.4),-g-(P?1.08:.41)+.055*Me(x*2),"YXZ"),l.forEach((W,z)=>W.rotation.set(0,(z?1:-1)*(.64+.22*Me(x*3+z)**13),1.59+.12*Me(x+z)+.48*A,"YXZ")),c.rotation.z=A*-.9+.21*Me(x*3)**11,u(x,m,G),n.updateMatrix(),r.updateMatrix();const N=n.matrix.clone().invert();M.forEach((W,z)=>{const O=ye(W.end*.44,.012,W.side*.138).applyMatrix4(r.matrix),L=W.at.clone().applyMatrix4(N);f[z](O,L,A)})}}function $1(i,t){const e=Pe(i,"Hare"),n=Pe(e,"Back"),r=Pe(n,"Skull",.173,.146);e.visible=!1,Ue(n,t,[[-.254,.032,0,0],[-.195,.022,.138,.129],[-.046,.018,.176,.14],[.137,.027,.103,.083],[.2,.092,0,0]]),Ue(n,fs,[[-.305,.068,0,0],[-.233,.061,.064,.052],[-.16,.058,0,0]]),Ue(r,t,[[-.122,0,0,0],[0,.014,.126,.113],[.089,0,.074,.076],[.154,-.037,0,0]]);const s=sc(r,.052,.043,.103,.022),o=[];for(const a of[-1,1]){const c=Pe(r,"Ear",-.044,.092,a*.043);Ue(c,t,[[0,0,.018,.02],[.149,0,.043,.034],[.32,.01,0,0]]),Ue(c,14129276,[[.027,0,0,0,a*.022],[.132,.006,.031,.017,a*.023],[.277,0,0,0,a*.012]]);const l=Pe(n,"Haunch",-.156,.038,.083*a),u=Pe(l,"Ankle",.06,-.122),d=Pe(n,"Foreleg",.12,.011,.067*a);Dn(l,ye(),u.position,.085,.043,t),Dn(u,ye(),ye(-.113,-.074,0),.046,.023,t),Dn(u,ye(-.113,-.074,0),ye(.047,-.08,0),.028,.023,fs),Dn(d,ye(),ye(.045,-.168,0),.035,.02,t),Dn(d,ye(.045,-.168,0),ye(.125,-.174,0),.02,.022,fs),o.push({ear:c,thigh:l,ankle:u,fore:d})}return rc(e),(a,c,l)=>{e.visible=!0;const u=Math.pow((1+Mn(a.phase))*.5,1.35)*Kt(a.speed*1.6),d=Me(a.phase)*Kt(a.speed);e.position.set(a.x,Di(a.x,a.z),a.z),e.rotation.y=a.dir,n.position.y=.178+u*(.219+.032*a.speed)+.006*Me(c*5),n.rotation.z=-d*.25,r.rotation.z=.11+.051*Me(c*7)+d*.153,o.forEach(({ear:f,thigh:g,ankle:p,fore:x},h)=>{f.rotation.set(0,h?.28:-.28,1.75+u*.87+.32*Me(c*3+h)**11,"YXZ"),g.rotation.z=-u*.79,p.rotation.z=u*.59,x.rotation.z=u*.89-d*.239}),s(c,l,!!a.fear)}}const{sin:jo,cos:zs,hypot:va,abs:ns,atan2:El}=Math;function wi(i,t,e,n=!1){return{x:i,z:t,homeX:i,homeZ:t,dir:e,goal:e,rabbit:n,speed:0,fear:0,next:0,phase:0,rest:0}}function ku(i,t){return ue(i,t)>.52||va(i,t)>66||qt(i,t)<.54||ns(i+8)<4.15&&ns(t-25)<4.8||t>28&&t<38&&ns(i+1.65-.24*(t-29))<.94?!1:!fi.some(([e,n,r])=>ns(i-e)<r+.52&&va(i-e,t-n)<r+.52)}function Vu(i,t,e,n,r,s,o){const a=i.x-t.x,c=i.z-t.z,l=va(a,c),u=e>6?14:e>2?8.5:e>.2?3.15:2.1,d=El(-c,a),f=El(i.z-i.homeZ,i.homeX-i.x),g=o===3||o===2||s<5||s>21,p=ns(s-6)<2||ns(s-18)<2;if(i.fear=Math.max(0,i.fear-n),l<u*(i.rabbit?.8:1)&&(i.fear=i.rabbit?1.85:2.9),i.fear>0)i.goal=d+.25*jo(r*3),i.next=r+1.6,i.rest=r+.45;else if(r>=i.next){const E=va(i.x-i.homeX,i.z-i.homeZ);i.goal=E>(g?3:13)?f:i.dir+Math.random()*3.6-1.8,i.rest=r+(g?7:p?.7:2)+Math.random()*4,i.next=i.rest+2+Math.random()*5}const x=i.fear?i.rabbit?4.8:6.35:r<i.rest?0:i.rabbit?1.1:.68,h=.6+i.speed*.17;let m=null;for(const E of[0,.42,-.42,.85,-.85,1.36,-1.36,2,-2,Math.PI]){const G=i.goal+E;if(ku(i.x+zs(G)*h,i.z-jo(G)*h)){m=G;break}}const v=(m??f)-i.dir,M=El(jo(v),zs(v)),_=n*(i.fear?5.6:1.68);x>0&&(i.dir+=Math.max(-_,Math.min(_,M)));const T=m===null?0:x*Math.max(0,zs(M));if(i.speed+=(T-i.speed)*(1-Math.exp(-9*n)),i.speed<.025){i.speed=0;return}const A=i.speed*n*(i.rabbit?1+.94*zs(i.phase):1),C=i.x+zs(i.dir)*A,S=i.z-jo(i.dir)*A;if(!ku(C,S)){i.speed=0,i.goal=m??f;return}i.x=C,i.z=S,i.phase+=i.speed*n*(i.rabbit?6:3.2)}const{sin:_r,cos:Gs,hypot:vr,atan2:Jo,exp:j1}=Math;function J1(){const i=[];let t,e;return(n,r,s,o,a)=>{const c=s&&r?(s.x-t)/r:0,l=s&&r?(s.z-e)/r:0;t=s?.x,e=s?.z;const u=vr(c,l),d=u>.1&&u<5,f=d?c/u:0,g=d?l/u:0;for(let p=0;p<2;p++)for(let x=0;x<4;x++){const h=n*.151+p*2.4-x*.205,m=5+.18*_r(x*2),v=(p?17:11)+m*_r(h),M=(p?-10:14)+3.2*Gs(h)+.21*_r(x*4),_=p*4+x,T=i[_]??={x:v,z:M,yaw:Jo(3.2*_r(h),m*Gs(h))};let A=(v-T.x)*1.45+m*.151*Gs(h),C=(M-T.z)*1.45-3.2*.151*_r(h);const S=Math.max(1,vr(A,C)/1.85);if(A/=S,C/=S,s){const V=T.x-s.x,N=T.z-s.z,W=vr(V,N)||.001,z=V*f+N*g,O=N*f-V*g,L=Kt((8-z)/3)*Kt(z/1.6)*Kt((4-Math.abs(O))/1.8),$=Math.sign(O)||1,k=Kt((5-W)/2);A=A*(1-k)+4.6*k*V/W-4*L*g*$,C=C*(1-k)+4.6*k*N/W+4*L*f*$}for(let V=p*4;V<_;V++){const N=i[V],W=T.x-N.x,z=T.z-N.z,O=vr(W,z)||.001,L=Math.max(0,(V===p*4?.94:.66)-O)*6/O;A+=W*L,C+=z*L}const E=r/Math.max(1,vr(A,C)/5);let G=T.x+A*E,P=T.z+C*E;if(s){const V=G-s.x,N=P-s.z;if(vr(V,N)<2.45){const z=Jo(N,V);G=s.x+2.45*Gs(z),P=s.z+2.45*_r(z)}}if(qt(G,P)>-.22){const V=G<12?1:-1;G=T.x+V*r*3,P=T.z-Math.sign(T.z)*r*3}if(vr(G-T.x,P-T.z)>.001){const V=Jo(T.z-P,G-T.x)-T.yaw;T.yaw+=Jo(_r(V),Gs(V))*(1-j1(-r*12))}T.x=G,T.z=P,(!p||o)&&a(G,P,T.yaw,x?.52:1,x!==0)}}}const{sin:Fe,cos:si,hypot:Hu}=Math,ks=1448225,Wu=16774357,Xu=16358705;function K1(i,t){const e=X1(i),n=new ps(new Ge(1,10,7),new we({roughness:.89}),1250);n.frustumCulled=!1,n.instanceMatrix.setUsage(35048),i.add(n);const r=new _e,s=new _e,o=new ae,a=new Lt;let c=0;function l(M,_,T,A=0,C=1){r.position.set(M,_,T),r.scale.setScalar(C),r.rotation.set(0,A,0),r.updateMatrix()}function u(M,_,T,A,C,S,E,G=0,P=0,V=0){s.position.set(M,_,T),s.scale.set(A,C,S),s.rotation.set(P,V,G,"YXZ"),s.updateMatrix(),n.setMatrixAt(c,o.multiplyMatrices(r.matrix,s.matrix)),n.setColorAt(c++,a.set(E))}function d(M,_,T,A,C,S,E){l(M,vs(M,_,S,E)+.07*A,_,T,A),u(0,.03,0,.414,.192,.201,C?14856013:8867894),u(-.11,.09,0,.33,.136,.218,C?12093252:11905696);const P=.039*Fe(S*3.4+T*4);u(.256,.177+P*.5,0,.109,.14,.109,Wu),u(.277,.304+P,0,.146,.149,.142,C?16042856:1270353),u(.445,.278+P,0,.122,.048,.073,Xu);for(const V of[-1,1])u(.35,.34+P,V*.117,.019,.022,.018,ks)}const f=new ps(new Ge(.023,5,4),new en({color:16772453}),76);f.frustumCulled=!1,i.add(f);const g=[wi(8,38,.24),wi(19,-40,2.6),wi(-31,12,.71),wi(-18,-21,1.3)],p=[wi(-13,34,.72,!0),wi(6,-45,.1,!0),wi(51,13,1.6,!0),wi(29,37,-.6,!0)],x=g.map((M,_)=>Z1(i,_%2===0,_%2?.86:1)),h=Array.from({length:9},(M,_)=>$1(i,[9988422,Wu,10318151,8414025][_%4])),m=J1();function v(M,_,T,A,C,S,E,G,P){e(M,C,T,t.position),c=0;for(const[z,O]of g.entries())Vu(O,t.position,S,C,M,E,G),x[z](O,M+z*3,C,T,t.position);for(const[z,O]of p.entries())Vu(O,t.position,S,C,M,E,G),h[z](O,M+z,T);const V=Math.abs(E-18)<1.8||Math.abs(E-6)<1.8;m(M,C,P,G===2,(z,O,L,$,k)=>d(z,O,L,$,k,M,_));const N=T<.35,W=G===3?0:G===2||G===4?2:N?3:V?9:4;for(let z=0;z<W;z++){const O=z*1.91+M*(N?.44:.185),L=10+z*1.9,$=12+Fe(O)*L,k=si(O)*L,I=Math.max(qt($,k)+2.8,(N?3:4+z*.91)+1.74*Fe(O*3+z));l($,I,k,O,.61+.16*Fe(z));const q=N?2564917:16051420,D=.85*Fe(M*(N?17:9)+z)*Math.max(.08,Fe(M*.9+z));u(0,0,0,.27,.069,.073,q),u(.2,.046,0,.088,.077,.08,q),u(.29,.037,0,.069,.023,.023,N?ks:Xu),u(-.249,.047,0,.124,.019,.091,ks,-.23);for(const Y of[-1,1])u(0,.19*Fe(D),Y*.19*si(D),.117,.032,.23,N?3747397:14082027,0,-Y*D),u(-.08,.38*Fe(D)+.15*Fe(D-.31),Y*(.38*si(D)+.14*si(D-.31)),.067,.022,.21,2701127,0,-Y*(D-.31),-Y*.45)}f.visible=T<.55&&G<2,f.count=0;for(let z=0;z<76;z++){const O=M*(.61+.14*Fe(z))+z*5.41,L=(z<36?-2:z<56?-43:14)+Fe(z*22)*12+3.1*Fe(O),$=(z<36?35:z<56?14:-2)+si(z*7)*10+2.7*si(O*.86),k=Math.max(.1,qt(L,$))+.95+.44*Fe(O*2)+.2*Fe(O*4);if(f.visible&&z%3===0)s.position.set(L,k,$),s.scale.setScalar(.68+.55*Fe(z+3*M)),s.updateMatrix(),f.setMatrixAt(f.count++,s.matrix);else if(T>.65&&G<2&&z%6===0&&Fe(.27*M+z)>.04&&Hu(L-t.position.x,$-t.position.z)>1.8&&Hu(L-t.position.x,$-t.position.z)<19){l(L,k,$,O,(.47+.13*si(z))*Math.min(1,4*Fe(.27*M+z)));const I=.47+Fe(M*17+z)*.87;u(0,0,0,.069,.012,.013,ks);for(const q of[-1,1]){const D=[16748053,16767538,5098239,16772832][z%4];u(.026,.074*Fe(I),q*.074*si(I),.066,.009,.099,ks,0,-q*I),u(.026,.074*Fe(I),q*.074*si(I),.056,.013,.084,D,0,-q*I),u(-.045,.051*Fe(I),q*.051*si(I),.041,.009,.063,D,0,-q*I)}}}f.instanceMatrix.needsUpdate=!0,n.visible=c>0,n.count=c,n.instanceMatrix.needsUpdate=!0,c&&(n.instanceColor.needsUpdate=!0)}return v.burrow=(M,_)=>{const T=wi(M,_,Math.random()*6.28,!0);T.fear=3,p.length>=9&&p.splice(4,1),p.push(T)},v}function Q1(i,t,e,n){const r=new Nn(n?384:768,n?256:512),s=new an,o=new Uint8Array(256*256);for(let h=0;h<o.length;h++)o[h]=Ne.clamp((qt(12+(h%256-128)*.32,((h>>8)-128)*.32)+10)*16,0,255);const a=new Ss(o,256,256,1028);a.magFilter=a.minFilter=1006,a.needsUpdate=!0;const c={clock:{value:0},wind:{value:0},ground:{value:a},reflection:{value:r.texture},vp:{value:new ae},light:{value:1},sun:{value:new H}};c.rings={value:Ol};const l=new yn({transparent:!0,side:2,uniforms:c,vertexShader:`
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
 }`}),u=new jt(new pi(60,76,128,160).rotateX(-Math.PI/2).translate(12,0,0),l);u.renderOrder=1,i.add(u);const d=[new Wi(new H(0,1,0),0)],f=new Ra,g=new ae,p=new sr(new H(-15,-.2,-35),new H(39,.2,35));let x=0;return(h,m,v,M)=>{c.clock.value=h,c.wind.value=m,c.light.value=v,c.sun.value.copy(M).normalize(),!(e.position.y<0||n&&x++%2)&&(e.updateMatrixWorld(),f.setFromProjectionMatrix(g.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),f.intersectsBox(p)&&(s.copy(e),s.position.y*=-1,s.rotation.order="YXZ",s.rotation.x=-e.rotation.x,s.updateMatrixWorld(),c.vp.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),u.visible=!1,t.clippingPlanes=d,t.setRenderTarget(r),t.render(i,s),t.setRenderTarget(null),t.clippingPlanes=[],u.visible=!0))}}const{hypot:is,sin:qu,cos:wl,abs:rs}=Math;function t_(i,t,e){const n=e?38:19,r=fi.filter(([l,u,d])=>is(i.x-l,i.z-u)<n+d+6);function s(l,u,d,f){let g=is(l+8,u-25)<10?10:0;for(const[p,x,h]of r){const m=p-l,v=x-u,M=Kt(m*d+v*f,0,3),_=is(m-d*M,v-f*M)-h;g=Math.max(g,4*Math.max(0,2.35-_))}return g}function o(l,u,d,f){for(const[g,p,x]of r){const h=g-l.x,m=p-l.z,v=Kt(h*u+m*d,0,f);if(v>0&&is(h-v*u,m-v*d)<x+.32)return!1}return!0}function a(l,u){let d=null,f=1/0;for(let g=0;g<72;g++){const p=t+g*Math.PI/36,x=qu(p),h=-wl(p),m=1.6*(1-wl(p-t));for(let v=.4;v<=u&&v+m<f;v+=.4){const M=l.x+x*v,_=l.z+h*v;if(rs(M+8)<3.6&&rs(_-25)<4||ue(M,_)>.04)break;const T=qt(M,_);if(e?T>.45:T<-2.65){if(o(l,x,h,v)){const A=v+m+(e?s(M,_,x,h):0);A<f&&(d={x:M,z:_},f=A)}break}}}return d}const c=a(i,n);if(c)return[c];for(const l of[1,-1,2,-2,0,3,-3,4]){const u=t+l*Math.PI/4,d=qu(u),f=-wl(u);if(!o(i,d,f,2))continue;const g={x:i.x+d*2,z:i.z+f*2};if(ue(g.x,g.z)>.04||rs(g.x+8)<4&&rs(g.z-25)<5)continue;const p=a(g,n);if(p)return[g,p]}return[]}function e_(i,t){const e=is(i,t);if(e<.14)return[0,0];const n=Kt((e-.14)/.86)**1.32,r=Math.sign(i)*Math.max(0,rs(i)-.16*e),s=Math.sign(t)*Math.max(0,rs(t)-.16*e),o=n/is(r,s);return[r*o,s*o]}const Ut=i=>document.querySelector(i),{sin:ze,cos:$n,PI:Ma,hypot:Xn}=Math,nr=matchMedia("(pointer:coarse)").matches||innerWidth<760,Fn=new wx({canvas:Ut("#view"),antialias:!nr,powerPreference:"high-performance"}),Mr=Px(Fn,nr),ke=new an(65,1,.055,340),Ee=new Xl,Ot=ke.position;ke.rotation.order="YXZ";function Nf(){Fn.setPixelRatio(Math.min(devicePixelRatio,nr?1.2:1.5)),Fn.setSize(innerWidth,innerHeight),ke.aspect=innerWidth/innerHeight,ke.fov=nr&&ke.aspect<1?76:65,ke.updateProjectionMatrix()}Nf();addEventListener("resize",Nf);const to=new Lt,ya=new Lt,zl=new Sf(15004671,16768173,1.55),Un=new Cd(16772038,2.1);Ee.fog=new Aa(ya,.009);Ee.background=to;Ee.add(zl,Un,Un.target);Fn.shadowMap.enabled=!0;Fn.shadowMap.autoUpdate=!1;Fn.shadowMap.type=1;Un.castShadow=!0;Object.assign(Un.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:205});Un.shadow.mapSize.setScalar(nr?1024:2048);Un.shadow.normalBias=.035;Un.shadow.bias=-2e-4;Un.shadow.camera.updateProjectionMatrix();const Of={value:0},n_=A1(Ee,Of),i_=Q1(Ee,Fn,ke,nr),Bn=U1(Ee,ke),Bf=K1(Ee,ke),Sn=D1(Ee,ke,Bn.message);Bn.restore(Sn);const Ve=B1(Ee,ke,Bn.message,()=>{je=7},Sn),jn=N1(Ee,ke,Sn,Bn.message,i=>{Te=i,Pi=xn=0}),Er=P1(Ee,ke,Sn,Bn.message,Bf,Fn,i=>Te=i),Yu=G1(Ee,ke,Bn,()=>{Te=Math.min(Te,-.39)},Ve,Sn,jn,Er),hs=new ps(new On,new we({flatShading:!0}),96);hs.frustumCulled=!1;for(let i=0;i<96;i++)hs.setColorAt(i,new Lt(i%2?16152097:i%6?16757042:6614239));Ee.add(hs);function r_(){for(let i=0;i<48;i++){const t=i*2.39+Ye*.19,e=4+8*ze(i*9)**2,n=12+e*ze(t),r=1+e*$n(t),s=-1.6-3.4*ze(i*6.68)**2+.22*ze(Ye*2+i);Ti.position.set(n,s,r),Ti.rotation.set(0,t,0),Ti.scale.set(.43,.17,.11),Ti.updateMatrix(),hs.setMatrixAt(i*2,Ti.matrix),Ti.position.set(n-.43*$n(t),s,r+.43*ze(t)+.07*ze(12*Ye+i)),Ti.scale.set(.13,.19,.045),Ti.updateMatrix(),hs.setMatrixAt(i*2+1,Ti.matrix)}hs.instanceMatrix.needsUpdate=!0}const Ri=new jt(new Ge(260,40,32),new yn({side:1,depthWrite:!1,uniforms:{aurora:{value:0},cloudNoise:{value:ec()},cloudOffset:{value:0},cover:{value:0},sky:{value:to},foggy:{value:ya},sun:{value:new H},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sky,foggy,sun;uniform float night,cloudOffset,cover;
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
 }`}));Ri.renderOrder=-10;Ee.add(Ri);const s_=new Ge(1,12,8),Ti=new _e,o_=Array.from({length:9},()=>{const i=new jt(s_,new en({color:16774887,transparent:!0,depthWrite:!1}));return Ee.add(i),i}),ss=new Se;for(let i=0;i<12;i++){const t=new Se;t.position.set(Vt()*18,Vt()*4,Vt()*8);for(const e of[-1,1]){const n=new jt(new hi(.13,.69,3).rotateZ(-e*Ma/2).translate(e*.32,0,0),new en({color:1649980}));t.add(n)}ss.add(t)}Ee.add(ss);const Be=new Float32Array((nr?2600:3900)*3);for(let i=0;i<Be.length;i++)Be[i]=Vt()*32-16;const oc=new se;oc.setAttribute("position",new Le(Be,3));const Sa=document.createElement("canvas");Sa.width=Sa.height=32;const ac=Sa.getContext("2d"),Na=ac.createRadialGradient(16,16,0,16,16,16);Na.addColorStop(0,"white");Na.addColorStop(.49,"#fffffff2");Na.addColorStop(1,"#ffffff00");ac.fillStyle=Na;ac.fillRect(0,0,32,32);const Xi=new lf(oc,new Yl({map:new Zl(Sa),size:.147,color:16777215,transparent:!0,opacity:.94,depthWrite:!1}));Xi.frustumCulled=!1;Ee.add(Xi);const ba=new se,yr=new Float32Array(Be.length*2);ba.setAttribute("position",new Le(yr,3));const os=new zh(ba,new Pa({color:13035007,transparent:!0,opacity:.47,depthWrite:!1}));os.frustumCulled=!1;Ee.add(os);const a_=Array.from({length:14},()=>{const i=new jt(new hi(.27,15,6),new en({color:16768921}));return Ee.add(i),i});let je=16,Cn=.35,Ci=0,fn=0,ts=0,qs=100,Gl=100,Ye=0,Ln=!1,ce=0,Te=-.135,xn=0,Pi=0,oi=!1,_n={},ta=0,ea=0,Ze=[],Jn=!1,na=0,$i=0,ji=0,Ea=!1,kl=0,li=!1,ia=!1;const Ys=Ut("#cross"),ra=Ut("#dive");function ir(){Ze=[],na=0}Ys.onclick=()=>{if(Ze.length){ir();return}Jn=!1,li=!0,Ze=t_(Ot,ce,qt(Ot.x,Ot.z)<0),Ze.length||Bn.message("Move past the rocks and try again")};ra.onclick=()=>{ir(),li=!0,Jn=!(Jn||Ln)};function l_(){const i=qt(Ot.x,Ot.z),t=jn.aboard(),e=!t&&!jn.fishing()&&!Ve.inside()&&!Ve.near()&&!Er.active()&&!tr.active()&&ue(Ot.x,Ot.z)<.04;document.body.classList.toggle("aboard",t),document.body.classList.toggle("swimming",e&&i<0),Ys.hidden=!e||!Ze.length&&Uf(Ot.x,Ot.z)>.23,ra.hidden=!e||Ze.length>0||!Ln&&!Jn&&i>-2.5;const n=Ze.length?"Stop":i<0?"To shore":"Swim",r=Jn||Ln?"Surface":"Dive";Ys.textContent!==n&&(Ys.textContent=n),ra.textContent!==r&&(ra.textContent=r),Ys.classList.toggle("active",!!Ze.length)}const tr=zx(ke,Sn,Bn.message,(i,t)=>{ce=i,Te=t,oi=!1,Pi=xn=0});Ut("#descend").onclick=()=>{Er.reset(),tr.enter(ce,Te)};const zf={Gem:r1,KeyRound:o1,ArrowDown:qx,Archive:Xx,Shovel:x1,Mountain:h1,Check:jx,Undo2:y1,Backpack:Zx,Ship:g1,Fish:n1,Hand:s1,DoorOpen:t1,Lightbulb:l1,Bed:$x,Flame:i1,Layers:a1,Send:m1,Feather:e1,Sailboat:p1,Waves:S1,MapPin:c1,Sun:M1,Cloud:Qx,CloudRain:Kx,CloudLightning:Jx,Snowflake:v1,Maximize:u1,Mouse:d1,SlidersHorizontal:_1,ArrowUp:Yx,Moon:f1},c_=["Clear","Cloudy","Rain","Storm","Snow"],wa=Ut("#weatherChoice");function Gf(i){Ci=i,wa.value=String(i),document.querySelectorAll("nav button").forEach((t,e)=>{t.classList.toggle("active",e===i),t.setAttribute("aria-pressed",String(e===i))}),i===3&&(ts=1)}wa.onchange=()=>Gf(Number(wa.value));c_.forEach((i,t)=>{const e=document.createElement("button");e.innerHTML='<i data-lucide="'+["sun","cloud","cloud-rain","cloud-lightning","snowflake"][t]+'"></i>'+i,wa.add(new Option(i,t)),e.onclick=()=>Gf(t),Ut("nav").append(e)});Ut("nav button").click();nc({icons:zf});const u_=["N","NE","E","SE","S","SW","W","NW"];for(let i=-12;i<=84;i++){const t=document.createElement("span");t.style.left=i*14+"px",i%9===0&&(t.className="major",t.textContent=u_[(i/9+8)%8]),Ut("#ticks").append(t)}function lc(i){ir(),Jn=!1,$i=ji=0,li=!1,Ut("#gather").hidden=!0,jn.reset(),Er.reset();const[,t,e,n]=Kn[i];Ot.set(t,Math.max(.49,qt(t,e)+1.75)-ue(t,e),e),ce=!i&&innerWidth<innerHeight?-.31:n,Te=-.085,Pi=xn=0,Ut("#travel").hidden=!0}Kn.forEach(([i],t)=>{const e=document.createElement("button");e.textContent=i,e.onclick=()=>lc(t),Ut("#travel").append(e)});lc(0);const Ta=Ut("#map canvas").getContext("2d");for(let i=0;i<360;i+=2)for(let t=0;t<360;t+=2){const e=(i-180)/1.43,n=(t-180)/1.43,r=qt(e,n),s=new Lt(r<0?2526625:T1(e,n,r));s.multiplyScalar(.68+.27*Vt()+.31*(r-qt(e+1,n))),Ta.fillStyle="#"+s.getHexString(),Ta.fillRect(i,t,2,2)}Ta.fillStyle="#6b2c13";Ta.fillRect(163,211,10,9);Sn.visit=i=>{lc(ln(i.x,i.z));for(let t=0;t<25;t++){const e=t*2.4,n=t===24?0:2.8,r=i.x-ze(e)*n,s=i.z+$n(e)*n;if(!(n&&(qt(r,s)<.35||ue(r,s)>.1||fi.some(([o,a,c])=>Xn(r-o,s-a)<c+.32)))){ce=e,Te=-.2,Ot.set(r,qt(r,s)+1.72,s);break}}Ut("#pack").hidden=!0};function Oa(i){const t=Ut(i).hidden;Ut("#pack").hidden=Ut("#panel").hidden=Ut("#travel").hidden=!0,Ut(i).hidden=!t}Ut("#settings").onclick=Ut("#time").onclick=()=>Oa("#panel");Ut("#bag").onclick=()=>Oa("#pack");Ut("#map").onclick=()=>Oa("#travel");Ut("#help").onclick=()=>Ut("#panel p").hidden=!Ut("#panel p").hidden;Ut("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Ut("#flock").onclick=()=>{qs=0,Ut("#panel").hidden=!0};Ut("#meteor").onclick=()=>{je=22,Gl=0,Te=.29,Ut("#panel").hidden=!0};const Zu=()=>[Math.floor(je),Math.floor(je%1*60)].map(i=>String(i).padStart(2,"0")).join(":");Ut("#hour").oninput=i=>je=+i.target.value;Ut("#wind").oninput=i=>Cn=i.target.value/100;let Ai,Tl,as;Ut("#sound").oninput=()=>{if(!Ai){Ai=new AudioContext;const i=Ai.createBuffer(1,Ai.sampleRate*3,Ai.sampleRate),t=i.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Vt()*2-1;const e=Ai.createBufferSource();e.buffer=i,e.loop=!0,as=Ai.createBiquadFilter(),Tl=Ai.createGain(),e.connect(as).connect(Tl).connect(Ai.destination),e.start()}Tl.gain.value=Ut("#sound").value*.003};addEventListener("keydown",i=>{Ve.exhibit.active()||(/^(Arrow|Key[WASDC]$|Space$)/.test(i.code)&&(ir(),li=!1,Jn=!1),_n[i.code]=!0,i.code==="Space"&&!i.repeat&&(oi=!0,i.preventDefault()),i.code==="KeyI"&&!i.repeat&&Oa("#pack"),i.code==="KeyH"&&!i.repeat&&document.body.classList.toggle("hidden"),i.code==="Escape"&&(Ut("#pack").hidden=Ut("#panel").hidden=Ut("#travel").hidden=!0))});addEventListener("keyup",i=>_n[i.code]=!1);addEventListener("blur",()=>{_n={},ir(),$i=ji=0});function cc(i,t,e,n){let r;i.onpointerdown=o=>{r==null&&(r=o.pointerId,i.setPointerCapture(r),t(o))},i.onpointermove=o=>{r===o.pointerId&&e(o)};function s(){r!=null&&(r=null,n())}i.onlostpointercapture=i.onpointercancel=o=>{r===o.pointerId&&s()},addEventListener("blur",s)}let Al,Cl,ci;Ut("#view").addEventListener("pointerup",i=>{!tr.active()&&!jn.aboard()&&!jn.fishing()&&!Ve.inside()&&ci&&ci.id===i.pointerId&&Xn(i.clientX-ci.x,i.clientY-ci.y)<6&&Bn.tap(i.clientX,i.clientY),ci=null});cc(Ut("#view"),i=>{Ea=!0,ci=Ut("#pack").hidden&&Ut("#travel").hidden&&Ut("#panel").hidden?{x:i.clientX,y:i.clientY,id:i.pointerId}:null,Al=i.clientX,Cl=i.clientY,Ut("#pack").hidden=Ut("#travel").hidden=Ut("#panel").hidden=!0},i=>{const t=i.clientX-Al,e=i.clientY-Cl;i.pointerType==="touch"?($i+=t*.0054,ji-=e*.0033,kl=Ye,ia=!1,ci&&Xn(i.clientX-ci.x,i.clientY-ci.y)>6&&(ci=null)):(ce+=t*.005,Te=Kt(Te-e*.005,-1.47,1.47)),Al=i.clientX,Cl=i.clientY},()=>{Ea=!1,kl=Ye});let uc=0,fc=0;function $u(i){const t=Ut("#stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,r=Math.max(43,Xn(e,n));[uc,fc]=e_(e/r,-n/r),li=!0,ir(),Ut("#stick b").style.transform="translate("+38*e/r+"px,"+38*n/r+"px)"}cc(Ut("#stick"),$u,$u,()=>{uc=fc=ta=ea=0,Ut("#stick b").style.transform=""});cc(Ut("#jump"),()=>{oi=_n.Space=!0},()=>{},()=>_n.Space=!1);let ls=0,Zs=!1;Ut("#quiet").onclick=()=>{Zs=!Zs,Ut("#quiet").classList.toggle("active",Zs),Ut("#quiet").setAttribute("aria-pressed",Zs)};function ju(i){const t=1-Math.exp(-28*i);($i||ji)&&(ce+=$i*t,Te=Kt(Te+ji*t,-1.47,1.47),$i*=1-t,ji*=1-t,Xn($i,ji)<1e-4&&($i=ji=0)),ta=Ne.damp(ta,uc,17,i),ea=Ne.damp(ea,fc,17,i),(jn.aboard()||jn.fishing()||Er.active()||tr.active())&&(ir(),Jn=!1);const e=(s,o)=>+!!(_n[s]||_n[o]),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown")+ea,r=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft")+ta;if(tr.active())tr.move(n,r,ce,i,_n.ShiftLeft?8:4.5),ke.rotation.set(Te,-ce,0,"YXZ"),oi=!1,xn=0;else if(Er.move())oi=!1,Pi=xn=ls=0,Ln=!1,ke.rotation.set(Te,-ce,0,"YXZ");else if(jn.aboard())jn.move(n,r,ce,i),oi=!1,Pi=xn=ls=0,Ln=!1,ke.rotation.set(Te,-ce,0,"YXZ"),Ut("#region").textContent="Glasswater Lake";else{const s=(Zs||_n.KeyZ?1.2:_n.ShiftLeft||_n.ShiftRight?9:li?3.85:4.4)*(Sn.fed()?1.35:1)*i/Math.max(1,Xn(n,r));let o=Ot.x+(ze(ce)*n+$n(ce)*r)*s,a=Ot.z+(ze(ce)*r-$n(ce)*n)*s;if(Ze.length){const d=Ze[0].x-Ot.x,f=Ze[0].z-Ot.z,g=Xn(d,f),p=Math.atan2(d,-f)-ce;Ea||(ce+=Kt(Math.atan2(ze(p),$n(p)),-3*i,3*i));const x=Math.min(1,i*4.4/Math.max(.001,g));o=Ot.x+d*x,a=Ot.z+f*x}li&&!Ea&&!Er.active()&&!Jn&&(Ze.length||Ye-kl>.85&&n>.2)&&(Math.abs(Te)>.48&&(ia=!0),(Ze.length||ia)&&(Te=Ne.damp(Te,-.12,Ze.length?4:2,i)),Math.abs(Te+.12)<.02&&(ia=!1));for(const[d,f,g]of fi){const p=Xn(o-d,a-f);p<g+.23&&p>0&&(o=d+(o-d)*(g+.23)/p,a=f+(a-f)*(g+.23)/p)}[o,a]=Ve.resolve(o,a);const c=ue(Ot.x,Ot.z);c>.04&&c-ue(o,a)>Xn(o-Ot.x,a-Ot.z)*1.15+.008&&Ot.y<=qt(Ot.x,Ot.z)-c+1.82&&!oi&&(o=Ot.x,a=Ot.z),ls=i>0?Xn(Ot.x-o,Ot.z-a)/i:0,Ze.length&&(Xn(o-Ze[0].x,a-Ze[0].z)<.08&&Ze.shift(),na=ls<.4?na+i:0,na>.45&&(ir(),Bn.message("Path blocked · try a different angle"))),Ot.x=hn(o),Ot.z=hn(a),(Ot.x!==o||Ot.z!==a)&&(o=Ot.x,a=Ot.z,Bn.message("Over the horizon · "+Kn[ln(o,a)][0]));const l=ue(o,a),u=Ve.floor(o,a,qt(o,a)-l)+1.72;if(u>-.12&&(Jn=!1),!l&&u<.49&&Ot.y<.75){const d=_n.Space?-5:_n.KeyC?4:li?Jn?2.6:-4:n&&Math.abs(Te)>.23?-n*ze(Te)*5:0;Pi=Kt(Pi+i*d,0,.49-u),Ot.y=Ne.damp(Ot.y,.49-Pi,9,i),xn=0}else Pi=0,oi&&!Ve.inside()&&!Ve.near()&&Ot.y<=u+.12&&(xn=6.7),li&&!l&&xn===0&&!oi&&Ot.y-u<.35?Ot.y=Ne.damp(Ot.y,u,19,i):(xn-=19*i,Ot.y+=xn*i),Ot.y<u&&(Ot.y=li&&!l&&!Ve.near()&&xn===0?Math.max(Ot.y,u-.13):u,xn=0);(Ve.inside()||Ve.near())&&(Ot.y=Math.min(Ot.y,u+.14)),oi=!1,Ln=!l&&Ot.y<0,ke.rotation.set(Te,-ce,0,"YXZ"),Ut("#region").textContent=Ve.inside()?"Lake Cottage":Ln?"Underwater":l>.32?"Pit · "+Math.max(0,qt(o,a)+1.72-Ot.y).toFixed(1)+" m":u<1.4?Kn[4][0]:Kn[ln(o,a)][0]}nr&&l_(),Ut("#ticks").style.transform="translateX("+-((ce/(2*Ma)%1+1)%1)*1008+"px)",Ut("#map span").style.transform="translate(-50%,-50%) rotate("+ce+"rad)",Ut("#map span").style.left=50+Ot.x*.38+"%",Ut("#map span").style.top=50+Ot.z*.38+"%"}let Ju=performance.now(),Ku=new H(100,0,0),Qu=-1;const sa=Ut("#clearDream"),f_=matchMedia("(prefers-reduced-motion: reduce)");sa.onclick=()=>{Sn.trail.effects.prism=0,Sn.save()};function h_(){const i=Kt(((Sn.trail.effects.prism||0)-Date.now())/1e3,0,30);if(sa.hidden=i<=0,i){const t="End colours · "+Math.ceil(i)+"s";sa.textContent!==t&&(sa.textContent=t)}Mr.tint(Math.min(1,(30-i)/1.4,i/2),f_.matches?0:(30-i)*.55,Sn.active("glow"))}function oa(i){h_();const t=Kt((i-Ju)/1e3,0,.06);if(Ju=i,Ye+=t,qs+=t,Gl+=t,Ve.exhibit.active()){Mr.begin(),Ve.exhibit.render(Fn,Ee),Mr.finish(),requestAnimationFrame(oa);return}if(tr.active()){Yu.underground(),ju(t),Mr.begin(),tr.render(Fn,Ye,t),Mr.finish(),as&&(as.frequency.value=180),requestAnimationFrame(oa);return}Ve.update(Ye,t),ju(t),Of.value=Ye,r_(),Ut("#cycle").checked&&(je=(je+t*.12)%24),Ut("#hour").value=je,Ut("#time span").textContent=Zu();const e=je>=6&&je<18?"sun":"moon";Ut("#time svg").getAttribute("data-lucide")!==e&&(Ut("#time svg").setAttribute("data-lucide",e),nc({icons:zf})),document.querySelectorAll("output").forEach((c,l)=>c.value=[Zu(),Math.round(Cn*100)+"%",Ut("#sound").value+"%"][l]),fn=Ne.damp(fn,[0,.46,.72,.9,.46][Ci],6,t),Ci===3&&Vt()<t*.27&&(ts=1),ts=Math.max(0,ts-t*4);const n=Kt((ze((je-6)*Ma/12)+.14)*2.4),r=Math.exp(-(((Math.abs(je-12)-5.8)*1.25)**2)),s=n*(1-fn*.73),o=(je-12)*Ma/12,a=Ri.material.uniforms.sun.value;if(a.set(ze(o),Math.abs($n(o))+.18,.38).normalize(),Un.position.copy(Ot).addScaledVector(a,104),Un.target.position.copy(Ot),Un.color.set(16766109).lerp(new Lt(16742195),r),Un.intensity=.18+n*2.65*(1-fn)+ts*2,zl.intensity=.38+s*.94+ts*2,zl.color.set(8625657).lerp(new Lt(11979245),n),to.set(1055810).lerp(new Lt(4547707),n).lerp(new Lt(3684684),fn),ya.set(2504025).lerp(new Lt(16767922),n).lerp(new Lt(16750183),r).lerp(new Lt(7436423),fn),Ee.fog.color.copy(ya),Ee.fog.density=.009+fn*.021+n_(Ot)*.032,Ri.material.uniforms.aurora.value=Sn.complete()?1:0,Ln&&(to.set(554634),Ee.fog.color.copy(to),Ee.fog.density=.087),Ri.visible=!Ln,Ri.position.copy(Ot),Ri.material.uniforms.night.value=1-n,Ri.material.uniforms.cloudOffset.value+=t*(7e-5+Cn*51e-5),Ri.material.uniforms.cover.value=fn,o_.forEach((c,l)=>{c.visible=Ve.burning();const u=(Ye*.18+l/9)%1;c.position.set(-6.26+u*u*Cn*9,8.4+4*u,24.29),c.scale.setScalar(.25+u*.69),c.material.opacity=(.13+.19*n)*(1-u)}),ss.position.set(Ot.x+ze(ce)*37+$n(ce)*(qs*3-18),Ot.y+9,Ot.z-$n(ce)*37+ze(ce)*(qs*3-18)),ss.rotation.y=-ce,ss.visible=qs<20,ss.children.forEach((c,l)=>c.children.forEach((u,d)=>u.rotation.z=(d?1:-1)*(.25+.6*ze(Ye*5+l)))),a_.forEach((c,l)=>{const u=Gl-l*.39;c.visible=u>0&&u<1.9,c.position.set(Ot.x+ze(ce)*58+$n(ce)*(u*24-35+l%4*12),Ot.y+51-25*u,Ot.z-$n(ce)*58+ze(ce)*(u*24-35+l%4*12)),c.rotation.set(0,-ce,.76,"YXZ")}),Xi.visible=Ci===4&&!Ln&&!Ve.inside(),os.visible=(Ci===2||Ci===3)&&!Ln&&!Ve.inside(),Xi.visible||os.visible){os.position.copy(Ot),Xi.position.copy(Ot);const c=Ci===3;ba.setDrawRange(0,Math.floor(Be.length/3*(c?1:.73))*2),os.material.opacity=c?.61:.47;for(let l=0;l<Be.length;l+=3)Be[l]+=t*(Xi.visible?Cn*2+.52*ze(l+Ye*1.8):Cn*8+(c?5:0)),Be[l]>16&&(Be[l]-=32),Be[l]<-16&&(Be[l]+=32),Be[l+1]-=t*(Xi.visible?1.25+l%7*.18:c?24:17),Be[l+1]<-16&&(Be[l+1]+=32),yr[l*2]=Be[l],yr[l*2+1]=Be[l+1],yr[l*2+2]=Be[l+2],yr[l*2+3]=Be[l]-.23*Cn-(c?.15:0),yr[l*2+4]=Be[l+1]+(c?.63:.45),yr[l*2+5]=Be[l+2];Xi.visible?oc.attributes.position.needsUpdate=!0:ba.attributes.position.needsUpdate=!0}as&&(as.frequency.value=Ln?150:420+Cn*300+fn*1800+100*ze(Ye)),(Ku.distanceTo(Ot)>8||Math.abs(Qu-je)>.12)&&(Ku.copy(Ot),Qu=je,Fn.shadowMap.needsUpdate=!0),Bn.update(Ye,t,Cn+fn*.5),Yu(Ye,t,Cn+fn*.5,Ci,je,ls),Bf(Ye,Cn+fn*.5,n,fn,t,ls,je,Ci,jn.hull()),i_(Ye,Cn+fn*.5,s+.13,a),Mr.begin(),Fn.render(Ee,ke),Mr.finish(),requestAnimationFrame(oa)}requestAnimationFrame(i=>{oa(i),requestAnimationFrame(()=>window.dispatchEvent(new Event("wildreach-ready")))});
