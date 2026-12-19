const dn="srgb",ts="srgb-linear",Vo="linear",he="srgb";const Jl="300 es";function Sh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){const i=ko("canvas");return i.style.display="block",i}const Kl={};function Ql(...i){const t="THREE."+i.shift();console.log(t,...i)}function Cu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=Cu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=Cu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ho(...i){const t=i.join(" ");t in Kl||(Kl[t]=!0,Yt(...i))}function bh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Eh={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tc=1234567;const Fs=Math.PI/180,Gs=180/Math.PI;function ur(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Ml(i,t){return(i%t+t)%t}function Th(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Ah(i,t,e){return i!==t?(e-i)/(t-i):0}function Us(i,t,e){return(1-e)*i+e*t}function wh(i,t,e,n){return Us(i,t,1-Math.exp(-e*n))}function Ch(i,t=1){return t-Math.abs(Ml(i,t*2)-t)}function Rh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ph(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lh(i,t){return i+Math.random()*(t-i)}function Ih(i){return i*(.5-Math.random())}function Fh(i){i!==void 0&&(tc=i);let t=tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Uh(i){return i*Fs}function Nh(i){return i*Gs}function Oh(i){return(i&i-1)===0&&i!==0}function Bh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gh(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),m=s((t-n)/2),h=o((t-n)/2),p=s((n-t)/2),d=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*m,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*m,a*l);break;case"ZXZ":i.set(c*m,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*d,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*d,a*l);break;case"ZYZ":i.set(c*d,c*p,a*u,a*l);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Nr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ge={DEG2RAD:Fs,RAD2DEG:Gs,generateUUID:ur,clamp:ne,euclideanModulo:Ml,mapLinear:Th,inverseLerp:Ah,lerp:Us,damp:wh,pingpong:Ch,smoothstep:Rh,smootherstep:Ph,randInt:Dh,randFloat:Lh,randFloatSpread:Ih,seededRandom:Fh,degToRad:Uh,radToDeg:Nh,isPowerOfTwo:Oh,ceilPowerOfTwo:Bh,floorPowerOfTwo:zh,setQuaternionFromProperEuler:Gh,normalize:Qe,denormalize:Nr};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ki{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],m=n[r+3],h=s[o+0],p=s[o+1],d=s[o+2],x=s[o+3];if(m!==x||c!==h||l!==p||u!==d){let f=c*h+l*p+u*d+m*x;f<0&&(h=-h,p=-p,d=-d,x=-x,f=-f);let g=1-a;if(f<.9995){const _=Math.acos(f),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,c=c*g+h*a,l=l*g+p*a,u=u*g+d*a,m=m*g+x*a}else{c=c*g+h*a,l=l*g+p*a,u=u*g+d*a,m=m*g+x*a;const _=1/Math.sqrt(c*c+l*l+u*u+m*m);c*=_,l*=_,u*=_,m*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],m=s[o],h=s[o+1],p=s[o+2],d=s[o+3];return t[e]=a*d+u*m+c*p-l*h,t[e+1]=c*d+u*h+l*m-a*p,t[e+2]=l*d+u*p+a*h-c*m,t[e+3]=u*d-a*m-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),m=a(s/2),h=c(n/2),p=c(r/2),d=c(s/2);switch(o){case"XYZ":this._x=h*u*m+l*p*d,this._y=l*p*m-h*u*d,this._z=l*u*d+h*p*m,this._w=l*u*m-h*p*d;break;case"YXZ":this._x=h*u*m+l*p*d,this._y=l*p*m-h*u*d,this._z=l*u*d-h*p*m,this._w=l*u*m+h*p*d;break;case"ZXY":this._x=h*u*m-l*p*d,this._y=l*p*m+h*u*d,this._z=l*u*d+h*p*m,this._w=l*u*m-h*p*d;break;case"ZYX":this._x=h*u*m-l*p*d,this._y=l*p*m+h*u*d,this._z=l*u*d-h*p*m,this._w=l*u*m+h*p*d;break;case"YZX":this._x=h*u*m+l*p*d,this._y=l*p*m+h*u*d,this._z=l*u*d-h*p*m,this._w=l*u*m-h*p*d;break;case"XZY":this._x=h*u*m-l*p*d,this._y=l*p*m-h*u*d,this._z=l*u*d+h*p*m,this._w=l*u*m+h*p*d;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],m=e[10],h=n+a+m;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>m){const p=2*Math.sqrt(1+n-a-m);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>m){const p=2*Math.sqrt(1+a-n-m);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+m-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ec.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),m=2*(s*n-o*e);return this.x=e+c*l+o*m-a*u,this.y=n+c*u+a*l-s*m,this.z=r+c*m+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xa.copy(this).projectOnVector(t),this.sub(xa)}reflect(t){return this.sub(xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xa=new H,ec=new ki;class Jt{constructor(t,e,n,r,s,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],m=n[7],h=n[2],p=n[5],d=n[8],x=r[0],f=r[3],g=r[6],_=r[1],M=r[4],v=r[7],T=r[2],A=r[5],w=r[8];return s[0]=o*x+a*_+c*T,s[3]=o*f+a*M+c*A,s[6]=o*g+a*v+c*w,s[1]=l*x+u*_+m*T,s[4]=l*f+u*M+m*A,s[7]=l*g+u*v+m*w,s[2]=h*x+p*_+d*T,s[5]=h*f+p*M+d*A,s[8]=h*g+p*v+d*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],m=u*o-a*l,h=a*c-u*s,p=l*s-o*c,d=e*m+n*h+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/d;return t[0]=m*x,t[1]=(r*l-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=h*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new Jt,nc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){const i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===he&&(r.r=_i(r.r),r.g=_i(r.g),r.b=_i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ho("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ho("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:t,whitePoint:n,transfer:Vo,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:he,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const se=Vh();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let pr;class kh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pr===void 0&&(pr=ko("canvas")),pr.width=t.width,pr.height=t.height;const r=pr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_i(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Hh=0;class Sl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(va(r[o].image)):s.push(va(r[o]))}else s=va(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}let Wh=0;const Ma=new H;class Ke extends cs{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,l=Ke.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=ur(),this.name="",this.source=new Sl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ma).x}get height(){return this.source.getSize(Ma).y}get depth(){return this.source.getSize(Ma).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=300;Ke.DEFAULT_ANISOTROPY=1;class Ce{constructor(t=0,e=0,n=0,r=1){Ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],m=c[8],h=c[1],p=c[5],d=c[9],x=c[2],f=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(m-x)<.01&&Math.abs(d-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(m+x)<.1&&Math.abs(d+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(p+1)/2,T=(g+1)/2,A=(u+h)/4,w=(m+x)/4,S=(d+f)/4;return M>v&&M>T?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=w/n):v>T?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=S/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=w/s,r=S/s),this.set(n,r,s,e),this}let _=Math.sqrt((f-d)*(f-d)+(m-x)*(m-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(f-d)/_,this.y=(m-x)/_,this.z=(h-u)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xh extends cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const r={width:t,height:e,depth:n.depth},s=new Ke(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Sl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends Xh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ru extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qh extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oe{constructor(t,e,n,r,s,o,a,c,l,u,m,h,p,d,x,f){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,m,h,p,d,x,f)}set(t,e,n,r,s,o,a,c,l,u,m,h,p,d,x,f){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=m,g[14]=h,g[3]=p,g[7]=d,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,r=1/mr.setFromMatrixColumn(t,0).length(),s=1/mr.setFromMatrixColumn(t,1).length(),o=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){const h=o*u,p=o*m,d=a*u,x=a*m;e[0]=c*u,e[4]=-c*m,e[8]=l,e[1]=p+d*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=d+p*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,p=c*m,d=l*u,x=l*m;e[0]=h+x*a,e[4]=d*a-p,e[8]=o*l,e[1]=o*m,e[5]=o*u,e[9]=-a,e[2]=p*a-d,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,p=c*m,d=l*u,x=l*m;e[0]=h-x*a,e[4]=-o*m,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,p=o*m,d=a*u,x=a*m;e[0]=c*u,e[4]=d*l-p,e[8]=h*l+x,e[1]=c*m,e[5]=x*l+h,e[9]=p*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,p=o*l,d=a*c,x=a*l;e[0]=c*u,e[4]=x-h*m,e[8]=d*m+p,e[1]=m,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*m+d,e[10]=h-x*m}else if(t.order==="XZY"){const h=o*c,p=o*l,d=a*c,x=a*l;e[0]=c*u,e[4]=-m,e[8]=l*u,e[1]=h*m+x,e[5]=o*u,e[9]=p*m-d,e[2]=d*m-p,e[6]=a*u,e[10]=x*m+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yh,t,Zh)}lookAt(t,e,n){const r=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),bi.crossVectors(n,ln),bi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),bi.crossVectors(n,ln)),bi.normalize(),$s.crossVectors(ln,bi),r[0]=bi.x,r[4]=$s.x,r[8]=ln.x,r[1]=bi.y,r[5]=$s.y,r[9]=ln.y,r[2]=bi.z,r[6]=$s.z,r[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],m=n[5],h=n[9],p=n[13],d=n[2],x=n[6],f=n[10],g=n[14],_=n[3],M=n[7],v=n[11],T=n[15],A=r[0],w=r[4],S=r[8],y=r[12],B=r[1],L=r[5],z=r[9],C=r[13],N=r[2],D=r[6],R=r[10],I=r[14],k=r[3],F=r[7],V=r[11],X=r[15];return s[0]=o*A+a*B+c*N+l*k,s[4]=o*w+a*L+c*D+l*F,s[8]=o*S+a*z+c*R+l*V,s[12]=o*y+a*C+c*I+l*X,s[1]=u*A+m*B+h*N+p*k,s[5]=u*w+m*L+h*D+p*F,s[9]=u*S+m*z+h*R+p*V,s[13]=u*y+m*C+h*I+p*X,s[2]=d*A+x*B+f*N+g*k,s[6]=d*w+x*L+f*D+g*F,s[10]=d*S+x*z+f*R+g*V,s[14]=d*y+x*C+f*I+g*X,s[3]=_*A+M*B+v*N+T*k,s[7]=_*w+M*L+v*D+T*F,s[11]=_*S+M*z+v*R+T*V,s[15]=_*y+M*C+v*I+T*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],m=t[6],h=t[10],p=t[14],d=t[3],x=t[7],f=t[11],g=t[15],_=c*p-l*h,M=a*p-l*m,v=a*h-c*m,T=o*p-l*u,A=o*h-c*u,w=o*m-a*u;return e*(x*_-f*M+g*v)-n*(d*_-f*T+g*A)+r*(d*M-x*T+g*w)-s*(d*v-x*A+f*w)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],m=t[9],h=t[10],p=t[11],d=t[12],x=t[13],f=t[14],g=t[15],_=e*a-n*o,M=e*c-r*o,v=e*l-s*o,T=n*c-r*a,A=n*l-s*a,w=r*l-s*c,S=u*x-m*d,y=u*f-h*d,B=u*g-p*d,L=m*f-h*x,z=m*g-p*x,C=h*g-p*f,N=_*C-M*z+v*L+T*B-A*y+w*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/N;return t[0]=(a*C-c*z+l*L)*D,t[1]=(r*z-n*C-s*L)*D,t[2]=(x*w-f*A+g*T)*D,t[3]=(h*A-m*w-p*T)*D,t[4]=(c*B-o*C-l*y)*D,t[5]=(e*C-r*B+s*y)*D,t[6]=(f*v-d*w-g*M)*D,t[7]=(u*w-h*v+p*M)*D,t[8]=(o*z-a*B+l*S)*D,t[9]=(n*B-e*z-s*S)*D,t[10]=(d*A-x*v+g*_)*D,t[11]=(m*v-u*A-p*_)*D,t[12]=(a*y-o*L-c*S)*D,t[13]=(e*L-n*y+r*S)*D,t[14]=(x*M-d*T-f*_)*D,t[15]=(u*T-m*M+h*_)*D,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,m=a+a,h=s*l,p=s*u,d=s*m,x=o*u,f=o*m,g=a*m,_=c*l,M=c*u,v=c*m,T=n.x,A=n.y,w=n.z;return r[0]=(1-(x+g))*T,r[1]=(p+v)*T,r[2]=(d-M)*T,r[3]=0,r[4]=(p-v)*A,r[5]=(1-(h+g))*A,r[6]=(f+_)*A,r[7]=0,r[8]=(d+M)*w,r[9]=(f-_)*w,r[10]=(1-(h+x))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let o=mr.set(r[0],r[1],r[2]).length();const a=mr.set(r[4],r[5],r[6]).length(),c=mr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Rn.copy(this);const l=1/o,u=1/a,m=1/c;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=m,Rn.elements[9]*=m,Rn.elements[10]*=m,e.setFromRotationMatrix(Rn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2*s/(e-t),m=2*s/(n-r),h=(e+t)/(e-t),p=(n+r)/(n-r);let d,x;if(c)d=s/(o-s),x=o*s/(o-s);else if(a===2e3)d=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===2001)d=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=m,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2/(e-t),m=2/(n-r),h=-(e+t)/(e-t),p=-(n+r)/(n-r);let d,x;if(c)d=1/(o-s),x=o/(o-s);else if(a===2e3)d=-2/(o-s),x=-(o+s)/(o-s);else if(a===2001)d=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=m,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mr=new H,Rn=new oe,Yh=new H(0,0,0),Zh=new H(1,1,1),bi=new H,$s=new H,ln=new H,rc=new oe,sc=new ki;class On{constructor(t=0,e=0,n=0,r=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],m=r[2],h=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ne(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sc.setFromEuler(this),this.setFromQuaternion(sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";let yl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$h=0;const oc=new H,gr=new ki,ri=new oe,js=new H,fs=new H,jh=new H,Jh=new ki,ac=new H(1,0,0),lc=new H(0,1,0),cc=new H(0,0,1),uc={type:"added"},Kh={type:"removed"},xr={type:"childadded",child:null},Sa={type:"childremoved",child:null};class Me extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new H,e=new On,n=new ki,r=new H(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new oe},normalMatrix:{value:new Jt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return oc.copy(t).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?js.copy(t):js.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(fs,js,this.up):ri.lookAt(js,fs,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(ri),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uc),xr.child=t,this.dispatchEvent(xr),xr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uc),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const m=c[l];s(t.shapes,m)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),m=o(t.shapes),h=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Me.DEFAULT_UP=new H(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ye extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qh={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,n),g=this._getHandJoint(l,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}const u=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],h=u.position.distanceTo(m.position),p=.02,d=.005;l.inputState.pinching&&h>p+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qh)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Js={h:0,s:0,l:0};function ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=se.workingColorSpace){if(t=Ml(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ba(o,s,t+1/3),this.g=ba(o,s,t),this.b=ba(o,s,t-1/3)}return se.colorSpaceToWorking(this,r),this}setStyle(t,e=dn){function n(s){s!==void 0&&parseFloat(s)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return se.workingToColorSpace(Je.copy(this),t),Math.round(ne(Je.r*255,0,255))*65536+Math.round(ne(Je.g*255,0,255))*256+Math.round(ne(Je.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Je.copy(this),e);const n=Je.r,r=Je.g,s=Je.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const m=o-a;switch(l=u<=.5?m/(o+a):m/(2-o-a),o){case n:c=(r-s)/m+(r<s?6:0);break;case r:c=(s-n)/m+2;break;case s:c=(n-r)/m+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=dn){se.workingToColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,r=Je.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Js);const n=Us(Ei.h,Js.h,e),r=Us(Ei.s,Js.s,e),s=Us(Ei.l,Js.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Dt;Dt.NAMES=Pu;class ra{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new ra(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bl extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Pn=new H,si=new H,Ea=new H,oi=new H,_r=new H,vr=new H,hc=new H,Ta=new H,Aa=new H,wa=new H,Ca=new Ce,Ra=new Ce,Pa=new Ce;class Fn{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Pn.subVectors(t,e),r.cross(Pn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Pn.subVectors(r,e),si.subVectors(n,e),Ea.subVectors(t,e);const o=Pn.dot(Pn),a=Pn.dot(si),c=Pn.dot(Ea),l=si.dot(si),u=si.dot(Ea),m=o*l-a*a;if(m===0)return s.set(0,0,0),null;const h=1/m,p=(l*c-a*u)*h,d=(o*u-a*c)*h;return s.set(1-p-d,d,p)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ca.setScalar(0),Ra.setScalar(0),Pa.setScalar(0),Ca.fromBufferAttribute(t,e),Ra.fromBufferAttribute(t,n),Pa.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ca,s.x),o.addScaledVector(Ra,s.y),o.addScaledVector(Pa,s.z),o}static isFrontFacing(t,e,n,r){return Pn.subVectors(n,e),si.subVectors(t,e),Pn.cross(si).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Pn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;_r.subVectors(r,n),vr.subVectors(s,n),Ta.subVectors(t,n);const c=_r.dot(Ta),l=vr.dot(Ta);if(c<=0&&l<=0)return e.copy(n);Aa.subVectors(t,r);const u=_r.dot(Aa),m=vr.dot(Aa);if(u>=0&&m<=u)return e.copy(r);const h=c*m-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(_r,o);wa.subVectors(t,s);const p=_r.dot(wa),d=vr.dot(wa);if(d>=0&&p<=d)return e.copy(s);const x=p*l-c*d;if(x<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(vr,a);const f=u*d-p*m;if(f<=0&&m-u>=0&&p-d>=0)return hc.subVectors(s,r),a=(m-u)/(m-u+(p-d)),e.copy(r).addScaledVector(hc,a);const g=1/(f+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(_r,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Hi{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),Qs.subVectors(this.max,ds),Mr.subVectors(t.a,ds),Sr.subVectors(t.b,ds),yr.subVectors(t.c,ds),Ti.subVectors(Sr,Mr),Ai.subVectors(yr,Sr),Yi.subVectors(Mr,yr);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Yi.z,Yi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Yi.z,0,-Yi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Yi.y,Yi.x,0];return!Da(e,Mr,Sr,yr,Qs)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Mr,Sr,yr,Qs))?!1:(to.crossVectors(Ti,Ai),e=[to.x,to.y,to.z],Da(e,Mr,Sr,yr,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ai=[new H,new H,new H,new H,new H,new H,new H,new H],Dn=new H,Ks=new Hi,Mr=new H,Sr=new H,yr=new H,Ti=new H,Ai=new H,Yi=new H,ds=new H,Qs=new H,to=new H,Zi=new H;function Da(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Zi.fromArray(i,s);const a=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),u=n.dot(Zi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Fe=new H,eo=new bt;let tf=0;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),r=Qe(r,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Du extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Lu extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}const ef=new Hi,ps=new H,La=new H;class hr{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ef.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(ps,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(La)),this.expandByPoint(ps.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let nf=0;const gn=new oe,Ia=new Me,br=new H,cn=new Hi,ms=new Hi,We=new H;class le extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sh(t)?Lu:Du)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(cn.min,ms.min),cn.expandByPoint(We),We.addVectors(cn.max,ms.max),cn.expandByPoint(We)):(cn.expandByPoint(ms.min),cn.expandByPoint(ms.max))}cn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)We.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(We));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)We.fromBufferAttribute(a,l),c&&(br.fromBufferAttribute(t,l),We.add(br)),r=Math.max(r,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new H,c[S]=new H;const l=new H,u=new H,m=new H,h=new bt,p=new bt,d=new bt,x=new H,f=new H;function g(S,y,B){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),m.fromBufferAttribute(n,B),h.fromBufferAttribute(s,S),p.fromBufferAttribute(s,y),d.fromBufferAttribute(s,B),u.sub(l),m.sub(l),p.sub(h),d.sub(h);const L=1/(p.x*d.y-d.x*p.y);isFinite(L)&&(x.copy(u).multiplyScalar(d.y).addScaledVector(m,-p.y).multiplyScalar(L),f.copy(m).multiplyScalar(p.x).addScaledVector(u,-d.x).multiplyScalar(L),a[S].add(x),a[y].add(x),a[B].add(x),c[S].add(f),c[y].add(f),c[B].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let S=0,y=_.length;S<y;++S){const B=_[S],L=B.start,z=B.count;for(let C=L,N=L+z;C<N;C+=3)g(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const M=new H,v=new H,T=new H,A=new H;function w(S){T.fromBufferAttribute(r,S),A.copy(T);const y=a[S];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),v.crossVectors(A,y);const L=v.dot(c[S])<0?-1:1;o.setXYZW(S,M.x,M.y,M.z,L)}for(let S=0,y=_.length;S<y;++S){const B=_[S],L=B.start,z=B.count;for(let C=L,N=L+z;C<N;C+=3)w(t.getX(C+0)),w(t.getX(C+1)),w(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new H,s=new H,o=new H,a=new H,c=new H,l=new H,u=new H,m=new H;if(t)for(let h=0,p=t.count;h<p;h+=3){const d=t.getX(h+0),x=t.getX(h+1),f=t.getX(h+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),u.subVectors(o,s),m.subVectors(r,s),u.cross(m),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),m.subVectors(r,s),u.cross(m),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,m=a.normalized,h=new l.constructor(c.length*u);let p=0,d=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let g=0;g<u;g++)h[d++]=l[p++]}return new Ie(h,u,m)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new le,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,m=l.length;u<m;u++){const h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let m=0,h=l.length;m<h;m++){const p=l[m];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],m=s[l];for(let h=0,p=m.length;h<p;h++)u.push(m[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let rf=0;class Wi extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const li=new H,Fa=new H,no=new H,wi=new H,Ua=new H,io=new H,Na=new H;class sa{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Fa.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(Fa);const s=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=wi.dot(this.direction),c=-wi.dot(no),l=wi.lengthSq(),u=Math.abs(1-o*o);let m,h,p,d;if(u>0)if(m=o*c-a,h=o*a-c,d=s*u,m>=0)if(h>=-d)if(h<=d){const x=1/u;m*=x,h*=x,p=m*(m+o*h+2*a)+h*(o*m+h+2*c)+l}else h=s,m=Math.max(0,-(o*h+a)),p=-m*m+h*(h+2*c)+l;else h=-s,m=Math.max(0,-(o*h+a)),p=-m*m+h*(h+2*c)+l;else h<=-d?(m=Math.max(0,-(-o*s+a)),h=m>0?-s:Math.min(Math.max(-s,-c),s),p=-m*m+h*(h+2*c)+l):h<=d?(m=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(m=Math.max(0,-(o*s+a)),h=m>0?s:Math.min(Math.max(-s,-c),s),p=-m*m+h*(h+2*c)+l);else h=o>0?-s:s,m=Math.max(0,-(o*h+a)),p=-m*m+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Fa).addScaledVector(no,h),p}intersectSphere(t,e){li.subVectors(t.center,this.origin);const n=li.dot(this.direction),r=li.dot(li)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(a=(t.min.z-h.z)*m,c=(t.max.z-h.z)*m):(a=(t.max.z-h.z)*m,c=(t.min.z-h.z)*m),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,r,s){Ua.subVectors(e,t),io.subVectors(n,t),Na.crossVectors(Ua,io);let o=this.direction.dot(Na),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wi.subVectors(this.origin,t);const c=a*this.direction.dot(io.crossVectors(wi,io));if(c<0)return null;const l=a*this.direction.dot(Ua.cross(wi));if(l<0||c+l>o)return null;const u=-a*wi.dot(Na);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fc=new oe,$i=new sa,ro=new hr,dc=new H,so=new H,oo=new H,ao=new H,Oa=new H,lo=new H,pc=new H,co=new H;class ee extends Me{constructor(t=new le,e=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){lo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],m=s[c];u!==0&&(Oa.fromBufferAttribute(m,t),o?lo.addScaledVector(Oa,u):lo.addScaledVector(Oa.sub(e),u))}e.add(lo)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),$i.copy(t.ray).recast(t.near),!(ro.containsPoint($i.origin)===!1&&($i.intersectSphere(ro,dc)===null||$i.origin.distanceToSquared(dc)>(t.far-t.near)**2))&&(fc.copy(s).invert(),$i.copy(t.ray).applyMatrix4(fc),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,m=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=h.length;d<x;d++){const f=h[d],g=o[f.materialIndex],_=Math.max(f.start,p.start),M=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,T=M;v<T;v+=3){const A=a.getX(v),w=a.getX(v+1),S=a.getX(v+2);r=uo(this,g,t,n,l,u,m,A,w,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{const d=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=d,g=x;f<g;f+=3){const _=a.getX(f),M=a.getX(f+1),v=a.getX(f+2);r=uo(this,o,t,n,l,u,m,_,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,x=h.length;d<x;d++){const f=h[d],g=o[f.materialIndex],_=Math.max(f.start,p.start),M=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,T=M;v<T;v+=3){const A=v,w=v+1,S=v+2;r=uo(this,g,t,n,l,u,m,A,w,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{const d=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let f=d,g=x;f<g;f+=3){const _=f,M=f+1,v=f+2;r=uo(this,o,t,n,l,u,m,_,M,v),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}}function sf(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;co.copy(a),co.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(co);return l<e.near||l>e.far?null:{distance:l,point:co.clone(),object:i}}function uo(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,so),i.getVertexPosition(c,oo),i.getVertexPosition(l,ao);const u=sf(i,t,e,n,so,oo,ao,pc);if(u){const m=new H;Fn.getBarycoord(pc,so,oo,ao,m),r&&(u.uv=Fn.getInterpolatedAttribute(r,a,c,l,m,new bt)),s&&(u.uv1=Fn.getInterpolatedAttribute(s,a,c,l,m,new bt)),o&&(u.normal=Fn.getInterpolatedAttribute(o,a,c,l,m,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new H,materialIndex:0};Fn.getNormal(so,oo,ao,h.normal),u.face=h,u.barycoord=m}return u}class of extends Me{constructor(){super(),this.isBone=!0,this.type="Bone"}}class us extends Ke{constructor(t=null,e=1,n=1,r,s,o,a,c,l=1003,u=1003,m,h){super(null,o,a,c,l,u,r,s,m,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mc extends Ie{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Er=new oe,gc=new oe,ho=[],xc=new Hi,af=new oe,gs=new ee,xs=new hr;class es extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),xc.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(xc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),xs.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),t.ray.intersectsSphere(xs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),gc.multiplyMatrices(n,Er),gs.matrixWorld=gc,gs.raycast(t,ho);for(let o=0,a=ho.length;o<a;o++){const c=ho[o];c.instanceId=s,c.object=this,e.push(c)}ho.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ba=new H,lf=new H,cf=new Jt;class Di{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Ba.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ba),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cf.getNormalMatrix(t),r=this.coplanarPoint(Ba).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new hr,uf=new bt(.5,.5),fo=new H;class oa{constructor(t=new Di,e=new Di,n=new Di,r=new Di,s=new Di,o=new Di){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],m=s[5],h=s[6],p=s[7],d=s[8],x=s[9],f=s[10],g=s[11],_=s[12],M=s[13],v=s[14],T=s[15];if(r[0].setComponents(l-o,p-u,g-d,T-_).normalize(),r[1].setComponents(l+o,p+u,g+d,T+_).normalize(),r[2].setComponents(l+a,p+m,g+x,T+M).normalize(),r[3].setComponents(l-a,p-m,g-x,T-M).normalize(),n)r[4].setComponents(c,h,f,v).normalize(),r[5].setComponents(l-c,p-h,g-f,T-v).normalize();else if(r[4].setComponents(l-c,p-h,g-f,T-v).normalize(),e===2e3)r[5].setComponents(l+c,p+h,g+f,T+v).normalize();else if(e===2001)r[5].setComponents(c,h,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);const e=uf.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(fo.x=r.normal.x>0?t.max.x:t.min.x,fo.y=r.normal.y>0?t.max.y:t.min.y,fo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class aa extends Wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wo=new H,Xo=new H,_c=new oe,_s=new sa,po=new hr,za=new H,vc=new H;class El extends Me{constructor(t=new le,e=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Wo.fromBufferAttribute(e,r-1),Xo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new Zt(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),po.radius+=s,t.ray.intersectsSphere(po)===!1)return;_c.copy(r).invert(),_s.copy(t.ray).applyMatrix4(_c);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=p,f=d-1;x<f;x+=l){const g=u.getX(x),_=u.getX(x+1),M=mo(this,t,_s,c,g,_,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(d-1),f=u.getX(p),g=mo(this,t,_s,c,x,f,d-1);g&&e.push(g)}}else{const p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=p,f=d-1;x<f;x+=l){const g=mo(this,t,_s,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=mo(this,t,_s,c,d-1,p,d-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function mo(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Wo.fromBufferAttribute(a,r),Xo.fromBufferAttribute(a,s),e.distanceSqToSegment(Wo,Xo,za,vc)>n)return;za.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(za);if(!(l<t.near||l>t.far))return{distance:l,point:vc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Mc=new H,Sc=new H;class hf extends El{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Mc.fromBufferAttribute(e,r),Sc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Mc.distanceTo(Sc);t.setAttribute("lineDistance",new Zt(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tl extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const yc=new oe,al=new sa,go=new hr,xo=new H;class Iu extends Me{constructor(t=new le,e=new Tl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),go.radius+=s,t.ray.intersectsSphere(go)===!1)return;yc.copy(r).invert(),al.copy(t.ray).applyMatrix4(yc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,m=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let d=h,x=p;d<x;d++){const f=l.getX(d);xo.fromBufferAttribute(m,f),bc(xo,f,c,r,t,e,this)}}else{const h=Math.max(0,o.start),p=Math.min(m.count,o.start+o.count);for(let d=h,x=p;d<x;d++)xo.fromBufferAttribute(m,d),bc(xo,d,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bc(i,t,e,n,r,s,o){const a=al.distanceSqToPoint(i);if(a<e){const c=new H;al.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Fu extends Ke{constructor(t=[],e=301,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uu extends Ke{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ns extends Ke{constructor(t,e,n=1014,r,s,o,a=1003,c=1003,l,u=1026,m=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:m};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ff extends ns{constructor(t,e=1014,n=301,r,s,o=1003,a=1003,c,l=1026){const u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Nu extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class rn extends le{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],m=[];let h=0,p=0;d("z","y","x",-1,-1,n,e,t,o,s,0),d("z","y","x",1,-1,n,e,-t,o,s,1),d("x","z","y",1,1,t,n,e,r,o,2),d("x","z","y",1,-1,t,n,-e,r,o,3),d("x","y","z",1,-1,t,e,n,r,s,4),d("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(m,2));function d(x,f,g,_,M,v,T,A,w,S,y){const B=v/w,L=T/S,z=v/2,C=T/2,N=A/2,D=w+1,R=S+1;let I=0,k=0;const F=new H;for(let V=0;V<R;V++){const X=V*L-C;for(let Z=0;Z<D;Z++){const rt=Z*B-z;F[x]=rt*_,F[f]=X*M,F[g]=N,l.push(F.x,F.y,F.z),F[x]=0,F[f]=0,F[g]=A>0?1:-1,u.push(F.x,F.y,F.z),m.push(Z/w),m.push(1-V/S),I+=1}}for(let V=0;V<S;V++)for(let X=0;X<w;X++){const Z=h+X+D*V,rt=h+X+D*(V+1),dt=h+(X+1)+D*(V+1),J=h+(X+1)+D*V;c.push(Z,rt,J),c.push(rt,dt,J),k+=6}a.addGroup(p,k,y),p+=k,h+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Al extends le{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=e/2,m=Math.PI/2*t,h=e,p=2*m+h,d=n*2+s,x=r+1,f=new H,g=new H;for(let _=0;_<=d;_++){let M=0,v=0,T=0,A=0;if(_<=n){const y=_/n,B=y*Math.PI/2;v=-u-t*Math.cos(B),T=t*Math.sin(B),A=-t*Math.cos(B),M=y*m}else if(_<=n+s){const y=(_-n)/s;v=-u+y*e,T=t,A=0,M=m+y*h}else{const y=(_-n-s)/n,B=y*Math.PI/2;v=u+t*Math.sin(B),T=t*Math.cos(B),A=t*Math.sin(B),M=m+h+y*m}const w=Math.max(0,Math.min(1,M/p));let S=0;_===0?S=.5/r:_===d&&(S=-.5/r);for(let y=0;y<=r;y++){const B=y/r,L=B*Math.PI*2,z=Math.sin(L),C=Math.cos(L);g.x=-T*C,g.y=v,g.z=T*z,a.push(g.x,g.y,g.z),f.set(-T*C,A,T*z),f.normalize(),c.push(f.x,f.y,f.z),l.push(B+S,w)}if(_>0){const y=(_-1)*x;for(let B=0;B<r;B++){const L=y+B,z=y+B+1,C=_*x+B,N=_*x+B+1;o.push(L,z,C),o.push(z,N,C)}}}this.setIndex(o),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Al(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class _e extends le{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],m=[],h=[],p=[];let d=0;const x=[],f=n/2;let g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(p,2));function _(){const v=new H,T=new H;let A=0;const w=(e-t)/n;for(let S=0;S<=s;S++){const y=[],B=S/s,L=B*(e-t)+t;for(let z=0;z<=r;z++){const C=z/r,N=C*c+a,D=Math.sin(N),R=Math.cos(N);T.x=L*D,T.y=-B*n+f,T.z=L*R,m.push(T.x,T.y,T.z),v.set(D,w,R).normalize(),h.push(v.x,v.y,v.z),p.push(C,1-B),y.push(d++)}x.push(y)}for(let S=0;S<r;S++)for(let y=0;y<s;y++){const B=x[y][S],L=x[y+1][S],z=x[y+1][S+1],C=x[y][S+1];(t>0||y!==0)&&(u.push(B,L,C),A+=3),(e>0||y!==s-1)&&(u.push(L,z,C),A+=3)}l.addGroup(g,A,0),g+=A}function M(v){const T=d,A=new bt,w=new H;let S=0;const y=v===!0?t:e,B=v===!0?1:-1;for(let z=1;z<=r;z++)m.push(0,f*B,0),h.push(0,B,0),p.push(.5,.5),d++;const L=d;for(let z=0;z<=r;z++){const N=z/r*c+a,D=Math.cos(N),R=Math.sin(N);w.x=y*R,w.y=f*B,w.z=y*D,m.push(w.x,w.y,w.z),h.push(0,B,0),A.x=D*.5+.5,A.y=R*.5*B+.5,p.push(A.x,A.y),d++}for(let z=0;z<r;z++){const C=T+z,N=L+z;v===!0?u.push(N,N+1,C):u.push(N+1,N,C),S+=3}l.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kn extends _e{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Kn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xs extends le{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new H,v=new H,T=new H;for(let A=0;A<e.length;A+=3)p(e[A+0],M),p(e[A+1],v),p(e[A+2],T),c(M,v,T,_)}function c(_,M,v,T){const A=T+1,w=[];for(let S=0;S<=A;S++){w[S]=[];const y=_.clone().lerp(v,S/A),B=M.clone().lerp(v,S/A),L=A-S;for(let z=0;z<=L;z++)z===0&&S===A?w[S][z]=y:w[S][z]=y.clone().lerp(B,z/L)}for(let S=0;S<A;S++)for(let y=0;y<2*(A-S)-1;y++){const B=Math.floor(y/2);y%2===0?(h(w[S][B+1]),h(w[S+1][B]),h(w[S][B])):(h(w[S][B+1]),h(w[S+1][B+1]),h(w[S+1][B]))}}function l(_){const M=new H;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(_),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const _=new H;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const v=f(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(v,1-T)}d(),m()}function m(){for(let _=0;_<o.length;_+=6){const M=o[_+0],v=o[_+2],T=o[_+4],A=Math.max(M,v,T),w=Math.min(M,v,T);A>.9&&w<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function h(_){s.push(_.x,_.y,_.z)}function p(_,M){const v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function d(){const _=new H,M=new H,v=new H,T=new H,A=new bt,w=new bt,S=new bt;for(let y=0,B=0;y<s.length;y+=9,B+=6){_.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),A.set(o[B+0],o[B+1]),w.set(o[B+2],o[B+3]),S.set(o[B+4],o[B+5]),T.copy(_).add(M).add(v).divideScalar(3);const L=f(T);x(A,B+0,_,L),x(w,B+2,M,L),x(S,B+4,v,L)}}function x(_,M,v,T){T<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=T/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.vertices,t.indices,t.radius,t.detail)}}class la extends Xs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new la(t.radius,t.detail)}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new bt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,r=[],s=[],o=[],a=new H,c=new oe;for(let p=0;p<=t;p++){const d=p/t;r[p]=this.getTangentAt(d,new H)}s[0]=new H,o[0]=new H;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),m=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),m<=l&&(l=m,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const d=Math.acos(ne(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,d))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(ne(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let d=1;d<=t;d++)s[d].applyMatrix4(c.makeRotationAxis(r[d],p*d)),o[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wl extends ti{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*m+this.aX,l=h*m+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class df extends wl{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Cl(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,m){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+m)+(c-a)/m;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const _o=new H,Ga=new Cl,Va=new Cl,ka=new Cl;class Rl extends ti{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new H){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(_o.subVectors(r[0],r[1]).add(r[0]),l=_o);const m=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(_o.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=_o),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let d=Math.pow(l.distanceToSquared(m),p),x=Math.pow(m.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(u),p);x<1e-4&&(x=1),d<1e-4&&(d=x),f<1e-4&&(f=x),Ga.initNonuniformCatmullRom(l.x,m.x,h.x,u.x,d,x,f),Va.initNonuniformCatmullRom(l.y,m.y,h.y,u.y,d,x,f),ka.initNonuniformCatmullRom(l.z,m.z,h.z,u.z,d,x,f)}else this.curveType==="catmullrom"&&(Ga.initCatmullRom(l.x,m.x,h.x,u.x,this.tension),Va.initCatmullRom(l.y,m.y,h.y,u.y,this.tension),ka.initCatmullRom(l.z,m.z,h.z,u.z,this.tension));return n.set(Ga.calc(c),Va.calc(c),ka.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new H().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ec(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function pf(i,t){const e=1-i;return e*e*t}function mf(i,t){return 2*(1-i)*i*t}function gf(i,t){return i*i*t}function Ns(i,t,e,n){return pf(i,t)+mf(i,e)+gf(i,n)}function xf(i,t){const e=1-i;return e*e*e*t}function _f(i,t){const e=1-i;return 3*e*e*i*t}function vf(i,t){return 3*(1-i)*i*i*t}function Mf(i,t){return i*i*i*t}function Os(i,t,e,n,r){return xf(i,t)+_f(i,e)+vf(i,n)+Mf(i,r)}class Ou extends ti{constructor(t=new bt,e=new bt,n=new bt,r=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new bt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Os(t,r.x,s.x,o.x,a.x),Os(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sf extends ti{constructor(t=new H,e=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new H){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Os(t,r.x,s.x,o.x,a.x),Os(t,r.y,s.y,o.y,a.y),Os(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bu extends ti{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends ti{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zu extends ti{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Ns(t,r.x,s.x,o.x),Ns(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends ti{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(Ns(t,r.x,s.x,o.x),Ns(t,r.y,s.y,o.y),Ns(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vu extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],m=r[o>r.length-3?r.length-1:o+2];return n.set(Ec(a,c.x,l.x,u.x,m.x),Ec(a,c.y,l.y,u.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new bt().fromArray(r))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:df,CatmullRomCurve3:Rl,CubicBezierCurve:Ou,CubicBezierCurve3:Sf,EllipseCurve:wl,LineCurve:Bu,LineCurve3:yf,QuadraticBezierCurve:zu,QuadraticBezierCurve3:Gu,SplineCurve:Vu});class bf extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new qo[r.type]().fromJSON(r))}return this}}class Tc extends bf{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Bu(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new zu(this.currentPoint.clone(),new bt(t,e),new bt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Ou(this.currentPoint.clone(),new bt(t,e),new bt(n,r),new bt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Vu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new wl(t,e,n,r,s,o,a,c);if(this.curves.length>0){const m=l.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ku extends Tc{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Tc().fromJSON(r))}return this}}function Ef(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Hu(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Rf(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,m=c;for(let h=e;h<r;h+=e){const p=i[h],d=i[h+1];p<a&&(a=p),d<c&&(c=d),p>u&&(u=p),d>m&&(m=d)}l=Math.max(u-a,m-c),l=l!==0?32767/l:0}return Vs(s,o,e,a,c,l,0),o}function Hu(i,t,e,n,r){let s;if(r===Gf(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Ac(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Ac(o/n|0,i[o],i[o+1],s);return s&&is(s,s.next)&&(Hs(s),s=s.next),s}function cr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(is(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vs(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Ff(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Af(i,n,r,s):Tf(i)){t.push(c.i,i.i,l.i),Hs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=wf(cr(i),t),Vs(i,t,e,n,r,s,2)):o===2&&Cf(i,t,e,n,r,s):Vs(cr(i),t,e,n,r,s,1);break}}}function Tf(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),m=Math.min(a,c,l),h=Math.max(r,s,o),p=Math.max(a,c,l);let d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=h&&d.y>=m&&d.y<=p&&ws(r,a,s,c,o,l,d.x,d.y)&&Ee(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Af(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Ee(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,m=s.y,h=o.y,p=Math.min(a,c,l),d=Math.min(u,m,h),x=Math.max(a,c,l),f=Math.max(u,m,h),g=ll(p,d,t,e,n),_=ll(x,f,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=p&&M.x<=x&&M.y>=d&&M.y<=f&&M!==r&&M!==o&&ws(a,u,c,m,l,h,M.x,M.y)&&Ee(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=p&&v.x<=x&&v.y>=d&&v.y<=f&&v!==r&&v!==o&&ws(a,u,c,m,l,h,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=x&&M.y>=d&&M.y<=f&&M!==r&&M!==o&&ws(a,u,c,m,l,h,M.x,M.y)&&Ee(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=d&&v.y<=f&&v!==r&&v!==o&&ws(a,u,c,m,l,h,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function wf(i,t){let e=i;do{const n=e.prev,r=e.next.next;!is(n,r)&&Xu(n,e,e.next,r)&&ks(n,r)&&ks(r,n)&&(t.push(n.i,e.i,r.i),Hs(e),Hs(e.next),e=i=r),e=e.next}while(e!==i);return cr(e)}function Cf(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Of(o,a)){let c=qu(o,a);o=cr(o,o.next),c=cr(c,c.next),Vs(o,t,e,n,r,s,0),Vs(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Rf(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Hu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Nf(l))}r.sort(Pf);for(let s=0;s<r.length;s++)e=Df(r[s],e);return e}function Pf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Df(i,t){const e=Lf(i,t);if(!e)return t;const n=qu(e,i);return cr(n,n.next),cr(e,e.next)}function Lf(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(is(i,e))return e;do{if(is(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>s&&(s=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Wu(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const m=Math.abs(r-e.y)/(n-e.x);ks(e,i)&&(m<u||m===u&&(e.x>o.x||e.x===o.x&&If(o,e)))&&(o=e,u=m)}e=e.next}while(e!==a);return o}function If(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Ff(i,t,e,n){let r=i;do r.z===0&&(r.z=ll(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Uf(r)}function Uf(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function ll(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wu(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function ws(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Wu(i,t,e,n,r,s,o,a)}function Of(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bf(i,t)&&(ks(i,t)&&ks(t,i)&&zf(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||is(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function is(i,t){return i.x===t.x&&i.y===t.y}function Xu(i,t,e,n){const r=Mo(Ee(i,t,e)),s=Mo(Ee(i,t,n)),o=Mo(Ee(e,n,i)),a=Mo(Ee(e,n,t));return!!(r!==s&&o!==a||r===0&&vo(i,e,t)||s===0&&vo(i,n,t)||o===0&&vo(e,i,n)||a===0&&vo(e,t,n))}function vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mo(i){return i>0?1:i<0?-1:0}function Bf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ks(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function zf(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qu(i,t){const e=cl(i.i,i.x,i.y),n=cl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ac(i,t,e,n){const r=cl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gf(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Vf{static triangulate(t,e,n=2){return Ef(t,e,n)}}class zr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return zr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];wc(t),Cc(n,t);let o=t.length;e.forEach(wc);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Cc(n,e[c]);const a=Vf.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function wc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Pl extends le{constructor(t=new ku([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Zt(r,3)),this.setAttribute("uv",new Zt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:kf;let M,v=!1,T,A,w,S;if(g){M=g.getSpacedPoints(u),v=!0,h=!1;const j=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,j),A=new H,w=new H,S=new H}h||(f=0,p=0,d=0,x=0);const y=a.extractPoints(l);let B=y.shape;const L=y.holes;if(!zr.isClockWise(B)){B=B.reverse();for(let j=0,Q=L.length;j<Q;j++){const it=L[j];zr.isClockWise(it)&&(L[j]=it.reverse())}}function C(j){const it=10000000000000001e-36;let mt=j[0];for(let O=1;O<=j.length;O++){const Et=O%j.length,St=j[Et],Ct=St.x-mt.x,ft=St.y-mt.y,U=Ct*Ct+ft*ft,b=Math.max(Math.abs(St.x),Math.abs(St.y),Math.abs(mt.x),Math.abs(mt.y)),Y=it*b*b;if(U<=Y){j.splice(Et,1),O--;continue}mt=St}}C(B),L.forEach(C);const N=L.length,D=B;for(let j=0;j<N;j++){const Q=L[j];B=B.concat(Q)}function R(j,Q,it){return Q||re("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Q,it)}const I=B.length;function k(j,Q,it){let mt,O,Et;const St=j.x-Q.x,Ct=j.y-Q.y,ft=it.x-j.x,U=it.y-j.y,b=St*St+Ct*Ct,Y=St*U-Ct*ft;if(Math.abs(Y)>Number.EPSILON){const st=Math.sqrt(b),ht=Math.sqrt(ft*ft+U*U),at=Q.x-Ct/st,It=Q.y+St/st,Mt=it.x-U/ht,kt=it.y+ft/ht,Xt=((Mt-at)*U-(kt-It)*ft)/(St*U-Ct*ft);mt=at+St*Xt-j.x,O=It+Ct*Xt-j.y;const gt=mt*mt+O*O;if(gt<=2)return new bt(mt,O);Et=Math.sqrt(gt/2)}else{let st=!1;St>Number.EPSILON?ft>Number.EPSILON&&(st=!0):St<-Number.EPSILON?ft<-Number.EPSILON&&(st=!0):Math.sign(Ct)===Math.sign(U)&&(st=!0),st?(mt=-Ct,O=St,Et=Math.sqrt(b)):(mt=St,O=Ct,Et=Math.sqrt(b/2))}return new bt(mt/Et,O/Et)}const F=[];for(let j=0,Q=D.length,it=Q-1,mt=j+1;j<Q;j++,it++,mt++)it===Q&&(it=0),mt===Q&&(mt=0),F[j]=k(D[j],D[it],D[mt]);const V=[];let X,Z=F.concat();for(let j=0,Q=N;j<Q;j++){const it=L[j];X=[];for(let mt=0,O=it.length,Et=O-1,St=mt+1;mt<O;mt++,Et++,St++)Et===O&&(Et=0),St===O&&(St=0),X[mt]=k(it[mt],it[Et],it[St]);V.push(X),Z=Z.concat(X)}let rt;if(f===0)rt=zr.triangulateShape(D,L);else{const j=[],Q=[];for(let it=0;it<f;it++){const mt=it/f,O=p*Math.cos(mt*Math.PI/2),Et=d*Math.sin(mt*Math.PI/2)+x;for(let St=0,Ct=D.length;St<Ct;St++){const ft=R(D[St],F[St],Et);et(ft.x,ft.y,-O),mt===0&&j.push(ft)}for(let St=0,Ct=N;St<Ct;St++){const ft=L[St];X=V[St];const U=[];for(let b=0,Y=ft.length;b<Y;b++){const st=R(ft[b],X[b],Et);et(st.x,st.y,-O),mt===0&&U.push(st)}mt===0&&Q.push(U)}}rt=zr.triangulateShape(j,Q)}const dt=rt.length,J=d+x;for(let j=0;j<I;j++){const Q=h?R(B[j],Z[j],J):B[j];v?(w.copy(T.normals[0]).multiplyScalar(Q.x),A.copy(T.binormals[0]).multiplyScalar(Q.y),S.copy(M[0]).add(w).add(A),et(S.x,S.y,S.z)):et(Q.x,Q.y,0)}for(let j=1;j<=u;j++)for(let Q=0;Q<I;Q++){const it=h?R(B[Q],Z[Q],J):B[Q];v?(w.copy(T.normals[j]).multiplyScalar(it.x),A.copy(T.binormals[j]).multiplyScalar(it.y),S.copy(M[j]).add(w).add(A),et(S.x,S.y,S.z)):et(it.x,it.y,m/u*j)}for(let j=f-1;j>=0;j--){const Q=j/f,it=p*Math.cos(Q*Math.PI/2),mt=d*Math.sin(Q*Math.PI/2)+x;for(let O=0,Et=D.length;O<Et;O++){const St=R(D[O],F[O],mt);et(St.x,St.y,m+it)}for(let O=0,Et=L.length;O<Et;O++){const St=L[O];X=V[O];for(let Ct=0,ft=St.length;Ct<ft;Ct++){const U=R(St[Ct],X[Ct],mt);v?et(U.x,U.y+M[u-1].y,M[u-1].x+it):et(U.x,U.y,m+it)}}}E(),G();function E(){const j=r.length/3;if(h){let Q=0,it=I*Q;for(let mt=0;mt<dt;mt++){const O=rt[mt];ct(O[2]+it,O[1]+it,O[0]+it)}Q=u+f*2,it=I*Q;for(let mt=0;mt<dt;mt++){const O=rt[mt];ct(O[0]+it,O[1]+it,O[2]+it)}}else{for(let Q=0;Q<dt;Q++){const it=rt[Q];ct(it[2],it[1],it[0])}for(let Q=0;Q<dt;Q++){const it=rt[Q];ct(it[0]+I*u,it[1]+I*u,it[2]+I*u)}}n.addGroup(j,r.length/3-j,0)}function G(){const j=r.length/3;let Q=0;W(D,Q),Q+=D.length;for(let it=0,mt=L.length;it<mt;it++){const O=L[it];W(O,Q),Q+=O.length}n.addGroup(j,r.length/3-j,1)}function W(j,Q){let it=j.length;for(;--it>=0;){const mt=it;let O=it-1;O<0&&(O=j.length-1);for(let Et=0,St=u+f*2;Et<St;Et++){const Ct=I*Et,ft=I*(Et+1),U=Q+mt+Ct,b=Q+O+Ct,Y=Q+O+ft,st=Q+mt+ft;pt(U,b,Y,st)}}}function et(j,Q,it){c.push(j),c.push(Q),c.push(it)}function ct(j,Q,it){ot(j),ot(Q),ot(it);const mt=r.length/3,O=_.generateTopUV(n,r,mt-3,mt-2,mt-1);ut(O[0]),ut(O[1]),ut(O[2])}function pt(j,Q,it,mt){ot(j),ot(Q),ot(mt),ot(Q),ot(it),ot(mt);const O=r.length/3,Et=_.generateSideWallUV(n,r,O-6,O-3,O-2,O-1);ut(Et[0]),ut(Et[1]),ut(Et[3]),ut(Et[1]),ut(Et[2]),ut(Et[3])}function ot(j){r.push(c[j*3+0]),r.push(c[j*3+1]),r.push(c[j*3+2])}function ut(j){s.push(j.x),s.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hf(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new qo[r.type]().fromJSON(r)),new Pl(n,t.options)}}const kf={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new bt(s,o),new bt(a,c),new bt(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],m=t[n*3+2],h=t[r*3],p=t[r*3+1],d=t[r*3+2],x=t[s*3],f=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new bt(o,1-c),new bt(l,1-m),new bt(h,1-d),new bt(x,1-g)]:[new bt(a,1-c),new bt(u,1-m),new bt(p,1-d),new bt(f,1-g)]}};function Hf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Mi extends Xs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Mi(t.radius,t.detail)}}class Bn extends Xs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bn(t.radius,t.detail)}}class Qn extends le{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,m=t/a,h=e/c,p=[],d=[],x=[],f=[];for(let g=0;g<u;g++){const _=g*h-o;for(let M=0;M<l;M++){const v=M*m-s;d.push(v,-_,0),x.push(0,0,1),f.push(M/a),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){const M=_+l*g,v=_+l*(g+1),T=_+1+l*(g+1),A=_+1+l*g;p.push(M,v,A),p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ne extends le{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],m=new H,h=new H,p=[],d=[],x=[],f=[];for(let g=0;g<=n;g++){const _=[],M=g/n;let v=0;g===0&&o===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const A=T/e;m.x=-t*Math.cos(r+A*s)*Math.sin(o+M*a),m.y=t*Math.cos(o+M*a),m.z=t*Math.sin(r+A*s)*Math.sin(o+M*a),d.push(m.x,m.y,m.z),h.copy(m).normalize(),x.push(h.x,h.y,h.z),f.push(A+v,1-M),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const M=u[g][_+1],v=u[g][_],T=u[g+1][_],A=u[g+1][_+1];(g!==0||o>0)&&p.push(M,v,A),(g!==n-1||c<Math.PI)&&p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ca extends le{constructor(t=new Gu(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,c=new H,l=new bt;let u=new H;const m=[],h=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(p,2));function x(){for(let M=0;M<e;M++)f(M);f(s===!1?e:0),_(),g()}function f(M){u=t.getPointAt(M/e,u);const v=o.normals[M],T=o.binormals[M];for(let A=0;A<=r;A++){const w=A/r*Math.PI*2,S=Math.sin(w),y=-Math.cos(w);c.x=y*v.x+S*T.x,c.y=y*v.y+S*T.y,c.z=y*v.z+S*T.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,m.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=r;v++){const T=(r+1)*(M-1)+(v-1),A=(r+1)*M+(v-1),w=(r+1)*M+v,S=(r+1)*(M-1)+v;d.push(T,A,S),d.push(A,w,S)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=r;v++)l.x=M/e,l.y=v/r,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ca(new qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=rs(i[e]);for(const r in n)t[r]=n[r]}return t}function Wf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Xf={clone:rs,merge:tn};var qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zf extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Re extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $f extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jf extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jf extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Dl extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Zu extends Dl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ha=new oe,Rc=new H,Pc=new H;class $u{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rc),Pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pc),e.updateMatrixWorld(),Ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ha,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===2001||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const So=new H,yo=new ki,Gn=new H;class ju extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,yo,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,yo,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(So,yo,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,yo,Gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new H,Dc=new bt,Lc=new bt;class en extends ju{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Lc),e.subVectors(Lc,Dc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Kf extends $u{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}}class Zr extends Dl{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ua extends ju{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Qf extends $u{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class td extends Dl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Qf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Tr=-90,Ar=1;class ed extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new en(Tr,Ar,t,e);r.layers=this.layers,this.add(r);const s=new en(Tr,Ar,t,e);s.layers=this.layers,this.add(s);const o=new en(Tr,Ar,t,e);o.layers=this.layers,this.add(o);const a=new en(Tr,Ar,t,e);a.layers=this.layers,this.add(a);const c=new en(Tr,Ar,t,e);c.layers=this.layers,this.add(c);const l=new en(Tr,Ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,m=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,h,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class nd extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ic=new oe;class id{constructor(t,e,n=0,r=1/0){this.ray=new sa(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ic.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ic),this}intersectObject(t,e=!0,n=[]){return ul(t,this,n,e),n.sort(Fc),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)ul(t[r],this,n,e);return n.sort(Fc),n}}function Fc(i,t){return i.distance-t.distance}function ul(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)ul(s[o],t,e,!0)}}function Uc(i,t,e,n){const r=rd(n);switch(e){case 1021:return i*t;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rd(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Ju(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function sd(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,m=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,c,l){const u=c.array,m=c.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,u);else{m.sort((p,d)=>p.start-d.start);let h=0;for(let p=1;p<m.length;p++){const d=m[h],x=m[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++h,m[h]=x)}m.length=h+1;for(let p=0,d=m.length;p<d;p++){const x=m[p];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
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
}`,Zd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$d=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jd=`uniform bool receiveShadow;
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
#endif`,Kd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,rp=`uniform sampler2D dfgLUT;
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
}`,sp=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Np=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,wm=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Lm=`#define TOON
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
}`,Im=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Nm=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:od,alphahash_pars_fragment:ad,alphamap_fragment:ld,alphamap_pars_fragment:cd,alphatest_fragment:ud,alphatest_pars_fragment:hd,aomap_fragment:fd,aomap_pars_fragment:dd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:xd,bsdfs:_d,iridescence_fragment:vd,bumpmap_pars_fragment:Md,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:bd,clipping_planes_vertex:Ed,color_fragment:Td,color_pars_fragment:Ad,color_pars_vertex:wd,color_vertex:Cd,common:Rd,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Ld,displacementmap_vertex:Id,emissivemap_fragment:Fd,emissivemap_pars_fragment:Ud,colorspace_fragment:Nd,colorspace_pars_fragment:Od,envmap_fragment:Bd,envmap_common_pars_fragment:zd,envmap_pars_fragment:Gd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:Kd,envmap_vertex:kd,fog_vertex:Hd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:qd,gradientmap_pars_fragment:Yd,lightmap_pars_fragment:Zd,lights_lambert_fragment:$d,lights_lambert_pars_fragment:jd,lights_pars_begin:Jd,lights_toon_fragment:Qd,lights_toon_pars_fragment:tp,lights_phong_fragment:ep,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:rp,lights_fragment_begin:sp,lights_fragment_maps:op,lights_fragment_end:ap,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:hp,map_fragment:fp,map_pars_fragment:dp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:xp,morphinstance_vertex:_p,morphcolor_vertex:vp,morphnormal_vertex:Mp,morphtarget_pars_vertex:Sp,morphtarget_vertex:yp,normal_fragment_begin:bp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:Ap,normal_vertex:wp,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Lp,opaque_fragment:Ip,packing:Fp,premultiplied_alpha_fragment:Up,project_vertex:Np,dithering_fragment:Op,dithering_pars_fragment:Bp,roughnessmap_fragment:zp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:kp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:Zp,specularmap_fragment:$p,specularmap_pars_fragment:jp,tonemapping_fragment:Jp,tonemapping_pars_fragment:Kp,transmission_fragment:Qp,transmission_pars_fragment:tm,uv_pars_fragment:em,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:rm,background_vert:sm,background_frag:om,backgroundCube_vert:am,backgroundCube_frag:lm,cube_vert:cm,cube_frag:um,depth_vert:hm,depth_frag:fm,distance_vert:dm,distance_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:xm,linedashed_frag:_m,meshbasic_vert:vm,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:ym,meshmatcap_vert:bm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:Am,meshphong_vert:wm,meshphong_frag:Cm,meshphysical_vert:Rm,meshphysical_frag:Pm,meshtoon_vert:Dm,meshtoon_frag:Lm,points_vert:Im,points_frag:Fm,shadow_vert:Um,shadow_frag:Nm,sprite_vert:Om,sprite_frag:Bm},Tt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Zn={basic:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:tn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:tn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:tn([Tt.points,Tt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:tn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:tn([Tt.common,Tt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:tn([Tt.sprite,Tt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:tn([Tt.common,Tt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:tn([Tt.lights,Tt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Zn.physical={uniforms:tn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const bo={r:0,b:0,g:0},Ji=new On,zm=new oe;function Gm(i,t,e,n,r,s){const o=new Dt(0);let a=r===!0?0:1,c,l,u=null,m=0,h=null;function p(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function d(_){let M=!1;const v=p(_);v===null?f(o,a):v&&v.isColor&&(f(v,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){const v=p(M);v&&(v.isCubeTexture||v.mapping===306)?(l===void 0&&(l=new ee(new rn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:rs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Ji.copy(M.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(Ji)),l.material.toneMapped=se.getTransfer(v.colorSpace)!==he,(u!==v||m!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,m=v.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ee(new Qn(2,2),new mn({name:"BackgroundMaterial",uniforms:rs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=se.getTransfer(v.colorSpace)!==he,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||m!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,m=v.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,M){_.getRGB(bo,Yu(i)),e.buffers.color.setClear(bo.r,bo.g,bo.b,M,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,f(o,a)},render:d,addToRenderList:x,dispose:g}}function Vm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(L,z,C,N,D){let R=!1;const I=m(L,N,C,z);s!==I&&(s=I,l(s.object)),R=p(L,N,C,D),R&&d(L,N,C,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,v(L,z,C,N),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function m(L,z,C,N){const D=N.wireframe===!0;let R=n[z.id];R===void 0&&(R={},n[z.id]=R);const I=L.isInstancedMesh===!0?L.id:0;let k=R[I];k===void 0&&(k={},R[I]=k);let F=k[C.id];F===void 0&&(F={},k[C.id]=F);let V=F[D];return V===void 0&&(V=h(c()),F[D]=V),V}function h(L){const z=[],C=[],N=[];for(let D=0;D<e;D++)z[D]=0,C[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:C,attributeDivisors:N,object:L,attributes:{},index:null}}function p(L,z,C,N){const D=s.attributes,R=z.attributes;let I=0;const k=C.getAttributes();for(const F in k)if(k[F].location>=0){const X=D[F];let Z=R[F];if(Z===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),X===void 0||X.attribute!==Z||Z&&X.data!==Z.data)return!0;I++}return s.attributesNum!==I||s.index!==N}function d(L,z,C,N){const D={},R=z.attributes;let I=0;const k=C.getAttributes();for(const F in k)if(k[F].location>=0){let X=R[F];X===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));const Z={};Z.attribute=X,X&&X.data&&(Z.data=X.data),D[F]=Z,I++}s.attributes=D,s.attributesNum=I,s.index=N}function x(){const L=s.newAttributes;for(let z=0,C=L.length;z<C;z++)L[z]=0}function f(L){g(L,0)}function g(L,z){const C=s.newAttributes,N=s.enabledAttributes,D=s.attributeDivisors;C[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),D[L]!==z&&(i.vertexAttribDivisor(L,z),D[L]=z)}function _(){const L=s.newAttributes,z=s.enabledAttributes;for(let C=0,N=z.length;C<N;C++)z[C]!==L[C]&&(i.disableVertexAttribArray(C),z[C]=0)}function M(L,z,C,N,D,R,I){I===!0?i.vertexAttribIPointer(L,z,C,D,R):i.vertexAttribPointer(L,z,C,N,D,R)}function v(L,z,C,N){x();const D=N.attributes,R=C.getAttributes(),I=z.defaultAttributeValues;for(const k in R){const F=R[k];if(F.location>=0){let V=D[k];if(V===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(V=L.instanceColor)),V!==void 0){const X=V.normalized,Z=V.itemSize,rt=t.get(V);if(rt===void 0)continue;const dt=rt.buffer,J=rt.type,E=rt.bytesPerElement,G=J===i.INT||J===i.UNSIGNED_INT||V.gpuType===1013;if(V.isInterleavedBufferAttribute){const W=V.data,et=W.stride,ct=V.offset;if(W.isInstancedInterleavedBuffer){for(let pt=0;pt<F.locationSize;pt++)g(F.location+pt,W.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pt=0;pt<F.locationSize;pt++)f(F.location+pt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let pt=0;pt<F.locationSize;pt++)M(F.location+pt,Z/F.locationSize,J,X,et*E,(ct+Z/F.locationSize*pt)*E,G)}else{if(V.isInstancedBufferAttribute){for(let W=0;W<F.locationSize;W++)g(F.location+W,V.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let W=0;W<F.locationSize;W++)f(F.location+W);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let W=0;W<F.locationSize;W++)M(F.location+W,Z/F.locationSize,J,X,Z*E,Z/F.locationSize*W*E,G)}}else if(I!==void 0){const X=I[k];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(F.location,X);break;case 3:i.vertexAttrib3fv(F.location,X);break;case 4:i.vertexAttrib4fv(F.location,X);break;default:i.vertexAttrib1fv(F.location,X)}}}}_()}function T(){y();for(const L in n){const z=n[L];for(const C in z){const N=z[C];for(const D in N){const R=N[D];for(const I in R)u(R[I].object),delete R[I];delete N[D]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;const z=n[L.id];for(const C in z){const N=z[C];for(const D in N){const R=N[D];for(const I in R)u(R[I].object),delete R[I];delete N[D]}}delete n[L.id]}function w(L){for(const z in n){const C=n[z];for(const N in C){const D=C[N];if(D[L.id]===void 0)continue;const R=D[L.id];for(const I in R)u(R[I].object),delete R[I];delete D[L.id]}}}function S(L){for(const z in n){const C=n[z],N=L.isInstancedMesh===!0?L.id:0,D=C[N];if(D!==void 0){for(const R in D){const I=D[R];for(const k in I)u(I[k].object),delete I[k];delete D[R]}delete C[N],Object.keys(C).length===0&&delete n[z]}}}function y(){B(),o=!0,s!==r&&(s=r,l(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:y,resetDefaultState:B,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function km(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,m){m!==0&&(i.drawArraysInstanced(n,l,u,m),e.update(u,n,m))}function a(l,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,m);let p=0;for(let d=0;d<m;d++)p+=u[d];e.update(p,n,1)}function c(l,u,m,h){if(m===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<l.length;d++)o(l[d],u[d],h[d]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,m);let d=0;for(let x=0;x<m;x++)d+=u[x]*h[x];e.update(d,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hm(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==1023&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const S=w===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==1009&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==1015&&!S)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(Yt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const m=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:A}}function Wm(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Di,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){const p=m.length!==0||h||n!==0||r;return r=h,n=m.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,h){e=u(m,h,0)},this.setState=function(m,h,p){const d=m.clippingPlanes,x=m.clipIntersection,f=m.clipShadows,g=i.get(m);if(!r||d===null||d.length===0||s&&!f)s?u(null):l();else{const _=s?0:n,M=_*4;let v=g.clippingState||null;c.value=v,v=u(d,h,M,p);for(let T=0;T!==M;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,h,p,d){const x=m!==null?m.length:0;let f=null;if(x!==0){if(f=c.value,d!==!0||f===null){const g=p+x*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<g)&&(f=new Float32Array(g));for(let M=0,v=p;M!==x;++M,v+=4)o.copy(m[M]).applyMatrix4(_,a),o.normal.toArray(f,v),f[v+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}const Bi=4,Nc=[.125,.215,.35,.446,.526,.582],or=20,Xm=256,vs=new ua,Oc=new Dt;let Wa=null,Xa=0,qa=0,Ya=!1;const qm=new H;class Bc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=qm}=s;Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Wa,Xa,qa),this._renderer.xr.enabled=Ya,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:ts,depthBuffer:!1},r=zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zc(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ym(s)),this._blurMaterial=$m(s,t,e),this._ggxMaterial=Zm(s,t,e)}return r}_compileMaterial(t){const e=new ee(new le,t);this._renderer.compile(e,vs)}_sceneToCubeUV(t,e,n,r,s){const c=new en(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],m=this._renderer,h=m.autoClear,p=m.toneMapping;m.getClearColor(Oc),m.toneMapping=0,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(r),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ee(new rn,new nn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,f=x.material;let g=!1;const _=t.background;_?_.isColor&&(f.color.copy(_),t.background=null,g=!0):(f.color.copy(Oc),g=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const T=this._cubeSize;wr(r,v*T,M>2?T:0,T,T),m.setRenderTarget(r),g&&m.render(x,c),m.render(t,c)}m.toneMapping=p,m.autoClear=h,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,vs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),m=Math.sqrt(l*l-u*u),h=0+l*1.25,p=m*h,{_lodMax:d}=this,x=this._sizeLods[n],f=3*x*(n>d-Bi?n-d+Bi:0),g=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=d-e,wr(s,f,g,3*x,2*x),r.setRenderTarget(s),r.render(a,vs),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=d-n,wr(t,f,g,3*x,2*x),r.setRenderTarget(t),r.render(a,vs)}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&re("blur direction must be either latitudinal or longitudinal!");const u=3,m=this._lodMeshes[r];m.material=l;const h=l.uniforms,p=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*or-1),x=s/d,f=isFinite(s)?1+Math.floor(u*x):or;f>or&&Yt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${or}`);const g=[];let _=0;for(let w=0;w<or;++w){const S=w/x,y=Math.exp(-S*S/2);g.push(y),w===0?_+=y:w<f&&(_+=2*y)}for(let w=0;w<g.length;w++)g[w]=g[w]/_;h.envMap.value=t.texture,h.samples.value=f,h.weights.value=g,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=d,h.mipInt.value=M-n;const v=this._sizeLods[r],T=3*v*(r>M-Bi?r-M+Bi:0),A=4*(this._cubeSize-v);wr(e,T,A,3*v,2*v),c.setRenderTarget(e),c.render(m,vs)}}function Ym(i){const t=[],e=[],n=[];let r=i;const s=i-Bi+1+Nc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Bi?c=Nc[o-i+Bi-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),u=-l,m=1+l,h=[u,u,m,u,m,m,u,u,m,m,u,m],p=6,d=6,x=3,f=2,g=1,_=new Float32Array(x*d*p),M=new Float32Array(f*d*p),v=new Float32Array(g*d*p);for(let A=0;A<p;A++){const w=A%3*2/3-1,S=A>2?0:-1,y=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];_.set(y,x*d*A),M.set(h,f*d*A);const B=[A,A,A,A,A,A];v.set(B,g*d*A)}const T=new le;T.setAttribute("position",new Ie(_,x)),T.setAttribute("uv",new Ie(M,f)),T.setAttribute("faceIndex",new Ie(v,g)),n.push(new ee(T,null)),r>Bi&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function zc(i,t,e){const n=new wn(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Zm(i,t,e){return new mn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Xm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ha(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function $m(i,t,e){const n=new Float32Array(or),r=new H(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ha(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Gc(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ha(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vc(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ha(){return`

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
	`}class Ku extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Fu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rn(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new ee(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new ed(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}function jm(i){let t=new WeakMap,e=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===303||p===304)if(t.has(h)){const d=t.get(h).texture;return a(d,h.mapping)}else{const d=h.image;if(d&&d.height>0){const x=new Ku(d.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){const p=h.mapping,d=p===303||p===304,x=p===301||p===302;if(d||x){let f=e.get(h);const g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Bc(i)),f=d?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{const _=h.image;return d&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Bc(i)),f=d?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function a(h,p){return p===303?h.mapping=301:p===304&&(h.mapping=302),h}function c(h){let p=0;const d=6;for(let x=0;x<d;x++)h[x]!==void 0&&p++;return p===d}function l(h){const p=h.target;p.removeEventListener("dispose",l);const d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function Jm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Ho("WebGLRenderer: "+n+" extension not supported."),r}}}function Km(i,t,e,n){const r={},s=new WeakMap;function o(m){const h=m.target;h.index!==null&&t.remove(h.index);for(const d in h.attributes)t.remove(h.attributes[d]);h.removeEventListener("dispose",o),delete r[h.id];const p=s.get(h);p&&(t.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(m,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function c(m){const h=m.attributes;for(const p in h)t.update(h[p],i.ARRAY_BUFFER)}function l(m){const h=[],p=m.index,d=m.attributes.position;let x=0;if(d===void 0)return;if(p!==null){const _=p.array;x=p.version;for(let M=0,v=_.length;M<v;M+=3){const T=_[M+0],A=_[M+1],w=_[M+2];h.push(T,A,A,w,w,T)}}else{const _=d.array;x=d.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const T=M+0,A=M+1,w=M+2;h.push(T,A,A,w,w,T)}}const f=new(d.count>=65535?Lu:Du)(h,1);f.version=x;const g=s.get(m);g&&t.remove(g),s.set(m,f)}function u(m){const h=s.get(m);if(h){const p=m.index;p!==null&&h.version<p.version&&l(m)}else l(m);return s.get(m)}return{get:a,update:c,getWireframeAttribute:u}}function Qm(i,t,e){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,p){i.drawElements(n,p,s,h*o),e.update(p,n,1)}function l(h,p,d){d!==0&&(i.drawElementsInstanced(n,p,s,h*o,d),e.update(p,n,d))}function u(h,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,d);let f=0;for(let g=0;g<d;g++)f+=p[g];e.update(f,n,1)}function m(h,p,d,x){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)l(h[g]/o,p[g],x[g]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,x,0,d);let g=0;for(let _=0;_<d;_++)g+=p[_]*x[_];e.update(g,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=m}function t0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function e0(i,t,e){const n=new WeakMap,r=new Ce;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==m){let B=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",B)};var p=B;h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;d===!0&&(v=1),x===!0&&(v=2),f===!0&&(v=3);let T=a.attributes.position.count*v,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const w=new Float32Array(T*A*4*m),S=new Ru(w,T,A,m);S.type=1015,S.needsUpdate=!0;const y=v*4;for(let L=0;L<m;L++){const z=g[L],C=_[L],N=M[L],D=T*A*4*L;for(let R=0;R<z.count;R++){const I=R*y;d===!0&&(r.fromBufferAttribute(z,R),w[D+I+0]=r.x,w[D+I+1]=r.y,w[D+I+2]=r.z,w[D+I+3]=0),x===!0&&(r.fromBufferAttribute(C,R),w[D+I+4]=r.x,w[D+I+5]=r.y,w[D+I+6]=r.z,w[D+I+7]=0),f===!0&&(r.fromBufferAttribute(N,R),w[D+I+8]=r.x,w[D+I+9]=r.y,w[D+I+10]=r.z,w[D+I+11]=N.itemSize===4?r.w:1)}}h={count:m,texture:S,size:new bt(T,A)},n.set(a,h),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];const x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function n0(i,t,e,n,r){let s=new WeakMap;function o(l){const u=r.render.frame,m=l.geometry,h=t.get(l,m);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const i0={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function r0(i,t,e,n,r){const s=new wn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),o=new wn(t,e,{type:1016,depthBuffer:!1,stencilBuffer:!1}),a=new le;a.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const c=new Zf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ee(a,c),u=new ua(-1,1,1,-1,0,1);let m=null,h=null,p=!1,d,x=null,f=[],g=!1;this.setSize=function(_,M){s.setSize(_,M),o.setSize(_,M);for(let v=0;v<f.length;v++){const T=f[v];T.setSize&&T.setSize(_,M)}},this.setEffects=function(_){f=_,g=f.length>0&&f[0].isRenderPass===!0;const M=s.width,v=s.height;for(let T=0;T<f.length;T++){const A=f[T];A.setSize&&A.setSize(M,v)}},this.begin=function(_,M){if(p||_.toneMapping===0&&f.length===0)return!1;if(x=M,M!==null){const v=M.width,T=M.height;(s.width!==v||s.height!==T)&&this.setSize(v,T)}return g===!1&&_.setRenderTarget(s),d=_.toneMapping,_.toneMapping=0,!0},this.hasRenderPass=function(){return g},this.end=function(_,M){_.toneMapping=d,p=!0;let v=s,T=o;for(let A=0;A<f.length;A++){const w=f[A];if(w.enabled!==!1&&(w.render(_,T,v,M),w.needsSwap!==!1)){const S=v;v=T,T=S}}if(m!==_.outputColorSpace||h!==_.toneMapping){m=_.outputColorSpace,h=_.toneMapping,c.defines={},se.getTransfer(m)===he&&(c.defines.SRGB_TRANSFER="");const A=i0[h];A&&(c.defines[A]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(x),_.render(l,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}const Qu=new Ke,hl=new ns(1,1),th=new Ru,eh=new qh,nh=new Fu,kc=[],Hc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),qc=new Float32Array(4);function hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=kc[r];if(s===void 0&&(s=new Float32Array(r),kc[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fa(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function c0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Ve(e,n))return;qc.set(n),i.uniformMatrix2fv(this.addr,!1,qc),ke(e,n)}}function u0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Ve(e,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),ke(e,n)}}function h0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Ve(e,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),ke(e,n)}}function f0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function g0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function M0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(hl.compareFunction=e.isReversedDepthBuffer()?518:515,s=hl):s=Qu,e.setTexture2D(t||s,r)}function S0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||eh,r)}function y0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||nh,r)}function b0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||th,r)}function E0(i){switch(i){case 5126:return s0;case 35664:return o0;case 35665:return a0;case 35666:return l0;case 35674:return c0;case 35675:return u0;case 35676:return h0;case 5124:case 35670:return f0;case 35667:case 35671:return d0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return b0}}function T0(i,t){i.uniform1fv(this.addr,t)}function A0(i,t){const e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function w0(i,t){const e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function C0(i,t){const e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function R0(i,t){const e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P0(i,t){const e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D0(i,t){const e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L0(i,t){i.uniform1iv(this.addr,t)}function I0(i,t){i.uniform2iv(this.addr,t)}function F0(i,t){i.uniform3iv(this.addr,t)}function U0(i,t){i.uniform4iv(this.addr,t)}function N0(i,t){i.uniform1uiv(this.addr,t)}function O0(i,t){i.uniform2uiv(this.addr,t)}function B0(i,t){i.uniform3uiv(this.addr,t)}function z0(i,t){i.uniform4uiv(this.addr,t)}function G0(i,t,e){const n=this.cache,r=t.length,s=fa(e,r);Ve(n,s)||(i.uniform1iv(this.addr,s),ke(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=hl:o=Qu;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function V0(i,t,e){const n=this.cache,r=t.length,s=fa(e,r);Ve(n,s)||(i.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||eh,s[o])}function k0(i,t,e){const n=this.cache,r=t.length,s=fa(e,r);Ve(n,s)||(i.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||nh,s[o])}function H0(i,t,e){const n=this.cache,r=t.length,s=fa(e,r);Ve(n,s)||(i.uniform1iv(this.addr,s),ke(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||th,s[o])}function W0(i){switch(i){case 5126:return T0;case 35664:return A0;case 35665:return w0;case 35666:return C0;case 35674:return R0;case 35675:return P0;case 35676:return D0;case 5124:case 35670:return L0;case 35667:case 35671:return I0;case 35668:case 35672:return F0;case 35669:case 35673:return U0;case 5125:return N0;case 36294:return O0;case 36295:return B0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return H0}}class X0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}}class q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}}class Y0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Za=/(\w+)(\])?(\[|\.)?/g;function Yc(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){const n=i.name,r=n.length;for(Za.lastIndex=0;;){const s=Za.exec(n),o=Za.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Yc(e,l===void 0?new X0(a,i,t):new q0(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Y0(a),Yc(e,m)),e=m}}}class Fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Z0(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Zc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const $0=37297;let j0=0;function J0(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $c=new Jt;function K0(i){se._getMatrix($c,se.workingColorSpace,i);const t=`mat3( ${$c.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Vo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+J0(i.getShaderSource(t),a)}else return s}function Q0(i,t){const e=K0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const tg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function eg(i,t){const e=tg[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Eo=new H;function ng(){se.getLuminanceCoefficients(Eo);const i=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function rg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cs(i){return i!==""}function Jc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const og=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(i){return i.replace(og,lg)}const ag=new Map;function lg(i,t){let e=Kt[t];if(e===void 0){const n=ag.get(t);if(n!==void 0)e=Kt[n],Yt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fl(e)}const cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(cg,ug)}function ug(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const hg={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function fg(i){return hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dg={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function pg(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":dg[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const mg={302:"ENVMAP_MODE_REFRACTION"};function gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xg={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function _g(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xg[i.combine]||"ENVMAP_BLENDING_NONE"}function vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mg(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=fg(e),l=pg(e),u=gg(e),m=_g(e),h=vg(e),p=ig(e),d=rg(s),x=r.createProgram();let f,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Cs).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Cs).join(`
`),g.length>0&&(g+=`
`)):(f=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),g=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?Kt.tonemapping_pars_fragment:"",e.toneMapping!==0?eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Q0("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),o=fl(o),o=Jc(o,e),o=Kc(o,e),a=fl(a),a=Jc(a,e),a=Kc(a,e),o=Qc(o),a=Qc(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=_+f+o,v=_+g+a,T=Zc(r,r.VERTEX_SHADER,M),A=Zc(r,r.FRAGMENT_SHADER,v);r.attachShader(x,T),r.attachShader(x,A),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(L){if(i.debug.checkShaderErrors){const z=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(T)||"",N=r.getShaderInfoLog(A)||"",D=z.trim(),R=C.trim(),I=N.trim();let k=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,A);else{const V=jc(r,T,"vertex"),X=jc(r,A,"fragment");re("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+V+`
`+X)}else D!==""?Yt("WebGLProgram: Program Info Log:",D):(R===""||I==="")&&(F=!1);F&&(L.diagnostics={runnable:k,programLog:D,vertexShader:{log:R,prefix:f},fragmentShader:{log:I,prefix:g}})}r.deleteShader(T),r.deleteShader(A),S=new Fo(r,x),y=sg(r,x)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(x,$0)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let Sg=0;class yg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bg(t),e.set(t,n)),n}}class bg{constructor(t){this.id=Sg++,this.code=t,this.usedTimes=0}}function Eg(i,t,e,n,r,s){const o=new yl,a=new yg,c=new Set,l=[],u=new Map,m=n.logarithmicDepthBuffer;let h=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,y,B,L,z){const C=L.fog,N=z.geometry,D=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,R=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,I=t.get(S.envMap||D,R),k=I&&I.mapping===306?I.image.height:null,F=p[S.type];S.precision!==null&&(h=n.getMaxPrecision(S.precision),h!==S.precision&&Yt("WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,X=V!==void 0?V.length:0;let Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let rt,dt,J,E;if(F){const ue=Zn[F];rt=ue.vertexShader,dt=ue.fragmentShader}else rt=S.vertexShader,dt=S.fragmentShader,a.update(S),J=a.getVertexShaderID(S),E=a.getFragmentShaderID(S);const G=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),et=z.isInstancedMesh===!0,ct=z.isBatchedMesh===!0,pt=!!S.map,ot=!!S.matcap,ut=!!I,j=!!S.aoMap,Q=!!S.lightMap,it=!!S.bumpMap,mt=!!S.normalMap,O=!!S.displacementMap,Et=!!S.emissiveMap,St=!!S.metalnessMap,Ct=!!S.roughnessMap,ft=S.anisotropy>0,U=S.clearcoat>0,b=S.dispersion>0,Y=S.iridescence>0,st=S.sheen>0,ht=S.transmission>0,at=ft&&!!S.anisotropyMap,It=U&&!!S.clearcoatMap,Mt=U&&!!S.clearcoatNormalMap,kt=U&&!!S.clearcoatRoughnessMap,Xt=Y&&!!S.iridescenceMap,gt=Y&&!!S.iridescenceThicknessMap,_t=st&&!!S.sheenColorMap,Ut=st&&!!S.sheenRoughnessMap,Ot=!!S.specularMap,Rt=!!S.specularColorMap,Qt=!!S.specularIntensityMap,q=ht&&!!S.transmissionMap,yt=ht&&!!S.thicknessMap,vt=!!S.gradientMap,Lt=!!S.alphaMap,xt=S.alphaTest>0,lt=!!S.alphaHash,Nt=!!S.extensions;let $t=0;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&($t=i.toneMapping);const me={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:rt,fragmentShader:dt,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:E,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:ct,batchingColor:ct&&z._colorsTexture!==null,instancing:et,instancingColor:et&&z.instanceColor!==null,instancingMorph:et&&z.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ts,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:ot,envMap:ut,envMapMode:ut&&I.mapping,envMapCubeUVHeight:k,aoMap:j,lightMap:Q,bumpMap:it,normalMap:mt,displacementMap:O,emissiveMap:Et,normalMapObjectSpace:mt&&S.normalMapType===1,normalMapTangentSpace:mt&&S.normalMapType===0,metalnessMap:St,roughnessMap:Ct,anisotropy:ft,anisotropyMap:at,clearcoat:U,clearcoatMap:It,clearcoatNormalMap:Mt,clearcoatRoughnessMap:kt,dispersion:b,iridescence:Y,iridescenceMap:Xt,iridescenceThicknessMap:gt,sheen:st,sheenColorMap:_t,sheenRoughnessMap:Ut,specularMap:Ot,specularColorMap:Rt,specularIntensityMap:Qt,transmission:ht,transmissionMap:q,thicknessMap:yt,gradientMap:vt,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:xt,alphaHash:lt,combine:S.combine,mapUv:pt&&d(S.map.channel),aoMapUv:j&&d(S.aoMap.channel),lightMapUv:Q&&d(S.lightMap.channel),bumpMapUv:it&&d(S.bumpMap.channel),normalMapUv:mt&&d(S.normalMap.channel),displacementMapUv:O&&d(S.displacementMap.channel),emissiveMapUv:Et&&d(S.emissiveMap.channel),metalnessMapUv:St&&d(S.metalnessMap.channel),roughnessMapUv:Ct&&d(S.roughnessMap.channel),anisotropyMapUv:at&&d(S.anisotropyMap.channel),clearcoatMapUv:It&&d(S.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&d(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&d(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&d(S.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(S.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&d(S.sheenRoughnessMap.channel),specularMapUv:Ot&&d(S.specularMap.channel),specularColorMapUv:Rt&&d(S.specularColorMap.channel),specularIntensityMapUv:Qt&&d(S.specularIntensityMap.channel),transmissionMapUv:q&&d(S.transmissionMap.channel),thicknessMapUv:yt&&d(S.thicknessMap.channel),alphaMapUv:Lt&&d(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(mt||ft),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!N.attributes.uv&&(pt||Lt),fog:!!C,useFog:S.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||N.attributes.normal===void 0&&mt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:W,skinning:z.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Z,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&se.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:Et&&S.emissiveMap.isVideoTexture===!0&&se.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Nt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&S.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const B in S.defines)y.push(B),y.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(g(y,S),_(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function g(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const y=p[S.type];let B;if(y){const L=Zn[y];B=Xf.clone(L.uniforms)}else B=S.uniforms;return B}function v(S,y){let B=u.get(y);return B!==void 0?++B.usedTimes:(B=new Mg(i,y,S,r),l.push(B),u.set(y,B)),B}function T(S){if(--S.usedTimes===0){const y=l.indexOf(S);l[y]=l[l.length-1],l.pop(),u.delete(S.cacheKey),S.destroy()}}function A(S){a.remove(S)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:M,acquireProgram:v,releaseProgram:T,releaseShaderCache:A,programs:l,dispose:w}}function Tg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nu(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,d,x,f,g){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:p,material:d,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:g},i[t]=_):(_.id=h.id,_.object=h,_.geometry=p,_.material=d,_.materialVariant=o(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=f,_.group=g),t++,_}function c(h,p,d,x,f,g){const _=a(h,p,d,x,f,g);d.transmission>0?n.push(_):d.transparent===!0?r.push(_):e.push(_)}function l(h,p,d,x,f,g){const _=a(h,p,d,x,f,g);d.transmission>0?n.unshift(_):d.transparent===!0?r.unshift(_):e.unshift(_)}function u(h,p){e.length>1&&e.sort(h||Ag),n.length>1&&n.sort(p||eu),r.length>1&&r.sort(p||eu)}function m(){for(let h=t,p=i.length;h<p;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:m,sort:u}}function wg(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new nu,i.set(n,[o])):r>=s.length?(o=new nu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Dt};break;case"SpotLight":e={position:new H,direction:new H,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Pg=0;function Dg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lg(i){const t=new Cg,e=Rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const r=new H,s=new oe,o=new oe;function a(l){let u=0,m=0,h=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,d=0,x=0,f=0,g=0,_=0,M=0,v=0,T=0,A=0,w=0;l.sort(Dg);for(let y=0,B=l.length;y<B;y++){const L=l[y],z=L.color,C=L.intensity,N=L.distance;let D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===1030?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=z.r*C,m+=z.g*C,h+=z.b*C;else if(L.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(L.sh.coefficients[R],C);w++}else if(L.isDirectionalLight){const R=t.get(L);if(R.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const I=L.shadow,k=e.get(L);k.shadowIntensity=I.intensity,k.shadowBias=I.bias,k.shadowNormalBias=I.normalBias,k.shadowRadius=I.radius,k.shadowMapSize=I.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=L.shadow.matrix,_++}n.directional[p]=R,p++}else if(L.isSpotLight){const R=t.get(L);R.position.setFromMatrixPosition(L.matrixWorld),R.color.copy(z).multiplyScalar(C),R.distance=N,R.coneCos=Math.cos(L.angle),R.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),R.decay=L.decay,n.spot[x]=R;const I=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,I.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=I.matrix,L.castShadow){const k=e.get(L);k.shadowIntensity=I.intensity,k.shadowBias=I.bias,k.shadowNormalBias=I.normalBias,k.shadowRadius=I.radius,k.shadowMapSize=I.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=D,v++}x++}else if(L.isRectAreaLight){const R=t.get(L);R.color.copy(z).multiplyScalar(C),R.halfWidth.set(L.width*.5,0,0),R.halfHeight.set(0,L.height*.5,0),n.rectArea[f]=R,f++}else if(L.isPointLight){const R=t.get(L);if(R.color.copy(L.color).multiplyScalar(L.intensity),R.distance=L.distance,R.decay=L.decay,L.castShadow){const I=L.shadow,k=e.get(L);k.shadowIntensity=I.intensity,k.shadowBias=I.bias,k.shadowNormalBias=I.normalBias,k.shadowRadius=I.radius,k.shadowMapSize=I.mapSize,k.shadowCameraNear=I.camera.near,k.shadowCameraFar=I.camera.far,n.pointShadow[d]=k,n.pointShadowMap[d]=D,n.pointShadowMatrix[d]=L.shadow.matrix,M++}n.point[d]=R,d++}else if(L.isHemisphereLight){const R=t.get(L);R.skyColor.copy(L.color).multiplyScalar(C),R.groundColor.copy(L.groundColor).multiplyScalar(C),n.hemi[g]=R,g++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=h;const S=n.hash;(S.directionalLength!==p||S.pointLength!==d||S.spotLength!==x||S.rectAreaLength!==f||S.hemiLength!==g||S.numDirectionalShadows!==_||S.numPointShadows!==M||S.numSpotShadows!==v||S.numSpotMaps!==T||S.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=f,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,S.directionalLength=p,S.pointLength=d,S.spotLength=x,S.rectAreaLength=f,S.hemiLength=g,S.numDirectionalShadows=_,S.numPointShadows=M,S.numSpotShadows=v,S.numSpotMaps=T,S.numLightProbes=w,n.version=Pg++)}function c(l,u){let m=0,h=0,p=0,d=0,x=0;const f=u.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){const M=l[g];if(M.isDirectionalLight){const v=n.directional[m];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),m++}else if(M.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),p++}else if(M.isRectAreaLight){const v=n.rectArea[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),d++}else if(M.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),h++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function iu(i){const t=new Lg(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Ig(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new iu(i),t.set(r,[a])):s>=o.length?(a=new iu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`,Ng=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Og=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ru=new oe,Ms=new H,$a=new H;function Bg(i,t,e){let n=new oa;const r=new bt,s=new bt,o=new Ce,a=new jf,c=new Jf,l={},u=e.maxTextureSize,m={0:1,1:0,2:2},h=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Fg,fragmentShader:Ug}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const d=new le;d.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ee(d,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;this.render=function(A,w,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===2&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const y=i.getRenderTarget(),B=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(0),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const C=g!==this.type;C&&w.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(D=>D.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,D=A.length;N<D;N++){const R=A[N],I=R.shadow;if(I===void 0){Yt("WebGLShadowMap:",R,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const k=I.getFrameExtents();r.multiply(k),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,I.mapSize.y=s.y));const F=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=F,I.map===null||C===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===3){if(R.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new wn(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),I.map.texture.name=R.name+".shadowMap",I.map.depthTexture=new ns(r.x,r.y,1015),I.map.depthTexture.name=R.name+".shadowMapDepth",I.map.depthTexture.format=1026,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=1003,I.map.depthTexture.magFilter=1003}else R.isPointLight?(I.map=new Ku(r.x),I.map.depthTexture=new ff(r.x,1014)):(I.map=new wn(r.x,r.y),I.map.depthTexture=new ns(r.x,r.y,1014)),I.map.depthTexture.name=R.name+".shadowMap",I.map.depthTexture.format=1026,this.type===1?(I.map.depthTexture.compareFunction=F?518:515,I.map.depthTexture.minFilter=1006,I.map.depthTexture.magFilter=1006):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=1003,I.map.depthTexture.magFilter=1003);I.camera.updateProjectionMatrix()}const V=I.map.isWebGLCubeRenderTarget?6:1;for(let X=0;X<V;X++){if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,X),i.clear();else{X===0&&(i.setRenderTarget(I.map),i.clear());const Z=I.getViewport(X);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),z.viewport(o)}if(R.isPointLight){const Z=I.camera,rt=I.matrix,dt=R.distance||Z.far;dt!==Z.far&&(Z.far=dt,Z.updateProjectionMatrix()),Ms.setFromMatrixPosition(R.matrixWorld),Z.position.copy(Ms),$a.copy(Z.position),$a.add(Ng[X]),Z.up.copy(Og[X]),Z.lookAt($a),Z.updateMatrixWorld(),rt.makeTranslation(-Ms.x,-Ms.y,-Ms.z),ru.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),I._frustum.setFromProjectionMatrix(ru,Z.coordinateSystem,Z.reversedDepth)}else I.updateMatrices(R);n=I.getFrustum(),v(w,S,I.camera,R,this.type)}I.isPointLightShadow!==!0&&this.type===3&&_(I,S),I.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(y,B,L)};function _(A,w){const S=t.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wn(r.x,r.y,{format:1030,type:1016})),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,S,h,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,S,p,x,null)}function M(A,w,S,y){let B=null;const L=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)B=L;else if(B=S.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const z=B.uuid,C=w.uuid;let N=l[z];N===void 0&&(N={},l[z]=N);let D=N[C];D===void 0&&(D=B.clone(),N[C]=D,w.addEventListener("dispose",T)),B=D}if(B.visible=w.visible,B.wireframe=w.wireframe,y===3?B.side=w.shadowSide!==null?w.shadowSide:w.side:B.side=w.shadowSide!==null?w.shadowSide:m[w.side],B.alphaMap=w.alphaMap,B.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,B.map=w.map,B.clipShadows=w.clipShadows,B.clippingPlanes=w.clippingPlanes,B.clipIntersection=w.clipIntersection,B.displacementMap=w.displacementMap,B.displacementScale=w.displacementScale,B.displacementBias=w.displacementBias,B.wireframeLinewidth=w.wireframeLinewidth,B.linewidth=w.linewidth,S.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const z=i.properties.get(B);z.light=S}return B}function v(A,w,S,y,B){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const C=t.update(A),N=A.material;if(Array.isArray(N)){const D=C.groups;for(let R=0,I=D.length;R<I;R++){const k=D[R],F=N[k.materialIndex];if(F&&F.visible){const V=M(A,F,y,B);A.onBeforeShadow(i,A,w,S,C,V,k),i.renderBufferDirect(S,null,C,V,A,k),A.onAfterShadow(i,A,w,S,C,V,k)}}}else if(N.visible){const D=M(A,N,y,B);A.onBeforeShadow(i,A,w,S,C,D,null),i.renderBufferDirect(S,null,C,D,A,null),A.onAfterShadow(i,A,w,S,C,D,null)}}const z=A.children;for(let C=0,N=z.length;C<N;C++)v(z[C],w,S,y,B)}function T(A){A.target.removeEventListener("dispose",T);for(const S in l){const y=l[S],B=A.target.uuid;B in y&&(y[B].dispose(),delete y[B])}}}function zg(i,t){function e(){let q=!1;const yt=new Ce;let vt=null;const Lt=new Ce(0,0,0,0);return{setMask:function(xt){vt!==xt&&!q&&(i.colorMask(xt,xt,xt,xt),vt=xt)},setLocked:function(xt){q=xt},setClear:function(xt,lt,Nt,$t,me){me===!0&&(xt*=$t,lt*=$t,Nt*=$t),yt.set(xt,lt,Nt,$t),Lt.equals(yt)===!1&&(i.clearColor(xt,lt,Nt,$t),Lt.copy(yt))},reset:function(){q=!1,vt=null,Lt.set(-1,0,0,0)}}}function n(){let q=!1,yt=!1,vt=null,Lt=null,xt=null;return{setReversed:function(lt){if(yt!==lt){const Nt=t.get("EXT_clip_control");lt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),yt=lt;const $t=xt;xt=null,this.setClear($t)}},getReversed:function(){return yt},setTest:function(lt){lt?G(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(lt){vt!==lt&&!q&&(i.depthMask(lt),vt=lt)},setFunc:function(lt){if(yt&&(lt=Eh[lt]),Lt!==lt){switch(lt){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=lt}},setLocked:function(lt){q=lt},setClear:function(lt){xt!==lt&&(xt=lt,yt&&(lt=1-lt),i.clearDepth(lt))},reset:function(){q=!1,vt=null,Lt=null,xt=null,yt=!1}}}function r(){let q=!1,yt=null,vt=null,Lt=null,xt=null,lt=null,Nt=null,$t=null,me=null;return{setTest:function(ue){q||(ue?G(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(ue){yt!==ue&&!q&&(i.stencilMask(ue),yt=ue)},setFunc:function(ue,ni,ii){(vt!==ue||Lt!==ni||xt!==ii)&&(i.stencilFunc(ue,ni,ii),vt=ue,Lt=ni,xt=ii)},setOp:function(ue,ni,ii){(lt!==ue||Nt!==ni||$t!==ii)&&(i.stencilOp(ue,ni,ii),lt=ue,Nt=ni,$t=ii)},setLocked:function(ue){q=ue},setClear:function(ue){me!==ue&&(i.clearStencil(ue),me=ue)},reset:function(){q=!1,yt=null,vt=null,Lt=null,xt=null,lt=null,Nt=null,$t=null,me=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},m={},h=new WeakMap,p=[],d=null,x=!1,f=null,g=null,_=null,M=null,v=null,T=null,A=null,w=new Dt(0,0,0),S=0,y=!1,B=null,L=null,z=null,C=null,N=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let R=!1,I=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(k)[1]),R=I>=1):k.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),R=I>=2);let F=null,V={};const X=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),rt=new Ce().fromArray(X),dt=new Ce().fromArray(Z);function J(q,yt,vt,Lt){const xt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(q,lt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<vt;Nt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(yt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return lt}const E={};E[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),E[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),E[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),E[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(3),it(!1),mt(1),G(i.CULL_FACE),j(0);function G(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function W(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function et(q,yt){return m[q]!==yt?(i.bindFramebuffer(q,yt),m[q]=yt,q===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=yt),q===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function ct(q,yt){let vt=p,Lt=!1;if(q){vt=h.get(yt),vt===void 0&&(vt=[],h.set(yt,vt));const xt=q.textures;if(vt.length!==xt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Nt=xt.length;lt<Nt;lt++)vt[lt]=i.COLOR_ATTACHMENT0+lt;vt.length=xt.length,Lt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(vt)}function pt(q){return d!==q?(i.useProgram(q),d=q,!0):!1}const ot={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};ot[103]=i.MIN,ot[104]=i.MAX;const ut={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function j(q,yt,vt,Lt,xt,lt,Nt,$t,me,ue){if(q===0){x===!0&&(W(i.BLEND),x=!1);return}if(x===!1&&(G(i.BLEND),x=!0),q!==5){if(q!==f||ue!==y){if((g!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),g=100,v=100),ue)switch(q){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",q);break}else switch(q){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",q);break}_=null,M=null,T=null,A=null,w.set(0,0,0),S=0,f=q,y=ue}return}xt=xt||yt,lt=lt||vt,Nt=Nt||Lt,(yt!==g||xt!==v)&&(i.blendEquationSeparate(ot[yt],ot[xt]),g=yt,v=xt),(vt!==_||Lt!==M||lt!==T||Nt!==A)&&(i.blendFuncSeparate(ut[vt],ut[Lt],ut[lt],ut[Nt]),_=vt,M=Lt,T=lt,A=Nt),($t.equals(w)===!1||me!==S)&&(i.blendColor($t.r,$t.g,$t.b,me),w.copy($t),S=me),f=q,y=!1}function Q(q,yt){q.side===2?W(i.CULL_FACE):G(i.CULL_FACE);let vt=q.side===1;yt&&(vt=!vt),it(vt),q.blending===1&&q.transparent===!1?j(0):j(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);const Lt=q.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Et(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(q){B!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),B=q)}function mt(q){q!==0?(G(i.CULL_FACE),q!==L&&(q===1?i.cullFace(i.BACK):q===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),L=q}function O(q){q!==z&&(R&&i.lineWidth(q),z=q)}function Et(q,yt,vt){q?(G(i.POLYGON_OFFSET_FILL),(C!==yt||N!==vt)&&(C=yt,N=vt,o.getReversed()&&(yt=-yt),i.polygonOffset(yt,vt))):W(i.POLYGON_OFFSET_FILL)}function St(q){q?G(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function Ct(q){q===void 0&&(q=i.TEXTURE0+D-1),F!==q&&(i.activeTexture(q),F=q)}function ft(q,yt,vt){vt===void 0&&(F===null?vt=i.TEXTURE0+D-1:vt=F);let Lt=V[vt];Lt===void 0&&(Lt={type:void 0,texture:void 0},V[vt]=Lt),(Lt.type!==q||Lt.texture!==yt)&&(F!==vt&&(i.activeTexture(vt),F=vt),i.bindTexture(q,yt||E[q]),Lt.type=q,Lt.texture=yt)}function U(){const q=V[F];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function st(){try{i.texSubImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function ht(){try{i.texSubImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function Mt(){try{i.texStorage2D(...arguments)}catch(q){re("WebGLState:",q)}}function kt(){try{i.texStorage3D(...arguments)}catch(q){re("WebGLState:",q)}}function Xt(){try{i.texImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function gt(){try{i.texImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function _t(q){rt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),rt.copy(q))}function Ut(q){dt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),dt.copy(q))}function Ot(q,yt){let vt=l.get(yt);vt===void 0&&(vt=new WeakMap,l.set(yt,vt));let Lt=vt.get(q);Lt===void 0&&(Lt=i.getUniformBlockIndex(yt,q.name),vt.set(q,Lt))}function Rt(q,yt){const Lt=l.get(yt).get(q);c.get(yt)!==Lt&&(i.uniformBlockBinding(yt,Lt,q.__bindingPointIndex),c.set(yt,Lt))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},F=null,V={},m={},h=new WeakMap,p=[],d=null,x=!1,f=null,g=null,_=null,M=null,v=null,T=null,A=null,w=new Dt(0,0,0),S=0,y=!1,B=null,L=null,z=null,C=null,N=null,rt.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:W,bindFramebuffer:et,drawBuffers:ct,useProgram:pt,setBlending:j,setMaterial:Q,setFlipSided:it,setCullFace:mt,setLineWidth:O,setPolygonOffset:Et,setScissorTest:St,activeTexture:Ct,bindTexture:ft,unbindTexture:U,compressedTexImage2D:b,compressedTexImage3D:Y,texImage2D:Xt,texImage3D:gt,updateUBOMapping:Ot,uniformBlockBinding:Rt,texStorage2D:Mt,texStorage3D:kt,texSubImage2D:st,texSubImage3D:ht,compressedTexSubImage2D:at,compressedTexSubImage3D:It,scissor:_t,viewport:Ut,reset:Qt}}function Gg(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,u=new WeakMap;let m;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,b){return p?new OffscreenCanvas(U,b):ko("canvas")}function x(U,b,Y){let st=1;const ht=ft(U);if((ht.width>Y||ht.height>Y)&&(st=Y/Math.max(ht.width,ht.height)),st<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const at=Math.floor(st*ht.width),It=Math.floor(st*ht.height);m===void 0&&(m=d(at,It));const Mt=b?d(at,It):m;return Mt.width=at,Mt.height=It,Mt.getContext("2d").drawImage(U,0,0,at,It),Yt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+at+"x"+It+")."),Mt}else return"data"in U&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),U;return U}function f(U){return U.generateMipmaps}function g(U){i.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(U,b,Y,st,ht=!1){if(U!==null){if(i[U]!==void 0)return i[U];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let at=b;if(b===i.RED&&(Y===i.FLOAT&&(at=i.R32F),Y===i.HALF_FLOAT&&(at=i.R16F),Y===i.UNSIGNED_BYTE&&(at=i.R8)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.R8UI),Y===i.UNSIGNED_SHORT&&(at=i.R16UI),Y===i.UNSIGNED_INT&&(at=i.R32UI),Y===i.BYTE&&(at=i.R8I),Y===i.SHORT&&(at=i.R16I),Y===i.INT&&(at=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(at=i.RG32F),Y===i.HALF_FLOAT&&(at=i.RG16F),Y===i.UNSIGNED_BYTE&&(at=i.RG8)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RG8UI),Y===i.UNSIGNED_SHORT&&(at=i.RG16UI),Y===i.UNSIGNED_INT&&(at=i.RG32UI),Y===i.BYTE&&(at=i.RG8I),Y===i.SHORT&&(at=i.RG16I),Y===i.INT&&(at=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Y===i.UNSIGNED_INT&&(at=i.RGB32UI),Y===i.BYTE&&(at=i.RGB8I),Y===i.SHORT&&(at=i.RGB16I),Y===i.INT&&(at=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Y===i.UNSIGNED_INT&&(at=i.RGBA32UI),Y===i.BYTE&&(at=i.RGBA8I),Y===i.SHORT&&(at=i.RGBA16I),Y===i.INT&&(at=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),b===i.RGBA){const It=ht?Vo:se.getTransfer(st);Y===i.FLOAT&&(at=i.RGBA32F),Y===i.HALF_FLOAT&&(at=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(at=It===he?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(U,b){let Y;return U?b===null||b===1014||b===1020?Y=i.DEPTH24_STENCIL8:b===1015?Y=i.DEPTH32F_STENCIL8:b===1012&&(Y=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===1014||b===1020?Y=i.DEPTH_COMPONENT24:b===1015?Y=i.DEPTH_COMPONENT32F:b===1012&&(Y=i.DEPTH_COMPONENT16),Y}function T(U,b){return f(U)===!0||U.isFramebufferTexture&&U.minFilter!==1003&&U.minFilter!==1006?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function A(U){const b=U.target;b.removeEventListener("dispose",A),S(b),b.isVideoTexture&&u.delete(b)}function w(U){const b=U.target;b.removeEventListener("dispose",w),B(b)}function S(U){const b=n.get(U);if(b.__webglInit===void 0)return;const Y=U.source,st=h.get(Y);if(st){const ht=st[b.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&y(U),Object.keys(st).length===0&&h.delete(Y)}n.remove(U)}function y(U){const b=n.get(U);i.deleteTexture(b.__webglTexture);const Y=U.source,st=h.get(Y);delete st[b.__cacheKey],o.memory.textures--}function B(U){const b=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let ht=0;ht<b.__webglFramebuffer[st].length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[st][ht]);else i.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)i.deleteFramebuffer(b.__webglFramebuffer[st]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Y=U.textures;for(let st=0,ht=Y.length;st<ht;st++){const at=n.get(Y[st]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(Y[st])}n.remove(U)}let L=0;function z(){L=0}function C(){const U=L;return U>=r.maxTextures&&Yt("WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),L+=1,U}function N(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function D(U,b){const Y=n.get(U);if(U.isVideoTexture&&St(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Y.__version!==U.version){const st=U.image;if(st===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{E(Y,U,b);return}}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function R(U,b){const Y=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){E(Y,U,b);return}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function I(U,b){const Y=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){E(Y,U,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function k(U,b){const Y=n.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&Y.__version!==U.version){G(Y,U,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}const F={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},V={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},X={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Z(U,b){if(b.type===1015&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===1006||b.magFilter===1007||b.magFilter===1005||b.magFilter===1008||b.minFilter===1006||b.minFilter===1007||b.minFilter===1005||b.minFilter===1008)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,F[b.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,F[b.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,F[b.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,V[b.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,V[b.minFilter]),b.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,X[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003||b.minFilter!==1005&&b.minFilter!==1008||b.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function rt(U,b){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",A));const st=b.source;let ht=h.get(st);ht===void 0&&(ht={},h.set(st,ht));const at=N(b);if(at!==U.__cacheKey){ht[at]===void 0&&(ht[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[at].usedTimes++;const It=ht[U.__cacheKey];It!==void 0&&(ht[U.__cacheKey].usedTimes--,It.usedTimes===0&&y(b)),U.__cacheKey=at,U.__webglTexture=ht[at].texture}return Y}function dt(U,b,Y){return Math.floor(Math.floor(U/Y)/b)}function J(U,b,Y,st){const at=U.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,st,b.data);else{at.sort((gt,_t)=>gt.start-_t.start);let It=0;for(let gt=1;gt<at.length;gt++){const _t=at[It],Ut=at[gt],Ot=_t.start+_t.count,Rt=dt(Ut.start,b.width,4),Qt=dt(_t.start,b.width,4);Ut.start<=Ot+1&&Rt===Qt&&dt(Ut.start+Ut.count-1,b.width,4)===Rt?_t.count=Math.max(_t.count,Ut.start+Ut.count-_t.start):(++It,at[It]=Ut)}at.length=It+1;const Mt=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),Xt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let gt=0,_t=at.length;gt<_t;gt++){const Ut=at[gt],Ot=Math.floor(Ut.start/4),Rt=Math.ceil(Ut.count/4),Qt=Ot%b.width,q=Math.floor(Ot/b.width),yt=Rt,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,Qt,q,yt,vt,Y,st,b.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Xt)}}function E(U,b,Y){let st=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=i.TEXTURE_3D);const ht=rt(U,b),at=b.source;e.bindTexture(st,U.__webglTexture,i.TEXTURE0+Y);const It=n.get(at);if(at.version!==It.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);const Mt=se.getPrimaries(se.workingColorSpace),kt=b.colorSpace===""?null:se.getPrimaries(b.colorSpace),Xt=b.colorSpace===""||Mt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let gt=x(b.image,!1,r.maxTextureSize);gt=Ct(b,gt);const _t=s.convert(b.format,b.colorSpace),Ut=s.convert(b.type);let Ot=M(b.internalFormat,_t,Ut,b.colorSpace,b.isVideoTexture);Z(st,b);let Rt;const Qt=b.mipmaps,q=b.isVideoTexture!==!0,yt=It.__version===void 0||ht===!0,vt=at.dataReady,Lt=T(b,gt);if(b.isDepthTexture)Ot=v(b.format===1027,b.type),yt&&(q?e.texStorage2D(i.TEXTURE_2D,1,Ot,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,gt.width,gt.height,0,_t,Ut,null));else if(b.isDataTexture)if(Qt.length>0){q&&yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,Qt[0].width,Qt[0].height);for(let xt=0,lt=Qt.length;xt<lt;xt++)Rt=Qt[xt],q?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,_t,Ut,Rt.data):e.texImage2D(i.TEXTURE_2D,xt,Ot,Rt.width,Rt.height,0,_t,Ut,Rt.data);b.generateMipmaps=!1}else q?(yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,gt.width,gt.height),vt&&J(b,gt,_t,Ut)):e.texImage2D(i.TEXTURE_2D,0,Ot,gt.width,gt.height,0,_t,Ut,gt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){q&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ot,Qt[0].width,Qt[0].height,gt.depth);for(let xt=0,lt=Qt.length;xt<lt;xt++)if(Rt=Qt[xt],b.format!==1023)if(_t!==null)if(q){if(vt)if(b.layerUpdates.size>0){const Nt=Uc(Rt.width,Rt.height,b.format,b.type);for(const $t of b.layerUpdates){const me=Rt.data.subarray($t*Nt/Rt.data.BYTES_PER_ELEMENT,($t+1)*Nt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,$t,Rt.width,Rt.height,1,_t,me)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Rt.width,Rt.height,gt.depth,_t,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Ot,Rt.width,Rt.height,gt.depth,0,Rt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Rt.width,Rt.height,gt.depth,_t,Ut,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Ot,Rt.width,Rt.height,gt.depth,0,_t,Ut,Rt.data)}else{q&&yt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ot,Qt[0].width,Qt[0].height);for(let xt=0,lt=Qt.length;xt<lt;xt++)Rt=Qt[xt],b.format!==1023?_t!==null?q?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,_t,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Ot,Rt.width,Rt.height,0,Rt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,_t,Ut,Rt.data):e.texImage2D(i.TEXTURE_2D,xt,Ot,Rt.width,Rt.height,0,_t,Ut,Rt.data)}else if(b.isDataArrayTexture)if(q){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ot,gt.width,gt.height,gt.depth),vt)if(b.layerUpdates.size>0){const xt=Uc(gt.width,gt.height,b.format,b.type);for(const lt of b.layerUpdates){const Nt=gt.data.subarray(lt*xt/gt.data.BYTES_PER_ELEMENT,(lt+1)*xt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,gt.width,gt.height,1,_t,Ut,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,_t,Ut,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,gt.width,gt.height,gt.depth,0,_t,Ut,gt.data);else if(b.isData3DTexture)q?(yt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ot,gt.width,gt.height,gt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,_t,Ut,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,gt.width,gt.height,gt.depth,0,_t,Ut,gt.data);else if(b.isFramebufferTexture){if(yt)if(q)e.texStorage2D(i.TEXTURE_2D,Lt,Ot,gt.width,gt.height);else{let xt=gt.width,lt=gt.height;for(let Nt=0;Nt<Lt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Ot,xt,lt,0,_t,Ut,null),xt>>=1,lt>>=1}}else if(Qt.length>0){if(q&&yt){const xt=ft(Qt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ot,xt.width,xt.height)}for(let xt=0,lt=Qt.length;xt<lt;xt++)Rt=Qt[xt],q?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,_t,Ut,Rt):e.texImage2D(i.TEXTURE_2D,xt,Ot,_t,Ut,Rt);b.generateMipmaps=!1}else if(q){if(yt){const xt=ft(gt);e.texStorage2D(i.TEXTURE_2D,Lt,Ot,xt.width,xt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ut,gt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,_t,Ut,gt);f(b)&&g(st),It.__version=at.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function G(U,b,Y){if(b.image.length!==6)return;const st=rt(U,b),ht=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Y);const at=n.get(ht);if(ht.version!==at.__version||st===!0){e.activeTexture(i.TEXTURE0+Y);const It=se.getPrimaries(se.workingColorSpace),Mt=b.colorSpace===""?null:se.getPrimaries(b.colorSpace),kt=b.colorSpace===""||It===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,gt=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let lt=0;lt<6;lt++)!Xt&&!gt?_t[lt]=x(b.image[lt],!0,r.maxCubemapSize):_t[lt]=gt?b.image[lt].image:b.image[lt],_t[lt]=Ct(b,_t[lt]);const Ut=_t[0],Ot=s.convert(b.format,b.colorSpace),Rt=s.convert(b.type),Qt=M(b.internalFormat,Ot,Rt,b.colorSpace),q=b.isVideoTexture!==!0,yt=at.__version===void 0||st===!0,vt=ht.dataReady;let Lt=T(b,Ut);Z(i.TEXTURE_CUBE_MAP,b);let xt;if(Xt){q&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Qt,Ut.width,Ut.height);for(let lt=0;lt<6;lt++){xt=_t[lt].mipmaps;for(let Nt=0;Nt<xt.length;Nt++){const $t=xt[Nt];b.format!==1023?Ot!==null?q?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Nt,0,0,$t.width,$t.height,Ot,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Nt,Qt,$t.width,$t.height,0,$t.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Nt,0,0,$t.width,$t.height,Ot,Rt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Nt,Qt,$t.width,$t.height,0,Ot,Rt,$t.data)}}}else{if(xt=b.mipmaps,q&&yt){xt.length>0&&Lt++;const lt=ft(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Qt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(gt){q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,_t[lt].width,_t[lt].height,Ot,Rt,_t[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Qt,_t[lt].width,_t[lt].height,0,Ot,Rt,_t[lt].data);for(let Nt=0;Nt<xt.length;Nt++){const me=xt[Nt].image[lt].image;q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Nt+1,0,0,me.width,me.height,Ot,Rt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Nt+1,Qt,me.width,me.height,0,Ot,Rt,me.data)}}else{q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ot,Rt,_t[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Qt,Ot,Rt,_t[lt]);for(let Nt=0;Nt<xt.length;Nt++){const $t=xt[Nt];q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Nt+1,0,0,Ot,Rt,$t.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Nt+1,Qt,Ot,Rt,$t.image[lt])}}}f(b)&&g(i.TEXTURE_CUBE_MAP),at.__version=ht.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function W(U,b,Y,st,ht,at){const It=s.convert(Y.format,Y.colorSpace),Mt=s.convert(Y.type),kt=M(Y.internalFormat,It,Mt,Y.colorSpace),Xt=n.get(b),gt=n.get(Y);if(gt.__renderTarget=b,!Xt.__hasExternalTextures){const _t=Math.max(1,b.width>>at),Ut=Math.max(1,b.height>>at);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,at,kt,_t,Ut,b.depth,0,It,Mt,null):e.texImage2D(ht,at,kt,_t,Ut,0,It,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,ht,gt.__webglTexture,0,O(b)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,ht,gt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(U,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,U),b.depthBuffer){const st=b.depthTexture,ht=st&&st.isDepthTexture?st.type:null,at=v(b.stencilBuffer,ht),It=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(b),at,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,U)}else{const st=b.textures;for(let ht=0;ht<st.length;ht++){const at=st[ht],It=s.convert(at.format,at.colorSpace),Mt=s.convert(at.type),kt=M(at.internalFormat,It,Mt,at.colorSpace);Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(b),kt,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(b),kt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,kt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(U,b,Y){const st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=n.get(b.depthTexture);if(ht.__renderTarget=b,(!ht.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),st){if(ht.__webglInit===void 0&&(ht.__webglInit=!0,b.depthTexture.addEventListener("dispose",A)),ht.__webglTexture===void 0){ht.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Z(i.TEXTURE_CUBE_MAP,b.depthTexture);const Xt=s.convert(b.depthTexture.format),gt=s.convert(b.depthTexture.type);let _t;b.depthTexture.format===1026?_t=i.DEPTH_COMPONENT24:b.depthTexture.format===1027&&(_t=i.DEPTH24_STENCIL8);for(let Ut=0;Ut<6;Ut++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,_t,b.width,b.height,0,Xt,gt,null)}}else D(b.depthTexture,0);const at=ht.__webglTexture,It=O(b),Mt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,kt=b.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===1026)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Mt,at,0,It):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Mt,at,0);else if(b.depthTexture.format===1027)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Mt,at,0,It):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Mt,at,0);else throw new Error("Unknown depthTexture format")}function pt(U){const b=n.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const st=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){const ht=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",ht)};st.addEventListener("dispose",ht),b.__depthDisposeCallback=ht}b.__boundDepthTexture=st}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let st=0;st<6;st++)ct(b.__webglFramebuffer[st],U,st);else{const st=U.texture.mipmaps;st&&st.length>0?ct(b.__webglFramebuffer[0],U,0):ct(b.__webglFramebuffer,U,0)}else if(Y){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=i.createRenderbuffer(),et(b.__webglDepthbuffer[st],U,!1);else{const ht=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,at)}}else{const st=U.texture.mipmaps;if(st&&st.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),et(b.__webglDepthbuffer,U,!1);else{const ht=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(U,b,Y){const st=n.get(U);b!==void 0&&W(st.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&pt(U)}function ut(U){const b=U.texture,Y=n.get(U),st=n.get(b);U.addEventListener("dispose",w);const ht=U.textures,at=U.isWebGLCubeRenderTarget===!0,It=ht.length>1;if(It||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=b.version,o.memory.textures++),at){Y.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[Mt]=[];for(let kt=0;kt<b.mipmaps.length;kt++)Y.__webglFramebuffer[Mt][kt]=i.createFramebuffer()}else Y.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)Y.__webglFramebuffer[Mt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(It)for(let Mt=0,kt=ht.length;Mt<kt;Mt++){const Xt=n.get(ht[Mt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Et(U)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ht.length;Mt++){const kt=ht[Mt];Y.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt]);const Xt=s.convert(kt.format,kt.colorSpace),gt=s.convert(kt.type),_t=M(kt.internalFormat,Xt,gt,kt.colorSpace,U.isXRRenderTarget===!0),Ut=O(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,_t,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),et(Y.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Z(i.TEXTURE_CUBE_MAP,b);for(let Mt=0;Mt<6;Mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let kt=0;kt<b.mipmaps.length;kt++)W(Y.__webglFramebuffer[Mt][kt],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,kt);else W(Y.__webglFramebuffer[Mt],U,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);f(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Mt=0,kt=ht.length;Mt<kt;Mt++){const Xt=ht[Mt],gt=n.get(Xt);let _t=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(_t=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,gt.__webglTexture),Z(_t,Xt),W(Y.__webglFramebuffer,U,Xt,i.COLOR_ATTACHMENT0+Mt,_t,0),f(Xt)&&g(_t)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Mt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,st.__webglTexture),Z(Mt,b),b.mipmaps&&b.mipmaps.length>0)for(let kt=0;kt<b.mipmaps.length;kt++)W(Y.__webglFramebuffer[kt],U,b,i.COLOR_ATTACHMENT0,Mt,kt);else W(Y.__webglFramebuffer,U,b,i.COLOR_ATTACHMENT0,Mt,0);f(b)&&g(Mt),e.unbindTexture()}U.depthBuffer&&pt(U)}function j(U){const b=U.textures;for(let Y=0,st=b.length;Y<st;Y++){const ht=b[Y];if(f(ht)){const at=_(U),It=n.get(ht).__webglTexture;e.bindTexture(at,It),g(at),e.unbindTexture()}}}const Q=[],it=[];function mt(U){if(U.samples>0){if(Et(U)===!1){const b=U.textures,Y=U.width,st=U.height;let ht=i.COLOR_BUFFER_BIT;const at=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(U),Mt=b.length>1;if(Mt)for(let Xt=0;Xt<b.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const kt=U.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Xt=0;Xt<b.length;Xt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Xt]);const gt=n.get(b[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,Y,st,0,0,Y,st,ht,i.NEAREST),c===!0&&(Q.length=0,it.length=0,Q.push(i.COLOR_ATTACHMENT0+Xt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Q.push(at),it.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Xt=0;Xt<b.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Xt]);const gt=n.get(b[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const b=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function O(U){return Math.min(r.maxSamples,U.samples)}function Et(U){const b=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(U){const b=o.render.frame;u.get(U)!==b&&(u.set(U,b),U.update())}function Ct(U,b){const Y=U.colorSpace,st=U.format,ht=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==ts&&Y!==""&&(se.getTransfer(Y)===he?(st!==1023||ht!==1009)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",Y)),b}function ft(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=z,this.setTexture2D=D,this.setTexture2DArray=R,this.setTexture3D=I,this.setTextureCube=k,this.rebindTextures=ot,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Et,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Vg(i,t){function e(n,r=""){let s;const o=se.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return s.COMPRESSED_R11_EAC;if(n===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return s.COMPRESSED_RG11_EAC;if(n===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hg=`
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

}`;class Wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Nu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new mn({vertexShader:kg,fragmentShader:Hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xg extends cs{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,m=null,h=null,p=null,d=null;const x=typeof XRWebGLBinding<"u",f=new Wg,g={},_=e.getContextAttributes();let M=null,v=null;const T=[],A=[],w=new bt;let S=null;const y=new en;y.viewport=new Ce;const B=new en;B.viewport=new Ce;const L=[y,B],z=new nd;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let G=T[E];return G===void 0&&(G=new ya,T[E]=G),G.getTargetRaySpace()},this.getControllerGrip=function(E){let G=T[E];return G===void 0&&(G=new ya,T[E]=G),G.getGripSpace()},this.getHand=function(E){let G=T[E];return G===void 0&&(G=new ya,T[E]=G),G.getHandSpace()};function D(E){const G=A.indexOf(E.inputSource);if(G===-1)return;const W=T[G];W!==void 0&&(W.update(E.inputSource,E.frame,l||o),W.dispatchEvent({type:E.type,data:E.inputSource}))}function R(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",I);for(let E=0;E<T.length;E++){const G=A[E];G!==null&&(A[E]=null,T[E].disconnect(G))}C=null,N=null,f.reset();for(const E in g)delete g[E];t.setRenderTarget(M),p=null,h=null,m=null,r=null,v=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){s=E,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return m===null&&x&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(E){if(r=E,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",R),r.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,et=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=_.stencil?1027:1026,et=_.stencil?1020:1014);const pt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};m=this.getBinding(),h=m.createProjectionLayer(pt),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new wn(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new ns(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const W={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,W),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new wn(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),J.setContext(r),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function I(E){for(let G=0;G<E.removed.length;G++){const W=E.removed[G],et=A.indexOf(W);et>=0&&(A[et]=null,T[et].disconnect(W))}for(let G=0;G<E.added.length;G++){const W=E.added[G];let et=A.indexOf(W);if(et===-1){for(let pt=0;pt<T.length;pt++)if(pt>=A.length){A.push(W),et=pt;break}else if(A[pt]===null){A[pt]=W,et=pt;break}if(et===-1)break}const ct=T[et];ct&&ct.connect(W)}}const k=new H,F=new H;function V(E,G,W){k.setFromMatrixPosition(G.matrixWorld),F.setFromMatrixPosition(W.matrixWorld);const et=k.distanceTo(F),ct=G.projectionMatrix.elements,pt=W.projectionMatrix.elements,ot=ct[14]/(ct[10]-1),ut=ct[14]/(ct[10]+1),j=(ct[9]+1)/ct[5],Q=(ct[9]-1)/ct[5],it=(ct[8]-1)/ct[0],mt=(pt[8]+1)/pt[0],O=ot*it,Et=ot*mt,St=et/(-it+mt),Ct=St*-it;if(G.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Ct),E.translateZ(St),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),ct[10]===-1)E.projectionMatrix.copy(G.projectionMatrix),E.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{const ft=ot+St,U=ut+St,b=O-Ct,Y=Et+(et-Ct),st=j*ut/U*ft,ht=Q*ut/U*ft;E.projectionMatrix.makePerspective(b,Y,st,ht,ft,U),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function X(E,G){G===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(G.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(r===null)return;let G=E.near,W=E.far;f.texture!==null&&(f.depthNear>0&&(G=f.depthNear),f.depthFar>0&&(W=f.depthFar)),z.near=B.near=y.near=G,z.far=B.far=y.far=W,(C!==z.near||N!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),C=z.near,N=z.far),z.layers.mask=E.layers.mask|6,y.layers.mask=z.layers.mask&-5,B.layers.mask=z.layers.mask&-3;const et=E.parent,ct=z.cameras;X(z,et);for(let pt=0;pt<ct.length;pt++)X(ct[pt],et);ct.length===2?V(z,y,B):z.projectionMatrix.copy(y.projectionMatrix),Z(E,z,et)};function Z(E,G,W){W===null?E.matrix.copy(G.matrixWorld):(E.matrix.copy(W.matrixWorld),E.matrix.invert(),E.matrix.multiply(G.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(G.projectionMatrix),E.projectionMatrixInverse.copy(G.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Gs*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(E){c=E,h!==null&&(h.fixedFoveation=E),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=E)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(z)},this.getCameraTexture=function(E){return g[E]};let rt=null;function dt(E,G){if(u=G.getViewerPose(l||o),d=G,u!==null){const W=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let et=!1;W.length!==z.cameras.length&&(z.cameras.length=0,et=!0);for(let ut=0;ut<W.length;ut++){const j=W[ut];let Q=null;if(p!==null)Q=p.getViewport(j);else{const mt=m.getViewSubImage(h,j);Q=mt.viewport,ut===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let it=L[ut];it===void 0&&(it=new en,it.layers.enable(ut),it.viewport=new Ce,L[ut]=it),it.matrix.fromArray(j.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(j.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Q.x,Q.y,Q.width,Q.height),ut===0&&(z.matrix.copy(it.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),et===!0&&z.cameras.push(it)}const ct=r.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){m=n.getBinding();const ut=m.getDepthInformation(W[0]);ut&&ut.isValid&&ut.texture&&f.init(ut,r.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),m=n.getBinding();for(let ut=0;ut<W.length;ut++){const j=W[ut].camera;if(j){let Q=g[j];Q||(Q=new Nu,g[j]=Q);const it=m.getCameraImage(j);Q.sourceTexture=it}}}}for(let W=0;W<T.length;W++){const et=A[W],ct=T[W];et!==null&&ct!==void 0&&ct.update(et,G,l||o)}rt&&rt(E,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),d=null}const J=new Ju;J.setAnimationLoop(dt),this.setAnimationLoop=function(E){rt=E},this.dispose=function(){}}}const Ki=new On,qg=new oe;function Yg(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Yu(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function r(f,g,_,M,v){g.isMeshBasicMaterial?s(f,g):g.isMeshLambertMaterial?(s(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(f,g),m(f,g)):g.isMeshPhongMaterial?(s(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(f,g),h(f,g),g.isMeshPhysicalMaterial&&p(f,g,v)):g.isMeshMatcapMaterial?(s(f,g),d(f,g)):g.isMeshDepthMaterial?s(f,g):g.isMeshDistanceMaterial?(s(f,g),x(f,g)):g.isMeshNormalMaterial?s(f,g):g.isLineBasicMaterial?(o(f,g),g.isLineDashedMaterial&&a(f,g)):g.isPointsMaterial?c(f,g,_,M):g.isSpriteMaterial?l(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===1&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===1&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);const _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(f.envMap.value=M,Ki.copy(v),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),f.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Ki)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function o(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function a(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function c(f,g,_,M){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*_,f.scale.value=M*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function l(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function m(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,_){f.ior.value=g.ior,g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===1&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){const _=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Zg(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const v=M.program;n.uniformBlockBinding(_,v)}function l(_,M){let v=r[_.id];v===void 0&&(d(_),v=u(_),r[_.id]=v,_.addEventListener("dispose",f));const T=M.program;n.updateUBOMapping(_,T);const A=t.render.frame;s[_.id]!==A&&(h(_),s[_.id]=A)}function u(_){const M=m();_.__bindingPointIndex=M;const v=i.createBuffer(),T=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function m(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const M=r[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,w=v.length;A<w;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,B=S.length;y<B;y++){const L=S[y];if(p(L,A,y,T)===!0){const z=L.__offset,C=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let D=0;D<C.length;D++){const R=C[D],I=x(R);typeof R=="number"||typeof R=="boolean"?(L.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,z+N,L.__data)):R.isMatrix3?(L.__data[0]=R.elements[0],L.__data[1]=R.elements[1],L.__data[2]=R.elements[2],L.__data[3]=0,L.__data[4]=R.elements[3],L.__data[5]=R.elements[4],L.__data[6]=R.elements[5],L.__data[7]=0,L.__data[8]=R.elements[6],L.__data[9]=R.elements[7],L.__data[10]=R.elements[8],L.__data[11]=0):(R.toArray(L.__data,N),N+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,M,v,T){const A=_.value,w=M+"_"+v;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{const S=T[w];if(typeof A=="number"||typeof A=="boolean"){if(S!==A)return T[w]=A,!0}else if(S.equals(A)===!1)return S.copy(A),!0}return!1}function d(_){const M=_.uniforms;let v=0;const T=16;for(let w=0,S=M.length;w<S;w++){const y=Array.isArray(M[w])?M[w]:[M[w]];for(let B=0,L=y.length;B<L;B++){const z=y[B],C=Array.isArray(z.value)?z.value:[z.value];for(let N=0,D=C.length;N<D;N++){const R=C[N],I=x(R),k=v%T,F=k%I.boundary,V=k+F;v+=F,V!==0&&T-V<I.storage&&(v+=T-V),z.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=I.storage}}}const A=v%T;return A>0&&(v+=T-A),_.__size=v,_.__cache={},this}function x(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Yt("WebGLRenderer: Unsupported uniform value type.",_),M}function f(_){const M=_.target;M.removeEventListener("dispose",f);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(const _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:g}}const $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function jg(){return Vn===null&&(Vn=new us($g,16,16,1030,1016),Vn.name="DFG_LUT",Vn.minFilter=1006,Vn.magFilter=1006,Vn.wrapS=1001,Vn.wrapT=1001,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class Jg{constructor(t={}){const{canvas:e=yh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:p=1009}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const x=p,f=new Set([1033,1031,1029]),g=new Set([1009,1014,1012,1020,1017,1018]),_=new Uint32Array(4),M=new Int32Array(4);let v=null,T=null;const A=[],w=[];let S=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let B=!1;this._outputColorSpace=dn;let L=0,z=0,C=null,N=-1,D=null;const R=new Ce,I=new Ce;let k=null;const F=new Dt(0);let V=0,X=e.width,Z=e.height,rt=1,dt=null,J=null;const E=new Ce(0,0,X,Z),G=new Ce(0,0,X,Z);let W=!1;const et=new oa;let ct=!1,pt=!1;const ot=new oe,ut=new H,j=new Ce,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function mt(){return C===null?rt:1}let O=n;function Et(P,$){return e.getContext(P,$)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r183"),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",me,!1),O===null){const $="webgl2";if(O=Et($,P),O===null)throw Et($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw re("WebGLRenderer: "+P.message),P}let St,Ct,ft,U,b,Y,st,ht,at,It,Mt,kt,Xt,gt,_t,Ut,Ot,Rt,Qt,q,yt,vt,Lt;function xt(){St=new Jm(O),St.init(),yt=new Vg(O,St),Ct=new Hm(O,St,t,yt),ft=new zg(O,St),Ct.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),U=new t0(O),b=new Tg,Y=new Gg(O,St,ft,b,Ct,yt,U),st=new jm(y),ht=new sd(O),vt=new Vm(O,ht),at=new Km(O,ht,U,vt),It=new n0(O,at,ht,vt,U),Rt=new e0(O,Ct,Y),_t=new Wm(b),Mt=new Eg(y,st,St,Ct,vt,_t),kt=new Yg(y,b),Xt=new wg,gt=new Ig(St),Ot=new Gm(y,st,ft,It,d,c),Ut=new Bg(y,It,Ct),Lt=new Zg(O,U,Ct,ft),Qt=new km(O,St,U),q=new Qm(O,St,U),U.programs=Mt.programs,y.capabilities=Ct,y.extensions=St,y.properties=b,y.renderLists=Xt,y.shadowMap=Ut,y.state=ft,y.info=U}xt(),x!==1009&&(S=new r0(x,e.width,e.height,r,s));const lt=new Xg(y,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=St.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=St.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(P){P!==void 0&&(rt=P,this.setSize(X,Z,!1))},this.getSize=function(P){return P.set(X,Z)},this.setSize=function(P,$,nt=!0){if(lt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,Z=$,e.width=Math.floor(P*rt),e.height=Math.floor($*rt),nt===!0&&(e.style.width=P+"px",e.style.height=$+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(X*rt,Z*rt).floor()},this.setDrawingBufferSize=function(P,$,nt){X=P,Z=$,rt=nt,e.width=Math.floor(P*nt),e.height=Math.floor($*nt),this.setViewport(0,0,P,$)},this.setEffects=function(P){if(x===1009){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let $=0;$<P.length;$++)if(P[$].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(E)},this.setViewport=function(P,$,nt,tt){P.isVector4?E.set(P.x,P.y,P.z,P.w):E.set(P,$,nt,tt),ft.viewport(R.copy(E).multiplyScalar(rt).round())},this.getScissor=function(P){return P.copy(G)},this.setScissor=function(P,$,nt,tt){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,$,nt,tt),ft.scissor(I.copy(G).multiplyScalar(rt).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(P){ft.setScissorTest(W=P)},this.setOpaqueSort=function(P){dt=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,nt=!0){let tt=0;if(P){let K=!1;if(C!==null){const At=C.texture.format;K=f.has(At)}if(K){const At=C.texture.type,Pt=g.has(At),wt=Ot.getClearColor(),Bt=Ot.getClearAlpha(),Vt=wt.r,jt=wt.g,te=wt.b;Pt?(_[0]=Vt,_[1]=jt,_[2]=te,_[3]=Bt,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Vt,M[1]=jt,M[2]=te,M[3]=Bt,O.clearBufferiv(O.COLOR,0,M))}else tt|=O.COLOR_BUFFER_BIT}$&&(tt|=O.DEPTH_BUFFER_BIT),nt&&(tt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&O.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",me,!1),Ot.dispose(),Xt.dispose(),gt.dispose(),b.dispose(),st.dispose(),It.dispose(),vt.dispose(),Lt.dispose(),Mt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Hl),lt.removeEventListener("sessionend",Wl),Xi.stop()};function Nt(P){P.preventDefault(),Ql("WebGLRenderer: Context Lost."),B=!0}function $t(){Ql("WebGLRenderer: Context Restored."),B=!1;const P=U.autoReset,$=Ut.enabled,nt=Ut.autoUpdate,tt=Ut.needsUpdate,K=Ut.type;xt(),U.autoReset=P,Ut.enabled=$,Ut.autoUpdate=nt,Ut.needsUpdate=tt,Ut.type=K}function me(P){re("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ue(P){const $=P.target;$.removeEventListener("dispose",ue),ni($)}function ni(P){ii(P),b.remove(P)}function ii(P){const $=b.get(P).programs;$!==void 0&&($.forEach(function(nt){Mt.releaseProgram(nt)}),P.isShaderMaterial&&Mt.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,nt,tt,K,At){$===null&&($=Q);const Pt=K.isMesh&&K.matrixWorld.determinant()<0,wt=mh(P,$,nt,tt,K);ft.setMaterial(tt,Pt);let Bt=nt.index,Vt=1;if(tt.wireframe===!0){if(Bt=at.getWireframeAttribute(nt),Bt===void 0)return;Vt=2}const jt=nt.drawRange,te=nt.attributes.position;let Ht=jt.start*Vt,fe=(jt.start+jt.count)*Vt;At!==null&&(Ht=Math.max(Ht,At.start*Vt),fe=Math.min(fe,(At.start+At.count)*Vt)),Bt!==null?(Ht=Math.max(Ht,0),fe=Math.min(fe,Bt.count)):te!=null&&(Ht=Math.max(Ht,0),fe=Math.min(fe,te.count));const Pe=fe-Ht;if(Pe<0||Pe===1/0)return;vt.setup(K,tt,wt,nt,Bt);let Te,de=Qt;if(Bt!==null&&(Te=ht.get(Bt),de=q,de.setIndex(Te)),K.isMesh)tt.wireframe===!0?(ft.setLineWidth(tt.wireframeLinewidth*mt()),de.setMode(O.LINES)):de.setMode(O.TRIANGLES);else if(K.isLine){let $e=tt.linewidth;$e===void 0&&($e=1),ft.setLineWidth($e*mt()),K.isLineSegments?de.setMode(O.LINES):K.isLineLoop?de.setMode(O.LINE_LOOP):de.setMode(O.LINE_STRIP)}else K.isPoints?de.setMode(O.POINTS):K.isSprite&&de.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ho("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))de.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const $e=K._multiDrawStarts,zt=K._multiDrawCounts,an=K._multiDrawCount,ae=Bt?ht.get(Bt).bytesPerElement:1,Cn=b.get(tt).currentProgram.getUniforms();for(let zn=0;zn<an;zn++)Cn.setValue(O,"_gl_DrawID",zn),de.render($e[zn]/ae,zt[zn])}else if(K.isInstancedMesh)de.renderInstances(Ht,Pe,K.count);else if(nt.isInstancedBufferGeometry){const $e=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,zt=Math.min(nt.instanceCount,$e);de.renderInstances(Ht,Pe,zt)}else de.render(Ht,Pe)};function kl(P,$,nt){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,Zs(P,$,nt),P.side=0,P.needsUpdate=!0,Zs(P,$,nt),P.side=2):Zs(P,$,nt)}this.compile=function(P,$,nt=null){nt===null&&(nt=P),T=gt.get(nt),T.init($),w.push(T),nt.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),P!==nt&&P.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights();const tt=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const At=K.material;if(At)if(Array.isArray(At))for(let Pt=0;Pt<At.length;Pt++){const wt=At[Pt];kl(wt,nt,K),tt.add(wt)}else kl(At,nt,K),tt.add(At)}),T=w.pop(),tt},this.compileAsync=function(P,$,nt=null){const tt=this.compile(P,$,nt);return new Promise(K=>{function At(){if(tt.forEach(function(Pt){b.get(Pt).currentProgram.isReady()&&tt.delete(Pt)}),tt.size===0){K(P);return}setTimeout(At,10)}St.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let ma=null;function ph(P){ma&&ma(P)}function Hl(){Xi.stop()}function Wl(){Xi.start()}const Xi=new Ju;Xi.setAnimationLoop(ph),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(P){ma=P,lt.setAnimationLoop(P),P===null?Xi.stop():Xi.start()},lt.addEventListener("sessionstart",Hl),lt.addEventListener("sessionend",Wl),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;const nt=lt.enabled===!0&&lt.isPresenting===!0,tt=S!==null&&(C===null||nt)&&S.begin(y,C);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera($),$=lt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,$,C),T=gt.get(P,w.length),T.init($),w.push(T),ot.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),et.setFromProjectionMatrix(ot,2e3,$.reversedDepth),pt=this.localClippingEnabled,ct=_t.init(this.clippingPlanes,pt),v=Xt.get(P,A.length),v.init(),A.push(v),lt.enabled===!0&&lt.isPresenting===!0){const Pt=y.xr.getDepthSensingMesh();Pt!==null&&ga(Pt,$,-1/0,y.sortObjects)}ga(P,$,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(dt,J),it=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,it&&Ot.addToRenderList(v,P),this.info.render.frame++,ct===!0&&_t.beginShadows();const K=T.state.shadowsArray;if(Ut.render(K,P,$),ct===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset(),(tt&&S.hasRenderPass())===!1){const Pt=v.opaque,wt=v.transmissive;if(T.setupLights(),$.isArrayCamera){const Bt=$.cameras;if(wt.length>0)for(let Vt=0,jt=Bt.length;Vt<jt;Vt++){const te=Bt[Vt];ql(Pt,wt,P,te)}it&&Ot.render(P);for(let Vt=0,jt=Bt.length;Vt<jt;Vt++){const te=Bt[Vt];Xl(v,P,te,te.viewport)}}else wt.length>0&&ql(Pt,wt,P,$),it&&Ot.render(P),Xl(v,P,$)}C!==null&&z===0&&(Y.updateMultisampleRenderTarget(C),Y.updateRenderTargetMipmap(C)),tt&&S.end(y),P.isScene===!0&&P.onAfterRender(y,P,$),vt.resetDefaultState(),N=-1,D=null,w.pop(),w.length>0?(T=w[w.length-1],ct===!0&&_t.setGlobalState(y.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function ga(P,$,nt,tt){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||et.intersectsSprite(P)){tt&&j.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ot);const Pt=It.update(P),wt=P.material;wt.visible&&v.push(P,Pt,wt,nt,j.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||et.intersectsObject(P))){const Pt=It.update(P),wt=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),j.copy(P.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),j.copy(Pt.boundingSphere.center)),j.applyMatrix4(P.matrixWorld).applyMatrix4(ot)),Array.isArray(wt)){const Bt=Pt.groups;for(let Vt=0,jt=Bt.length;Vt<jt;Vt++){const te=Bt[Vt],Ht=wt[te.materialIndex];Ht&&Ht.visible&&v.push(P,Pt,Ht,nt,j.z,te)}}else wt.visible&&v.push(P,Pt,wt,nt,j.z,null)}}const At=P.children;for(let Pt=0,wt=At.length;Pt<wt;Pt++)ga(At[Pt],$,nt,tt)}function Xl(P,$,nt,tt){const{opaque:K,transmissive:At,transparent:Pt}=P;T.setupLightsView(nt),ct===!0&&_t.setGlobalState(y.clippingPlanes,nt),tt&&ft.viewport(R.copy(tt)),K.length>0&&Ys(K,$,nt),At.length>0&&Ys(At,$,nt),Pt.length>0&&Ys(Pt,$,nt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ql(P,$,nt,tt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[tt.id]===void 0){const Ht=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[tt.id]=new wn(1,1,{generateMipmaps:!0,type:Ht?1016:1009,minFilter:1008,samples:Ct.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace})}const At=T.state.transmissionRenderTarget[tt.id],Pt=tt.viewport||R;At.setSize(Pt.z*y.transmissionResolutionScale,Pt.w*y.transmissionResolutionScale);const wt=y.getRenderTarget(),Bt=y.getActiveCubeFace(),Vt=y.getActiveMipmapLevel();y.setRenderTarget(At),y.getClearColor(F),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),it&&Ot.render(nt);const jt=y.toneMapping;y.toneMapping=0;const te=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),T.setupLightsView(tt),ct===!0&&_t.setGlobalState(y.clippingPlanes,tt),Ys(P,nt,tt),Y.updateMultisampleRenderTarget(At),Y.updateRenderTargetMipmap(At),St.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let fe=0,Pe=$.length;fe<Pe;fe++){const Te=$[fe],{object:de,geometry:$e,material:zt,group:an}=Te;if(zt.side===2&&de.layers.test(tt.layers)){const ae=zt.side;zt.side=1,zt.needsUpdate=!0,Yl(de,nt,tt,$e,zt,an),zt.side=ae,zt.needsUpdate=!0,Ht=!0}}Ht===!0&&(Y.updateMultisampleRenderTarget(At),Y.updateRenderTargetMipmap(At))}y.setRenderTarget(wt,Bt,Vt),y.setClearColor(F,V),te!==void 0&&(tt.viewport=te),y.toneMapping=jt}function Ys(P,$,nt){const tt=$.isScene===!0?$.overrideMaterial:null;for(let K=0,At=P.length;K<At;K++){const Pt=P[K],{object:wt,geometry:Bt,group:Vt}=Pt;let jt=Pt.material;jt.allowOverride===!0&&tt!==null&&(jt=tt),wt.layers.test(nt.layers)&&Yl(wt,$,nt,Bt,jt,Vt)}}function Yl(P,$,nt,tt,K,At){P.onBeforeRender(y,$,nt,tt,K,At),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(y,$,nt,tt,P,At),K.transparent===!0&&K.side===2&&K.forceSinglePass===!1?(K.side=1,K.needsUpdate=!0,y.renderBufferDirect(nt,$,tt,K,P,At),K.side=0,K.needsUpdate=!0,y.renderBufferDirect(nt,$,tt,K,P,At),K.side=2):y.renderBufferDirect(nt,$,tt,K,P,At),P.onAfterRender(y,$,nt,tt,K,At)}function Zs(P,$,nt){$.isScene!==!0&&($=Q);const tt=b.get(P),K=T.state.lights,At=T.state.shadowsArray,Pt=K.state.version,wt=Mt.getParameters(P,K.state,At,$,nt),Bt=Mt.getProgramCacheKey(wt);let Vt=tt.programs;tt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?$.environment:null,tt.fog=$.fog;const jt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;tt.envMap=st.get(P.envMap||tt.environment,jt),tt.envMapRotation=tt.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",ue),Vt=new Map,tt.programs=Vt);let te=Vt.get(Bt);if(te!==void 0){if(tt.currentProgram===te&&tt.lightsStateVersion===Pt)return $l(P,wt),te}else wt.uniforms=Mt.getUniforms(P),P.onBeforeCompile(wt,y),te=Mt.acquireProgram(wt,Bt),Vt.set(Bt,te),tt.uniforms=wt.uniforms;const Ht=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=_t.uniform),$l(P,wt),tt.needsLights=xh(P),tt.lightsStateVersion=Pt,tt.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.lightProbe.value=K.state.probe,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),tt.currentProgram=te,tt.uniformsList=null,te}function Zl(P){if(P.uniformsList===null){const $=P.currentProgram.getUniforms();P.uniformsList=Fo.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function $l(P,$){const nt=b.get(P);nt.outputColorSpace=$.outputColorSpace,nt.batching=$.batching,nt.batchingColor=$.batchingColor,nt.instancing=$.instancing,nt.instancingColor=$.instancingColor,nt.instancingMorph=$.instancingMorph,nt.skinning=$.skinning,nt.morphTargets=$.morphTargets,nt.morphNormals=$.morphNormals,nt.morphColors=$.morphColors,nt.morphTargetsCount=$.morphTargetsCount,nt.numClippingPlanes=$.numClippingPlanes,nt.numIntersection=$.numClipIntersection,nt.vertexAlphas=$.vertexAlphas,nt.vertexTangents=$.vertexTangents,nt.toneMapping=$.toneMapping}function mh(P,$,nt,tt,K){$.isScene!==!0&&($=Q),Y.resetTextureUnits();const At=$.fog,Pt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?$.environment:null,wt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ts,Bt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Vt=st.get(tt.envMap||Pt,Bt),jt=tt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,te=!!nt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ht=!!nt.morphAttributes.position,fe=!!nt.morphAttributes.normal,Pe=!!nt.morphAttributes.color;let Te=0;tt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Te=y.toneMapping);const de=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,$e=de!==void 0?de.length:0,zt=b.get(tt),an=T.state.lights;if(ct===!0&&(pt===!0||P!==D)){const He=P===D&&tt.id===N;_t.setState(tt,P,He)}let ae=!1;tt.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==an.state.version||zt.outputColorSpace!==wt||K.isBatchedMesh&&zt.batching===!1||!K.isBatchedMesh&&zt.batching===!0||K.isBatchedMesh&&zt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&zt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&zt.instancing===!1||!K.isInstancedMesh&&zt.instancing===!0||K.isSkinnedMesh&&zt.skinning===!1||!K.isSkinnedMesh&&zt.skinning===!0||K.isInstancedMesh&&zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&zt.instancingMorph===!1&&K.morphTexture!==null||zt.envMap!==Vt||tt.fog===!0&&zt.fog!==At||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==_t.numPlanes||zt.numIntersection!==_t.numIntersection)||zt.vertexAlphas!==jt||zt.vertexTangents!==te||zt.morphTargets!==Ht||zt.morphNormals!==fe||zt.morphColors!==Pe||zt.toneMapping!==Te||zt.morphTargetsCount!==$e)&&(ae=!0):(ae=!0,zt.__version=tt.version);let Cn=zt.currentProgram;ae===!0&&(Cn=Zs(tt,$,K));let zn=!1,qi=!1,fr=!1;const pe=Cn.getUniforms(),Ye=zt.uniforms;if(ft.useProgram(Cn.program)&&(zn=!0,qi=!0,fr=!0),tt.id!==N&&(N=tt.id,qi=!0),zn||D!==P){ft.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),pe.setValue(O,"projectionMatrix",P.projectionMatrix),pe.setValue(O,"viewMatrix",P.matrixWorldInverse);const yi=pe.map.cameraPosition;yi!==void 0&&yi.setValue(O,ut.setFromMatrixPosition(P.matrixWorld)),Ct.logarithmicDepthBuffer&&pe.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&pe.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),D!==P&&(D=P,qi=!0,fr=!0)}if(zt.needsLights&&(an.state.directionalShadowMap.length>0&&pe.setValue(O,"directionalShadowMap",an.state.directionalShadowMap,Y),an.state.spotShadowMap.length>0&&pe.setValue(O,"spotShadowMap",an.state.spotShadowMap,Y),an.state.pointShadowMap.length>0&&pe.setValue(O,"pointShadowMap",an.state.pointShadowMap,Y)),K.isSkinnedMesh){pe.setOptional(O,K,"bindMatrix"),pe.setOptional(O,K,"bindMatrixInverse");const He=K.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),pe.setValue(O,"boneTexture",He.boneTexture,Y))}K.isBatchedMesh&&(pe.setOptional(O,K,"batchingTexture"),pe.setValue(O,"batchingTexture",K._matricesTexture,Y),pe.setOptional(O,K,"batchingIdTexture"),pe.setValue(O,"batchingIdTexture",K._indirectTexture,Y),pe.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&pe.setValue(O,"batchingColorTexture",K._colorsTexture,Y));const Si=nt.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&Rt.update(K,nt,Cn),(qi||zt.receiveShadow!==K.receiveShadow)&&(zt.receiveShadow=K.receiveShadow,pe.setValue(O,"receiveShadow",K.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&$.environment!==null&&(Ye.envMapIntensity.value=$.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=jg()),qi&&(pe.setValue(O,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&gh(Ye,fr),At&&tt.fog===!0&&kt.refreshFogUniforms(Ye,At),kt.refreshMaterialUniforms(Ye,tt,rt,Z,T.state.transmissionRenderTarget[P.id]),Fo.upload(O,Zl(zt),Ye,Y)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Fo.upload(O,Zl(zt),Ye,Y),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&pe.setValue(O,"center",K.center),pe.setValue(O,"modelViewMatrix",K.modelViewMatrix),pe.setValue(O,"normalMatrix",K.normalMatrix),pe.setValue(O,"modelMatrix",K.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const He=tt.uniformsGroups;for(let yi=0,dr=He.length;yi<dr;yi++){const jl=He[yi];Lt.update(jl,Cn),Lt.bind(jl,Cn)}}return Cn}function gh(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function xh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,$,nt){const tt=b.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),b.get(P.texture).__webglTexture=$,b.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:nt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){const nt=b.get(P);nt.__webglFramebuffer=$,nt.__useDefaultFramebuffer=$===void 0};const _h=O.createFramebuffer();this.setRenderTarget=function(P,$=0,nt=0){C=P,L=$,z=nt;let tt=null,K=!1,At=!1;if(P){const wt=b.get(P);if(wt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,wt.__webglFramebuffer),R.copy(P.viewport),I.copy(P.scissor),k=P.scissorTest,ft.viewport(R),ft.scissor(I),ft.setScissorTest(k),N=-1;return}else if(wt.__webglFramebuffer===void 0)Y.setupRenderTarget(P);else if(wt.__hasExternalTextures)Y.rebindTextures(P,b.get(P.texture).__webglTexture,b.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const jt=P.depthTexture;if(wt.__boundDepthTexture!==jt){if(jt!==null&&b.has(jt)&&(P.width!==jt.image.width||P.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(P)}}const Bt=P.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(At=!0);const Vt=b.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[$])?tt=Vt[$][nt]:tt=Vt[$],K=!0):P.samples>0&&Y.useMultisampledRTT(P)===!1?tt=b.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?tt=Vt[nt]:tt=Vt,R.copy(P.viewport),I.copy(P.scissor),k=P.scissorTest}else R.copy(E).multiplyScalar(rt).floor(),I.copy(G).multiplyScalar(rt).floor(),k=W;if(nt!==0&&(tt=_h),ft.bindFramebuffer(O.FRAMEBUFFER,tt)&&ft.drawBuffers(P,tt),ft.viewport(R),ft.scissor(I),ft.setScissorTest(k),K){const wt=b.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt.__webglTexture,nt)}else if(At){const wt=$;for(let Bt=0;Bt<P.textures.length;Bt++){const Vt=b.get(P.textures[Bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Bt,Vt.__webglTexture,nt,wt)}}else if(P!==null&&nt!==0){const wt=b.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,nt)}N=-1},this.readRenderTargetPixels=function(P,$,nt,tt,K,At,Pt,wt=0){if(!(P&&P.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=b.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Bt=Bt[Pt]),Bt){ft.bindFramebuffer(O.FRAMEBUFFER,Bt);try{const Vt=P.textures[wt],jt=Vt.format,te=Vt.type;if(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+wt),!Ct.textureFormatReadable(jt)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(te)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-tt&&nt>=0&&nt<=P.height-K&&O.readPixels($,nt,tt,K,yt.convert(jt),yt.convert(te),At)}finally{const Vt=C!==null?b.get(C).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(P,$,nt,tt,K,At,Pt,wt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=b.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Bt=Bt[Pt]),Bt)if($>=0&&$<=P.width-tt&&nt>=0&&nt<=P.height-K){ft.bindFramebuffer(O.FRAMEBUFFER,Bt);const Vt=P.textures[wt],jt=Vt.format,te=Vt.type;if(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+wt),!Ct.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ht),O.bufferData(O.PIXEL_PACK_BUFFER,At.byteLength,O.STREAM_READ),O.readPixels($,nt,tt,K,yt.convert(jt),yt.convert(te),0);const fe=C!==null?b.get(C).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,fe);const Pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await bh(O,Pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ht),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,At),O.deleteBuffer(Ht),O.deleteSync(Pe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,nt=0){const tt=Math.pow(2,-nt),K=Math.floor(P.image.width*tt),At=Math.floor(P.image.height*tt),Pt=$!==null?$.x:0,wt=$!==null?$.y:0;Y.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,nt,0,0,Pt,wt,K,At),ft.unbindTexture()};const vh=O.createFramebuffer(),Mh=O.createFramebuffer();this.copyTextureToTexture=function(P,$,nt=null,tt=null,K=0,At=0){let Pt,wt,Bt,Vt,jt,te,Ht,fe,Pe;const Te=P.isCompressedTexture?P.mipmaps[At]:P.image;if(nt!==null)Pt=nt.max.x-nt.min.x,wt=nt.max.y-nt.min.y,Bt=nt.isBox3?nt.max.z-nt.min.z:1,Vt=nt.min.x,jt=nt.min.y,te=nt.isBox3?nt.min.z:0;else{const Ye=Math.pow(2,-K);Pt=Math.floor(Te.width*Ye),wt=Math.floor(Te.height*Ye),P.isDataArrayTexture?Bt=Te.depth:P.isData3DTexture?Bt=Math.floor(Te.depth*Ye):Bt=1,Vt=0,jt=0,te=0}tt!==null?(Ht=tt.x,fe=tt.y,Pe=tt.z):(Ht=0,fe=0,Pe=0);const de=yt.convert($.format),$e=yt.convert($.type);let zt;$.isData3DTexture?(Y.setTexture3D($,0),zt=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Y.setTexture2DArray($,0),zt=O.TEXTURE_2D_ARRAY):(Y.setTexture2D($,0),zt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);const an=O.getParameter(O.UNPACK_ROW_LENGTH),ae=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Cn=O.getParameter(O.UNPACK_SKIP_PIXELS),zn=O.getParameter(O.UNPACK_SKIP_ROWS),qi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Te.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Te.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,jt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,te);const fr=P.isDataArrayTexture||P.isData3DTexture,pe=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){const Ye=b.get(P),Si=b.get($),He=b.get(Ye.__renderTarget),yi=b.get(Si.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,He.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let dr=0;dr<Bt;dr++)fr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,b.get(P).__webglTexture,K,te+dr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,b.get($).__webglTexture,At,Pe+dr)),O.blitFramebuffer(Vt,jt,Pt,wt,Ht,fe,Pt,wt,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||b.has(P)){const Ye=b.get(P),Si=b.get($);ft.bindFramebuffer(O.READ_FRAMEBUFFER,vh),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,Mh);for(let He=0;He<Bt;He++)fr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ye.__webglTexture,K,te+He):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ye.__webglTexture,K),pe?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Si.__webglTexture,At,Pe+He):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Si.__webglTexture,At),K!==0?O.blitFramebuffer(Vt,jt,Pt,wt,Ht,fe,Pt,wt,O.COLOR_BUFFER_BIT,O.NEAREST):pe?O.copyTexSubImage3D(zt,At,Ht,fe,Pe+He,Vt,jt,Pt,wt):O.copyTexSubImage2D(zt,At,Ht,fe,Vt,jt,Pt,wt);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pe?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(zt,At,Ht,fe,Pe,Pt,wt,Bt,de,$e,Te.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,At,Ht,fe,Pe,Pt,wt,Bt,de,Te.data):O.texSubImage3D(zt,At,Ht,fe,Pe,Pt,wt,Bt,de,$e,Te):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,At,Ht,fe,Pt,wt,de,$e,Te.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,At,Ht,fe,Te.width,Te.height,de,Te.data):O.texSubImage2D(O.TEXTURE_2D,At,Ht,fe,Pt,wt,de,$e,Te);O.pixelStorei(O.UNPACK_ROW_LENGTH,an),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,zn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qi),At===0&&$.generateMipmaps&&O.generateMipmap(zt),ft.unbindTexture()},this.initRenderTarget=function(P){b.get(P).__webglFramebuffer===void 0&&Y.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Y.setTextureCube(P,0):P.isData3DTexture?Y.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Y.setTexture2DArray(P,0):Y.setTexture2D(P,0),ft.unbindTexture()},this.resetState=function(){L=0,z=0,C=null,ft.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const En=265,Yo=2/3,In=new Float32Array(En*En),ss=new us(new Uint8Array(En*En),En,En,1028);ss.minFilter=ss.magFilter=1006;ss.needsUpdate=!0;let Bs,ih;function Kg(i){Bs=i,ih=i.attributes.position.array.slice(),Bs.setAttribute("cut",new Ie(In,1))}function Qg(i,t){return Math.round((t+88)/Yo)*En+Math.round((i+88)/Yo)}function xe(i,t){if(Math.abs(i)>75||Math.abs(t)>75)return 0;const e=(i+88)/Yo,n=(t+88)/Yo,r=e%1,s=n%1,o=Math.floor(e)+En*Math.floor(n);return r+s<=1?In[o]*(1-r-s)+In[o+1]*r+In[o+En]*s:In[o+En+1]*(r+s-1)+In[o+1]*(1-s)+In[o+En]*(1-r)}function tx(i,t,e){const n=t.edits,r=t.found,s=Bs.attributes.position;function o(l,u){In[l]=u,ss.image.data[l]=Math.min(255,u*1100),s.setY(l,ih[l*3+1]-u)}function a(){s.needsUpdate=Bs.attributes.cut.needsUpdate=ss.needsUpdate=!0,Bs.computeVertexNormals()}for(const[l,u]of Object.entries(n))o(+l,u);a();function c(l,u,m){const h=Qg(l,u);let p=!1;for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++){const M=h+g*En+_,v=s.getX(M),T=s.getZ(M),A=Math.hypot(l-v,u-T);if(A>=2.92||!m&&e(v,T))continue;const w=1-Ge.smoothstep(A,1.22,2.92),S=m?Math.max(0,In[M]-1.2):Math.min(6,In[M]+.75*w),y=Math.round(S*100)/100;Math.abs(y-In[M])<.005||(y?n[M]=y:delete n[M],o(M,y),p=!0)}p&&a();const d=Math.round(xe(l,u)/.75),x=Math.round(l/3)+","+Math.round(u/3),f=p&&!m&&d>(r[x]||0);return f&&(r[x]=d),{changed:p,fresh:f,level:d}}return c}const Zo=new us(new Uint8Array(512*512),512,512,1028);Zo.needsUpdate=!0;function su(i){const t=Zo.image.data;t.fill(0);for(const e of i){const n=256+e.x*3.5,r=256+e.z*3.5,s=e.kind==="fire"?3.65:2.46;for(let o=Math.floor(n-s);o<=n+s;o++)for(let a=Math.floor(r-s);a<=r+s;a++)Math.hypot(o+.5-n,a+.5-r)<s&&(t[a*512+o]=255)}Zo.needsUpdate=!0}function ex(i,t,e){const n=Ll();return i.customProgramCacheKey=()=>t,i.onBeforeCompile=r=>{r.uniforms.landTime=e,r.uniforms.grain={value:n},r.vertexShader=`varying vec3 land;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),t==="terrain"&&(r.vertexShader=`attribute float cut; varying float dug;
`+r.vertexShader.replace("land=position;","land=position;dug=cut;")),r.uniforms.excavationMap={value:ss},t==="props"&&(r.uniforms.footprints={value:Zo},r.vertexShader=`uniform sampler2D footprints;
`+r.vertexShader.replace("land=position;","land=position; transformed.y-=.95*texture2D(footprints,position.xz*(3.5/512.)+.5).r;")),r.fragmentShader=`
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
   `)},i}let kn;function Ll(){if(kn)return kn;let i=92;const t=Uint8Array.from({length:65536},()=>(i=i*16807%2147483647)%256);return kn=new us(t,256,256,1028),kn.wrapS=kn.wrapT=1e3,kn.generateMipmaps=!0,kn.minFilter=1008,kn.magFilter=1006,kn.needsUpdate=!0,kn}function nx(i,t){const e=new bt,n=new wn(1,1,{samples:t?0:2});n.texture.colorSpace=dn,n.depthTexture=new ns(1,1);const r=new bl,s=new ua(-1,1,1,-1,0,1),o={paint:{value:n.texture},depthMap:{value:n.depthTexture},paper:{value:Ll()},size:{value:e}},a=new mn({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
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
 }`});return r.add(new ee(new Qn(2,2),a)),{begin(){i.getDrawingBufferSize(e),(n.width!==e.x||n.height!==e.y)&&n.setSize(e.x,e.y),i.setRenderTarget(n)},finish(){i.setRenderTarget(null),i.render(r,s)}}}function Ws(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new le;let l=0;for(let u=0;u<i.length;++u){const m=i[u];let h=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in m.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(m.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in m.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(m.morphAttributes[p])}if(t){let p;if(e)p=m.index.count;else if(m.attributes.position!==void 0)p=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(e){let u=0;const m=[];for(let h=0;h<i.length;++h){const p=i[h].index;for(let d=0;d<p.count;++d)m.push(p.getX(d)+u);u+=i[h].attributes.position.count}c.setIndex(m)}for(const u in s){const m=ou(s[u]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,m)}for(const u in o){const m=o[u][0].length;if(m===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<m;++h){const p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][h]);const d=ou(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(d)}}return c}function ou(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Ie(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const m=c/e;for(let h=0,p=u.count;h<p;h++)for(let d=0;d<e;d++){const x=u.getComponent(h,d);a.setComponent(h+m,d,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function ix(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),c={},l={},u=[],m=["getX","getY","getZ","getW"],h=["setX","setY","setZ","setW"];for(let _=0,M=a.length;_<M;_++){const v=a[_],T=i.attributes[v];c[v]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const A=i.morphAttributes[v];A&&(l[v]||(l[v]=[]),A.forEach((w,S)=>{const y=new w.array.constructor(w.count*w.itemSize);l[v][S]=new w.constructor(y,w.itemSize,w.normalized)}))}const p=t*.5,d=Math.log10(1/t),x=Math.pow(10,d),f=p*x;for(let _=0;_<s;_++){const M=n?n.getX(_):_;let v="";for(let T=0,A=a.length;T<A;T++){const w=a[T],S=i.getAttribute(w),y=S.itemSize;for(let B=0;B<y;B++)v+=`${~~(S[m[B]](M)*x+f)},`}if(v in e)u.push(e[v]);else{for(let T=0,A=a.length;T<A;T++){const w=a[T],S=i.getAttribute(w),y=i.morphAttributes[w],B=S.itemSize,L=c[w],z=l[w];for(let C=0;C<B;C++){const N=m[C],D=h[C];if(L[D](o,S[N](M)),y)for(let R=0,I=y.length;R<I;R++)z[R][D](o,y[R][N](M))}}e[v]=o,u.push(o),o++}}const g=i.clone();for(const _ in i.attributes){const M=c[_];if(g.setAttribute(_,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),_ in l)for(let v=0;v<l[_].length;v++){const T=l[_][v];g.morphAttributes[_][v]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return g.setIndex(u),g}const Ri=new Re({color:16499555,metalness:.42,roughness:.34,emissive:7418624}),To=new Re({color:9520675}),au=new Re({color:4006171}),rx=new nn({color:16767844}),sx=new rn,ox=new _e(.093,.093,.03,14);function rh(){const i=new ye,t=new ye,e=new ye;i.add(t,e),t.position.set(0,.59,-.364);function n(l,u,m,h,p,d,x,f){const g=new ee(sx,f);return g.position.set(u,m,h),g.scale.set(p,d,x),l.add(g),g}n(i,0,.083,0,1.16,.08,.72,au);for(let l=-2;l<=2;l++)n(i,l*.21,.127,0,.201,.022,.66,To);for(const l of[-1,1]){n(i,l*.572,.29,0,.07,.58,.76,To);for(let u=0;u<3;u++)n(i,0,.104+u*.192,l*.36,1.223,.182,.065,To);for(const u of[-1,1])n(i,l*.44,.305,u*.377,.082,.61,.055,Ri);n(t,l*.44,.129,.364,.092,.263,.827,Ri)}n(i,0,.041,0,1.247,.067,.803,Ri);for(const l of[-1,1])n(i,0,.563,l*.36,1.247,.067,.083,Ri),n(i,l*.575,.563,0,.097,.067,.72,Ri);n(t,0,.126,.364,1.224,.242,.786,To),n(t,0,.235,.364,1.27,.059,.82,Ri),n(t,0,0,.773,.19,.238,.061,Ri),n(t,0,-.014,.811,.046,.088,.015,au);for(let l=0;l<12;l++){const u=new ee(ox,l%3?Ri:rx);u.position.set(.46*Math.sin(l*13),.56+.102*Math.cos(l*7)**2,.241*Math.cos(l*31)),u.rotation.x=Math.sin(l*5)*.61,e.add(u)}let r=0,s=1/0,o,a;function c(l,u,m="vault"){if(o!==m?(o=m,s=1/0,r=u?-1.91:0):u&&!a&&(s=0),a=u,r=Ge.damp(r,u?-1.91:0,6,l),t.rotation.x=r,s+=l,e.visible=u&&s<.72,e.visible){const h=Ge.clamp((s-.15)/.57,0,1);e.position.y=h*.98,e.rotation.y=h*2;for(const p of e.children)p.scale.setScalar(1-h*h)}}return e.visible=!1,{group:i,update:c}}const{PI:Cr,sin:xi,cos:ar,hypot:ja,exp:ax}=Math,Ja=(i,t,e)=>ax(-(((i-t)/e)**2)),Rs=i=>2.21+4.5*Ja(i,6,5.2)+5.75*Ja(i,21,4.35)+4.88*Ja(i,36,4.74),Sn=i=>1.24*xi(i*.247),Or=(i,t)=>.083*ar(i*2.36+t)+.176*xi(t*.84)+.07*ar(i*4-t*.5)-.045*t,Pi=i=>document.getElementById(i);function lx(){let i=18713;const t=()=>(i=i*16807%2147483647)/2147483647,e=new bl,n=new Map;e.background=new Dt(463905),e.fog=new ra(1057849,.047);const r=new Re({vertexColors:!0,roughness:.69,side:2,flatShading:!0}),s=new nn({vertexColors:!0,side:2});function o(C,N){const D=new Float32Array(C.attributes.position.count*3);for(let R=0;R<D.length;R+=3)N.toArray(D,R);C.setAttribute("color",new Ie(D,3))}function a(C,N,D,R,I,k,F,V,X=0,Z=r){const rt=C.index?C.toNonIndexed():C.clone();rt.deleteAttribute("uv"),rt.deleteAttribute("normal"),rt.scale(k,F,V).rotateY(C===g?t()*Cr:0).rotateZ(X).translate(D,R,I),o(rt,new Dt(N).multiplyScalar(.74+t()*.41)),n.has(Z)||n.set(Z,[]),n.get(Z).push(rt)}const c=[],l=[],u=32;function m(C,N,D){c.push(...C,...N,...D);const R=new Dt(5466492).lerp(new Dt(5849949),t()*.66).multiplyScalar(.68+t()*.43);for(let I=0;I<3;I++)l.push(...R.toArray())}let h;for(let C=0;C<=92;C++){const N=C*.5-4,D=Sn(N),R=Rs(N),I=[];for(let k=0;k<u;k++){const F=k*Cr*2/u,V=1+.079*xi(5*F+N*.6)+.092*t(),X=D+R*ar(F)*V;I.push([X,1.28+N*-.045+(R*.91+1)*xi(F)*V,-N])}if(h)for(let k=0;k<u;k++){const F=(k+1)%u;m(h[k],I[k],h[F]),m(I[k],I[F],h[F])}if(C===0||C===92)for(let k=0;k<u;k++)m(I[k],I[(k+1)%u],[D,1.4-N*.045,-N]);h=I}const p=new le;p.setAttribute("position",new Zt(c,3)),p.setAttribute("color",new Zt(l,3)),p.computeVertexNormals(),e.add(new ee(p,r));const d=new Qn(23,46,72,154).rotateX(-Cr/2).translate(0,0,-19),x=d.attributes.position;for(let C=0;C<x.count;C++)x.setY(C,Or(x.getX(C),-x.getZ(C)));d.computeVertexNormals();const f=new Re({color:4608098,roughness:.48});f.onBeforeCompile=C=>{C.vertexShader=`varying vec3 groundPos;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=position;`),C.fragmentShader=`varying vec3 groundPos;
`+C.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=groundPos.xz;
   float stripe=sin(p.y*5.+p.x*2.+2.*sin(3.*p.x+p.y)+.55*sin(p.x*14.));
   diffuseColor.rgb*=.91+.15*stripe+.07*sin(p.x*27.+stripe)*sin(p.y*41.);
  `)},e.add(new ee(d,f));const g=new la,_=new Kn(1,1,8),M=new _e(.86,1,1,6),v=new Ne(1,10,5,0,Cr*2,0,Cr/2);for(let C=0;C<640;C++){const N=t()*44-3,D=Rs(N),R=Sn(N)+(C%2?1:-1)*(D-.04-t()*.86),I=Or(R,N),k=.14+t()**2*1.08;if(a(g,4741481,R,I,-N,k,k*1.21,k*.79,t()),C%2===0){const F=(t()-.5)*1.6,V=(.31+t()**3*2.36)*Math.min(1,D*.19);a(_,7235448,Sn(N)+D*F,1.3-.045*N+(D*.91+1)*Math.sqrt(1-F*F)-V*.26,-N,V*.19,V,V*.19,Cr)}}const T=[];for(let C=0;C<23;C++){const N=.7+C*1.82,D=Sn(N),R=Rs(N),I=C%2?1:-1,k=D+I*(R-1.06),F=Or(k,N),V=N<14?3597823:N<29?12680959:16758349;for(let X=0;X<8;X++){const Z=k+t()-.5,rt=-N+t()-.5,dt=(.25+t()**2*1.7)*Math.min(1,R*.23),J=dt*.159+.042,E=I*(.17+t()*.41);a(M,V,Z,F+dt*.34,rt,J,dt*.84,J,E),a(_,V,Z-.546*dt*xi(E),F+dt*.34+.546*dt*ar(E),rt,J*.94,dt*.274,J*.94,E,s)}if(C%3===0){const X=new Zr(V,23,9,1.62);X.position.set(k-I*.84,F+1.38,-N),e.add(X),T.push(X)}for(let X=0;X<11;X++){const Z=D+I*(R-1.28-t()*.94),rt=N+t()*1.47,dt=.11+t()*.27,J=Or(Z,rt);a(M,15517335,Z,J+dt*.48,-rt,.031,dt,.031),a(v,C%3?6352860:16750937,Z,J+dt,-rt,dt*.57,dt*.36,dt*.57,0,s)}}for(const[C,N]of n){const D=Ws(N);D.computeVertexNormals(),e.add(new ee(D,C))}const A=new Zr(16762234,8,8,1.58);e.add(A,new Zu(12241404,7954552,.77));const w=new le,S=[];for(let C=0;C<310;C++){const N=t()*42;S.push(Sn(N)+Rs(N)*(t()-.5)*1.64,t()*4-N*.045,-N)}w.setAttribute("position",new Zt(S,3));const y=new Iu(w,new Tl({color:16772249,size:.038,transparent:!0,opacity:.85}));e.add(y);const B=rh();B.group.position.set(Sn(37),Or(Sn(37),37),-37),B.group.scale.setScalar(1.39),e.add(B.group);const L=new Zr(16755249,9,8);L.position.copy(B.group.position),L.position.y+=1.4,L.position.z+=.8,e.add(L);const z=[6,21].map((C,N)=>{const D=new ee(new Bn(.322),new Re({color:N?16742634:7929855,emissive:N?10103954:34961,metalness:.35,roughness:.26}));return D.position.set(Sn(C),1,-C),D.scale.y=1.66,e.add(D),D});return{scene:e,torch:A,nodes:z,relic:B,lights:T,specks:y}}function cx(i,t,e,n){let r,s=null,o=-1;const a=i.position;function c(h,p){r??=lx(),s={pos:a.clone(),yaw:h,pitch:p},a.set(0,1.66,0),n(0,-.082),document.body.classList.add("below"),Pi("underground").hidden=!1,e("Follow the crystals into the mountain")}function l(){s&&(a.copy(s.pos),n(s.yaw,s.pitch),s=null,document.body.classList.remove("below"),Pi("underground").hidden=!0)}Pi("returnPit").onclick=l,Pi("claim").onclick=()=>{o<0||(o===2?(t.loot("vault",[[14,30],[17,1]]),e("30 gold coins · Crown of the deep")):(t.loot("gem"+o,[[15+o,1]]),e(o?"Violet geode found":"Glowstone found")),Pi("claim").hidden=!0,o=-1)};function u(h,p,d,x,f){const g=x*f/Math.max(1,ja(h,p)),_=Ge.clamp(-a.z+(h*ar(d)-p*xi(d))*g,-2.7,40.6),M=Rs(_)-1.22,v=Ge.clamp(a.x+(h*xi(d)+p*ar(d))*g,Sn(_)-M,Sn(_)+M);ja(v-Sn(37),_-37)>1.34&&(a.x=v,a.z=-_),a.y=Or(a.x,-a.z)+1.64}function m(h,p,d){const{scene:x,lights:f,torch:g,nodes:_,relic:M,specks:v}=r;g.position.copy(a),g.position.y-=.24,f.forEach((w,S)=>w.intensity=22+3*xi(p*1.7+S)),v.position.y=.25*xi(.67*p);const T=-a.z;Pi("region").textContent=T<14?"Glowstone Hollow":T<29?"Violet Grotto":"Amber Vault",o=-1,_.forEach((w,S)=>{w.visible=!t.opened["gem"+S],w.rotation.y=p,w.position.y=1.24+.16*ar(p*2)+w.position.z*.045,w.visible&&a.distanceTo(w.position)<2.89&&(o=S)});const A=!!t.opened.vault;!A&&ja(a.x-Sn(37),T-37)<3.3&&(o=2),M.update(d,A),Pi("claim").hidden=o<0,Pi("claim").lastChild.textContent=o===2?"Open chest":"Collect gem",h.render(x,i)}return{enter:c,leave:l,move:u,render:m,active:()=>!!s}}const sh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const oh=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e?.length&&e.forEach(r=>{const s=oh(r);n.appendChild(s)}),n},ux=(i,t={})=>{const n={...sh,...t};return oh(["svg",n,i])};const hx=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const lu=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const fx=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const dx=i=>{const t=fx(i);return t.charAt(0).toUpperCase()+t.slice(1)};const px=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),cu=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],uu=(i,{nameAttr:t,icons:e,attrs:n})=>{const r=i.getAttribute(t);if(r==null)return;const s=dx(r),o=e[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=px(i),c=lu(a)||lu(n)?{}:{"aria-hidden":"true"},l={...sh,"data-lucide":r,...c,...n,...a},u=cu(a),m=cu(n),h=hx("lucide",`lucide-${r}`,...u,...m);h&&Object.assign(l,{class:h});const p=ux(o,l);return i.parentNode?.replaceChild(p,i)};const mx=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];const gx=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const xx=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const _x=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];const vx=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];const Mx=[["path",{d:"M20 6 9 17l-5-5"}]];const Sx=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const yx=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const bx=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];const Ex=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const Tx=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];const Ax=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];const wx=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const Cx=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];const Rx=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];const Px=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];const Dx=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const Lx=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const Ix=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const Fx=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Ux=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Nx=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];const Ox=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Bx=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];const zx=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];const Gx=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const Vx=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];const kx=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Hx=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Wx=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Xx=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const qx=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];const Il=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(o=>uu(o,{nameAttr:t,icons:i,attrs:e})),r&&Array.from(n.querySelectorAll("template")).forEach(a=>Il({icons:i,nameAttr:t,attrs:e,root:a.content,inTemplates:r})),t==="data-lucide"){const o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>uu(a,{nameAttr:"icon-name",icons:i,attrs:e})))}};function Yx(i,t){function a(d,x,f,g,_,M,v,T=0,A=0){i(d-8,x+1.95,f+25,g,_,M,v,A,0,T)}const c=new _e(1,1,.1,32).rotateX(Math.PI/2);function l(d,x,f,g,_){t(c,d-8,x+1.95,f+25,g,g,1,_)}const u=new Mi(1,0);function m(d,x,f,g){for(let _=0;_<g;_++){const M=d+.68*Math.sin(_*4.62),v=x+.124*Math.cos(_*16),T=f+.128*Math.cos(_*8);t(u,M-8,v+1.95,T+25,.183,.164,.16,_%2?4748073:2840366),t(u,M-8,v+2.048,T+25.1,.084,.085,.089,[16733512,16746389,16766826,16775132][_%4])}}a(0,1.58,-2.31,5.9,3.26,.2,16770483),a(-2.435,1.58,2.31,1.03,3.26,.2,16770483),a(-.21,1.58,2.31,.74,3.26,.2,16770483),a(2.51,1.58,2.31,.88,3.26,.2,16770483),a(-1.25,2.873,2.31,1.36,.68,.2,16770483),a(1.12,.5,2.31,1.94,1.03,.2,16770483),a(1.12,2.89,2.31,1.94,.63,.2,16770483);for(const d of[-1,1]){const x=d*2.85;a(x,.445,0,.2,.98,4.62,16770483),a(x,2.85,0,.2,.73,4.62,16770483),a(x,1.71,0,.2,1.56,1.05,16770483);for(const f of[-1,1])a(x,1.71,f*1.99,.2,1.56,.5,16770483)}for(let d=0;d<3;d++)for(let x=0;x<11;x++)x>=2&&x<=4||a(-2.78+x*.552,.083+d*.215,2.427,.539,.205,.164,[8681832,11508604,7957341][(x+d*2)%3]);for(let d=0;d<22;d++)a(0,3.21+.116*d,0,5.95-d*.266,.13,4.77,16770483);function h(d,x,f,g,_,M,v,T){const A=Math.atan2(g,_),w=Math.hypot(g,_);for(const S of[-1,1]){a(d+S*_*.5,x-g*.5,f,w+.08,.195,M,5844512,-S*A);for(let y=0;y<v;y++){const B=(y+.5)/v;for(let L=0;L<T;L++){const z=new Dt(2967638).multiplyScalar(1.04+.26*Math.sin(y*73+L*53));a(d+S*(B*_+.087),x-g*B+.136,f+((L+.5)/T-.5)*M,w/v+.067,.092,M/T-.009,z,-S*(A-.095))}}a(d+S*_*.5,x-g*.5,f+M*.5+.052,w+.19,.201,.158,8605746,-S*A),a(d+S*_*.5,x-g*.5-.074,f+M*.5+.146,w+.13,.032,.048,16107398,-S*A)}a(d,x+.169,f,.294,.176,M+.16,2967638)}h(0,5.86,0,3.07,3.61,6.18,16,19);for(const d of[-1,1]){a(2.82*d,1.76,2.444,.17,3.08,.15,5844512),a(d*1.94,3.53,2.431,1.43,.147,.156,5844512,d*.68),a(2.97*d,1.55,-2.3,.14,3.1,.17,5844512);for(let x=0;x<2;x++){const f=-1.13+x*2.26;for(const g of[-1,1])a(2.87*d,1.71,f+g*.582,.35,1.6,.114,5844512),a(2.87*d,1.71+g*.733,f,.41,.128,1.29,5844512);a(2.87*d,1.71,f,.18,1.44,.054,8605746),a(2.87*d,1.71,f,.18,.057,1.1,8605746)}}a(0,3.08,2.45,5.9,.166,.205,5844512),l(0,4.17,2.448,.678,5844512),l(0,4.17,2.509,.567,16761171),a(0,4.17,2.576,.071,1.18,.082,5844512),a(0,4.17,2.576,1.18,.071,.082,5844512);const p=-1.25;for(let d=0;d<3;d++)a(p,.058+d*.098,3.49-d*.254,2.26,.144+d*.092,.514,10918017);for(const d of[-1,1])a(p+d*.932,1.425,3.193,.146,2.43,.149,5844512),a(p+d*.693,2.396,3.197,.756,.112,.126,8605746,-d*.72);a(p,2.632,3.17,2.32,.172,.172,5844512),a(p,2.92,2.95,2.61,.134,1.48,2967638,0,.348);for(const d of[-1,1])a(p+.69*d,1.436,2.37,.13,2.3,.45,5844512),a(1.12+d*.905,1.8,2.38,.14,1.64,.43,5844512),a(1.12,1.8+d*.75,2.38,1.942,.136,.51,5844512),a(1.12+d*.288,1.8,2.39,.054,1.42,.145,8605746),a(1.12,1.8+d*.222,2.39,1.822,.056,.145,8605746);a(p,2.534,2.37,1.49,.146,.43,5844512),a(p,.17,2.53,1.46,.33,.53,8605746);for(const d of[-.065,2.318])for(let x=0;x<8;x++)a(d,1.177+.18*x,2.543,.375,.169,.11,1400927,-.029);a(1.115,.924,2.667,2.25,.305,.494,8605746),m(1.12,1.158,2.822,31);for(const d of[-2.534,2.54]){m(d,.344,2.924,17);for(let x=0;x<14;x++){const f=d+.167*Math.sin(x*4.71);t(u,f-8,2.37+x*.184,27.575,.19,.169,.114,x%2?5731364:2774566),x%3===0&&t(u,f-8,2.42+x*.184,27.703,.097,.079,.093,15960461)}}for(let d=0;d<14;d++)a(1.74,3.436+d*.212,-.71,.784,.207,.832,d%2?10254180:8873559);a(1.74,6.405,-.71,.954,.226,.996,4799288)}function Zx(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.lineCap="round";let e=942;const n=()=>(e=e*16807%2147483647)/2147483647;function r(s,o,a,c,l){const u=Math.sin(a)*c,m=-Math.cos(a)*c;if(t.strokeStyle=l===0?"#ecffee":l===1?"#b6d5bf":"#789784",t.lineWidth=[2.4,5,8,12][l],t.beginPath(),t.moveTo(s,o),t.lineTo(s+u,o+m),t.stroke(),!l)return;const h=l===3?34:l===2?19:11;for(let p=0;p<h;p++){const d=(p+n())/h,x=a+(p%2?1:-1)*(.38+.75*n())*(1-.32*d);r(s+u*d,o+m*d,x,c*(.34+n()*.18)*(1-.74*d),l-1)}}return r(192,506,0,488,3),new Uu(i)}function $x(i,t){const e=Zx(),n=new $f({map:e,alphaTest:.3,side:2,alphaToCoverage:!0,vertexColors:!0}),s=matchMedia("(pointer:coarse)").matches?54:84,o=new le,a=[],c=[],l=[],u=[];for(let d=0;d<=3;d++){const x=d/3;for(let f=-1;f<=1;f++){a.push(f*.53,.14*Math.sin(x*Math.PI)-.135*Math.abs(f)-.19*x,x);const g=.49+.51*x-.1*Math.abs(f);c.push(g,g,g),l.push(f*.5+.5,x);const _=d*3+f+1;d&&f>-1&&u.push(_-4,_-1,_,_-4,_,_-3)}}o.setAttribute("position",new Zt(a,3)),o.setAttribute("uv",new Zt(l,2)),o.setAttribute("color",new Zt(c,3)),o.setIndex(u),o.computeVertexNormals();const m=new Map;for(const d of t){const x=Math.floor(d.x/32)+","+Math.floor(d.z/32);m.has(x)||m.set(x,[]),m.get(x).push(d)}const h=new Me,p=new Dt;for(const d of m.values()){const x=new es(o,n,d.length*s);let f=0;for(const{x:g,y:_,z:M,h:v,snow:T,phase:A}of d){const w=.205+.083*A;for(let S=0;S<s;S++){const y=S/s,B=S*2.4+A*21,L=w*v*(1-.89*y)*(.9+.17*Math.sin(B*7));h.position.set(g,_+v*(.22+.77*y),M),h.rotation.set(.22-.88*y+.24*Math.sin(B*2),B,.16*Math.cos(B),"YXZ"),h.scale.set(L*1.21,L*1.35,L),h.updateMatrix(),x.setMatrixAt(f,h.matrix),p.set(T&&Math.sin(B*12)>-.44?15135999:1323827),T||p.lerp(new Dt(4551781),y*y*.73),x.setColorAt(f++,p.multiplyScalar(.84+A*.42+.18*Math.cos(B)))}}x.castShadow=x.receiveShadow=!0,i.add(x)}}const{sin:be,cos:qn,abs:Ps,hypot:Fi,max:$r,min:dl,PI:Ss}=Math,ie=(i,t=0,e=1)=>dl(e,$r(t,i));let hu=2133;const Wt=()=>(hu=hu*16807%2147483647)/2147483647,pl=i=>-5+3*be((i-33)*.24),ah=(i,t)=>Fi((i-12)/24,t/32)-1+.044*be(.41*i+.22*t)+.037*be(.65*t);function qt(i,t){const e=ah(i,t),n=Fi(i,t),r=be(i*.19+t*.09)+.65*qn(t*.27)+.32*be(.56*i-.33*t),s=ie((t-27)/16)*ie((i+23)/16)*ie((19-i)/17);let o=dl(2.2+r*.7,e*10)+s*3.2+$r(0,-t-33)*.36+$r(0,n-57)*.23;o+=ie((i-39)/10)*1.4*be(.32*t+.09*i),o+=ie((-i-24)/16)*1.8*qn(.28*i+.17*t);const a=ie((Fi(i+8,t-25)-5)/4);return $r(o*a+1.95*(1-a),dl(.85,e*8))}const jr=(i,t)=>t<-33+4*be(i*.17)?3:i>39+3*be(t*.21)?2:i<-25+3*qn(t*.19)?1:0,os=[["Amber Fields",0,42,0],["Emerald Jungle",-44,16,.5],["Sunstone Desert",54,21,-.18],["Frostpeak",5,-42,3.03],["Glasswater Lake",12,10,0],["Cottage porch",-9.25,29.72,0]];function jx(i,t,e){if(e<.43)return e<-.9?1608597:14929812;const n=jr(i,t);return n?[0,5608263,15314016,14939647][n]:t>21&&Ps(i-pl(t))<1.22+.25*be(2*t)?14394460:be(.38*i+.3*t)+be(t*.8-i*.16)>.5?11713860:9549369}const vi=[];function Jx(i,t){const e=[],n=R=>ex(new Re({vertexColors:!0,roughness:1,side:2}),R,t),r=n("props"),s=new Map,o=new rn,a=new Mi(1,2),c=new Bn(1),l=new _e(.58,1,1,12).toNonIndexed(),u=a.attributes.position;for(let R=0;R<u.count;R++){const I=u.getX(R),k=u.getY(R),F=u.getZ(R),V=1+.105*be(4*I+k)*qn(3*F-k)+.05*qn(k*7+F);u.setXYZ(R,I*V,k*V,F*V)}function m(R,I,k,F,V,X,Z,rt,dt=0,J=0,E=0){const G=R.index?R.toNonIndexed():R.clone();G.deleteAttribute("uv"),G.scale(V,X,Z).rotateX(dt).rotateZ(E).rotateY(J).translate(I,k,F);const W=new Dt(rt),et=new Float32Array(G.attributes.position.count*3);for(let pt=0;pt<et.length;pt+=3)W.toArray(et,pt);G.setAttribute("color",new Ie(et,3));const ct=Math.floor(I/24)+","+Math.floor(F/24);s.has(ct)||s.set(ct,[]),s.get(ct).push(G)}const h=(...R)=>m(o,...R),p=(...R)=>m(a,...R),d=[],x=[],f=new Dt;function g(R,I,k,F,V=1){d.push(...R,...I,...k),f.set(F).multiplyScalar(V);for(let X=0;X<3;X++)x.push(f.r,f.g,f.b)}const _=new Qn(176,176,264,264).rotateX(-Ss/2),M=_.attributes.position;for(let R=0;R<M.count;R++)M.setY(R,qt(M.getX(R),M.getZ(R)));Kg(_),_.computeVertexNormals(),_.setAttribute("color",new Ie(new Float32Array(M.count*3).fill(1),3)),N(_,n("terrain"));for(let R=0;R<30976*2;R++)Wt();for(let R=0;R<51;R++){const I=R*2.4,k=84+Wt()*38,F=be(I)*k,V=qn(I)*k,X=15+Wt()*26+(V<-55?9:0),Z=20+Wt()*24;let rt;const dt=Array.from({length:17},()=>.64+Wt()*.52);for(let J=0;J<6;J++){const E=dt.map((G,W)=>{const et=W*2*Ss/17,ct=J/5,pt=Z*G*(1-ct)**1.37,ot=F+qn(et)*pt+13*ct*be(I*8),ut=V+be(et)*pt,j=$r(1,73/Fi(ot,ut));return[ot*j,X*ct+(J&&J<5?Wt()*11-6:2*be(I*7)*ct),ut*j]});if(rt)for(let G=0;G<17;G++){const W=(G+1)%17;for(const et of[[rt[G],E[G],rt[W]],[rt[W],E[G],E[W]]]){let pt=function(O,Et){const St=(O[0]+Et[0])*.5,Ct=(O[1]+Et[1])*.5,ft=(O[2]+Et[2])*.5;return[St,Ct+2.14*be(St*4.3+ft*.81+Ct)*qn(ft*1.35),ft]};var D=pt;const ct=F>50&&V>-45?11689790:5728121;Wt();const[ot,ut,j]=et,Q=pt(ot,ut),it=pt(ut,j),mt=pt(j,ot);for(const O of[[ot,Q,mt],[ut,it,Q],[j,mt,it],[Q,it,mt]])g(...O,ct)}}rt=E}}const v=new le;v.setAttribute("position",new Zt(d,3)),v.setAttribute("color",new Zt(x,3)),d.length=x.length=0;const T=ix(v);T.computeVertexNormals(),N(T,n("cliff"));const A=new _e(.055,1,1,10).toNonIndexed();function w(R,I,k,F,V){if(V&&Ps(R-6)<3.6&&k>-42&&k<-30){for(let X=0;X<8;X++)Wt();return}m(A,R,I+.446*F,k,F*.024,F*1.07,F*.024,5453349),e.push({x:R,y:I,z:k,h:F,snow:V,phase:Wt()});for(let X=1;X<(V?8:4);X++)Wt();vi.push([R,k,F*.04])}const S=new le,y=[];for(let R=0;R<12;R++){const I=R/12,k=(R+1)/12,F=(V,X)=>[X*.34*$r(0,be(Ss*(.09+.86*V)))**.64,.53*be(V*Ss)-V*.45-Ps(X)*.21,V*2];for(const V of[-1,1]){const X=F(I,0),Z=F(k,0),rt=F(I+.077,V),dt=F(k+.046,V);y.push(...X,...rt,...Z,...Z,...rt,...dt)}}S.setAttribute("position",new Zt(y,3)),S.computeVertexNormals();const B=new Al(.5,1,4,12).toNonIndexed();function L(R,I,k,F){m(l,R,I+F*.46,k,.25,F*1.11,.25,6636594,0,0,.09);for(let V=0;V<10;V++){const X=V*2.4;m(S,R-F*.09,I+F,k,2.14,1.74,1.92,V%2?1344330:6991673,Wt()-.54,X)}vi.push([R,k,.22])}for(let R=0;R<1100;R++){const I=Wt()*144-72,k=Wt()*144-72,F=qt(I,k),V=jr(I,k);if(!(F<.55||!V&&k>17&&I>-15&&I<17&&k<48||os.some(([,X,Z])=>Fi(I-X,k-Z)<3)))if(V===2){if(Wt()<.72)continue;const X=1+Wt()*3;m(B,I,F+X*.43,k,.47,X*.59,.47,4228178);for(const Z of[-1,1]){const rt=F+X*(.32+Wt()*.25);m(B,I+Z*.26,rt,k,.24,.35,.23,3568964,0,0,Z*1.42),m(B,I+Z*.51,rt+.29,k,.255,.42,.255,5345360)}}else V===1?L(I,F,k,4+Wt()*7):Wt()<.72&&w(I,F-.22,k,3+Wt()*9,V===3)}for(const[R,I,k]of[[-9,34,12],[-12,33,9],[-13,27,13],[-3,21,8],[-5,19,11],[10,35,11],[13,36,8],[6,33,6]])w(R,qt(R,I)-.3,I,k);for(let R=0;R<680;R++){const I=Wt()*6.28,k=.89+Wt()*.24,F=R<210?12+24*k*qn(I):Wt()*136-68,V=R<210?32*k*be(I):Wt()*136-68,X=qt(F,V);if(X<-1.1||V>21&&Ps(F-pl(V))<2||Fi(F+8,V-25)<6)continue;const Z=jr(F,V),rt=.15+Wt()**3*(Z===2?4:1.55),dt=Z===2?12149814:Z===3?12243933:Wt()<.5?6780025:8950154,J=Wt()*.4,E=Wt();os.some(([,G,W])=>Fi(F-G,V-W)<rt+3)||(p(F,X,V,rt,rt*(Z===2?2:.78),rt*.83,dt,J,E),rt>1&&vi.push([F,V,rt*(Z===2?1.04:.84)]))}Yx(h,m);for(let R=0;R<8;R++){const I=-1.65+.24*R,k=29+R*.99,F=qt(I,k);if(h(I,F+.47,k,.15,1.23,.15,7356710,0,0,.07*be(R)),R<7)for(const V of[.39,.81])h(I+.12,(F+qt(I+.24,k+.99))/2+V,k+.49,.12,.12,1.12,9851948,Math.atan(F-qt(I+.24,k+.99)),.24)}const z=Ws(Array.from({length:7},(R,I)=>new Bn(1).scale(.395,.22,.58).rotateX(-.34).translate(0,.18,.55).rotateY(I*Ss*2/7)));for(let R=0;R<22500;R++){const I=R<7800,k=I?Wt()*22-11:Wt()*124-62,F=I?28+Wt()*18:Wt()*116-58,V=qt(k,F),X=jr(k,F);if(V<.42||X>=2||Fi(k+8,F-25)<4)continue;if(F>21&&Ps(k-pl(F))<1.25){Wt()<.09&&p(k,V,F,.09,.048,.075,11237702);continue}const Z=.12+Wt()*.38,rt=[6447929,10262590,12225852,3428934][R%4];for(let dt=-1;dt<=1;dt++){const J=k+dt*.086;g([J-.025,V-.08,F],[J+dt*.16,V+Z*Wt()+.09,F-.06],[J+.025,V-.08,F],rt)}if(Wt()<.055){const dt=[14979360,16772034,14235425,8936341][Math.floor(Wt()*4)];for(let J=0;J<3;J++){const E=k+Wt()*.45,G=Z+Wt()*.24;g([E-.018,V,F],[E,V+G,F+.12],[E+.018,V,F],4747299),m(z,E,V+G,F+.12,.083,.083,.083,dt,.4,J),m(c,E,V+G+.014,F+.12,.034,.032,.034,16758831)}}}for(let R=0;R<540;R++){const I=Wt()*44-10,k=Wt()*58-29,F=qt(I,k);if(F>-1.5)continue;const V=.18+Wt()**3*1.25;p(I,F,k,V,V*.82,V*.7,4614249,.1,Wt());for(let X=0;X<6;X++){const Z=I+Wt()*1.6-.8,rt=.4+Wt()*1.6;g([Z-.09,F-.18,k],[Z+be(X)*.34,F+rt,k+.1],[Z+.09,F-.18,k],X%2?3839828:8698434)}}for(let R=0;R<480;R++){const I=-30-Wt()*34,k=Wt()*87-32,F=qt(I,k);for(let V=0;V<7;V++){const X=V*2.4,Z=.35+Wt()*.76;m(c,I+be(X)*Z*.61,F+Z*.43,k+qn(X)*Z*.61,.27,.1,Z,V%2?1275460:6338606,-.64,X)}}const C=new le;C.setAttribute("position",new Zt(d,3)),C.setAttribute("color",new Zt(x,3));function N(R,I=r){R.attributes.normal||R.computeVertexNormals();const k=new ee(R,I);k.castShadow=k.receiveShadow=!0,i.add(k)}N(C),$x(i,e);for(const R of s.values())N(Ws(R))}const{sin:xn,cos:Qi,hypot:Rr,abs:ys,PI:Pr}=Math,Hn=i=>document.getElementById(i),Kx={0:"Stone",8:"Earthworm",9:"Copper ore",10:"Iron ore",11:"Ammonite fossil",12:"Quartz crystal",13:"Fossil tooth"},Qx=["Topsoil","Clay","Sandstone","Shale","Bedrock"];function t_(i,t,e,n,r,s,o){const a=t.position,c=new H;let l=[],u=!1,m=0,h=0,p=0,d=-10,x=null,f=!1;function g(ot,ut){return Rr(ot,ut)>68.7||qt(ot,ut)<.78||ys(ot+8)<4.05&&ys(ut-25)<4.79||ut>27&&ut<38&&ys(ot+1.65-.24*(ut-29))<.88||l.some(j=>Rr(j.x-ot,j.z-ut)<1.86)?!0:vi.some(([j,Q,it])=>ys(ot-j)<it+.62&&Rr(ot-j,ut-Q)<it+.62)}const _=tx(qt,e.soil,g),M=(ot,ut)=>qt(ot,ut)-xe(ot,ut),v=!e.soil.caches,T=e.soil.caches??=[];if(v)for(const[ot,ut]of Object.entries(e.soil.edits).sort((j,Q)=>Q[1]-j[1])){if(ut<3.6)break;const j=ot%265*2/3-88,Q=Math.floor(ot/265)*2/3-88;T.some(it=>Rr(it.x-j,it.z-Q)<4.5)||T.push({x:j,z:Q})}const A=rh();i.add(A.group);let w=null,S=0;function y(){T.some(ot=>Rr(ot.x-h,ot.z-p)<4.5)||T.push({x:h,z:p})}Hn("treasure").onclick=()=>{!w||e.opened[w]||(e.loot(w,[[14,8],[18,1]]),n("8 gold coins · Trilobite fossil"),Hn("treasure").hidden=!0)};function B(ot){w=null;let ut=6.4;for(let j=0;j<T.length;j++){const Q=T[j],it=Rr(a.x-Q.x,a.z-Q.z);it>=ut||xe(Q.x,Q.z)<3.57||(ut=it,w="cache"+j,A.group.position.set(Q.x,M(Q.x,Q.z)+.05,Q.z))}A.group.visible=!!w,A.update(Math.max(0,m-S),!!e.opened[w],w),S=m,Hn("treasure").hidden=!ot||!w||!!e.opened[w]||!!x,Hn("descend").hidden=!ot||!!x||Math.max(xe(a.x,a.z),xe(h,p))<5.7}const L=new le().setAttribute("position",new Ie(new Float32Array(291),3)),z=new El(L,new aa({color:16765047,transparent:!0,opacity:.89}));z.frustumCulled=!1,i.add(z);const C=new ye;i.add(C);function N(ot,ut,j,Q,it=0){const mt=new ee(ut,new Re({color:j,side:2,roughness:.66}));return mt.position.set(0,Q,it),ot.add(mt),mt}N(C,new _e(.025,.023,.86,9),10643001,0),N(C,new _e(.042,.032,.137,10),4476506,-.385);const D=new ku;D.moveTo(-.142,0),D.lineTo(-.129,-.188),D.quadraticCurveTo(-.104,-.271,0,-.319),D.quadraticCurveTo(.104,-.271,.129,-.188),D.lineTo(.142,0),D.closePath(),N(C,new Pl(D,{depth:.009,bevelSize:.005,bevelThickness:.006,bevelSegments:2}),10464690,-.433),N(C,new rn(.278,.027,.039),3688785,-.441);const R=new es(new Mi(1,0),new Re({color:9981996}),29);R.frustumCulled=!1,i.add(R);const I=new Me,k=new H,F=new Map;for(const ot of[0,8,9,10,11,12,13]){const ut=new ye;if(ot===11||ot===8){const j=[];for(let Q=0;Q<=48;Q++){const it=Q*.29,mt=.016+Q*.0041;j.push(ot===11?new H(Qi(it)*mt,xn(it)*mt,0):new H(Q*.009-.21,xn(it*.64)*.052,0))}N(ut,new ca(new Rl(j),64,ot===11?.042:.026,9,!1),ot===11?16768150:16291201,0),ot===11&&N(ut,new _e(.223,.214,.063,28).rotateX(Pr/2),8608055,0,-.041)}else if(ot===13)N(ut,new Kn(.117,.338,10).rotateZ(Pr),16772027,0),N(ut,new rn(.27,.081,.165),7754300,.161);else if(ot===12)for(let j=-1;j<=1;j++){const Q=N(ut,new Bn(.116),10415871,0);Q.scale.y=2.13,Q.position.x=j*.09,Q.rotation.z=-j*.46}else if(N(ut,new la(.174),7431771,0),ot)for(let j=0;j<9;j++){const Q=N(ut,new Mi(.061),ot===9?16090934:10134717,.119*xn(j*2),.128*Qi(j*2));Q.position.x=.104*xn(j*5)}i.add(ut),ut.visible=!1,F.set(ot,ut)}let V=null,X=3.05,Z=null;function rt(ot=!1){if(!f||x)return;u||(u=!0);const ut=M(h,p);xe(h,p)>=3.6&&y();const{changed:j,fresh:Q,level:it}=_(h,p,ot);if(!j){et=null,n(ot?"Already filled":"Bedrock · move to widen the pit");return}if(Z=-ie(Math.atan2(a.y-M(h,p),X),.46,1.42),o(Z),k.set(h,ut,p),d=m,s.shadowMap.needsUpdate=!0,V=null,Q){const mt=Math.abs(Math.floor(h/3)*17+Math.floor(p/3)*5);if(it===2&&mt%3===0){V=0;for(let O=0;O<12;O++){const Et=O*2.4,St=h+2.94*xn(Et),Ct=p+2.94*Qi(Et);if(!g(St,Ct)&&xe(St,Ct)<.16){r.burrow(St,Ct),V=null,n("A rabbit bolted from its burrow!");break}}}else V=[0,8,mt%2?0:8,9,11,10,12,mt%2?9:11,13][Math.min(8,it)],n("+1 · "+Kx[V])}xe(h,p)>=3.6&&y(),e.dug(V)}let dt=null;function J(){if(xe(a.x,a.z)<.32||x)return;if(dt&&xe(dt.x,dt.z)<.05&&dt.distanceTo(a)<13&&!g(dt.x,dt.z)){x={start:a.clone(),end:dt.clone(),at:m},o(-.48),W();return}const ot=Math.atan2(c.x,c.z);for(let ut=1;ut<=20;ut+=.45)for(let j=0;j<24;j++){const Q=ot+j*(j%2?1:-1)*Pr/24,it=a.x+xn(Q)*ut,mt=a.z+Qi(Q)*ut;if(!g(it,mt)&&xe(it,mt)<.05){x={start:a.clone(),end:new H(it,M(it,mt)+1.72,mt),at:m},o(-.31),W();return}}n("Fill beneath your feet to climb up")}function E(){if(!x)return!1;const ot=ie((m-x.at)/1.3);return a.lerpVectors(x.start,x.end,Ge.smoothstep(ot,.45,1)),a.y=G(x.start.y,x.end.y,ot),ot>=1&&(x=null),!0}function G(ot,ut,j){const Q=Math.max(ot,ut)+.86;return ot+(Q-ot)*Ge.smoothstep(j,0,.55)-(Q-ut)*Ge.smoothstep(j,.78,1)}function W(){u=!1,et=null,Z=null}let et=null;const ct=Hn("dig");ct.onpointerdown=ot=>{ot.button===0&&(ct.setPointerCapture(ot.pointerId),et=m+.58,rt())},ct.onlostpointercapture=()=>et=null,ct.onclick=ot=>{ot.detail===0&&rt()},Hn("fill").onclick=()=>rt(!0),Hn("finish").onclick=W,Hn("climb").onclick=J,addEventListener("keydown",ot=>{ot.repeat||(ot.code==="KeyF"&&!ct.hidden&&!document.body.classList.contains("below")&&(et=m+.58,rt()),ot.code==="Escape"&&W())}),addEventListener("keyup",ot=>{ot.code==="KeyF"&&(et=null)}),addEventListener("blur",()=>et=null);function pt(ot,ut,j,Q){m=ot,l=j,t.getWorldDirection(c);const it=Math.atan2(c.x,-c.z);Z!==null&&ys(Z-t.rotation.x)>.015&&(Z=null),Z===null&&(X=ie(3.05+Math.min(0,t.rotation.x+.68)*3.88,.03,3.05)),h=a.x+xn(it)*X,p=a.z-Qi(it)*X,f=ut&&!x&&!g(h,p);const mt=xe(h,p),O=xe(a.x,a.z);if(!x&&ut&&O<.01&&!g(a.x,a.z)&&(dt=a.clone(),dt.y=qt(a.x,a.z)+1.72),!ut&&!x&&O<.08&&W(),et!==null&&m>=et&&(et=m+.36,f&&rt()),B(ut),Q("dig",f,u?"Scoop":"Dig"),Q("fill",f&&mt>.02,"Fill in"),Q("climb",O>.32&&!x,"Climb out"),Q("finish",u,"Done"),Hn("soil").hidden=!u,Hn("soil").textContent=f?Qx[mt<.61?0:mt<1.9?1:mt<3.3?2:mt<4.85?3:4]+" · "+mt.toFixed(1)+" m  /  6 m":"Aim at open ground",z.visible=u&&f,z.visible){const Ct=L.attributes.position;for(let ft=0;ft<=96;ft++){const U=h+.98*Qi(ft*Pr/48),b=p+.98*xn(ft*Pr/48);Ct.setXYZ(ft,U,M(U,b)+.065,b)}Ct.needsUpdate=!0}const Et=m-d,St=xn(Pr*ie(Et/.42));if(C.visible=u,C.position.set(Math.min(.52,.341*t.aspect),-.445+St*.08,-.608-St*.142).applyQuaternion(t.quaternion).add(a),C.quaternion.copy(t.quaternion),C.rotateX(2.24-St*.35),C.rotateZ(-.31),C.rotateY(.27),R.visible=Et<.83,R.visible){for(let Ct=0;Ct<R.count;Ct++){const ft=Ct*2.4,U=.418+Et*(.71+Ct%5*.41);I.position.copy(k),I.position.x+=U*xn(ft),I.position.z+=U*Qi(ft),I.position.y+=Et*(1.6+Ct%6*.45)-5.2*Et*Et,I.rotation.set(ft,Et*8,ft+Et*4),I.scale.setScalar((.032+.019*(Ct%4))*(1-Et/.83)),I.updateMatrix(),R.setMatrixAt(Ct,I.matrix)}R.instanceMatrix.needsUpdate=!0}for(const[Ct,ft]of F)ft.visible=Ct===V&&Et<1.55,ft.visible&&(ft.position.set(-.135,.092+.036*xn(Et*4),-1.27).applyQuaternion(t.quaternion).add(a),ft.quaternion.copy(t.quaternion),ft.rotateY(.73*xn(Et*5)),ft.scale.setScalar(Math.min(1,Et*7,(1.55-Et)*4)*.68));return u||!!x||f&&mt>.02}return{update:pt,move:E,reset(){W(),dt=null,x=null,d=-10},active:()=>u}}const tr=i=>document.getElementById(i),Ka=["Stones","Twigs","Acorns","Wildflowers","Rainbow trout","Yellow perch","Lake char","Moon carp","Earthworms","Copper ore","Iron ore","Ammonites","Quartz crystals","Fossil teeth","Gold coins","Glowstone","Violet geodes","Crown of the deep","Trilobites"],Ao=[12172480,12878913,11494962,16741522],fu="wildreach.pack.1";function e_(i,t,e){let n;try{n=JSON.parse(localStorage.getItem(fu))}catch{}for(n?.items||(n={items:[10,5,0,0,0,0,0,0],taken:{},best:[0,0,0,0],sites:[]});n.items.length<Ka.length;)n.items.push(0);n.dig??={edits:{},found:{}},n.opened??={};function r(C,N){if(!n.opened[C]){for(const[D,R]of N)n.items[D]+=R;n.opened[C]=!0,o()}}let s=!0;function o(){try{localStorage.setItem(fu,JSON.stringify(n))}catch{s=!1}a()}function a(){tr("packItems").innerHTML=Ka.map((C,N)=>(N===4?"<h3>Fish · personal best</h3>":N===8?"<h3>Excavation finds</h3>":N===14?"<h3>Treasure</h3>":"")+'<div class="packRow"><span>'+C+"</span><small>"+(n.best[N-4]?n.best[N-4]+" cm":"")+"</small><b>"+n.items[N]+"</b></div>").join(""),tr("saveStatus").textContent=s?"Saved in this browser":"Session only · storage unavailable",tr("total").textContent=n.items.reduce((C,N)=>C+N,0)}function c(C,N){n.items[C+4]++,n.best[C]=Math.max(N,n.best[C]),o(),e(Ka[C+4]+" · "+N+" cm")}function l(C,N){return n.items[0]<C||n.items[1]<N?(e("Need "+C+(C===1?" stone":" stones")+(N?" and "+N+" twigs":"")),!1):(n.items[0]-=C,n.items[1]-=N,!0)}function u(C){n.items[0]+=C.kind==="cairn"?C.stack:2}function m(C){n.sites=C.map(({x:N,y:D,z:R,kind:I,stack:k,lit:F})=>({x:N,y:D,z:R,kind:I,stack:k,lit:F})),o()}const h=[],p=new Me,d=new es(new Mi(1,1),new Re,5500);d.frustumCulled=!1,i.add(d);const x=new ee(new Bn(.086),new nn({color:16768121}));i.add(x);const f=new oe().makeScale(0,0,0);let g=91245,_=0,M;const v=()=>(g=g*16807%2147483647)/2147483647;function T(C,N,D){const R=qt(C,N);if(R<.42||Math.abs(C+8)<4.1&&Math.abs(N-25)<5||vi.some(([F,V,X])=>Math.hypot(C-F,N-V)<X+.44))return;const I={x:C,y:R,z:N,type:D,index:h.length,parts:[]};h.push(I);function k(F,V,X,Z,rt,dt,J,E=0,G=0){p.position.set(C+F,R+V,N+X),p.scale.set(Z,rt,dt),p.rotation.set(0,G,E,"YXZ"),p.updateMatrix(),d.setColorAt(_,new Dt(J)),I.parts.push([_++,p.matrix.clone()])}if(D===0)k(0,.107,0,.287,.162,.192,Ao[0],.13),k(.162,.062,.133,.155,.103,.147,8616566);else if(D===1)for(let F=0;F<3;F++)k(0,.081+F*.028,F*.064,.487,.035,.035,F===1?8999989:Ao[1],.08,F*.42);else if(D===2)for(let F=0;F<2;F++)k(F*.18,.12,0,.096,.143,.103,Ao[2],.37),k(F*.18-.034,.203,0,.109,.068,.113,5519651,.37);else{k(0,.306,0,.024,.36,.024,4227368);for(let F=0;F<6;F++)k(.091*Math.cos(F*1.047),.624,.091*Math.sin(F*1.047),.093,.054,.083,Ao[3]);k(0,.658,0,.074,.067,.079,16764466)}}for(const C of[[-2.6,39.4,0],[-3.66,37,1],[-5.2,34.1,2],[-1.75,35.7,3],[3,42,1]])T(...C);for(let C=0;C<1030;C++){const N=v()*6.283,D=Math.sqrt(v())*68,R=Math.sin(N)*D,I=Math.cos(N)*D,k=jr(R,I),F=v();T(R,I,k===2?0:k===3?F<.62?0:1:Math.floor(F*4))}d.count=_;function A(C){const N=n.taken[C.index]>Date.now()||xe(C.x,C.z)>.05;if(C.missing!==N){C.missing=N;for(const[D,R]of C.parts)d.setMatrixAt(D,N?f:R);d.instanceMatrix.needsUpdate=!0}}h.forEach(A);let w=0;const S=["stones","twigs","acorn","wildflower"];function y(C){const N=[0,0,0,0];for(const D of C){if(D.missing)continue;const R=D.type<2?3:1;n.items[D.type]+=R,N[D.type]+=R,n.taken[D.index]=Date.now()+18e4,A(D)}N.some(Boolean)&&(e(N.map((D,R)=>D?"+"+D+" "+S[R]+(R===2&&D>1?"s":""):"").filter(Boolean).join(" · ")),o())}function B(C,N,D=!1){M=null;const R=[],I=t.position,k=Date.now();let F=3.65;const V=new H;t.getWorldDirection(V);for(const X of h){if(k>w&&X.missing&&A(X),X.missing||Math.abs(X.x-I.x)>Math.max(F,1.05))continue;const Z=X.x-I.x,rt=X.z-I.z,dt=Math.hypot(Z,rt);if(D&&X.type!==3&&dt<1.05&&Math.abs(I.y-1.72-X.y)<.65){R.push(X);continue}N&&dt<F&&(dt<1.3||Z*V.x+rt*V.z>.49*dt)&&(M=X,F=dt)}if(R.length&&y(R),k>w&&(w=k+2e3),x.visible=!!M,M){const{x:X,y:Z,z:rt,type:dt}=M;x.position.set(X,Z+(dt===3?.94:.64)+.061*Math.sin(C*3),rt),x.rotation.y=C*2,x.scale.set(.69,1.34,.69),tr("gather").lastChild.textContent=dt===3?"Pick flower":"Pick up "+S[dt]}tr("gather").hidden=!M}tr("gather").onclick=()=>{M&&(y([M]),M=null,x.visible=!1,tr("gather").hidden=!0)},a();function L(C){C!==null&&n.items[C]++,h.forEach(A),o()}function z(){return n.items[8]?(n.items[8]--,o(),!0):!1}return{opened:n.opened,loot:r,dug:L,bait:z,soil:n.dig,items:n.items,update:B,catchFish:c,spend:l,reclaim:u,commit:m,initial:n.sites}}const{sin:Ui,cos:wo,atan2:du,hypot:n_}=Math;function as(i,t,e,n){return(.028+.045*n)*(Ui(i*2+e)+Ui(t*2.6+e*1.4)+.3*Ui(t*5+i*3-e))}const ml=Array.from({length:8},()=>new H(0,0,-50));let i_=0;function Jr(i,t,e){ml[i_++%ml.length].set(i,t,e)}function r_(){const i=[],t=[];function e(r,s,o,a){i.push(...r,...s,...o);for(let c=0;c<3;c++)t.push(a,a,a)}for(const r of[-1,1]){const s=[r*.67,.36,0],o=[r*.36,-.048,0],a=[0,.55,0];for(const c of[-1,1]){const l=[0,.195,.235*c],u=[0,-.046,.135*c],m=[r*.32,.115,0];e(s,l,o,r===c?.95:.78),e(l,o,u,.66),e(a,m,[0,.11,.106*c],r>0?1:.72),e(m,o,s,.46)}}const n=new le;return n.setAttribute("position",new Zt(i,3)),n.setAttribute("color",new Zt(t,3)),n.computeVertexNormals(),n}function s_(i,t){const e=document.querySelector("#toast"),n=[],r=[],s=r_(),o=new Mi(.105,1),a=new Re({color:5852231}),c=[16774874,16742750,16766049,8774399,16172529].map(S=>new Re({color:S,vertexColors:!0,side:2}));let l=0,u=0,m=0,h;const p=t.position;function d(S){if(p.y<.12||S.y>.36)return null;const y=du(S.x,S.z),B=Ui(y),L=wo(y),z=C=>qt(p.x+B*C,p.z+L*C)<-.55;for(let C=Math.max(2.4,p.y*1.45);C<=10;C+=.4){if(!z(C)||!z(C+.7))continue;const N=C+.7;if(Math.abs(Math.atan2(p.y,N)+Math.asin(S.y))>t.fov*.0085)return null;for(let D=.4;D<N;D+=.4)if(qt(p.x+B*D,p.z+L*D)>p.y*(1-D/N)-.09)return null;return N}return null}const x=new H;function f(){return d(t.getWorldDirection(x))!==null}function g(S){clearTimeout(h),e.textContent=S,h=setTimeout(()=>e.textContent="",2400)}function _(S,y,B=.49){if(p.y<.12||document.querySelector("#boat").hidden)return;t.updateMatrixWorld();const L=new id;L.setFromCamera(y||new bt,t);const z=L.ray.direction,C=du(z.x,z.z),N=Ui(C),D=wo(C);let R=y&&z.y<0?-p.y/z.y*n_(z.x,z.z):Math.max(2.4,p.y*1.45);if(y&&(z.y>=0||R>12)||y&&!(V=>qt(p.x+N*V,p.z+D*V)<-.55)(R)||!y&&(R=d(z),R===null))return;const k=p.x+N*R,F=p.z+D*R;if(S==="boat"){const V=new ee(s,c[m++%c.length]);V.position.set(k,0,F),V.rotation.order="YXZ",V.rotation.y=C,i.add(V),n.push({boat:V,dx:N,dz:D,born:l}),n.length>16&&i.remove(n.shift().boat),Jr(k,F,l),g("Paper boat launched")}else{const V=new ee(o,a);V.scale.y=.39,V.position.copy(p),V.position.y-=.15;const X=10+B*9,Z=R/X;r.push({stone:V,dx:N,dz:D,speed:X,vy:4.9*Z-V.position.y/Z,count:0}),i.add(V),r.length>5&&i.remove(r.shift().stone)}}document.querySelector("#boat").onclick=()=>_("boat");const M=document.querySelector("#skip");let v=null;function T(S){v||M.hidden||!f()||(v={id:S,at:performance.now()})}function A(S,y=!1){if(v?.id!==S)return;const B=performance.now()-v.at;v=null,M.style.background="",y||_("stone",null,B<210?.49:ie(B/1200))}M.onpointerdown=S=>{M.setPointerCapture(S.pointerId),T(S.pointerId)},M.onpointerup=S=>A(S.pointerId),M.onlostpointercapture=S=>A(S.pointerId,!0),M.onclick=S=>{S.detail===0&&_("stone")},addEventListener("blur",()=>{v&&A(v.id,!0)}),addEventListener("keyup",S=>{S.code==="KeyK"&&A("keyboard")}),addEventListener("keydown",S=>{S.repeat||(S.code==="KeyB"&&_("boat"),S.code==="KeyK"&&T("keyboard"))});function w(S,y,B){if(l=S,u=B,v){const L=ie((performance.now()-v.at)/1200)*100;M.style.background="linear-gradient(90deg,#99702b "+L+"%,#102433ee "+L+"%)"}for(const{boat:L,dx:z,dz:C,born:N}of n){const D=L.position,R=l-N,I=.82*Math.exp(-R*.51)+.12,k=D.x+y*(z*I+u*.24+.08*Ui(l*.51+D.z)),F=D.z+y*(C*I-u*.21+.07*wo(l*.72+D.x));qt(k,F)<-.34&&(D.x=k,D.z=F),D.y=as(D.x,D.z,l,u)+.022,L.rotation.y+=y*(.08*Ui(l*.79+N)+.032),L.rotation.x=.095*Ui(l*1.7+D.z),L.rotation.z=.11*wo(l*1.8+D.x)}for(let L=r.length-1;L>=0;L--){const z=r[L],C=z.stone.position;let N=!1;const D=Math.ceil(y/.012);for(let R=0;R<D&&!N;R++){const I=y/D;C.x+=z.dx*z.speed*I,C.z+=z.dz*z.speed*I,C.y+=z.vy*I-4.9*I*I,z.vy-=9.8*I,z.stone.rotation.z+=I*13;const k=as(C.x,C.z,l,u);if(qt(C.x,C.z)>C.y){N=!0;break}C.y<=k&&z.vy<0&&(Jr(C.x,C.z,l),z.count++,C.y=k+.036,z.speed*=.855,z.vy=2.95*Math.pow(.8,z.count-1),N=z.speed<5.3,g(z.count+(z.count===1?" skip":" skips")+(N?" · sunk":"")))}N&&(i.remove(z.stone),r.splice(L,1))}}return{update:w,available:f,message:g,tap:(S,y)=>_("boat",new bt(S/innerWidth*2-1,1-y/innerHeight*2))}}const{sin:ci,cos:er,PI:Co,hypot:Qa}=Math,Dr=i=>document.getElementById(i);function o_(i,t,e,n,r){const s=t.position,o=new ye;i.add(o),o.position.set(12,0,24);const a=11892031,c=7157277,l=1532772;function u(F,V,X,Z,rt,dt,J,E=0,G=o){const W=new ee(new rn(Z,rt,dt),new Re({color:J}));return W.position.set(F,V,X),W.rotation.y=E,G.add(W),W}const m=[.568,.718,.771,.664,.385,.026];for(let F=0;F<5;F++){const V=1.4-F*.7,X=m[F],Z=m[F+1],rt=new le;rt.setAttribute("position",new Zt([-X,.094,V+.35,X,.094,V+.35,-Z,.094,V-.35,Z,.094,V-.35],3)),rt.setIndex([0,1,2,2,1,3]),rt.computeVertexNormals(),o.add(new ee(rt,new Re({color:F%2?a:c,side:2})));for(const dt of[-1,1]){const J=dt*Math.atan2(X-Z,.7),E=Qa(X-Z,.7)+.052;u(dt*(X+Z)/2,.115,V,.083,.526,E,l,J),u(dt*(X+Z)/2,.396,V,.115,.076,E,a,J)}}u(0,.127,1.75,1.21,.51,.098,l);for(const F of[-.89,.466,1.26])u(0,.342,F,F<0?1.18:1.382,.078,.299,a);const h=[-1,1].map(F=>{const V=new ye;return o.add(V),V.position.set(.74*F,.428,-.22),u(.276*F,0,0,1.97,.062,.061,c,0,V),u(1.135*F,0,0,.603,.063,.202,a,0,V),V}),p=new ye;i.add(p);for(const F of[1,-1]){const V=new ee(new Ne(.122,14,10,0,Co*2,F>0?0:Co/2,Co/2),new nn({color:F>0?16729125:16774076}));p.add(V)}const d=new ee(new _e(.01,.03,1,9),new Re({color:9459499})),x=new El(new le().setFromPoints([new H,new H,new H]),new aa({color:16776669,transparent:!0,opacity:.75}));x.frustumCulled=!1,i.add(d,x);let f=!1,g=null,_=0,M=0,v=0,T=0,A=0,w=0,S=null;const y=new H,B=new H,L=new H(0,1,0);function z(F,V){return qt(F,V)<-.94&&qt(F+1.34,V)<-.38&&qt(F-1.34,V)<-.38&&qt(F,V+1.52)<-.38&&qt(F,V-1.52)<-.38}function C(F){t.getWorldDirection(y),y.y=0,y.normalize();for(let V=F;V<14;V+=.45){const X=s.x+y.x*V,Z=s.z+y.z*V;if(z(X,Z))return new H(X,0,Z)}}function N(){g=null,p.visible=x.visible=d.visible=!1,Dr("bite").hidden=!0}N();function D(){N(),f=!1}Dr("row").onclick=()=>{if(N(),f){const F=o.position;let V=null;for(let X=0;X<28;X++){const Z=A+X*Co/14,rt=F.x+2.45*ci(Z),dt=F.z-2.45*er(Z);(!V||qt(rt,dt)>qt(V.x,V.z))&&(V={x:rt,z:dt})}qt(V.x,V.z)<-.6&&(V.x=F.x+er(A)*1.43,V.z=F.z+ci(A)*1.43),s.set(V.x,Math.max(.49,qt(V.x,V.z)+1.72),V.z),f=!1,r(-.15);return}S&&(A=Math.atan2(y.x,-y.z),z(s.x,s.z)?o.position.set(s.x,0,s.z):o.position.copy(S),f=!0,r(-.265),n("Move to row · Drag to steer"))};function R(F,V,X,Z){const rt=o.position;A=X;const dt=Z*(g?0:3.62)/Math.max(1,Qa(F,V)),J=rt.x+(ci(X)*F+er(X)*V)*dt,E=rt.z+(ci(X)*V-er(X)*F)*dt;if(z(J,E)?(rt.x=J,rt.z=E):z(J,rt.z)?rt.x=J:z(rt.x,E)&&(rt.z=E),(F||V)&&!g){const G=w;w+=Z*4.55,Math.floor(G/6.28)!==Math.floor(w/6.28)&&Jr(rt.x,rt.z,_)}s.set(rt.x-ci(X)*.45,1.238+o.position.y,rt.z+er(X)*.45)}function I(){if(g){if(_>=g.bite&&_<g.bite+2.55){const Z=(v<6||v>18)&&Math.random()<.72?3:T===2||T===3?2:Math.random()<.48?0:1;e.catchFish(Z,Math.round([26,13,32,38][Z]+Math.random()*32))}else n("Line reeled in");N();return}const F=C(f?5:3.6);if(!F)return;const V=e.bait();g={p:F,bait:V,bite:_+(V?1:2.1)+Math.random()*(V?1:2.8),origin:s.clone()},Jr(F.x,F.z,_),r(-Math.atan2(s.y,Qa(F.x-s.x,F.z-s.z))+.068)}Dr("fish").onclick=I;function k(F,V,X,Z,rt,dt){_=F,M=V,v=X,T=Z;const J=o.position;if(J.y=as(J.x,J.z,F,M),o.rotation.set(.031*ci(F*1.8),-A,.05*er(F*1.77),"YXZ"),h.forEach((E,G)=>{const W=G?1:-1;E.rotation.set(0,W*.59*ci(w),W*(-.31+.221*er(w)),"YXZ")}),S=rt?C(2.4):null,g&&(g.origin.distanceTo(s)>1.7||s.y<.12)&&N(),g){const E=F>=g.bite,G=p.position.copy(g.p);G.y=as(G.x,G.z,F,M)+(E?.09*ci(F*21):.057),x.visible=p.visible=d.visible=!0,t.getWorldDirection(y),B.crossVectors(y,L).normalize();const W=s.clone().addScaledVector(B,.241).addScaledVector(y,.33);W.y-=.24;const et=s.clone().addScaledVector(y,1.42).addScaledVector(B,.456);et.y+=.236+.08*ci(F*(E?16:3));const ct=et.clone().sub(W);d.position.lerpVectors(W,et,.5),d.scale.y=ct.length(),d.quaternion.setFromUnitVectors(L,ct.normalize());const pt=x.geometry.attributes.position;pt.setXYZ(0,et.x,et.y,et.z),pt.setXYZ(1,(et.x+G.x)*.5,(et.y+G.y)*.5-.16,(et.z+G.z)*.5),pt.setXYZ(2,G.x,G.y,G.z),pt.needsUpdate=!0,Dr("bite").hidden=!1,Dr("bite").textContent=E?"Bite! Reel in now":"Watching the float…",E&&!g.splash&&(g.splash=!0,Jr(G.x,G.z,F)),F>g.bite+2.55&&(N(),n("It got away"))}dt("row",!g&&(f||S),f?"Get out":"Rowboat"),dt("fish",g||f&&C(5)||rt&&C(3.6),g?"Reel in":"Fish"),Dr("fish").classList.toggle("strike",!!g&&F>=g.bite)}return{move:R,update:k,reset:D,aboard:()=>f,hull:()=>f?o.position:null,fishing:()=>!!g}}function a_(i,t){const e=new ye;e.position.set(.071,2.363,-1.97),i.add(e);const n=7356452,r=14789450,s=[],o=(f,g,_,M,v,T)=>{const A=new Re({color:_,roughness:.49,metalness:_===r?.41:.032,emissive:new Dt(_).multiplyScalar(.21)}),w=new ee(g,A);return w.position.set(M,v,T),f.add(w),w};function a(f,g,_,M,v,T,A){o(e,new rn(M,v,T),A,f,g,_)}a(0,0,-.159,1.173,1.132,.05,1060664);for(const f of[-1,0,1])a(0,.54*f,0,1.246,.048,.37,n),a(0,.54*f,.19,1.232,.012,.009,r);for(const f of[-1,1])a(f*.578,0,0,.061,1.13,.372,n),a(f*.578,0,.188,.015,1.12,.016,r),a(f*.18,0,-.044,.016,1.073,.229,4335899);const c=[[11,"Ammonite","A coiled shell from the sandstone layer."],[13,"Fossil tooth","A sharp tooth unearthed at bedrock."],[18,"Trilobite","An armoured fossil from a buried chest."],[15,"Glowstone","A luminous crystal from the first chamber."],[16,"Violet geode","Found deep in the violet grotto."],[17,"Crown of the deep","Recovered from the Amber Vault."]];for(let f=0;f<6;f++){const g=(f%3-1)*.364,_=f<3?.26:-.28,M=new ye;if(M.position.set(g,_,.025),e.add(M),s.push(M),a(g,_-.17,.02,.291,.064,.253,4532507),a(g,_-.172,.155,.159,.04,.008,r),f===0){const v=[];for(let T=0;T<=63;T++){const A=T*.247,w=.01+T*.0019;v.push(new H(w*Math.cos(A),w*Math.sin(A),.039))}o(M,new _e(.144,.138,.045,30),10844238,0,0,0).rotation.x=Math.PI/2,o(M,new ca(new Rl(v),90,.019,8,!1),16770476,0,0,0)}else if(f===1){o(M,new Kn(.095,.236,12),16771516,0,-.007,0).rotation.z=3.33;for(const v of[-1,1])o(M,new Ne(.07,12,8),11958867,v*.061,.121,0).scale.y=.69}else if(f===2){for(let v=0;v<11;v++)o(M,new Ne(1,12,7),v%2?13142087:14923127,0,.132-.025*v,0).scale.set(.12-.0023*(v-4)**2,.022,.054);o(M,new Ne(1,14,8),9000242,0,.014,.05).scale.set(.033,.143,.026)}else if(f===5){o(M,new _e(.128,.115,.082,18),r,0,-.076,0);for(let v=0;v<8;v++){const T=.111*Math.sin(v*Math.PI/4),A=.111*Math.cos(v*Math.PI/4);o(M,new Kn(.053,.15,6),r,T,.034,A),o(M,new Bn(.024),v%2?16731430:2485497,T,.113,A)}}else for(let v=-1;v<=1;v++){const T=o(M,new Bn(.067),f===3?4915194:12276735,v*.065,v?-.018:.032,0);T.scale.y=v?1.86:2.51,T.rotation.z=-v*.31}}const l=o(e,new rn(1.1,1.06,.009),11529727,0,0,.176);l.material.transparent=!0,l.material.opacity=.088,l.material.depthWrite=!1;const u=f=>document.getElementById(f),m=new en(49,1,.02,3);let h=!1;function p(f){h=f,document.body.classList.toggle("inspecting",f),u("exhibit").hidden=!f,f&&(u("catalogue").innerHTML=c.map(([g,_,M])=>'<div class="'+(t.items[g]?"owned":"")+'"><b>'+_+"</b><span>"+M+"</span></div>").join(""),u("tally").textContent=s.filter((g,_)=>t.items[c[_][0]]).length+" / 6")}u("cabinet").onclick=()=>p(!0),u("backRoom").onclick=()=>p(!1),addEventListener("keydown",f=>{f.code==="Escape"&&p(!1)});function d(){s.forEach((f,g)=>f.visible=t.items[c[g][0]]>0)}function x(f,g){const _=innerWidth/innerHeight,M=innerWidth<740&&innerHeight>innerWidth,v=M?Math.max(2.62,1.62/_):Math.max(1.79,2.69/_);m.aspect=_,m.updateProjectionMatrix();const T=e.getWorldPosition(new H);m.position.copy(T),m.position.z+=1.51,m.fov=2*Math.atan(v/3.02)*180/Math.PI,m.updateProjectionMatrix();const A=m.projectionMatrix.elements;A[8]=M?0:.302,A[9]=M?-.352:0,f.render(g,m)}return{update:d,render:x,active:()=>h}}const bs=new H;function _n(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;bs.copy(t),bs[n]=0,bs.normalize();const l=.5*o/(o+a),u=1-bs.angleTo(i)/c;return Math.sign(bs[e])===1?u*l:a/(o+a)+l+l*(1-u)}class Fl extends rn{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new H,l=new H,u=new H(t,e,n).divideScalar(2).subScalar(s),m=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,d=m.length/6,x=new H,f=.5/o;for(let g=0,_=0;g<m.length;g+=3,_+=2)switch(c.fromArray(m,g),l.copy(c),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),m[g+0]=u.x*Math.sign(c.x)+l.x*s,m[g+1]=u.y*Math.sign(c.y)+l.y*s,m[g+2]=u.z*Math.sign(c.z)+l.z*s,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/d)){case 0:x.set(1,0,0),p[_+0]=_n(x,l,"z","y",s,n),p[_+1]=1-_n(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),p[_+0]=1-_n(x,l,"z","y",s,n),p[_+1]=1-_n(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),p[_+0]=1-_n(x,l,"x","z",s,t),p[_+1]=_n(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),p[_+0]=1-_n(x,l,"x","z",s,t),p[_+1]=1-_n(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),p[_+0]=1-_n(x,l,"x","y",s,t),p[_+1]=1-_n(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),p[_+0]=_n(x,l,"x","y",s,t),p[_+1]=1-_n(x,l,"y","x",s,e);break}}static fromJSON(t){return new Fl(t.width,t.height,t.depth,t.segments,t.radius)}}const{abs:sn,sin:Ln,cos:Lr,PI:ui,hypot:pu}=Math;function l_(i,t,e,n,r){const s=new ye,o=t.position;s.position.set(-8,1.95,25),i.add(s);const a=8866860,c=4991262,l=16771257,u=1532776,m=11814693,h=12683577,p=new Re({vertexColors:!0,roughness:.85}),d=[];function x(E,G,W,et,ct,pt=0,ot=0,ut=0){E.index&&(E=E.toNonIndexed()),E.deleteAttribute("uv"),E.rotateX(pt).rotateY(ot).rotateZ(ut).translate(W,et,ct);const j=new Float32Array(E.attributes.position.count*3),Q=new Dt(G);for(let it=0;it<j.length;it+=3)Q.toArray(j,it);E.setAttribute("color",new Ie(j,3)),d.push(E)}function f(E,G,W,et,ct,pt,ot,ut=0){x(ut?new Fl(et,ct,pt,2,ut):new rn(et,ct,pt),ot,E,G,W)}function g(E){const G=new ee(Ws(d),p);d.length=0,G.receiveShadow=G.castShadow=!0,E.add(G)}function _(E,G,W,et,ct,pt=s){const ot=new ee(E,G);return ot.position.set(W,et,ct),pt.add(ot),ot}f(0,.115,0,5.8,.26,4.74,c);for(let E=0;E<21;E++)f(0,.283,(E-10)*.219,5.59,.099,.215,new Dt(11825475).multiplyScalar(.81+.19*Ln(E*2.1))),f(0,3.119,(E-10)*.219,5.59,.14,.214,a);for(let E=-2;E<=2;E++)f(E*1.25,2.99,0,.154,.194,4.62,c);for(const E of[-1,1]){f(0,.49,2.18*E,5.58,.31,.07,a),f(E*2.72,.49,0,.085,.31,4.48,a),f(E*2.7,1.65,-2.12,.164,2.85,.174,c);for(const G of[-1.13,1.13])f(E*2.701,.949,G,.28,.113,1.49,a),f(E*2.701,2.504,G,.24,.111,1.49,c)}f(.02,.345,.19,2.41,.025,2.32,m),f(.02,.36,.19,2.23,.008,2.15,l),f(.02,.369,.19,2.14,.012,2.05,u);for(let E=-1;E<=1;E++)for(let G=-1;G<=1;G++)for(const[W,et]of[[.403,l],[.317,m],[.164,h]])x(new rn(W,.005,W),et,G*.675,.381-W*.014,E*.64+.19,0,ui/4);f(-1.92,.604,-1.021,1.42,.27,2.15,c,.039),f(-1.92,1.033,-2.03,1.48,1.04,.128,a,.043),f(-1.92,.805,-1.02,1.41,.245,2.03,l,.09);for(const E of[-1,1])f(-1.92+.327*E,1.016,-1.663,.616,.207,.472,16773069,.092),f(-1.92+.606*E,.474,-.055,.119,.32,.12,c);f(-1.92,.895,-.663,1.47,.246,1.461,u,.089);for(let E=0;E<3;E++)f(-1.92,1.022,-.18-E*.083,1.33,.011,.044,E===1?m:l);f(-.858,.643,-1.868,.58,.63,.583,a,.03),f(-.858,.959,-1.868,.65,.064,.642,c);for(const E of[.52,.796])f(-.858,E,-1.562,.5,.224,.054,11495738),f(-.858,E,-1.512,.074,.057,.065,h);for(const E of[-.455,.598])f(E,1.05,-1.98,.07,1.46,.401,c);for(let E=0;E<4;E++)if(f(.07,.38+.452*E,-1.98,1.09,.072,.438,a),E<3)for(let G=0;G<8;G++){const W=.254+.116*Math.abs(Ln(G*7+E));f(-.345+.117*G,.416+E*.452+W*.5,-1.965,.103,W,.293,[m,c,u,4746565,h][(G+E*3)%5]),f(-.345+.117*G,.476+E*.452,-1.813,.095,.012,.013,h)}f(-1.43,2.169,-2.157,1.892,.911,.083,c),f(-1.43,2.169,-2.106,1.748,.796,.022,6920612),x(new _e(.15,.15,.03,24),16760393,-1.88,2.367,-2.078,ui/2);for(let E=0;E<3;E++)x(new Kn(.44,.51+.18*Ln(E*2),4),[3630179,2377547,4289908][E],-1.92+E*.49,1.995,-2.054+E*.019,0,ui/4);f(-1.43,1.835,-2.008,1.77,.126,.07,2638403),f(1.32,1.097,1.797,2.065,.126,.735,a,.037);for(const E of[.438,2.204])for(const G of[1.54,2.041])f(E,.71,G,.091,.766,.096,c);f(1.26,.797,.979,.55,.123,.53,u,.047);for(const E of[1.042,1.478])f(E,.92,.762,.068,1.15,.071,c),f(E,.557,1.17,.064,.459,.06,a);f(1.26,1.379,.769,.549,.227,.092,a,.018);for(const E of[1.095,1.396])f(E,1.19,1.715,.293,.048,.337,l);x(new _e(.139,.091,.229,12),m,2.001,1.274,1.842);for(let E=0;E<9;E++)x(new Ne(1,8,6).scale(.071,.21,.039),E%2?4882751:7509826,2.001+.1*Ln(E*2.4),1.499,1.842+.1*Lr(E*2.4),.75,E*2.4);f(1.699,.429,-1.728,1.884,.182,.947,5851206,.031),f(1.699,1.04,-2.128,1.73,1.165,.136,2693656);for(let E=0;E<6;E++)for(const G of[-1,1])f(1.7+G*.714,.613+E*.183,-1.871,.365,.179,.612,E%2?9730153:8482142,.024);f(1.699,1.505,-1.873,1.213,.249,.613,11835e3,.03),f(1.699,1.671,-1.864,1.912,.138,.757,c,.026),f(1.699,2.397,-1.97,1.366,1.29,.432,12227191);for(let E=0;E<3;E++)x(new _e(.09,.09,.816,9),c,1.7,.614+E*.052,-1.641,0,0,ui/2+E*.131);for(const E of[-.858,1.137,2.199])x(new _e(.079,.082,.213,12),l,E,E<0?1.101:1.851,-1.613);x(new _e(.018,.018,.335,8),c,0,2.834,.014),x(new _e(.097,.326,.188,28),h,0,2.673,.014),g(s);const M=new nn({color:12380927,transparent:!0,opacity:.09,depthWrite:!1,side:2});for(const E of[-2.862,2.862])for(const G of[-1.13,1.13])_(new Qn(1.17,1.47),M,E,1.71,G).rotation.y=ui/2;_(new Qn(1.814,1.49),M,1.12,1.8,2.376);const v=new ye;v.position.set(-1.882,0,2.354),s.add(v);for(let E=0;E<8;E++)f(.079+E*.158,1.39,0,.157,2.154,.103,E%2?u:2120027);for(const E of[-1,1]){for(const[G,W,et]of[[.275,c,.063],[.211,h,.083]])x(new _e(G,G,.034,32),W,.632,1.895,et*E,ui/2);x(new Ne(.067,12,9),h,1.067,1.284,.113*E),f(.634,.642,E*.056,1.25,.099,.052,c)}g(v);const T=new Zr(16760680,0,5.1,1.56),A=new Zr(16738852,0,3.4,1.43);T.position.set(.06,2.38,.05),A.position.set(1.71,.939,-1.351),s.add(T,A);const w=new nn({color:16768896});_(new Ne(.12,18,12),w,0,2.54,.014);for(const E of[-.858,1.137,2.199])_(new Ne(.042,8,6),w,E,E<0?1.245:1.993,-1.613).scale.y=1.7;const S=Array.from({length:9},(E,G)=>_(new Kn(.122,1,10),new nn({color:[16736801,16756272,16768102][G%3]}),1.34+G*.091,.859,-1.68+.061*Ln(G))),y=new ye;s.add(y),x(new _e(.069,.11,.222,16),3171973,.584,1.274,1.82),x(new _e(.184,.091,.096,18),11758642,1.69,1.207,1.835),g(y);const B=[],L=[];for(let E=0;E<7;E++){const G=E*2.4,W=.236+.056*Ln(E*3.42),et=.185+.333*Lr(G),ct=new ye;y.add(ct),x(new _e(.006,.007,W,5),3695406,0,W/2,0);for(let ot=0;ot<6;ot++)x(new Ne(.032,6,5),[16737140,l,15896614][E%3],.035*Lr(ot*ui/3),W,.035*Ln(ot*ui/3));x(new Ne(.028,6,5),h,0,W+.02,0),g(ct),ct.position.set(.584,1.359,1.82),ct.rotation.set(et,G,0,"YXZ"),B.push(ct);const pt=new ye;y.add(pt),x(new Ne(1,9,6).scale(.039,.054,.038),12679489,0,0,0),x(new Ne(1,9,6).scale(.042,.027,.042),c,0,.034,0),g(pt),pt.position.set(1.69+.102*Ln(G),1.283+.009*E,1.835+.085*Lr(G)),pt.rotation.z=E,L.push(pt)}const z=a_(s,r);let C=!1,N=!0,D=!0;const R=E=>document.getElementById(E),I=()=>Math.abs(o.x+8)<2.95&&Math.abs(o.z-25)<2.41,k=()=>pu(o.x+9.25,o.z-27.35)<2.71&&o.x>-11.04,F=()=>o.z>25.91&&o.z<27.75&&sn(o.x+9.25)<.89;function V(){!k()||C&&F()||(C=!C)}R("door").onclick=V,R("lamp").onclick=()=>N=!N,R("hearth").onclick=()=>D=!D,R("sleep").onclick=()=>{n(),e("Morning · 07:00")},addEventListener("keydown",E=>{!z.active()&&!E.repeat&&E.code==="KeyE"&&V()});function X(E){const G=I(),W=k();return E("door",W&&(!C||!F()),C?"Close door":"Open door"),E("cabinet",G,"Cabinet"),E("lamp",G,N?"Lights off":"Lights on"),E("hearth",G&&o.x>-7.85&&o.z<25.67,D?"Put out":"Light hearth"),E("sleep",G&&o.x<-8.57&&o.z<26.03&&!k(),"Sleep"),G||W}function Z(E,G){z.update();for(let W=0;W<7;W++)B[W].visible=W<r.items[3],L[W].visible=W<r.items[2];v.rotation.y=Ge.damp(v.rotation.y,C?ui/2:0,12,G),T.intensity=N?5.7:0,w.color.set(N?16768902:6443072),A.intensity=D?2+.39*Ln(E*13)+.21*Lr(18*E):0;for(const[W,et]of S.entries())et.visible=D,et.scale.y=.351+.119*Ln(13*E+W)+.087*Lr(17*E+W*4),et.position.y=.676+et.scale.y/2,et.rotation.z=.2*Ln(E*9+W)}function rt(E,G){return sn(E)>3.42||sn(G)>3.68?!1:sn(E)<3.19&&sn(G)<2.633&&(sn(E)>2.51||G<-1.98||G>1.966&&(sn(E+1.25)>.423||v.rotation.y<1.275)||G<.274&&E<-.99||G<-1.341&&E<.65||G<-1.047&&E>.539||E>.036&&G>1.181||E>.765&&E<1.765&&G>.48||v.rotation.y>.25&&G>.943&&sn(E+1.88)<.217)?!0:sn(sn(E+1.25)-.932)<.25&&sn(G-3.193)<.25}function dt(E,G){let W=o.x+8,et=o.z-25;const ct=Math.max(1,Math.ceil(pu(E-o.x,G-o.z)/.09)),pt=(E-o.x)/ct,ot=(G-o.z)/ct;for(let ut=0;ut<ct;ut++)rt(W+pt,et)||(W+=pt),rt(W,et+ot)||(et+=ot);return[W-8,et+25]}function J(E,G,W){return sn(E+8)<2.95&&sn(G-25)<2.41?2.29:sn(E+9.25)<1.14&&G>=27.41&&G<28.76?1.95+(G<28.22?.33:G<28.49?.25:.128):W}return{exhibit:z,inside:I,near:k,context:X,update:Z,resolve:dt,floor:J,burning:()=>D}}const{sin:un,cos:Wn,hypot:Ro,abs:Ir,atan2:Po}=Math,nr=i=>document.getElementById(i);function c_(i,t,e,n,r,s,o,a){const c=t.position,l=new H,u=[],m=[],h=new Mi(1,2),p=new _e(.074,.085,.91,9),d=new Ne(1,12,12),x=d.attributes.position;for(let J=0;J<x.count;J++){const E=x.getY(J),G=(1-E)*.71;x.setXYZ(J,x.getX(J)*G+.25*E*E,E,x.getZ(J)*G)}const f=new Map;function g(J,E,G,W,et,ct,pt=1,ot=1,ut=1,j=!1){f.has(G)||f.set(G,j?new nn({color:G}):new Re({color:G}));const Q=new ee(E,f.get(G));return Q.position.set(W,et,ct),Q.scale.set(pt,ot,ut),J.add(Q),Q}const _=new Zr(16751164,0,10,1.65);i.add(_);let M=!1,v=null,T=null,A=0,w=0,S=0;function y(J,E,G){return Ro(J,E)>68||Ir(J+8)<3.35+G&&Ir(E-25)<3.97+G||E>28&&E<37&&Ir(J+1.65-.24*(E-29))<.29+G?!1:!vi.some(([W,et,ct])=>Ir(W-J)<ct+G&&Ro(W-J,et-E)<ct+G)}function B(){const J=Po(l.x,l.z);for(const E of[3.6,3.1,4.2,2.6,4.8]){const G=c.x+un(J)*E,W=c.z+Wn(J)*E,et=qt(G,W);if(xe(G,W)>.01||et<.52||Ir(Po(et-c.y+.35,E)-Math.asin(l.y))>.56||!y(G,W,.88)||u.some(pt=>Ro(G-pt.x,W-pt.z)<1.82))continue;let ct=0;for(let pt=0;pt<8;pt++)ct=Math.max(ct,Ir(qt(G+.67*Wn(pt*.785),W+.67*un(pt*.785))-et));if(ct<.216)return{x:G,y:et,z:W}}}function L(J){if(!T)return;const E={...T,kind:J,group:new ye,stack:0,top:-.063,lit:!1};return E.group.position.set(E.x,E.y,E.z),i.add(E.group),u.push(E),M||n(),u.length>20&&z(u[0]),su(u),E}function z(J){s.reclaim(J),i.remove(J.group),u.splice(u.indexOf(J),1),su(u)}function C(){if(v&&(v.kind==="fire"||v.stack===8)){z(v);return}if(!M&&!s.spend(1,0))return;const J=v||L("cairn");if(!J)return;const E=J.stack++,G=.55-.052*E,W=.149-.009*E,et=[6643803,11441795,7108983,11510931,8873816,12500658,5662580,14396534][E];g(J.group,h,et,.03*un(E*4),J.top+W,0,G,W,G*.76).rotation.set(.045*un(E),E*1.26,.05*Wn(E)),J.top+=W*1.93,M||e.message(J.stack===8?"Cairn complete":J.stack+" / 8 stones")}function N(){if(!M&&!v&&!s.spend(2,3))return;const J=v||L("fire");if(J){if(!J.flames){for(let E=0;E<12;E++){const G=E*Math.PI/6,W=.612*un(G),et=.612*Wn(G);g(J.group,h,E%2?6445908:9668987,W,qt(J.x+W,J.z+et)-J.y+.06,et,.21,.158,.19).rotation.y=G}for(let E=0;E<6;E++)g(J.group,p,E%2?4662554:6634276,0,.134+E*.046,0).rotation.set(Math.PI*.5,E*1.96,.14,"YXZ");J.flames=new ye,J.group.add(J.flames);for(let E=0;E<17;E++){const G=g(J.flames,d,[16731664,16755738,16771963][E%3],0,0,0,1,1,1,!0);G.material.transparent=!0,G.material.depthWrite=!1,G.material.opacity=.79,G.renderOrder=3+E%3}}J.lit=!J.lit,M||e.message(J.lit?"Campfire lit":"Fire out")}}function D(){let J=1/0;_.intensity=0;for(const E of u){if(!E.flames||(E.lit&&(w===2||w===3)&&(E.lit=!1,s.commit(u),e.message("Rain put out the fire")),E.flames.visible=E.lit,!E.lit))continue;const G=c.distanceTo(E.group.position);G<J&&(_.position.set(E.x,E.y+.93,E.z),J=G,_.intensity=7+.85*un(A*15)+.67*Wn(A*23)),E.flames.children.forEach((W,et)=>{const ct=(A*(.7+.14*Wn(et))+et*.392)%1;if(et>=10)W.scale.setScalar(.019*(1-ct)),W.position.set(.27*Wn(et)+ct*S,.55+ct*1.64,.24*un(et+A));else{const pt=.32+.113*un(13*A+et)+.064*Wn(A*17+et*4)-.05*(et%3);W.scale.set(.163,pt,.174),W.position.set(.227*Wn(et*2.4)+pt*S,.26+pt,.214*un(et*2.4)),W.rotation.z=-S*.43+.27*un(A*9+et)}})}}const R=new le,I=[],k=[];for(const J of[-1,1])for(const[E,G]of[[[J*.54,.11,.428],J>0?16776168:16770477],[[0,-.14,.43],15035191]]){I.push(0,0,-.72,J*.044,0,.49,...E);for(let W=0;W<3;W++)k.push(...new Dt(G).toArray())}R.setAttribute("position",new Zt(I,3)),R.setAttribute("color",new Zt(k,3)),R.computeVertexNormals();const F=new Re({side:2,vertexColors:!0});function V(){const J=new ee(R,F);J.position.copy(c).addScaledVector(l,.85),J.position.y-=.18,i.add(J),m.push({m:J,born:A,angle:Po(l.x,-l.z),vy:l.y*7+1.7,turn:m.length%2?1:-1}),m.length>8&&i.remove(m.shift().m)}function X(J){for(const E of m){const G=E.m,W=G.position,et=A-E.born;if(E.landed){E.wet&&(W.y=as(W.x,W.z,A,S)+.025);continue}const ct=8.9*Math.exp(-.21*et)+2,pt=E.turn*(.2+.14*un(et*2.6));E.angle+=J*pt*(.65+S),E.vy=Ge.damp(E.vy,-.71-.082*et+.26*un(et*3),2.2,J),W.x+=J*(un(E.angle)*ct+S*1.4),W.z-=J*Wn(E.angle)*ct,W.y+=J*E.vy,G.rotation.set(Po(E.vy,ct),-E.angle,-pt,"YXZ");const ot=qt(W.x,W.z);(W.y<Math.max(.03,ot+.12)||!y(W.x,W.z,.08)&&W.y<ot+4.6)&&(E.landed=!0,E.wet=ot<0,W.y=Math.max(.04,ot+.104),G.rotation.x=G.rotation.z=0,E.wet&&Jr(W.x,W.z,A))}}function Z(J,E,G){const W=nr(J);W.hidden=!E,G&&W.lastChild.textContent!==G&&(W.lastChild.textContent=G)}M=!0;for(const J of s.initial)if(T={x:J.x,y:J.y,z:J.z},v=L(J.kind),J.kind==="cairn")for(let E=0;E<J.stack;E++)C();else N(),v.lit=J.lit;M=!1,T=v=null;let rt=16;function dt(J=!1){t.getWorldDirection(l);const E=r.context(Z),G=!a.active()&&xe(c.x,c.z)<.1&&!E&&!o.aboard()&&e.available();o.update(A,S,rt,w,G,Z);const W=G&&!o.fishing(),et=!E&&!o.aboard()&&!o.fishing()&&qt(c.x,c.z)>.18&&c.y-qt(c.x,c.z)<2.12;if(a.update(A,et&&!G,u,Z)||xe(c.x,c.z)>.25){s.update(A,!1);for(const ot of["boat","skip","cairn","fire","plane"])Z(ot,!1);nr("play").hidden=!Array.from(nr("play").children).some(ot=>!ot.hidden);return}const pt=w===2||w===3;v=et&&u.find(ot=>{const ut=ot.x-c.x,j=ot.z-c.z,Q=Ro(ut,j);return Q<5.45&&(Q<1.4||ut*l.x+j*l.z>Q*.72)}),T=et&&!v&&!W&&B(),s.update(A,et&&!G&&!v,J&&et),Z("boat",W),Z("skip",W),Z("cairn",v?v.kind==="fire"||v.stack===8||s.items[0]>0:T&&s.items[0]>0,v?v.kind==="fire"?"Pack up":v.stack===8?"Take down":"Add stone":"Build cairn"),Z("fire",v?v.kind==="fire"&&!pt:T&&!pt&&s.items[0]>=2&&s.items[1]>=3,v?v.lit?"Put out":"Relight":"Campfire"),Z("plane",et&&!W&&!pt&&l.y>-.72&&y(c.x+l.x,c.z+l.z,.06),"Fly plane"),nr("play").hidden=!Array.from(nr("play").children).some(ot=>!ot.hidden)}for(const[J,E]of[["cairn",C],["fire",N],["plane",V]])nr(J).onclick=()=>{dt(),nr(J).hidden||(E(),J!=="plane"&&s.commit(u)),dt()};return(J,E,G,W,et,ct)=>{rt=et,A=J,w=W,S=G,D(),X(E),dt(ct>.01)}}const{sin:Fr,cos:Do,hypot:tl,PI:mu}=Math,gi=(i,t)=>qt(i,t)-xe(i,t),el=()=>new H;function u_(){const i=[];for(const s of[-1,1])for(const o of[-1,1])i.push({end:s,side:o,at:el(),from:el(),to:el(),swing:!1,offset:(o===1?.5:0)+(s===1?.75:0)});let t=null,e=0,n=0;function r(s,o,a){const c=t?s.x-t.x:0,l=t?s.z-t.z:0,u=t?Math.atan2(Fr(s.dir-t.dir),Do(s.dir-t.dir)):0,m=tl(c,l),h=tl(m/o,.52*u),p=a?m/a:0;n=Ge.damp(n,ie((p-1)/3),10,a);const d=.94+n*1.18;e+=h/d;for(const x of i){const{end:f,side:g}=x,_=(e+x.offset+n*(g*.144+f*.085)+2)%1,M=.61-.32*n,v=f*.44,T=g*.146,A=s.x+o*(v*Do(s.dir)+T*Fr(s.dir)),w=s.z+o*(T*Do(s.dir)-v*Fr(s.dir)),S=tl(x.at.x-A,x.at.z-w)/o;if(!t)x.at.set(A,gi(A,w),w);else if(x.recover||!x.swing&&S>.65&&_<M){x.recover||(x.from.copy(x.at),x.recover=0,x.swing=!0);const y=x.recover=Math.min(1,x.recover+a/.115);x.to.set(A,gi(A,w),w),x.at.lerpVectors(x.from,x.to,y*y*(3-2*y)),x.at.y+=.12*o*Fr(mu*y),y===1&&(x.recover=0,x.swing=!1)}else if(h>2e-4&&_>=M){x.swing||(x.from.copy(x.at),x.swing=!0);const y=(_-M)/(1-M),B=ie((1-y)*(1-M)+M*.5,0,.66)*d*o,L=s.dir+ie(u*.42/Math.max(h,.001),-.49,.49);x.to.set(A+Do(L)*B*m/(h*o),0,w-Fr(L)*B*m/(h*o)),x.to.y=gi(x.to.x,x.to.z),x.at.lerpVectors(x.from,x.to,y*y*(3-2*y)),x.at.y=Math.max(x.at.y,gi(x.at.x,x.at.z))+o*(.119+.165*n)*Fr(mu*y)}else x.swing&&(h>2e-4&&x.at.copy(x.to),x.swing=!1),x.at.y=gi(x.at.x,x.at.z)}return t={x:s.x,z:s.z,dir:s.dir},{cycle:e,feet:i,speed:p,run:n}}return r}const{sin:ge,cos:pn,hypot:gl,PI:$o}=Math,ve=(...i)=>new H(...i),h_=ve(0,-1,0),f_=ve(0,1,0),d_=new Re({vertexColors:!0,roughness:1,flatShading:!0,side:2}),ls=2169381,Kr=15059351;function p_(i){const t=-.44999999999999996,e=29+.99*5,n=qt(t,e)+1.085,r=we(i,"Raven"),s=we(r,"Breast",0,.25),o=we(s,"Head",.14,.095),a=[],c=2565688;Le(s,c,[[-.49,-.042,.009,.07],[-.19,0,.061,.067],[0,0,.14,.125],[.14,0,.113,.091],[.207,.041,0,0]]),Le(o,c,[[-.115,0,0,0],[-.022,.014,.107,.099],[.071,.019,.076,.073],[.097,0,0,0]]),Le(o,4801873,[[.055,.009,.047,.053],[.175,.002,.024,.025],[.219,-.03,0,0]]);const l=Nl(o,.04,.036,.088,.019);for(const h of[-1,1]){yn(r,ve(-.045,.2,.053*h),ve(0,.015,.053*h),.022,.011,ls),yn(r,ve(-.04,.015,.053*h),ve(.082,.01,.053*h),.015,.005,ls);const p=we(s,"Wing",.084,.034,.081*h);Le(p,3486535,[[-.43,.013,0,0],[-.18,0,.076,.063],[-.056,0,.09,.052],[.026,0,0,0]]);const d=we(p,"Primaries",-.225,0);for(let x=0;x<5;x++){const f=(x-2)*.026;Le(d,x%2?2565429:1645096,[[-.36+.023*x,f*2.35,0,0],[0,f,.029,.02],[.094,f,0,0]],4)}a.push({wing:p,tips:d,side:h})}Ul(r);let u=0,m=0;return(h,p,d,x)=>{const f=gl(x.x-t,x.z-e);!u&&f<2.6&&h>m&&(u=.001),u&&(u+=p,u>=9&&(u=0,m=h+3));const g=u*2*$o/9,_=ie(Math.min(u,9-u)*4);r.position.set(t+7*ge(g),n+6*ge(g*.5)+_*.09*ge(h*14),e-10*(1-pn(g))),r.rotation.y=Math.atan2(10*ge(g),7*pn(g)),s.rotation.z=.48*(1-_)+.018*ge(h*4)+_*.26*pn(g*.5),o.rotation.y=(1-_)*ie(Math.atan2(e-x.z,x.x-t),-1.25,1.25),o.rotation.z=-.42*(1-_)+.34*Math.max(0,ge(1.8*h))**8;for(const{wing:M,tips:v,side:T}of a)M.rotation.set(T*_*(.85*ge(h*14)+.17),T*_*1.52,0,"XYZ"),v.rotation.y=T*_*(-.34+.27*pn(h*14)),v.scale.x=.55+.45*_;l(h,d,f<4)}}function we(i,t,e=0,n=0,r=0){const s=new of;return s.name=t,s.position.set(e,n,r),i.add(s),s}function Le(i,t,e,n=8){const r=[],s=[];let o;for(const[c,l,u,m,h=0]of e){const p=Array.from({length:n},(d,x)=>{const f=x*$o*2/n;return[c,l+pn(f)*u,h+ge(f)*m]});if(o)for(let d=0;d<n;d++){const x=(d+1)%n,f=new Dt(t).multiplyScalar(.84+.22*pn((d+.5)*$o*2/n));r.push(...o[d],...o[x],...p[d],...p[d],...o[x],...p[x]);for(let g=0;g<6;g++)s.push(...f.toArray())}o=p}const a=new le;a.setAttribute("position",new Zt(r,3)),a.setAttribute("color",new Zt(s,3)),a.computeVertexNormals(),i.userData.parts??=[],i.userData.parts.push(a)}function yn(i,t,e,n,r,s){const o=e.clone().sub(t),a=new _e(r,n,o.length(),6).toNonIndexed();a.deleteAttribute("uv");const c=t.clone().lerp(e,.5);a.applyQuaternion(new ki().setFromUnitVectors(f_,o.normalize())).translate(...c.toArray());const l=new Dt(s),u=new Float32Array(a.attributes.position.count*3);for(let m=0;m<u.length;m+=3)l.toArray(u,m);a.setAttribute("color",new Ie(u,3)),i.userData.parts??=[],i.userData.parts.push(a)}function Ul(i){i.traverse(t=>{if(!t.userData.parts)return;const e=new ee(Ws(t.userData.parts),d_);e.receiveShadow=!0,t.add(e),delete t.userData.parts})}function Nl(i,t,e,n,r){const s=new nn({color:ls}),o=new ye;i.add(o),o.position.set(t,e,0);for(const a of[-1,1]){const c=new ee(new Bn(r),s);c.position.z=n*a,c.scale.set(1.24,.74,.77),o.add(c)}return(a,c,l)=>{o.scale.y=1-.95*Math.pow(Math.max(0,pn(a*1.59)),220),s.color.set(ls).lerp(new Dt(l?16730642:16758342),1-c)}}function m_(i,t,e){const n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(h_,n.normalize()),i.position.copy(t)}function g_(i,t,e,n){const r=we(i,t===1?"Shoulder":"Hip"),s=we(r,t===1?"Carpus":"Hock"),o=we(s,"Hoof"),a=we(o,"Fetlock"),c=ve(0,-1,0);yn(r,ve(0,.058,0),c,t===1?.11:.15,.048,n),yn(s,ve(0,.06,0),c,.053,.027,6502444),yn(o,ve(0,.075,0),c,.034,.026,3678758),Le(a,ls,[[-.049,.04,0,0],[-.027,.044,.044,.04],[.072,.033,.034,.043],[.103,.01,0,0]],6);const l=[r,s,o];function u(m,h,p){const d=h.clone().add(ve(-.038,.158+p*.028,0)),x=d.clone().sub(m),f=x.length(),g=ve(-x.y,x.x,0).normalize(),_=Math.sqrt(Math.max(.003,.488**2-f**2*.25)),M=m.clone().lerp(d,.52).addScaledVector(g,_*(t===1?.42:-.85)),v=[m,M,d,h.clone().add(ve(0,.055,0))],T=new ki;for(let A=0;A<3;A++){const w=l[A];m_(w,v[A],v[A+1]);const S=w.quaternion.clone();if(A){const y=T.clone().invert();w.position.sub(v[A-1]).applyQuaternion(y),w.quaternion.premultiply(y)}T.copy(S),w.children.find(y=>y.isMesh).scale.y=w.scale.y,w.scale.y=1}a.position.copy(h).sub(d).applyQuaternion(T.clone().invert()),a.quaternion.copy(T).invert()}return u}function x_(i,t,e){const n=we(i,"Stag"),r=we(n,"Spine"),s=we(r,"Neck",.377,.054),o=we(s,"Skull",.567,.025),a=t?8601639:11231805;n.scale.setScalar(e),Le(r,a,[[-.712,.052,0,0],[-.625,.021,.189,.17],[-.448,.008,.268,.212],[-.256,.02,.207,.157],[.058,-.021,.232,.194],[.32,-.01,.307,.206],[.49,.027,.267,.177],[.602,.03,.112,.132],[.614,.053,0,0]]),Le(r,14402203,[[-.4,-.132,0,0],[.236,-.206,.082,.135],[.48,-.15,0,0]]);const c=we(r,"Tail",-.636,.127);Le(c,Kr,[[-.206,-.128,0,0],[-.07,-.046,.072,.064],[.032,0,0,0]]),Le(s,a,[[-.09,0,.132,.143],[.094,-.008,.224,.168],[.348,.002,.142,.119],[.594,.023,.093,.095]]),Le(s,Kr,[[.132,-.157,0,0],[.32,-.116,.044,.069],[.54,-.071,0,0]]),Le(o,a,[[-.124,.036,0,0],[-.064,.028,.151,.104],[.062,.033,.158,.123],[.168,.019,.098,.086],[.31,-.027,.057,.057]]),Le(o,ls,[[.281,-.015,.054,.062],[.33,-.021,.044,.059],[.353,-.025,0,0]]),Le(o,Kr,[[.026,-.067,0,0],[.121,-.084,.032,.072],[.3,-.071,0,0]]);const l=[],u=Nl(o,.117,.057,.104,.027);for(const d of[-1,1]){const x=we(o,"Pinna",-.029,.127,d*.068);if(l.push(x),Le(x,a,[[0,0,.023,.026],[.116,0,.057,.039],[.251,.032,0,0]],6),Le(x,13797992,[[.037,0,0,0,d*.02],[.115,.005,.04,.016,d*.033],[.222,.031,0,0,d*.016]],5),t){let f=ve(.031,.129,.062*d);for(const[g,[_,M,v]]of[[.045,.244,.111],[-.136,.396,.166],[-.219,.539,.214],[-.186,.71,.286]].entries()){const T=ve(_,M,v*d);yn(o,f,T,.033-.006*g,g===3?.001:.027-.006*g,4664617),g<3&&yn(o,T,ve(_+.145,M+.104+g*.055,d*(v+.069)),.019,.001,6504242),f=T}}}const m=u_(),h=[-1,1].flatMap(d=>[-1,1].map(x=>g_(n,d,x,a)));Ul(n);let p=.65;return(d,x,f,g,_)=>{const{feet:M,cycle:v,speed:T,run:A}=m(d,e,f);n.position.set(d.x,gi(d.x,d.z),d.z),n.rotation.y=d.dir,n.visible=gl(_.x-d.x,_.z-d.z)<53;const w=v*2*$o,S=ie(T*2),y=(gi(d.x+.44*pn(d.dir),d.z-.44*ge(d.dir))-gi(d.x-.44*pn(d.dir),d.z+.44*ge(d.dir)))/.88;r.rotation.z=ie(Math.atan(y),-.39,.39)+.095*A*ge(w),r.position.y=.98+.012*ge(x*2.1)+S*(.022*pn(2*w)+.074*A*ge(w)),r.scale.z=1+.026*ge(x*2.1);const B=d.fear>0||gl(_.x-d.x,_.z-d.z)<6,L=!B&&T<.07&&ge(x*.65)<-.06;p=Ge.damp(p,(L?-1.19:B?1.19:.82)-A*.64,5,f),s.rotation.z=p+.052*ge(w)*S+.024*pn(x*2.1),L&&(r.position.y-=.087*ie(-p));const z=Math.atan2(d.z-_.z,_.x-d.x)-d.dir;o.rotation.set(0,B&&!d.fear?ie(Math.atan2(ge(z),pn(z)),-.72,.72):.147*ge(x*1.4),-p-(L?1.08:.41)+.055*ge(x*2),"YXZ"),l.forEach((N,D)=>N.rotation.set(0,(D?1:-1)*(.64+.22*ge(x*3+D)**13),1.59+.12*ge(x+D)+.48*A,"YXZ")),c.rotation.z=A*-.9+.21*ge(x*3)**11,u(x,g,B),n.updateMatrix(),r.updateMatrix();const C=n.matrix.clone().invert();M.forEach((N,D)=>{const R=ve(N.end*.44,.012,N.side*.138).applyMatrix4(r.matrix),I=N.at.clone().applyMatrix4(C);h[D](R,I,A)})}}function __(i,t){const e=we(i,"Hare"),n=we(e,"Back"),r=we(n,"Skull",.173,.146);e.visible=!1,Le(n,t,[[-.254,.032,0,0],[-.195,.022,.138,.129],[-.046,.018,.176,.14],[.137,.027,.103,.083],[.2,.092,0,0]]),Le(n,Kr,[[-.305,.068,0,0],[-.233,.061,.064,.052],[-.16,.058,0,0]]),Le(r,t,[[-.122,0,0,0],[0,.014,.126,.113],[.089,0,.074,.076],[.154,-.037,0,0]]);const s=Nl(r,.052,.043,.103,.022),o=[];for(const a of[-1,1]){const c=we(r,"Ear",-.044,.092,a*.043);Le(c,t,[[0,0,.018,.02],[.149,0,.043,.034],[.32,.01,0,0]]),Le(c,14129276,[[.027,0,0,0,a*.022],[.132,.006,.031,.017,a*.023],[.277,0,0,0,a*.012]]);const l=we(n,"Haunch",-.156,.038,.083*a),u=we(l,"Ankle",.06,-.122),m=we(n,"Foreleg",.12,.011,.067*a);yn(l,ve(),u.position,.085,.043,t),yn(u,ve(),ve(-.113,-.074,0),.046,.023,t),yn(u,ve(-.113,-.074,0),ve(.047,-.08,0),.028,.023,Kr),yn(m,ve(),ve(.045,-.168,0),.035,.02,t),yn(m,ve(.045,-.168,0),ve(.125,-.174,0),.02,.022,Kr),o.push({ear:c,thigh:l,ankle:u,fore:m})}return Ul(e),(a,c,l)=>{e.visible=!0;const u=Math.pow((1+pn(a.phase))*.5,1.35)*ie(a.speed*1.6),m=ge(a.phase)*ie(a.speed);e.position.set(a.x,gi(a.x,a.z),a.z),e.rotation.y=a.dir,n.position.y=.178+u*(.219+.032*a.speed)+.006*ge(c*5),n.rotation.z=-m*.25,r.rotation.z=.11+.051*ge(c*7)+m*.153,o.forEach(({ear:h,thigh:p,ankle:d,fore:x},f)=>{h.rotation.set(0,f?.28:-.28,1.75+u*.87+.32*ge(c*3+f)**11,"YXZ"),p.rotation.z=-u*.79,d.rotation.z=u*.59,x.rotation.z=u*.89-m*.239}),s(c,l,!!a.fear)}}const{sin:Lo,cos:Es,hypot:jo,abs:Gr,atan2:nl}=Math;function hi(i,t,e,n=!1){return{x:i,z:t,homeX:i,homeZ:t,dir:e,goal:e,rabbit:n,speed:0,fear:0,next:0,phase:0,rest:0}}function gu(i,t){return xe(i,t)>.52||jo(i,t)>66||qt(i,t)<.54||Gr(i+8)<4.15&&Gr(t-25)<4.8||t>28&&t<38&&Gr(i+1.65-.24*(t-29))<.94?!1:!vi.some(([e,n,r])=>Gr(i-e)<r+.52&&jo(i-e,t-n)<r+.52)}function xu(i,t,e,n,r,s,o){const a=i.x-t.x,c=i.z-t.z,l=jo(a,c),u=e>6?14:e>2?8.5:e>.2?3.15:2.1,m=nl(-c,a),h=nl(i.z-i.homeZ,i.homeX-i.x),p=o===3||o===2||s<5||s>21,d=Gr(s-6)<2||Gr(s-18)<2;if(i.fear=Math.max(0,i.fear-n),l<u*(i.rabbit?.8:1)&&(i.fear=i.rabbit?1.85:2.9),i.fear>0)i.goal=m+.25*Lo(r*3),i.next=r+1.6,i.rest=r+.45;else if(r>=i.next){const y=jo(i.x-i.homeX,i.z-i.homeZ);i.goal=y>(p?3:13)?h:i.dir+Math.random()*3.6-1.8,i.rest=r+(p?7:d?.7:2)+Math.random()*4,i.next=i.rest+2+Math.random()*5}const x=i.fear?i.rabbit?4.8:6.35:r<i.rest?0:i.rabbit?1.1:.68,f=.6+i.speed*.17;let g=null;for(const y of[0,.42,-.42,.85,-.85,1.36,-1.36,2,-2,Math.PI]){const B=i.goal+y;if(gu(i.x+Es(B)*f,i.z-Lo(B)*f)){g=B;break}}const _=(g??h)-i.dir,M=nl(Lo(_),Es(_)),v=n*(i.fear?5.6:1.68);x>0&&(i.dir+=Math.max(-v,Math.min(v,M)));const T=g===null?0:x*Math.max(0,Es(M));if(i.speed+=(T-i.speed)*(1-Math.exp(-9*n)),i.speed<.025){i.speed=0;return}const A=i.speed*n*(i.rabbit?1+.94*Es(i.phase):1),w=i.x+Es(i.dir)*A,S=i.z-Lo(i.dir)*A;if(!gu(w,S)){i.speed=0,i.goal=g??h;return}i.x=w,i.z=S,i.phase+=i.speed*n*(i.rabbit?6:3.2)}const{sin:ir,cos:Ts,hypot:rr,atan2:Io,exp:v_}=Math;function M_(){const i=[];let t,e;return(n,r,s,o,a)=>{const c=s&&r?(s.x-t)/r:0,l=s&&r?(s.z-e)/r:0;t=s?.x,e=s?.z;const u=rr(c,l),m=u>.1&&u<5,h=m?c/u:0,p=m?l/u:0;for(let d=0;d<2;d++)for(let x=0;x<4;x++){const f=n*.151+d*2.4-x*.205,g=5+.18*ir(x*2),_=(d?17:11)+g*ir(f),M=(d?-10:14)+3.2*Ts(f)+.21*ir(x*4),v=d*4+x,T=i[v]??={x:_,z:M,yaw:Io(3.2*ir(f),g*Ts(f))};let A=(_-T.x)*1.45+g*.151*Ts(f),w=(M-T.z)*1.45-3.2*.151*ir(f);const S=Math.max(1,rr(A,w)/1.85);if(A/=S,w/=S,s){const z=T.x-s.x,C=T.z-s.z,N=rr(z,C)||.001,D=z*h+C*p,R=C*h-z*p,I=ie((8-D)/3)*ie(D/1.6)*ie((4-Math.abs(R))/1.8),k=Math.sign(R)||1,F=ie((5-N)/2);A=A*(1-F)+4.6*F*z/N-4*I*p*k,w=w*(1-F)+4.6*F*C/N+4*I*h*k}for(let z=d*4;z<v;z++){const C=i[z],N=T.x-C.x,D=T.z-C.z,R=rr(N,D)||.001,I=Math.max(0,(z===d*4?.94:.66)-R)*6/R;A+=N*I,w+=D*I}const y=r/Math.max(1,rr(A,w)/5);let B=T.x+A*y,L=T.z+w*y;if(s){const z=B-s.x,C=L-s.z;if(rr(z,C)<2.45){const D=Io(C,z);B=s.x+2.45*Ts(D),L=s.z+2.45*ir(D)}}if(qt(B,L)>-.22){const z=B<12?1:-1;B=T.x+z*r*3,L=T.z-Math.sign(T.z)*r*3}if(rr(B-T.x,L-T.z)>.001){const z=Io(T.z-L,B-T.x)-T.yaw;T.yaw+=Io(ir(z),Ts(z))*(1-v_(-r*12))}T.x=B,T.z=L,(!d||o)&&a(B,L,T.yaw,x?.52:1,x!==0)}}}const{sin:De,cos:Xn,hypot:_u}=Math,As=1448225,vu=16774357,Mu=16358705;function S_(i,t){const e=p_(i),n=new es(new Ne(1,10,7),new Re({roughness:.89}),1250);n.frustumCulled=!1,n.instanceMatrix.setUsage(35048),i.add(n);const r=new Me,s=new Me,o=new oe,a=new Dt;let c=0;function l(M,v,T,A=0,w=1){r.position.set(M,v,T),r.scale.setScalar(w),r.rotation.set(0,A,0),r.updateMatrix()}function u(M,v,T,A,w,S,y,B=0,L=0,z=0){s.position.set(M,v,T),s.scale.set(A,w,S),s.rotation.set(L,z,B,"YXZ"),s.updateMatrix(),n.setMatrixAt(c,o.multiplyMatrices(r.matrix,s.matrix)),n.setColorAt(c++,a.set(y))}function m(M,v,T,A,w,S,y){l(M,as(M,v,S,y)+.07*A,v,T,A),u(0,.03,0,.414,.192,.201,w?14856013:8867894),u(-.11,.09,0,.33,.136,.218,w?12093252:11905696);const L=.039*De(S*3.4+T*4);u(.256,.177+L*.5,0,.109,.14,.109,vu),u(.277,.304+L,0,.146,.149,.142,w?16042856:1270353),u(.445,.278+L,0,.122,.048,.073,Mu);for(const z of[-1,1])u(.35,.34+L,z*.117,.019,.022,.018,As)}const h=new es(new Ne(.023,5,4),new nn({color:16772453}),76);h.frustumCulled=!1,i.add(h);const p=[hi(8,38,.24),hi(19,-40,2.6),hi(-31,12,.71),hi(-18,-21,1.3)],d=[hi(-13,34,.72,!0),hi(6,-45,.1,!0),hi(51,13,1.6,!0),hi(29,37,-.6,!0)],x=p.map((M,v)=>x_(i,v%2===0,v%2?.86:1)),f=Array.from({length:9},(M,v)=>__(i,[9988422,vu,10318151,8414025][v%4])),g=M_();function _(M,v,T,A,w,S,y,B,L){e(M,w,T,t.position),c=0;for(const[D,R]of p.entries())xu(R,t.position,S,w,M,y,B),x[D](R,M+D*3,w,T,t.position);for(const[D,R]of d.entries())xu(R,t.position,S,w,M,y,B),f[D](R,M+D,T);const z=Math.abs(y-18)<1.8||Math.abs(y-6)<1.8;g(M,w,L,B===2,(D,R,I,k,F)=>m(D,R,I,k,F,M,v));const C=T<.35,N=B===3?0:B===2||B===4?2:C?3:z?9:4;for(let D=0;D<N;D++){const R=D*1.91+M*(C?.44:.185),I=10+D*1.9,k=12+De(R)*I,F=Xn(R)*I,V=Math.max(qt(k,F)+2.8,(C?3:4+D*.91)+1.74*De(R*3+D));l(k,V,F,R,.61+.16*De(D));const X=C?2564917:16051420,Z=.85*De(M*(C?17:9)+D)*Math.max(.08,De(M*.9+D));u(0,0,0,.27,.069,.073,X),u(.2,.046,0,.088,.077,.08,X),u(.29,.037,0,.069,.023,.023,C?As:Mu),u(-.249,.047,0,.124,.019,.091,As,-.23);for(const rt of[-1,1])u(0,.19*De(Z),rt*.19*Xn(Z),.117,.032,.23,C?3747397:14082027,0,-rt*Z),u(-.08,.38*De(Z)+.15*De(Z-.31),rt*(.38*Xn(Z)+.14*Xn(Z-.31)),.067,.022,.21,2701127,0,-rt*(Z-.31),-rt*.45)}h.visible=T<.55&&B<2,h.count=0;for(let D=0;D<76;D++){const R=M*(.61+.14*De(D))+D*5.41,I=(D<36?-2:D<56?-43:14)+De(D*22)*12+3.1*De(R),k=(D<36?35:D<56?14:-2)+Xn(D*7)*10+2.7*Xn(R*.86),F=Math.max(.1,qt(I,k))+.95+.44*De(R*2)+.2*De(R*4);if(h.visible&&D%3===0)s.position.set(I,F,k),s.scale.setScalar(.68+.55*De(D+3*M)),s.updateMatrix(),h.setMatrixAt(h.count++,s.matrix);else if(T>.65&&B<2&&D%6===0&&De(.27*M+D)>.04&&_u(I-t.position.x,k-t.position.z)>1.8&&_u(I-t.position.x,k-t.position.z)<19){l(I,F,k,R,(.47+.13*Xn(D))*Math.min(1,4*De(.27*M+D)));const V=.47+De(M*17+D)*.87;u(0,0,0,.069,.012,.013,As);for(const X of[-1,1]){const Z=[16748053,16767538,5098239,16772832][D%4];u(.026,.074*De(V),X*.074*Xn(V),.066,.009,.099,As,0,-X*V),u(.026,.074*De(V),X*.074*Xn(V),.056,.013,.084,Z,0,-X*V),u(-.045,.051*De(V),X*.051*Xn(V),.041,.009,.063,Z,0,-X*V)}}}h.instanceMatrix.needsUpdate=!0,n.visible=c>0,n.count=c,n.instanceMatrix.needsUpdate=!0,c&&(n.instanceColor.needsUpdate=!0)}return _.burrow=(M,v)=>{const T=hi(M,v,Math.random()*6.28,!0);T.fear=3,d.length>=9&&d.splice(4,1),d.push(T)},_}function y_(i,t,e,n){const r=new wn(n?384:768,n?256:512),s=new en,o=new Uint8Array(256*256);for(let f=0;f<o.length;f++)o[f]=Ge.clamp((qt(12+(f%256-128)*.32,((f>>8)-128)*.32)+10)*16,0,255);const a=new us(o,256,256,1028);a.magFilter=a.minFilter=1006,a.needsUpdate=!0;const c={clock:{value:0},wind:{value:0},ground:{value:a},reflection:{value:r.texture},vp:{value:new oe},light:{value:1},sun:{value:new H}};c.rings={value:ml};const l=new mn({transparent:!0,side:2,uniforms:c,vertexShader:`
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
 }`}),u=new ee(new Qn(60,76,128,160).rotateX(-Math.PI/2).translate(12,0,0),l);u.renderOrder=1,i.add(u);const m=[new Di(new H(0,1,0),0)],h=new oa,p=new oe,d=new Hi(new H(-15,-.2,-35),new H(39,.2,35));let x=0;return(f,g,_,M)=>{c.clock.value=f,c.wind.value=g,c.light.value=_,c.sun.value.copy(M).normalize(),!(e.position.y<0||n&&x++%2)&&(e.updateMatrixWorld(),h.setFromProjectionMatrix(p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),h.intersectsBox(d)&&(s.copy(e),s.position.y*=-1,s.rotation.order="YXZ",s.rotation.x=-e.rotation.x,s.updateMatrixWorld(),c.vp.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),u.visible=!1,t.clippingPlanes=m,t.setRenderTarget(r),t.render(i,s),t.setRenderTarget(null),t.clippingPlanes=[],u.visible=!0))}}const{hypot:Vr,sin:Su,cos:il,abs:kr}=Math;function b_(i,t,e){const n=e?38:19,r=vi.filter(([l,u,m])=>Vr(i.x-l,i.z-u)<n+m+6);function s(l,u,m,h){let p=Vr(l+8,u-25)<10?10:0;for(const[d,x,f]of r){const g=d-l,_=x-u,M=ie(g*m+_*h,0,3),v=Vr(g-m*M,_-h*M)-f;p=Math.max(p,4*Math.max(0,2.35-v))}return p}function o(l,u,m,h){for(const[p,d,x]of r){const f=p-l.x,g=d-l.z,_=ie(f*u+g*m,0,h);if(_>0&&Vr(f-_*u,g-_*m)<x+.32)return!1}return!0}function a(l,u){let m=null,h=1/0;for(let p=0;p<72;p++){const d=t+p*Math.PI/36,x=Su(d),f=-il(d),g=1.6*(1-il(d-t));for(let _=.4;_<=u&&_+g<h;_+=.4){const M=l.x+x*_,v=l.z+f*_;if(kr(M+8)<3.6&&kr(v-25)<4||xe(M,v)>.04)break;const T=qt(M,v);if(e?T>.45:T<-2.65){if(o(l,x,f,_)){const A=_+g+(e?s(M,v,x,f):0);A<h&&(m={x:M,z:v},h=A)}break}}}return m}const c=a(i,n);if(c)return[c];for(const l of[1,-1,2,-2,0,3,-3,4]){const u=t+l*Math.PI/4,m=Su(u),h=-il(u);if(!o(i,m,h,2))continue;const p={x:i.x+m*2,z:i.z+h*2};if(xe(p.x,p.z)>.04||kr(p.x+8)<4&&kr(p.z-25)<5)continue;const d=a(p,n);if(d)return[p,d]}return[]}function E_(i,t){const e=Vr(i,t);if(e<.14)return[0,0];const n=ie((e-.14)/.86)**1.32,r=Math.sign(i)*Math.max(0,kr(i)-.16*e),s=Math.sign(t)*Math.max(0,kr(t)-.16*e),o=n/Vr(r,s);return[r*o,s*o]}const Ft=i=>document.querySelector(i),{sin:Be,cos:$n,PI:Jo,hypot:Mn}=Math,Gi=matchMedia("(pointer:coarse)").matches||innerWidth<760,Tn=new Jg({canvas:Ft("#view"),antialias:!Gi,powerPreference:"high-performance"}),Ur=nx(Tn,Gi),Oe=new en(65,1,.055,340),Se=new bl,Gt=Oe.position;Oe.rotation.order="YXZ";function lh(){Tn.setPixelRatio(Math.min(devicePixelRatio,Gi?1.2:1.5)),Tn.setSize(innerWidth,innerHeight),Oe.aspect=innerWidth/innerHeight,Oe.fov=Gi&&Oe.aspect<1?76:65,Oe.updateProjectionMatrix()}lh();addEventListener("resize",lh);const zs=new Dt,Ko=new Dt,xl=new Zu(15004671,16768173,1.55),An=new td(16772038,2.1);Se.fog=new ra(Ko,.009);Se.background=zs;Se.add(xl,An,An.target);Tn.shadowMap.enabled=!0;Tn.shadowMap.autoUpdate=!1;Tn.shadowMap.type=1;An.castShadow=!0;Object.assign(An.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:205});An.shadow.mapSize.setScalar(Gi?1024:2048);An.shadow.normalBias=.035;An.shadow.bias=-2e-4;An.shadow.camera.updateProjectionMatrix();const ch={value:0};Jx(Se,ch);const T_=y_(Se,Tn,Oe,Gi),ei=s_(Se,Oe),uh=S_(Se,Oe),qs=e_(Se,Oe,ei.message),ze=l_(Se,Oe,ei.message,()=>{Ze=7},qs),Un=o_(Se,Oe,qs,ei.message,i=>{Ae=i,mi=hn=0}),lr=t_(Se,Oe,qs,ei.message,uh,Tn,i=>Ae=i),A_=c_(Se,Oe,ei,()=>{Ae=Math.min(Ae,-.39)},ze,qs,Un,lr),Qr=new es(new Bn,new Re({flatShading:!0}),96);Qr.frustumCulled=!1;for(let i=0;i<96;i++)Qr.setColorAt(i,new Dt(i%2?16152097:i%6?16757042:6614239));Se.add(Qr);function w_(){for(let i=0;i<48;i++){const t=i*2.39+Xe*.19,e=4+8*Be(i*9)**2,n=12+e*Be(t),r=1+e*$n(t),s=-1.6-3.4*Be(i*6.68)**2+.22*Be(Xe*2+i);fi.position.set(n,s,r),fi.rotation.set(0,t,0),fi.scale.set(.43,.17,.11),fi.updateMatrix(),Qr.setMatrixAt(i*2,fi.matrix),fi.position.set(n-.43*$n(t),s,r+.43*Be(t)+.07*Be(12*Xe+i)),fi.scale.set(.13,.19,.045),fi.updateMatrix(),Qr.setMatrixAt(i*2+1,fi.matrix)}Qr.instanceMatrix.needsUpdate=!0}const Li=new ee(new Ne(260,40,32),new mn({side:1,depthWrite:!1,uniforms:{cloudNoise:{value:Ll()},cloudOffset:{value:0},cover:{value:0},sky:{value:zs},foggy:{value:Ko},sun:{value:new H},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sky,foggy,sun;uniform float night,cloudOffset,cover;
 uniform sampler2D cloudNoise;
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
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));Li.renderOrder=-10;Se.add(Li);const C_=new Ne(1,12,8),fi=new Me,R_=Array.from({length:9},()=>{const i=new ee(C_,new nn({color:16774887,transparent:!0,depthWrite:!1}));return Se.add(i),i}),Hr=new ye;for(let i=0;i<12;i++){const t=new ye;t.position.set(Wt()*18,Wt()*4,Wt()*8);for(const e of[-1,1]){const n=new ee(new Kn(.13,.69,3).rotateZ(-e*Jo/2).translate(e*.32,0,0),new nn({color:1649980}));t.add(n)}Hr.add(t)}Se.add(Hr);const Ue=new Float32Array((Gi?2600:3900)*3);for(let i=0;i<Ue.length;i++)Ue[i]=Wt()*32-16;const Ol=new le;Ol.setAttribute("position",new Ie(Ue,3));const Qo=document.createElement("canvas");Qo.width=Qo.height=32;const Bl=Qo.getContext("2d"),da=Bl.createRadialGradient(16,16,0,16,16,16);da.addColorStop(0,"white");da.addColorStop(.49,"#fffffff2");da.addColorStop(1,"#ffffff00");Bl.fillStyle=da;Bl.fillRect(0,0,32,32);const Ii=new Iu(Ol,new Tl({map:new Uu(Qo),size:.147,color:16777215,transparent:!0,opacity:.94,depthWrite:!1}));Ii.frustumCulled=!1;Se.add(Ii);const ta=new le,sr=new Float32Array(Ue.length*2);ta.setAttribute("position",new Ie(sr,3));const Wr=new hf(ta,new aa({color:13035007,transparent:!0,opacity:.47,depthWrite:!1}));Wr.frustumCulled=!1;Se.add(Wr);const P_=Array.from({length:14},()=>{const i=new ee(new Kn(.27,15,6),new nn({color:16768921}));return Se.add(i),i});let Ze=16,vn=.35,pi=0,on=0,Br=0,Ds=100,_l=100,Xe=0,bn=!1,ce=0,Ae=-.135,hn=0,mi=0,Yn=!1,fn={},Uo=0,No=0,qe=[],Nn=!1,Oo=0,Ni=0,Oi=0,ea=!1,vl=0,jn=!1,Bo=!1;const Ls=Ft("#cross"),zo=Ft("#dive");function Vi(){qe=[],Oo=0}Ls.onclick=()=>{if(qe.length){Vi();return}Nn=!1,jn=!0,qe=b_(Gt,ce,qt(Gt.x,Gt.z)<0),qe.length||ei.message("Move past the rocks and try again")};zo.onclick=()=>{Vi(),jn=!0,Nn=!(Nn||bn)};function D_(){const i=qt(Gt.x,Gt.z),t=Un.aboard(),e=!t&&!Un.fishing()&&!ze.inside()&&!ze.near()&&!lr.active()&&!zi.active()&&xe(Gt.x,Gt.z)<.04;document.body.classList.toggle("aboard",t),document.body.classList.toggle("swimming",e&&i<0),Ls.hidden=!e||!qe.length&&ah(Gt.x,Gt.z)>.23,zo.hidden=!e||qe.length>0||!bn&&!Nn&&i>-2.5;const n=qe.length?"Stop":i<0?"To shore":"Swim",r=Nn||bn?"Surface":"Dive";Ls.textContent!==n&&(Ls.textContent=n),zo.textContent!==r&&(zo.textContent=r),Ls.classList.toggle("active",!!qe.length)}const zi=cx(Oe,qs,ei.message,(i,t)=>{ce=i,Ae=t,Yn=!1,mi=hn=0});Ft("#descend").onclick=()=>{lr.reset(),zi.enter(ce,Ae)};const hh={Gem:Cx,KeyRound:Px,ArrowDown:gx,Archive:mx,Shovel:Vx,Mountain:Nx,Check:Mx,Undo2:Xx,Backpack:_x,Ship:Gx,Fish:Ax,Hand:Rx,DoorOpen:Ex,Lightbulb:Lx,Bed:vx,Flame:wx,Layers:Dx,Send:zx,Feather:Tx,Sailboat:Bx,Waves:qx,MapPin:Ix,Sun:Wx,Cloud:bx,CloudRain:yx,CloudLightning:Sx,Snowflake:Hx,Maximize:Fx,Mouse:Ox,SlidersHorizontal:kx,ArrowUp:xx,Moon:Ux},L_=["Clear","Cloudy","Rain","Storm","Snow"],na=Ft("#weatherChoice");function fh(i){pi=i,na.value=String(i),document.querySelectorAll("nav button").forEach((t,e)=>{t.classList.toggle("active",e===i),t.setAttribute("aria-pressed",String(e===i))}),i===3&&(Br=1)}na.onchange=()=>fh(Number(na.value));L_.forEach((i,t)=>{const e=document.createElement("button");e.innerHTML='<i data-lucide="'+["sun","cloud","cloud-rain","cloud-lightning","snowflake"][t]+'"></i>'+i,na.add(new Option(i,t)),e.onclick=()=>fh(t),Ft("nav").append(e)});Ft("nav button").click();Il({icons:hh});const I_=["N","NE","E","SE","S","SW","W","NW"];for(let i=-12;i<=84;i++){const t=document.createElement("span");t.style.left=i*14+"px",i%9===0&&(t.className="major",t.textContent=I_[(i/9+8)%8]),Ft("#ticks").append(t)}function dh(i){Vi(),Nn=!1,Ni=Oi=0,jn=!1,Un.reset(),lr.reset();const[,t,e,n]=os[i];Gt.set(t,Math.max(.49,qt(t,e)+1.75)-xe(t,e),e),ce=!i&&innerWidth<innerHeight?-.31:n,Ae=-.085,mi=hn=0,Ft("#travel").hidden=!0}os.forEach(([i],t)=>{const e=document.createElement("button");e.textContent=i,e.onclick=()=>dh(t),Ft("#travel").append(e)});dh(0);const ia=Ft("#map canvas").getContext("2d");for(let i=0;i<360;i+=2)for(let t=0;t<360;t+=2){const e=(i-180)/2.45,n=(t-180)/2.45,r=qt(e,n),s=new Dt(r<0?2526625:jx(e,n,r));s.multiplyScalar(.68+.27*Wt()+.31*(r-qt(e+1,n))),ia.fillStyle="#"+s.getHexString(),ia.fillRect(i,t,2,2)}ia.fillStyle="#6b2c13";ia.fillRect(154,235,13,11);function pa(i){const t=Ft(i).hidden;Ft("#pack").hidden=Ft("#panel").hidden=Ft("#travel").hidden=!0,Ft(i).hidden=!t}Ft("#settings").onclick=Ft("#time").onclick=()=>pa("#panel");Ft("#bag").onclick=()=>pa("#pack");Ft("#map").onclick=()=>pa("#travel");Ft("#help").onclick=()=>Ft("#panel p").hidden=!Ft("#panel p").hidden;Ft("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Ft("#flock").onclick=()=>{Ds=0,Ft("#panel").hidden=!0};Ft("#meteor").onclick=()=>{Ze=22,_l=0,Ae=.29,Ft("#panel").hidden=!0};const yu=()=>[Math.floor(Ze),Math.floor(Ze%1*60)].map(i=>String(i).padStart(2,"0")).join(":");Ft("#hour").oninput=i=>Ze=+i.target.value;Ft("#wind").oninput=i=>vn=i.target.value/100;let di,rl,Xr;Ft("#sound").oninput=()=>{if(!di){di=new AudioContext;const i=di.createBuffer(1,di.sampleRate*3,di.sampleRate),t=i.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Wt()*2-1;const e=di.createBufferSource();e.buffer=i,e.loop=!0,Xr=di.createBiquadFilter(),rl=di.createGain(),e.connect(Xr).connect(rl).connect(di.destination),e.start()}rl.gain.value=Ft("#sound").value*.003};addEventListener("keydown",i=>{ze.exhibit.active()||(/^(Arrow|Key[WASDC]$|Space$)/.test(i.code)&&(Vi(),jn=!1,Nn=!1),fn[i.code]=!0,i.code==="Space"&&!i.repeat&&(Yn=!0,i.preventDefault()),i.code==="KeyI"&&!i.repeat&&pa("#pack"),i.code==="KeyH"&&!i.repeat&&document.body.classList.toggle("hidden"),i.code==="Escape"&&(Ft("#pack").hidden=Ft("#panel").hidden=Ft("#travel").hidden=!0))});addEventListener("keyup",i=>fn[i.code]=!1);addEventListener("blur",()=>{fn={},Vi(),Ni=Oi=0});function zl(i,t,e,n){let r;i.onpointerdown=o=>{r==null&&(r=o.pointerId,i.setPointerCapture(r),t(o))},i.onpointermove=o=>{r===o.pointerId&&e(o)};function s(){r!=null&&(r=null,n())}i.onlostpointercapture=i.onpointercancel=o=>{r===o.pointerId&&s()},addEventListener("blur",s)}let sl,ol,Jn;Ft("#view").addEventListener("pointerup",i=>{!zi.active()&&!Un.aboard()&&!Un.fishing()&&!ze.inside()&&Jn&&Jn.id===i.pointerId&&Mn(i.clientX-Jn.x,i.clientY-Jn.y)<6&&ei.tap(i.clientX,i.clientY),Jn=null});zl(Ft("#view"),i=>{ea=!0,Jn=Ft("#pack").hidden&&Ft("#travel").hidden&&Ft("#panel").hidden?{x:i.clientX,y:i.clientY,id:i.pointerId}:null,sl=i.clientX,ol=i.clientY,Ft("#pack").hidden=Ft("#travel").hidden=Ft("#panel").hidden=!0},i=>{const t=i.clientX-sl,e=i.clientY-ol;i.pointerType==="touch"?(Ni+=t*.0054,Oi-=e*.0033,vl=Xe,Bo=!1,Jn&&Mn(i.clientX-Jn.x,i.clientY-Jn.y)>6&&(Jn=null)):(ce+=t*.005,Ae=ie(Ae-e*.005,-1.47,1.47)),sl=i.clientX,ol=i.clientY},()=>{ea=!1,vl=Xe});let Gl=0,Vl=0;function bu(i){const t=Ft("#stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,r=Math.max(43,Mn(e,n));[Gl,Vl]=E_(e/r,-n/r),jn=!0,Vi(),Ft("#stick b").style.transform="translate("+38*e/r+"px,"+38*n/r+"px)"}zl(Ft("#stick"),bu,bu,()=>{Gl=Vl=Uo=No=0,Ft("#stick b").style.transform=""});zl(Ft("#jump"),()=>{Yn=fn.Space=!0},()=>{},()=>fn.Space=!1);let qr=0,Is=!1;Ft("#quiet").onclick=()=>{Is=!Is,Ft("#quiet").classList.toggle("active",Is),Ft("#quiet").setAttribute("aria-pressed",Is)};function Eu(i){const t=1-Math.exp(-28*i);(Ni||Oi)&&(ce+=Ni*t,Ae=ie(Ae+Oi*t,-1.47,1.47),Ni*=1-t,Oi*=1-t,Mn(Ni,Oi)<1e-4&&(Ni=Oi=0)),Uo=Ge.damp(Uo,Gl,17,i),No=Ge.damp(No,Vl,17,i),(Un.aboard()||Un.fishing()||lr.active()||zi.active())&&(Vi(),Nn=!1);const e=(s,o)=>+!!(fn[s]||fn[o]),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown")+No,r=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft")+Uo;if(zi.active())zi.move(n,r,ce,i,fn.ShiftLeft?8:4.5),Oe.rotation.set(Ae,-ce,0,"YXZ"),Yn=!1,hn=0;else if(lr.move())Yn=!1,mi=hn=qr=0,bn=!1,Oe.rotation.set(Ae,-ce,0,"YXZ");else if(Un.aboard())Un.move(n,r,ce,i),Yn=!1,mi=hn=qr=0,bn=!1,Oe.rotation.set(Ae,-ce,0,"YXZ"),Ft("#region").textContent="Glasswater Lake";else{const s=(Is||fn.KeyZ?1.2:fn.ShiftLeft||fn.ShiftRight?9:jn?3.85:4.4)*i/Math.max(1,Mn(n,r));let o=Gt.x+(Be(ce)*n+$n(ce)*r)*s,a=Gt.z+(Be(ce)*r-$n(ce)*n)*s;if(qe.length){const m=qe[0].x-Gt.x,h=qe[0].z-Gt.z,p=Mn(m,h),d=Math.atan2(m,-h)-ce;ea||(ce+=ie(Math.atan2(Be(d),$n(d)),-3*i,3*i));const x=Math.min(1,i*4.4/Math.max(.001,p));o=Gt.x+m*x,a=Gt.z+h*x}if(jn&&!ea&&!lr.active()&&!Nn&&(qe.length||Xe-vl>.85&&n>.2)&&(Math.abs(Ae)>.48&&(Bo=!0),(qe.length||Bo)&&(Ae=Ge.damp(Ae,-.12,qe.length?4:2,i)),Math.abs(Ae+.12)<.02&&(Bo=!1)),Mn(o,a)>69){const m=69/Mn(o,a);o*=m,a*=m}for(const[m,h,p]of vi){const d=Mn(o-m,a-h);d<p+.23&&d>0&&(o=m+(o-m)*(p+.23)/d,a=h+(a-h)*(p+.23)/d)}[o,a]=ze.resolve(o,a);const c=xe(Gt.x,Gt.z);c>.04&&c-xe(o,a)>Mn(o-Gt.x,a-Gt.z)*1.15+.008&&Gt.y<=qt(Gt.x,Gt.z)-c+1.82&&!Yn&&(o=Gt.x,a=Gt.z),qr=i>0?Mn(Gt.x-o,Gt.z-a)/i:0,qe.length&&(Mn(o-qe[0].x,a-qe[0].z)<.08&&qe.shift(),Oo=qr<.4?Oo+i:0,Oo>.45&&(Vi(),ei.message("Path blocked · try a different angle"))),Gt.x=o,Gt.z=a;const l=xe(o,a),u=ze.floor(o,a,qt(o,a)-l)+1.72;if(u>-.12&&(Nn=!1),!l&&u<.49&&Gt.y<.75){const m=fn.Space?-5:fn.KeyC?4:jn?Nn?2.6:-4:n&&Math.abs(Ae)>.23?-n*Be(Ae)*5:0;mi=ie(mi+i*m,0,.49-u),Gt.y=Ge.damp(Gt.y,.49-mi,9,i),hn=0}else mi=0,Yn&&!ze.inside()&&!ze.near()&&Gt.y<=u+.12&&(hn=6.7),jn&&!l&&hn===0&&!Yn&&Gt.y-u<.35?Gt.y=Ge.damp(Gt.y,u,19,i):(hn-=19*i,Gt.y+=hn*i),Gt.y<u&&(Gt.y=jn&&!l&&!ze.near()&&hn===0?Math.max(Gt.y,u-.13):u,hn=0);(ze.inside()||ze.near())&&(Gt.y=Math.min(Gt.y,u+.14)),Yn=!1,bn=!l&&Gt.y<0,Oe.rotation.set(Ae,-ce,0,"YXZ"),Ft("#region").textContent=ze.inside()?"Lake Cottage":bn?"Underwater":l>.32?"Pit · "+Math.max(0,qt(o,a)+1.72-Gt.y).toFixed(1)+" m":u<1.4?os[4][0]:os[jr(o,a)][0]}Gi&&D_(),Ft("#ticks").style.transform="translateX("+-((ce/(2*Jo)%1+1)%1)*1008+"px)",Ft("#map span").style.transform="translate(-50%,-50%) rotate("+ce+"rad)",Ft("#map span").style.left=50+Gt.x*.61+"%",Ft("#map span").style.top=50+Gt.z*.61+"%"}let Tu=performance.now(),Au=new H(100,0,0),wu=-1;function Go(i){const t=ie((i-Tu)/1e3,0,.06);if(Tu=i,Xe+=t,Ds+=t,_l+=t,ze.exhibit.active()){Ur.begin(),ze.exhibit.render(Tn,Se),Ur.finish(),requestAnimationFrame(Go);return}if(zi.active()){Eu(t),Ur.begin(),zi.render(Tn,Xe,t),Ur.finish(),Xr&&(Xr.frequency.value=180),requestAnimationFrame(Go);return}ze.update(Xe,t),Eu(t),ch.value=Xe,w_(),Ft("#cycle").checked&&(Ze=(Ze+t*.12)%24),Ft("#hour").value=Ze,Ft("#time span").textContent=yu();const e=Ze>=6&&Ze<18?"sun":"moon";Ft("#time svg").getAttribute("data-lucide")!==e&&(Ft("#time svg").setAttribute("data-lucide",e),Il({icons:hh})),document.querySelectorAll("output").forEach((c,l)=>c.value=[yu(),Math.round(vn*100)+"%",Ft("#sound").value+"%"][l]),on=Ge.damp(on,[0,.46,.72,.9,.46][pi],6,t),pi===3&&Wt()<t*.27&&(Br=1),Br=Math.max(0,Br-t*4);const n=ie((Be((Ze-6)*Jo/12)+.14)*2.4),r=Math.exp(-(((Math.abs(Ze-12)-5.8)*1.25)**2)),s=n*(1-on*.73),o=(Ze-12)*Jo/12,a=Li.material.uniforms.sun.value;if(a.set(Be(o),Math.abs($n(o))+.18,.38).normalize(),An.position.copy(Gt).addScaledVector(a,104),An.target.position.copy(Gt),An.color.set(16766109).lerp(new Dt(16742195),r),An.intensity=.18+n*2.65*(1-on)+Br*2,xl.intensity=.38+s*.94+Br*2,xl.color.set(8625657).lerp(new Dt(11979245),n),zs.set(1055810).lerp(new Dt(4547707),n).lerp(new Dt(3684684),on),Ko.set(2504025).lerp(new Dt(16767922),n).lerp(new Dt(16750183),r).lerp(new Dt(7436423),on),Se.fog.color.copy(Ko),Se.fog.density=.009+on*.021,bn&&(zs.set(554634),Se.fog.color.copy(zs),Se.fog.density=.087),Li.visible=!bn,Li.position.copy(Gt),Li.material.uniforms.night.value=1-n,Li.material.uniforms.cloudOffset.value+=t*(7e-5+vn*51e-5),Li.material.uniforms.cover.value=on,R_.forEach((c,l)=>{c.visible=ze.burning();const u=(Xe*.18+l/9)%1;c.position.set(-6.26+u*u*vn*9,8.4+4*u,24.29),c.scale.setScalar(.25+u*.69),c.material.opacity=(.13+.19*n)*(1-u)}),Hr.position.set(Gt.x+Be(ce)*37+$n(ce)*(Ds*3-18),Gt.y+9,Gt.z-$n(ce)*37+Be(ce)*(Ds*3-18)),Hr.rotation.y=-ce,Hr.visible=Ds<20,Hr.children.forEach((c,l)=>c.children.forEach((u,m)=>u.rotation.z=(m?1:-1)*(.25+.6*Be(Xe*5+l)))),P_.forEach((c,l)=>{const u=_l-l*.39;c.visible=u>0&&u<1.9,c.position.set(Gt.x+Be(ce)*58+$n(ce)*(u*24-35+l%4*12),Gt.y+51-25*u,Gt.z-$n(ce)*58+Be(ce)*(u*24-35+l%4*12)),c.rotation.set(0,-ce,.76,"YXZ")}),Ii.visible=pi===4&&!bn&&!ze.inside(),Wr.visible=(pi===2||pi===3)&&!bn&&!ze.inside(),Ii.visible||Wr.visible){Wr.position.copy(Gt),Ii.position.copy(Gt);const c=pi===3;ta.setDrawRange(0,Math.floor(Ue.length/3*(c?1:.73))*2),Wr.material.opacity=c?.61:.47;for(let l=0;l<Ue.length;l+=3)Ue[l]+=t*(Ii.visible?vn*2+.52*Be(l+Xe*1.8):vn*8+(c?5:0)),Ue[l]>16&&(Ue[l]-=32),Ue[l]<-16&&(Ue[l]+=32),Ue[l+1]-=t*(Ii.visible?1.25+l%7*.18:c?24:17),Ue[l+1]<-16&&(Ue[l+1]+=32),sr[l*2]=Ue[l],sr[l*2+1]=Ue[l+1],sr[l*2+2]=Ue[l+2],sr[l*2+3]=Ue[l]-.23*vn-(c?.15:0),sr[l*2+4]=Ue[l+1]+(c?.63:.45),sr[l*2+5]=Ue[l+2];Ii.visible?Ol.attributes.position.needsUpdate=!0:ta.attributes.position.needsUpdate=!0}Xr&&(Xr.frequency.value=bn?150:420+vn*300+on*1800+100*Be(Xe)),(Au.distanceTo(Gt)>8||Math.abs(wu-Ze)>.12)&&(Au.copy(Gt),wu=Ze,Tn.shadowMap.needsUpdate=!0),ei.update(Xe,t,vn+on*.5),A_(Xe,t,vn+on*.5,pi,Ze,qr),uh(Xe,vn+on*.5,n,on,t,qr,Ze,pi,Un.hull()),T_(Xe,vn+on*.5,s+.13,a),Ur.begin(),Tn.render(Se,Oe),Ur.finish(),requestAnimationFrame(Go)}requestAnimationFrame(i=>{Go(i),requestAnimationFrame(()=>window.dispatchEvent(new Event("wildreach-ready")))});
