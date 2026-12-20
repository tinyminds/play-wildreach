const Rn="srgb",Ts="srgb-linear",Ma="linear",de="srgb";const zc="300 es";function _h(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vh(){const i=ya("canvas");return i.style.display="block",i}const Gc={};function Sa(...i){const t="THREE."+i.shift();console.log(t,...i)}function Mf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Mf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Mf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ba(...i){const t=i.join(" ");t in Gc||(Gc[t]=!0,Zt(...i))}function Mh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const yh={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kc=1234567;const ro=Math.PI/180,fo=180/Math.PI;function vi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Sh(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function bh(i,t,e){return i!==t?(e-i)/(t-i):0}function so(i,t,e){return(1-e)*i+e*t}function wh(i,t,e,n){return so(i,t,1-Math.exp(-e*n))}function Eh(i,t=1){return t-Math.abs(ic(i,t*2)-t)}function Th(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ah(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ch(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rh(i,t){return i+Math.random()*(t-i)}function Ph(i){return i*(.5-Math.random())}function Dh(i){i!==void 0&&(kc=i);let t=kc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lh(i){return i*ro}function Ih(i){return i*fo}function Fh(i){return(i&i-1)===0&&i!==0}function Uh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Oh(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),f=o((t-n)/2),m=s((n-t)/2),p=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*m,a*l);break;case"YXY":i.set(c*m,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*m,a*u,a*l);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const me={DEG2RAD:ro,RAD2DEG:fo,generateUUID:vi,clamp:se,euclideanModulo:ic,mapLinear:Sh,inverseLerp:bh,lerp:so,damp:wh,pingpong:Eh,smoothstep:Th,smootherstep:Ah,randInt:Ch,randFloat:Rh,randFloatSpread:Ph,seededRandom:Dh,degToRad:Lh,radToDeg:Ih,isPowerOfTwo:Fh,ceilPowerOfTwo:Uh,floorPowerOfTwo:Nh,setQuaternionFromProperEuler:Oh,normalize:pe,denormalize:ii};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],m=s[o+1],p=s[o+2],x=s[o+3];if(h!==x||c!==f||l!==m||u!==p){let d=c*f+l*m+u*p+h*x;d<0&&(f=-f,m=-m,p=-p,x=-x,d=-d);let g=1-a;if(d<.9995){const _=Math.acos(d),y=Math.sin(_);g=Math.sin(g*_)/y,a=Math.sin(a*_)/y,c=c*g+f*a,l=l*g+m*a,u=u*g+p*a,h=h*g+x*a}else{c=c*g+f*a,l=l*g+m*a,u=u*g+p*a,h=h*g+x*a;const _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],m=s[o+2],p=s[o+3];return t[e]=a*p+u*h+c*m-l*f,t[e+1]=c*p+u*f+l*h-a*m,t[e+2]=l*p+u*m+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),m=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h-f*m*p;break;case"YXZ":this._x=f*u*h+l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h+f*m*p;break;case"ZXY":this._x=f*u*h-l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h-f*m*p;break;case"ZYX":this._x=f*u*h-l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h+f*m*p;break;case"YZX":this._x=f*u*h+l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h-f*m*p;break;case"XZY":this._x=f*u*h-l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h+f*m*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,e=0,n=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tl=new X,Vc=new dr;class Qt{constructor(t,e,n,r,s,o,a,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],m=n[5],p=n[8],x=r[0],d=r[3],g=r[6],_=r[1],y=r[4],v=r[7],T=r[2],A=r[5],C=r[8];return s[0]=o*x+a*_+c*T,s[3]=o*d+a*y+c*A,s[6]=o*g+a*v+c*C,s[1]=l*x+u*_+h*T,s[4]=l*d+u*y+h*A,s[7]=l*g+u*v+h*C,s[2]=f*x+m*_+p*T,s[5]=f*d+m*y+p*A,s[8]=f*g+m*v+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*s,m=l*s-o*c,p=e*h+n*f+r*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=h*x,t[1]=(r*l-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=f*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(el.makeScale(t,e)),this}rotate(t){return this.premultiply(el.makeRotation(-t)),this}translate(t,e){return this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const el=new Qt,Hc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bh(){const i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===de&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ba("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ba("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:Ma,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Hc,fromXYZ:Wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}const ae=Bh();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vr;class zh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vr===void 0&&(Vr=ya("canvas")),Vr.width=t.width,Vr.height=t.height;const r=Vr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ya("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Oi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gh=0;class rc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(nl(r[o].image)):s.push(nl(r[o]))}else s=nl(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let kh=0;const il=new X;class nn extends Ls{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,l=nn.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=vi(),this.name="",this.source=new rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=300;nn.DEFAULT_ANISOTROPY=1;class Ue{constructor(t=0,e=0,n=0,r=1){Ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],p=c[9],x=c[2],d=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+d)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(m+1)/2,T=(g+1)/2,A=(u+f)/4,C=(h+x)/4,S=(p+d)/4;return y>v&&y>T?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=A/n,s=C/n):v>T?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=S/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=C/s,r=S/s),this.set(n,r,s,e),this}let _=Math.sqrt((d-p)*(d-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(d-p)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vh extends Ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];const r={width:t,height:e,depth:n.depth},s=new nn(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new rc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Vh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yf extends nn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hh extends nn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class le{constructor(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d)}set(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=m,g[7]=p,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,r=1/Hr.setFromMatrixColumn(t,0).length(),s=1/Hr.setFromMatrixColumn(t,1).length(),o=1/Hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,m=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,m=c*h,p=l*u,x=l*h;e[0]=f+x*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,m=c*h,p=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,m=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=p*l-m,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=p*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*h+p,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=m*h-p,e[2]=p*h-m,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wh,t,Xh)}lookAt(t,e,n){const r=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ki.crossVectors(n,Sn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ki.crossVectors(n,Sn)),ki.normalize(),bo.crossVectors(Sn,ki),r[0]=ki.x,r[4]=bo.x,r[8]=Sn.x,r[1]=ki.y,r[5]=bo.y,r[9]=Sn.y,r[2]=ki.z,r[6]=bo.z,r[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],m=n[13],p=n[2],x=n[6],d=n[10],g=n[14],_=n[3],y=n[7],v=n[11],T=n[15],A=r[0],C=r[4],S=r[8],E=r[12],B=r[1],R=r[5],k=r[9],N=r[13],H=r[2],G=r[6],L=r[10],U=r[14],nt=r[3],W=r[7],$=r[11],it=r[15];return s[0]=o*A+a*B+c*H+l*nt,s[4]=o*C+a*R+c*G+l*W,s[8]=o*S+a*k+c*L+l*$,s[12]=o*E+a*N+c*U+l*it,s[1]=u*A+h*B+f*H+m*nt,s[5]=u*C+h*R+f*G+m*W,s[9]=u*S+h*k+f*L+m*$,s[13]=u*E+h*N+f*U+m*it,s[2]=p*A+x*B+d*H+g*nt,s[6]=p*C+x*R+d*G+g*W,s[10]=p*S+x*k+d*L+g*$,s[14]=p*E+x*N+d*U+g*it,s[3]=_*A+y*B+v*H+T*nt,s[7]=_*C+y*R+v*G+T*W,s[11]=_*S+y*k+v*L+T*$,s[15]=_*E+y*N+v*U+T*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],m=t[14],p=t[3],x=t[7],d=t[11],g=t[15],_=c*m-l*f,y=a*m-l*h,v=a*f-c*h,T=o*m-l*u,A=o*f-c*u,C=o*h-a*u;return e*(x*_-d*y+g*v)-n*(p*_-d*T+g*A)+r*(p*y-x*T+g*C)-s*(p*v-x*A+d*C)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],m=t[11],p=t[12],x=t[13],d=t[14],g=t[15],_=e*a-n*o,y=e*c-r*o,v=e*l-s*o,T=n*c-r*a,A=n*l-s*a,C=r*l-s*c,S=u*x-h*p,E=u*d-f*p,B=u*g-m*p,R=h*d-f*x,k=h*g-m*x,N=f*g-m*d,H=_*N-y*k+v*R+T*B-A*E+C*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/H;return t[0]=(a*N-c*k+l*R)*G,t[1]=(r*k-n*N-s*R)*G,t[2]=(x*C-d*A+g*T)*G,t[3]=(f*A-h*C-m*T)*G,t[4]=(c*B-o*N-l*E)*G,t[5]=(e*N-r*B+s*E)*G,t[6]=(d*v-p*C-g*y)*G,t[7]=(u*C-f*v+m*y)*G,t[8]=(o*k-a*B+l*S)*G,t[9]=(n*B-e*k-s*S)*G,t[10]=(p*A-x*v+g*_)*G,t[11]=(h*v-u*A-m*_)*G,t[12]=(a*E-o*R-c*S)*G,t[13]=(e*R-n*E+r*S)*G,t[14]=(x*y-p*T-d*_)*G,t[15]=(u*T-h*y+f*_)*G,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,f=s*l,m=s*u,p=s*h,x=o*u,d=o*h,g=a*h,_=c*l,y=c*u,v=c*h,T=n.x,A=n.y,C=n.z;return r[0]=(1-(x+g))*T,r[1]=(m+v)*T,r[2]=(p-y)*T,r[3]=0,r[4]=(m-v)*A,r[5]=(1-(f+g))*A,r[6]=(d+_)*A,r[7]=0,r[8]=(p+y)*C,r[9]=(d-_)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Hr.set(r[0],r[1],r[2]).length();const a=Hr.set(r[4],r[5],r[6]).length(),c=Hr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),jn.copy(this);const l=1/o,u=1/a,h=1/c;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2*s/(e-t),h=2*s/(n-r),f=(e+t)/(e-t),m=(n+r)/(n-r);let p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===2e3)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===2001)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-r),f=-(e+t)/(e-t),m=-(n+r)/(n-r);let p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===2e3)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===2001)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Hr=new X,jn=new le,Wh=new X(0,0,0),Xh=new X(1,1,1),ki=new X,bo=new X,Sn=new X,Xc=new le,qc=new dr;class si{constructor(t=0,e=0,n=0,r=si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qc.setFromEuler(this),this.setFromQuaternion(qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";let sc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qh=0;const Yc=new X,Wr=new dr,Ti=new le,wo=new X,Us=new X,Yh=new X,$h=new dr,$c=new X(1,0,0),Zc=new X(0,1,0),jc=new X(0,0,1),Jc={type:"added"},Zh={type:"removed"},Xr={type:"childadded",child:null},rl={type:"childremoved",child:null};class fe extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new X,e=new si,n=new dr,r=new X(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new le},normalMatrix:{value:new Qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis(jc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis(jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wo.copy(t):wo.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Us,wo,this.up):Ti.lookAt(wo,Us,this.up),this.quaternion.setFromRotationMatrix(Ti),r&&(Ti.extractRotation(r.matrixWorld),Wr.setFromRotationMatrix(Ti),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zh),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,Yh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,$h,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}fe.DEFAULT_UP=new X(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ve extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jh={type:"move"};class sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const d=e.getJointPose(x,n),g=this._getHandJoint(l,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,p=.005;l.inputState.pinching&&f>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jh)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ae.workingColorSpace){if(t=ic(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ol(o,s,t+1/3),this.g=ol(o,s,t),this.b=ol(o,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=Rn){function n(s){s!==void 0&&parseFloat(s)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){const n=Sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return ae.workingToColorSpace(tn.copy(this),t),Math.round(se(tn.r*255,0,255))*65536+Math.round(se(tn.g*255,0,255))*256+Math.round(se(tn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(tn.copy(this),e);const n=tn.r,r=tn.g,s=tn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Rn){ae.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,r=tn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Eo);const n=so(Vi.h,Eo.h,e),r=so(Vi.s,Eo.s,e),s=so(Vi.l,Eo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Lt;Lt.NAMES=Sf;class ka{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new ka(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class oc extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Jn=new X,Ai=new X,al=new X,Ci=new X,qr=new X,Yr=new X,Kc=new X,ll=new X,cl=new X,ul=new X,fl=new Ue,hl=new Ue,dl=new Ue;class Gn{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Jn.subVectors(t,e),r.cross(Jn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Jn.subVectors(r,e),Ai.subVectors(n,e),al.subVectors(t,e);const o=Jn.dot(Jn),a=Jn.dot(Ai),c=Jn.dot(al),l=Ai.dot(Ai),u=Ai.dot(al),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(l*c-a*u)*f,p=(o*u-a*c)*f;return s.set(1-m-p,p,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(a,Ci.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return fl.setScalar(0),hl.setScalar(0),dl.setScalar(0),fl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(fl,s.x),o.addScaledVector(hl,s.y),o.addScaledVector(dl,s.z),o}static isFrontFacing(t,e,n,r){return Jn.subVectors(n,e),Ai.subVectors(t,e),Jn.cross(Ai).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Jn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;qr.subVectors(r,n),Yr.subVectors(s,n),ll.subVectors(t,n);const c=qr.dot(ll),l=Yr.dot(ll);if(c<=0&&l<=0)return e.copy(n);cl.subVectors(t,r);const u=qr.dot(cl),h=Yr.dot(cl);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(qr,o);ul.subVectors(t,s);const m=qr.dot(ul),p=Yr.dot(ul);if(p>=0&&m<=p)return e.copy(s);const x=m*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Yr,a);const d=u*p-m*h;if(d<=0&&h-u>=0&&m-p>=0)return Kc.subVectors(s,r),a=(h-u)/(h-u+(m-p)),e.copy(r).addScaledVector(Kc,a);const g=1/(d+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class pr{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Ao.subVectors(this.max,Ns),$r.subVectors(t.a,Ns),Zr.subVectors(t.b,Ns),jr.subVectors(t.c,Ns),Hi.subVectors(Zr,$r),Wi.subVectors(jr,Zr),_r.subVectors($r,jr);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-_r.z,_r.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,_r.z,0,-_r.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-_r.y,_r.x,0];return!pl(e,$r,Zr,jr,Ao)||(e=[1,0,0,0,1,0,0,0,1],!pl(e,$r,Zr,jr,Ao))?!1:(Co.crossVectors(Hi,Wi),e=[Co.x,Co.y,Co.z],pl(e,$r,Zr,jr,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ri=[new X,new X,new X,new X,new X,new X,new X,new X],Kn=new X,To=new pr,$r=new X,Zr=new X,jr=new X,Hi=new X,Wi=new X,_r=new X,Ns=new X,Ao=new X,Co=new X,vr=new X;function pl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){vr.fromArray(i,s);const a=r.x*Math.abs(vr.x)+r.y*Math.abs(vr.y)+r.z*Math.abs(vr.z),c=t.dot(vr),l=e.dot(vr),u=n.dot(vr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Ge=new X,Ro=new bt;let Jh=0;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),r=pe(r,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class bf extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wf extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Kh=new pr,Os=new X,ml=new X;class zr{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kh.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Os,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(ml)),this.expandByPoint(Os.copy(t.center).sub(ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Qh=0;const In=new le,gl=new fe,Jr=new X,bn=new pr,Bs=new pr,Ye=new X;class re extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_h(t)?wf:bf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return gl.lookAt(t),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(bn.min,Bs.min),bn.expandByPoint(Ye),Ye.addVectors(bn.max,Bs.max),bn.expandByPoint(Ye)):(bn.expandByPoint(Bs.min),bn.expandByPoint(Bs.max))}bn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ye.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ye));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ye.fromBufferAttribute(a,l),c&&(Jr.fromBufferAttribute(t,l),Ye.add(Jr)),r=Math.max(r,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new X,c[S]=new X;const l=new X,u=new X,h=new X,f=new bt,m=new bt,p=new bt,x=new X,d=new X;function g(S,E,B){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,B),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,E),p.fromBufferAttribute(s,B),u.sub(l),h.sub(l),m.sub(f),p.sub(f);const R=1/(m.x*p.y-p.x*m.y);isFinite(R)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-m.y).multiplyScalar(R),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-p.x).multiplyScalar(R),a[S].add(x),a[E].add(x),a[B].add(x),c[S].add(d),c[E].add(d),c[B].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let S=0,E=_.length;S<E;++S){const B=_[S],R=B.start,k=B.count;for(let N=R,H=R+k;N<H;N+=3)g(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new X,v=new X,T=new X,A=new X;function C(S){T.fromBufferAttribute(r,S),A.copy(T);const E=a[S];y.copy(E),y.sub(T.multiplyScalar(T.dot(E))).normalize(),v.crossVectors(A,E);const R=v.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,R)}for(let S=0,E=_.length;S<E;++S){const B=_[S],R=B.start,k=B.count;for(let N=R,H=R+k;N<H;N+=3)C(t.getX(N+0)),C(t.getX(N+1)),C(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new X,s=new X,o=new X,a=new X,c=new X,l=new X,u=new X,h=new X;if(t)for(let f=0,m=t.count;f<m;f+=3){const p=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let m=0,p=0;for(let x=0,d=c.length;x<d;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[m++]}return new Pe(f,u,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class td{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new X;class wa{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ii(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),r=pe(r,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let ed=0;class Bi extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ef extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Kr;const zs=new X,Qr=new X,ts=new X,es=new bt,Gs=new bt,Tf=new le,Po=new X,ks=new X,Do=new X,Qc=new bt,xl=new bt,tu=new bt;class nd extends fe{constructor(t=new Ef){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new td(e,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new wa(n,3,0,!1)),Kr.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=Kr,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),Tf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-ts.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Lo(Po.set(-.5,-.5,0),ts,o,Qr,r,s),Lo(ks.set(.5,-.5,0),ts,o,Qr,r,s),Lo(Do.set(.5,.5,0),ts,o,Qr,r,s),Qc.set(0,0),xl.set(1,0),tu.set(1,1);let a=t.ray.intersectTriangle(Po,ks,Do,!1,zs);if(a===null&&(Lo(ks.set(-.5,.5,0),ts,o,Qr,r,s),xl.set(0,1),a=t.ray.intersectTriangle(Po,Do,ks,!1,zs),a===null))return;const c=t.ray.origin.distanceTo(zs);c<t.near||c>t.far||e.push({distance:c,point:zs.clone(),uv:Gn.getInterpolation(zs,Po,ks,Do,Qc,xl,tu,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Lo(i,t,e,n,r,s){es.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Gs.x=s*es.x-r*es.y,Gs.y=r*es.x+s*es.y):Gs.copy(es),i.copy(t),i.x+=Gs.x,i.y+=Gs.y,i.applyMatrix4(Tf)}const Pi=new X,_l=new X,Io=new X,Xi=new X,vl=new X,Fo=new X,Ml=new X;class Va{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){_l.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(_l);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Xi.dot(this.direction),c=-Xi.dot(Io),l=Xi.lengthSq(),u=Math.abs(1-o*o);let h,f,m,p;if(u>0)if(h=o*c-a,f=o*a-c,p=s*u,h>=0)if(f>=-p)if(f<=p){const x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(_l).addScaledVector(Io,f),m}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const n=Pi.dot(this.direction),r=Pi.dot(Pi)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,r,s){vl.subVectors(e,t),Fo.subVectors(n,t),Ml.crossVectors(vl,Fo);let o=this.direction.dot(Ml),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,t);const c=a*this.direction.dot(Fo.crossVectors(Xi,Fo));if(c<0)return null;const l=a*this.direction.dot(vl.cross(Xi));if(l<0||c+l>o)return null;const u=-a*Xi.dot(Ml);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const eu=new le,Mr=new Va,Uo=new zr,nu=new X,No=new X,Oo=new X,Bo=new X,yl=new X,zo=new X,iu=new X,Go=new X;class jt extends fe{constructor(t=new re,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){zo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(yl.fromBufferAttribute(h,t),o?zo.addScaledVector(yl,u):zo.addScaledVector(yl.sub(e),u))}e.add(zo)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Mr.copy(t.ray).recast(t.near),!(Uo.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Uo,nu)===null||Mr.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(s).invert(),Mr.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const d=f[p],g=o[d.materialIndex],_=Math.max(d.start,m.start),y=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,T=y;v<T;v+=3){const A=a.getX(v),C=a.getX(v+1),S=a.getX(v+2);r=ko(this,g,t,n,l,u,h,A,C,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let d=p,g=x;d<g;d+=3){const _=a.getX(d),y=a.getX(d+1),v=a.getX(d+2);r=ko(this,o,t,n,l,u,h,_,y,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const d=f[p],g=o[d.materialIndex],_=Math.max(d.start,m.start),y=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,T=y;v<T;v+=3){const A=v,C=v+1,S=v+2;r=ko(this,g,t,n,l,u,h,A,C,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let d=p,g=x;d<g;d+=3){const _=d,y=d+1,v=d+2;r=ko(this,o,t,n,l,u,h,_,y,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function id(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Go);return l<e.near||l>e.far?null:{distance:l,point:Go.clone(),object:i}}function ko(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,Oo),i.getVertexPosition(l,Bo);const u=id(i,t,e,n,No,Oo,Bo,iu);if(u){const h=new X;Gn.getBarycoord(iu,No,Oo,Bo,h),r&&(u.uv=Gn.getInterpolatedAttribute(r,a,c,l,h,new bt)),s&&(u.uv1=Gn.getInterpolatedAttribute(s,a,c,l,h,new bt)),o&&(u.normal=Gn.getInterpolatedAttribute(o,a,c,l,h,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new X,materialIndex:0};Gn.getNormal(No,Oo,Bo,f.normal),u.face=f,u.barycoord=h}return u}class rd extends fe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Is extends nn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=1003,u=1003,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ru extends Pe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new le,su=new le,Vo=[],ou=new pr,sd=new le,Vs=new jt,Hs=new zr;class mr extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ru(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,sd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),ou.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(ou)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Hs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ns),su.multiplyMatrices(n,ns),Vs.matrixWorld=su,Vs.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){const c=Vo[o];c.instanceId=s,c.object=this,e.push(c)}Vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ru(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Sl=new X,od=new X,ad=new Qt;class Qi{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Sl.subVectors(n,e).cross(od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ad.getNormalMatrix(t),r=this.coplanarPoint(Sl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yr=new zr,ld=new bt(.5,.5),Ho=new X;class Ha{constructor(t=new Qi,e=new Qi,n=new Qi,r=new Qi,s=new Qi,o=new Qi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],m=s[7],p=s[8],x=s[9],d=s[10],g=s[11],_=s[12],y=s[13],v=s[14],T=s[15];if(r[0].setComponents(l-o,m-u,g-p,T-_).normalize(),r[1].setComponents(l+o,m+u,g+p,T+_).normalize(),r[2].setComponents(l+a,m+h,g+x,T+y).normalize(),r[3].setComponents(l-a,m-h,g-x,T-y).normalize(),n)r[4].setComponents(c,f,d,v).normalize(),r[5].setComponents(l-c,m-f,g-d,T-v).normalize();else if(r[4].setComponents(l-c,m-f,g-d,T-v).normalize(),e===2e3)r[5].setComponents(l+c,m+f,g+d,T+v).normalize();else if(e===2001)r[5].setComponents(c,f,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(t){yr.center.set(0,0,0);const e=ld.distanceTo(t.center);return yr.radius=.7071067811865476+e,yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Ho.x=r.normal.x>0?t.max.x:t.min.x,Ho.y=r.normal.y>0?t.max.y:t.min.y,Ho.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vo extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ea=new X,Ta=new X,au=new le,Ws=new Va,Wo=new zr,bl=new X,lu=new X;class Wa extends fe{constructor(t=new re,e=new vo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Ea.fromBufferAttribute(e,r-1),Ta.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Ea.distanceTo(Ta);t.setAttribute("lineDistance",new Yt(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Wo.radius+=s,t.ray.intersectsSphere(Wo)===!1)return;au.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(au);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=m,d=p-1;x<d;x+=l){const g=u.getX(x),_=u.getX(x+1),y=Xo(this,t,Ws,c,g,_,x);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(p-1),d=u.getX(m),g=Xo(this,t,Ws,c,x,d,p-1);g&&e.push(g)}}else{const m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=m,d=p-1;x<d;x+=l){const g=Xo(this,t,Ws,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Xo(this,t,Ws,c,p-1,m,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Xo(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Ea.fromBufferAttribute(a,r),Ta.fromBufferAttribute(a,s),e.distanceSqToSegment(Ea,Ta,bl,lu)>n)return;bl.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(bl);if(!(l<t.near||l>t.far))return{distance:l,point:lu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const cu=new X,uu=new X;class cd extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)cu.fromBufferAttribute(e,r),uu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+cu.distanceTo(uu);t.setAttribute("lineDistance",new Yt(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ac extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fu=new le,Hl=new Va,qo=new zr,Yo=new X;class Af extends fe{constructor(t=new re,e=new ac){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),qo.radius+=s,t.ray.intersectsSphere(qo)===!1)return;fu.copy(r).invert(),Hl.copy(t.ray).applyMatrix4(fu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=f,x=m;p<x;p++){const d=l.getX(p);Yo.fromBufferAttribute(h,d),hu(Yo,d,c,r,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let p=f,x=m;p<x;p++)Yo.fromBufferAttribute(h,p),hu(Yo,p,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function hu(i,t,e,n,r,s,o){const a=Hl.distanceSqToPoint(i);if(a<e){const c=new X;Hl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Cf extends nn{constructor(t=[],e=301,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lc extends nn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class As extends nn{constructor(t,e,n=1014,r,s,o,a=1003,c=1003,l,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ud extends As{constructor(t,e=1014,n=301,r,s,o=1003,a=1003,c,l=1026){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Rf extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class un extends re{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,m=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,r,o,2),p("x","z","y",1,-1,t,n,-e,r,o,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function p(x,d,g,_,y,v,T,A,C,S,E){const B=v/C,R=T/S,k=v/2,N=T/2,H=A/2,G=C+1,L=S+1;let U=0,nt=0;const W=new X;for(let $=0;$<L;$++){const it=$*R-N;for(let z=0;z<G;z++){const j=z*B-k;W[x]=j*_,W[d]=it*y,W[g]=H,l.push(W.x,W.y,W.z),W[x]=0,W[d]=0,W[g]=A>0?1:-1,u.push(W.x,W.y,W.z),h.push(z/C),h.push(1-$/S),U+=1}}for(let $=0;$<S;$++)for(let it=0;it<C;it++){const z=f+it+G*$,j=f+it+G*($+1),F=f+(it+1)+G*($+1),q=f+(it+1)+G*$;c.push(z,j,q),c.push(j,F,q),nt+=6}a.addGroup(m,nt,E),m+=nt,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class cc extends re{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,m=2*h+f,p=n*2+s,x=r+1,d=new X,g=new X;for(let _=0;_<=p;_++){let y=0,v=0,T=0,A=0;if(_<=n){const E=_/n,B=E*Math.PI/2;v=-u-t*Math.cos(B),T=t*Math.sin(B),A=-t*Math.cos(B),y=E*h}else if(_<=n+s){const E=(_-n)/s;v=-u+E*e,T=t,A=0,y=h+E*f}else{const E=(_-n-s)/n,B=E*Math.PI/2;v=u+t*Math.sin(B),T=t*Math.cos(B),A=t*Math.sin(B),y=h+f+E*h}const C=Math.max(0,Math.min(1,y/m));let S=0;_===0?S=.5/r:_===p&&(S=-.5/r);for(let E=0;E<=r;E++){const B=E/r,R=B*Math.PI*2,k=Math.sin(R),N=Math.cos(R);g.x=-T*N,g.y=v,g.z=T*k,a.push(g.x,g.y,g.z),d.set(-T*N,A,T*k),d.normalize(),c.push(d.x,d.y,d.z),l.push(B+S,C)}if(_>0){const E=(_-1)*x;for(let B=0;B<r;B++){const R=E+B,k=E+B+1,N=_*x+B,H=_*x+B+1;o.push(R,k,N),o.push(k,H,N)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ye extends re{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let p=0;const x=[],d=n/2;let g=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function _(){const v=new X,T=new X;let A=0;const C=(e-t)/n;for(let S=0;S<=s;S++){const E=[],B=S/s,R=B*(e-t)+t;for(let k=0;k<=r;k++){const N=k/r,H=N*c+a,G=Math.sin(H),L=Math.cos(H);T.x=R*G,T.y=-B*n+d,T.z=R*L,h.push(T.x,T.y,T.z),v.set(G,C,L).normalize(),f.push(v.x,v.y,v.z),m.push(N,1-B),E.push(p++)}x.push(E)}for(let S=0;S<r;S++)for(let E=0;E<s;E++){const B=x[E][S],R=x[E+1][S],k=x[E+1][S+1],N=x[E][S+1];(t>0||E!==0)&&(u.push(B,R,N),A+=3),(e>0||E!==s-1)&&(u.push(R,k,N),A+=3)}l.addGroup(g,A,0),g+=A}function y(v){const T=p,A=new bt,C=new X;let S=0;const E=v===!0?t:e,B=v===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,d*B,0),f.push(0,B,0),m.push(.5,.5),p++;const R=p;for(let k=0;k<=r;k++){const H=k/r*c+a,G=Math.cos(H),L=Math.sin(H);C.x=E*L,C.y=d*B,C.z=E*G,h.push(C.x,C.y,C.z),f.push(0,B,0),A.x=G*.5+.5,A.y=L*.5*B+.5,m.push(A.x,A.y),p++}for(let k=0;k<r;k++){const N=T+k,H=R+k;v===!0?u.push(H,H+1,N):u.push(H+1,H,N),S+=3}l.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Si extends ye{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Si(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mo extends re{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new X,v=new X,T=new X;for(let A=0;A<e.length;A+=3)m(e[A+0],y),m(e[A+1],v),m(e[A+2],T),c(y,v,T,_)}function c(_,y,v,T){const A=T+1,C=[];for(let S=0;S<=A;S++){C[S]=[];const E=_.clone().lerp(v,S/A),B=y.clone().lerp(v,S/A),R=A-S;for(let k=0;k<=R;k++)k===0&&S===A?C[S][k]=E:C[S][k]=E.clone().lerp(B,k/R)}for(let S=0;S<A;S++)for(let E=0;E<2*(A-S)-1;E++){const B=Math.floor(E/2);E%2===0?(f(C[S][B+1]),f(C[S+1][B]),f(C[S][B])):(f(C[S][B+1]),f(C[S+1][B+1]),f(C[S+1][B]))}}function l(_){const y=new X;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function u(){const _=new X;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];const v=d(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(v,1-T)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){const y=o[_+0],v=o[_+2],T=o[_+4],A=Math.max(y,v,T),C=Math.min(y,v,T);A>.9&&C<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function m(_,y){const v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){const _=new X,y=new X,v=new X,T=new X,A=new bt,C=new bt,S=new bt;for(let E=0,B=0;E<s.length;E+=9,B+=6){_.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),v.set(s[E+6],s[E+7],s[E+8]),A.set(o[B+0],o[B+1]),C.set(o[B+2],o[B+3]),S.set(o[B+4],o[B+5]),T.copy(_).add(y).add(v).divideScalar(3);const R=d(T);x(A,B+0,_,R),x(C,B+2,y,R),x(S,B+4,v,R)}}function x(_,y,v,T){T<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=T/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.vertices,t.indices,t.radius,t.detail)}}class Xa extends Mo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xa(t.radius,t.detail)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new bt:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new X,r=[],s=[],o=[],a=new X,c=new le;for(let m=0;m<=t;m++){const p=m/t;r[m]=this.getTangentAt(p,new X)}s[0]=new X,o[0]=new X;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(se(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,p))}o[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(se(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(m=-m);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],m*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class uc extends bi{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*u-m*h+this.aX,l=f*h+m*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class fd extends uc{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function fc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,m*=u,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const $o=new X,wl=new fc,El=new fc,Tl=new fc;class hc extends bi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new X){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:($o.subVectors(r[0],r[1]).add(r[0]),l=$o);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:($o.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$o),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),p<1e-4&&(p=x),d<1e-4&&(d=x),wl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,d),El.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,d),Tl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,d)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),El.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Tl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(wl.calc(c),El.calc(c),Tl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new X().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function du(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function hd(i,t){const e=1-i;return e*e*t}function dd(i,t){return 2*(1-i)*i*t}function pd(i,t){return i*i*t}function oo(i,t,e,n){return hd(i,t)+dd(i,e)+pd(i,n)}function md(i,t){const e=1-i;return e*e*e*t}function gd(i,t){const e=1-i;return 3*e*e*i*t}function xd(i,t){return 3*(1-i)*i*i*t}function _d(i,t){return i*i*i*t}function ao(i,t,e,n,r){return md(i,t)+gd(i,e)+xd(i,n)+_d(i,r)}class Pf extends bi{constructor(t=new bt,e=new bt,n=new bt,r=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new bt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,r.x,s.x,o.x,a.x),ao(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vd extends bi{constructor(t=new X,e=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new X){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,r.x,s.x,o.x,a.x),ao(t,r.y,s.y,o.y,a.y),ao(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Df extends bi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends bi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lf extends bi{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(oo(t,r.x,s.x,o.x),oo(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class If extends bi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(oo(t,r.x,s.x,o.x),oo(t,r.y,s.y,o.y),oo(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ff extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(du(a,c.x,l.x,u.x,h.x),du(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new bt().fromArray(r))}return this}}var Aa=Object.freeze({__proto__:null,ArcCurve:fd,CatmullRomCurve3:hc,CubicBezierCurve:Pf,CubicBezierCurve3:vd,EllipseCurve:uc,LineCurve:Df,LineCurve3:Md,QuadraticBezierCurve:Lf,QuadraticBezierCurve3:If,SplineCurve:Ff});class yd extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Aa[r.type]().fromJSON(r))}return this}}class pu extends yd{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Df(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Lf(this.currentPoint.clone(),new bt(t,e),new bt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Pf(this.currentPoint.clone(),new bt(t,e),new bt(n,r),new bt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ff(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new uc(t,e,n,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Uf extends pu{constructor(t){super(t),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new pu().fromJSON(r))}return this}}function Sd(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Nf(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Ad(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,h=c;for(let f=e;f<r;f+=e){const m=i[f],p=i[f+1];m<a&&(a=m),p<c&&(c=p),m>u&&(u=m),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ho(s,o,e,a,c,l,0),o}function Nf(i,t,e,n,r){let s;if(r===Bd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=mu(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=mu(o/n|0,i[o],i[o+1],s);return s&&Cs(s,s.next)&&(mo(s),s=s.next),s}function Ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||Re(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ho(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Ld(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?wd(i,n,r,s):bd(i)){t.push(c.i,i.i,l.i),mo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ed(Ur(i),t),ho(i,t,e,n,r,s,2)):o===2&&Td(i,t,e,n,r,s):ho(Ur(i),t,e,n,r,s,1);break}}}function bd(i){const t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),m=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=m&&Qs(r,a,s,c,o,l,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wd(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Re(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,m=Math.min(a,c,l),p=Math.min(u,h,f),x=Math.max(a,c,l),d=Math.max(u,h,f),g=Wl(m,p,t,e,n),_=Wl(x,d,t,e,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=g&&v&&v.z<=_;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=d&&y!==r&&y!==o&&Qs(a,u,c,h,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=m&&v.x<=x&&v.y>=p&&v.y<=d&&v!==r&&v!==o&&Qs(a,u,c,h,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=d&&y!==r&&y!==o&&Qs(a,u,c,h,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=m&&v.x<=x&&v.y>=p&&v.y<=d&&v!==r&&v!==o&&Qs(a,u,c,h,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ed(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Cs(n,r)&&Bf(n,e,e.next,r)&&po(n,r)&&po(r,n)&&(t.push(n.i,e.i,r.i),mo(e),mo(e.next),e=i=r),e=e.next}while(e!==i);return Ur(e)}function Td(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ud(o,a)){let c=zf(o,a);o=Ur(o,o.next),c=Ur(c,c.next),ho(o,t,e,n,r,s,0),ho(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Ad(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Nf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Fd(l))}r.sort(Cd);for(let s=0;s<r.length;s++)e=Rd(r[s],e);return e}function Cd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Rd(i,t){const e=Pd(i,t);if(!e)return t;const n=zf(e,i);return Ur(n,n.next),Ur(e,e.next)}function Pd(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(Cs(i,e))return e;do{if(Cs(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Of(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const h=Math.abs(r-e.y)/(n-e.x);po(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Dd(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Dd(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function Ld(i,t,e,n){let r=i;do r.z===0&&(r.z=Wl(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Id(r)}function Id(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Wl(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Fd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Of(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Qs(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Of(i,t,e,n,r,s,o,a)}function Ud(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Nd(i,t)&&(po(i,t)&&po(t,i)&&Od(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Cs(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cs(i,t){return i.x===t.x&&i.y===t.y}function Bf(i,t,e,n){const r=jo(Re(i,t,e)),s=jo(Re(i,t,n)),o=jo(Re(e,n,i)),a=jo(Re(e,n,t));return!!(r!==s&&o!==a||r===0&&Zo(i,e,t)||s===0&&Zo(i,n,t)||o===0&&Zo(e,i,n)||a===0&&Zo(e,t,n))}function Zo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jo(i){return i>0?1:i<0?-1:0}function Nd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function po(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function Od(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zf(i,t){const e=Xl(i.i,i.x,i.y),n=Xl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function mu(i,t,e,n){const r=Xl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function mo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class zd{static triangulate(t,e,n=2){return Sd(t,e,n)}}class ps{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return ps.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];gu(t),xu(n,t);let o=t.length;e.forEach(gu);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,xu(n,e[c]);const a=zd.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function gu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class dc extends re{constructor(t=new Uf([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Gd;let y,v=!1,T,A,C,S;if(g){y=g.getSpacedPoints(u),v=!0,f=!1;const J=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(u,J),A=new X,C=new X,S=new X}f||(d=0,m=0,p=0,x=0);const E=a.extractPoints(l);let B=E.shape;const R=E.holes;if(!ps.isClockWise(B)){B=B.reverse();for(let J=0,st=R.length;J<st;J++){const et=R[J];ps.isClockWise(et)&&(R[J]=et.reverse())}}function N(J){const et=10000000000000001e-36;let lt=J[0];for(let D=1;D<=J.length;D++){const gt=D%J.length,xt=J[gt],vt=xt.x-lt.x,V=xt.y-lt.y,b=vt*vt+V*V,M=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(lt.x),Math.abs(lt.y)),O=et*M*M;if(b<=O){J.splice(gt,1),D--;continue}lt=xt}}N(B),R.forEach(N);const H=R.length,G=B;for(let J=0;J<H;J++){const st=R[J];B=B.concat(st)}function L(J,st,et){return st||oe("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,et)}const U=B.length;function nt(J,st,et){let lt,D,gt;const xt=J.x-st.x,vt=J.y-st.y,V=et.x-J.x,b=et.y-J.y,M=xt*xt+vt*vt,O=xt*b-vt*V;if(Math.abs(O)>Number.EPSILON){const Z=Math.sqrt(M),ft=Math.sqrt(V*V+b*b),ot=st.x-vt/Z,wt=st.y+xt/Z,Mt=et.x-b/ft,It=et.y+V/ft,Ft=((Mt-ot)*b-(It-wt)*V)/(xt*b-vt*V);lt=ot+xt*Ft-J.x,D=wt+vt*Ft-J.y;const _t=lt*lt+D*D;if(_t<=2)return new bt(lt,D);gt=Math.sqrt(_t/2)}else{let Z=!1;xt>Number.EPSILON?V>Number.EPSILON&&(Z=!0):xt<-Number.EPSILON?V<-Number.EPSILON&&(Z=!0):Math.sign(vt)===Math.sign(b)&&(Z=!0),Z?(lt=-vt,D=xt,gt=Math.sqrt(M)):(lt=xt,D=vt,gt=Math.sqrt(M/2))}return new bt(lt/gt,D/gt)}const W=[];for(let J=0,st=G.length,et=st-1,lt=J+1;J<st;J++,et++,lt++)et===st&&(et=0),lt===st&&(lt=0),W[J]=nt(G[J],G[et],G[lt]);const $=[];let it,z=W.concat();for(let J=0,st=H;J<st;J++){const et=R[J];it=[];for(let lt=0,D=et.length,gt=D-1,xt=lt+1;lt<D;lt++,gt++,xt++)gt===D&&(gt=0),xt===D&&(xt=0),it[lt]=nt(et[lt],et[gt],et[xt]);$.push(it),z=z.concat(it)}let j;if(d===0)j=ps.triangulateShape(G,R);else{const J=[],st=[];for(let et=0;et<d;et++){const lt=et/d,D=m*Math.cos(lt*Math.PI/2),gt=p*Math.sin(lt*Math.PI/2)+x;for(let xt=0,vt=G.length;xt<vt;xt++){const V=L(G[xt],W[xt],gt);at(V.x,V.y,-D),lt===0&&J.push(V)}for(let xt=0,vt=H;xt<vt;xt++){const V=R[xt];it=$[xt];const b=[];for(let M=0,O=V.length;M<O;M++){const Z=L(V[M],it[M],gt);at(Z.x,Z.y,-D),lt===0&&b.push(Z)}lt===0&&st.push(b)}}j=ps.triangulateShape(J,st)}const F=j.length,q=p+x;for(let J=0;J<U;J++){const st=f?L(B[J],z[J],q):B[J];v?(C.copy(T.normals[0]).multiplyScalar(st.x),A.copy(T.binormals[0]).multiplyScalar(st.y),S.copy(y[0]).add(C).add(A),at(S.x,S.y,S.z)):at(st.x,st.y,0)}for(let J=1;J<=u;J++)for(let st=0;st<U;st++){const et=f?L(B[st],z[st],q):B[st];v?(C.copy(T.normals[J]).multiplyScalar(et.x),A.copy(T.binormals[J]).multiplyScalar(et.y),S.copy(y[J]).add(C).add(A),at(S.x,S.y,S.z)):at(et.x,et.y,h/u*J)}for(let J=d-1;J>=0;J--){const st=J/d,et=m*Math.cos(st*Math.PI/2),lt=p*Math.sin(st*Math.PI/2)+x;for(let D=0,gt=G.length;D<gt;D++){const xt=L(G[D],W[D],lt);at(xt.x,xt.y,h+et)}for(let D=0,gt=R.length;D<gt;D++){const xt=R[D];it=$[D];for(let vt=0,V=xt.length;vt<V;vt++){const b=L(xt[vt],it[vt],lt);v?at(b.x,b.y+y[u-1].y,y[u-1].x+et):at(b.x,b.y,h+et)}}}w(),I();function w(){const J=r.length/3;if(f){let st=0,et=U*st;for(let lt=0;lt<F;lt++){const D=j[lt];ht(D[2]+et,D[1]+et,D[0]+et)}st=u+d*2,et=U*st;for(let lt=0;lt<F;lt++){const D=j[lt];ht(D[0]+et,D[1]+et,D[2]+et)}}else{for(let st=0;st<F;st++){const et=j[st];ht(et[2],et[1],et[0])}for(let st=0;st<F;st++){const et=j[st];ht(et[0]+U*u,et[1]+U*u,et[2]+U*u)}}n.addGroup(J,r.length/3-J,0)}function I(){const J=r.length/3;let st=0;Y(G,st),st+=G.length;for(let et=0,lt=R.length;et<lt;et++){const D=R[et];Y(D,st),st+=D.length}n.addGroup(J,r.length/3-J,1)}function Y(J,st){let et=J.length;for(;--et>=0;){const lt=et;let D=et-1;D<0&&(D=J.length-1);for(let gt=0,xt=u+d*2;gt<xt;gt++){const vt=U*gt,V=U*(gt+1),b=st+lt+vt,M=st+D+vt,O=st+D+V,Z=st+lt+V;pt(b,M,O,Z)}}}function at(J,st,et){c.push(J),c.push(st),c.push(et)}function ht(J,st,et){K(J),K(st),K(et);const lt=r.length/3,D=_.generateTopUV(n,r,lt-3,lt-2,lt-1);Q(D[0]),Q(D[1]),Q(D[2])}function pt(J,st,et,lt){K(J),K(st),K(lt),K(st),K(et),K(lt);const D=r.length/3,gt=_.generateSideWallUV(n,r,D-6,D-3,D-2,D-1);Q(gt[0]),Q(gt[1]),Q(gt[3]),Q(gt[1]),Q(gt[2]),Q(gt[3])}function K(J){r.push(c[J*3+0]),r.push(c[J*3+1]),r.push(c[J*3+2])}function Q(J){s.push(J.x),s.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Aa[r.type]().fromJSON(r)),new dc(n,t.options)}}const Gd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new bt(s,o),new bt(a,c),new bt(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[r*3],m=t[r*3+1],p=t[r*3+2],x=t[s*3],d=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new bt(o,1-c),new bt(l,1-h),new bt(f,1-p),new bt(x,1-g)]:[new bt(a,1-c),new bt(u,1-h),new bt(m,1-p),new bt(d,1-g)]}};function kd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vn extends Mo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vn(t.radius,t.detail)}}class $n extends Mo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $n(t.radius,t.detail)}}class oi extends re{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=t/a,f=e/c,m=[],p=[],x=[],d=[];for(let g=0;g<u;g++){const _=g*f-o;for(let y=0;y<l;y++){const v=y*h-s;p.push(v,-_,0),x.push(0,0,1),d.push(y/a),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){const y=_+l*g,v=_+l*(g+1),T=_+1+l*(g+1),A=_+1+l*g;m.push(y,v,A),m.push(v,T,A)}this.setIndex(m),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}class pc extends re{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/r,m=new X,p=new bt;for(let x=0;x<=r;x++){for(let d=0;d<=n;d++){const g=s+d/n*o;m.x=h*Math.cos(g),m.y=h*Math.sin(g),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<r;x++){const d=x*(n+1);for(let g=0;g<n;g++){const _=g+d,y=_,v=_+n+1,T=_+n+2,A=_+1;a.push(y,v,A),a.push(v,T,A)}}this.setIndex(a),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class He extends re{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new X,f=new X,m=[],p=[],x=[],d=[];for(let g=0;g<=n;g++){const _=[],y=g/n;let v=0;g===0&&o===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const A=T/e;h.x=-t*Math.cos(r+A*s)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(r+A*s)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(A+v,1-y),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const y=u[g][_+1],v=u[g][_],T=u[g+1][_],A=u[g+1][_+1];(g!==0||o>0)&&m.push(y,v,A),(g!==n-1||c<Math.PI)&&m.push(v,T,A)}this.setIndex(m),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qa extends re{constructor(t=new If(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new X,c=new X,l=new bt;let u=new X;const h=[],f=[],m=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function x(){for(let y=0;y<e;y++)d(y);d(s===!1?e:0),_(),g()}function d(y){u=t.getPointAt(y/e,u);const v=o.normals[y],T=o.binormals[y];for(let A=0;A<=r;A++){const C=A/r*Math.PI*2,S=Math.sin(C),E=-Math.cos(C);c.x=E*v.x+S*T.x,c.y=E*v.y+S*T.y,c.z=E*v.z+S*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let v=1;v<=r;v++){const T=(r+1)*(y-1)+(v-1),A=(r+1)*y+(v-1),C=(r+1)*y+v,S=(r+1)*(y-1)+v;p.push(T,A,S),p.push(A,C,S)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=r;v++)l.x=y/e,l.y=v/r,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qa(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function on(i){const t={};for(let e=0;e<i.length;e++){const n=Rs(i[e]);for(const r in n)t[r]=n[r]}return t}function Vd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Hd={clone:Rs,merge:on};var Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qd extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ee extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kf extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yd extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $d extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mc extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Vf extends mc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Al=new le,_u=new X,vu=new X;class Hf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_u.setFromMatrixPosition(t.matrixWorld),e.position.copy(_u),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Al,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===2001||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Al)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Jo=new X,Ko=new dr,li=new X;class Wf extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,Ko,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,li.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Jo,Ko,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Ko,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qi=new X,Mu=new bt,yu=new bt;class cn extends Wf{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Mu,yu),e.subVectors(yu,Mu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Zd extends Hf{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class bs extends mc{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Zd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ya extends Wf{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jd extends Hf{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jd extends mc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new jd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const is=-90,rs=1;class Kd extends fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(is,rs,t,e);r.layers=this.layers,this.add(r);const s=new cn(is,rs,t,e);s.layers=this.layers,this.add(s);const o=new cn(is,rs,t,e);o.layers=this.layers,this.add(o);const a=new cn(is,rs,t,e);a.layers=this.layers,this.add(a);const c=new cn(is,rs,t,e);c.layers=this.layers,this.add(c);const l=new cn(is,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Qd extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Su=new le;class Xf{constructor(t,e,n=0,r=1/0){this.ray=new Va(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new sc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Su),this}intersectObject(t,e=!0,n=[]){return ql(t,this,n,e),n.sort(bu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)ql(t[r],this,n,e);return n.sort(bu),n}}function bu(i,t){return i.distance-t.distance}function ql(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)ql(s[o],t,e,!0)}}function wu(i,t,e,n){const r=tp(n);switch(e){case 1021:return i*t;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tp(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function qf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ep(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((m,p)=>m.start-p.start);let f=0;for(let m=1;m<h.length;m++){const p=h[f],x=h[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,p=h.length;m<p;m++){const x=h[m];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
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
#endif`,tm=`uniform sampler2D dfgLUT;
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`float metalnessFactor = metalness;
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,km=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n0=`uniform sampler2D t2D;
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
}`,c0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,b0=`#define PHONG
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
}`,w0=`#define PHONG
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
}`,E0=`#define STANDARD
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
}`,T0=`#define STANDARD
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
}`,A0=`#define TOON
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
}`,C0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,P0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,I0=`uniform float rotation;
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
}`,F0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:rp,alphamap_pars_fragment:sp,alphatest_fragment:op,alphatest_pars_fragment:ap,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:hp,beginnormal_vertex:dp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:_p,clipping_planes_pars_vertex:vp,clipping_planes_vertex:Mp,color_fragment:yp,color_pars_fragment:Sp,color_pars_vertex:bp,color_vertex:wp,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Cp,displacementmap_vertex:Rp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Dp,colorspace_fragment:Lp,colorspace_pars_fragment:Ip,envmap_fragment:Fp,envmap_common_pars_fragment:Up,envmap_pars_fragment:Np,envmap_pars_vertex:Op,envmap_physical_pars_fragment:$p,envmap_vertex:Bp,fog_vertex:zp,fog_pars_vertex:Gp,fog_fragment:kp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Zp,lights_toon_pars_fragment:jp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Kp,lights_physical_fragment:Qp,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:om,logdepthbuf_vertex:am,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:um,map_particle_pars_fragment:fm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:_m,normal_fragment_begin:vm,normal_fragment_maps:Mm,normal_pars_fragment:ym,normal_pars_vertex:Sm,normal_vertex:bm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Cm,opaque_fragment:Rm,packing:Pm,premultiplied_alpha_fragment:Dm,project_vertex:Lm,dithering_fragment:Im,dithering_pars_fragment:Fm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:Gm,skinbase_vertex:km,skinning_pars_vertex:Vm,skinning_vertex:Hm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:$m,transmission_fragment:Zm,transmission_pars_fragment:jm,uv_pars_fragment:Jm,uv_pars_vertex:Km,uv_vertex:Qm,worldpos_vertex:t0,background_vert:e0,background_frag:n0,backgroundCube_vert:i0,backgroundCube_frag:r0,cube_vert:s0,cube_frag:o0,depth_vert:a0,depth_frag:l0,distance_vert:c0,distance_frag:u0,equirect_vert:f0,equirect_frag:h0,linedashed_vert:d0,linedashed_frag:p0,meshbasic_vert:m0,meshbasic_frag:g0,meshlambert_vert:x0,meshlambert_frag:_0,meshmatcap_vert:v0,meshmatcap_frag:M0,meshnormal_vert:y0,meshnormal_frag:S0,meshphong_vert:b0,meshphong_frag:w0,meshphysical_vert:E0,meshphysical_frag:T0,meshtoon_vert:A0,meshtoon_frag:C0,points_vert:R0,points_frag:P0,shadow_vert:D0,shadow_frag:L0,sprite_vert:I0,sprite_frag:F0},Ct={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},mi={basic:{uniforms:on([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:on([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:on([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:on([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:on([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Lt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:on([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:on([Ct.points,Ct.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:on([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:on([Ct.common,Ct.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:on([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:on([Ct.sprite,Ct.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:on([Ct.common,Ct.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:on([Ct.lights,Ct.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};mi.physical={uniforms:on([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Qo={r:0,b:0,g:0},Sr=new si,U0=new le;function N0(i,t,e,n,r,s){const o=new Lt(0);let a=r===!0?0:1,c,l,u=null,h=0,f=null;function m(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const v=_.backgroundBlurriness>0;y=t.get(y,v)}return y}function p(_){let y=!1;const v=m(_);v===null?d(o,a):v&&v.isColor&&(d(v,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,y){const v=m(y);v&&(v.isCubeTexture||v.mapping===306)?(l===void 0&&(l=new jt(new un(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Rs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),Sr.copy(y.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(Sr)),l.material.toneMapped=ae.getTransfer(v.colorSpace)!==de,(u!==v||h!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new oi(2,2),new fn({name:"BackgroundMaterial",uniforms:Rs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ae.getTransfer(v.colorSpace)!==de,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,y){_.getRGB(Qo,Gf(i)),e.buffers.color.setClear(Qo.r,Qo.g,Qo.b,y,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),a=y,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,d(o,a)},render:p,addToRenderList:x,dispose:g}}function O0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(R,k,N,H,G){let L=!1;const U=h(R,H,N,k);s!==U&&(s=U,l(s.object)),L=m(R,H,N,G),L&&p(R,H,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(R,k,N,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,k,N,H){const G=H.wireframe===!0;let L=n[k.id];L===void 0&&(L={},n[k.id]=L);const U=R.isInstancedMesh===!0?R.id:0;let nt=L[U];nt===void 0&&(nt={},L[U]=nt);let W=nt[N.id];W===void 0&&(W={},nt[N.id]=W);let $=W[G];return $===void 0&&($=f(c()),W[G]=$),$}function f(R){const k=[],N=[],H=[];for(let G=0;G<e;G++)k[G]=0,N[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:H,object:R,attributes:{},index:null}}function m(R,k,N,H){const G=s.attributes,L=k.attributes;let U=0;const nt=N.getAttributes();for(const W in nt)if(nt[W].location>=0){const it=G[W];let z=L[W];if(z===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),it===void 0||it.attribute!==z||z&&it.data!==z.data)return!0;U++}return s.attributesNum!==U||s.index!==H}function p(R,k,N,H){const G={},L=k.attributes;let U=0;const nt=N.getAttributes();for(const W in nt)if(nt[W].location>=0){let it=L[W];it===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(it=R.instanceColor));const z={};z.attribute=it,it&&it.data&&(z.data=it.data),G[W]=z,U++}s.attributes=G,s.attributesNum=U,s.index=H}function x(){const R=s.newAttributes;for(let k=0,N=R.length;k<N;k++)R[k]=0}function d(R){g(R,0)}function g(R,k){const N=s.newAttributes,H=s.enabledAttributes,G=s.attributeDivisors;N[R]=1,H[R]===0&&(i.enableVertexAttribArray(R),H[R]=1),G[R]!==k&&(i.vertexAttribDivisor(R,k),G[R]=k)}function _(){const R=s.newAttributes,k=s.enabledAttributes;for(let N=0,H=k.length;N<H;N++)k[N]!==R[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function y(R,k,N,H,G,L,U){U===!0?i.vertexAttribIPointer(R,k,N,G,L):i.vertexAttribPointer(R,k,N,H,G,L)}function v(R,k,N,H){x();const G=H.attributes,L=N.getAttributes(),U=k.defaultAttributeValues;for(const nt in L){const W=L[nt];if(W.location>=0){let $=G[nt];if($===void 0&&(nt==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),nt==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){const it=$.normalized,z=$.itemSize,j=t.get($);if(j===void 0)continue;const F=j.buffer,q=j.type,w=j.bytesPerElement,I=q===i.INT||q===i.UNSIGNED_INT||$.gpuType===1013;if($.isInterleavedBufferAttribute){const Y=$.data,at=Y.stride,ht=$.offset;if(Y.isInstancedInterleavedBuffer){for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt,Y.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pt=0;pt<W.locationSize;pt++)d(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,F);for(let pt=0;pt<W.locationSize;pt++)y(W.location+pt,z/W.locationSize,q,it,at*w,(ht+z/W.locationSize*pt)*w,I)}else{if($.isInstancedBufferAttribute){for(let Y=0;Y<W.locationSize;Y++)g(W.location+Y,$.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Y=0;Y<W.locationSize;Y++)d(W.location+Y);i.bindBuffer(i.ARRAY_BUFFER,F);for(let Y=0;Y<W.locationSize;Y++)y(W.location+Y,z/W.locationSize,q,it,z*w,z/W.locationSize*Y*w,I)}}else if(U!==void 0){const it=U[nt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}_()}function T(){E();for(const R in n){const k=n[R];for(const N in k){const H=k[N];for(const G in H){const L=H[G];for(const U in L)u(L[U].object),delete L[U];delete H[G]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;const k=n[R.id];for(const N in k){const H=k[N];for(const G in H){const L=H[G];for(const U in L)u(L[U].object),delete L[U];delete H[G]}}delete n[R.id]}function C(R){for(const k in n){const N=n[k];for(const H in N){const G=N[H];if(G[R.id]===void 0)continue;const L=G[R.id];for(const U in L)u(L[U].object),delete L[U];delete G[R.id]}}}function S(R){for(const k in n){const N=n[k],H=R.isInstancedMesh===!0?R.id:0,G=N[H];if(G!==void 0){for(const L in G){const U=G[L];for(const nt in U)u(U[nt].object),delete U[nt];delete G[L]}delete N[H],Object.keys(N).length===0&&delete n[k]}}}function E(){B(),o=!0,s!==r&&(s=r,l(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:B,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function B0(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let m=0;for(let p=0;p<h;p++)m+=u[p];e.update(m,n,1)}function c(l,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];e.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function z0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==1023&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const S=C===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==1009&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!S)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(Zt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:T,samples:A}}function G0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Qi,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||r;return r=f,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const p=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,g=i.get(h);if(!r||p===null||p.length===0||s&&!d)s?u(null):l();else{const _=s?0:n,y=_*4;let v=g.clippingState||null;c.value=v,v=u(p,f,y,m);for(let T=0;T!==y;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,m,p){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=c.value,p!==!0||d===null){const g=m+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<g)&&(d=new Float32Array(g));for(let y=0,v=m;y!==x;++y,v+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(d,v),d[v+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}const or=4,Eu=[.125,.215,.35,.446,.526,.582],Fr=20,k0=256,Xs=new Ya,Tu=new Lt;let Cl=null,Rl=0,Pl=0,Dl=!1;const V0=new X;class Au{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=V0}=s;Cl=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Cl,Rl,Pl),this._renderer.xr.enabled=Dl,t.scissorTest=!1,ss(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cl=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Pl=this._renderer.getActiveMipmapLevel(),Dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Ts,depthBuffer:!1},r=Cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=H0(s)),this._blurMaterial=X0(s,t,e),this._ggxMaterial=W0(s,t,e)}return r}_compileMaterial(t){const e=new jt(new re,t);this._renderer.compile(e,Xs)}_sceneToCubeUV(t,e,n,r,s){const c=new cn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(Tu),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new jt(new un,new je({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,d=x.material;let g=!1;const _=t.background;_?_.isColor&&(d.color.copy(_),t.background=null,g=!0):(d.color.copy(Tu),g=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));const T=this._cubeSize;ss(r,v*T,y>2?T:0,T,T),h.setRenderTarget(r),g&&h.render(x,c),h.render(t,c)}h.toneMapping=m,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ru());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;ss(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Xs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),f=0+l*1.25,m=h*f,{_lodMax:p}=this,x=this._sizeLods[n],d=3*x*(n>p-or?n-p+or:0),g=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=m,c.mipInt.value=p-e,ss(s,d,g,3*x,2*x),r.setRenderTarget(s),r.render(a,Xs),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=p-n,ss(t,d,g,3*x,2*x),r.setRenderTarget(t),r.render(a,Xs)}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&oe("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[r];h.material=l;const f=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Fr-1),x=s/p,d=isFinite(s)?1+Math.floor(u*x):Fr;d>Fr&&Zt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Fr}`);const g=[];let _=0;for(let C=0;C<Fr;++C){const S=C/x,E=Math.exp(-S*S/2);g.push(E),C===0?_+=E:C<d&&(_+=2*E)}for(let C=0;C<g.length;C++)g[C]=g[C]/_;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const v=this._sizeLods[r],T=3*v*(r>y-or?r-y+or:0),A=4*(this._cubeSize-v);ss(e,T,A,3*v,2*v),c.setRenderTarget(e),c.render(h,Xs)}}function H0(i){const t=[],e=[],n=[];let r=i;const s=i-or+1+Eu.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-or?c=Eu[o-i+or-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,p=6,x=3,d=2,g=1,_=new Float32Array(x*p*m),y=new Float32Array(d*p*m),v=new Float32Array(g*p*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,S=A>2?0:-1,E=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];_.set(E,x*p*A),y.set(f,d*p*A);const B=[A,A,A,A,A,A];v.set(B,g*p*A)}const T=new re;T.setAttribute("position",new Pe(_,x)),T.setAttribute("uv",new Pe(y,d)),T.setAttribute("faceIndex",new Pe(v,g)),n.push(new jt(T,null)),r>or&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Cu(i,t,e){const n=new qn(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function W0(i,t,e){return new fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:k0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:$a(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function X0(i,t,e){const n=new Float32Array(Fr),r=new X(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$a(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ru(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$a(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Pu(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$a(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $a(){return`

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
	`}class Yf extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Cf(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new un(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new jt(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Kd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}function q0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===303||m===304)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Yf(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){const m=f.mapping,p=m===303||m===304,x=m===301||m===302;if(p||x){let d=e.get(f);const g=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Au(i)),d=p?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{const _=f.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Au(i)),d=p?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function a(f,m){return m===303?f.mapping=301:m===304&&(f.mapping=302),f}function c(f){let m=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&m++;return m===p}function l(f){const m=f.target;m.removeEventListener("dispose",l);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(f){const m=f.target;m.removeEventListener("dispose",u);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Y0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ba("WebGLRenderer: "+n+" extension not supported."),r}}}function $0(i,t,e,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function l(h){const f=[],m=h.index,p=h.attributes.position;let x=0;if(p===void 0)return;if(m!==null){const _=m.array;x=m.version;for(let y=0,v=_.length;y<v;y+=3){const T=_[y+0],A=_[y+1],C=_[y+2];f.push(T,A,A,C,C,T)}}else{const _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){const T=y+0,A=y+1,C=y+2;f.push(T,A,A,C,C,T)}}const d=new(p.count>=65535?wf:bf)(f,1);d.version=x;const g=s.get(h);g&&t.remove(g),s.set(h,d)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Z0(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,s,f*o),e.update(m,n,1)}function l(f,m,p){p!==0&&(i.drawElementsInstanced(n,m,s,f*o,p),e.update(m,n,p))}function u(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,p);let d=0;for(let g=0;g<p;g++)d+=m[g];e.update(d,n,1)}function h(f,m,p,x){if(p===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f.length;g++)l(f[g]/o,m[g],x[g]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,x,0,p);let g=0;for(let _=0;_<p;_++)g+=m[_]*x[_];e.update(g,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function j0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function J0(i,t,e){const n=new WeakMap,r=new Ue;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let B=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",B)};var m=B;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),d===!0&&(v=3);let T=a.attributes.position.count*v,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*h),S=new yf(C,T,A,h);S.type=1015,S.needsUpdate=!0;const E=v*4;for(let R=0;R<h;R++){const k=g[R],N=_[R],H=y[R],G=T*A*4*R;for(let L=0;L<k.count;L++){const U=L*E;p===!0&&(r.fromBufferAttribute(k,L),C[G+U+0]=r.x,C[G+U+1]=r.y,C[G+U+2]=r.z,C[G+U+3]=0),x===!0&&(r.fromBufferAttribute(N,L),C[G+U+4]=r.x,C[G+U+5]=r.y,C[G+U+6]=r.z,C[G+U+7]=0),d===!0&&(r.fromBufferAttribute(H,L),C[G+U+8]=r.x,C[G+U+9]=r.y,C[G+U+10]=r.z,C[G+U+11]=H.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new bt(T,A)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let d=0;d<l.length;d++)p+=l[d];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function K0(i,t,e,n,r){let s=new WeakMap;function o(l){const u=r.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return f}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const Q0={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function tg(i,t,e,n,r){const s=new qn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),o=new qn(t,e,{type:1016,depthBuffer:!1,stencilBuffer:!1}),a=new re;a.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const c=new qd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new jt(a,c),u=new Ya(-1,1,1,-1,0,1);let h=null,f=null,m=!1,p,x=null,d=[],g=!1;this.setSize=function(_,y){s.setSize(_,y),o.setSize(_,y);for(let v=0;v<d.length;v++){const T=d[v];T.setSize&&T.setSize(_,y)}},this.setEffects=function(_){d=_,g=d.length>0&&d[0].isRenderPass===!0;const y=s.width,v=s.height;for(let T=0;T<d.length;T++){const A=d[T];A.setSize&&A.setSize(y,v)}},this.begin=function(_,y){if(m||_.toneMapping===0&&d.length===0)return!1;if(x=y,y!==null){const v=y.width,T=y.height;(s.width!==v||s.height!==T)&&this.setSize(v,T)}return g===!1&&_.setRenderTarget(s),p=_.toneMapping,_.toneMapping=0,!0},this.hasRenderPass=function(){return g},this.end=function(_,y){_.toneMapping=p,m=!0;let v=s,T=o;for(let A=0;A<d.length;A++){const C=d[A];if(C.enabled!==!1&&(C.render(_,T,v,y),C.needsSwap!==!1)){const S=v;v=T,T=S}}if(h!==_.outputColorSpace||f!==_.toneMapping){h=_.outputColorSpace,f=_.toneMapping,c.defines={},ae.getTransfer(h)===de&&(c.defines.SRGB_TRANSFER="");const A=Q0[f];A&&(c.defines[A]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(x),_.render(l,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}const $f=new nn,Yl=new As(1,1),Zf=new yf,jf=new Hh,Jf=new Cf,Du=[],Lu=[],Iu=new Float32Array(16),Fu=new Float32Array(9),Uu=new Float32Array(4);function Fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Du[r];if(s===void 0&&(s=new Float32Array(r),Du[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Uu.set(n),i.uniformMatrix2fv(this.addr,!1,Uu),Xe(e,n)}}function og(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Fu.set(n),i.uniformMatrix3fv(this.addr,!1,Fu),Xe(e,n)}}function ag(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),Xe(e,n)}}function lg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function gg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Yl.compareFunction=e.isReversedDepthBuffer()?518:515,s=Yl):s=$f,e.setTexture2D(t||s,r)}function xg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||jf,r)}function _g(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Jf,r)}function vg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Zf,r)}function Mg(i){switch(i){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return rg;case 35674:return sg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return ug;case 35669:case 35673:return fg;case 5125:return hg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function yg(i,t){i.uniform1fv(this.addr,t)}function Sg(i,t){const e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function bg(i,t){const e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function wg(i,t){const e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function Eg(i,t){const e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tg(i,t){const e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ag(i,t){const e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cg(i,t){i.uniform1iv(this.addr,t)}function Rg(i,t){i.uniform2iv(this.addr,t)}function Pg(i,t){i.uniform3iv(this.addr,t)}function Dg(i,t){i.uniform4iv(this.addr,t)}function Lg(i,t){i.uniform1uiv(this.addr,t)}function Ig(i,t){i.uniform2uiv(this.addr,t)}function Fg(i,t){i.uniform3uiv(this.addr,t)}function Ug(i,t){i.uniform4uiv(this.addr,t)}function Ng(i,t,e){const n=this.cache,r=t.length,s=Za(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yl:o=$f;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Og(i,t,e){const n=this.cache,r=t.length,s=Za(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||jf,s[o])}function Bg(i,t,e){const n=this.cache,r=t.length,s=Za(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Jf,s[o])}function zg(i,t,e){const n=this.cache,r=t.length,s=Za(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Zf,s[o])}function Gg(i){switch(i){case 5126:return yg;case 35664:return Sg;case 35665:return bg;case 35666:return wg;case 35674:return Eg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Pg;case 35669:case 35673:return Dg;case 5125:return Lg;case 36294:return Ig;case 36295:return Fg;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}}class Vg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}}class Hg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Ll=/(\w+)(\])?(\[|\.)?/g;function Nu(i,t){i.seq.push(t),i.map[t.id]=t}function Wg(i,t,e){const n=i.name,r=n.length;for(Ll.lastIndex=0;;){const s=Ll.exec(n),o=Ll.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Nu(e,l===void 0?new kg(a,i,t):new Vg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Hg(a),Nu(e,h)),e=h}}}class fa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Wg(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Ou(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Xg=37297;let qg=0;function Yg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Bu=new Qt;function $g(i){ae._getMatrix(Bu,ae.workingColorSpace,i);const t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Ma:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Yg(i.getShaderSource(t),a)}else return s}function Zg(i,t){const e=$g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const jg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Jg(i,t){const e=jg[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ta=new X;function Kg(){ae.getLuminanceCoefficients(ta);const i=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function t1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function e1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function to(i){return i!==""}function Gu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const n1=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(n1,r1)}const i1=new Map;function r1(i,t){let e=te[t];if(e===void 0){const n=i1.get(t);if(n!==void 0)e=te[n],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $l(e)}const s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(s1,o1)}function o1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const a1={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function l1(i){return a1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const c1={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function u1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":c1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const f1={302:"ENVMAP_MODE_REFRACTION"};function h1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const d1={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function p1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d1[i.combine]||"ENVMAP_BLENDING_NONE"}function m1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=l1(e),l=u1(e),u=h1(e),h=p1(e),f=m1(e),m=Qg(e),p=t1(s),x=r.createProgram();let d,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(to).join(`
`),d.length>0&&(d+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(to).join(`
`),g.length>0&&(g+=`
`)):(d=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),g=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?te.tonemapping_pars_fragment:"",e.toneMapping!==0?Jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Zg("linearToOutputTexel",e.outputColorSpace),Kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),o=$l(o),o=Gu(o,e),o=ku(o,e),a=$l(a),a=Gu(a,e),a=ku(a,e),o=Vu(o),a=Vu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,g=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=_+d+o,v=_+g+a,T=Ou(r,r.VERTEX_SHADER,y),A=Ou(r,r.FRAGMENT_SHADER,v);r.attachShader(x,T),r.attachShader(x,A),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){const k=r.getProgramInfoLog(x)||"",N=r.getShaderInfoLog(T)||"",H=r.getShaderInfoLog(A)||"",G=k.trim(),L=N.trim(),U=H.trim();let nt=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,A);else{const $=zu(r,T,"vertex"),it=zu(r,A,"fragment");oe("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+$+`
`+it)}else G!==""?Zt("WebGLProgram: Program Info Log:",G):(L===""||U==="")&&(W=!1);W&&(R.diagnostics={runnable:nt,programLog:G,vertexShader:{log:L,prefix:d},fragmentShader:{log:U,prefix:g}})}r.deleteShader(T),r.deleteShader(A),S=new fa(r,x),E=e1(r,x)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(x,Xg)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let x1=0;class _1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new v1(t),e.set(t,n)),n}}class v1{constructor(t){this.id=x1++,this.code=t,this.usedTimes=0}}function M1(i,t,e,n,r,s){const o=new sc,a=new _1,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,E,B,R,k){const N=R.fog,H=k.geometry,G=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?R.environment:null,L=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,U=t.get(S.envMap||G,L),nt=U&&U.mapping===306?U.image.height:null,W=m[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&Zt("WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const $=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,it=$!==void 0?$.length:0;let z=0;H.morphAttributes.position!==void 0&&(z=1),H.morphAttributes.normal!==void 0&&(z=2),H.morphAttributes.color!==void 0&&(z=3);let j,F,q,w;if(W){const he=mi[W];j=he.vertexShader,F=he.fragmentShader}else j=S.vertexShader,F=S.fragmentShader,a.update(S),q=a.getVertexShaderID(S),w=a.getFragmentShaderID(S);const I=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),at=k.isInstancedMesh===!0,ht=k.isBatchedMesh===!0,pt=!!S.map,K=!!S.matcap,Q=!!U,J=!!S.aoMap,st=!!S.lightMap,et=!!S.bumpMap,lt=!!S.normalMap,D=!!S.displacementMap,gt=!!S.emissiveMap,xt=!!S.metalnessMap,vt=!!S.roughnessMap,V=S.anisotropy>0,b=S.clearcoat>0,M=S.dispersion>0,O=S.iridescence>0,Z=S.sheen>0,ft=S.transmission>0,ot=V&&!!S.anisotropyMap,wt=b&&!!S.clearcoatMap,Mt=b&&!!S.clearcoatNormalMap,It=b&&!!S.clearcoatRoughnessMap,Ft=O&&!!S.iridescenceMap,_t=O&&!!S.iridescenceThicknessMap,St=Z&&!!S.sheenColorMap,zt=Z&&!!S.sheenRoughnessMap,kt=!!S.specularMap,Ut=!!S.specularColorMap,ee=!!S.specularIntensityMap,tt=ft&&!!S.transmissionMap,Tt=ft&&!!S.thicknessMap,Et=!!S.gradientMap,Bt=!!S.alphaMap,yt=S.alphaTest>0,mt=!!S.alphaHash,Gt=!!S.extensions;let Jt=0;S.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const Se={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:j,fragmentShader:F,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:w,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ht,batchingColor:ht&&k._colorsTexture!==null,instancing:at,instancingColor:at&&k.instanceColor!==null,instancingMorph:at&&k.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ts,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:K,envMap:Q,envMapMode:Q&&U.mapping,envMapCubeUVHeight:nt,aoMap:J,lightMap:st,bumpMap:et,normalMap:lt,displacementMap:D,emissiveMap:gt,normalMapObjectSpace:lt&&S.normalMapType===1,normalMapTangentSpace:lt&&S.normalMapType===0,metalnessMap:xt,roughnessMap:vt,anisotropy:V,anisotropyMap:ot,clearcoat:b,clearcoatMap:wt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:It,dispersion:M,iridescence:O,iridescenceMap:Ft,iridescenceThicknessMap:_t,sheen:Z,sheenColorMap:St,sheenRoughnessMap:zt,specularMap:kt,specularColorMap:Ut,specularIntensityMap:ee,transmission:ft,transmissionMap:tt,thicknessMap:Tt,gradientMap:Et,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:Bt,alphaTest:yt,alphaHash:mt,combine:S.combine,mapUv:pt&&p(S.map.channel),aoMapUv:J&&p(S.aoMap.channel),lightMapUv:st&&p(S.lightMap.channel),bumpMapUv:et&&p(S.bumpMap.channel),normalMapUv:lt&&p(S.normalMap.channel),displacementMapUv:D&&p(S.displacementMap.channel),emissiveMapUv:gt&&p(S.emissiveMap.channel),metalnessMapUv:xt&&p(S.metalnessMap.channel),roughnessMapUv:vt&&p(S.roughnessMap.channel),anisotropyMapUv:ot&&p(S.anisotropyMap.channel),clearcoatMapUv:wt&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:zt&&p(S.sheenRoughnessMap.channel),specularMapUv:kt&&p(S.specularMap.channel),specularColorMapUv:Ut&&p(S.specularColorMap.channel),specularIntensityMapUv:ee&&p(S.specularIntensityMap.channel),transmissionMapUv:tt&&p(S.transmissionMap.channel),thicknessMapUv:Tt&&p(S.thicknessMap.channel),alphaMapUv:Bt&&p(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(lt||V),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(pt||Bt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||H.attributes.normal===void 0&&lt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:z,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:gt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Gt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&S.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function d(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const B in S.defines)E.push(B),E.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(g(E,S),_(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function g(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const E=m[S.type];let B;if(E){const R=mi[E];B=Hd.clone(R.uniforms)}else B=S.uniforms;return B}function v(S,E){let B=u.get(E);return B!==void 0?++B.usedTimes:(B=new g1(i,E,S,r),l.push(B),u.set(E,B)),B}function T(S){if(--S.usedTimes===0){const E=l.indexOf(S);l[E]=l[l.length-1],l.pop(),u.delete(S.cacheKey),S.destroy()}}function A(S){a.remove(S)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:y,acquireProgram:v,releaseProgram:T,releaseShaderCache:A,programs:l,dispose:C}}function y1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function S1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xu(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,p,x,d,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:m,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=m,_.material=p,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=d,_.group=g),t++,_}function c(f,m,p,x,d,g){const _=a(f,m,p,x,d,g);p.transmission>0?n.push(_):p.transparent===!0?r.push(_):e.push(_)}function l(f,m,p,x,d,g){const _=a(f,m,p,x,d,g);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function u(f,m){e.length>1&&e.sort(f||S1),n.length>1&&n.sort(m||Wu),r.length>1&&r.sort(m||Wu)}function h(){for(let f=t,m=i.length;f<m;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function b1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Xu,i.set(n,[o])):r>=s.length?(o=new Xu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function w1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Lt};break;case"SpotLight":e={position:new X,direction:new X,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function E1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let T1=0;function A1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C1(i){const t=new w1,e=E1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);const r=new X,s=new le,o=new le;function a(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,p=0,x=0,d=0,g=0,_=0,y=0,v=0,T=0,A=0,C=0;l.sort(A1);for(let E=0,B=l.length;E<B;E++){const R=l[E],k=R.color,N=R.intensity,H=R.distance;let G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===1030?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=k.r*N,h+=k.g*N,f+=k.b*N;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],N);C++}else if(R.isDirectionalLight){const L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const U=R.shadow,nt=e.get(R);nt.shadowIntensity=U.intensity,nt.shadowBias=U.bias,nt.shadowNormalBias=U.normalBias,nt.shadowRadius=U.radius,nt.shadowMapSize=U.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=R.shadow.matrix,_++}n.directional[m]=L,m++}else if(R.isSpotLight){const L=t.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(k).multiplyScalar(N),L.distance=H,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[x]=L;const U=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,U.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=U.matrix,R.castShadow){const nt=e.get(R);nt.shadowIntensity=U.intensity,nt.shadowBias=U.bias,nt.shadowNormalBias=U.normalBias,nt.shadowRadius=U.radius,nt.shadowMapSize=U.mapSize,n.spotShadow[x]=nt,n.spotShadowMap[x]=G,v++}x++}else if(R.isRectAreaLight){const L=t.get(R);L.color.copy(k).multiplyScalar(N),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[d]=L,d++}else if(R.isPointLight){const L=t.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){const U=R.shadow,nt=e.get(R);nt.shadowIntensity=U.intensity,nt.shadowBias=U.bias,nt.shadowNormalBias=U.normalBias,nt.shadowRadius=U.radius,nt.shadowMapSize=U.mapSize,nt.shadowCameraNear=U.camera.near,nt.shadowCameraFar=U.camera.far,n.pointShadow[p]=nt,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=R.shadow.matrix,y++}n.point[p]=L,p++}else if(R.isHemisphereLight){const L=t.get(R);L.skyColor.copy(R.color).multiplyScalar(N),L.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[g]=L,g++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const S=n.hash;(S.directionalLength!==m||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==d||S.hemiLength!==g||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==T||S.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=d,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,S.directionalLength=m,S.pointLength=p,S.spotLength=x,S.rectAreaLength=d,S.hemiLength=g,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=T,S.numLightProbes=C,n.version=T1++)}function c(l,u){let h=0,f=0,m=0,p=0,x=0;const d=u.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){const y=l[g];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),h++}else if(y.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(d),x++}}}return{setup:a,setupView:c,state:n}}function qu(i){const t=new C1(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function R1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new qu(i),t.set(r,[a])):s>=o.length?(a=new qu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`,L1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],I1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Yu=new le,qs=new X,Il=new X;function F1(i,t,e){let n=new Ha;const r=new bt,s=new bt,o=new Ue,a=new Yd,c=new $d,l={},u=e.maxTextureSize,h={0:1,1:0,2:2},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:P1,fragmentShader:D1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const p=new re;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new jt(p,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;this.render=function(A,C,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===2&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const E=i.getRenderTarget(),B=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(0),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=g!==this.type;N&&C.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=A.length;H<G;H++){const L=A[H],U=L.shadow;if(U===void 0){Zt("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const nt=U.getFrameExtents();r.multiply(nt),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/nt.x),r.x=s.x*nt.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/nt.y),r.y=s.y*nt.y,U.mapSize.y=s.y));const W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===3){if(L.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new qn(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new As(r.x,r.y,1015),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=1026,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=1003,U.map.depthTexture.magFilter=1003}else L.isPointLight?(U.map=new Yf(r.x),U.map.depthTexture=new ud(r.x,1014)):(U.map=new qn(r.x,r.y),U.map.depthTexture=new As(r.x,r.y,1014)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=1026,this.type===1?(U.map.depthTexture.compareFunction=W?518:515,U.map.depthTexture.minFilter=1006,U.map.depthTexture.magFilter=1006):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=1003,U.map.depthTexture.magFilter=1003);U.camera.updateProjectionMatrix()}const $=U.map.isWebGLCubeRenderTarget?6:1;for(let it=0;it<$;it++){if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,it),i.clear();else{it===0&&(i.setRenderTarget(U.map),i.clear());const z=U.getViewport(it);o.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),k.viewport(o)}if(L.isPointLight){const z=U.camera,j=U.matrix,F=L.distance||z.far;F!==z.far&&(z.far=F,z.updateProjectionMatrix()),qs.setFromMatrixPosition(L.matrixWorld),z.position.copy(qs),Il.copy(z.position),Il.add(L1[it]),z.up.copy(I1[it]),z.lookAt(Il),z.updateMatrixWorld(),j.makeTranslation(-qs.x,-qs.y,-qs.z),Yu.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Yu,z.coordinateSystem,z.reversedDepth)}else U.updateMatrices(L);n=U.getFrustum(),v(C,S,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===3&&_(U,S),U.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(E,B,R)};function _(A,C){const S=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qn(r.x,r.y,{format:1030,type:1016})),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,S,f,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,S,m,x,null)}function y(A,C,S,E){let B=null;const R=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)B=R;else if(B=S.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const k=B.uuid,N=C.uuid;let H=l[k];H===void 0&&(H={},l[k]=H);let G=H[N];G===void 0&&(G=B.clone(),H[N]=G,C.addEventListener("dispose",T)),B=G}if(B.visible=C.visible,B.wireframe=C.wireframe,E===3?B.side=C.shadowSide!==null?C.shadowSide:C.side:B.side=C.shadowSide!==null?C.shadowSide:h[C.side],B.alphaMap=C.alphaMap,B.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,B.map=C.map,B.clipShadows=C.clipShadows,B.clippingPlanes=C.clippingPlanes,B.clipIntersection=C.clipIntersection,B.displacementMap=C.displacementMap,B.displacementScale=C.displacementScale,B.displacementBias=C.displacementBias,B.wireframeLinewidth=C.wireframeLinewidth,B.linewidth=C.linewidth,S.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const k=i.properties.get(B);k.light=S}return B}function v(A,C,S,E,B){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const N=t.update(A),H=A.material;if(Array.isArray(H)){const G=N.groups;for(let L=0,U=G.length;L<U;L++){const nt=G[L],W=H[nt.materialIndex];if(W&&W.visible){const $=y(A,W,E,B);A.onBeforeShadow(i,A,C,S,N,$,nt),i.renderBufferDirect(S,null,N,$,A,nt),A.onAfterShadow(i,A,C,S,N,$,nt)}}}else if(H.visible){const G=y(A,H,E,B);A.onBeforeShadow(i,A,C,S,N,G,null),i.renderBufferDirect(S,null,N,G,A,null),A.onAfterShadow(i,A,C,S,N,G,null)}}const k=A.children;for(let N=0,H=k.length;N<H;N++)v(k[N],C,S,E,B)}function T(A){A.target.removeEventListener("dispose",T);for(const S in l){const E=l[S],B=A.target.uuid;B in E&&(E[B].dispose(),delete E[B])}}}function U1(i,t){function e(){let tt=!1;const Tt=new Ue;let Et=null;const Bt=new Ue(0,0,0,0);return{setMask:function(yt){Et!==yt&&!tt&&(i.colorMask(yt,yt,yt,yt),Et=yt)},setLocked:function(yt){tt=yt},setClear:function(yt,mt,Gt,Jt,Se){Se===!0&&(yt*=Jt,mt*=Jt,Gt*=Jt),Tt.set(yt,mt,Gt,Jt),Bt.equals(Tt)===!1&&(i.clearColor(yt,mt,Gt,Jt),Bt.copy(Tt))},reset:function(){tt=!1,Et=null,Bt.set(-1,0,0,0)}}}function n(){let tt=!1,Tt=!1,Et=null,Bt=null,yt=null;return{setReversed:function(mt){if(Tt!==mt){const Gt=t.get("EXT_clip_control");mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Tt=mt;const Jt=yt;yt=null,this.setClear(Jt)}},getReversed:function(){return Tt},setTest:function(mt){mt?I(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(mt){Et!==mt&&!tt&&(i.depthMask(mt),Et=mt)},setFunc:function(mt){if(Tt&&(mt=yh[mt]),Bt!==mt){switch(mt){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=mt}},setLocked:function(mt){tt=mt},setClear:function(mt){yt!==mt&&(yt=mt,Tt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){tt=!1,Et=null,Bt=null,yt=null,Tt=!1}}}function r(){let tt=!1,Tt=null,Et=null,Bt=null,yt=null,mt=null,Gt=null,Jt=null,Se=null;return{setTest:function(he){tt||(he?I(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(he){Tt!==he&&!tt&&(i.stencilMask(he),Tt=he)},setFunc:function(he,wi,Ei){(Et!==he||Bt!==wi||yt!==Ei)&&(i.stencilFunc(he,wi,Ei),Et=he,Bt=wi,yt=Ei)},setOp:function(he,wi,Ei){(mt!==he||Gt!==wi||Jt!==Ei)&&(i.stencilOp(he,wi,Ei),mt=he,Gt=wi,Jt=Ei)},setLocked:function(he){tt=he},setClear:function(he){Se!==he&&(i.clearStencil(he),Se=he)},reset:function(){tt=!1,Tt=null,Et=null,Bt=null,yt=null,mt=null,Gt=null,Jt=null,Se=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,m=[],p=null,x=!1,d=null,g=null,_=null,y=null,v=null,T=null,A=null,C=new Lt(0,0,0),S=0,E=!1,B=null,R=null,k=null,N=null,H=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,U=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(nt)[1]),L=U>=1):nt.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),L=U>=2);let W=null,$={};const it=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),j=new Ue().fromArray(it),F=new Ue().fromArray(z);function q(tt,Tt,Et,Bt){const yt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(tt,mt),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Et;Gt++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Tt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return mt}const w={};w[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(i.DEPTH_TEST),o.setFunc(3),et(!1),lt(1),I(i.CULL_FACE),J(0);function I(tt){u[tt]!==!0&&(i.enable(tt),u[tt]=!0)}function Y(tt){u[tt]!==!1&&(i.disable(tt),u[tt]=!1)}function at(tt,Tt){return h[tt]!==Tt?(i.bindFramebuffer(tt,Tt),h[tt]=Tt,tt===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Tt),tt===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function ht(tt,Tt){let Et=m,Bt=!1;if(tt){Et=f.get(Tt),Et===void 0&&(Et=[],f.set(Tt,Et));const yt=tt.textures;if(Et.length!==yt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Gt=yt.length;mt<Gt;mt++)Et[mt]=i.COLOR_ATTACHMENT0+mt;Et.length=yt.length,Bt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Et)}function pt(tt){return p!==tt?(i.useProgram(tt),p=tt,!0):!1}const K={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};K[103]=i.MIN,K[104]=i.MAX;const Q={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function J(tt,Tt,Et,Bt,yt,mt,Gt,Jt,Se,he){if(tt===0){x===!0&&(Y(i.BLEND),x=!1);return}if(x===!1&&(I(i.BLEND),x=!0),tt!==5){if(tt!==d||he!==E){if((g!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),g=100,v=100),he)switch(tt){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",tt);break}else switch(tt){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",tt);break}_=null,y=null,T=null,A=null,C.set(0,0,0),S=0,d=tt,E=he}return}yt=yt||Tt,mt=mt||Et,Gt=Gt||Bt,(Tt!==g||yt!==v)&&(i.blendEquationSeparate(K[Tt],K[yt]),g=Tt,v=yt),(Et!==_||Bt!==y||mt!==T||Gt!==A)&&(i.blendFuncSeparate(Q[Et],Q[Bt],Q[mt],Q[Gt]),_=Et,y=Bt,T=mt,A=Gt),(Jt.equals(C)===!1||Se!==S)&&(i.blendColor(Jt.r,Jt.g,Jt.b,Se),C.copy(Jt),S=Se),d=tt,E=!1}function st(tt,Tt){tt.side===2?Y(i.CULL_FACE):I(i.CULL_FACE);let Et=tt.side===1;Tt&&(Et=!Et),et(Et),tt.blending===1&&tt.transparent===!1?J(0):J(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),s.setMask(tt.colorWrite);const Bt=tt.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),gt(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?I(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(tt){B!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),B=tt)}function lt(tt){tt!==0?(I(i.CULL_FACE),tt!==R&&(tt===1?i.cullFace(i.BACK):tt===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),R=tt}function D(tt){tt!==k&&(L&&i.lineWidth(tt),k=tt)}function gt(tt,Tt,Et){tt?(I(i.POLYGON_OFFSET_FILL),(N!==Tt||H!==Et)&&(N=Tt,H=Et,o.getReversed()&&(Tt=-Tt),i.polygonOffset(Tt,Et))):Y(i.POLYGON_OFFSET_FILL)}function xt(tt){tt?I(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function vt(tt){tt===void 0&&(tt=i.TEXTURE0+G-1),W!==tt&&(i.activeTexture(tt),W=tt)}function V(tt,Tt,Et){Et===void 0&&(W===null?Et=i.TEXTURE0+G-1:Et=W);let Bt=$[Et];Bt===void 0&&(Bt={type:void 0,texture:void 0},$[Et]=Bt),(Bt.type!==tt||Bt.texture!==Tt)&&(W!==Et&&(i.activeTexture(Et),W=Et),i.bindTexture(tt,Tt||w[tt]),Bt.type=tt,Bt.texture=Tt)}function b(){const tt=$[W];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function Z(){try{i.texSubImage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function ft(){try{i.texSubImage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function Mt(){try{i.texStorage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function It(){try{i.texStorage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function Ft(){try{i.texImage2D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function _t(){try{i.texImage3D(...arguments)}catch(tt){oe("WebGLState:",tt)}}function St(tt){j.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),j.copy(tt))}function zt(tt){F.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),F.copy(tt))}function kt(tt,Tt){let Et=l.get(Tt);Et===void 0&&(Et=new WeakMap,l.set(Tt,Et));let Bt=Et.get(tt);Bt===void 0&&(Bt=i.getUniformBlockIndex(Tt,tt.name),Et.set(tt,Bt))}function Ut(tt,Tt){const Bt=l.get(Tt).get(tt);c.get(Tt)!==Bt&&(i.uniformBlockBinding(Tt,Bt,tt.__bindingPointIndex),c.set(Tt,Bt))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},W=null,$={},h={},f=new WeakMap,m=[],p=null,x=!1,d=null,g=null,_=null,y=null,v=null,T=null,A=null,C=new Lt(0,0,0),S=0,E=!1,B=null,R=null,k=null,N=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:I,disable:Y,bindFramebuffer:at,drawBuffers:ht,useProgram:pt,setBlending:J,setMaterial:st,setFlipSided:et,setCullFace:lt,setLineWidth:D,setPolygonOffset:gt,setScissorTest:xt,activeTexture:vt,bindTexture:V,unbindTexture:b,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:Ft,texImage3D:_t,updateUBOMapping:kt,uniformBlockBinding:Ut,texStorage2D:Mt,texStorage3D:It,texSubImage2D:Z,texSubImage3D:ft,compressedTexSubImage2D:ot,compressedTexSubImage3D:wt,scissor:St,viewport:zt,reset:ee}}function N1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,M){return m?new OffscreenCanvas(b,M):ya("canvas")}function x(b,M,O){let Z=1;const ft=V(b);if((ft.width>O||ft.height>O)&&(Z=O/Math.max(ft.width,ft.height)),Z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const ot=Math.floor(Z*ft.width),wt=Math.floor(Z*ft.height);h===void 0&&(h=p(ot,wt));const Mt=M?p(ot,wt):h;return Mt.width=ot,Mt.height=wt,Mt.getContext("2d").drawImage(b,0,0,ot,wt),Zt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+wt+")."),Mt}else return"data"in b&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),b;return b}function d(b){return b.generateMipmaps}function g(b){i.generateMipmap(b)}function _(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(b,M,O,Z,ft=!1){if(b!==null){if(i[b]!==void 0)return i[b];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ot=M;if(M===i.RED&&(O===i.FLOAT&&(ot=i.R32F),O===i.HALF_FLOAT&&(ot=i.R16F),O===i.UNSIGNED_BYTE&&(ot=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ot=i.R8UI),O===i.UNSIGNED_SHORT&&(ot=i.R16UI),O===i.UNSIGNED_INT&&(ot=i.R32UI),O===i.BYTE&&(ot=i.R8I),O===i.SHORT&&(ot=i.R16I),O===i.INT&&(ot=i.R32I)),M===i.RG&&(O===i.FLOAT&&(ot=i.RG32F),O===i.HALF_FLOAT&&(ot=i.RG16F),O===i.UNSIGNED_BYTE&&(ot=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ot=i.RG8UI),O===i.UNSIGNED_SHORT&&(ot=i.RG16UI),O===i.UNSIGNED_INT&&(ot=i.RG32UI),O===i.BYTE&&(ot=i.RG8I),O===i.SHORT&&(ot=i.RG16I),O===i.INT&&(ot=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),O===i.UNSIGNED_INT&&(ot=i.RGB32UI),O===i.BYTE&&(ot=i.RGB8I),O===i.SHORT&&(ot=i.RGB16I),O===i.INT&&(ot=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),O===i.UNSIGNED_INT&&(ot=i.RGBA32UI),O===i.BYTE&&(ot=i.RGBA8I),O===i.SHORT&&(ot=i.RGBA16I),O===i.INT&&(ot=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),M===i.RGBA){const wt=ft?Ma:ae.getTransfer(Z);O===i.FLOAT&&(ot=i.RGBA32F),O===i.HALF_FLOAT&&(ot=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ot=wt===de?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(b,M){let O;return b?M===null||M===1014||M===1020?O=i.DEPTH24_STENCIL8:M===1015?O=i.DEPTH32F_STENCIL8:M===1012&&(O=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===1014||M===1020?O=i.DEPTH_COMPONENT24:M===1015?O=i.DEPTH_COMPONENT32F:M===1012&&(O=i.DEPTH_COMPONENT16),O}function T(b,M){return d(b)===!0||b.isFramebufferTexture&&b.minFilter!==1003&&b.minFilter!==1006?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function A(b){const M=b.target;M.removeEventListener("dispose",A),S(M),M.isVideoTexture&&u.delete(M)}function C(b){const M=b.target;M.removeEventListener("dispose",C),B(M)}function S(b){const M=n.get(b);if(M.__webglInit===void 0)return;const O=b.source,Z=f.get(O);if(Z){const ft=Z[M.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&E(b),Object.keys(Z).length===0&&f.delete(O)}n.remove(b)}function E(b){const M=n.get(b);i.deleteTexture(M.__webglTexture);const O=b.source,Z=f.get(O);delete Z[M.__cacheKey],o.memory.textures--}function B(b){const M=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let ft=0;ft<M.__webglFramebuffer[Z].length;ft++)i.deleteFramebuffer(M.__webglFramebuffer[Z][ft]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=b.textures;for(let Z=0,ft=O.length;Z<ft;Z++){const ot=n.get(O[Z]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(O[Z])}n.remove(b)}let R=0;function k(){R=0}function N(){const b=R;return b>=r.maxTextures&&Zt("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),R+=1,b}function H(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function G(b,M){const O=n.get(b);if(b.isVideoTexture&&xt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){const Z=b.image;if(Z===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{w(O,b,M);return}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function L(b,M){const O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){w(O,b,M);return}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function U(b,M){const O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){w(O,b,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function nt(b,M){const O=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&O.__version!==b.version){I(O,b,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const W={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},$={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},it={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function z(b,M){if(M.type===1015&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,W[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,W[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,W[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,$[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,$[M.minFilter]),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,it[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003||M.minFilter!==1005&&M.minFilter!==1008||M.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function j(b,M){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",A));const Z=M.source;let ft=f.get(Z);ft===void 0&&(ft={},f.set(Z,ft));const ot=H(M);if(ot!==b.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ft[ot].usedTimes++;const wt=ft[b.__cacheKey];wt!==void 0&&(ft[b.__cacheKey].usedTimes--,wt.usedTimes===0&&E(M)),b.__cacheKey=ot,b.__webglTexture=ft[ot].texture}return O}function F(b,M,O){return Math.floor(Math.floor(b/O)/M)}function q(b,M,O,Z){const ot=b.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,Z,M.data);else{ot.sort((_t,St)=>_t.start-St.start);let wt=0;for(let _t=1;_t<ot.length;_t++){const St=ot[wt],zt=ot[_t],kt=St.start+St.count,Ut=F(zt.start,M.width,4),ee=F(St.start,M.width,4);zt.start<=kt+1&&Ut===ee&&F(zt.start+zt.count-1,M.width,4)===Ut?St.count=Math.max(St.count,zt.start+zt.count-St.start):(++wt,ot[wt]=zt)}ot.length=wt+1;const Mt=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let _t=0,St=ot.length;_t<St;_t++){const zt=ot[_t],kt=Math.floor(zt.start/4),Ut=Math.ceil(zt.count/4),ee=kt%M.width,tt=Math.floor(kt/M.width),Tt=Ut,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(i.TEXTURE_2D,0,ee,tt,Tt,Et,O,Z,M.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function w(b,M,O){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);const ft=j(b,M),ot=M.source;e.bindTexture(Z,b.__webglTexture,i.TEXTURE0+O);const wt=n.get(ot);if(ot.version!==wt.__version||ft===!0){e.activeTexture(i.TEXTURE0+O);const Mt=ae.getPrimaries(ae.workingColorSpace),It=M.colorSpace===""?null:ae.getPrimaries(M.colorSpace),Ft=M.colorSpace===""||Mt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let _t=x(M.image,!1,r.maxTextureSize);_t=vt(M,_t);const St=s.convert(M.format,M.colorSpace),zt=s.convert(M.type);let kt=y(M.internalFormat,St,zt,M.colorSpace,M.isVideoTexture);z(Z,M);let Ut;const ee=M.mipmaps,tt=M.isVideoTexture!==!0,Tt=wt.__version===void 0||ft===!0,Et=ot.dataReady,Bt=T(M,_t);if(M.isDepthTexture)kt=v(M.format===1027,M.type),Tt&&(tt?e.texStorage2D(i.TEXTURE_2D,1,kt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,kt,_t.width,_t.height,0,St,zt,null));else if(M.isDataTexture)if(ee.length>0){tt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Bt,kt,ee[0].width,ee[0].height);for(let yt=0,mt=ee.length;yt<mt;yt++)Ut=ee[yt],tt?Et&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ut.width,Ut.height,St,zt,Ut.data):e.texImage2D(i.TEXTURE_2D,yt,kt,Ut.width,Ut.height,0,St,zt,Ut.data);M.generateMipmaps=!1}else tt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Bt,kt,_t.width,_t.height),Et&&q(M,_t,St,zt)):e.texImage2D(i.TEXTURE_2D,0,kt,_t.width,_t.height,0,St,zt,_t.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){tt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,kt,ee[0].width,ee[0].height,_t.depth);for(let yt=0,mt=ee.length;yt<mt;yt++)if(Ut=ee[yt],M.format!==1023)if(St!==null)if(tt){if(Et)if(M.layerUpdates.size>0){const Gt=wu(Ut.width,Ut.height,M.format,M.type);for(const Jt of M.layerUpdates){const Se=Ut.data.subarray(Jt*Gt/Ut.data.BYTES_PER_ELEMENT,(Jt+1)*Gt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Jt,Ut.width,Ut.height,1,St,Se)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Ut.width,Ut.height,_t.depth,St,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,kt,Ut.width,Ut.height,_t.depth,0,Ut.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Ut.width,Ut.height,_t.depth,St,zt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,kt,Ut.width,Ut.height,_t.depth,0,St,zt,Ut.data)}else{tt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Bt,kt,ee[0].width,ee[0].height);for(let yt=0,mt=ee.length;yt<mt;yt++)Ut=ee[yt],M.format!==1023?St!==null?tt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,Ut.width,Ut.height,St,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,kt,Ut.width,Ut.height,0,Ut.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?Et&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ut.width,Ut.height,St,zt,Ut.data):e.texImage2D(i.TEXTURE_2D,yt,kt,Ut.width,Ut.height,0,St,zt,Ut.data)}else if(M.isDataArrayTexture)if(tt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,kt,_t.width,_t.height,_t.depth),Et)if(M.layerUpdates.size>0){const yt=wu(_t.width,_t.height,M.format,M.type);for(const mt of M.layerUpdates){const Gt=_t.data.subarray(mt*yt/_t.data.BYTES_PER_ELEMENT,(mt+1)*yt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,_t.width,_t.height,1,St,zt,Gt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,St,zt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,_t.width,_t.height,_t.depth,0,St,zt,_t.data);else if(M.isData3DTexture)tt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Bt,kt,_t.width,_t.height,_t.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,St,zt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,kt,_t.width,_t.height,_t.depth,0,St,zt,_t.data);else if(M.isFramebufferTexture){if(Tt)if(tt)e.texStorage2D(i.TEXTURE_2D,Bt,kt,_t.width,_t.height);else{let yt=_t.width,mt=_t.height;for(let Gt=0;Gt<Bt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,kt,yt,mt,0,St,zt,null),yt>>=1,mt>>=1}}else if(ee.length>0){if(tt&&Tt){const yt=V(ee[0]);e.texStorage2D(i.TEXTURE_2D,Bt,kt,yt.width,yt.height)}for(let yt=0,mt=ee.length;yt<mt;yt++)Ut=ee[yt],tt?Et&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,St,zt,Ut):e.texImage2D(i.TEXTURE_2D,yt,kt,St,zt,Ut);M.generateMipmaps=!1}else if(tt){if(Tt){const yt=V(_t);e.texStorage2D(i.TEXTURE_2D,Bt,kt,yt.width,yt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,zt,_t)}else e.texImage2D(i.TEXTURE_2D,0,kt,St,zt,_t);d(M)&&g(Z),wt.__version=ot.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function I(b,M,O){if(M.image.length!==6)return;const Z=j(b,M),ft=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);const ot=n.get(ft);if(ft.version!==ot.__version||Z===!0){e.activeTexture(i.TEXTURE0+O);const wt=ae.getPrimaries(ae.workingColorSpace),Mt=M.colorSpace===""?null:ae.getPrimaries(M.colorSpace),It=M.colorSpace===""||wt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Ft=M.isCompressedTexture||M.image[0].isCompressedTexture,_t=M.image[0]&&M.image[0].isDataTexture,St=[];for(let mt=0;mt<6;mt++)!Ft&&!_t?St[mt]=x(M.image[mt],!0,r.maxCubemapSize):St[mt]=_t?M.image[mt].image:M.image[mt],St[mt]=vt(M,St[mt]);const zt=St[0],kt=s.convert(M.format,M.colorSpace),Ut=s.convert(M.type),ee=y(M.internalFormat,kt,Ut,M.colorSpace),tt=M.isVideoTexture!==!0,Tt=ot.__version===void 0||Z===!0,Et=ft.dataReady;let Bt=T(M,zt);z(i.TEXTURE_CUBE_MAP,M);let yt;if(Ft){tt&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ee,zt.width,zt.height);for(let mt=0;mt<6;mt++){yt=St[mt].mipmaps;for(let Gt=0;Gt<yt.length;Gt++){const Jt=yt[Gt];M.format!==1023?kt!==null?tt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,0,0,Jt.width,Jt.height,kt,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,ee,Jt.width,Jt.height,0,Jt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,0,0,Jt.width,Jt.height,kt,Ut,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,ee,Jt.width,Jt.height,0,kt,Ut,Jt.data)}}}else{if(yt=M.mipmaps,tt&&Tt){yt.length>0&&Bt++;const mt=V(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ee,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(_t){tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,St[mt].width,St[mt].height,kt,Ut,St[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ee,St[mt].width,St[mt].height,0,kt,Ut,St[mt].data);for(let Gt=0;Gt<yt.length;Gt++){const Se=yt[Gt].image[mt].image;tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,0,0,Se.width,Se.height,kt,Ut,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,ee,Se.width,Se.height,0,kt,Ut,Se.data)}}else{tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,kt,Ut,St[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ee,kt,Ut,St[mt]);for(let Gt=0;Gt<yt.length;Gt++){const Jt=yt[Gt];tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,0,0,kt,Ut,Jt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,ee,kt,Ut,Jt.image[mt])}}}d(M)&&g(i.TEXTURE_CUBE_MAP),ot.__version=ft.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Y(b,M,O,Z,ft,ot){const wt=s.convert(O.format,O.colorSpace),Mt=s.convert(O.type),It=y(O.internalFormat,wt,Mt,O.colorSpace),Ft=n.get(M),_t=n.get(O);if(_t.__renderTarget=M,!Ft.__hasExternalTextures){const St=Math.max(1,M.width>>ot),zt=Math.max(1,M.height>>ot);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,It,St,zt,M.depth,0,wt,Mt,null):e.texImage2D(ft,ot,It,St,zt,0,wt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),gt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ft,_t.__webglTexture,0,D(M)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ft,_t.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(b,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer){const Z=M.depthTexture,ft=Z&&Z.isDepthTexture?Z.type:null,ot=v(M.stencilBuffer,ft),wt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D(M),ot,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,D(M),ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,b)}else{const Z=M.textures;for(let ft=0;ft<Z.length;ft++){const ot=Z[ft],wt=s.convert(ot.format,ot.colorSpace),Mt=s.convert(ot.type),It=y(ot.internalFormat,wt,Mt,ot.colorSpace);gt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D(M),It,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,D(M),It,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,It,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(b,M,O){const Z=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ft=n.get(M.depthTexture);if(ft.__renderTarget=M,(!ft.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z){if(ft.__webglInit===void 0&&(ft.__webglInit=!0,M.depthTexture.addEventListener("dispose",A)),ft.__webglTexture===void 0){ft.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),z(i.TEXTURE_CUBE_MAP,M.depthTexture);const Ft=s.convert(M.depthTexture.format),_t=s.convert(M.depthTexture.type);let St;M.depthTexture.format===1026?St=i.DEPTH_COMPONENT24:M.depthTexture.format===1027&&(St=i.DEPTH24_STENCIL8);for(let zt=0;zt<6;zt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,St,M.width,M.height,0,Ft,_t,null)}}else G(M.depthTexture,0);const ot=ft.__webglTexture,wt=D(M),Mt=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,It=M.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===1026)gt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,Mt,ot,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,It,Mt,ot,0);else if(M.depthTexture.format===1027)gt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,Mt,ot,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,It,Mt,ot,0);else throw new Error("Unknown depthTexture format")}function pt(b){const M=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const Z=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const ft=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",ft)};Z.addEventListener("dispose",ft),M.__depthDisposeCallback=ft}M.__boundDepthTexture=Z}if(b.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let Z=0;Z<6;Z++)ht(M.__webglFramebuffer[Z],b,Z);else{const Z=b.texture.mipmaps;Z&&Z.length>0?ht(M.__webglFramebuffer[0],b,0):ht(M.__webglFramebuffer,b,0)}else if(O){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),at(M.__webglDepthbuffer[Z],b,!1);else{const ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ot)}}else{const Z=b.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),at(M.__webglDepthbuffer,b,!1);else{const ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ot)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(b,M,O){const Z=n.get(b);M!==void 0&&Y(Z.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&pt(b)}function Q(b){const M=b.texture,O=n.get(b),Z=n.get(M);b.addEventListener("dispose",C);const ft=b.textures,ot=b.isWebGLCubeRenderTarget===!0,wt=ft.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,o.memory.textures++),ot){O.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[Mt]=[];for(let It=0;It<M.mipmaps.length;It++)O.__webglFramebuffer[Mt][It]=i.createFramebuffer()}else O.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)O.__webglFramebuffer[Mt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(wt)for(let Mt=0,It=ft.length;Mt<It;Mt++){const Ft=n.get(ft[Mt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&gt(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ft.length;Mt++){const It=ft[Mt];O.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Mt]);const Ft=s.convert(It.format,It.colorSpace),_t=s.convert(It.type),St=y(It.internalFormat,Ft,_t,It.colorSpace,b.isXRRenderTarget===!0),zt=D(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,St,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,O.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),at(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),z(i.TEXTURE_CUBE_MAP,M);for(let Mt=0;Mt<6;Mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let It=0;It<M.mipmaps.length;It++)Y(O.__webglFramebuffer[Mt][It],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,It);else Y(O.__webglFramebuffer[Mt],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);d(M)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let Mt=0,It=ft.length;Mt<It;Mt++){const Ft=ft[Mt],_t=n.get(Ft);let St=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(St=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,_t.__webglTexture),z(St,Ft),Y(O.__webglFramebuffer,b,Ft,i.COLOR_ATTACHMENT0+Mt,St,0),d(Ft)&&g(St)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Mt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Z.__webglTexture),z(Mt,M),M.mipmaps&&M.mipmaps.length>0)for(let It=0;It<M.mipmaps.length;It++)Y(O.__webglFramebuffer[It],b,M,i.COLOR_ATTACHMENT0,Mt,It);else Y(O.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,Mt,0);d(M)&&g(Mt),e.unbindTexture()}b.depthBuffer&&pt(b)}function J(b){const M=b.textures;for(let O=0,Z=M.length;O<Z;O++){const ft=M[O];if(d(ft)){const ot=_(b),wt=n.get(ft).__webglTexture;e.bindTexture(ot,wt),g(ot),e.unbindTexture()}}}const st=[],et=[];function lt(b){if(b.samples>0){if(gt(b)===!1){const M=b.textures,O=b.width,Z=b.height;let ft=i.COLOR_BUFFER_BIT;const ot=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(b),Mt=M.length>1;if(Mt)for(let Ft=0;Ft<M.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const It=b.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ft=0;Ft<M.length;Ft++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ft]);const _t=n.get(M[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,ft,i.NEAREST),c===!0&&(st.length=0,et.length=0,st.push(i.COLOR_ATTACHMENT0+Ft),b.depthBuffer&&b.resolveDepthBuffer===!1&&(st.push(ot),et.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Ft=0;Ft<M.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ft]);const _t=n.get(M[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const M=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function D(b){return Math.min(r.maxSamples,b.samples)}function gt(b){const M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function xt(b){const M=o.render.frame;u.get(b)!==M&&(u.set(b,M),b.update())}function vt(b,M){const O=b.colorSpace,Z=b.format,ft=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Ts&&O!==""&&(ae.getTransfer(O)===de?(Z!==1023||ft!==1009)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",O)),M}function V(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=L,this.setTexture3D=U,this.setTextureCube=nt,this.rebindTextures=K,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=gt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function O1(i,t){function e(n,r=""){let s;const o=ae.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return s.COMPRESSED_R11_EAC;if(n===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return s.COMPRESSED_RG11_EAC;if(n===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z1=`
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

}`;class G1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Rf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fn({vertexShader:B1,fragmentShader:z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k1 extends Ls{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,p=null;const x=typeof XRWebGLBinding<"u",d=new G1,g={},_=e.getContextAttributes();let y=null,v=null;const T=[],A=[],C=new bt;let S=null;const E=new cn;E.viewport=new Ue;const B=new cn;B.viewport=new Ue;const R=[E,B],k=new Qd;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let I=T[w];return I===void 0&&(I=new sl,T[w]=I),I.getTargetRaySpace()},this.getControllerGrip=function(w){let I=T[w];return I===void 0&&(I=new sl,T[w]=I),I.getGripSpace()},this.getHand=function(w){let I=T[w];return I===void 0&&(I=new sl,T[w]=I),I.getHandSpace()};function G(w){const I=A.indexOf(w.inputSource);if(I===-1)return;const Y=T[I];Y!==void 0&&(Y.update(w.inputSource,w.frame,l||o),Y.dispatchEvent({type:w.type,data:w.inputSource}))}function L(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",U);for(let w=0;w<T.length;w++){const I=A[w];I!==null&&(A[w]=null,T[w].disconnect(I))}N=null,H=null,d.reset();for(const w in g)delete g[w];t.setRenderTarget(y),m=null,f=null,h=null,r=null,v=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){s=w,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(w){l=w},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(w){if(r=w,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",L),r.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,at=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=_.stencil?1027:1026,at=_.stencil?1020:1014);const pt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(pt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new qn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new As(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Y={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,Y),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new qn(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),q.setContext(r),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function U(w){for(let I=0;I<w.removed.length;I++){const Y=w.removed[I],at=A.indexOf(Y);at>=0&&(A[at]=null,T[at].disconnect(Y))}for(let I=0;I<w.added.length;I++){const Y=w.added[I];let at=A.indexOf(Y);if(at===-1){for(let pt=0;pt<T.length;pt++)if(pt>=A.length){A.push(Y),at=pt;break}else if(A[pt]===null){A[pt]=Y,at=pt;break}if(at===-1)break}const ht=T[at];ht&&ht.connect(Y)}}const nt=new X,W=new X;function $(w,I,Y){nt.setFromMatrixPosition(I.matrixWorld),W.setFromMatrixPosition(Y.matrixWorld);const at=nt.distanceTo(W),ht=I.projectionMatrix.elements,pt=Y.projectionMatrix.elements,K=ht[14]/(ht[10]-1),Q=ht[14]/(ht[10]+1),J=(ht[9]+1)/ht[5],st=(ht[9]-1)/ht[5],et=(ht[8]-1)/ht[0],lt=(pt[8]+1)/pt[0],D=K*et,gt=K*lt,xt=at/(-et+lt),vt=xt*-et;if(I.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(vt),w.translateZ(xt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),ht[10]===-1)w.projectionMatrix.copy(I.projectionMatrix),w.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{const V=K+xt,b=Q+xt,M=D-vt,O=gt+(at-vt),Z=J*Q/b*V,ft=st*Q/b*V;w.projectionMatrix.makePerspective(M,O,Z,ft,V,b),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function it(w,I){I===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(I.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(r===null)return;let I=w.near,Y=w.far;d.texture!==null&&(d.depthNear>0&&(I=d.depthNear),d.depthFar>0&&(Y=d.depthFar)),k.near=B.near=E.near=I,k.far=B.far=E.far=Y,(N!==k.near||H!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),N=k.near,H=k.far),k.layers.mask=w.layers.mask|6,E.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;const at=w.parent,ht=k.cameras;it(k,at);for(let pt=0;pt<ht.length;pt++)it(ht[pt],at);ht.length===2?$(k,E,B):k.projectionMatrix.copy(E.projectionMatrix),z(w,k,at)};function z(w,I,Y){Y===null?w.matrix.copy(I.matrixWorld):(w.matrix.copy(Y.matrixWorld),w.matrix.invert(),w.matrix.multiply(I.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(I.projectionMatrix),w.projectionMatrixInverse.copy(I.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=fo*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(w){c=w,f!==null&&(f.fixedFoveation=w),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=w)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(w){return g[w]};let j=null;function F(w,I){if(u=I.getViewerPose(l||o),p=I,u!==null){const Y=u.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let at=!1;Y.length!==k.cameras.length&&(k.cameras.length=0,at=!0);for(let Q=0;Q<Y.length;Q++){const J=Y[Q];let st=null;if(m!==null)st=m.getViewport(J);else{const lt=h.getViewSubImage(f,J);st=lt.viewport,Q===0&&(t.setRenderTargetTextures(v,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(v))}let et=R[Q];et===void 0&&(et=new cn,et.layers.enable(Q),et.viewport=new Ue,R[Q]=et),et.matrix.fromArray(J.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(J.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(st.x,st.y,st.width,st.height),Q===0&&(k.matrix.copy(et.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),at===!0&&k.cameras.push(et)}const ht=r.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const Q=h.getDepthInformation(Y[0]);Q&&Q.isValid&&Q.texture&&d.init(Q,r.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Q=0;Q<Y.length;Q++){const J=Y[Q].camera;if(J){let st=g[J];st||(st=new Rf,g[J]=st);const et=h.getCameraImage(J);st.sourceTexture=et}}}}for(let Y=0;Y<T.length;Y++){const at=A[Y],ht=T[Y];at!==null&&ht!==void 0&&ht.update(at,I,l||o)}j&&j(w,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),p=null}const q=new qf;q.setAnimationLoop(F),this.setAnimationLoop=function(w){j=w},this.dispose=function(){}}}const br=new si,V1=new le;function H1(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Gf(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function r(d,g,_,y,v){g.isMeshBasicMaterial?s(d,g):g.isMeshLambertMaterial?(s(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(d,g),h(d,g)):g.isMeshPhongMaterial?(s(d,g),u(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(d,g),f(d,g),g.isMeshPhysicalMaterial&&m(d,g,v)):g.isMeshMatcapMaterial?(s(d,g),p(d,g)):g.isMeshDepthMaterial?s(d,g):g.isMeshDistanceMaterial?(s(d,g),x(d,g)):g.isMeshNormalMaterial?s(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?c(d,g,_,y):g.isSpriteMaterial?l(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===1&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===1&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);const _=t.get(g),y=_.envMap,v=_.envMapRotation;y&&(d.envMap.value=y,br.copy(v),br.x*=-1,br.y*=-1,br.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),d.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(br)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,_,y){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*_,d.scale.value=y*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function l(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function u(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function h(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function f(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,_){d.ior.value=g.ior,g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===1&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){const _=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function W1(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){const v=y.program;n.uniformBlockBinding(_,v)}function l(_,y){let v=r[_.id];v===void 0&&(p(_),v=u(_),r[_.id]=v,_.addEventListener("dispose",d));const T=y.program;n.updateUBOMapping(_,T);const A=t.render.frame;s[_.id]!==A&&(f(_),s[_.id]=A)}function u(_){const y=h();_.__bindingPointIndex=y;const v=i.createBuffer(),T=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=r[_.id],v=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,C=v.length;A<C;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,B=S.length;E<B;E++){const R=S[E];if(m(R,A,E,T)===!0){const k=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let G=0;G<N.length;G++){const L=N[G],U=x(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,k+H,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,H),H+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,y,v,T){const A=_.value,C=y+"_"+v;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const S=T[C];if(typeof A=="number"||typeof A=="boolean"){if(S!==A)return T[C]=A,!0}else if(S.equals(A)===!1)return S.copy(A),!0}return!1}function p(_){const y=_.uniforms;let v=0;const T=16;for(let C=0,S=y.length;C<S;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let B=0,R=E.length;B<R;B++){const k=E[B],N=Array.isArray(k.value)?k.value:[k.value];for(let H=0,G=N.length;H<G;H++){const L=N[H],U=x(L),nt=v%T,W=nt%U.boundary,$=nt+W;v+=W,$!==0&&T-$<U.storage&&(v+=T-$),k.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=U.storage}}}const A=v%T;return A>0&&(v+=T-A),_.__size=v,_.__cache={},this}function x(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Zt("WebGLRenderer: Unsupported uniform value type.",_),y}function d(_){const y=_.target;y.removeEventListener("dispose",d);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function g(){for(const _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:g}}const X1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ci=null;function q1(){return ci===null&&(ci=new Is(X1,16,16,1030,1016),ci.name="DFG_LUT",ci.minFilter=1006,ci.magFilter=1006,ci.wrapS=1001,ci.wrapT=1001,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}class Y1{constructor(t={}){const{canvas:e=vh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:m=1009}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=m,d=new Set([1033,1031,1029]),g=new Set([1009,1014,1012,1020,1017,1018]),_=new Uint32Array(4),y=new Int32Array(4);let v=null,T=null;const A=[],C=[];let S=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let B=!1;this._outputColorSpace=Rn;let R=0,k=0,N=null,H=-1,G=null;const L=new Ue,U=new Ue;let nt=null;const W=new Lt(0);let $=0,it=e.width,z=e.height,j=1,F=null,q=null;const w=new Ue(0,0,it,z),I=new Ue(0,0,it,z);let Y=!1;const at=new Ha;let ht=!1,pt=!1;const K=new le,Q=new X,J=new Ue,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function lt(){return N===null?j:1}let D=n;function gt(P,rt){return e.getContext(P,rt)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r183"),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Se,!1),D===null){const rt="webgl2";if(D=gt(rt,P),D===null)throw gt(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw oe("WebGLRenderer: "+P.message),P}let xt,vt,V,b,M,O,Z,ft,ot,wt,Mt,It,Ft,_t,St,zt,kt,Ut,ee,tt,Tt,Et,Bt;function yt(){xt=new Y0(D),xt.init(),Tt=new O1(D,xt),vt=new z0(D,xt,t,Tt),V=new U1(D,xt),vt.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),b=new j0(D),M=new y1,O=new N1(D,xt,V,M,vt,Tt,b),Z=new q0(E),ft=new ep(D),Et=new O0(D,ft),ot=new $0(D,ft,b,Et),wt=new K0(D,ot,ft,Et,b),Ut=new J0(D,vt,O),St=new G0(M),Mt=new M1(E,Z,xt,vt,Et,St),It=new H1(E,M),Ft=new b1,_t=new R1(xt),kt=new N0(E,Z,V,wt,p,c),zt=new F1(E,wt,vt),Bt=new W1(D,b,vt,V),ee=new B0(D,xt,b),tt=new Z0(D,xt,b),b.programs=Mt.programs,E.capabilities=vt,E.extensions=xt,E.properties=M,E.renderLists=Ft,E.shadowMap=zt,E.state=V,E.info=b}yt(),x!==1009&&(S=new tg(x,e.width,e.height,r,s));const mt=new k1(E,D);this.xr=mt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=xt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=xt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(it,z,!1))},this.getSize=function(P){return P.set(it,z)},this.setSize=function(P,rt,dt=!0){if(mt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=P,z=rt,e.width=Math.floor(P*j),e.height=Math.floor(rt*j),dt===!0&&(e.style.width=P+"px",e.style.height=rt+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,P,rt)},this.getDrawingBufferSize=function(P){return P.set(it*j,z*j).floor()},this.setDrawingBufferSize=function(P,rt,dt){it=P,z=rt,j=dt,e.width=Math.floor(P*dt),e.height=Math.floor(rt*dt),this.setViewport(0,0,P,rt)},this.setEffects=function(P){if(x===1009){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let rt=0;rt<P.length;rt++)if(P[rt].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(w)},this.setViewport=function(P,rt,dt,ut){P.isVector4?w.set(P.x,P.y,P.z,P.w):w.set(P,rt,dt,ut),V.viewport(L.copy(w).multiplyScalar(j).round())},this.getScissor=function(P){return P.copy(I)},this.setScissor=function(P,rt,dt,ut){P.isVector4?I.set(P.x,P.y,P.z,P.w):I.set(P,rt,dt,ut),V.scissor(U.copy(I).multiplyScalar(j).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(P){V.setScissorTest(Y=P)},this.setOpaqueSort=function(P){F=P},this.setTransparentSort=function(P){q=P},this.getClearColor=function(P){return P.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(P=!0,rt=!0,dt=!0){let ut=0;if(P){let ct=!1;if(N!==null){const Pt=N.texture.format;ct=d.has(Pt)}if(ct){const Pt=N.texture.type,Nt=g.has(Pt),Dt=kt.getClearColor(),Vt=kt.getClearAlpha(),Xt=Dt.r,Kt=Dt.g,ne=Dt.b;Nt?(_[0]=Xt,_[1]=Kt,_[2]=ne,_[3]=Vt,D.clearBufferuiv(D.COLOR,0,_)):(y[0]=Xt,y[1]=Kt,y[2]=ne,y[3]=Vt,D.clearBufferiv(D.COLOR,0,y))}else ut|=D.COLOR_BUFFER_BIT}rt&&(ut|=D.DEPTH_BUFFER_BIT),dt&&(ut|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&D.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Se,!1),kt.dispose(),Ft.dispose(),_t.dispose(),M.dispose(),Z.dispose(),wt.dispose(),Et.dispose(),Bt.dispose(),Mt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Dc),mt.removeEventListener("sessionend",Lc),gr.stop()};function Gt(P){P.preventDefault(),Sa("WebGLRenderer: Context Lost."),B=!0}function Jt(){Sa("WebGLRenderer: Context Restored."),B=!1;const P=b.autoReset,rt=zt.enabled,dt=zt.autoUpdate,ut=zt.needsUpdate,ct=zt.type;yt(),b.autoReset=P,zt.enabled=rt,zt.autoUpdate=dt,zt.needsUpdate=ut,zt.type=ct}function Se(P){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function he(P){const rt=P.target;rt.removeEventListener("dispose",he),wi(rt)}function wi(P){Ei(P),M.remove(P)}function Ei(P){const rt=M.get(P).programs;rt!==void 0&&(rt.forEach(function(dt){Mt.releaseProgram(dt)}),P.isShaderMaterial&&Mt.releaseShaderCache(P))}this.renderBufferDirect=function(P,rt,dt,ut,ct,Pt){rt===null&&(rt=st);const Nt=ct.isMesh&&ct.matrixWorld.determinant()<0,Dt=hh(P,rt,dt,ut,ct);V.setMaterial(ut,Nt);let Vt=dt.index,Xt=1;if(ut.wireframe===!0){if(Vt=ot.getWireframeAttribute(dt),Vt===void 0)return;Xt=2}const Kt=dt.drawRange,ne=dt.attributes.position;let qt=Kt.start*Xt,ge=(Kt.start+Kt.count)*Xt;Pt!==null&&(qt=Math.max(qt,Pt.start*Xt),ge=Math.min(ge,(Pt.start+Pt.count)*Xt)),Vt!==null?(qt=Math.max(qt,0),ge=Math.min(ge,Vt.count)):ne!=null&&(qt=Math.max(qt,0),ge=Math.min(ge,ne.count));const Ne=ge-qt;if(Ne<0||Ne===1/0)return;Et.setup(ct,ut,Dt,dt,Vt);let De,xe=ee;if(Vt!==null&&(De=ft.get(Vt),xe=tt,xe.setIndex(De)),ct.isMesh)ut.wireframe===!0?(V.setLineWidth(ut.wireframeLinewidth*lt()),xe.setMode(D.LINES)):xe.setMode(D.TRIANGLES);else if(ct.isLine){let Ke=ut.linewidth;Ke===void 0&&(Ke=1),V.setLineWidth(Ke*lt()),ct.isLineSegments?xe.setMode(D.LINES):ct.isLineLoop?xe.setMode(D.LINE_LOOP):xe.setMode(D.LINE_STRIP)}else ct.isPoints?xe.setMode(D.POINTS):ct.isSprite&&xe.setMode(D.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)ba("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))xe.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{const Ke=ct._multiDrawStarts,Wt=ct._multiDrawCounts,yn=ct._multiDrawCount,ce=Vt?ft.get(Vt).bytesPerElement:1,Zn=M.get(ut).currentProgram.getUniforms();for(let ai=0;ai<yn;ai++)Zn.setValue(D,"_gl_DrawID",ai),xe.render(Ke[ai]/ce,Wt[ai])}else if(ct.isInstancedMesh)xe.renderInstances(qt,Ne,ct.count);else if(dt.isInstancedBufferGeometry){const Ke=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Wt=Math.min(dt.instanceCount,Ke);xe.renderInstances(qt,Ne,Wt)}else xe.render(qt,Ne)};function Pc(P,rt,dt){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,So(P,rt,dt),P.side=0,P.needsUpdate=!0,So(P,rt,dt),P.side=2):So(P,rt,dt)}this.compile=function(P,rt,dt=null){dt===null&&(dt=P),T=_t.get(dt),T.init(rt),C.push(T),dt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(T.pushLight(ct),ct.castShadow&&T.pushShadow(ct))}),P!==dt&&P.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(T.pushLight(ct),ct.castShadow&&T.pushShadow(ct))}),T.setupLights();const ut=new Set;return P.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;const Pt=ct.material;if(Pt)if(Array.isArray(Pt))for(let Nt=0;Nt<Pt.length;Nt++){const Dt=Pt[Nt];Pc(Dt,dt,ct),ut.add(Dt)}else Pc(Pt,dt,ct),ut.add(Pt)}),T=C.pop(),ut},this.compileAsync=function(P,rt,dt=null){const ut=this.compile(P,rt,dt);return new Promise(ct=>{function Pt(){if(ut.forEach(function(Nt){M.get(Nt).currentProgram.isReady()&&ut.delete(Nt)}),ut.size===0){ct(P);return}setTimeout(Pt,10)}xt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ka=null;function fh(P){Ka&&Ka(P)}function Dc(){gr.stop()}function Lc(){gr.start()}const gr=new qf;gr.setAnimationLoop(fh),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(P){Ka=P,mt.setAnimationLoop(P),P===null?gr.stop():gr.start()},mt.addEventListener("sessionstart",Dc),mt.addEventListener("sessionend",Lc),this.render=function(P,rt){if(rt!==void 0&&rt.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;const dt=mt.enabled===!0&&mt.isPresenting===!0,ut=S!==null&&(N===null||dt)&&S.begin(E,N);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(rt),rt=mt.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,rt,N),T=_t.get(P,C.length),T.init(rt),C.push(T),K.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),at.setFromProjectionMatrix(K,2e3,rt.reversedDepth),pt=this.localClippingEnabled,ht=St.init(this.clippingPlanes,pt),v=Ft.get(P,A.length),v.init(),A.push(v),mt.enabled===!0&&mt.isPresenting===!0){const Nt=E.xr.getDepthSensingMesh();Nt!==null&&Qa(Nt,rt,-1/0,E.sortObjects)}Qa(P,rt,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(F,q),et=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,et&&kt.addToRenderList(v,P),this.info.render.frame++,ht===!0&&St.beginShadows();const ct=T.state.shadowsArray;if(zt.render(ct,P,rt),ht===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ut&&S.hasRenderPass())===!1){const Nt=v.opaque,Dt=v.transmissive;if(T.setupLights(),rt.isArrayCamera){const Vt=rt.cameras;if(Dt.length>0)for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ne=Vt[Xt];Fc(Nt,Dt,P,ne)}et&&kt.render(P);for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ne=Vt[Xt];Ic(v,P,ne,ne.viewport)}}else Dt.length>0&&Fc(Nt,Dt,P,rt),et&&kt.render(P),Ic(v,P,rt)}N!==null&&k===0&&(O.updateMultisampleRenderTarget(N),O.updateRenderTargetMipmap(N)),ut&&S.end(E),P.isScene===!0&&P.onAfterRender(E,P,rt),Et.resetDefaultState(),H=-1,G=null,C.pop(),C.length>0?(T=C[C.length-1],ht===!0&&St.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function Qa(P,rt,dt,ut){if(P.visible===!1)return;if(P.layers.test(rt.layers)){if(P.isGroup)dt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(rt);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||at.intersectsSprite(P)){ut&&J.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);const Nt=wt.update(P),Dt=P.material;Dt.visible&&v.push(P,Nt,Dt,dt,J.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||at.intersectsObject(P))){const Nt=wt.update(P),Dt=P.material;if(ut&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),J.copy(P.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),J.copy(Nt.boundingSphere.center)),J.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(Dt)){const Vt=Nt.groups;for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ne=Vt[Xt],qt=Dt[ne.materialIndex];qt&&qt.visible&&v.push(P,Nt,qt,dt,J.z,ne)}}else Dt.visible&&v.push(P,Nt,Dt,dt,J.z,null)}}const Pt=P.children;for(let Nt=0,Dt=Pt.length;Nt<Dt;Nt++)Qa(Pt[Nt],rt,dt,ut)}function Ic(P,rt,dt,ut){const{opaque:ct,transmissive:Pt,transparent:Nt}=P;T.setupLightsView(dt),ht===!0&&St.setGlobalState(E.clippingPlanes,dt),ut&&V.viewport(L.copy(ut)),ct.length>0&&yo(ct,rt,dt),Pt.length>0&&yo(Pt,rt,dt),Nt.length>0&&yo(Nt,rt,dt),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Fc(P,rt,dt,ut){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ut.id]===void 0){const qt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ut.id]=new qn(1,1,{generateMipmaps:!0,type:qt?1016:1009,minFilter:1008,samples:vt.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const Pt=T.state.transmissionRenderTarget[ut.id],Nt=ut.viewport||L;Pt.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);const Dt=E.getRenderTarget(),Vt=E.getActiveCubeFace(),Xt=E.getActiveMipmapLevel();E.setRenderTarget(Pt),E.getClearColor(W),$=E.getClearAlpha(),$<1&&E.setClearColor(16777215,.5),E.clear(),et&&kt.render(dt);const Kt=E.toneMapping;E.toneMapping=0;const ne=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),T.setupLightsView(ut),ht===!0&&St.setGlobalState(E.clippingPlanes,ut),yo(P,dt,ut),O.updateMultisampleRenderTarget(Pt),O.updateRenderTargetMipmap(Pt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ge=0,Ne=rt.length;ge<Ne;ge++){const De=rt[ge],{object:xe,geometry:Ke,material:Wt,group:yn}=De;if(Wt.side===2&&xe.layers.test(ut.layers)){const ce=Wt.side;Wt.side=1,Wt.needsUpdate=!0,Uc(xe,dt,ut,Ke,Wt,yn),Wt.side=ce,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(O.updateMultisampleRenderTarget(Pt),O.updateRenderTargetMipmap(Pt))}E.setRenderTarget(Dt,Vt,Xt),E.setClearColor(W,$),ne!==void 0&&(ut.viewport=ne),E.toneMapping=Kt}function yo(P,rt,dt){const ut=rt.isScene===!0?rt.overrideMaterial:null;for(let ct=0,Pt=P.length;ct<Pt;ct++){const Nt=P[ct],{object:Dt,geometry:Vt,group:Xt}=Nt;let Kt=Nt.material;Kt.allowOverride===!0&&ut!==null&&(Kt=ut),Dt.layers.test(dt.layers)&&Uc(Dt,rt,dt,Vt,Kt,Xt)}}function Uc(P,rt,dt,ut,ct,Pt){P.onBeforeRender(E,rt,dt,ut,ct,Pt),P.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ct.onBeforeRender(E,rt,dt,ut,P,Pt),ct.transparent===!0&&ct.side===2&&ct.forceSinglePass===!1?(ct.side=1,ct.needsUpdate=!0,E.renderBufferDirect(dt,rt,ut,ct,P,Pt),ct.side=0,ct.needsUpdate=!0,E.renderBufferDirect(dt,rt,ut,ct,P,Pt),ct.side=2):E.renderBufferDirect(dt,rt,ut,ct,P,Pt),P.onAfterRender(E,rt,dt,ut,ct,Pt)}function So(P,rt,dt){rt.isScene!==!0&&(rt=st);const ut=M.get(P),ct=T.state.lights,Pt=T.state.shadowsArray,Nt=ct.state.version,Dt=Mt.getParameters(P,ct.state,Pt,rt,dt),Vt=Mt.getProgramCacheKey(Dt);let Xt=ut.programs;ut.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?rt.environment:null,ut.fog=rt.fog;const Kt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ut.envMap=Z.get(P.envMap||ut.environment,Kt),ut.envMapRotation=ut.environment!==null&&P.envMap===null?rt.environmentRotation:P.envMapRotation,Xt===void 0&&(P.addEventListener("dispose",he),Xt=new Map,ut.programs=Xt);let ne=Xt.get(Vt);if(ne!==void 0){if(ut.currentProgram===ne&&ut.lightsStateVersion===Nt)return Oc(P,Dt),ne}else Dt.uniforms=Mt.getUniforms(P),P.onBeforeCompile(Dt,E),ne=Mt.acquireProgram(Dt,Vt),Xt.set(Vt,ne),ut.uniforms=Dt.uniforms;const qt=ut.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qt.clippingPlanes=St.uniform),Oc(P,Dt),ut.needsLights=ph(P),ut.lightsStateVersion=Nt,ut.needsLights&&(qt.ambientLightColor.value=ct.state.ambient,qt.lightProbe.value=ct.state.probe,qt.directionalLights.value=ct.state.directional,qt.directionalLightShadows.value=ct.state.directionalShadow,qt.spotLights.value=ct.state.spot,qt.spotLightShadows.value=ct.state.spotShadow,qt.rectAreaLights.value=ct.state.rectArea,qt.ltc_1.value=ct.state.rectAreaLTC1,qt.ltc_2.value=ct.state.rectAreaLTC2,qt.pointLights.value=ct.state.point,qt.pointLightShadows.value=ct.state.pointShadow,qt.hemisphereLights.value=ct.state.hemi,qt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,qt.spotLightMatrix.value=ct.state.spotLightMatrix,qt.spotLightMap.value=ct.state.spotLightMap,qt.pointShadowMatrix.value=ct.state.pointShadowMatrix),ut.currentProgram=ne,ut.uniformsList=null,ne}function Nc(P){if(P.uniformsList===null){const rt=P.currentProgram.getUniforms();P.uniformsList=fa.seqWithValue(rt.seq,P.uniforms)}return P.uniformsList}function Oc(P,rt){const dt=M.get(P);dt.outputColorSpace=rt.outputColorSpace,dt.batching=rt.batching,dt.batchingColor=rt.batchingColor,dt.instancing=rt.instancing,dt.instancingColor=rt.instancingColor,dt.instancingMorph=rt.instancingMorph,dt.skinning=rt.skinning,dt.morphTargets=rt.morphTargets,dt.morphNormals=rt.morphNormals,dt.morphColors=rt.morphColors,dt.morphTargetsCount=rt.morphTargetsCount,dt.numClippingPlanes=rt.numClippingPlanes,dt.numIntersection=rt.numClipIntersection,dt.vertexAlphas=rt.vertexAlphas,dt.vertexTangents=rt.vertexTangents,dt.toneMapping=rt.toneMapping}function hh(P,rt,dt,ut,ct){rt.isScene!==!0&&(rt=st),O.resetTextureUnits();const Pt=rt.fog,Nt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?rt.environment:null,Dt=N===null?E.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ts,Vt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,Xt=Z.get(ut.envMap||Nt,Vt),Kt=ut.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,ne=!!dt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),qt=!!dt.morphAttributes.position,ge=!!dt.morphAttributes.normal,Ne=!!dt.morphAttributes.color;let De=0;ut.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(De=E.toneMapping);const xe=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ke=xe!==void 0?xe.length:0,Wt=M.get(ut),yn=T.state.lights;if(ht===!0&&(pt===!0||P!==G)){const qe=P===G&&ut.id===H;St.setState(ut,P,qe)}let ce=!1;ut.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==yn.state.version||Wt.outputColorSpace!==Dt||ct.isBatchedMesh&&Wt.batching===!1||!ct.isBatchedMesh&&Wt.batching===!0||ct.isBatchedMesh&&Wt.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&Wt.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&Wt.instancing===!1||!ct.isInstancedMesh&&Wt.instancing===!0||ct.isSkinnedMesh&&Wt.skinning===!1||!ct.isSkinnedMesh&&Wt.skinning===!0||ct.isInstancedMesh&&Wt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Wt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Wt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Wt.instancingMorph===!1&&ct.morphTexture!==null||Wt.envMap!==Xt||ut.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==St.numPlanes||Wt.numIntersection!==St.numIntersection)||Wt.vertexAlphas!==Kt||Wt.vertexTangents!==ne||Wt.morphTargets!==qt||Wt.morphNormals!==ge||Wt.morphColors!==Ne||Wt.toneMapping!==De||Wt.morphTargetsCount!==Ke)&&(ce=!0):(ce=!0,Wt.__version=ut.version);let Zn=Wt.currentProgram;ce===!0&&(Zn=So(ut,rt,ct));let ai=!1,xr=!1,Gr=!1;const Me=Zn.getUniforms(),Je=Wt.uniforms;if(V.useProgram(Zn.program)&&(ai=!0,xr=!0,Gr=!0),ut.id!==H&&(H=ut.id,xr=!0),ai||G!==P){V.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",P.projectionMatrix),Me.setValue(D,"viewMatrix",P.matrixWorldInverse);const Gi=Me.map.cameraPosition;Gi!==void 0&&Gi.setValue(D,Q.setFromMatrixPosition(P.matrixWorld)),vt.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Me.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),G!==P&&(G=P,xr=!0,Gr=!0)}if(Wt.needsLights&&(yn.state.directionalShadowMap.length>0&&Me.setValue(D,"directionalShadowMap",yn.state.directionalShadowMap,O),yn.state.spotShadowMap.length>0&&Me.setValue(D,"spotShadowMap",yn.state.spotShadowMap,O),yn.state.pointShadowMap.length>0&&Me.setValue(D,"pointShadowMap",yn.state.pointShadowMap,O)),ct.isSkinnedMesh){Me.setOptional(D,ct,"bindMatrix"),Me.setOptional(D,ct,"bindMatrixInverse");const qe=ct.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Me.setValue(D,"boneTexture",qe.boneTexture,O))}ct.isBatchedMesh&&(Me.setOptional(D,ct,"batchingTexture"),Me.setValue(D,"batchingTexture",ct._matricesTexture,O),Me.setOptional(D,ct,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",ct._indirectTexture,O),Me.setOptional(D,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",ct._colorsTexture,O));const zi=dt.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&Ut.update(ct,dt,Zn),(xr||Wt.receiveShadow!==ct.receiveShadow)&&(Wt.receiveShadow=ct.receiveShadow,Me.setValue(D,"receiveShadow",ct.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&rt.environment!==null&&(Je.envMapIntensity.value=rt.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=q1()),xr&&(Me.setValue(D,"toneMappingExposure",E.toneMappingExposure),Wt.needsLights&&dh(Je,Gr),Pt&&ut.fog===!0&&It.refreshFogUniforms(Je,Pt),It.refreshMaterialUniforms(Je,ut,j,z,T.state.transmissionRenderTarget[P.id]),fa.upload(D,Nc(Wt),Je,O)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(fa.upload(D,Nc(Wt),Je,O),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Me.setValue(D,"center",ct.center),Me.setValue(D,"modelViewMatrix",ct.modelViewMatrix),Me.setValue(D,"normalMatrix",ct.normalMatrix),Me.setValue(D,"modelMatrix",ct.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const qe=ut.uniformsGroups;for(let Gi=0,kr=qe.length;Gi<kr;Gi++){const Bc=qe[Gi];Bt.update(Bc,Zn),Bt.bind(Bc,Zn)}}return Zn}function dh(P,rt){P.ambientLightColor.needsUpdate=rt,P.lightProbe.needsUpdate=rt,P.directionalLights.needsUpdate=rt,P.directionalLightShadows.needsUpdate=rt,P.pointLights.needsUpdate=rt,P.pointLightShadows.needsUpdate=rt,P.spotLights.needsUpdate=rt,P.spotLightShadows.needsUpdate=rt,P.rectAreaLights.needsUpdate=rt,P.hemisphereLights.needsUpdate=rt}function ph(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(P,rt,dt){const ut=M.get(P);ut.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),M.get(P.texture).__webglTexture=rt,M.get(P.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:dt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,rt){const dt=M.get(P);dt.__webglFramebuffer=rt,dt.__useDefaultFramebuffer=rt===void 0};const mh=D.createFramebuffer();this.setRenderTarget=function(P,rt=0,dt=0){N=P,R=rt,k=dt;let ut=null,ct=!1,Pt=!1;if(P){const Dt=M.get(P);if(Dt.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(D.FRAMEBUFFER,Dt.__webglFramebuffer),L.copy(P.viewport),U.copy(P.scissor),nt=P.scissorTest,V.viewport(L),V.scissor(U),V.setScissorTest(nt),H=-1;return}else if(Dt.__webglFramebuffer===void 0)O.setupRenderTarget(P);else if(Dt.__hasExternalTextures)O.rebindTextures(P,M.get(P.texture).__webglTexture,M.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Kt=P.depthTexture;if(Dt.__boundDepthTexture!==Kt){if(Kt!==null&&M.has(Kt)&&(P.width!==Kt.image.width||P.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(P)}}const Vt=P.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Pt=!0);const Xt=M.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[rt])?ut=Xt[rt][dt]:ut=Xt[rt],ct=!0):P.samples>0&&O.useMultisampledRTT(P)===!1?ut=M.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?ut=Xt[dt]:ut=Xt,L.copy(P.viewport),U.copy(P.scissor),nt=P.scissorTest}else L.copy(w).multiplyScalar(j).floor(),U.copy(I).multiplyScalar(j).floor(),nt=Y;if(dt!==0&&(ut=mh),V.bindFramebuffer(D.FRAMEBUFFER,ut)&&V.drawBuffers(P,ut),V.viewport(L),V.scissor(U),V.setScissorTest(nt),ct){const Dt=M.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt.__webglTexture,dt)}else if(Pt){const Dt=rt;for(let Vt=0;Vt<P.textures.length;Vt++){const Xt=M.get(P.textures[Vt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Vt,Xt.__webglTexture,dt,Dt)}}else if(P!==null&&dt!==0){const Dt=M.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,dt)}H=-1},this.readRenderTargetPixels=function(P,rt,dt,ut,ct,Pt,Nt,Dt=0){if(!(P&&P.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=M.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Nt!==void 0&&(Vt=Vt[Nt]),Vt){V.bindFramebuffer(D.FRAMEBUFFER,Vt);try{const Xt=P.textures[Dt],Kt=Xt.format,ne=Xt.type;if(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt),!vt.textureFormatReadable(Kt)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(ne)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=P.width-ut&&dt>=0&&dt<=P.height-ct&&D.readPixels(rt,dt,ut,ct,Tt.convert(Kt),Tt.convert(ne),Pt)}finally{const Xt=N!==null?M.get(N).__webglFramebuffer:null;V.bindFramebuffer(D.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(P,rt,dt,ut,ct,Pt,Nt,Dt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=M.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Nt!==void 0&&(Vt=Vt[Nt]),Vt)if(rt>=0&&rt<=P.width-ut&&dt>=0&&dt<=P.height-ct){V.bindFramebuffer(D.FRAMEBUFFER,Vt);const Xt=P.textures[Dt],Kt=Xt.format,ne=Xt.type;if(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Dt),!vt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qt),D.bufferData(D.PIXEL_PACK_BUFFER,Pt.byteLength,D.STREAM_READ),D.readPixels(rt,dt,ut,ct,Tt.convert(Kt),Tt.convert(ne),0);const ge=N!==null?M.get(N).__webglFramebuffer:null;V.bindFramebuffer(D.FRAMEBUFFER,ge);const Ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Mh(D,Ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pt),D.deleteBuffer(qt),D.deleteSync(Ne),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,rt=null,dt=0){const ut=Math.pow(2,-dt),ct=Math.floor(P.image.width*ut),Pt=Math.floor(P.image.height*ut),Nt=rt!==null?rt.x:0,Dt=rt!==null?rt.y:0;O.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,dt,0,0,Nt,Dt,ct,Pt),V.unbindTexture()};const gh=D.createFramebuffer(),xh=D.createFramebuffer();this.copyTextureToTexture=function(P,rt,dt=null,ut=null,ct=0,Pt=0){let Nt,Dt,Vt,Xt,Kt,ne,qt,ge,Ne;const De=P.isCompressedTexture?P.mipmaps[Pt]:P.image;if(dt!==null)Nt=dt.max.x-dt.min.x,Dt=dt.max.y-dt.min.y,Vt=dt.isBox3?dt.max.z-dt.min.z:1,Xt=dt.min.x,Kt=dt.min.y,ne=dt.isBox3?dt.min.z:0;else{const Je=Math.pow(2,-ct);Nt=Math.floor(De.width*Je),Dt=Math.floor(De.height*Je),P.isDataArrayTexture?Vt=De.depth:P.isData3DTexture?Vt=Math.floor(De.depth*Je):Vt=1,Xt=0,Kt=0,ne=0}ut!==null?(qt=ut.x,ge=ut.y,Ne=ut.z):(qt=0,ge=0,Ne=0);const xe=Tt.convert(rt.format),Ke=Tt.convert(rt.type);let Wt;rt.isData3DTexture?(O.setTexture3D(rt,0),Wt=D.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(O.setTexture2DArray(rt,0),Wt=D.TEXTURE_2D_ARRAY):(O.setTexture2D(rt,0),Wt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,rt.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,rt.unpackAlignment);const yn=D.getParameter(D.UNPACK_ROW_LENGTH),ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zn=D.getParameter(D.UNPACK_SKIP_PIXELS),ai=D.getParameter(D.UNPACK_SKIP_ROWS),xr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,De.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,De.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ne);const Gr=P.isDataArrayTexture||P.isData3DTexture,Me=rt.isDataArrayTexture||rt.isData3DTexture;if(P.isDepthTexture){const Je=M.get(P),zi=M.get(rt),qe=M.get(Je.__renderTarget),Gi=M.get(zi.__renderTarget);V.bindFramebuffer(D.READ_FRAMEBUFFER,qe.__webglFramebuffer),V.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let kr=0;kr<Vt;kr++)Gr&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,M.get(P).__webglTexture,ct,ne+kr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,M.get(rt).__webglTexture,Pt,Ne+kr)),D.blitFramebuffer(Xt,Kt,Nt,Dt,qt,ge,Nt,Dt,D.DEPTH_BUFFER_BIT,D.NEAREST);V.bindFramebuffer(D.READ_FRAMEBUFFER,null),V.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ct!==0||P.isRenderTargetTexture||M.has(P)){const Je=M.get(P),zi=M.get(rt);V.bindFramebuffer(D.READ_FRAMEBUFFER,gh),V.bindFramebuffer(D.DRAW_FRAMEBUFFER,xh);for(let qe=0;qe<Vt;qe++)Gr?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,ct,ne+qe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,ct),Me?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,zi.__webglTexture,Pt,Ne+qe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,zi.__webglTexture,Pt),ct!==0?D.blitFramebuffer(Xt,Kt,Nt,Dt,qt,ge,Nt,Dt,D.COLOR_BUFFER_BIT,D.NEAREST):Me?D.copyTexSubImage3D(Wt,Pt,qt,ge,Ne+qe,Xt,Kt,Nt,Dt):D.copyTexSubImage2D(Wt,Pt,qt,ge,Xt,Kt,Nt,Dt);V.bindFramebuffer(D.READ_FRAMEBUFFER,null),V.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Me?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(Wt,Pt,qt,ge,Ne,Nt,Dt,Vt,xe,Ke,De.data):rt.isCompressedArrayTexture?D.compressedTexSubImage3D(Wt,Pt,qt,ge,Ne,Nt,Dt,Vt,xe,De.data):D.texSubImage3D(Wt,Pt,qt,ge,Ne,Nt,Dt,Vt,xe,Ke,De):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pt,qt,ge,Nt,Dt,xe,Ke,De.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pt,qt,ge,De.width,De.height,xe,De.data):D.texSubImage2D(D.TEXTURE_2D,Pt,qt,ge,Nt,Dt,xe,Ke,De);D.pixelStorei(D.UNPACK_ROW_LENGTH,yn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ai),D.pixelStorei(D.UNPACK_SKIP_IMAGES,xr),Pt===0&&rt.generateMipmaps&&D.generateMipmap(Wt),V.unbindTexture()},this.initRenderTarget=function(P){M.get(P).__webglFramebuffer===void 0&&O.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?O.setTextureCube(P,0):P.isData3DTexture?O.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?O.setTexture2DArray(P,0):O.setTexture2D(P,0),V.unbindTexture()},this.resetState=function(){R=0,k=0,N=null,V.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}function $1(i){const t={value:new X(-1,-1,0)};return i.material.onBeforeCompile=e=>{e.uniforms.pickupFocus=t,e.vertexShader=`uniform vec3 pickupFocus; varying float gleam;
`+e.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   float id=float(gl_InstanceID);
   bool chosen=id>=pickupFocus.x && id<pickupFocus.y;
   float nearItem=1.-smoothstep(2.,6.,length(mvPosition.xyz));
   float pulse=.5+.5*sin(pickupFocus.z*2.9+instanceMatrix[3].x);
   gleam=chosen ? .67+.19*pulse : nearItem*(.12+.14*pulse);
  `),e.fragmentShader=`varying float gleam;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
   float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.55);
   outgoingLight+=vec3(1.,.68,.26)*gleam*(.105+1.65*rim);
   #include <opaque_fragment>
  `)},(e,n)=>t.value.set(e?.first??-1,e?e.first+e.parts.length:-1,n)}function Z1(i,t){const e=document.getElementById("chimes");try{e.value=localStorage.getItem("wildreach.chimes")??"35"}catch{}const n=matchMedia("(prefers-reduced-motion: reduce)");let r=-1,s=0;function o(){if(+e.value&&window.AudioContext){const c=t();c.state==="suspended"&&c.resume().catch(()=>{})}}for(const c of["pointerdown","pointerup","keydown"])addEventListener(c,o,{capture:!0});function a(){if(!+e.value||!window.AudioContext)return;const c=t(),l=c.currentTime;if(l-r<.11)return;s=l-r<1.6?(s+1)%5:0,r=l;const u=[523.25,587.33,659.25,784,880][s];for(const[h,f,m]of[[0,1,1],[.064,1.5,.62],[.067,3,.105]]){const p=c.createOscillator(),x=c.createGain(),d=l+h;p.frequency.value=u*f,x.gain.setValueAtTime(0,d),x.gain.linearRampToValueAtTime(m*e.value*.001,d+.009),x.gain.exponentialRampToValueAtTime(1e-5,d+.51),p.connect(x).connect(c.destination),p.start(d),p.stop(d+.52)}}return e.onchange=()=>{try{localStorage.setItem("wildreach.chimes",e.value)}catch{}o(),a()},c=>{a();let l=.5,u=.39;if(c){i.updateMatrixWorld();const f=new X(c.x,c.y+(c.top??.2)*.65,c.z).project(i);f.z>0&&f.z<1&&Math.abs(f.x)<1&&Math.abs(f.y)<1&&(l=(f.x+1)/2,u=Math.min(.78,(1-f.y)/2))}const h=document.createElement("div");h.className="pickupSpark",h.style.left=l*100+"%",h.style.top=u*100+"%",document.body.append(h);for(let f=0;f<(n.matches?1:7);f++){const m=document.createElement("i");h.append(m);const p=f*2.4+Math.random()*.36,x=f?16+Math.random()*27:0,d=x*Math.cos(p),g=x*Math.sin(p),_=y=>"translate("+d*y+"px,"+(g*y-26*y)+"px) scale("+(f?.38+Math.random()*.44:1.18)+")";m.animate(n.matches?[{opacity:1},{opacity:0}]:[{opacity:0,transform:"scale(.1)"},{opacity:1,transform:_(.65),offset:.3},{opacity:.95,transform:_(.86),offset:.48},{opacity:0,transform:"translate("+d+"px,"+(g-41)+"px) scale(0)"}],{duration:510,delay:f*22,fill:"both"})}setTimeout(()=>h.remove(),710)}}const Vn=265,Ca=2/3,ni=new Float32Array(Vn*Vn),Ps=new Is(new Uint8Array(Vn*Vn),Vn,Vn,1028);Ps.minFilter=Ps.magFilter=1006;Ps.needsUpdate=!0;let lo,Kf;function j1(i){lo=i,Kf=i.attributes.position.array.slice(),lo.setAttribute("cut",new Pe(ni,1))}function J1(i,t){return Math.round((t+88)/Ca)*Vn+Math.round((i+88)/Ca)}function ie(i,t){if(Math.abs(i)>=88||Math.abs(t)>=88)return 0;const e=(i+88)/Ca,n=(t+88)/Ca,r=e%1,s=n%1,o=Math.floor(e)+Vn*Math.floor(n);return r+s<=1?ni[o]*(1-r-s)+ni[o+1]*r+ni[o+Vn]*s:ni[o+Vn+1]*(r+s-1)+ni[o+1]*(1-s)+ni[o+Vn]*(1-r)}function K1(i,t,e){const n=t.edits,r=t.found,s=lo.attributes.position;function o(l,u){ni[l]=u,Ps.image.data[l]=Math.min(255,u*1100),s.setY(l,Kf[l*3+1]-u)}function a(){s.needsUpdate=lo.attributes.cut.needsUpdate=Ps.needsUpdate=!0,lo.computeVertexNormals()}for(const[l,u]of Object.entries(n))o(+l,u);a();function c(l,u,h){const f=J1(l,u);let m=!1;for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++){const y=f+g*Vn+_,v=s.getX(y),T=s.getZ(y),A=Math.hypot(l-v,u-T);if(A>=2.92||!h&&e(v,T))continue;const C=1-me.smoothstep(A,1.22,2.92),S=h?Math.max(0,ni[y]-1.2):Math.min(6,ni[y]+.75*C),E=Math.round(S*100)/100;Math.abs(E-ni[y])<.005||(E?n[y]=E:delete n[y],o(y,E),m=!0)}m&&a();const p=Math.round(ie(l,u)/.75),x=Math.round(l/3)+","+Math.round(u/3),d=m&&!h&&p>(r[x]||0);return d&&(r[x]=p),{changed:m,fresh:d,level:p}}return c}function Q1(i,t){function a(p,x,d,g,_,y,v,T=0,A=0){i(p-8,x+1.95,d+25,g,_,y,v,A,0,T)}const c=new ye(1,1,.1,32).rotateX(Math.PI/2);function l(p,x,d,g,_){t(c,p-8,x+1.95,d+25,g,g,1,_)}const u=new vn(1,0);function h(p,x,d,g){for(let _=0;_<g;_++){const y=p+.68*Math.sin(_*4.62),v=x+.124*Math.cos(_*16),T=d+.128*Math.cos(_*8);t(u,y-8,v+1.95,T+25,.183,.164,.16,_%2?4748073:2840366),t(u,y-8,v+2.048,T+25.1,.084,.085,.089,[16733512,16746389,16766826,16775132][_%4])}}a(0,1.58,-2.31,5.9,3.26,.2,16770483),a(-2.435,1.58,2.31,1.03,3.26,.2,16770483),a(-.21,1.58,2.31,.74,3.26,.2,16770483),a(2.51,1.58,2.31,.88,3.26,.2,16770483),a(-1.25,2.873,2.31,1.36,.68,.2,16770483),a(1.12,.5,2.31,1.94,1.03,.2,16770483),a(1.12,2.89,2.31,1.94,.63,.2,16770483);for(const p of[-1,1]){const x=p*2.85;a(x,.445,0,.2,.98,4.62,16770483),a(x,2.85,0,.2,.73,4.62,16770483),a(x,1.71,0,.2,1.56,1.05,16770483);for(const d of[-1,1])a(x,1.71,d*1.99,.2,1.56,.5,16770483)}for(let p=0;p<3;p++)for(let x=0;x<11;x++)x>=2&&x<=4||a(-2.78+x*.552,.083+p*.215,2.427,.539,.205,.164,[8681832,11508604,7957341][(x+p*2)%3]);for(let p=0;p<22;p++)a(0,3.21+.116*p,0,5.95-p*.266,.13,4.77,16770483);function f(p,x,d,g,_,y,v,T){const A=Math.atan2(g,_),C=Math.hypot(g,_);for(const S of[-1,1]){a(p+S*_*.5,x-g*.5,d,C+.08,.195,y,5844512,-S*A);for(let E=0;E<v;E++){const B=(E+.5)/v;for(let R=0;R<T;R++){const k=new Lt(2967638).multiplyScalar(1.04+.26*Math.sin(E*73+R*53));a(p+S*(B*_+.087),x-g*B+.136,d+((R+.5)/T-.5)*y,C/v+.067,.092,y/T-.009,k,-S*(A-.095))}}a(p+S*_*.5,x-g*.5,d+y*.5+.052,C+.19,.201,.158,8605746,-S*A),a(p+S*_*.5,x-g*.5-.074,d+y*.5+.146,C+.13,.032,.048,16107398,-S*A)}a(p,x+.169,d,.294,.176,y+.16,2967638)}f(0,5.86,0,3.07,3.61,6.18,16,19);for(const p of[-1,1]){a(2.82*p,1.76,2.444,.17,3.08,.15,5844512),a(p*1.94,3.53,2.431,1.43,.147,.156,5844512,p*.68),a(2.97*p,1.55,-2.3,.14,3.1,.17,5844512);for(let x=0;x<2;x++){const d=-1.13+x*2.26;for(const g of[-1,1])a(2.87*p,1.71,d+g*.582,.35,1.6,.114,5844512),a(2.87*p,1.71+g*.733,d,.41,.128,1.29,5844512);a(2.87*p,1.71,d,.18,1.44,.054,8605746),a(2.87*p,1.71,d,.18,.057,1.1,8605746)}}a(0,3.08,2.45,5.9,.166,.205,5844512),l(0,4.17,2.448,.678,5844512),l(0,4.17,2.509,.567,16761171),a(0,4.17,2.576,.071,1.18,.082,5844512),a(0,4.17,2.576,1.18,.071,.082,5844512);const m=-1.25;for(let p=0;p<3;p++)a(m,.058+p*.098,3.49-p*.254,2.26,.144+p*.092,.514,10918017);for(const p of[-1,1])a(m+p*.932,1.425,3.193,.146,2.43,.149,5844512),a(m+p*.693,2.396,3.197,.756,.112,.126,8605746,-p*.72);a(m,2.632,3.17,2.32,.172,.172,5844512),a(m,2.92,2.95,2.61,.134,1.48,2967638,0,.348);for(const p of[-1,1])a(m+.69*p,1.436,2.37,.13,2.3,.45,5844512),a(1.12+p*.905,1.8,2.38,.14,1.64,.43,5844512),a(1.12,1.8+p*.75,2.38,1.942,.136,.51,5844512),a(1.12+p*.288,1.8,2.39,.054,1.42,.145,8605746),a(1.12,1.8+p*.222,2.39,1.822,.056,.145,8605746);a(m,2.534,2.37,1.49,.146,.43,5844512),a(m,.17,2.53,1.46,.33,.53,8605746);for(const p of[-.065,2.318])for(let x=0;x<8;x++)a(p,1.177+.18*x,2.543,.375,.169,.11,1400927,-.029);a(1.115,.924,2.667,2.25,.305,.494,8605746),h(1.12,1.158,2.822,31);for(const p of[-2.534,2.54]){h(p,.344,2.924,17);for(let x=0;x<14;x++){const d=p+.167*Math.sin(x*4.71);t(u,d-8,2.37+x*.184,27.575,.19,.169,.114,x%2?5731364:2774566),x%3===0&&t(u,d-8,2.42+x*.184,27.703,.097,.079,.093,15960461)}}for(let p=0;p<14;p++)a(1.74,3.436+p*.212,-.71,.784,.207,.832,p%2?10254180:8873559);a(1.74,6.405,-.71,.954,.226,.996,4799288)}function tx(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.lineCap="round";let e=942;const n=()=>(e=e*16807%2147483647)/2147483647;function r(s,o,a,c,l){const u=Math.sin(a)*c,h=-Math.cos(a)*c;if(t.strokeStyle=l===0?"#ecffee":l===1?"#b6d5bf":"#789784",t.lineWidth=[2.4,5,8,12][l],t.beginPath(),t.moveTo(s,o),t.lineTo(s+u,o+h),t.stroke(),!l)return;const f=l===3?34:l===2?19:11;for(let m=0;m<f;m++){const p=(m+n())/f,x=a+(m%2?1:-1)*(.38+.75*n())*(1-.32*p);r(s+u*p,o+h*p,x,c*(.34+n()*.18)*(1-.74*p),l-1)}}return r(192,506,0,488,3),new lc(i)}function ex(i,t){const e=tx(),n=new kf({map:e,alphaTest:.3,side:2,alphaToCoverage:!0,vertexColors:!0}),s=matchMedia("(pointer:coarse)").matches?54:84,o=new re,a=[],c=[],l=[],u=[];for(let p=0;p<=3;p++){const x=p/3;for(let d=-1;d<=1;d++){a.push(d*.53,.14*Math.sin(x*Math.PI)-.135*Math.abs(d)-.19*x,x);const g=.49+.51*x-.1*Math.abs(d);c.push(g,g,g),l.push(d*.5+.5,x);const _=p*3+d+1;p&&d>-1&&u.push(_-4,_-1,_,_-4,_,_-3)}}o.setAttribute("position",new Yt(a,3)),o.setAttribute("uv",new Yt(l,2)),o.setAttribute("color",new Yt(c,3)),o.setIndex(u),o.computeVertexNormals();const h=new Map;for(const p of t){const x=Math.floor(p.x/32)+","+Math.floor(p.z/32);h.has(x)||h.set(x,[]),h.get(x).push(p)}const f=new fe,m=new Lt;for(const p of h.values()){const x=new mr(o,n,p.length*s);let d=0;for(const{x:g,y:_,z:y,h:v,snow:T,phase:A}of p){const C=.205+.083*A;for(let S=0;S<s;S++){const E=S/s,B=S*2.4+A*21,R=C*v*(1-.89*E)*(.9+.17*Math.sin(B*7));f.position.set(g,_+v*(.22+.77*E),y),f.rotation.set(.22-.88*E+.24*Math.sin(B*2),B,.16*Math.cos(B),"YXZ"),f.scale.set(R*1.21,R*1.35,R),f.updateMatrix(),x.setMatrixAt(d,f.matrix),m.set(T&&Math.sin(B*12)>-.44?15135999:1323827),T||m.lerp(new Lt(4551781),E*E*.73),x.setColorAt(d++,m.multiplyScalar(.84+A*.42+.18*Math.cos(B)))}}x.castShadow=x.receiveShadow=!0,i.add(x)}}const Ra=new Is(new Uint8Array(512*512),512,512,1028);Ra.needsUpdate=!0;function $u(i){const t=Ra.image.data;t.fill(0);for(const e of i){const n=256+e.x*2.85,r=256+e.z*2.85,s=e.kind==="fire"?3:2;for(let o=Math.floor(n-s);o<=n+s;o++)for(let a=Math.floor(r-s);a<=r+s;a++)Math.hypot(o+.5-n,a+.5-r)<s&&(t[a*512+o]=255)}Ra.needsUpdate=!0}function nx(i,t,e){const n=gc();return i.customProgramCacheKey=()=>t,i.onBeforeCompile=r=>{r.uniforms.landTime=e,r.uniforms.grain={value:n},r.vertexShader=`varying vec3 land;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),t==="terrain"&&(r.vertexShader=`attribute float cut; varying float dug;
`+r.vertexShader.replace("land=position;","land=position;dug=cut;")),r.uniforms.excavationMap={value:Ps},t==="props"&&(r.uniforms.footprints={value:Ra},r.vertexShader=`uniform sampler2D footprints;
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
   `)},i}let ui;function gc(){if(ui)return ui;let i=92;const t=Uint8Array.from({length:65536},()=>(i=i*16807%2147483647)%256);return ui=new Is(t,256,256,1028),ui.wrapS=ui.wrapT=1e3,ui.generateMipmaps=!0,ui.minFilter=1008,ui.magFilter=1006,ui.needsUpdate=!0,ui}function go(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new re;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m])}if(t){let m;if(e)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const m=i[f].index;for(let p=0;p<m.count;++p)h.push(m.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Zu(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const m=[];for(let x=0;x<o[u].length;++x)m.push(o[u][x][f]);const p=Zu(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Zu(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Pe(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,m=u.count;f<m;f++)for(let p=0;p<e;p++){const x=u.getComponent(f,p);a.setComponent(f+h,p,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function ix(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,y=a.length;_<y;_++){const v=a[_],T=i.attributes[v];c[v]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const A=i.morphAttributes[v];A&&(l[v]||(l[v]=[]),A.forEach((C,S)=>{const E=new C.array.constructor(C.count*C.itemSize);l[v][S]=new C.constructor(E,C.itemSize,C.normalized)}))}const m=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),d=m*x;for(let _=0;_<s;_++){const y=n?n.getX(_):_;let v="";for(let T=0,A=a.length;T<A;T++){const C=a[T],S=i.getAttribute(C),E=S.itemSize;for(let B=0;B<E;B++)v+=`${~~(S[h[B]](y)*x+d)},`}if(v in e)u.push(e[v]);else{for(let T=0,A=a.length;T<A;T++){const C=a[T],S=i.getAttribute(C),E=i.morphAttributes[C],B=S.itemSize,R=c[C],k=l[C];for(let N=0;N<B;N++){const H=h[N],G=f[N];if(R[G](o,S[H](y)),E)for(let L=0,U=E.length;L<U;L++)k[L][G](o,E[L][H](y))}}e[v]=o,u.push(o),o++}}const g=i.clone();for(const _ in i.attributes){const y=c[_];if(g.setAttribute(_,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),_ in l)for(let v=0;v<l[_].length;v++){const T=l[_][v];g.morphAttributes[_][v]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return g.setIndex(u),g}const{sin:Te,cos:ei,abs:an,hypot:er,max:ar,min:Zl,PI:nr}=Math,$t=(i,t=0,e=1)=>Zl(e,ar(t,i)),Ie=i=>i-176*Math.floor((i+88)/176);let Pa=2133;const Ht=()=>(Pa=Pa*16807%2147483647)/2147483647,jl=i=>-5+3*Te((i-33)*.24),Qf=(i,t)=>er((i-12)/24,t/32)-1+.044*Te(.41*i+.22*t)+.037*Te(.65*t);function Rt(i,t){i=Ie(i),t=Ie(t);const e=Qf(i,t),n=er(i,t),r=Te(i*.19+t*.09)+.65*ei(t*.27)+.32*Te(.56*i-.33*t),s=$t((t-27)/16)*$t((i+23)/16)*$t((19-i)/17);let o=Zl(2.2+r*.7,e*10)+s*3.2+ar(0,-t-33)*.36+ar(0,n-57)*.23;o+=$t((i-39)/10)*1.4*Te(.32*t+.09*i),o+=$t((-i-24)/16)*1.8*ei(.28*i+.17*t);const a=$t((er(i+8,t-25)-5)/4),c=ar(o*a+1.95*(1-a),Zl(.85,e*8)),l=me.smoothstep(ar(an(i),an(t)),70,88);if(!l)return c;const u=i*nr/88,h=t*nr/88;return c*(1-l)+l*(6+1.6*Te(4*u+3*h)+1.1*ei(6*h-u)+.55*Te(8*u-7*h))}const Ze=(i,t)=>t<-33+4*Te(i*.17)?3:i>39+3*Te(t*.21)?2:i<-25+3*ei(t*.19)?1:0,Yn=[["Amber Fields",0,42,0],["Emerald Jungle",-44,16,.5],["Sunstone Desert",54,21,-.18],["Frostpeak",5,-42,3.03],["Glasswater Lake",12,10,0],["Cottage porch",-9.25,29.72,0]];function rx(i,t,e){if(e<.43)return e<-.9?1608597:14929812;const n=Ze(i,t);return n?[0,5608263,15314016,14939647][n]:t>21&&an(i-jl(t))<1.22+.25*Te(2*t)?14394460:Te(.38*i+.3*t)+Te(t*.8-i*.16)>.5?11713860:9549369}const Ln=[];Yn.push(["Horizon Pass",81,0,nr/2]);function sx(i,t){const e=[],n=z=>nx(new Ee({vertexColors:!0,roughness:1,side:2}),z,t),r=n("props"),s=new Map,o=new un,a=new vn(1,2),c=new $n(1),l=new ye(.58,1,1,12).toNonIndexed(),u=a.attributes.position;for(let z=0;z<u.count;z++){const j=u.getX(z),F=u.getY(z),q=u.getZ(z),w=1+.105*Te(4*j+F)*ei(3*q-F)+.05*ei(F*7+q);u.setXYZ(z,j*w,F*w,q*w)}function h(z,j,F,q,w,I,Y,at,ht=0,pt=0,K=0){const Q=z.index?z.toNonIndexed():z.clone();Q.deleteAttribute("uv"),Q.scale(w,I,Y).rotateX(ht).rotateZ(K).rotateY(pt).translate(j,F,q);const J=new Lt(at),st=new Float32Array(Q.attributes.position.count*3);for(let lt=0;lt<st.length;lt+=3)J.toArray(st,lt);Q.setAttribute("color",new Pe(st,3));const et=Math.floor(j/24)+","+Math.floor(q/24);s.has(et)||s.set(et,[]),s.get(et).push(Q)}const f=(...z)=>h(o,...z),m=(...z)=>h(a,...z),p=[],x=[],d=new Lt;function g(z,j,F,q,w=1){p.push(...z,...j,...F),d.set(q).multiplyScalar(w);for(let I=0;I<3;I++)x.push(d.r,d.g,d.b)}const _=new oi(176,176,264,264).rotateX(-nr/2),y=_.attributes.position;for(let z=0;z<y.count;z++)y.setY(z,Rt(y.getX(z),y.getZ(z)));j1(_),_.computeVertexNormals(),_.setAttribute("color",new Pe(new Float32Array(y.count*3).fill(1),3));const v=U(_,n("terrain")),T=[v.clone(),v.clone(),v.clone()];T.forEach(z=>{z.castShadow=!1,i.add(z)});for(let z=0;z<30976*2;z++)Ht();for(let z=0;z<51;z++){const j=z*2.4,F=84+Ht()*38,q=Te(j)*F,w=ei(j)*F,I=15+Ht()*26+(w<-55?9:0),Y=20+Ht()*24;let at;const ht=Array.from({length:17},()=>.64+Ht()*.52);for(let pt=0;pt<6;pt++){const K=ht.map((Q,J)=>{const st=J*2*nr/17,et=pt/5,lt=Y*Q*(1-et)**1.37,D=q+ei(st)*lt+13*et*Te(j*8),gt=w+Te(st)*lt,xt=ar(1,73/er(D,gt));return[D*xt,I*et+(pt&&pt<5?Ht()*11-6:2*Te(j*7)*et),gt*xt]});if(at)for(let Q=0;Q<17;Q++){const J=(Q+1)%17;for(const st of[[at[Q],K[Q],at[J]],[at[J],K[Q],K[J]]]){let lt=function(M,O){const Z=(M[0]+O[0])*.5,ft=(M[1]+O[1])*.5,ot=(M[2]+O[2])*.5;return[Z,ft+2.14*Te(Z*4.3+ot*.81+ft)*ei(ot*1.35),ot]};var it=lt;const et=q>50&&w>-45?11689790:5728121;Ht();const[D,gt,xt]=st,vt=lt(D,gt),V=lt(gt,xt),b=lt(xt,D);for(const M of[[D,vt,b],[gt,V,vt],[xt,b,V],[vt,V,b]])g(...M,et)}}at=K}}const A=new re;A.setAttribute("position",new Yt(p,3)),A.setAttribute("color",new Yt(x,3)),p.length=x.length=0;const C=ix(A);C.computeVertexNormals();const S=U(C,n("cliff"));S.castShadow=!1;const E=new ye(.055,1,1,10).toNonIndexed();function B(z,j,F,q,w){if(w&&an(z-6)<3.6&&F>-42&&F<-30){for(let I=0;I<8;I++)Ht();return}h(E,z,j+.446*q,F,q*.024,q*1.07,q*.024,5453349),e.push({x:z,y:j,z:F,h:q,snow:w,phase:Ht()});for(let I=1;I<(w?8:4);I++)Ht();Ln.push([z,F,q*.04])}const R=new re,k=[];for(let z=0;z<12;z++){const j=z/12,F=(z+1)/12,q=(w,I)=>[I*.34*ar(0,Te(nr*(.09+.86*w)))**.64,.53*Te(w*nr)-w*.45-an(I)*.21,w*2];for(const w of[-1,1]){const I=q(j,0),Y=q(F,0),at=q(j+.077,w),ht=q(F+.046,w);k.push(...I,...at,...Y,...Y,...at,...ht)}}R.setAttribute("position",new Yt(k,3)),R.computeVertexNormals();const N=new cc(.5,1,4,12).toNonIndexed();function H(z,j,F,q){h(l,z,j+q*.46,F,.25,q*1.11,.25,6636594,0,0,.09);for(let w=0;w<10;w++){const I=w*2.4;h(R,z-q*.09,j+q,F,2.14,1.74,1.92,w%2?1344330:6991673,Ht()-.54,I)}Ln.push([z,F,.22])}for(let z=0;z<1100;z++){const j=Ht()*144-72,F=Ht()*144-72,q=Rt(j,F),w=Ze(j,F);if(!(q<.55||!w&&F>17&&j>-15&&j<17&&F<48||Yn.some(([,I,Y])=>er(j-I,F-Y)<3)))if(w===2){if(Ht()<.72)continue;const I=1+Ht()*3;h(N,j,q+I*.43,F,.47,I*.59,.47,4228178);for(const Y of[-1,1]){const at=q+I*(.32+Ht()*.25);h(N,j+Y*.26,at,F,.24,.35,.23,3568964,0,0,Y*1.42),h(N,j+Y*.51,at+.29,F,.255,.42,.255,5345360)}}else w===1?H(j,q,F,4+Ht()*7):Ht()<.72&&B(j,q-.22,F,3+Ht()*9,w===3)}for(const[z,j,F]of[[-9,34,12],[-12,33,9],[-13,27,13],[-3,21,8],[-5,19,11],[10,35,11],[13,36,8],[6,33,6]])B(z,Rt(z,j)-.3,j,F);for(let z=0;z<680;z++){const j=Ht()*6.28,F=.89+Ht()*.24,q=z<210?12+24*F*ei(j):Ht()*136-68,w=z<210?32*F*Te(j):Ht()*136-68,I=Rt(q,w);if(I<-1.1||w>21&&an(q-jl(w))<2||er(q+8,w-25)<6)continue;const Y=Ze(q,w),at=.15+Ht()**3*(Y===2?4:1.55),ht=Y===2?12149814:Y===3?12243933:Ht()<.5?6780025:8950154,pt=Ht()*.4,K=Ht();Yn.some(([,Q,J])=>er(q-Q,w-J)<at+3)||(m(q,I,w,at,at*(Y===2?2:.78),at*.83,ht,pt,K),at>1&&Ln.push([q,w,at*(Y===2?1.04:.84)]))}Q1(f,h);for(let z=0;z<8;z++){const j=-1.65+.24*z,F=29+z*.99,q=Rt(j,F);if(f(j,q+.47,F,.15,1.23,.15,7356710,0,0,.07*Te(z)),z<7)for(const w of[.39,.81])f(j+.12,(q+Rt(j+.24,F+.99))/2+w,F+.49,.12,.12,1.12,9851948,Math.atan(q-Rt(j+.24,F+.99)),.24)}const G=go(Array.from({length:7},(z,j)=>new $n(1).scale(.395,.22,.58).rotateX(-.34).translate(0,.18,.55).rotateY(j*nr*2/7)));for(let z=0;z<22500;z++){const j=z<7800,F=j?Ht()*22-11:Ht()*124-62,q=j?28+Ht()*18:Ht()*116-58,w=Rt(F,q),I=Ze(F,q);if(w<.42||I>=2||er(F+8,q-25)<4)continue;if(q>21&&an(F-jl(q))<1.25){Ht()<.09&&m(F,w,q,.09,.048,.075,11237702);continue}const Y=.12+Ht()*.38,at=[6447929,10262590,12225852,3428934][z%4];for(let ht=-1;ht<=1;ht++){const pt=F+ht*.086;g([pt-.025,w-.08,q],[pt+ht*.16,w+Y*Ht()+.09,q-.06],[pt+.025,w-.08,q],at)}if(Ht()<.055){const ht=[14979360,16772034,14235425,8936341][Math.floor(Ht()*4)];for(let pt=0;pt<3;pt++){const K=F+Ht()*.45,Q=Y+Ht()*.24;g([K-.018,w,q],[K,w+Q,q+.12],[K+.018,w,q],4747299),h(G,K,w+Q,q+.12,.083,.083,.083,ht,.4,pt),h(c,K,w+Q+.014,q+.12,.034,.032,.034,16758831)}}}for(let z=0;z<540;z++){const j=Ht()*44-10,F=Ht()*58-29,q=Rt(j,F);if(q>-1.5)continue;const w=.18+Ht()**3*1.25;m(j,q,F,w,w*.82,w*.7,4614249,.1,Ht());for(let I=0;I<6;I++){const Y=j+Ht()*1.6-.8,at=.4+Ht()*1.6;g([Y-.09,q-.18,F],[Y+Te(I)*.34,q+at,F+.1],[Y+.09,q-.18,F],I%2?3839828:8698434)}}for(let z=0;z<480;z++){const j=-30-Ht()*34,F=Ht()*87-32,q=Rt(j,F);for(let w=0;w<7;w++){const I=w*2.4,Y=.35+Ht()*.76;h(c,j+Te(I)*Y*.61,q+Y*.43,F+ei(I)*Y*.61,.27,.1,Y,w%2?1275460:6338606,-.64,I)}}const L=new re;L.setAttribute("position",new Yt(p,3)),L.setAttribute("color",new Yt(x,3));function U(z,j=r){z.attributes.normal||z.computeVertexNormals();const F=new jt(z,j);return F.castShadow=F.receiveShadow=!0,i.add(F),F}U(L);const nt=i.children.length,W=Pa;for(let z=0;z<440;z++){const j=Ht()*169-84.5,F=(72+Ht()*12.5)*(Ht()<.5?-1:1),q=z%2?j:F,w=z%2?F:j,I=Rt(q,w),Y=Ze(q,w);an(q)>72&&an(w)<3.5||(Y===2?h(N,q,I+.94,w,.42,1.35,.42,4419667):Y===1&&z%3===0?H(q,I,w,4+Ht()*4):Ht()<.73?B(q,I-.2,w,3+Ht()*5,Y===3):h(c,q,I+.17,w,.7,.9,.51,6905944))}Pa=W,ex(i,e);for(const z of s.values())U(go(z));const $=i.children.slice(nt).map(z=>{z.isInstancedMesh?z.computeBoundingSphere():z.geometry.computeBoundingSphere();const{center:j}=z.isInstancedMesh?z.boundingSphere:z.geometry.boundingSphere;return{m:z,x:j.x,z:j.z}});return z=>{const{x:j,z:F}=z,q=ar(an(j),an(F)),w=me.smoothstep(q,46,83),I=176*Math.sign(j),Y=176*Math.sign(F),[at,ht,pt]=T;at.visible=an(j)>32,ht.visible=an(F)>32,pt.visible=at.visible&&ht.visible,at.position.x=I,ht.position.z=Y,pt.position.set(I,0,Y),S.position.set(j*w,0,F*w);for(const K of $){const Q=K.x-j,J=K.z-F;K.m.position.set(an(j)>54?Ie(Q)-Q:0,0,an(F)>54?Ie(J)-J:0)}return w}}const{sin:ir,cos:ea,atan2:ju,hypot:ox}=Math;function Nr(i,t,e,n){return(.028+.045*n)*(ir(i*2+e)+ir(t*2.6+e*1.4)+.3*ir(t*5+i*3-e))}const Da=Array.from({length:8},()=>new X(0,0,-50));let ax=0;function Mi(i,t,e){Da[ax++%Da.length].set(i,t,e)}function lx(){const i=[],t=[];function e(r,s,o,a){i.push(...r,...s,...o);for(let c=0;c<3;c++)t.push(a,a,a)}for(const r of[-1,1]){const s=[r*.67,.36,0],o=[r*.36,-.048,0],a=[0,.55,0];for(const c of[-1,1]){const l=[0,.195,.235*c],u=[0,-.046,.135*c],h=[r*.32,.115,0];e(s,l,o,r===c?.95:.78),e(l,o,u,.66),e(a,h,[0,.11,.106*c],r>0?1:.72),e(h,o,s,.46)}}const n=new re;return n.setAttribute("position",new Yt(i,3)),n.setAttribute("color",new Yt(t,3)),n.computeVertexNormals(),n}function cx(i,t){const e=document.querySelector("#toast"),n=[],r=[],s=lx(),o=new vn(.105,1),a=new Ee({color:5852231}),c=[16774874,16742750,16766049,8774399,16172529].map(N=>new Ee({color:N,vertexColors:!0,side:2}));let l=0,u=0,h=0,f;const m=t.position;let p,x=0;function d({x:N,z:H,dx:G,dz:L,angle:U,color:nt,born:W}){const $=c[nt].clone();$.transparent=!0;const it=new jt(s,$);it.position.set(N,0,H),it.rotation.order="YXZ",it.rotation.y=U,i.add(it),n.push({boat:it,dx:G,dz:L,born:W,color:nt})}function g(){p.trail.boats=n.map(({boat:N,dx:H,dz:G,born:L,color:U})=>({x:N.position.x,z:N.position.z,angle:N.rotation.y,dx:H,dz:G,born:L,color:U})),p.save()}function _(N){p=N;for(const H of p.trail.boats)Date.now()-H.born<75e3&&d(H);n.length!==p.trail.boats.length&&g(),addEventListener("pagehide",()=>{n.length&&g()})}function y(N){if(m.y<.12||N.y>.36)return null;const H=ju(N.x,N.z),G=ir(H),L=ea(H),U=nt=>Rt(m.x+G*nt,m.z+L*nt)<-.55;for(let nt=Math.max(2.4,m.y*1.45);nt<=10;nt+=.4){if(!U(nt)||!U(nt+.7))continue;const W=nt+.7;if(Math.abs(Math.atan2(m.y,W)+Math.asin(N.y))>t.fov*.0085)return null;for(let $=.4;$<W;$+=.4)if(Rt(m.x+G*$,m.z+L*$)>m.y*(1-$/W)-.09)return null;return W}return null}const v=new X;function T(){return y(t.getWorldDirection(v))!==null}function A(N){clearTimeout(f),e.textContent=N,f=setTimeout(()=>e.textContent="",2400)}function C(N,H,G=.49){if(m.y<.12||document.querySelector("#boat").hidden)return;t.updateMatrixWorld();const L=new Xf;L.setFromCamera(H||new bt,t);const U=L.ray.direction,nt=ju(U.x,U.z),W=ir(nt),$=ea(nt);let it=H&&U.y<0?-m.y/U.y*ox(U.x,U.z):Math.max(2.4,m.y*1.45);if(H&&(U.y>=0||it>12)||H&&!(q=>Rt(m.x+W*q,m.z+$*q)<-.55)(it)||!H&&(it=y(U),it===null))return;const j=m.x+W*it,F=m.z+$*it;if(N==="boat"){if(n.length>=16){A("Wait for a boat to dissolve");return}d({x:j,z:F,dx:W,dz:$,angle:nt,color:h++%c.length,born:Date.now()}),g(),Mi(j,F,l),A("Paper boat launched")}else{const q=new jt(o,a);q.scale.y=.39,q.position.copy(m),q.position.y-=.15;const w=10+G*9,I=it/w;r.push({stone:q,dx:W,dz:$,speed:w,vy:4.9*I-q.position.y/I,count:0}),i.add(q),r.length>5&&i.remove(r.shift().stone)}}document.querySelector("#boat").onclick=()=>C("boat");const S=document.querySelector("#skip");let E=null;function B(N){E||S.hidden||!T()||(E={id:N,at:performance.now()})}function R(N,H=!1){if(E?.id!==N)return;const G=performance.now()-E.at;E=null,S.style.background="",H||C("stone",null,G<210?.49:$t(G/1200))}S.onpointerdown=N=>{S.setPointerCapture(N.pointerId),B(N.pointerId)},S.onpointerup=N=>R(N.pointerId),S.onlostpointercapture=N=>R(N.pointerId,!0),S.onclick=N=>{N.detail===0&&C("stone")},addEventListener("blur",()=>{E&&R(E.id,!0)}),addEventListener("keyup",N=>{N.code==="KeyK"&&R("keyboard")}),addEventListener("keydown",N=>{N.repeat||(N.code==="KeyB"&&C("boat"),N.code==="KeyK"&&B("keyboard"))});function k(N,H,G){if(l=N,u=G,E){const nt=$t((performance.now()-E.at)/1200)*100;S.style.background="linear-gradient(90deg,#99702b "+nt+"%,#102433ee "+nt+"%)"}const L=Date.now();let U=!1;for(let nt=n.length-1;nt>=0;nt--){const{boat:W,dx:$,dz:it,born:z,color:j}=n[nt],F=W.position,q=Math.max(0,(L-z)/1e3),w=$t((q-18)/45),I=$t((q-61)/14);if(I>=1){Mi(F.x,F.z,l),i.remove(W),W.material.dispose(),n.splice(nt,1),U=!0;continue}W.material.color.copy(c[j].color).multiplyScalar(1-.58*w),W.material.opacity=1-I,W.scale.set(1-I*.62,1-w*.74,.98-I*.4);const Y=.82*Math.exp(-q*.51)+.12,at=F.x+H*($*Y+u*.24+.08*ir(l*.51+F.z)),ht=F.z+H*(it*Y-u*.21+.07*ea(l*.72+F.x));Rt(at,ht)<-.34&&(F.x=at,F.z=ht),F.y=Nr(F.x,F.z,l,u)+.022-.085*I,W.rotation.y+=H*(.08*ir(l*.79+nt)+.032),W.rotation.x=.095*ir(l*1.7+F.z)+w*.21,W.rotation.z=.11*ea(l*1.8+F.x)+I*.37}(U||n.length&&L>x)&&(g(),x=L+1e4);for(let nt=r.length-1;nt>=0;nt--){const W=r[nt],$=W.stone.position;let it=!1;const z=Math.ceil(H/.012);for(let j=0;j<z&&!it;j++){const F=H/z;$.x+=W.dx*W.speed*F,$.z+=W.dz*W.speed*F,$.y+=W.vy*F-4.9*F*F,W.vy-=9.8*F,W.stone.rotation.z+=F*13;const q=Nr($.x,$.z,l,u);if(Rt($.x,$.z)>$.y){it=!0;break}$.y<=q&&W.vy<0&&(Mi($.x,$.z,l),W.count++,$.y=q+.036,W.speed*=.855,W.vy=2.95*Math.pow(.8,W.count-1),it=W.speed<5.3,A(W.count+(W.count===1?" skip":" skips")+(it?" · sunk":"")),W.count===5&&p.score("skip"))}it&&(i.remove(W.stone),r.splice(nt,1))}}return{restore:_,update:k,available:T,message:A,tap:(N,H)=>C("boat",new bt(N/innerWidth*2-1,1-H/innerHeight*2))}}const{sin:Cn,cos:Ui,hypot:th,abs:ux}=Math,os=(i,t)=>Rt(i,t)-ie(i,t),fx=()=>new X;function hx(i,t,e){const n=new fe,r=fx().set(0,1,0);function s(p,x,d){const g=new mr(p,new kf({color:x}),d);return g.count=0,g.frustumCulled=!1,i.add(g),g}const o=s(new $n,11792383,120),a=s(new vn(1,1),8557998,100),c=[];let l=0,u=1,h=t.x,f=t.z,m=!1;return(p,x,d,g)=>{const _=t.x-h,y=t.z-f,v=th(_,y);h=t.x,f=t.z;const T=os(h,f),A=!g&&T<-.04&&t.y>=-.1&&t.y<1.8&&!ie(h,f);if(v>2?l=0:A&&!m&&Mi(h+_*2,f+y*2,p),m=A,v>.001&&v<2&&(l+=v,l>(m?1.45:.72))){if(l=0,u*=-1,m)Mi(h+_/v*.84,f+y/v*.84,p);else if(!g&&T>.3&&ux(t.y-T-1.72)<.17&&(Ze(h,f)===3||d===4)){const C=Math.atan2(_,y);c.push({x:h+.119*u*Ui(C),z:f-.119*u*Cn(C),a:C,t:p}),c.length>50&&c.shift(),e("tracks")}}a.count=0;for(const C of c){const S=$t((C.t+42-p)/8);if(S)for(const E of[-1,1]){const B=C.x+.086*E*Cn(C.a),R=C.z+.086*E*Ui(C.a);n.position.set(h+Ie(B-h),os(B,R)+.023,f+Ie(R-f)),n.quaternion.setFromUnitVectors(r,r.clone().set(os(B-.1,R)-os(B+.1,R),.2,os(B,R-.1)-os(B,R+.1)).normalize()),n.rotateY(C.a),n.scale.set(E>0?.094:.077,.019,E>0?.129:.072).multiplyScalar(S),n.updateMatrix(),a.setMatrixAt(a.count++,n.matrix)}}a.instanceMatrix.needsUpdate=!0,o.count=0;for(const C of Da){const S=p-C.z;if(!(S<0||S>.72))for(let E=0;E<15;E++){const B=E*2.4+C.x,R=.07+S*(.7+.36*Ui(E*5)),k=(2.5+.84*Cn(E*12))*S-4.9*S*S;if(k<0)continue;const N=C.x+R*Ui(B),H=C.y+R*Cn(B);n.position.set(N,Nr(N,H,p,x)+k,H),n.rotation.set(0,B,.61*Cn(E)),n.scale.set(.032,.076,.032).multiplyScalar(1-S),n.updateMatrix(),o.setMatrixAt(o.count++,n.matrix)}}o.instanceMatrix.needsUpdate=!0}}function dx(i,t){const e=new re,n=[],r=[];function s(f,m,p,x){n.push(...f,...m,...p);const d=new Lt(x);for(let g=0;g<3;g++)r.push(d.r,d.g,d.b)}let o;for(const[f,m,p]of[[-.36,.027,.018],[-.22,.088,.06],[.02,.145,.098],[.21,.112,.074],[.34,.02,.012]]){const x=Array.from({length:10},(d,g)=>[f,m*Ui(g*.62832),p*Cn(g*.62832)]);if(o)for(let d=0;d<10;d++){const g=(d+1)%10,_=[4675684,10004393,15245972,16777183,16777215][Math.min(d,9-d)];s(o[d],o[g],x[d],_),s(o[g],x[g],x[d],_)}o=x}for(const f of[-1,1]){s([-.31,.033*f,0],[-.55,.156*f,0],[-.458,0,0],15307090),s([-.31,.033*f,0],[-.458,0,0],[-.31,0,0],16761190),s([.1,-.02,.095*f],[-.061,-.086,.173*f],[.014,-.047,.084*f],15044666);for(let m=0;m<8;m++){const p=x=>[.208+.024*Ui(x*.7854),.032+.024*Cn(x*.7854),.078*f];s([.208,.032,.085*f],p(m),p(m+1),1512234)}}s([.05,.126,0],[-.15,.226,0],[-.19,.076,0],6449016),e.setAttribute("position",new Yt(n,3)),e.setAttribute("color",new Yt(r,3)),e.computeVertexNormals();const a={value:0},c=new Ee({side:2,vertexColors:!0,flatShading:!0});c.onBeforeCompile=f=>{f.uniforms.swimTime=a,f.vertexShader=`uniform float swimTime;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.z+=.135*pow(max(0.,.2-position.x),1.6)*sin(swimTime*12.+position.x*7.+float(gl_InstanceID));`)};const l=new mr(e,c,48),u=new fe;i.add(l),l.frustumCulled=!1;const h=Array.from({length:48},(f,m)=>(l.setColorAt(m,new Lt([16765600,10674139,16759671,13155327][m%4])),{a:m*2.39,r:4+8*Cn(m*9)**2,offset:0}));return(f,m)=>{a.value=f,h.forEach((p,x)=>{let{a:d,r:g}=p;const _=-1.37-3.34*Cn(x*6.68)**2+.17*Cn(f*2+x),y=th(12+g*Cn(d)-t.position.x,1+g*Ui(d)-t.position.z,_-t.position.y),v=$t((3.7-y)/2);p.offset=me.damp(p.offset,v,6,m),p.a+=m*(.19+p.offset*.54),d=p.a,g+=p.offset*(x%2?1:-1);const T=12+g*Cn(d),A=1+g*Ui(d);u.position.set(T,Math.max(_,Rt(T,A)+.42),A),u.rotation.set(0,d,.11*Ui(f*2+x),"YXZ"),u.scale.setScalar(.81+.41*Cn(x*42)**2),u.updateMatrix(),l.setMatrixAt(x,u.matrix)}),l.instanceMatrix.needsUpdate=!0}}function px(i,t){const e=new bt,n=new qn(1,1,{samples:t?0:2});n.texture.colorSpace=Rn,n.depthTexture=new As(1,1);const r=new oc,s=new Ya(-1,1,1,-1,0,1),o={paint:{value:n.texture},depthMap:{value:n.depthTexture},paper:{value:gc()},size:{value:e}};o.dream={value:new X};const a=new fn({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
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
 }`});return r.add(new jt(new oi(2,2),a)),{tint(c,l,u){o.dream.value.set(c,l,u?1:0)},begin(){i.getDrawingBufferSize(e),(n.width!==e.x||n.height!==e.y)&&n.setSize(e.x,e.y),i.setRenderTarget(n)},finish(){i.setRenderTarget(null),i.render(r,s)}}}const eh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const nh=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e?.length&&e.forEach(r=>{const s=nh(r);n.appendChild(s)}),n},mx=(i,t={})=>{const n={...eh,...t};return nh(["svg",n,i])};const gx=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const Ju=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const xx=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const _x=i=>{const t=xx(i);return t.charAt(0).toUpperCase()+t.slice(1)};const vx=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Ku=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Qu=(i,{nameAttr:t,icons:e,attrs:n})=>{const r=i.getAttribute(t);if(r==null)return;const s=_x(r),o=e[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=vx(i),c=Ju(a)||Ju(n)?{}:{"aria-hidden":"true"},l={...eh,"data-lucide":r,...c,...n,...a},u=Ku(a),h=Ku(n),f=gx("lucide",`lucide-${r}`,...u,...h);f&&Object.assign(l,{class:f});const m=mx(o,l);return i.parentNode?.replaceChild(m,i)};const Mx=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];const yx=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const Sx=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const bx=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];const wx=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];const Ex=[["path",{d:"M7.001 15.085A1.5 1.5 0 0 1 9 16.5"}],["circle",{cx:"18.5",cy:"8.5",r:"3.5"}],["circle",{cx:"7.5",cy:"16.5",r:"5.5"}],["circle",{cx:"7.5",cy:"4.5",r:"2.5"}]];const Tx=[["path",{d:"M20 6 9 17l-5-5"}]];const Ax=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const Cx=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const Rx=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];const Px=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];const Dx=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const Lx=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];const Ix=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];const Fx=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const Ux=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];const Nx=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];const Ox=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];const Bx=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const zx=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const Gx=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const kx=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Vx=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Hx=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];const Wx=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Xx=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];const qx=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];const Yx=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const $x=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];const Zx=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const jx=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Jx=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Kx=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Qx=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];const xc=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(o=>Qu(o,{nameAttr:t,icons:i,attrs:e})),r&&Array.from(n.querySelectorAll("template")).forEach(a=>xc({icons:i,nameAttr:t,attrs:e,root:a.content,inTemplates:r})),t==="data-lucide"){const o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>Qu(a,{nameAttr:"icon-name",icons:i,attrs:e})))}},{sin:Yi,cos:Fl,hypot:tf}=Math,wr=(...i)=>new X(...i),dn=i=>document.getElementById(i),ih=(i,t)=>Rt(i,t)-ie(i,t),ef=i=>Math.max(0,ih(i.x,i.z));function t_(i,t,e,n,r){const s=t.position,o=wr(),a=wr(),c=wr(),l=new ve;i.add(l);const u=dn("play"),h=dn("prevAction"),f=dn("nextAction");function m(){const K=u.scrollWidth-u.clientWidth;h.disabled=u.scrollLeft<1,f.disabled=u.scrollLeft>K-1,dn("rail").classList.toggle("overflowing",K>1)}u.onscroll=m,u.addEventListener("wheel",K=>{u.scrollWidth>u.clientWidth&&Math.abs(K.deltaY)>Math.abs(K.deltaX)&&(K.preventDefault(),u.scrollLeft+=K.deltaY)},{passive:!1});for(const[K,Q]of[[h,-1],[f,1]])K.onclick=()=>u.scrollBy({left:Q*u.clientWidth*.82,behavior:"smooth"});new ResizeObserver(m).observe(u);let p="",x=0,d=0,g=!1;const _=[],y=[],v=[],T=new vn(.132,1),A=new Ee({color:15857919}),C=new je({color:16773080});function S(K,Q){for(let J=0;J<9;J++){const st=new jt(T,C);st.position.copy(K),st.scale.setScalar(Q);const et=2.4*J;v.push({m:st,v:wr(Yi(et)*1.2,1+Yi(J*5)*1.3,Fl(et)*1.2),size:Q,age:0}),l.add(st)}}const E={value:0},B=new fn({uniforms:{filmTime:E},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 n,eye;
   varying float phase;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    eye=-p.xyz;n=normalMatrix*normal;
    phase=49.*length(modelMatrix[0].xyz);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec3 n,eye;
   varying float phase;
   uniform float filmTime;
   void main(){
    vec3 v=normalize(n),view=normalize(eye);
    float facing=clamp(dot(v,view),0.,1.);
    float edge=pow(1.-facing,1.6);
    float t=filmTime*.93+phase;
    float flow=sin(4.*v.x+t+sin(v.y*6.-t))+.58*cos(v.y*8.+t);
    vec3 rainbow=.57+.42*cos(9.*facing+4.*v.y+flow+vec3(0.,2.1,4.2));
    vec3 reflection=reflect(-view,v);
    float sky=smoothstep(-.04,.13,reflection.y+.07*flow);
    float arc=smoothstep(.36,.8,v.y-v.x*.6)*(1.-smoothstep(.025,.12,abs(facing-.63)));
    float sun=smoothstep(.962,.999,dot(reflection,normalize(vec3(-.66,.73,.2))));
    float fleck=smoothstep(.994,1.,dot(reflection,normalize(vec3(-.37,.91,.17))));
    float gleam=arc*.74+sun+fleck+.5*edge;
    vec3 tint=mix(rainbow,vec3(.73,.9,1.),sky*.28);
    float alpha=.035+.055*sky+.63*edge+.1*(1.-facing)+gleam;
    gl_FragColor=vec4(mix(tint,vec3(1.),min(1.,gleam)),min(.97,alpha));
    #include <colorspace_fragment>
   }`}),R=new He(1,32,22);function k(){t.getWorldDirection(o),a.set(1,0,0).applyQuaternion(t.quaternion)}dn("bubbles").onclick=()=>{if(!g)return;k();const K=1+Math.floor(Math.random()**1.35*21),Q=.125+.19*Math.random(),J=.19+Math.random()*.67,st=Math.random()-.5;for(let et=0;et<K;et++){const lt=new jt(R,B);lt.renderOrder=2,lt.position.copy(s).addScaledVector(o,1.12+Math.random()*.81).addScaledVector(a,(Math.random()-.5)*.67),lt.position.y+=.35*Math.random()-.3,lt.visible=!1,l.add(lt);const D=o.clone().multiplyScalar(.9+Math.random()*2).addScaledVector(a,st+1.5*(Math.random()-.5));D.y+=.19+.66*Math.random();const gt=K<=2&&et===0?.22+.19*Math.random():.032+Q*Math.random()**1.8;y.push({m:lt,v:D,phase:Math.random()*6.28,age:-J*et/K,r:gt}),y.length>36&&l.remove(y.shift().m)}e("Tap a bubble to pop it")};function N(K,Q){t.updateMatrixWorld();for(const J of y){if(!J.m.visible||(c.copy(J.m.position).project(t),c.z>1||c.z<0))continue;const st=innerHeight*J.m.scale.x*t.projectionMatrix.elements[5]/(2*s.distanceTo(J.m.position));if(tf((1+c.x)*innerWidth/2-K,(1-c.y)*innerHeight/2-Q)<Math.max(18,st+6))return S(J.m.position,.14),l.remove(J.m),y.splice(y.indexOf(J),1),r("pop"),!0}return!1}dn("snowball").onclick=()=>{if(!g||dn("snowball").hidden)return;k();const K=new jt(T,A);K.position.copy(s).addScaledVector(o,.63).addScaledVector(a,.23),K.position.y-=.22;const Q=o.clone().multiplyScalar(13);Q.y+=2.65,_.push({m:K,v:Q,age:0}),l.add(K),_.length>10&&l.remove(_.shift().m)};const H=new ve;l.add(H);const G=[[0,1,0],[.94,.19,0],[0,-1.43,0],[-.94,.19,0]];for(let K=0;K<4;K++){const Q=new re;Q.setAttribute("position",new Yt([...G[K],...G[(K+1)%4],0,.11,.23],3)),H.add(new jt(Q,new je({side:2,color:[16757053,11806241,15882533,16773059][K]})))}function L(K,Q){const J=new re;J.setAttribute("position",new Pe(new Float32Array(K*3),3));const st=new Wa(J,new vo({color:Q}));return st.frustumCulled=!1,l.add(st),st}const U=L(18,16773583),nt=L(20,16759122),W=Array.from({length:5},(K,Q)=>{const J=new jt(new $n(1),new je({color:Q%2?16770721:16735794}));return J.scale.set(.26,.086,.05),l.add(J),J});let $=!1,it=0,z=0,j=0,F=0;const q=wr(),w=wr(),I=wr();function Y(K){$=K,H.visible=U.visible=nt.visible=K;for(const Q of W)Q.visible=K;dn("kite").lastChild.textContent=K?"Reel in":"Fly kite",K||(it=z=j=0)}dn("higher").onclick=()=>{!$||z>=3||(z++,n(.46+z*.15),e("Kite line · "+[12,19,27,36][z]+" m"))},Y(!1),dn("kite").onclick=()=>{if(g){if($){Y(!1),n(F);return}F=t.rotation.x,k(),q.copy(o),q.y=0,q.normalize(),Y(!0),n(.42)}};function at(K){if(!$)return;it=me.damp(it,1,1.4,K),j=me.damp(j,z,1.4,K),j>2.85&&d>.6&&r("kite");const Q=Yi(x*1.12)*(.5+d*1.1),J=2.7+d*6+.55*Yi(x*2.16)+j*7.8,st=2+it*(8+j*2.6);H.position.copy(s).addScaledVector(q,st),H.position.x+=it*(Q*q.z+d*1.5),H.position.z-=it*Q*q.x,H.position.y=Math.max(ef(H.position)+2.4,s.y+1+it*J),H.lookAt(s),H.rotateZ(.24*Q),H.rotateX(-.15+.09*Fl(x*3));const et=U.geometry.attributes.position,lt=nt.geometry.attributes.position;w.set(.33,-.46,-.48).applyQuaternion(t.quaternion).add(s);for(let D=0;D<et.count;D++){const gt=D/(et.count-1);c.lerpVectors(w,H.position,gt),et.setXYZ(D,c.x,c.y-gt*(1-gt)*it*(3-d*2),c.z)}I.set(0,-1.43,0).applyQuaternion(H.quaternion).add(H.position);for(let D=0;D<lt.count;D++){const gt=D/(lt.count-1),xt=.53*gt*Yi(x*4-gt*6);if(c.set(I.x+gt*d*2.3+xt*q.z,I.y-gt*2.64,I.z-xt*q.x),lt.setXYZ(D,c.x,c.y,c.z),D%4===3){const vt=W[(D-3)/4];vt.position.copy(c),vt.quaternion.copy(H.quaternion),vt.rotateZ(xt)}}et.needsUpdate=lt.needsUpdate=!0}function ht(){Y(!1),u.scrollLeft=0;for(const K of[_,y,v]){for(const{m:Q}of K)l.remove(Q);K.length=0}}function pt(K,Q,J,st,et){x=K,d=J,E.value=K,g&&!et&&ht(),g=et,dn("bubbles").hidden=!et,dn("snowball").hidden=!et||st!==4&&Ze(s.x,s.z)!==3,dn("kite").hidden=!et||st===3,dn("higher").hidden=!et||!$||z>=3||st===3;const lt=Array.from(u.children).filter(D=>!D.hidden).map(D=>D.id).join();if(u.hidden=!lt,lt!==p&&(p=lt,m()),!!et){$&&st===3&&(Y(!1),e("Kite reeled in for the storm")),at(Q);for(const D of[_,y,v])for(let gt=D.length-1;gt>=0;gt--){const xt=D[gt],{m:vt,v:V}=xt,b=vt.position;xt.age+=Q;const M=xt.age;let O=!1;if(D===y){if(M<0)continue;vt.visible=!0,V.x=me.damp(V.x,d*1.9+.27*Yi(K*2+xt.phase),1.2,Q),V.y=me.damp(V.y,.42+.22*Yi(K+xt.phase),1.5,Q),V.z=me.damp(V.z,-d*.76,1,Q);const Z=xt.r*$t(M*5),ft=1+.029*Yi(5*M+xt.phase);vt.scale.set(Z*ft,Z/ft,Z),O=M>6+2*Fl(xt.phase)}else V.y-=Q*9.8;b.addScaledVector(V,Q),b.x=s.x+Ie(b.x-s.x),b.z=s.z+Ie(b.z-s.z),D===v?(vt.scale.setScalar(xt.size*$t(1-M*2)),O=M>.5):(b.y<=ef(b)+vt.scale.x*(D===_?.13:1)||M>9||D===_&&Ln.some(([Z,ft,ot])=>Math.abs(Z-b.x)<ot+.12&&tf(Z-b.x,ft-b.z)<ot+.12&&b.y<ih(Z,ft)+(ot>.5?ot*1.2:5)))&&(b.y<.18&&(Mi(b.x,b.z,K),D===_&&r("splash")),O=!0),O&&(D!==v&&S(b,D===_?.37:.12),l.remove(vt),D.splice(gt,1))}}}return{update:pt,reset:ht,pop:N}}const{sin:xn,cos:ws,hypot:ha}=Math;function e_(i,t){const e=Math.random,n=me.smoothstep,r=new mr(new oi,new fn({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p; varying vec3 tint;
   void main(){
    p=uv*2.-1.; tint=instanceColor;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`varying vec2 p; varying vec3 tint;
   void main(){
    float r=length(p);
    float glow=.42*exp(-4.*r)*(1.-smoothstep(.7,1.,r));
    float core=1.-smoothstep(.07,.18,r);
    gl_FragColor=vec4(tint,core+glow);
    #include <colorspace_fragment>
   }`}),12);r.visible=!1,r.frustumCulled=!1,r.renderOrder=2,i.add(r);const s=t.position,o=new X,a=new fe,c=new Lt;let l=3+e()*5,u=0,h=0,f,m,p,x,d=[];function g(){t.getWorldDirection(o);for(let _=0;_<8;_++){const y=Math.atan2(o.x,o.z)+(e()-.5)*1.1,v=5+e()*5;if(f=Ie(s.x+v*xn(y)),m=Ie(s.z+v*ws(y)),p=Math.max(Math.max(0,Rt(f,m))+1.55,s.y-.55),!(Math.abs(p-s.y)>2.6||ie(f,m)>.2||ha(f+8,m-25)<6||Ln.some(([T,A,C])=>ha(T-f,A-m)<C+1))){u=0,h=5+e()*4,x=e()<.5?-1:1,r.count=7+Math.floor(e()*6),d=Array.from({length:r.count},()=>({phase:e()*6.28,r:.38+e()*.91,speed:1.1+e()*.8,escape:e()*6.28,lift:e()*1.8,delay:e()*.8})),r.visible=!0;return}}l=3}return(_,y,v)=>{if(!y||s.y<0){r.visible&&(r.visible=!1,l=3+e()*5);return}if(!r.visible&&(l-=_,l<=0&&g(),!r.visible))return;u+=_;const T=s.x+Ie(f-s.x),A=s.z+Ie(m-s.z);if(ha(s.x-T,s.z-A)<2.7&&(h=Math.min(h,u)),u>h+4){r.visible=!1,l=18+e()*32;return}d.forEach(({phase:C,r:S,speed:E,escape:B,lift:R,delay:k},N)=>{const H=C+x*E*u,G=n(u-h-k,0,3.2),L=S*(1-.65*G),U=T+L*xn(H)+G*(4*xn(B)+v*2)+.36*xn(u),nt=A+L*ws(H)+G*4*ws(B),W=p+.52*xn(H*1.45+C)+.27*xn(u*1.7)+R*G;a.position.set(U,Math.max(W,Rt(U,nt)+.26),nt),a.quaternion.copy(t.quaternion);const $=.5+.5*xn(u*(2+E)+C),it=n(u-k,0,1.1)*(1-n(G,.28,1))*(.18+.82*$);a.scale.setScalar(.39+.22*$),a.updateMatrix(),r.setMatrixAt(N,a.matrix),r.setColorAt(N,c.setRGB(.87+.13*xn(C),.95,.16).multiplyScalar(it))}),r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0}}function Jl(i,t,e){const n=new mr(t,new Ee({side:2,flatShading:!0}),e);n.frustumCulled=!1,i.add(n);const r=new fe,s=new Lt;return{begin(){n.count=0},add(o,a,c,l,u,h,f,m,p=0,x=0){r.position.set(c,l,u),r.scale.set(h,f,m),r.rotation.set(x,p,0),r.updateMatrix(),r.matrix.premultiply(o.matrix),n.setMatrixAt(n.count,r.matrix),n.setColorAt(n.count++,s.set(a))},end(){n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}}}function n_(i){const t=new fe,e=Jl(i,new vn,15),n=new re,r=[],s=[[.07,0],[.18,.21],[.08,.37],[-.12,.53],[-.06,.36],[-.17,.32],[-.1,.21],[-.21,.14],[-.1,0]];for(let a=1;a<s.length;a++){const[c,l]=s[a-1],[u,h]=s[a];r.push(.04,.05,.18,c,0,l,u,0,h)}n.setAttribute("position",new Yt(r,3)),n.computeVertexNormals();const o=Jl(i,n,10);return(a,c)=>{if(e.begin(),o.begin(),c)for(let l=0;l<5;l++){const u=a*(.48+l*.037)+l*4,h=6+l*1.45;t.position.set(6+h*xn(u),4.65+1.6*xn(u*3+l),2+h*ws(u)),t.rotation.set(0,u,.34*ws(u*3+l),"YXZ"),t.updateMatrix(),e.add(t,3286067,0,0,0,.18,.081,.085);for(const f of[-1,1])e.add(t,2170158,.087,.075,f*.046,.036,.08,.025),o.add(t,3548990,0,0,0,1,1,f,-f*.14,-f*(.2+.95*xn(a*19+l)))}e.end(),o.end()}}function i_(i,t,e){const n=new fe,r=Jl(i,new vn(1,1),48),s=[5,19,34].map((o,a)=>({s:o,x:t(o),side:a===1?-1:1,away:!1,phase:0}));return(o,a,c)=>{r.begin(),s.forEach((l,u)=>{const{s:h,x:f,side:m}=l,p=ha(f-c.x,h+c.z);p<3&&(l.away=!0),p>5&&(l.away=!1);const x=t(h)+m*(l.away?2.93:.52*xn(o*.56+u));if(l.x=me.damp(f,x,l.away?3:1,a),l.phase+=Math.abs(l.x-f)*17,p>13)return;const d=[3845025,7898303,13992260][u];n.position.set(l.x,e(l.x,h)+.092,-h),n.rotation.y=x<f?Math.PI:0,n.rotation.z=Math.atan2(e(l.x+.15,h)-e(l.x-.15,h),.3)*ws(n.rotation.y),n.updateMatrix();const g=(..._)=>r.add(n,..._);g(d,0,0,0,.21,.071,.084),g(d,.207,.028,0,.109,.067,.088);for(let _=0;_<6;_++)g(d,-.19-.073*_,0,_*.019*xn(l.phase-_*.6+o),.091,.045-.006*_,.05-.007*_);for(const _ of[-1,1]){g(16765561,.248,.06,_*.069,.023,.023,.017),g(2103593,.252,.06,_*.083,.01,.018,.006);for(const y of[-1,1])g(d,y*.12,-.05,_*.096,.034,.032,.092,.72*y*_*xn(l.phase),_*.39)}}),r.end()}}const $i=new Ee({color:16499555,metalness:.42,roughness:.34,emissive:7418624}),na=new Ee({color:9520675}),nf=new Ee({color:4006171}),r_=new je({color:16767844}),s_=new un,o_=new ye(.093,.093,.03,14);function rh(){const i=new ve,t=new ve,e=new ve;i.add(t,e),t.position.set(0,.59,-.364);function n(l,u,h,f,m,p,x,d){const g=new jt(s_,d);return g.position.set(u,h,f),g.scale.set(m,p,x),l.add(g),g}n(i,0,.083,0,1.16,.08,.72,nf);for(let l=-2;l<=2;l++)n(i,l*.21,.127,0,.201,.022,.66,na);for(const l of[-1,1]){n(i,l*.572,.29,0,.07,.58,.76,na);for(let u=0;u<3;u++)n(i,0,.104+u*.192,l*.36,1.223,.182,.065,na);for(const u of[-1,1])n(i,l*.44,.305,u*.377,.082,.61,.055,$i);n(t,l*.44,.129,.364,.092,.263,.827,$i)}n(i,0,.041,0,1.247,.067,.803,$i);for(const l of[-1,1])n(i,0,.563,l*.36,1.247,.067,.083,$i),n(i,l*.575,.563,0,.097,.067,.72,$i);n(t,0,.126,.364,1.224,.242,.786,na),n(t,0,.235,.364,1.27,.059,.82,$i),n(t,0,0,.773,.19,.238,.061,$i),n(t,0,-.014,.811,.046,.088,.015,nf);for(let l=0;l<12;l++){const u=new jt(o_,l%3?$i:r_);u.position.set(.46*Math.sin(l*13),.56+.102*Math.cos(l*7)**2,.241*Math.cos(l*31)),u.rotation.x=Math.sin(l*5)*.61,e.add(u)}let r=0,s=1/0,o,a;function c(l,u,h="vault"){if(o!==h?(o=h,s=1/0,r=u?-1.91:0):u&&!a&&(s=0),a=u,r=me.damp(r,u?-1.91:0,6,l),t.rotation.x=r,s+=l,e.visible=u&&s<.72,e.visible){const f=me.clamp((s-.15)/.57,0,1);e.position.y=f*.98,e.rotation.y=f*2;for(const m of e.children)m.scale.setScalar(1-f*f)}}return e.visible=!1,{group:i,update:c}}const Or=[["Honeycap","Amber Fields",15310134],["Sunplum","Emerald Jungle",16742484],["Fan cap","Emerald Jungle",16671103],["Thorn pear","Sunstone Desert",15287672],["Ember root","Sunstone Desert",15697982],["Frostberry","Frostpeak",6786047],["Snowcap","Frostpeak",13036799],["Prismcap","Violet Grotto",15373823],["Glowbell","Caves",6946764],["Apple","Planted groves",13910830]];function rf(i,t){return[[0,0,1,1,2,2,3,3,19,19],[0,1,1,3,20,20,20,21,21,21],[0,0,0,1,22,22,22,23,23,23],[0,0,1,1,24,24,24,25,25,25]][i][Math.floor(t*10)]}function a_(i,t,e=.5){const n=Or[i-19][2];if([19,21,25].includes(i)){const r=1+Math.floor(e*4);for(let s=0;s<r;s++){const o=[0,-.32,.27,.23][s],a=[0,.17,.26,-.31][s],c=s?.23+.11*Math.sin(s*7+e*14):.43,l=.32*Math.sin(e*17+s*2),u=c*(i===21?.78:i===25?.45:.59),h=o-Math.sin(l)*c*.47;t(o,c*.45,a,.05,c*.62,.05,16768939,l),t(h,c-.025,a,u*.94,.042,u*.82,16768159,l),t(h,c+.035,a,u,c*(i===21?.19:i===25?.49:.33),u*.91,n,l)}}else if(i===23){for(let r=0;r<3;r++)t(.12*(r-1),.1,.052*r,.111,.21,.104,n,(1-r)*.44);for(let r=0;r<4;r++)t(.09*(r-1.5),.36,0,.045,.28,.064,10597195,(1.5-r)*.51,r*.15)}else{const r=i===22;for(let s=0;s<3;s++){const o=.19*(s-1);t(o,.21,.07*s,r?.16:.19,r?.34:.09,.095,r?4955521:5736012,-o*3.4,s*.45);const a=r?.53:.36;t(o*1.29,a,.07*s,.108,r?.155:.103,.107,n,-o*2),i===24&&t(o*1.29,a+.107,.07*s,.059,.029,.059,12116735)}}}const da=[["Acorn cakes",[[2,2]],2],["Grilled fish",[["fish",1]],4],["Honeycap crumble",[[19,1],[2,1]],4,"forage"],["Sunplum skewers",[[20,1],[21,1]],5,"angler"],["Dune stew",[[22,1],[23,1]],5,"forage"],["Frostberry buns",[[24,1],[25,1]],5,"angler"],["Glowbell chowder",[[27,1],["fish",1]],6,"glow"],["Prism tea",[[26,1]],0,"prism"],["Horizon feast",[[19,1],[20,1],[22,1],[24,1]],10,"feast"],["Baked apples",[[28,2]],4],["Apple & acorn crumble",[[28,2],[2,1]],7,"forage"],["Worm soup",[[8,2]],6,"angler"],["Orchard fish pie",[["fish",1],[28,1],[2,1]],8,"angler"],["Frostberry jam",[[24,2],[28,1]],6,"forage"],["Glowbell & ember broth",[[27,1],[23,1]],8,"glow"],["Wildflower fritters",[[3,1],[2,1]],3,"forage"],["Midnight banquet",[["fish",1],[25,1],[26,1],[28,1]],12,"feast"]],Ys={forage:"Double picked produce",angler:"Bait perks without using worms",glow:"Brighter shadows",prism:"30 seconds of shifting colours · stop anytime",feast:"Double produce and quick bites"};function l_(i,t){return i[1].map(([e,n])=>{const r=e==="fish"?[4,5,6,7].find(c=>t[c]):e,[s,o]=e==="fish"?["fish","Glasswater Lake"]:e===2?["acorn","Amber Fields"]:e===3?["wildflower","fields and jungle"]:e===8?["worm","dig in soil"]:Or[e-19],a=s+(n>1&&e!=="fish"?"s":"");return{item:r,n,name:a,have:t[r]||0,place:o}})}const{PI:as,sin:zn,cos:cr,hypot:ia,exp:c_}=Math,Ul=(i,t,e)=>c_(-(((i-t)/e)**2)),eo=i=>2.21+4.5*Ul(i,6,5.2)+5.75*Ul(i,21,4.35)+4.88*Ul(i,36,4.74),Tn=i=>1.24*zn(i*.247),Dr=(i,t)=>.083*cr(i*2.36+t)+.176*zn(t*.84)+.07*cr(i*4-t*.5)-.045*t,Fn=i=>document.getElementById(i);function u_(){let i=18713;const t=()=>(i=i*16807%2147483647)/2147483647,e=new oc,n=new Map;e.background=new Lt(463905),e.fog=new ka(1057849,.047);const r=new Ee({vertexColors:!0,roughness:.69,side:2,flatShading:!0}),s=new je({vertexColors:!0,side:2});function o(L,U){const nt=new Float32Array(L.attributes.position.count*3);for(let W=0;W<nt.length;W+=3)U.toArray(nt,W);L.setAttribute("color",new Pe(nt,3))}function a(L,U,nt,W,$,it,z,j,F=0,q=r){const w=L.index?L.toNonIndexed():L.clone();w.deleteAttribute("uv"),w.deleteAttribute("normal"),w.scale(it,z,j).rotateY(L===g?t()*as:0).rotateZ(F).translate(nt,W,$),o(w,new Lt(U).multiplyScalar(.74+t()*.41)),n.has(q)||n.set(q,[]),n.get(q).push(w)}const c=[],l=[],u=32;function h(L,U,nt){c.push(...L,...U,...nt);const W=new Lt(5466492).lerp(new Lt(5849949),t()*.66).multiplyScalar(.68+t()*.43);for(let $=0;$<3;$++)l.push(...W.toArray())}let f;for(let L=0;L<=92;L++){const U=L*.5-4,nt=Tn(U),W=eo(U),$=[];for(let it=0;it<u;it++){const z=it*as*2/u,j=1+.079*zn(5*z+U*.6)+.092*t(),F=nt+W*cr(z)*j;$.push([F,1.28+U*-.045+(W*.91+1)*zn(z)*j,-U])}if(f)for(let it=0;it<u;it++){const z=(it+1)%u;h(f[it],$[it],f[z]),h($[it],$[z],f[z])}if(L===0||L===92)for(let it=0;it<u;it++)h($[it],$[(it+1)%u],[nt,1.4-U*.045,-U]);f=$}const m=new re;m.setAttribute("position",new Yt(c,3)),m.setAttribute("color",new Yt(l,3)),m.computeVertexNormals(),e.add(new jt(m,r));const p=new oi(23,46,72,154).rotateX(-as/2).translate(0,0,-19),x=p.attributes.position;for(let L=0;L<x.count;L++)x.setY(L,Dr(x.getX(L),-x.getZ(L)));p.computeVertexNormals();const d=new Ee({color:4608098,roughness:.48});d.onBeforeCompile=L=>{L.vertexShader=`varying vec3 groundPos;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=position;`),L.fragmentShader=`varying vec3 groundPos;
`+L.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=groundPos.xz;
   float stripe=sin(p.y*5.+p.x*2.+2.*sin(3.*p.x+p.y)+.55*sin(p.x*14.));
   diffuseColor.rgb*=.91+.15*stripe+.07*sin(p.x*27.+stripe)*sin(p.y*41.);
  `)},e.add(new jt(p,d));const g=new Xa,_=new Si(1,1,8),y=new ye(.86,1,1,6),v=new He(1,10,5,0,as*2,0,as/2);for(let L=0;L<640;L++){const U=t()*44-3,nt=eo(U),W=Tn(U)+(L%2?1:-1)*(nt-.04-t()*.86),$=Dr(W,U),it=.14+t()**2*1.08;if(a(g,4741481,W,$,-U,it,it*1.21,it*.79,t()),L%2===0){const z=(t()-.5)*1.6,j=(.31+t()**3*2.36)*Math.min(1,nt*.19);a(_,7235448,Tn(U)+nt*z,1.3-.045*U+(nt*.91+1)*Math.sqrt(1-z*z)-j*.26,-U,j*.19,j,j*.19,as)}}const T=[],A=[],C=[26,27].map(L=>new je({color:Or[L-19][2],side:2})),S=new Ee({color:16768187});for(let L=0;L<23;L++){const U=.7+L*1.82,nt=Tn(U),W=eo(U),$=L%2?1:-1,it=nt+$*(W-1.06),z=Dr(it,U),j=U<14?3597823:U<29?12680959:16758349;for(let I=0;I<8;I++){const Y=it+t()-.5,at=-U+t()-.5,ht=(.25+t()**2*1.7)*Math.min(1,W*.23),pt=ht*.159+.042,K=$*(.17+t()*.41);a(y,j,Y,z+ht*.34,at,pt,ht*.84,pt,K),a(_,j,Y-.546*ht*zn(K),z+ht*.34+.546*ht*cr(K),at,pt*.94,ht*.274,pt*.94,K,s)}if(L%3===0){const I=new bs(j,23,9,1.62);I.position.set(it-$*.84,z+1.38,-U),e.add(I),T.push(I)}const F=U>=14&&U<29?26:27,q=new ve,w=nt+$*Math.min(1.7,W*.55);q.position.set(w,Dr(w,U),-U),q.scale.setScalar(.38+.082*zn(L*41)),q.rotation.y=L*2.4;for(let I=0;I<2+L%3;I++){const Y=.54-I*.095,at=I?.32*cr(I*2.4):0,ht=I?.28*zn(I*2.4):0,pt=new jt(y,S),K=new jt(v,C[F-26]);pt.scale.set(.052,Y+.06,.052),pt.position.set(at,Y*.5-.03,ht),K.scale.set(Y*.55,Y*(F===26?.68:.4),Y*.55),K.position.set(at,Y,ht),K.rotation.z=.17*zn(L+I),q.add(pt,K)}e.add(q),A.push({patch:q,type:F})}for(const[L,U]of n){const nt=go(U);nt.computeVertexNormals(),e.add(new jt(nt,L))}const E=new bs(16762234,8,8,1.58);e.add(E,new Vf(12241404,7954552,.77));const B=new re,R=[];for(let L=0;L<310;L++){const U=t()*42;R.push(Tn(U)+eo(U)*(t()-.5)*1.64,t()*4-U*.045,-U)}B.setAttribute("position",new Yt(R,3));const k=new Af(B,new ac({color:16772249,size:.038,transparent:!0,opacity:.85}));e.add(k);const N=rh();N.group.position.set(Tn(37),Dr(Tn(37),37),-37),N.group.scale.setScalar(1.39),e.add(N.group);const H=new bs(16755249,9,8);H.position.copy(N.group.position),H.position.y+=1.4,H.position.z+=.8,e.add(H);const G=[6,21].map((L,U)=>{const nt=new jt(new $n(.322),new Ee({color:U?16742634:7929855,emissive:U?10103954:34961,metalness:.35,roughness:.26}));return nt.position.set(Tn(L),1,-L),nt.scale.y=1.66,e.add(nt),nt});return{lizards:i_(e,Tn,Dr),scene:e,torch:E,nodes:G,relic:N,lights:T,specks:k,patches:A}}function f_(i,t,e,n){let r,s=null,o=-1;const a=i.position,c=t.trail.caps??={};let l=-1;Fn("pickCap").onclick=()=>{if(!s||l<0||c[l]>Date.now())return;const{type:p,patch:x}=r.patches[l],d=t.active("forage")?2:1;t.items[p]+=d,t.reward(x.position),c[l]=Date.now()+18e4,x.visible=!1,l=-1,Fn("pickCap").hidden=!0,t.save(),e("+"+d+" "+Or[p-19][0])};function u(p,x){r??=u_(),s={pos:a.clone(),yaw:p,pitch:x},a.set(0,1.66,0),n(0,-.082),document.body.classList.add("below"),Fn("underground").hidden=!1,e("Follow the crystals into the mountain")}function h(){s&&(a.copy(s.pos),n(s.yaw,s.pitch),s=null,document.body.classList.remove("below"),Fn("underground").hidden=!0)}Fn("returnPit").onclick=h,Fn("claim").onclick=()=>{o<0||(o===2?(t.loot("vault",[[14,30],[17,1]]),e("30 gold coins · Crown of the deep")):(t.loot("gem"+o,[[15+o,1]]),e(o?"Violet geode found":"Glowstone found")),Fn("claim").hidden=!0,o=-1)};function f(p,x,d,g,_){const y=g*_/Math.max(1,ia(p,x)),v=me.clamp(-a.z+(p*cr(d)-x*zn(d))*y,-2.7,40.6),T=eo(v)-1.22,A=me.clamp(a.x+(p*zn(d)+x*cr(d))*y,Tn(v)-T,Tn(v)+T);ia(A-Tn(37),v-37)>1.34&&(a.x=A,a.z=-v),a.y=Dr(a.x,-a.z)+1.64}function m(p,x,d){const{scene:g,lights:_,torch:y,nodes:v,relic:T,specks:A}=r;r.lizards(x,d,a),y.position.copy(a),y.position.y-=.24,_.forEach((R,k)=>R.intensity=22+3*zn(x*1.7+k)),A.position.y=.25*zn(.67*x);const C=-a.z;let S=2.75;l=-1;const E=Date.now();r.patches.forEach(({patch:R},k)=>{R.visible=!(c[k]>E);const N=ia(a.x-R.position.x,a.z-R.position.z);R.visible&&N<S&&(S=N,l=k)}),Fn("pickCap").hidden=l<0,l>=0&&(Fn("pickCap").textContent="Pick "+Or[r.patches[l].type-19][0]),Fn("region").textContent=C<14?"Glowstone Hollow":C<29?"Violet Grotto":"Amber Vault",o=-1,v.forEach((R,k)=>{R.visible=!t.opened["gem"+k],R.rotation.y=x,R.position.y=1.24+.16*cr(x*2)+R.position.z*.045,R.visible&&a.distanceTo(R.position)<2.89&&(o=k)});const B=!!t.opened.vault;!B&&ia(a.x-Tn(37),C-37)<3.3&&(o=2),T.update(d,B),Fn("claim").hidden=o<0,Fn("claim").lastChild.textContent=o===2?"Open chest":"Collect gem",p.render(g,i)}return{enter:u,leave:h,move:f,render:m,active:()=>!!s}}const{sin:Un,cos:Er,hypot:$s,abs:Tr,PI:ls}=Math,fi=i=>document.getElementById(i),h_={0:"Stone",8:"Earthworm",9:"Copper ore",10:"Iron ore",11:"Ammonite fossil",12:"Quartz crystal",13:"Fossil tooth"},d_=["Topsoil","Clay","Sandstone","Shale","Bedrock"];function p_(i,t,e,n,r,s,o){const a=t.position,c=new X;let l=[],u=!1,h=0,f=0,m=0,p=-10,x=null,d=!1;function g(K,Q){return Math.max(Tr(K),Tr(Q))>84||Rt(K,Q)<.78||Tr(K+8)<4.05&&Tr(Q-25)<4.79||Q>27&&Q<38&&Tr(K+1.65-.24*(Q-29))<.88||l.some(J=>$s(J.x-K,J.z-Q)<1.86)?!0:Ln.some(([J,st,et])=>Tr(K-J)<et+.62&&$s(K-J,Q-st)<et+.62)}const _=K1(Rt,e.soil,g),y=(K,Q)=>Rt(K,Q)-ie(K,Q),v=!e.soil.caches,T=e.soil.caches??=[];if(v)for(const[K,Q]of Object.entries(e.soil.edits).sort((J,st)=>st[1]-J[1])){if(Q<3.6)break;const J=K%265*2/3-88,st=Math.floor(K/265)*2/3-88;T.some(et=>$s(et.x-J,et.z-st)<4.5)||T.push({x:J,z:st})}const A=rh();i.add(A.group);let C=null,S=0;function E(){T.some(K=>$s(K.x-f,K.z-m)<4.5)||T.push({x:f,z:m})}fi("treasure").onclick=()=>{!C||e.opened[C]||(e.loot(C,[[14,8],[18,1]]),n("8 gold coins · Trilobite fossil"),fi("treasure").hidden=!0)};function B(K){C=null;let Q=6.4;for(let J=0;J<T.length;J++){const st=T[J],et=$s(a.x-st.x,a.z-st.z);et>=Q||ie(st.x,st.z)<3.57||(Q=et,C="cache"+J,A.group.position.set(st.x,y(st.x,st.z)+.05,st.z))}A.group.visible=!!C,A.update(Math.max(0,h-S),!!e.opened[C],C),S=h,fi("treasure").hidden=!K||!C||!!e.opened[C]||!!x,fi("descend").hidden=!K||!!x||Math.max(ie(a.x,a.z),ie(f,m))<5.7}const R=new re().setAttribute("position",new Pe(new Float32Array(291),3)),k=new Wa(R,new vo({color:16765047,transparent:!0,opacity:.89}));k.frustumCulled=!1,i.add(k);const N=new ve;i.add(N);function H(K,Q,J,st,et=0){const lt=new jt(Q,new Ee({color:J,side:2,roughness:.66}));return lt.position.set(0,st,et),K.add(lt),lt}H(N,new ye(.025,.023,.86,9),10643001,0),H(N,new ye(.042,.032,.137,10),4476506,-.385);const G=new Uf;G.moveTo(-.142,0),G.lineTo(-.129,-.188),G.quadraticCurveTo(-.104,-.271,0,-.319),G.quadraticCurveTo(.104,-.271,.129,-.188),G.lineTo(.142,0),G.closePath(),H(N,new dc(G,{depth:.009,bevelSize:.005,bevelThickness:.006,bevelSegments:2}),10464690,-.433),H(N,new un(.278,.027,.039),3688785,-.441);const L=new mr(new vn(1,0),new Ee({color:9981996}),29);L.frustumCulled=!1,i.add(L);const U=new fe,nt=new X,W=new Map;for(const K of[0,8,9,10,11,12,13]){const Q=new ve;if(K===11||K===8){const J=[];for(let st=0;st<=48;st++){const et=st*.29,lt=.016+st*.0041;J.push(K===11?new X(Er(et)*lt,Un(et)*lt,0):new X(st*.009-.21,Un(et*.64)*.052,0))}H(Q,new qa(new hc(J),64,K===11?.042:.026,9,!1),K===11?16768150:16291201,0),K===11&&H(Q,new ye(.223,.214,.063,28).rotateX(ls/2),8608055,0,-.041)}else if(K===13)H(Q,new Si(.117,.338,10).rotateZ(ls),16772027,0),H(Q,new un(.27,.081,.165),7754300,.161);else if(K===12)for(let J=-1;J<=1;J++){const st=H(Q,new $n(.116),10415871,0);st.scale.y=2.13,st.position.x=J*.09,st.rotation.z=-J*.46}else if(H(Q,new Xa(.174),7431771,0),K)for(let J=0;J<9;J++){const st=H(Q,new vn(.061),K===9?16090934:10134717,.119*Un(J*2),.128*Er(J*2));st.position.x=.104*Un(J*5)}i.add(Q),Q.visible=!1,W.set(K,Q)}let $=null,it=3.05,z=null;function j(K=!1){if(!d||x)return;u||(u=!0);const Q=y(f,m);ie(f,m)>=3.6&&E();const{changed:J,fresh:st,level:et}=_(f,m,K);if(!J){at=null,n(K?"Already filled":"Bedrock · move to widen the pit");return}if(z=-$t(Math.atan2(a.y-y(f,m),it),.46,1.42),o(z),nt.set(f,Q,m),p=h,s.shadowMap.needsUpdate=!0,$=null,st){const lt=Math.abs(Math.floor(f/3)*17+Math.floor(m/3)*5);if(et===2&&lt%3===0){$=0;for(let D=0;D<12;D++){const gt=D*2.4,xt=f+2.94*Un(gt),vt=m+2.94*Er(gt);if(!g(xt,vt)&&ie(xt,vt)<.16){r.burrow(xt,vt),$=null,n("A rabbit bolted from its burrow!");break}}}else $=[0,8,lt%2?0:8,9,11,10,12,lt%2?9:11,13][Math.min(8,et)],n("+1 · "+h_[$])}ie(f,m)>=3.6&&E(),e.dug($)}let F=null;function q(){if(ie(a.x,a.z)<.32||x)return;if(F&&ie(F.x,F.z)<.05&&F.distanceTo(a)<13&&!g(F.x,F.z)){x={start:a.clone(),end:F.clone(),at:h},o(-.48),Y();return}const K=Math.atan2(c.x,c.z);for(let Q=1;Q<=20;Q+=.45)for(let J=0;J<24;J++){const st=K+J*(J%2?1:-1)*ls/24,et=a.x+Un(st)*Q,lt=a.z+Er(st)*Q;if(!g(et,lt)&&ie(et,lt)<.05){x={start:a.clone(),end:new X(et,y(et,lt)+1.72,lt),at:h},o(-.31),Y();return}}n("Fill beneath your feet to climb up")}function w(){if(!x)return!1;const K=$t((h-x.at)/1.3);return a.lerpVectors(x.start,x.end,me.smoothstep(K,.45,1)),a.y=I(x.start.y,x.end.y,K),K>=1&&(x=null),!0}function I(K,Q,J){const st=Math.max(K,Q)+.86;return K+(st-K)*me.smoothstep(J,0,.55)-(st-Q)*me.smoothstep(J,.78,1)}function Y(){u=!1,at=null,z=null}let at=null;const ht=fi("dig");ht.onpointerdown=K=>{K.button===0&&(ht.setPointerCapture(K.pointerId),at=h+.58,j())},ht.onlostpointercapture=()=>at=null,ht.onclick=K=>{K.detail===0&&j()},fi("fill").onclick=()=>j(!0),fi("finish").onclick=Y,fi("climb").onclick=q,addEventListener("keydown",K=>{K.repeat||(K.code==="KeyF"&&!ht.hidden&&!document.body.classList.contains("below")&&(at=h+.58,j()),K.code==="Escape"&&Y())}),addEventListener("keyup",K=>{K.code==="KeyF"&&(at=null)}),addEventListener("blur",()=>at=null);function pt(K,Q,J,st){h=K,l=J,t.getWorldDirection(c);const et=Math.atan2(c.x,-c.z);z!==null&&Tr(z-t.rotation.x)>.015&&(z=null),z===null&&(it=$t(3.05+Math.min(0,t.rotation.x+.68)*3.88,.03,3.05)),f=a.x+Un(et)*it,m=a.z-Er(et)*it,d=Q&&!x&&!g(f,m);const lt=ie(f,m),D=ie(a.x,a.z);if(!x&&Q&&D<.01&&!g(a.x,a.z)&&(F=a.clone(),F.y=Rt(a.x,a.z)+1.72),!Q&&!x&&D<.08&&Y(),at!==null&&h>=at&&(at=h+.36,d&&j()),B(Q),st("dig",d,u?"Scoop":"Dig"),st("fill",d&&lt>.02,"Fill in"),st("climb",D>.32&&!x,"Climb out"),st("finish",u,"Done"),fi("soil").hidden=!u,fi("soil").textContent=d?d_[lt<.61?0:lt<1.9?1:lt<3.3?2:lt<4.85?3:4]+" · "+lt.toFixed(1)+" m  /  6 m":"Aim at open ground",k.visible=u&&d,k.visible){const vt=R.attributes.position;for(let V=0;V<=96;V++){const b=f+.98*Er(V*ls/48),M=m+.98*Un(V*ls/48);vt.setXYZ(V,b,y(b,M)+.065,M)}vt.needsUpdate=!0}const gt=h-p,xt=Un(ls*$t(gt/.42));if(N.visible=u,N.position.set(Math.min(.52,.341*t.aspect),-.445+xt*.08,-.608-xt*.142).applyQuaternion(t.quaternion).add(a),N.quaternion.copy(t.quaternion),N.rotateX(2.24-xt*.35),N.rotateZ(-.31),N.rotateY(.27),L.visible=gt<.83,L.visible){for(let vt=0;vt<L.count;vt++){const V=vt*2.4,b=.418+gt*(.71+vt%5*.41);U.position.copy(nt),U.position.x+=b*Un(V),U.position.z+=b*Er(V),U.position.y+=gt*(1.6+vt%6*.45)-5.2*gt*gt,U.rotation.set(V,gt*8,V+gt*4),U.scale.setScalar((.032+.019*(vt%4))*(1-gt/.83)),U.updateMatrix(),L.setMatrixAt(vt,U.matrix)}L.instanceMatrix.needsUpdate=!0}for(const[vt,V]of W)V.visible=vt===$&&gt<1.55,V.visible&&(V.position.set(-.135,.092+.036*Un(gt*4),-1.27).applyQuaternion(t.quaternion).add(a),V.quaternion.copy(t.quaternion),V.rotateY(.73*Un(gt*5)),V.scale.setScalar(Math.min(1,gt*7,(1.55-gt)*4)*.68));return u||!!x||d&&lt>.02}return{update:pt,move:w,reset(){Y(),F=null,x=null,p=-10},active:()=>u}}const Ar=i=>document.getElementById(i),hs=["Stones","Twigs","Acorns","Wildflowers","Rainbow trout","Yellow perch","Lake char","Moon carp","Earthworms","Copper ore","Iron ore","Ammonites","Quartz crystals","Fossil teeth","Gold coins","Glowstone","Violet geodes","Crown of the deep","Trilobites"],sf=[12172480,12878913,11494962,16741522],Nl="wildreach.pack.1";hs.push(...Or.map(([i])=>i));function m_(i,t,e,n=()=>{}){let r;try{r=JSON.parse(localStorage.getItem(Nl))}catch{}for(r?.items||(r={items:[10,5,0,0,0,0,0,0],taken:{},best:[0,0,0,0],sites:[]});r.items.length<hs.length;)r.items.push(0);r.dig??={edits:{},found:{}},r.opened??={};const s=r.trail??={planes:[],boats:[],food:[0,0],until:0};for(;s.food.length<da.length;)s.food.push(0);s.effects??={};const o=F=>s.effects[F]>Date.now(),a=s.games??={},c={pop:["Pop five bubbles",5],kite:["Fly at full line in strong wind",1],splash:["Land a snowball in water",1],skip:["Skip a stone five times",1],plane:["Glide 20 metres",1],tracks:["Leave 12 snowy steps",12]};function l(F){const[q,w]=c[F];if(!(a[F]>=w))if(a[F]=(a[F]||0)+1,a[F]===w)e(q+" · +10 points"),p();else try{localStorage.setItem(Nl,JSON.stringify(r))}catch{m=!1}}const u=()=>s.until>Date.now(),h=()=>r.sites.filter(F=>F.lantern).length>=4;function f(F,q){if(!r.opened[F]){for(const[w,I]of q)r.items[w]+=I;r.opened[F]=!0,n(),p()}}let m=!0;function p(){try{localStorage.setItem(Nl,JSON.stringify(r))}catch{m=!1}x()}function x(){Ar("packItems").innerHTML=hs.map((F,q)=>(q===4?"<h3>Fish · personal best</h3>":q===8?"<h3>Excavation finds</h3>":q===14?"<h3>Treasure</h3>":q===19?"<h3>Foraging guide</h3>":"")+'<div class="packRow"><span>'+F+"</span><small>"+(q>=19?Or[q-19][1]:r.best[q-4]?r.best[q-4]+" cm":"")+"</small><b>"+r.items[q]+"</b></div>").join(""),Ar("saveStatus").textContent=m?"Saved in this browser":"Session only · storage unavailable",Ar("total").textContent=r.items.reduce((F,q)=>F+q,0)}function d(F,q){r.items[F+4]++,r.best[F]=Math.max(q,r.best[F]),p(),n(),e(hs[F+4]+" · "+q+" cm")}function g(F,q){return r.items[0]<F||r.items[1]<q?(e("Need "+F+(F===1?" stone":" stones")+(q?" and "+q+" twigs":"")),!1):(r.items[0]-=F,r.items[1]-=q,!0)}function _(F){r.items[0]+=F.kind==="cairn"?F.stack:2}function y(F){r.sites=F.map(({x:q,y:w,z:I,kind:Y,stack:at,lit:ht,lantern:pt,fallen:K,planted:Q,harvest:J})=>({x:q,y:w,z:I,kind:Y,stack:at,lit:ht,lantern:pt,fallen:K,planted:Q,harvest:J})),p()}const v=[],T=new fe,A=new mr(new vn(1,1),new Ee,5200);A.frustumCulled=!1,i.add(A);const C=$1(A);let S=91245,E,B=!0,R=1/0,k=1/0;const N=()=>(S=S*16807%2147483647)/2147483647;function H(F,q,w){const I=Rt(F,q);if(I<.42||Math.abs(F+8)<4.1&&Math.abs(q-25)<5||Ln.some(([lt,D,gt])=>Math.hypot(F-lt,q-D)<gt+.44))return;const Y={x:F,y:I,z:q,type:w,index:v.length,parts:[]};v.push(Y);const at=Math.sin(F*71+q*51)*4813,ht=at-Math.floor(at),pt=([.62,.65,.42,.64][w]??([19,21,25].includes(w)?.36:.61))*(.8+.4*ht),K=at*2,Q=Math.cos(K),J=Math.sin(K);let st=0;function et(lt,D,gt,xt,vt,V,b,M=0,O=0){const Z=F+pt*(lt*Q+gt*J),ft=q+pt*(gt*Q-lt*J),ot=w<3?Rt(Z,ft):I;T.position.set(Z,ot+D*pt,ft),T.scale.set(xt*pt,vt*pt,V*pt),T.rotation.set(0,O+K,M,"YXZ"),T.updateMatrix(),st=Math.max(st,(D+vt)*pt),Y.parts.push([new Lt(b).offsetHSL((ht-.5)*.036,0,(ht-.5)*.09),T.matrix.clone()])}if(w>=19)a_(w,et,ht);else if(w===0)et(0,.107,0,.287,.162,.192,sf[0],.13),et(.162,.062,.133,.155,.103,.147,8616566);else if(w===1)for(let lt=0;lt<3;lt++)et(0,.081+lt*.028,lt*.064,.487,.035,.035,lt===1?8999989:sf[1],.08,lt*.42);else if(w===2){for(let lt=0;lt<2;lt++){const D=lt*.225,gt=lt?-.67:.44,xt=lt*.081,vt=(V,b,M,O)=>et(D-V*Math.sin(gt),.128+V*Math.cos(gt),xt,b,M,b,O,gt);vt(0,.091,.137,lt?11757099:13337403),vt(-.119,.024,.038,7881503),vt(.093,.107,.075,5845786),vt(.072,.111,.025,9787684),vt(.177,.018,.056,4729366)}et(-.09,.044,.12,.177,.025,.062,8811315,.11,.36)}else{const lt=.14*Math.sin(F+q),D=[15164265,16762754,14582702,16772553][Y.index%4];et(0,.305,0,.015,.347,.015,5669173,lt);for(const gt of[-1,1])et(gt*.083,.32+gt*.071,.01,.157,.024,.052,gt>0?6523449:4155700,gt*.52,gt*.32);for(let gt=0;gt<10;gt++){const xt=gt*.6283,vt=gt%2?.121:.094;et(vt*Math.cos(xt)-lt*.31,.625+.014*Math.cos(gt*3),-vt*Math.sin(xt),.115,.028,.055,D,.18+.26*Math.sin(gt),xt)}et(-lt*.31,.651,0,.083,.033,.083,9127963),et(-lt*.31,.67,0,.063,.031,.063,16761679)}Y.top=st}for(const F of[[-2.6,39.4,0],[-3.66,37,1],[-5.2,34.1,2],[-1.75,35.7,3],[3,42,1]])H(...F);for(let F=0;F<1030;F++){const q=N()*6.283,w=Math.sqrt(N())*68,I=Math.sin(q)*w,Y=Math.cos(q)*w,at=Ze(I,Y),ht=N();H(I,Y,rf(at,ht))}for(let F=0;F<740;F++){const q=N()*168-84,w=N()*168-84;Math.hypot(q,w)>68&&H(q,w,rf(Ze(q,w),N()))}for(const[F,q]of[[0,[19]],[1,[20,21]],[2,[22,23]],[3,[24,25]]]){const[,w,I,Y]=Yn[F];q.forEach((at,ht)=>{const pt=Y+(ht?.23:-.23),K=F?2.65:4.8;H(w+K*Math.sin(pt),I-K*Math.cos(pt),at)})}function G(F){if(!B&&Math.hypot(F.x-R,F.z-k)<5)return;let q=0;for(const w of v)if(!(w.missing||(w.x-F.x)**2+(w.z-F.z)**2>36**2)){w.first=q;for(const[I,Y]of w.parts){let at=Y;if(w.growth<1){at=T.matrix.copy(Y).scale(T.scale.setScalar(w.growth));for(const[ht,pt]of[[12,w.x],[13,w.y],[14,w.z]])at.elements[ht]=pt+(at.elements[ht]-pt)*w.growth}A.setColorAt(q,I),A.setMatrixAt(q++,at)}}A.count=q,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),R=F.x,k=F.z,B=!1}function L(F){const q=(r.taken[F.index]||0)-Date.now(),w=F.type>=19||F.type===3,I=w?Math.min(1,Math.max(0,1-q/75e3)):1,Y=q>0&&(!w||!I)||ie(F.x,F.z)>.05;(F.missing!==Y||F.growth!==I)&&(F.growth=I,F.missing=Y,B=!0)}v.forEach(L);let U=0;const nt=["stones","twigs","acorn","wildflower"],W=F=>nt[F]||hs[F];function $(F){const q=Array(hs.length).fill(0);for(const w of F){if(w.missing)continue;const I=w.type<2?3:o("forage")?2:1;r.items[w.type]+=I,q[w.type]+=I,r.taken[w.index]=Date.now()+18e4,L(w)}q.some(Boolean)&&(n(F[0]),e(q.map((w,I)=>w?"+"+w+" "+W(I)+(I===2&&w>1?"s":""):"").filter(Boolean).join(" · ")),p())}function it(F,q,w=!1){E=null;const I=[],Y=t.position,at=Date.now();let ht=3.65;const pt=Ze(Y.x,Y.z),K=new X;t.getWorldDirection(K);for(const Q of v){if(at>U&&(Q.missing||Q.growth<1)&&L(Q),Q.missing||Q.growth<1||Math.abs(Q.x-Y.x)>3.65)continue;const J=Q.x-Y.x,st=Q.z-Y.z,et=Math.hypot(J,st);if(w&&Q.type!==3&&et<1.05&&Math.abs(Y.y-1.72-Q.y)<.65){I.push(Q);continue}const lt=Q.type>=19&&pt!==0&&Ze(Q.x,Q.z)===pt?et-3.65:et;q&&et<3.65&&lt<ht&&(et<1.3||J*K.x+st*K.z>.49*et)&&(E=Q,ht=lt)}if(I.length&&$(I),G(Y),at>U&&(U=at+2e3),C(E,F),E){const{type:Q}=E;Ar("gather").lastChild.textContent=Q===3?"Pick flower":(Q>=19?"Pick ":"Pick up ")+W(Q)}Ar("gather").hidden=!E}Ar("gather").onclick=()=>{E&&($([E]),E=null,C(null,0),Ar("gather").hidden=!0)},x();function z(F){F!==null&&(r.items[F]++,n()),v.forEach(L),p()}function j(F=!1){return o("angler")?"meal":s.saveWorms||!r.items[8]?null:(F&&(r.items[8]--,p()),"worm")}return{reward:n,trail:s,save:p,fed:u,active:o,score:l,challenges:c,complete:h,opened:r.opened,loot:f,dug:z,bait:j,soil:r.dig,items:r.items,update:it,catchFish:d,spend:g,reclaim:_,commit:y,initial:r.sites}}const{sin:Di,cos:Cr,PI:ra,hypot:Ol}=Math,cs=i=>document.getElementById(i);function g_(i,t,e,n,r){const s=t.position,o=new ve;i.add(o),o.position.set(12,0,24);const a=11892031,c=7157277,l=1532772;function u(W,$,it,z,j,F,q,w=0,I=o){const Y=new jt(new un(z,j,F),new Ee({color:q}));return Y.position.set(W,$,it),Y.rotation.y=w,I.add(Y),Y}const h=[.568,.718,.771,.664,.385,.026];for(let W=0;W<5;W++){const $=1.4-W*.7,it=h[W],z=h[W+1],j=new re;j.setAttribute("position",new Yt([-it,.094,$+.35,it,.094,$+.35,-z,.094,$-.35,z,.094,$-.35],3)),j.setIndex([0,1,2,2,1,3]),j.computeVertexNormals(),o.add(new jt(j,new Ee({color:W%2?a:c,side:2})));for(const F of[-1,1]){const q=F*Math.atan2(it-z,.7),w=Ol(it-z,.7)+.052;u(F*(it+z)/2,.115,$,.083,.526,w,l,q),u(F*(it+z)/2,.396,$,.115,.076,w,a,q)}}u(0,.127,1.75,1.21,.51,.098,l);for(const W of[-.89,.466,1.26])u(0,.342,W,W<0?1.18:1.382,.078,.299,a);const f=[-1,1].map(W=>{const $=new ve;return o.add($),$.position.set(.74*W,.428,-.22),u(.276*W,0,0,1.97,.062,.061,c,0,$),u(1.135*W,0,0,.603,.063,.202,a,0,$),$}),m=new ve;i.add(m);for(const W of[1,-1]){const $=new jt(new He(.122,14,10,0,ra*2,W>0?0:ra/2,ra/2),new je({color:W>0?16729125:16774076}));m.add($)}const p=new jt(new ye(.01,.03,1,9),new Ee({color:9459499})),x=new Wa(new re().setFromPoints([new X,new X,new X]),new vo({color:16776669,transparent:!0,opacity:.75}));x.frustumCulled=!1,i.add(p,x);let d=!1,g=null,_=0,y=0,v=0,T=0,A=0,C=0,S=null;const E=new X,B=new X,R=new X(0,1,0);function k(W,$){return Rt(W,$)<-.94&&Rt(W+1.34,$)<-.38&&Rt(W-1.34,$)<-.38&&Rt(W,$+1.52)<-.38&&Rt(W,$-1.52)<-.38}function N(W){t.getWorldDirection(E),E.y=0,E.normalize();for(let $=W;$<14;$+=.45){const it=s.x+E.x*$,z=s.z+E.z*$;if(k(it,z))return new X(it,0,z)}}function H(){g=null,m.visible=x.visible=p.visible=!1,cs("bite").hidden=!0}H();function G(){H(),d=!1}cs("row").onclick=()=>{if(H(),d){const W=o.position;let $=null;for(let it=0;it<28;it++){const z=A+it*ra/14,j=W.x+2.45*Di(z),F=W.z-2.45*Cr(z);(!$||Rt(j,F)>Rt($.x,$.z))&&($={x:j,z:F})}Rt($.x,$.z)<-.6&&($.x=W.x+Cr(A)*1.43,$.z=W.z+Di(A)*1.43),s.set($.x,Math.max(.49,Rt($.x,$.z)+1.72),$.z),d=!1,r(-.15);return}S&&(A=Math.atan2(E.x,-E.z),k(s.x,s.z)?o.position.set(s.x,0,s.z):o.position.copy(S),d=!0,r(-.265),n("Move to row · Drag to steer"))};function L(W,$,it,z){const j=o.position;A=it;const F=z*(g?0:3.62)/Math.max(1,Ol(W,$)),q=j.x+(Di(it)*W+Cr(it)*$)*F,w=j.z+(Di(it)*$-Cr(it)*W)*F;if(k(q,w)?(j.x=q,j.z=w):k(q,j.z)?j.x=q:k(j.x,w)&&(j.z=w),(W||$)&&!g){const I=C;C+=z*4.55,Math.floor(I/6.28)!==Math.floor(C/6.28)&&Mi(j.x,j.z,_)}s.set(j.x-Di(it)*.45,1.238+o.position.y,j.z+Cr(it)*.45)}function U(){if(g){if(_>=g.bite&&_<g.expires){const j=(v<6||v>18)&&Math.random()<.72?3:T===2||T===3?2:Math.random()<.48?0:1,F=g.bait?Math.max(Math.random(),Math.random()):Math.random();e.catchFish(j,Math.round([26,13,32,38][j]+F*32))}else n("Line reeled in");H();return}const W=N(d?5:3.6);if(!W)return;const $=e.bait(!0),it=_+($?1:2.1)+Math.random()*($?1:2.8);g={p:W,bait:$,bite:it,expires:it+($?3.6:2.55),origin:s.clone()},Mi(W.x,W.z,_),r(-Math.atan2(s.y,Ol(W.x-s.x,W.z-s.z))+.068)}cs("fish").onclick=U;function nt(W,$,it,z,j,F){_=W,y=$,v=it,T=z;const q=o.position;if(q.y=Nr(q.x,q.z,W,y),o.rotation.set(.031*Di(W*1.8),-A,.05*Cr(W*1.77),"YXZ"),f.forEach((w,I)=>{const Y=I?1:-1;w.rotation.set(0,Y*.59*Di(C),Y*(-.31+.221*Cr(C)),"YXZ")}),S=j?N(2.4):null,g&&(g.origin.distanceTo(s)>1.7||s.y<.12)&&H(),g){const w=W>=g.bite,I=m.position.copy(g.p);I.y=Nr(I.x,I.z,W,y)+(w?.09*Di(W*21):.057),x.visible=m.visible=p.visible=!0,t.getWorldDirection(E),B.crossVectors(E,R).normalize();const Y=s.clone().addScaledVector(B,.241).addScaledVector(E,.33);Y.y-=.24;const at=s.clone().addScaledVector(E,1.42).addScaledVector(B,.456);at.y+=.236+.08*Di(W*(w?16:3));const ht=at.clone().sub(Y);p.position.lerpVectors(Y,at,.5),p.scale.y=ht.length(),p.quaternion.setFromUnitVectors(R,ht.normalize());const pt=x.geometry.attributes.position;pt.setXYZ(0,at.x,at.y,at.z),pt.setXYZ(1,(at.x+I.x)*.5,(at.y+I.y)*.5-.16,(at.z+I.z)*.5),pt.setXYZ(2,I.x,I.y,I.z),pt.needsUpdate=!0,cs("bite").hidden=!1,cs("bite").textContent=w?"Bite! Reel in now":g.bait==="worm"?"Worm on the hook…":g.bait?"Angler bonus…":"Watching the float…",w&&!g.splash&&(g.splash=!0,Mi(I.x,I.z,W)),W>=g.expires&&(H(),n("It got away"))}F("row",!g&&(d||S),d?"Get out":"Rowboat"),F("fish",g||d&&N(5)||j&&N(3.6),g?"Reel in":e.bait()==="worm"?"Fish · 1 worm":e.bait()?"Fish · bonus":"Fish"),cs("fish").classList.toggle("strike",!!g&&W>=g.bite)}return{move:L,update:nt,reset:G,aboard:()=>d,hull:()=>d?o.position:null,fishing:()=>!!g}}function x_(i,t){const e=new ve;e.position.set(.071,2.363,-1.97),i.add(e);const n=7356452,r=14789450,s=[],o=(d,g,_,y,v,T)=>{const A=new Ee({color:_,roughness:.49,metalness:_===r?.41:.032,emissive:new Lt(_).multiplyScalar(.21)}),C=new jt(g,A);return C.position.set(y,v,T),d.add(C),C};function a(d,g,_,y,v,T,A){o(e,new un(y,v,T),A,d,g,_)}a(0,0,-.159,1.173,1.132,.05,1060664);for(const d of[-1,0,1])a(0,.54*d,0,1.246,.048,.37,n),a(0,.54*d,.19,1.232,.012,.009,r);for(const d of[-1,1])a(d*.578,0,0,.061,1.13,.372,n),a(d*.578,0,.188,.015,1.12,.016,r),a(d*.18,0,-.044,.016,1.073,.229,4335899);const c=[[11,"Ammonite","A coiled shell from the sandstone layer."],[13,"Fossil tooth","A sharp tooth unearthed at bedrock."],[18,"Trilobite","An armoured fossil from a buried chest."],[15,"Glowstone","A luminous crystal from the first chamber."],[16,"Violet geode","Found deep in the violet grotto."],[17,"Crown of the deep","Recovered from the Amber Vault."]];for(let d=0;d<6;d++){const g=(d%3-1)*.364,_=d<3?.26:-.28,y=new ve;if(y.position.set(g,_,.025),e.add(y),s.push(y),a(g,_-.17,.02,.291,.064,.253,4532507),a(g,_-.172,.155,.159,.04,.008,r),d===0){const v=[];for(let T=0;T<=63;T++){const A=T*.247,C=.01+T*.0019;v.push(new X(C*Math.cos(A),C*Math.sin(A),.039))}o(y,new ye(.144,.138,.045,30),10844238,0,0,0).rotation.x=Math.PI/2,o(y,new qa(new hc(v),90,.019,8,!1),16770476,0,0,0)}else if(d===1){o(y,new Si(.095,.236,12),16771516,0,-.007,0).rotation.z=3.33;for(const v of[-1,1])o(y,new He(.07,12,8),11958867,v*.061,.121,0).scale.y=.69}else if(d===2){for(let v=0;v<11;v++)o(y,new He(1,12,7),v%2?13142087:14923127,0,.132-.025*v,0).scale.set(.12-.0023*(v-4)**2,.022,.054);o(y,new He(1,14,8),9000242,0,.014,.05).scale.set(.033,.143,.026)}else if(d===5){o(y,new ye(.128,.115,.082,18),r,0,-.076,0);for(let v=0;v<8;v++){const T=.111*Math.sin(v*Math.PI/4),A=.111*Math.cos(v*Math.PI/4);o(y,new Si(.053,.15,6),r,T,.034,A),o(y,new $n(.024),v%2?16731430:2485497,T,.113,A)}}else for(let v=-1;v<=1;v++){const T=o(y,new $n(.067),d===3?4915194:12276735,v*.065,v?-.018:.032,0);T.scale.y=v?1.86:2.51,T.rotation.z=-v*.31}}const l=o(e,new un(1.1,1.06,.009),11529727,0,0,.176);l.material.transparent=!0,l.material.opacity=.088,l.material.depthWrite=!1;const u=d=>document.getElementById(d),h=new cn(49,1,.02,3);let f=!1;function m(d){f=d,document.body.classList.toggle("inspecting",d),u("exhibit").hidden=!d,d&&(u("catalogue").innerHTML=c.map(([g,_,y])=>'<div class="'+(t.items[g]?"owned":"")+'"><b>'+_+"</b><span>"+y+"</span></div>").join(""),u("tally").textContent=s.filter((g,_)=>t.items[c[_][0]]).length+" / 6")}u("cabinet").onclick=()=>m(!0),u("backRoom").onclick=()=>m(!1),addEventListener("keydown",d=>{d.code==="Escape"&&m(!1)});function p(){s.forEach((d,g)=>d.visible=t.items[c[g][0]]>0)}function x(d,g){const _=innerWidth/innerHeight,y=innerWidth<740&&innerHeight>innerWidth,v=y?Math.max(2.62,1.62/_):Math.max(1.79,2.69/_);h.aspect=_,h.updateProjectionMatrix();const T=e.getWorldPosition(new X);h.position.copy(T),h.position.z+=1.51,h.fov=2*Math.atan(v/3.02)*180/Math.PI,h.updateProjectionMatrix();const A=h.projectionMatrix.elements;A[8]=y?0:.302,A[9]=y?-.352:0,d.render(g,h)}return{update:p,render:x,active:()=>f}}const Zs=new X;function Nn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Zs.copy(t),Zs[n]=0,Zs.normalize();const l=.5*o/(o+a),u=1-Zs.angleTo(i)/c;return Math.sign(Zs[e])===1?u*l:a/(o+a)+l+l*(1-u)}class _c extends un{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new X,l=new X,u=new X(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,p=h.length/6,x=new X,d=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*s,h[g+1]=u.y*Math.sign(c.y)+l.y*s,h[g+2]=u.z*Math.sign(c.z)+l.z*s,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),m[_+0]=Nn(x,l,"z","y",s,n),m[_+1]=1-Nn(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),m[_+0]=1-Nn(x,l,"z","y",s,n),m[_+1]=1-Nn(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),m[_+0]=1-Nn(x,l,"x","z",s,t),m[_+1]=Nn(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),m[_+0]=1-Nn(x,l,"x","z",s,t),m[_+1]=1-Nn(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),m[_+0]=1-Nn(x,l,"x","y",s,t),m[_+1]=1-Nn(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),m[_+0]=Nn(x,l,"x","y",s,t),m[_+1]=1-Nn(x,l,"y","x",s,e);break}}static fromJSON(t){return new _c(t.width,t.height,t.depth,t.segments,t.radius)}}const{abs:pn,sin:Qn,cos:us,PI:Li,hypot:of}=Math;function __(i,t,e,n,r){const s=new ve,o=t.position;s.position.set(-8,1.95,25),i.add(s);const a=8866860,c=4991262,l=16771257,u=1532776,h=11814693,f=12683577,m=new Ee({vertexColors:!0,roughness:.85}),p=[];function x(w,I,Y,at,ht,pt=0,K=0,Q=0){w.index&&(w=w.toNonIndexed()),w.deleteAttribute("uv"),w.rotateX(pt).rotateY(K).rotateZ(Q).translate(Y,at,ht);const J=new Float32Array(w.attributes.position.count*3),st=new Lt(I);for(let et=0;et<J.length;et+=3)st.toArray(J,et);w.setAttribute("color",new Pe(J,3)),p.push(w)}function d(w,I,Y,at,ht,pt,K,Q=0){x(Q?new _c(at,ht,pt,2,Q):new un(at,ht,pt),K,w,I,Y)}function g(w){const I=new jt(go(p),m);p.length=0,I.receiveShadow=I.castShadow=!0,w.add(I)}function _(w,I,Y,at,ht,pt=s){const K=new jt(w,I);return K.position.set(Y,at,ht),pt.add(K),K}d(0,.115,0,5.8,.26,4.74,c);for(let w=0;w<21;w++)d(0,.283,(w-10)*.219,5.59,.099,.215,new Lt(11825475).multiplyScalar(.81+.19*Qn(w*2.1))),d(0,3.119,(w-10)*.219,5.59,.14,.214,a);for(let w=-2;w<=2;w++)d(w*1.25,2.99,0,.154,.194,4.62,c);for(const w of[-1,1]){d(0,.49,2.18*w,5.58,.31,.07,a),d(w*2.72,.49,0,.085,.31,4.48,a),d(w*2.7,1.65,-2.12,.164,2.85,.174,c);for(const I of[-1.13,1.13])d(w*2.701,.949,I,.28,.113,1.49,a),d(w*2.701,2.504,I,.24,.111,1.49,c)}d(.02,.345,.19,2.41,.025,2.32,h),d(.02,.36,.19,2.23,.008,2.15,l),d(.02,.369,.19,2.14,.012,2.05,u);for(let w=-1;w<=1;w++)for(let I=-1;I<=1;I++)for(const[Y,at]of[[.403,l],[.317,h],[.164,f]])x(new un(Y,.005,Y),at,I*.675,.381-Y*.014,w*.64+.19,0,Li/4);d(-1.92,.604,-1.021,1.42,.27,2.15,c,.039),d(-1.92,1.033,-2.03,1.48,1.04,.128,a,.043),d(-1.92,.805,-1.02,1.41,.245,2.03,l,.09);for(const w of[-1,1])d(-1.92+.327*w,1.016,-1.663,.616,.207,.472,16773069,.092),d(-1.92+.606*w,.474,-.055,.119,.32,.12,c);d(-1.92,.895,-.663,1.47,.246,1.461,u,.089);for(let w=0;w<3;w++)d(-1.92,1.022,-.18-w*.083,1.33,.011,.044,w===1?h:l);d(-.858,.643,-1.868,.58,.63,.583,a,.03),d(-.858,.959,-1.868,.65,.064,.642,c);for(const w of[.52,.796])d(-.858,w,-1.562,.5,.224,.054,11495738),d(-.858,w,-1.512,.074,.057,.065,f);for(const w of[-.455,.598])d(w,1.05,-1.98,.07,1.46,.401,c);for(let w=0;w<4;w++)if(d(.07,.38+.452*w,-1.98,1.09,.072,.438,a),w<3)for(let I=0;I<8;I++){const Y=.254+.116*Math.abs(Qn(I*7+w));d(-.345+.117*I,.416+w*.452+Y*.5,-1.965,.103,Y,.293,[h,c,u,4746565,f][(I+w*3)%5]),d(-.345+.117*I,.476+w*.452,-1.813,.095,.012,.013,f)}d(-1.43,2.169,-2.157,1.892,.911,.083,c),d(-1.43,2.169,-2.106,1.748,.796,.022,6920612),x(new ye(.15,.15,.03,24),16760393,-1.88,2.367,-2.078,Li/2);for(let w=0;w<3;w++)x(new Si(.44,.51+.18*Qn(w*2),4),[3630179,2377547,4289908][w],-1.92+w*.49,1.995,-2.054+w*.019,0,Li/4);d(-1.43,1.835,-2.008,1.77,.126,.07,2638403),d(1.32,1.097,1.797,2.065,.126,.735,a,.037);for(const w of[.438,2.204])for(const I of[1.54,2.041])d(w,.71,I,.091,.766,.096,c);d(1.26,.797,.979,.55,.123,.53,u,.047);for(const w of[1.042,1.478])d(w,.92,.762,.068,1.15,.071,c),d(w,.557,1.17,.064,.459,.06,a);d(1.26,1.379,.769,.549,.227,.092,a,.018);for(const w of[1.095,1.396])d(w,1.19,1.715,.293,.048,.337,l);x(new ye(.139,.091,.229,12),h,2.001,1.274,1.842);for(let w=0;w<9;w++)x(new He(1,8,6).scale(.071,.21,.039),w%2?4882751:7509826,2.001+.1*Qn(w*2.4),1.499,1.842+.1*us(w*2.4),.75,w*2.4);d(1.699,.429,-1.728,1.884,.182,.947,5851206,.031),d(1.699,1.04,-2.128,1.73,1.165,.136,2693656);for(let w=0;w<6;w++)for(const I of[-1,1])d(1.7+I*.714,.613+w*.183,-1.871,.365,.179,.612,w%2?9730153:8482142,.024);d(1.699,1.505,-1.873,1.213,.249,.613,11835e3,.03),d(1.699,1.671,-1.864,1.912,.138,.757,c,.026),d(1.699,2.397,-1.97,1.366,1.29,.432,12227191);for(let w=0;w<3;w++)x(new ye(.09,.09,.816,9),c,1.7,.614+w*.052,-1.641,0,0,Li/2+w*.131);for(const w of[-.858,1.137,2.199])x(new ye(.079,.082,.213,12),l,w,w<0?1.101:1.851,-1.613);x(new ye(.018,.018,.335,8),c,0,2.834,.014),x(new ye(.097,.326,.188,28),f,0,2.673,.014),g(s);const y=new je({color:12380927,transparent:!0,opacity:.09,depthWrite:!1,side:2});for(const w of[-2.862,2.862])for(const I of[-1.13,1.13])_(new oi(1.17,1.47),y,w,1.71,I).rotation.y=Li/2;_(new oi(1.814,1.49),y,1.12,1.8,2.376);const v=new ve;v.position.set(-1.882,0,2.354),s.add(v);for(let w=0;w<8;w++)d(.079+w*.158,1.39,0,.157,2.154,.103,w%2?u:2120027);for(const w of[-1,1]){for(const[I,Y,at]of[[.275,c,.063],[.211,f,.083]])x(new ye(I,I,.034,32),Y,.632,1.895,at*w,Li/2);x(new He(.067,12,9),f,1.067,1.284,.113*w),d(.634,.642,w*.056,1.25,.099,.052,c)}g(v);const T=new bs(16760680,0,5.1,1.56),A=new bs(16738852,0,3.4,1.43);T.position.set(.06,2.38,.05),A.position.set(1.71,.939,-1.351),s.add(T,A);const C=new je({color:16768896});_(new He(.12,18,12),C,0,2.54,.014);for(const w of[-.858,1.137,2.199])_(new He(.042,8,6),C,w,w<0?1.245:1.993,-1.613).scale.y=1.7;const S=Array.from({length:9},(w,I)=>_(new Si(.122,1,10),new je({color:[16736801,16756272,16768102][I%3]}),1.34+I*.091,.859,-1.68+.061*Qn(I))),E=new ve;s.add(E),x(new ye(.069,.11,.222,16),3171973,.584,1.274,1.82),x(new ye(.184,.091,.096,18),11758642,1.69,1.207,1.835),g(E);const B=[],R=[];for(let w=0;w<7;w++){const I=w*2.4,Y=.236+.056*Qn(w*3.42),at=.185+.333*us(I),ht=new ve;E.add(ht),x(new ye(.006,.007,Y,5),3695406,0,Y/2,0);for(let K=0;K<6;K++)x(new He(.032,6,5),[16737140,l,15896614][w%3],.035*us(K*Li/3),Y,.035*Qn(K*Li/3));x(new He(.028,6,5),f,0,Y+.02,0),g(ht),ht.position.set(.584,1.359,1.82),ht.rotation.set(at,I,0,"YXZ"),B.push(ht);const pt=new ve;E.add(pt),x(new He(1,9,6).scale(.039,.054,.038),12679489,0,0,0),x(new He(1,9,6).scale(.042,.027,.042),c,0,.034,0),g(pt),pt.position.set(1.69+.102*Qn(I),1.283+.009*w,1.835+.085*us(I)),pt.rotation.z=w,R.push(pt)}const k=x_(s,r);let N=!1,H=!0,G=!0;const L=w=>document.getElementById(w),U=()=>Math.abs(o.x+8)<2.95&&Math.abs(o.z-25)<2.41,nt=()=>of(o.x+9.25,o.z-27.35)<2.71&&o.x>-11.04,W=()=>o.z>25.91&&o.z<27.75&&pn(o.x+9.25)<.89;function $(){!nt()||N&&W()||(N=!N)}L("door").onclick=$,L("lamp").onclick=()=>H=!H,L("hearth").onclick=()=>G=!G,L("sleep").onclick=()=>{n(),e("Morning · 07:00")},addEventListener("keydown",w=>{!k.active()&&!w.repeat&&w.code==="KeyE"&&$()});function it(w){const I=U(),Y=nt();return w("door",Y&&(!N||!W()),N?"Close door":"Open door"),w("cabinet",I,"Cabinet"),w("lamp",I,H?"Lights off":"Lights on"),w("hearth",I&&o.x>-7.85&&o.z<25.67,G?"Put out":"Light hearth"),w("sleep",I&&o.x<-8.57&&o.z<26.03&&!nt(),"Sleep"),I||Y}function z(w,I){k.update();for(let Y=0;Y<7;Y++)B[Y].visible=Y<r.items[3],R[Y].visible=Y<r.items[2];v.rotation.y=me.damp(v.rotation.y,N?Li/2:0,12,I),T.intensity=H?5.7:0,C.color.set(H?16768902:6443072),A.intensity=G?2+.39*Qn(w*13)+.21*us(18*w):0;for(const[Y,at]of S.entries())at.visible=G,at.scale.y=.351+.119*Qn(13*w+Y)+.087*us(17*w+Y*4),at.position.y=.676+at.scale.y/2,at.rotation.z=.2*Qn(w*9+Y)}function j(w,I){return pn(w)>3.42||pn(I)>3.68?!1:pn(w)<3.19&&pn(I)<2.633&&(pn(w)>2.51||I<-1.98||I>1.966&&(pn(w+1.25)>.423||v.rotation.y<1.275)||I<.274&&w<-.99||I<-1.341&&w<.65||I<-1.047&&w>.539||w>.036&&I>1.181||w>.765&&w<1.765&&I>.48||v.rotation.y>.25&&I>.943&&pn(w+1.88)<.217)?!0:pn(pn(w+1.25)-.932)<.25&&pn(I-3.193)<.25}function F(w,I){let Y=o.x+8,at=o.z-25;const ht=Math.max(1,Math.ceil(of(w-o.x,I-o.z)/.09)),pt=(w-o.x)/ht,K=(I-o.z)/ht;for(let Q=0;Q<ht;Q++)j(Y+pt,at)||(Y+=pt),j(Y,at+K)||(at+=K);return[Y-8,at+25]}function q(w,I,Y){return pn(w+8)<2.95&&pn(I-25)<2.41?2.29:pn(w+9.25)<1.14&&I>=27.41&&I<28.76?1.95+(I<28.22?.33:I<28.49?.25:.128):Y}return{exhibit:k,inside:U,near:nt,context:it,update:z,resolve:F,floor:q,burning:()=>G}}const wn=i=>document.getElementById(i),ji=i=>Date.now()>=i.harvest;function v_(i,t,e,n,r,s){const{items:o,trail:a}=i,c=wn("journal");let l="",u=0,h,f,m=!1,p=!1,x=!1;function d(){const g=Yn.slice(0,4).map((F,q)=>t.find(w=>w.lantern&&Ze(w.x,w.z)===q)),_=g.filter(Boolean).length,y=h?.lantern,v=h?.kind==="cairn"&&!h.fallen,T=v&&h.stack===8&&!y,A=h?.kind==="grove",C=t.filter(F=>F.kind==="grove"),S=T?Ze(h.x,h.z):null,E=[9,10,12].find(F=>o[F]),B=[4,5,6,7].find(F=>o[F]),R=Math.ceil((a.until-Date.now())/1e3),k=["forage","angler","glow","prism"].filter(i.active),N=document.body.classList.contains("below"),H=JSON.stringify([o,g.map(Boolean),m,p,!!f,v,y,T,S,A,h?.stack,C.map(ji),a.food,R>0,k,N,a.games,a.saveWorms]);if(l===H)return;l=H,c.replaceChildren();function G(F,q,w=c){const I=document.createElement(F);return I.textContent=q,w.append(I),I}function L(F,q,w,I){const Y=G("button",F,I);return Y.disabled=!q,Y.onclick=()=>{!Y.isConnected||Y.disabled||(w(),i.commit(t),l="",d())},Y}G("h3","The four lanterns · "+_+" / 4"),G("p",_===4?"The northern lights are awake. Look up after dark.":"Stack 8 stones in each region. Bind each cairn with a wildflower and copper, iron or quartz to light a permanent travel lantern. Light all four to wake the northern lights.");const U=G("div","");U.className="stamps",g.forEach((F,q)=>L((F?"✦ ":"◇ ")+Yn[q][0],!!F&&!N,()=>i.visit(F),U)),_&&G("p","Tap a lit lantern above to travel.");const nt=G("details",""),W=Object.entries(i.challenges),$=W.filter(([F,[,q]])=>a.games[F]>=q).length*10;G("summary","Little challenges · "+$+" / "+W.length*10+" pts",nt);for(const[F,[q,w]]of W){const I=a.games[F]||0;G("p",(I>=w?"✓ ":"◇ ")+q+" · "+I+"/"+w,nt)}if(T&&(g[S]?G("p","This region already has a lantern."):L("Light lantern · 1 flower + 1 mineral",!!E&&o[3]>0,()=>{o[E]--,o[3]--,r(h),e(_===3?"All four lit · look up tonight":"Lantern lit · travel unlocked")})),A?(L(ji(h)?"Harvest · 3 apples + 1 acorn":"Growing apples · look for red fruit",ji(h),()=>{ji(h)&&(h.harvest=Date.now()+9e4,o[28]+=3,o[2]++,i.reward(),e("Harvested 3 apples and an acorn"))}),L("Uproot grove · recover 1 acorn",!0,()=>{s(h),o[2]++,h=null,e("Grove cleared")})):f&&L("Plant a grove · 1 acorn + 1 flower",o[2]>0&&o[3]>0,()=>{n()&&(o[2]--,o[3]--,f=null,e("Planted · come back in a minute"))}),C.length){const F=G("details","");G("summary","Visit a grove · "+C.filter(ji).length+" / "+C.length+" ripe",F),C.forEach((q,w)=>L(w+1+" · "+Yn[Ze(q.x,q.z)][0]+(ji(q)?" · Ripe":" · Growing"),!N,()=>i.visit(q),F))}G("h3","Fishing · "+o[8]+" worms"),L(a.saveWorms?"Auto-bait off · saving worms":"Auto-bait on · 1 worm per cast",!0,()=>{a.saveWorms=!a.saveWorms}).setAttribute("aria-pressed",String(!a.saveWorms)),G("p","Bait brings quicker bites, bigger catches and more time to reel in. Dig for worms or cook two into worm soup for 6 minutes of free bait."),G("h3","Camp kitchen").id="kitchen",m||G("p","Cook by a lit campfire or cottage hearth. Find the glowing mushrooms in caves below deep pits."),da.forEach(([F,,q,w],I)=>{if(!a.food[I])return;const Y=w==="prism",at=L((Y?"Drink":"Eat")+" · "+F+" × "+a.food[I],!Y||!i.active("prism"),()=>{a.food[I]--;const ht=Date.now(),pt=q*6e4;if(Y){a.effects.prism=ht+3e4,wn("pack").hidden=!0,e("Prism tea · 30 seconds");return}if(a.until=Math.max(ht,a.until)+pt,w)for(const K of w==="feast"?["forage","angler"]:[w])a.effects[K]=Math.max(ht,a.effects[K]||0)+pt;e(w?Ys[w]:"Trail speed +35%")});at.className=Y?"tea":"meal",G("small",Y?Ys.prism:q+" min · "+(Ys[w]||"Trail speed +35%"),at)}),R>0&&G("p","Trail speed +35% · active");for(const F of k)F!=="prism"&&G("p",Ys[F]+" · active");const z=G("details","");z.open=m||x,z.ontoggle=()=>{z.isConnected&&!m&&(x=z.open)};const j=da.map((F,q)=>{const w=l_(F,o);return{recipe:F,i:q,cost:w,enough:w.every(I=>I.have>=I.n)}}).sort((F,q)=>Number(q.enough)-Number(F.enough));G("summary","Recipe book · "+j.filter(F=>F.enough).length+" / "+da.length+" ready",z),G("p","Ready recipes come first. Meals boost speed by 35%. Missing ingredients show where to look.",z),j.forEach(({recipe:F,i:q,cost:w,enough:I})=>{const[Y,,at,ht]=F,pt=q===0?"Bake acorn cakes":q===1?"Grill "+(B?["rainbow trout","yellow perch","lake char","moon carp"][B-4]:"fish"):ht==="prism"?"Brew prism tea":Y,K=L(pt,m&&I,()=>{if(!(!m||w.some(Q=>!(o[Q.item]>=Q.n)))){for(const Q of w)o[Q.item]-=Q.n;a.food[q]++,e(Y+" packed"),requestAnimationFrame(()=>wn("kitchen")?.scrollIntoView({block:"start"}))}},z);K.className="dish",G("small",w.map(Q=>Q.n+" "+Q.name+(Q.have<Q.n?" ("+Q.place+")":" ✓")).join(" · "),K),G("small",(at?at+" min":"")+(ht?(at?" · ":"")+Ys[ht]:""),K)}),p?(G("h3","Cottage supplies · "+o[14]+" gold"),L("2 gold · 4 stones + 3 twigs",o[14]>=2,()=>{o[14]-=2,o[0]+=4,o[1]+=3,e("Supplies packed")}),L("3 gold · 2 acorns + 1 flower",o[14]>=3,()=>{o[14]-=3,o[2]+=2,o[3]++,e("Seeds packed")})):o[14]&&G("p","Spend gold on seeds and supplies at the cottage porch."),!f&&!A&&G("p","On flat ground, plant an acorn and a flower. Apples ripen after a minute and grow back every 90 seconds after picking.")}return wn("project").onclick=()=>{wn("pack").hidden=!1,wn("travel").hidden=wn("panel").hidden=!0,wn("pack").scrollTop=0,l="",d(),m&&wn("kitchen").scrollIntoView({block:"start"})},(g,_,y,v,T=!1)=>{h=g,f=_,m=y,p=T;const A=m?"Cook":T&&o[14]?"Supplies":g?.kind==="grove"?ji(g)?"Harvest":"Grove":g?.kind==="cairn"&&g.stack===8&&!g.fallen&&!g.lantern?"Lantern":f&&o[2]&&o[3]?"Plant":"";wn("project").hidden=!v||!A,wn("project").textContent!==A&&(wn("project").textContent=A),!wn("pack").hidden&&performance.now()>u&&(u=performance.now()+180,d())}}const{sin:Ae,cos:sn,hypot:js,abs:On,atan2:sa}=Math,Zi=i=>document.getElementById(i);function M_(i,t,e,n,r,s,o,a){const c=t.position,l=new X,u=[],h=[],f=new vn(1,2),m=new ye(.074,.085,.91,9),p=new He(1,12,12),x=p.attributes.position;for(let V=0;V<x.count;V++){const b=x.getY(V),M=(1-b)*.71;x.setXYZ(V,x.getX(V)*M+.25*b*b,b,x.getZ(V)*M)}const d=new Map;function g(V,b,M,O,Z,ft,ot=1,wt=1,Mt=1,It=!1){d.has(M)||d.set(M,It?new je({color:M}):new Ee({color:M}));const Ft=new jt(b,d.get(M));return Ft.position.set(O,Z,ft),Ft.scale.set(ot,wt,Mt),V.add(Ft),Ft}const _=new bs(16751164,0,10,1.65);i.add(_);let y=!1,v=null,T=null,A=0,C=0,S=0;function E(V,b,M){return Math.max(On(V),On(b))>85||On(V+8)<3.35+M&&On(b-25)<3.97+M||b>28&&b<37&&On(V+1.65-.24*(b-29))<.29+M?!1:!Ln.some(([O,Z,ft])=>On(O-V)<ft+M&&js(O-V,Z-b)<ft+M)}function B(){const V=sa(l.x,l.z);for(const b of[3.6,3.1,4.2,2.6,4.8]){const M=c.x+Ae(V)*b,O=c.z+sn(V)*b,Z=Rt(M,O);if(ie(M,O)>.01||Z<.52||On(sa(Z-c.y+.35,b)-Math.asin(l.y))>.56||!E(M,O,.88)||u.some(ot=>js(M-ot.x,O-ot.z)<1.82))continue;let ft=0;for(let ot=0;ot<8;ot++)ft=Math.max(ft,On(Rt(M+.67*sn(ot*.785),O+.67*Ae(ot*.785))-Z));if(ft<.216)return{x:M,y:Z,z:O}}}function R(V){if(!T)return;const b={...T,kind:V,group:new ve,stack:0,top:-.063,lit:!1};return b.group.position.set(b.x,b.y,b.z),i.add(b.group),u.push(b),y||n(),$u(u),b}function k(V){V.kind!=="grove"&&s.reclaim(V),i.remove(V.group),u.splice(u.indexOf(V),1),$u(u)}function N(){if(v){if(v.lantern||v.kind==="grove")return;if(v.kind==="fire"||v.fallen||v.stack===8){k(v);return}}if(!y&&!s.spend(1,0))return;const V=v||R("cairn");if(!V)return;const b=V.stack++,M=.63-.058*b,O=.173-.008*b,Z=[6643803,11441795,7108983,11510931,8873816,12500658,5662580,14396534][b];g(V.group,f,Z,.03*Ae(b*4),V.top+O,0,M,O,M*.76).rotation.set(.045*Ae(b),b*1.26,.05*sn(b)),V.top+=O*1.93,y||e.message(V.stack===8?"Cairn complete · light a lantern":V.stack+" / 8 stones")}const H=new $n(.27),G=new ye(.07,.17,1.7,6),L=new vn(1,1),U=new re,nt=[],W=[];for(let V=0;V<160;V++){const b=V*2.4,M=.32+.64*Math.sqrt(V%29/29),O=sn(b)*M,Z=Ae(b)*M,ft=1.78+.87*(1-M)+.41*Ae(13*V),ot=.29*sn(b),wt=.29*Ae(b),Mt=new Lt([6190640,10721084,7638069,11899969,4220467][V%5]);for(const It of[-1,1]){nt.push(O,ft,Z,O+ot*.64+It*wt*.36,ft+.08,Z+wt*.64-It*ot*.36,O+ot,ft+.17*Ae(V*7),Z+wt);for(let Ft=0;Ft<3;Ft++)W.push(Mt.r,Mt.g,Mt.b)}}U.setAttribute("position",new Yt(nt,3)),U.setAttribute("color",new Yt(W,3)),U.computeVertexNormals();const $=new Ee({vertexColors:!0,side:2});function it(V){V.lantern=!0;const b=[16760148,7798706,16742218,8451327][Ze(V.x,V.z)],M=document.createElement("i");M.className="lanternPin",M.style.cssText="left:"+(50+V.x*.38)+"%;top:"+(50+V.z*.38)+"%;background:#"+b.toString(16),Zi("map").append(M),V.beacon=g(V.group,H,b,0,V.top+.49,0,.8,1.42,.8,!0);const O=new Ef({map:q,color:b,depthWrite:!1,transparent:!0,opacity:.58,blending:2}),Z=new nd(O);Z.scale.setScalar(2.3),V.beacon.add(Z)}const z=document.createElement("canvas");z.width=z.height=64;const j=z.getContext("2d"),F=j.createRadialGradient(32,32,0,32,32,32);F.addColorStop(0,"white"),F.addColorStop(1,"#ffffff00"),j.fillStyle=F,j.fillRect(0,0,64,64);const q=new lc(z);function w(){const V=R("grove");V.planted=Date.now(),V.harvest=V.planted+6e4,g(V.group,G,5780519,0,.86,0,.69,1.09,.69),V.group.add(new jt(U,$));for(let b=0;b<7;b++){const M=sn(b*2.4)*.56,O=Ae(b*2.4)*.56,Z=1.62+b*.124;g(V.group,G,6570282,M*.5,Z-.34,O*.5,.34,.52,.34).quaternion.setFromUnitVectors(new X(0,1,0),new X(M,.68,O).normalize()),g(V.group,L,b%2?3622689:6121766,M,Z,O,.51,.35,.54).rotation.y=b,g(V.group,H,15769736,M*2,.106,O*2,.41,.5,.45)}V.fruit=new ve,V.group.add(V.fruit);for(let b=0;b<7;b++){const M=.91*sn(b*2.4),O=.91*Ae(b*2.4),Z=1.34+b*.124;g(V.fruit,L,b%2?12133154:15484974,M,Z,O,.091,.086,.091),g(V.fruit,L,8491310,M+.036,Z+.091,O,.066,.021,.034).rotation.z=.48}return V}function I(V){for(const b of u)b.group.position.set(c.x+Ie(b.x-c.x),b.y,c.z+Ie(b.z-c.z)),b.beacon?(b.beacon.rotation.y=A,b.beacon.position.y=b.top+.52+.071*Ae(A*2)):b.kind==="grove"?(b.group.scale.setScalar(.18+.82*$t((Date.now()-b.planted)/6e4)),b.fruit.visible=ji(b)):b.kind==="cairn"&&(!b.fallen&&b.stack>=3&&V&&js(c.x-b.x,c.z-b.z)<.81&&On(c.y-1.72-b.y)<.72&&(b.fallen=!0,b.fell=A,s.commit(u),e.message("Cairn toppled · gather the stones")),b.fallen&&b.group.children.forEach((M,O)=>{const Z=$t((A-(b.fell??-2)-O*.023)/.78),ft=O*2.4,ot=.42+O*.16,wt=Ae(ft)*ot,Mt=sn(ft)*ot,It=Rt(b.x+wt,b.z+Mt)-b.y+.112;M.position.set(wt*Z,It+(1-Z*Z)*(.08+O*.28-It)+.18*On(Ae(Z*6.28)),Mt*Z),M.rotation.z=Z*.17,M.rotation.y=O*1.26+Z}))}function Y(){if(!y&&!v&&!s.spend(2,3))return;const V=v||R("fire");if(V){if(!V.flames){for(let b=0;b<12;b++){const M=b*Math.PI/6,O=.612*Ae(M),Z=.612*sn(M);g(V.group,f,b%2?6445908:9668987,O,Rt(V.x+O,V.z+Z)-V.y+.06,Z,.21,.158,.19).rotation.y=M}for(let b=0;b<6;b++)g(V.group,m,b%2?4662554:6634276,0,.134+b*.046,0).rotation.set(Math.PI*.5,b*1.96,.14,"YXZ");V.flames=new ve,V.group.add(V.flames);for(let b=0;b<17;b++){const M=g(V.flames,p,[16731664,16755738,16771963][b%3],0,0,0,1,1,1,!0);M.material.transparent=!0,M.material.depthWrite=!1,M.material.opacity=.79,M.renderOrder=3+b%3}}V.lit=!V.lit,y||e.message(V.lit?"Campfire lit":"Fire out")}}function at(){let V=1/0;_.intensity=0;for(const b of u){if(!b.flames||(b.lit&&(C===2||C===3)&&(b.lit=!1,s.commit(u),e.message("Rain put out the fire")),b.flames.visible=b.lit,!b.lit))continue;const M=c.distanceTo(b.group.position);M<V&&(_.position.set(b.x,b.y+.93,b.z),V=M,_.intensity=7+.85*Ae(A*15)+.67*sn(A*23)),b.flames.children.forEach((O,Z)=>{const ft=(A*(.7+.14*sn(Z))+Z*.392)%1;if(Z>=10)O.scale.setScalar(.019*(1-ft)),O.position.set(.27*sn(Z)+ft*S,.55+ft*1.64,.24*Ae(Z+A));else{const ot=.32+.113*Ae(13*A+Z)+.064*sn(A*17+Z*4)-.05*(Z%3);O.scale.set(.163,ot,.174),O.position.set(.227*sn(Z*2.4)+ot*S,.26+ot,.214*Ae(Z*2.4)),O.rotation.z=-S*.43+.27*Ae(A*9+Z)}})}}const ht=new re,pt=[],K=[];for(const V of[-1,1])for(const[b,M]of[[[V*.54,.11,.428],V>0?16776168:16770477],[[0,-.14,.43],15035191]]){pt.push(0,0,-.72,V*.044,0,.49,...b);for(let O=0;O<3;O++)K.push(...new Lt(M).toArray())}ht.setAttribute("position",new Yt(pt,3)),ht.setAttribute("color",new Yt(K,3)),ht.computeVertexNormals();const Q=new Ee({side:2,vertexColors:!0});function J(){s.trail.planes=h.filter(V=>V.landed).map(({x:V,z:b,angle:M,wet:O})=>({x:V,z:b,angle:M,wet:O})),s.save()}for(const V of s.trail.planes){if(V.wet&&Date.now()-V.wet>6e4)continue;const b=new jt(ht,Q);b.rotation.y=-V.angle,i.add(b),h.push({...V,m:b,landed:!0})}h.length!==s.trail.planes.length&&J();function st(){const V=new jt(ht,Q);V.position.copy(c).addScaledVector(l,.85),V.position.y-=.18,i.add(V),h.push({m:V,born:A,angle:sa(l.x,-l.z),vy:l.y*7+1.7,turn:h.length%2?1:-1,distance:0}),h.length>24&&(i.remove(h.shift().m),J())}function et(V){for(const b of[...h]){const M=b.m,O=M.position,Z=A-b.born;if(b.landed){if(O.x=c.x+Ie(b.x-c.x),O.z=c.z+Ie(b.z-c.z),O.y=Rt(b.x,b.z)-ie(b.x,b.z)+.104,b.wet){const zt=$t((b.wet+6e4-Date.now())/12e3);M.scale.setScalar(zt),O.y=Nr(O.x,O.z,A,S)+.025,zt||(i.remove(M),h.splice(h.indexOf(b),1),J())}continue}const ft=8.9*Math.exp(-.21*Z)+2,ot=b.turn*(.2+.14*Ae(Z*2.6));b.angle+=V*ot*(.65+S),b.vy=me.damp(b.vy,-.71-.082*Z+.26*Ae(Z*3),2.2,V);const wt=S*(2.4+.9*Ae(A*2.7)),Mt=Ae(b.angle)*ft+wt,It=-sn(b.angle)*ft-.38*wt;O.x+=V*Mt,O.z+=V*It,O.y+=V*(b.vy+.26*wt*Ae(Z*2.2)),b.distance+=V*js(Mt,It),M.rotation.set(sa(b.vy,ft),-b.angle,-ot,"YXZ"),O.x=c.x+Ie(O.x-c.x),O.z=c.z+Ie(O.z-c.z);const Ft=Ie(O.x),_t=Ie(O.z),St=Rt(Ft,_t)-ie(Ft,_t);(O.y<Math.max(.03,St+.12)||Math.max(On(Ft),On(_t))<85&&!E(Ft,_t,.08)&&O.y<St+4.6)&&(b.landed=!0,b.wet=St<0&&!ie(Ft,_t)?Date.now():0,b.x=Ft,b.z=_t,J(),b.distance>=20&&s.score("plane"),O.y=Math.max(.04,St+.104),M.rotation.x=M.rotation.z=0,b.wet&&Mi(O.x,O.z,A))}}function lt(V,b,M){const O=Zi(V);O.hidden=!b,M&&O.lastChild.textContent!==M&&(O.lastChild.textContent=M)}y=!0;for(const V of s.initial)if(T={x:V.x,y:V.y,z:V.z},v=V.kind==="grove"?w():R(V.kind),V.kind==="grove")v.planted=V.planted,v.harvest=V.harvest;else if(V.kind==="cairn"){for(let b=0;b<V.stack;b++)N();V.lantern&&it(v),v.fallen=V.fallen}else Y(),v.lit=V.lit;y=!1,T=v=null;const D=v_(s,u,e.message,w,it,k);let gt=16;function xt(V=!1){t.getWorldDirection(l);const b=r.context(lt),M=!a.active()&&ie(c.x,c.z)<.1&&!b&&!o.aboard()&&e.available();o.update(A,S,gt,C,M,lt);const O=M&&!o.fishing(),Z=!b&&!o.aboard()&&!o.fishing()&&Rt(c.x,c.z)>.18&&c.y-Rt(c.x,c.z)<2.12;if(a.update(A,Z&&!M,u,lt)||ie(c.x,c.z)>.25){D(null,null,!1,!1),s.update(A,!1);for(const wt of["boat","skip","cairn","fire","plane"])lt(wt,!1);Zi("play").hidden=!Array.from(Zi("play").children).some(wt=>!wt.hidden);return}const ot=C===2||C===3;v=Z&&u.find(wt=>{const Mt=wt.x-c.x,It=wt.z-c.z,Ft=js(Mt,It);return Ft<5.45&&(Ft<1.4||Mt*l.x+It*l.z>Ft*.72)}),T=Z&&!v&&!O&&u.length<40&&B(),D(v,T,v?.lit||r.inside()&&r.burning(),!0,b),s.update(A,Z&&!M&&!v,V&&Z),lt("boat",O),lt("skip",O),lt("cairn",v?!v.lantern&&v.kind!=="grove"&&(v.fallen||v.kind==="fire"||v.stack===8||s.items[0]>0):T&&s.items[0]>0,v?v.kind==="fire"?"Pack up":v.fallen?"Recover stones":v.stack===8?"Take down":"Add stone":"Build cairn"),lt("fire",v?v.kind==="fire"&&!ot:T&&!ot&&s.items[0]>=2&&s.items[1]>=3,v?v.lit?"Put out":"Relight":"Campfire"),lt("plane",Z&&!O&&!ot&&l.y>-.72&&E(c.x+l.x,c.z+l.z,.06),"Fly plane"),Zi("play").hidden=!Array.from(Zi("play").children).some(wt=>!wt.hidden)}for(const[V,b]of[["cairn",N],["fire",Y],["plane",st]])Zi(V).onclick=()=>{xt(),Zi(V).hidden||(b(),V!=="plane"&&s.commit(u)),xt()};function vt(V,b,M,O,Z,ft){gt=Z,A=V,C=O,S=M,I(ft>.01),at(),et(b),xt(ft>.01)}return vt.underground=()=>D(null,null,!1,!1),vt}const{sin:fs,cos:oa,hypot:Bl,PI:af}=Math,Ni=(i,t)=>Rt(i,t)-ie(i,t),zl=()=>new X;function y_(){const i=[];for(const s of[-1,1])for(const o of[-1,1])i.push({end:s,side:o,at:zl(),from:zl(),to:zl(),swing:!1,offset:(o===1?.5:0)+(s===1?.75:0)});let t=null,e=0,n=0;function r(s,o,a){const c=t?s.x-t.x:0,l=t?s.z-t.z:0,u=t?Math.atan2(fs(s.dir-t.dir),oa(s.dir-t.dir)):0,h=Bl(c,l),f=Bl(h/o,.52*u),m=a?h/a:0;n=me.damp(n,$t((m-1)/3),10,a);const p=.94+n*1.18;e+=f/p;for(const x of i){const{end:d,side:g}=x,_=(e+x.offset+n*(g*.144+d*.085)+2)%1,y=.61-.32*n,v=d*.44,T=g*.146,A=s.x+o*(v*oa(s.dir)+T*fs(s.dir)),C=s.z+o*(T*oa(s.dir)-v*fs(s.dir)),S=Bl(x.at.x-A,x.at.z-C)/o;if(!t)x.at.set(A,Ni(A,C),C);else if(x.recover||!x.swing&&S>.65&&_<y){x.recover||(x.from.copy(x.at),x.recover=0,x.swing=!0);const E=x.recover=Math.min(1,x.recover+a/.115);x.to.set(A,Ni(A,C),C),x.at.lerpVectors(x.from,x.to,E*E*(3-2*E)),x.at.y+=.12*o*fs(af*E),E===1&&(x.recover=0,x.swing=!1)}else if(f>2e-4&&_>=y){x.swing||(x.from.copy(x.at),x.swing=!0);const E=(_-y)/(1-y),B=$t((1-E)*(1-y)+y*.5,0,.66)*p*o,R=s.dir+$t(u*.42/Math.max(f,.001),-.49,.49);x.to.set(A+oa(R)*B*h/(f*o),0,C-fs(R)*B*h/(f*o)),x.to.y=Ni(x.to.x,x.to.z),x.at.lerpVectors(x.from,x.to,E*E*(3-2*E)),x.at.y=Math.max(x.at.y,Ni(x.at.x,x.at.z))+o*(.119+.165*n)*fs(af*E)}else x.swing&&(f>2e-4&&x.at.copy(x.to),x.swing=!1),x.at.y=Ni(x.at.x,x.at.z)}return t={x:s.x,z:s.z,dir:s.dir},{cycle:e,feet:i,speed:m,run:n}}return r}const{sin:be,cos:Pn,hypot:Kl,PI:La}=Math,we=(...i)=>new X(...i),S_=we(0,-1,0),b_=we(0,1,0),w_=new Ee({vertexColors:!0,roughness:1,flatShading:!0,side:2}),Ds=2169381,Es=15059351;function E_(i){const t=-.44999999999999996,e=29+.99*5,n=Rt(t,e)+1.085,r=Fe(i,"Raven"),s=Fe(r,"Breast",0,.25),o=Fe(s,"Head",.14,.095),a=[],c=2565688;Oe(s,c,[[-.49,-.042,.009,.07],[-.19,0,.061,.067],[0,0,.14,.125],[.14,0,.113,.091],[.207,.041,0,0]]),Oe(o,c,[[-.115,0,0,0],[-.022,.014,.107,.099],[.071,.019,.076,.073],[.097,0,0,0]]),Oe(o,4801873,[[.055,.009,.047,.053],[.175,.002,.024,.025],[.219,-.03,0,0]]);const l=Mc(o,.04,.036,.088,.019);for(const f of[-1,1]){kn(r,we(-.045,.2,.053*f),we(0,.015,.053*f),.022,.011,Ds),kn(r,we(-.04,.015,.053*f),we(.082,.01,.053*f),.015,.005,Ds);const m=Fe(s,"Wing",.084,.034,.081*f);Oe(m,3486535,[[-.43,.013,0,0],[-.18,0,.076,.063],[-.056,0,.09,.052],[.026,0,0,0]]);const p=Fe(m,"Primaries",-.225,0);for(let x=0;x<5;x++){const d=(x-2)*.026;Oe(p,x%2?2565429:1645096,[[-.36+.023*x,d*2.35,0,0],[0,d,.029,.02],[.094,d,0,0]],4)}a.push({wing:m,tips:p,side:f})}vc(r);let u=0,h=0;return(f,m,p,x)=>{const d=Kl(x.x-t,x.z-e);!u&&d<2.6&&f>h&&(u=.001),u&&(u+=m,u>=9&&(u=0,h=f+3));const g=u*2*La/9,_=$t(Math.min(u,9-u)*4);r.position.set(t+7*be(g),n+6*be(g*.5)+_*.09*be(f*14),e-10*(1-Pn(g))),r.rotation.y=Math.atan2(10*be(g),7*Pn(g)),s.rotation.z=.48*(1-_)+.018*be(f*4)+_*.26*Pn(g*.5),o.rotation.y=(1-_)*$t(Math.atan2(e-x.z,x.x-t),-1.25,1.25),o.rotation.z=-.42*(1-_)+.34*Math.max(0,be(1.8*f))**8;for(const{wing:y,tips:v,side:T}of a)y.rotation.set(T*_*(.85*be(f*14)+.17),T*_*1.52,0,"XYZ"),v.rotation.y=T*_*(-.34+.27*Pn(f*14)),v.scale.x=.55+.45*_;l(f,p,d<4)}}function Fe(i,t,e=0,n=0,r=0){const s=new rd;return s.name=t,s.position.set(e,n,r),i.add(s),s}function Oe(i,t,e,n=8){const r=[],s=[];let o;for(const[c,l,u,h,f=0]of e){const m=Array.from({length:n},(p,x)=>{const d=x*La*2/n;return[c,l+Pn(d)*u,f+be(d)*h]});if(o)for(let p=0;p<n;p++){const x=(p+1)%n,d=new Lt(t).multiplyScalar(.84+.22*Pn((p+.5)*La*2/n));r.push(...o[p],...o[x],...m[p],...m[p],...o[x],...m[x]);for(let g=0;g<6;g++)s.push(...d.toArray())}o=m}const a=new re;a.setAttribute("position",new Yt(r,3)),a.setAttribute("color",new Yt(s,3)),a.computeVertexNormals(),i.userData.parts??=[],i.userData.parts.push(a)}function kn(i,t,e,n,r,s){const o=e.clone().sub(t),a=new ye(r,n,o.length(),6).toNonIndexed();a.deleteAttribute("uv");const c=t.clone().lerp(e,.5);a.applyQuaternion(new dr().setFromUnitVectors(b_,o.normalize())).translate(...c.toArray());const l=new Lt(s),u=new Float32Array(a.attributes.position.count*3);for(let h=0;h<u.length;h+=3)l.toArray(u,h);a.setAttribute("color",new Pe(u,3)),i.userData.parts??=[],i.userData.parts.push(a)}function vc(i){i.traverse(t=>{if(!t.userData.parts)return;const e=new jt(go(t.userData.parts),w_);e.receiveShadow=!0,t.add(e),delete t.userData.parts})}function Mc(i,t,e,n,r){const s=new je({color:Ds}),o=new ve;i.add(o),o.position.set(t,e,0);for(const a of[-1,1]){const c=new jt(new $n(r),s);c.position.z=n*a,c.scale.set(1.24,.74,.77),o.add(c)}return(a,c,l)=>{o.scale.y=1-.95*Math.pow(Math.max(0,Pn(a*1.59)),220),s.color.set(Ds).lerp(new Lt(l?16730642:16758342),1-c)}}function T_(i,t,e){const n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(S_,n.normalize()),i.position.copy(t)}function A_(i,t,e,n){const r=Fe(i,t===1?"Shoulder":"Hip"),s=Fe(r,t===1?"Carpus":"Hock"),o=Fe(s,"Hoof"),a=Fe(o,"Fetlock"),c=we(0,-1,0);kn(r,we(0,.058,0),c,t===1?.11:.15,.048,n),kn(s,we(0,.06,0),c,.053,.027,6502444),kn(o,we(0,.075,0),c,.034,.026,3678758),Oe(a,Ds,[[-.049,.04,0,0],[-.027,.044,.044,.04],[.072,.033,.034,.043],[.103,.01,0,0]],6);const l=[r,s,o];function u(h,f,m){const p=f.clone().add(we(-.038,.158+m*.028,0)),x=p.clone().sub(h),d=x.length(),g=we(-x.y,x.x,0).normalize(),_=Math.sqrt(Math.max(.003,.488**2-d**2*.25)),y=h.clone().lerp(p,.52).addScaledVector(g,_*(t===1?.42:-.85)),v=[h,y,p,f.clone().add(we(0,.055,0))],T=new dr;for(let A=0;A<3;A++){const C=l[A];T_(C,v[A],v[A+1]);const S=C.quaternion.clone();if(A){const E=T.clone().invert();C.position.sub(v[A-1]).applyQuaternion(E),C.quaternion.premultiply(E)}T.copy(S),C.children.find(E=>E.isMesh).scale.y=C.scale.y,C.scale.y=1}a.position.copy(f).sub(p).applyQuaternion(T.clone().invert()),a.quaternion.copy(T).invert()}return u}function C_(i,t,e){const n=Fe(i,"Stag"),r=Fe(n,"Spine"),s=Fe(r,"Neck",.377,.054),o=Fe(s,"Skull",.567,.025),a=t?8601639:11231805;n.scale.setScalar(e),Oe(r,a,[[-.712,.052,0,0],[-.625,.021,.189,.17],[-.448,.008,.268,.212],[-.256,.02,.207,.157],[.058,-.021,.232,.194],[.32,-.01,.307,.206],[.49,.027,.267,.177],[.602,.03,.112,.132],[.614,.053,0,0]]),Oe(r,14402203,[[-.4,-.132,0,0],[.236,-.206,.082,.135],[.48,-.15,0,0]]);const c=Fe(r,"Tail",-.636,.127);Oe(c,Es,[[-.206,-.128,0,0],[-.07,-.046,.072,.064],[.032,0,0,0]]),Oe(s,a,[[-.09,0,.132,.143],[.094,-.008,.224,.168],[.348,.002,.142,.119],[.594,.023,.093,.095]]),Oe(s,Es,[[.132,-.157,0,0],[.32,-.116,.044,.069],[.54,-.071,0,0]]),Oe(o,a,[[-.124,.036,0,0],[-.064,.028,.151,.104],[.062,.033,.158,.123],[.168,.019,.098,.086],[.31,-.027,.057,.057]]),Oe(o,Ds,[[.281,-.015,.054,.062],[.33,-.021,.044,.059],[.353,-.025,0,0]]),Oe(o,Es,[[.026,-.067,0,0],[.121,-.084,.032,.072],[.3,-.071,0,0]]);const l=[],u=Mc(o,.117,.057,.104,.027);for(const p of[-1,1]){const x=Fe(o,"Pinna",-.029,.127,p*.068);if(l.push(x),Oe(x,a,[[0,0,.023,.026],[.116,0,.057,.039],[.251,.032,0,0]],6),Oe(x,13797992,[[.037,0,0,0,p*.02],[.115,.005,.04,.016,p*.033],[.222,.031,0,0,p*.016]],5),t){let d=we(.031,.129,.062*p);for(const[g,[_,y,v]]of[[.045,.244,.111],[-.136,.396,.166],[-.219,.539,.214],[-.186,.71,.286]].entries()){const T=we(_,y,v*p);kn(o,d,T,.033-.006*g,g===3?.001:.027-.006*g,4664617),g<3&&kn(o,T,we(_+.145,y+.104+g*.055,p*(v+.069)),.019,.001,6504242),d=T}}}const h=y_(),f=[-1,1].flatMap(p=>[-1,1].map(x=>A_(n,p,x,a)));vc(n);let m=.65;return(p,x,d,g,_)=>{const{feet:y,cycle:v,speed:T,run:A}=h(p,e,d);n.position.set(p.x,Ni(p.x,p.z),p.z),n.rotation.y=p.dir,n.visible=Kl(_.x-p.x,_.z-p.z)<53;const C=v*2*La,S=$t(T*2),E=(Ni(p.x+.44*Pn(p.dir),p.z-.44*be(p.dir))-Ni(p.x-.44*Pn(p.dir),p.z+.44*be(p.dir)))/.88;r.rotation.z=$t(Math.atan(E),-.39,.39)+.095*A*be(C),r.position.y=.98+.012*be(x*2.1)+S*(.022*Pn(2*C)+.074*A*be(C)),r.scale.z=1+.026*be(x*2.1);const B=p.fear>0||Kl(_.x-p.x,_.z-p.z)<6,R=!B&&T<.07&&be(x*.65)<-.06;m=me.damp(m,(R?-1.19:B?1.19:.82)-A*.64,5,d),s.rotation.z=m+.052*be(C)*S+.024*Pn(x*2.1),R&&(r.position.y-=.087*$t(-m));const k=Math.atan2(p.z-_.z,_.x-p.x)-p.dir;o.rotation.set(0,B&&!p.fear?$t(Math.atan2(be(k),Pn(k)),-.72,.72):.147*be(x*1.4),-m-(R?1.08:.41)+.055*be(x*2),"YXZ"),l.forEach((H,G)=>H.rotation.set(0,(G?1:-1)*(.64+.22*be(x*3+G)**13),1.59+.12*be(x+G)+.48*A,"YXZ")),c.rotation.z=A*-.9+.21*be(x*3)**11,u(x,g,B),n.updateMatrix(),r.updateMatrix();const N=n.matrix.clone().invert();y.forEach((H,G)=>{const L=we(H.end*.44,.012,H.side*.138).applyMatrix4(r.matrix),U=H.at.clone().applyMatrix4(N);f[G](L,U,A)})}}function R_(i,t){const e=Fe(i,"Hare"),n=Fe(e,"Back"),r=Fe(n,"Skull",.173,.146);e.visible=!1,Oe(n,t,[[-.254,.032,0,0],[-.195,.022,.138,.129],[-.046,.018,.176,.14],[.137,.027,.103,.083],[.2,.092,0,0]]),Oe(n,Es,[[-.305,.068,0,0],[-.233,.061,.064,.052],[-.16,.058,0,0]]),Oe(r,t,[[-.122,0,0,0],[0,.014,.126,.113],[.089,0,.074,.076],[.154,-.037,0,0]]);const s=Mc(r,.052,.043,.103,.022),o=[];for(const a of[-1,1]){const c=Fe(r,"Ear",-.044,.092,a*.043);Oe(c,t,[[0,0,.018,.02],[.149,0,.043,.034],[.32,.01,0,0]]),Oe(c,14129276,[[.027,0,0,0,a*.022],[.132,.006,.031,.017,a*.023],[.277,0,0,0,a*.012]]);const l=Fe(n,"Haunch",-.156,.038,.083*a),u=Fe(l,"Ankle",.06,-.122),h=Fe(n,"Foreleg",.12,.011,.067*a);kn(l,we(),u.position,.085,.043,t),kn(u,we(),we(-.113,-.074,0),.046,.023,t),kn(u,we(-.113,-.074,0),we(.047,-.08,0),.028,.023,Es),kn(h,we(),we(.045,-.168,0),.035,.02,t),kn(h,we(.045,-.168,0),we(.125,-.174,0),.02,.022,Es),o.push({ear:c,thigh:l,ankle:u,fore:h})}return vc(e),(a,c,l)=>{e.visible=!0;const u=Math.pow((1+Pn(a.phase))*.5,1.35)*$t(a.speed*1.6),h=be(a.phase)*$t(a.speed);e.position.set(a.x,Ni(a.x,a.z),a.z),e.rotation.y=a.dir,n.position.y=.178+u*(.219+.032*a.speed)+.006*be(c*5),n.rotation.z=-h*.25,r.rotation.z=.11+.051*be(c*7)+h*.153,o.forEach(({ear:f,thigh:m,ankle:p,fore:x},d)=>{f.rotation.set(0,d?.28:-.28,1.75+u*.87+.32*be(c*3+d)**11,"YXZ"),m.rotation.z=-u*.79,p.rotation.z=u*.59,x.rotation.z=u*.89-h*.239}),s(c,l,!!a.fear)}}const{sin:aa,cos:Js,hypot:Ia,abs:ms,atan2:Gl}=Math;function Ii(i,t,e,n=!1){return{x:i,z:t,homeX:i,homeZ:t,dir:e,goal:e,rabbit:n,speed:0,fear:0,next:0,phase:0,rest:0}}function lf(i,t){return ie(i,t)>.52||Ia(i,t)>66||Rt(i,t)<.54||ms(i+8)<4.15&&ms(t-25)<4.8||t>28&&t<38&&ms(i+1.65-.24*(t-29))<.94?!1:!Ln.some(([e,n,r])=>ms(i-e)<r+.52&&Ia(i-e,t-n)<r+.52)}function cf(i,t,e,n,r,s,o){const a=i.x-t.x,c=i.z-t.z,l=Ia(a,c),u=e>6?14:e>2?8.5:e>.2?3.15:2.1,h=Gl(-c,a),f=Gl(i.z-i.homeZ,i.homeX-i.x),m=o===3||o===2||s<5||s>21,p=ms(s-6)<2||ms(s-18)<2;if(i.fear=Math.max(0,i.fear-n),l<u*(i.rabbit?.8:1)&&(i.fear=i.rabbit?1.85:2.9),i.fear>0)i.goal=h+.25*aa(r*3),i.next=r+1.6,i.rest=r+.45;else if(r>=i.next){const E=Ia(i.x-i.homeX,i.z-i.homeZ);i.goal=E>(m?3:13)?f:i.dir+Math.random()*3.6-1.8,i.rest=r+(m?7:p?.7:2)+Math.random()*4,i.next=i.rest+2+Math.random()*5}const x=i.fear?i.rabbit?4.8:6.35:r<i.rest?0:i.rabbit?1.1:.68,d=.6+i.speed*.17;let g=null;for(const E of[0,.42,-.42,.85,-.85,1.36,-1.36,2,-2,Math.PI]){const B=i.goal+E;if(lf(i.x+Js(B)*d,i.z-aa(B)*d)){g=B;break}}const _=(g??f)-i.dir,y=Gl(aa(_),Js(_)),v=n*(i.fear?5.6:1.68);x>0&&(i.dir+=Math.max(-v,Math.min(v,y)));const T=g===null?0:x*Math.max(0,Js(y));if(i.speed+=(T-i.speed)*(1-Math.exp(-9*n)),i.speed<.025){i.speed=0;return}const A=i.speed*n*(i.rabbit?1+.94*Js(i.phase):1),C=i.x+Js(i.dir)*A,S=i.z-aa(i.dir)*A;if(!lf(C,S)){i.speed=0,i.goal=g??f;return}i.x=C,i.z=S,i.phase+=i.speed*n*(i.rabbit?6:3.2)}const{sin:Rr,cos:Ks,hypot:Pr,atan2:la,exp:P_}=Math;function D_(){const i=[];let t,e;return(n,r,s,o,a)=>{const c=s&&r?(s.x-t)/r:0,l=s&&r?(s.z-e)/r:0;t=s?.x,e=s?.z;const u=Pr(c,l),h=u>.1&&u<5,f=h?c/u:0,m=h?l/u:0;for(let p=0;p<2;p++)for(let x=0;x<4;x++){const d=n*.151+p*2.4-x*.205,g=5+.18*Rr(x*2),_=(p?17:11)+g*Rr(d),y=(p?-10:14)+3.2*Ks(d)+.21*Rr(x*4),v=p*4+x,T=i[v]??={x:_,z:y,yaw:la(3.2*Rr(d),g*Ks(d))};let A=(_-T.x)*1.45+g*.151*Ks(d),C=(y-T.z)*1.45-3.2*.151*Rr(d);const S=Math.max(1,Pr(A,C)/1.85);if(A/=S,C/=S,s){const k=T.x-s.x,N=T.z-s.z,H=Pr(k,N)||.001,G=k*f+N*m,L=N*f-k*m,U=$t((8-G)/3)*$t(G/1.6)*$t((4-Math.abs(L))/1.8),nt=Math.sign(L)||1,W=$t((5-H)/2);A=A*(1-W)+4.6*W*k/H-4*U*m*nt,C=C*(1-W)+4.6*W*N/H+4*U*f*nt}for(let k=p*4;k<v;k++){const N=i[k],H=T.x-N.x,G=T.z-N.z,L=Pr(H,G)||.001,U=Math.max(0,(k===p*4?.94:.66)-L)*6/L;A+=H*U,C+=G*U}const E=r/Math.max(1,Pr(A,C)/5);let B=T.x+A*E,R=T.z+C*E;if(s){const k=B-s.x,N=R-s.z;if(Pr(k,N)<2.45){const G=la(N,k);B=s.x+2.45*Ks(G),R=s.z+2.45*Rr(G)}}if(Rt(B,R)>-.22){const k=B<12?1:-1;B=T.x+k*r*3,R=T.z-Math.sign(T.z)*r*3}if(Pr(B-T.x,R-T.z)>.001){const k=la(T.z-R,B-T.x)-T.yaw;T.yaw+=la(Rr(k),Ks(k))*(1-P_(-r*12))}T.x=B,T.z=R,(!p||o)&&a(B,R,T.yaw,x?.52:1,x!==0)}}}const{sin:ke,cos:hi,hypot:uf}=Math,ca=1448225,ff=16774357,hf=16358705;function L_(i,t){const e=E_(i),n=n_(i),r=new mr(new He(1,10,7),new Ee({roughness:.89}),1250);r.frustumCulled=!1,r.instanceMatrix.setUsage(35048),i.add(r);const s=new fe,o=new fe,a=new le,c=new Lt;let l=0;function u(v,T,A,C=0,S=1){s.position.set(v,T,A),s.scale.setScalar(S),s.rotation.set(0,C,0),s.updateMatrix()}function h(v,T,A,C,S,E,B,R=0,k=0,N=0){o.position.set(v,T,A),o.scale.set(C,S,E),o.rotation.set(k,N,R,"YXZ"),o.updateMatrix(),r.setMatrixAt(l,a.multiplyMatrices(s.matrix,o.matrix)),r.setColorAt(l++,c.set(B))}function f(v,T,A,C,S,E,B){u(v,Nr(v,T,E,B)+.07*C,T,A,C),h(0,.03,0,.414,.192,.201,S?14856013:8867894),h(-.11,.09,0,.33,.136,.218,S?12093252:11905696);const k=.039*ke(E*3.4+A*4);h(.256,.177+k*.5,0,.109,.14,.109,ff),h(.277,.304+k,0,.146,.149,.142,S?16042856:1270353),h(.445,.278+k,0,.122,.048,.073,hf);for(const N of[-1,1])h(.35,.34+k,N*.117,.019,.022,.018,ca)}const m=e_(i,t),p=[Ii(8,38,.24),Ii(19,-40,2.6),Ii(-31,12,.71),Ii(-18,-21,1.3)],x=[Ii(-13,34,.72,!0),Ii(6,-45,.1,!0),Ii(51,13,1.6,!0),Ii(29,37,-.6,!0)],d=p.map((v,T)=>C_(i,T%2===0,T%2?.86:1)),g=Array.from({length:9},(v,T)=>R_(i,[9988422,ff,10318151,8414025][T%4])),_=D_();function y(v,T,A,C,S,E,B,R,k){e(v,S,A,t.position),l=0;for(const[L,U]of p.entries())cf(U,t.position,E,S,v,B,R),d[L](U,v+L*3,S,A,t.position);for(const[L,U]of x.entries())cf(U,t.position,E,S,v,B,R),g[L](U,v+L,A);const N=Math.abs(B-18)<1.8||Math.abs(B-6)<1.8;_(v,S,k,R===2,(L,U,nt,W,$)=>f(L,U,nt,W,$,v,T));const H=A<.35;n(v,H&&R!==3);const G=H||R===3?0:R===2||R===4?2:N?9:4;for(let L=0;L<G;L++){const U=L*1.91+v*.185,nt=10+L*1.9,W=12+ke(U)*nt,$=hi(U)*nt,it=Math.max(Rt(W,$)+2.8,4+L*.91+1.74*ke(U*3+L));u(W,it,$,U,.61+.16*ke(L));const z=16051420,j=.85*ke(v*9+L)*Math.max(.08,ke(v*.9+L));h(0,0,0,.27,.069,.073,z),h(.2,.046,0,.088,.077,.08,z),h(.29,.037,0,.069,.023,.023,hf),h(-.249,.047,0,.124,.019,.091,ca,-.23);for(const F of[-1,1])h(0,.19*ke(j),F*.19*hi(j),.117,.032,.23,14082027,0,-F*j),h(-.08,.38*ke(j)+.15*ke(j-.31),F*(.38*hi(j)+.14*hi(j-.31)),.067,.022,.21,2701127,0,-F*(j-.31),-F*.45)}if(m(S,H&&R<2,T),A>.65&&R<2)for(let L=0;L<76;L+=6){const U=v*(.61+.14*ke(L))+L*5.41,nt=(L<36?-2:L<56?-43:14)+ke(L*22)*12+3.1*ke(U),W=(L<36?35:L<56?14:-2)+hi(L*7)*10+2.7*hi(U*.86),$=Math.max(.1,Rt(nt,W))+.95+.44*ke(U*2)+.2*ke(U*4);if(ke(.27*v+L)>.04&&uf(nt-t.position.x,W-t.position.z)>1.8&&uf(nt-t.position.x,W-t.position.z)<19){u(nt,$,W,U,(.47+.13*hi(L))*Math.min(1,4*ke(.27*v+L)));const it=.47+ke(v*17+L)*.87;h(0,0,0,.069,.012,.013,ca);for(const z of[-1,1]){const j=[16748053,16767538,5098239,16772832][L%4];h(.026,.074*ke(it),z*.074*hi(it),.066,.009,.099,ca,0,-z*it),h(.026,.074*ke(it),z*.074*hi(it),.056,.013,.084,j,0,-z*it),h(-.045,.051*ke(it),z*.051*hi(it),.041,.009,.063,j,0,-z*it)}}}r.visible=l>0,r.count=l,r.instanceMatrix.needsUpdate=!0,l&&(r.instanceColor.needsUpdate=!0)}return y.burrow=(v,T)=>{const A=Ii(v,T,Math.random()*6.28,!0);A.fear=3,x.length>=9&&x.splice(4,1),x.push(A)},y}function I_(i,t,e,n){const r=new qn(n?384:768,n?256:512),s=new cn,o=new Uint8Array(256*256);for(let d=0;d<o.length;d++)o[d]=me.clamp((Rt(12+(d%256-128)*.32,((d>>8)-128)*.32)+10)*16,0,255);const a=new Is(o,256,256,1028);a.magFilter=a.minFilter=1006,a.needsUpdate=!0;const c={clock:{value:0},wind:{value:0},ground:{value:a},reflection:{value:r.texture},vp:{value:new le},light:{value:1},sun:{value:new X}};c.rings={value:Da};const l=new fn({transparent:!0,side:2,uniforms:c,vertexShader:`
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
 }`}),u=new jt(new oi(60,76,128,160).rotateX(-Math.PI/2).translate(12,0,0),l);u.renderOrder=1,i.add(u);const h=[new Qi(new X(0,1,0),0)],f=new Ha,m=new le,p=new pr(new X(-15,-.2,-35),new X(39,.2,35));let x=0;return(d,g,_,y)=>{c.clock.value=d,c.wind.value=g,c.light.value=_,c.sun.value.copy(y).normalize(),!(e.position.y<0||n&&x++%2)&&(e.updateMatrixWorld(),f.setFromProjectionMatrix(m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),f.intersectsBox(p)&&(s.copy(e),s.position.y*=-1,s.rotation.order="YXZ",s.rotation.x=-e.rotation.x,s.updateMatrixWorld(),c.vp.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),u.visible=!1,t.clippingPlanes=h,t.setRenderTarget(r),t.render(i,s),t.setRenderTarget(null),t.clippingPlanes=[],u.visible=!0))}}const{hypot:_i,sin:Ql,cos:pa,abs:Hn}=Math;function F_(i,t){for(let e=.2;e<=32;e+=.1){const n=i.x+t.x*e,r=i.z+t.z*e;if(Hn(n)>=88||Hn(r)>=88)return null;const s=Rt(n,r)-ie(n,r);if(i.y+t.y*e<=Math.max(0,s))return s>0?{x:n,z:r}:null}return null}function U_(i,t){const e=t.x-i.x,n=t.z-i.z,r=_i(e,n);if(r<.5)return[];const s=Ln.filter(([a,c,l])=>_i(i.x-a,i.z-c)<r+l+6);function o(a,c){const l=c.x-a.x,u=c.z-a.z,h=Math.ceil(_i(l,u)*4);for(const[f,m,p]of s){const x=$t(((f-a.x)*l+(m-a.z)*u)/(l*l+u*u));if(x>0&&_i(f-a.x-x*l,m-a.z-x*u)<p+.29)return!1}for(let f=1;f<=h;f++){const m=a.x+l*f/h,p=a.z+u*f/h;if(Hn(m)>=88||Hn(p)>=88||Rt(m,p)<=0||ie(m,p)>.08||Hn(m+8)<3.7&&Hn(p-25)<4.1)return!1}return!0}if(o(i,t))return[t];for(let a=1;a<=5;a++)for(const c of[.5,.25,.75])for(const l of[a,-a]){const u={x:i.x+e*c+l*n/r,z:i.z+n*c-l*e/r};if(o(i,u)&&o(u,t))return[u,t]}return[]}function N_(i,t){const e=Rt(i.x,i.z),n=r=>Math.max(0,Rt(i.x+Ql(t)*r,i.z-pa(t)*r))-e;return $t(-.105+.68*Math.atan((n(3)+n(6))/9),-.33,.42)}function O_(i,t,e){const n=e?38:19,r=Ln.filter(([l,u,h])=>_i(i.x-l,i.z-u)<n+h+6);function s(l,u,h,f){let m=_i(l+8,u-25)<10?10:0;for(const[p,x,d]of r){const g=p-l,_=x-u,y=$t(g*h+_*f,0,3),v=_i(g-h*y,_-f*y)-d;m=Math.max(m,4*Math.max(0,2.35-v))}return m}function o(l,u,h,f){for(const[m,p,x]of r){const d=m-l.x,g=p-l.z,_=$t(d*u+g*h,0,f);if(_>0&&_i(d-_*u,g-_*h)<x+.32)return!1}return!0}function a(l,u){let h=null,f=1/0;for(let m=0;m<72;m++){const p=t+m*Math.PI/36,x=Ql(p),d=-pa(p),g=1.6*(1-pa(p-t));for(let _=.4;_<=u&&_+g<f;_+=.4){const y=l.x+x*_,v=l.z+d*_;if(Hn(y+8)<3.6&&Hn(v-25)<4||ie(y,v)>.04)break;const T=Rt(y,v);if(e?T>.45:T<-2.65){if(o(l,x,d,_)){const A=_+g+(e?s(y,v,x,d):0);A<f&&(h={x:y,z:v},f=A)}break}}}return h}const c=a(i,n);if(c)return[c];for(const l of[1,-1,2,-2,0,3,-3,4]){const u=t+l*Math.PI/4,h=Ql(u),f=-pa(u);if(!o(i,h,f,2))continue;const m={x:i.x+h*2,z:i.z+f*2};if(ie(m.x,m.z)>.04||Hn(m.x+8)<4&&Hn(m.z-25)<5)continue;const p=a(m,n);if(p)return[m,p]}return[]}function B_(i,t){const e=_i(i,t);if(e<.14)return[0,0];const n=$t((e-.14)/.86)**1.32,r=Math.sign(i)*Math.max(0,Hn(i)-.16*e),s=Math.sign(t)*Math.max(0,Hn(t)-.16*e),o=n/_i(r,s);return[r*o,s*o]}const Ot=i=>document.querySelector(i),{sin:An,cos:gi,PI:xo,hypot:Bn}=Math,fr=matchMedia("(pointer:coarse)").matches||innerWidth<760,Wn=new Y1({canvas:Ot("#view"),antialias:!fr,powerPreference:"high-performance"}),Lr=px(Wn,fr),Ce=new cn(65,1,.055,340),_e=new oc,At=Ce.position;Ce.rotation.order="YXZ";function sh(){Wn.setPixelRatio(Math.min(devicePixelRatio,fr?1.2:1.5)),Wn.setSize(innerWidth,innerHeight),Ce.aspect=innerWidth/innerHeight,Ce.fov=fr&&Ce.aspect<1?76:65,Ce.updateProjectionMatrix()}sh();addEventListener("resize",sh);const gs=new Lt,co=new Lt,tc=new Vf(15004671,16768173,1.55),Xn=new Jd(16772038,2.1);_e.fog=new ka(co,.009);_e.background=gs;_e.add(tc,Xn,Xn.target);Wn.shadowMap.enabled=!0;Wn.shadowMap.autoUpdate=!1;Wn.shadowMap.type=1;Xn.castShadow=!0;Object.assign(Xn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:205});Xn.shadow.mapSize.setScalar(fr?1024:2048);Xn.shadow.normalBias=.035;Xn.shadow.bias=-2e-4;Xn.shadow.camera.updateProjectionMatrix();const oh={value:0},z_=sx(_e,oh),G_=I_(_e,Wn,Ce,fr),Mn=cx(_e,Ce),ah=L_(_e,Ce);let Ji,ua,xs;const lh=()=>Ji??=new AudioContext,hn=m_(_e,Ce,Mn.message,Z1(Ce,lh));Mn.restore(hn);const Le=__(_e,Ce,Mn.message,()=>Tc(7),hn),_n=g_(_e,Ce,hn,Mn.message,i=>{ze=i,Fi=En=0}),hr=p_(_e,Ce,hn,Mn.message,ah,Wn,i=>ze=i),df=M_(_e,Ce,Mn,()=>{ze=Math.min(ze,-.39)},Le,hn,_n,hr),k_=dx(_e,Ce),V_=hx(_e,At,hn.score),di=new jt(new He(260,40,32),new fn({side:1,depthWrite:!1,uniforms:{sunshine:{value:0},aurora:{value:0},cloudNoise:{value:gc()},cloudOffset:{value:0},cover:{value:0},sky:{value:gs},foggy:{value:co},sun:{value:new X},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sky,foggy,sun;uniform float night,cloudOffset,cover;
 uniform sampler2D cloudNoise;
 uniform float aurora,sunshine;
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
  float mask=smoothstep(.445,.60,density+cover*.29-.055*sunshine)*smoothstep(.04,.23,d.y);
  vec3 cloud=mix(vec3(.065,.085,.151),vec3(.74,.49,.32),smoothstep(-.09,.065,edge));
  cloud=mix(cloud,vec3(.16,.21,.29),cover);
  cloud=mix(cloud,vec3(.77,.84,.92)+.11*edge,sunshine*.67);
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
 }`}));di.renderOrder=-10;_e.add(di);const H_=new He(1,12,8),W_=Array.from({length:9},()=>{const i=new jt(H_,new je({color:16774887,transparent:!0,depthWrite:!1}));return _e.add(i),i}),_s=new ve;for(let i=0;i<12;i++){const t=new ve;t.position.set(Ht()*18,Ht()*4,Ht()*8);for(const e of[-1,1]){const n=new jt(new Si(.13,.69,3).rotateZ(-e*xo/2).translate(e*.32,0,0),new je({color:1649980}));t.add(n)}_s.add(t)}_e.add(_s);const Ve=new Float32Array((fr?2600:3900)*3);for(let i=0;i<Ve.length;i++)Ve[i]=Ht()*32-16;const yc=new re;yc.setAttribute("position",new Pe(Ve,3));const Fa=document.createElement("canvas");Fa.width=Fa.height=32;const Sc=Fa.getContext("2d"),ja=Sc.createRadialGradient(16,16,0,16,16,16);ja.addColorStop(0,"white");ja.addColorStop(.49,"#fffffff2");ja.addColorStop(1,"#ffffff00");Sc.fillStyle=ja;Sc.fillRect(0,0,32,32);const tr=new Af(yc,new ac({map:new lc(Fa),size:.147,color:16777215,transparent:!0,opacity:.94,depthWrite:!1}));tr.frustumCulled=!1;_e.add(tr);const Ua=new re,Ir=new Float32Array(Ve.length*2);Ua.setAttribute("position",new Pe(Ir,3));const vs=new cd(Ua,new vo({color:13035007,transparent:!0,opacity:.47,depthWrite:!1}));vs.frustumCulled=!1;_e.add(vs);const X_=Array.from({length:14},()=>{const i=new jt(new Si(.27,15,6),new je({color:16768921}));return _e.add(i),i}),_o=Ot("#clockMode"),Na=Ot("#hour");function bc(){const i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600}let ln=bc(),mn=.35,ti=0,en=0,ds=0,no=100,ec=100,$e=0,Dn=!1;const wc=t_(_e,Ce,Mn.message,i=>{ze=i},hn.score);let ue=0,ze=-.135,En=0,Fi=0,pi=!1,gn={},ma=0,ga=0,Be=[],ri=!1,uo=0,rr=0,sr=0,Oa=!1,nc=0,Br=!1,Ki=null;const io=Ot("#cross"),xa=Ot("#dive"),lr=new jt(new pc(.22,.28,28),new je({color:16768394,side:2}));lr.rotation.x=-xo/2;lr.visible=!1;_e.add(lr);function yi(){lr.visible=!1,Ki=null,Be=[],uo=0}io.onclick=()=>{if(Be.length){yi();return}ri=!1,Br=!0,Be=O_(At,ue,Rt(At.x,At.z)<0),Be.length||Mn.message("Move past the rocks and try again")};xa.onclick=()=>{yi(),Br=!0,ri=!(ri||Dn)};function q_(){const i=Rt(At.x,At.z),t=_n.aboard(),e=!t&&!_n.fishing()&&!Le.inside()&&!Le.near()&&!hr.active()&&!ur.active()&&ie(At.x,At.z)<.04;document.body.classList.toggle("aboard",t),document.body.classList.toggle("swimming",e&&i<0),io.hidden=!e||!Be.length&&Qf(At.x,At.z)>.23,xa.hidden=!e||Be.length>0||!Dn&&!ri&&i>-2.5;const n=Be.length?"Stop":i<0?"To shore":"Swim",r=ri||Dn?"Surface":"Dive";io.textContent!==n&&(io.textContent=n),xa.textContent!==r&&(xa.textContent=r),io.classList.toggle("active",!!Be.length)}const ur=f_(Ce,hn,Mn.message,(i,t)=>{ue=i,ze=t,pi=!1,Fi=En=0});Ot("#descend").onclick=()=>{hr.reset(),ur.enter(ue,ze)};const ch={Bubbles:Ex,Diamond:Px,Gem:Ux,KeyRound:Ox,ArrowDown:yx,Archive:Mx,Shovel:$x,Mountain:Hx,Check:Tx,Undo2:Kx,Backpack:bx,Ship:Yx,Fish:Ix,Hand:Nx,DoorOpen:Dx,Lightbulb:zx,Bed:wx,Flame:Fx,Layers:Bx,Send:qx,Feather:Lx,Sailboat:Xx,Waves:Qx,MapPin:Gx,Sun:Jx,Cloud:Rx,CloudRain:Cx,CloudLightning:Ax,Snowflake:jx,Maximize:kx,Mouse:Wx,SlidersHorizontal:Zx,ArrowUp:Sx,Moon:Vx},Y_=["Clear","Cloudy","Rain","Storm","Snow"],Ba=Ot("#weatherChoice");function uh(i){ti=i,Ba.value=String(i),document.querySelectorAll("nav button").forEach((t,e)=>{t.classList.toggle("active",e===i),t.setAttribute("aria-pressed",String(e===i))}),i===3&&(ds=1)}Ba.onchange=()=>uh(Number(Ba.value));Y_.forEach((i,t)=>{const e=document.createElement("button");e.innerHTML='<i data-lucide="'+["sun","cloud","cloud-rain","cloud-lightning","snowflake"][t]+'"></i>'+i,Ba.add(new Option(i,t)),e.onclick=()=>uh(t),Ot("nav").append(e)});Ot("nav button").click();xc({icons:ch});const $_=["N","NE","E","SE","S","SW","W","NW"];for(let i=-12;i<=84;i++){const t=document.createElement("span");t.style.left=i*14+"px",i%9===0&&(t.className="major",t.textContent=$_[(i/9+8)%8]),Ot("#ticks").append(t)}function Ec(i){wc.reset(),yi(),ri=!1,rr=sr=0,Br=!1,Ot("#gather").hidden=!0,_n.reset(),hr.reset();const[,t,e,n]=Yn[i];At.set(t,Math.max(.49,Rt(t,e)+1.75)-ie(t,e),e),ue=!i&&innerWidth<innerHeight?-.31:n,ze=-.085,Fi=En=0,Ot("#travel").hidden=!0}Yn.forEach(([i],t)=>{const e=document.createElement("button");e.textContent=i,e.onclick=()=>Ec(t),Ot("#travel").append(e)});Ec(0);const za=Ot("#map canvas").getContext("2d");for(let i=0;i<360;i+=2)for(let t=0;t<360;t+=2){const e=(i-180)/1.43,n=(t-180)/1.43,r=Rt(e,n),s=new Lt(r<0?2526625:rx(e,n,r));s.multiplyScalar(.68+.27*Ht()+.31*(r-Rt(e+1,n))),za.fillStyle="#"+s.getHexString(),za.fillRect(i,t,2,2)}za.fillStyle="#6b2c13";za.fillRect(163,211,10,9);hn.visit=i=>{Ec(Ze(i.x,i.z));for(let t=0;t<25;t++){const e=t*2.4,n=t===24?0:2.8,r=i.x-An(e)*n,s=i.z+gi(e)*n;if(!(n&&(Rt(r,s)<.35||ie(r,s)>.1||Ln.some(([o,a,c])=>Bn(r-o,s-a)<c+.32)))){ue=e,ze=-.2,At.set(r,Rt(r,s)+1.72,s);break}}Ot("#pack").hidden=!0};function Ja(i){const t=Ot(i).hidden;Ot("#pack").hidden=Ot("#panel").hidden=Ot("#travel").hidden=!0,Ot(i).hidden=!t}Ot("#settings").onclick=Ot("#time").onclick=()=>Ja("#panel");Ot("#bag").onclick=()=>Ja("#pack");Ot("#map").onclick=()=>Ja("#travel");Ot("#help").onclick=()=>Ot("#panel p").hidden=!Ot("#panel p").hidden;Ot("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Ot("#flock").onclick=()=>{no=0,Ot("#panel").hidden=!0};Ot("#meteor").onclick=()=>{Tc(22),ec=0,ze=.29,Ot("#panel").hidden=!0};const Ga=()=>Math.floor(ln*60+1e-7)%1440,pf=()=>[Math.floor(Ga()/60),Ga()%60].map(i=>String(i).padStart(2,"0")).join(":");function Tc(i){_o.value="fixed",ln=i}Na.oninput=()=>Tc(+Na.value/60);_o.onchange=()=>{_o.value==="live"&&(ln=bc())};function Z_(i){_o.value==="live"?ln=bc():_o.value==="fast"&&(ln=(ln+i*.12)%24),+Na.value!==Ga()&&(Na.value=Ga()),Ot("#time span").textContent=pf(),document.querySelectorAll("output").forEach((t,e)=>t.value=[pf(),Math.round(mn*100)+"%",Ot("#chimes").value+"%",Ot("#sound").value+"%"][e])}Ot("#wind").oninput=i=>mn=i.target.value/100;Ot("#sound").oninput=()=>{if(!ua){lh();const i=Ji.createBuffer(1,Ji.sampleRate*3,Ji.sampleRate),t=i.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Ht()*2-1;const e=Ji.createBufferSource();e.buffer=i,e.loop=!0,xs=Ji.createBiquadFilter(),ua=Ji.createGain(),e.connect(xs).connect(ua).connect(Ji.destination),e.start()}ua.gain.value=Ot("#sound").value*.003};addEventListener("keydown",i=>{Le.exhibit.active()||(/^(Arrow|Key[WASDC]$|Space$)/.test(i.code)&&(yi(),Br=!1,ri=!1),gn[i.code]=!0,i.code==="Space"&&!i.repeat&&(pi=!0,i.preventDefault()),i.code==="KeyI"&&!i.repeat&&Ja("#pack"),i.code==="KeyH"&&!i.repeat&&document.body.classList.toggle("hidden"),i.code==="Escape"&&(Ot("#pack").hidden=Ot("#panel").hidden=Ot("#travel").hidden=!0))});addEventListener("keyup",i=>gn[i.code]=!1);addEventListener("blur",()=>{gn={},yi(),rr=sr=0});function Ac(i,t,e,n){let r;i.onpointerdown=o=>{r==null&&(r=o.pointerId,i.setPointerCapture(r),t(o))},i.onpointermove=o=>{r===o.pointerId&&e(o)};function s(){r!=null&&(r=null,n())}i.onlostpointercapture=i.onpointercancel=o=>{r===o.pointerId&&s()},addEventListener("blur",s)}let kl,Vl,xi;Ot("#view").addEventListener("pointerup",i=>{if(!ur.active()&&!Le.inside()&&xi&&xi.id===i.pointerId&&Bn(i.clientX-xi.x,i.clientY-xi.y)<6){const t=i.clientX,e=i.clientY;if(!wc.pop(t,e)&&!_n.aboard()&&!_n.fishing()&&!hr.active()){const n=new Xf;n.setFromCamera(new bt(2*t/innerWidth-1,1-2*e/innerHeight),Ce);const r=F_(At,n.ray.direction),s=i.timeStamp;lr.visible?yi():r?Ki&&s-Ki.time<450&&Bn(t-Ki.x,e-Ki.y)<34?(Ki=null,Rt(At.x,At.z)>0&&!ie(At.x,At.z)&&!Be.length&&(Be=U_(At,r),Be.length?(uo=0,lr.visible=!0,lr.position.set(r.x,Rt(r.x,r.z)+.055,r.z),lr.quaternion.setFromUnitVectors(new X(0,0,1),new X(Rt(r.x-.2,r.z)-Rt(r.x+.2,r.z),.4,Rt(r.x,r.z-.2)-Rt(r.x,r.z+.2)).normalize())):Mn.message("Choose a clear spot on the ground"))):Ki={x:t,y:e,time:s}:(Ki=null,Mn.tap(t,e))}}xi=null});Ac(Ot("#view"),i=>{Oa=!0,xi=Ot("#pack").hidden&&Ot("#travel").hidden&&Ot("#panel").hidden?{x:i.clientX,y:i.clientY,id:i.pointerId}:null,kl=i.clientX,Vl=i.clientY,Ot("#pack").hidden=Ot("#travel").hidden=Ot("#panel").hidden=!0},i=>{const t=i.clientX-kl,e=i.clientY-Vl;i.pointerType==="touch"?(rr+=t*.0054,sr-=e*.0033,nc=$e,xi&&Bn(i.clientX-xi.x,i.clientY-xi.y)>6&&(xi=null)):(ue+=t*.005,ze=$t(ze-e*.005,-1.47,1.47)),kl=i.clientX,Vl=i.clientY},()=>{Oa=!1,nc=$e});let Cc=0,Rc=0;function mf(i){const t=Ot("#stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,r=Math.max(43,Bn(e,n));[Cc,Rc]=B_(e/r,-n/r),Br=!0,yi(),Ot("#stick b").style.transform="translate("+38*e/r+"px,"+38*n/r+"px)"}Ac(Ot("#stick"),mf,mf,()=>{Cc=Rc=ma=ga=0,Ot("#stick b").style.transform=""});Ac(Ot("#jump"),()=>{pi=gn.Space=!0},()=>{},()=>gn.Space=!1);let Ms=0,ys=!1;Ot("#quiet").onclick=()=>{ys=!ys,Ot("#quiet").classList.toggle("active",ys),Ot("#quiet").setAttribute("aria-pressed",ys)};function gf(i){const t=1-Math.exp(-28*i);(rr||sr)&&(ue+=rr*t,ze=$t(ze+sr*t,-1.47,1.47),rr*=1-t,sr*=1-t,Bn(rr,sr)<1e-4&&(rr=sr=0)),ma=me.damp(ma,Cc,17,i),ga=me.damp(ga,Rc,17,i),(_n.aboard()||_n.fishing()||hr.active()||ur.active())&&(yi(),ri=!1);const e=(s,o)=>+!!(gn[s]||gn[o]),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown")+ga,r=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft")+ma;if(ur.active())ur.move(n,r,ue,i,gn.ShiftLeft?8:4.5),Ce.rotation.set(ze,-ue,0,"YXZ"),pi=!1,En=0;else if(hr.move())pi=!1,Fi=En=Ms=0,Dn=!1,Ce.rotation.set(ze,-ue,0,"YXZ");else if(_n.aboard())_n.move(n,r,ue,i),pi=!1,Fi=En=Ms=0,Dn=!1,Ce.rotation.set(ze,-ue,0,"YXZ"),Ot("#region").textContent="Glasswater Lake";else{const s=(ys||gn.KeyZ?1.2:gn.ShiftLeft||gn.ShiftRight?9:Br?3.85:4.4)*(hn.fed()?1.35:1)*i/Math.max(1,Bn(n,r));let o=At.x+(An(ue)*n+gi(ue)*r)*s,a=At.z+(An(ue)*r-gi(ue)*n)*s;if(Be.length){const h=Be[0].x-At.x,f=Be[0].z-At.z,m=Bn(h,f),p=Math.atan2(h,-f)-ue;Oa||(ue+=$t(Math.atan2(An(p),gi(p)),-3*i,3*i));const x=Math.min(1,i*(ys||gn.KeyZ?1.2:4.4)/Math.max(.001,m));o=At.x+h*x,a=At.z+f*x}if(!Oa&&!ri&&!Dn&&!Le.inside()&&!ie(At.x,At.z)&&(Be.length||n>.16&&$e-nc>.75&&ze<.53)){const h=Rt(At.x,At.z)>.08?N_(At,ue):-.1;ze=me.damp(ze,h,Be.length?4:2.6,i)}for(const[h,f,m]of Ln){const p=Bn(o-h,a-f);p<m+.23&&p>0&&(o=h+(o-h)*(m+.23)/p,a=f+(a-f)*(m+.23)/p)}[o,a]=Le.resolve(o,a);const c=ie(At.x,At.z);c>.04&&c-ie(o,a)>Bn(o-At.x,a-At.z)*1.15+.008&&At.y<=Rt(At.x,At.z)-c+1.82&&!pi&&(o=At.x,a=At.z),Ms=i>0?Bn(At.x-o,At.z-a)/i:0,Be.length&&(Bn(o-Be[0].x,a-Be[0].z)<.08&&(Be.shift(),Be.length||yi()),uo=Ms<.4?uo+i:0,uo>.45&&(yi(),Mn.message("Path blocked · try a different angle"))),At.x=Ie(o),At.z=Ie(a),(At.x!==o||At.z!==a)&&(o=At.x,a=At.z,Mn.message("Over the horizon · "+Yn[Ze(o,a)][0]));const l=ie(o,a),u=Le.floor(o,a,Rt(o,a)-l)+1.72;if(u>-.12&&(ri=!1),!l&&u<.49&&At.y<.75){const h=gn.Space?-5:gn.KeyC?4:Br?ri?2.6:-4:0;Fi=$t(Fi+i*h,0,.49-u),At.y=me.damp(At.y,.49-Fi,9,i),En=0}else Fi=0,pi&&!Le.inside()&&!Le.near()&&At.y<=u+.12&&(En=6.7),!l&&!Le.near()&&En===0&&!pi&&At.y-u<.65?At.y=$t(me.damp(At.y,u,15,i),u-.07,u+.14):(En-=19*i,At.y+=En*i),At.y<u&&(At.y=!l&&!Le.near()&&En===0?Math.max(At.y,u-.07):u,En=0);(Le.inside()||Le.near())&&(At.y=Math.min(At.y,u+.14)),pi=!1,Dn=!l&&At.y<0,Ce.rotation.set(ze,-ue,0,"YXZ"),Ot("#region").textContent=Le.inside()?"Lake Cottage":Dn?"Underwater":l>.32?"Pit · "+Math.max(0,Rt(o,a)+1.72-At.y).toFixed(1)+" m":u<1.4?Yn[4][0]:Yn[Ze(o,a)][0]}fr&&q_(),Ot("#ticks").style.transform="translateX("+-((ue/(2*xo)%1+1)%1)*1008+"px)",Ot("#map span").style.transform="translate(-50%,-50%) rotate("+ue+"rad)",Ot("#map span").style.left=50+At.x*.38+"%",Ot("#map span").style.top=50+At.z*.38+"%"}let xf=performance.now(),_f=new X(100,0,0),vf=-1;const _a=Ot("#clearDream"),j_=matchMedia("(prefers-reduced-motion: reduce)");_a.onclick=()=>{hn.trail.effects.prism=0,hn.save()};function J_(){const i=$t(((hn.trail.effects.prism||0)-Date.now())/1e3,0,30);if(_a.hidden=i<=0,i){const t="End colours · "+Math.ceil(i)+"s";_a.textContent!==t&&(_a.textContent=t)}Lr.tint(Math.min(1,(30-i)/1.4,i/2),j_.matches?0:(30-i)*.55,hn.active("glow"))}function va(i){J_();const t=$t((i-xf)/1e3,0,.06);if(xf=i,$e+=t,no+=t,ec+=t,Z_(t),Le.exhibit.active()){Lr.begin(),Le.exhibit.render(Wn,_e),Lr.finish(),requestAnimationFrame(va);return}if(ur.active()){df.underground(),gf(t),Lr.begin(),ur.render(Wn,$e,t),Lr.finish(),xs&&(xs.frequency.value=180),requestAnimationFrame(va);return}Le.update($e,t),gf(t),oh.value=$e,k_($e,t);const e=ln>=6&&ln<18?"sun":"moon";Ot("#time svg").getAttribute("data-lucide")!==e&&(Ot("#time svg").setAttribute("data-lucide",e),xc({icons:ch})),en=me.damp(en,[0,.46,.72,.9,.46][ti],6,t),ti===3&&Ht()<t*.27&&(ds=1),ds=Math.max(0,ds-t*4);const n=$t((An((ln-6)*xo/12)+.14)*2.4),r=Math.exp(-(((Math.abs(ln-12)-5.8)*1.25)**2)),s=n*(1-en*.73),o=(ln-12)*xo/12,a=n*$t(gi(o)*1.55)*$t(1-en*2.2);di.material.uniforms.sunshine.value=a;const c=di.material.uniforms.sun.value;if(c.set(An(o),Math.abs(gi(o))+.18,.38).normalize(),Xn.position.copy(At).addScaledVector(c,104),Xn.target.position.copy(At),Xn.color.set(16766109).lerp(new Lt(16742195),r),Xn.intensity=.18+n*2.65*(1-en)+ds*2+a*.88,tc.intensity=.38+s*.94+ds*2+a*.46,tc.color.set(8625657).lerp(new Lt(11979245),n),gs.set(1055810).lerp(new Lt(4547707),n).lerp(new Lt(3684684),en),gs.lerp(new Lt(5413582),a),co.set(2504025).lerp(new Lt(16767922),n).lerp(new Lt(16750183),r).lerp(new Lt(7436423),en),co.lerp(new Lt(16772305),a*.63),_e.fog.color.copy(co),_e.fog.density=.008+en*.018+z_(At)*.006,di.material.uniforms.aurora.value=hn.complete()?1:0,Dn&&(gs.set(554634),_e.fog.color.copy(gs),_e.fog.density=.087),di.visible=!Dn,di.position.copy(At),di.material.uniforms.night.value=1-n,di.material.uniforms.cloudOffset.value+=t*(7e-5+mn*51e-5),di.material.uniforms.cover.value=en,W_.forEach((l,u)=>{l.visible=Le.burning();const h=($e*.18+u/9)%1;l.position.set(-6.26+h*h*mn*9,8.4+4*h,24.29),l.scale.setScalar(.25+h*.69),l.material.opacity=(.13+.19*n)*(1-h)}),_s.position.set(At.x+An(ue)*37+gi(ue)*(no*3-18),At.y+9,At.z-gi(ue)*37+An(ue)*(no*3-18)),_s.rotation.y=-ue,_s.visible=no<20,_s.children.forEach((l,u)=>l.children.forEach((h,f)=>h.rotation.z=(f?1:-1)*(.25+.6*An($e*5+u)))),X_.forEach((l,u)=>{const h=ec-u*.39;l.visible=h>0&&h<1.9,l.position.set(At.x+An(ue)*58+gi(ue)*(h*24-35+u%4*12),At.y+51-25*h,At.z-gi(ue)*58+An(ue)*(h*24-35+u%4*12)),l.rotation.set(0,-ue,.76,"YXZ")}),tr.visible=ti===4&&!Dn&&!Le.inside(),vs.visible=(ti===2||ti===3)&&!Dn&&!Le.inside(),tr.visible||vs.visible){vs.position.copy(At),tr.position.copy(At);const l=ti===3;Ua.setDrawRange(0,Math.floor(Ve.length/3*(l?1:.73))*2),vs.material.opacity=l?.61:.47;for(let u=0;u<Ve.length;u+=3)Ve[u]+=t*(tr.visible?mn*2+.52*An(u+$e*1.8):mn*8+(l?5:0)),Ve[u]>16&&(Ve[u]-=32),Ve[u]<-16&&(Ve[u]+=32),Ve[u+1]-=t*(tr.visible?1.25+u%7*.18:l?24:17),Ve[u+1]<-16&&(Ve[u+1]+=32),Ir[u*2]=Ve[u],Ir[u*2+1]=Ve[u+1],Ir[u*2+2]=Ve[u+2],Ir[u*2+3]=Ve[u]-.23*mn-(l?.15:0),Ir[u*2+4]=Ve[u+1]+(l?.63:.45),Ir[u*2+5]=Ve[u+2];tr.visible?yc.attributes.position.needsUpdate=!0:Ua.attributes.position.needsUpdate=!0}xs&&(xs.frequency.value=Dn?150:420+mn*300+en*1800+100*An($e)),(_f.distanceTo(At)>8||Math.abs(vf-ln)>.12)&&(_f.copy(At),vf=ln,Wn.shadowMap.needsUpdate=!0),Mn.update($e,t,mn+en*.5),df($e,t,mn+en*.5,ti,ln,Ms),wc.update($e,t,mn,ti,!Le.inside()&&!_n.aboard()&&!_n.fishing()&&!hr.active()&&ie(At.x,At.z)<.1&&Rt(At.x,At.z)>.18),V_($e,mn+en*.5,ti,_n.aboard()),ah($e,mn+en*.5,n,en,t,Ms,ln,ti,_n.hull()),G_($e,mn+en*.5,s+.13,c),Lr.begin(),Wn.render(_e,Ce),Lr.finish(),requestAnimationFrame(va)}requestAnimationFrame(i=>{va(i),requestAnimationFrame(()=>window.dispatchEvent(new Event("wildreach-ready")))});
