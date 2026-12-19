const Cn="srgb",Ss="srgb-linear",ga="linear",de="srgb";const Nc="300 es";function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mh(){const i=xa("canvas");return i.style.display="block",i}const Oc={};function _a(...i){const t="THREE."+i.shift();console.log(t,...i)}function _f(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=_f(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=_f(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function va(...i){const t=i.join(" ");t in Oc||(Oc[t]=!0,$t(...i))}function gh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const xh={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class Cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bc=1234567;const no=Math.PI/180,lo=180/Math.PI;function _i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function ec(i,t){return(i%t+t)%t}function _h(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function vh(i,t,e){return i!==t?(e-i)/(t-i):0}function io(i,t,e){return(1-e)*i+e*t}function Mh(i,t,e,n){return io(i,t,1-Math.exp(-e*n))}function yh(i,t=1){return t-Math.abs(ec(i,t*2)-t)}function Sh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Eh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wh(i,t){return i+Math.random()*(t-i)}function Th(i){return i*(.5-Math.random())}function Ah(i){i!==void 0&&(Bc=i);let t=Bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ch(i){return i*no}function Rh(i){return i*lo}function Ph(i){return(i&i-1)===0&&i!==0}function Dh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ih(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),f=o((t-n)/2),m=s((n-t)/2),p=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*m,a*l);break;case"YXY":i.set(c*m,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*m,a*u,a*l);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const me={DEG2RAD:no,RAD2DEG:lo,generateUUID:_i,clamp:ie,euclideanModulo:ec,mapLinear:_h,inverseLerp:vh,lerp:io,damp:Mh,pingpong:yh,smoothstep:Sh,smootherstep:bh,randInt:Eh,randFloat:wh,randFloatSpread:Th,seededRandom:Ah,degToRad:Ch,radToDeg:Rh,isPowerOfTwo:Ph,ceilPowerOfTwo:Dh,floorPowerOfTwo:Lh,setQuaternionFromProperEuler:Ih,normalize:pe,denormalize:ti};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],m=s[o+1],p=s[o+2],x=s[o+3];if(h!==x||c!==f||l!==m||u!==p){let d=c*f+l*m+u*p+h*x;d<0&&(f=-f,m=-m,p=-p,x=-x,d=-d);let g=1-a;if(d<.9995){const v=Math.acos(d),y=Math.sin(v);g=Math.sin(g*v)/y,a=Math.sin(a*v)/y,c=c*g+f*a,l=l*g+m*a,u=u*g+p*a,h=h*g+x*a}else{c=c*g+f*a,l=l*g+m*a,u=u*g+p*a,h=h*g+x*a;const v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],m=s[o+2],p=s[o+3];return t[e]=a*p+u*h+c*m-l*f,t[e+1]=c*p+u*f+l*h-a*m,t[e+2]=l*p+u*m+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),m=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h-f*m*p;break;case"YXZ":this._x=f*u*h+l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h+f*m*p;break;case"ZXY":this._x=f*u*h-l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h-f*m*p;break;case"ZYX":this._x=f*u*h-l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h+f*m*p;break;case"YZX":this._x=f*u*h+l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h-f*m*p;break;case"XZY":this._x=f*u*h-l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h+f*m*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,e=0,n=0){X.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ja=new X,zc=new cr;class Qt{constructor(t,e,n,r,s,o,a,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],m=n[5],p=n[8],x=r[0],d=r[3],g=r[6],v=r[1],y=r[4],_=r[7],w=r[2],A=r[5],C=r[8];return s[0]=o*x+a*v+c*w,s[3]=o*d+a*y+c*A,s[6]=o*g+a*_+c*C,s[1]=l*x+u*v+h*w,s[4]=l*d+u*y+h*A,s[7]=l*g+u*_+h*C,s[2]=f*x+m*v+p*w,s[5]=f*d+m*y+p*A,s[8]=f*g+m*_+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*s,m=l*s-o*c,p=e*h+n*f+r*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=h*x,t[1]=(r*l-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=f*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new Qt,Gc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fh(){const i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===de&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(r.r=_s(r.r),r.g=_s(r.g),r.b=_s(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ga:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return va("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return va("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:t,whitePoint:n,transfer:ga,toXYZ:Gc,fromXYZ:kc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Gc,fromXYZ:kc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),i}const ae=Fh();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Or;class Uh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=xa("canvas")),Or.width=t.width,Or.height=t.height;const r=Or.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ni(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nh=0;class nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Qa(r[o].image)):s.push(Qa(r[o]))}else s=Qa(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}let Oh=0;const tl=new X;class nn extends Cs{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,l=nn.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=_i(),this.name="",this.source=new nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=300;nn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,n=0,r=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],p=c[9],x=c[2],d=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+d)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,_=(m+1)/2,w=(g+1)/2,A=(u+f)/4,C=(h+x)/4,M=(p+d)/4;return y>_&&y>w?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=A/n,s=C/n):_>w?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=A/r,s=M/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=C/s,r=M/s),this.set(n,r,s,e),this}let v=Math.sqrt((d-p)*(d-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(d-p)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bh extends Cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];const r={width:t,height:e,depth:n.depth},s=new nn(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new nc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends Bh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vf extends nn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zh extends nn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class le{constructor(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d)}set(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=m,g[7]=p,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,r=1/Br.setFromMatrixColumn(t,0).length(),s=1/Br.setFromMatrixColumn(t,1).length(),o=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,m=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,m=c*h,p=l*u,x=l*h;e[0]=f+x*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,m=c*h,p=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,m=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=p*l-m,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=p*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*h+p,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=m*h-p,e[2]=p*h-m,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gh,t,kh)}lookAt(t,e,n){const r=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Gi.crossVectors(n,yn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Gi.crossVectors(n,yn)),Gi.normalize(),vo.crossVectors(yn,Gi),r[0]=Gi.x,r[4]=vo.x,r[8]=yn.x,r[1]=Gi.y,r[5]=vo.y,r[9]=yn.y,r[2]=Gi.z,r[6]=vo.z,r[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],m=n[13],p=n[2],x=n[6],d=n[10],g=n[14],v=n[3],y=n[7],_=n[11],w=n[15],A=r[0],C=r[4],M=r[8],E=r[12],z=r[1],R=r[5],k=r[9],D=r[13],V=r[2],q=r[6],I=r[10],F=r[14],et=r[3],W=r[7],Z=r[11],J=r[15];return s[0]=o*A+a*z+c*V+l*et,s[4]=o*C+a*R+c*q+l*W,s[8]=o*M+a*k+c*I+l*Z,s[12]=o*E+a*D+c*F+l*J,s[1]=u*A+h*z+f*V+m*et,s[5]=u*C+h*R+f*q+m*W,s[9]=u*M+h*k+f*I+m*Z,s[13]=u*E+h*D+f*F+m*J,s[2]=p*A+x*z+d*V+g*et,s[6]=p*C+x*R+d*q+g*W,s[10]=p*M+x*k+d*I+g*Z,s[14]=p*E+x*D+d*F+g*J,s[3]=v*A+y*z+_*V+w*et,s[7]=v*C+y*R+_*q+w*W,s[11]=v*M+y*k+_*I+w*Z,s[15]=v*E+y*D+_*F+w*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],m=t[14],p=t[3],x=t[7],d=t[11],g=t[15],v=c*m-l*f,y=a*m-l*h,_=a*f-c*h,w=o*m-l*u,A=o*f-c*u,C=o*h-a*u;return e*(x*v-d*y+g*_)-n*(p*v-d*w+g*A)+r*(p*y-x*w+g*C)-s*(p*_-x*A+d*C)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],m=t[11],p=t[12],x=t[13],d=t[14],g=t[15],v=e*a-n*o,y=e*c-r*o,_=e*l-s*o,w=n*c-r*a,A=n*l-s*a,C=r*l-s*c,M=u*x-h*p,E=u*d-f*p,z=u*g-m*p,R=h*d-f*x,k=h*g-m*x,D=f*g-m*d,V=v*D-y*k+_*R+w*z-A*E+C*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/V;return t[0]=(a*D-c*k+l*R)*q,t[1]=(r*k-n*D-s*R)*q,t[2]=(x*C-d*A+g*w)*q,t[3]=(f*A-h*C-m*w)*q,t[4]=(c*z-o*D-l*E)*q,t[5]=(e*D-r*z+s*E)*q,t[6]=(d*_-p*C-g*y)*q,t[7]=(u*C-f*_+m*y)*q,t[8]=(o*k-a*z+l*M)*q,t[9]=(n*z-e*k-s*M)*q,t[10]=(p*A-x*_+g*v)*q,t[11]=(h*_-u*A-m*v)*q,t[12]=(a*E-o*R-c*M)*q,t[13]=(e*R-n*E+r*M)*q,t[14]=(x*y-p*w-d*v)*q,t[15]=(u*w-h*y+f*v)*q,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,f=s*l,m=s*u,p=s*h,x=o*u,d=o*h,g=a*h,v=c*l,y=c*u,_=c*h,w=n.x,A=n.y,C=n.z;return r[0]=(1-(x+g))*w,r[1]=(m+_)*w,r[2]=(p-y)*w,r[3]=0,r[4]=(m-_)*A,r[5]=(1-(f+g))*A,r[6]=(d+v)*A,r[7]=0,r[8]=(p+y)*C,r[9]=(d-v)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Br.set(r[0],r[1],r[2]).length();const a=Br.set(r[4],r[5],r[6]).length(),c=Br.set(r[8],r[9],r[10]).length();s<0&&(o=-o),qn.copy(this);const l=1/o,u=1/a,h=1/c;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,e.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2*s/(e-t),h=2*s/(n-r),f=(e+t)/(e-t),m=(n+r)/(n-r);let p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===2e3)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===2001)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-r),f=-(e+t)/(e-t),m=-(n+r)/(n-r);let p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===2e3)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===2001)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Br=new X,qn=new le,Gh=new X(0,0,0),kh=new X(1,1,1),Gi=new X,vo=new X,yn=new X,Vc=new le,Hc=new cr;class ri{constructor(t=0,e=0,n=0,r=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";let ic=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vh=0;const Wc=new X,zr=new cr,Ei=new le,Mo=new X,Ds=new X,Hh=new X,Wh=new cr,Xc=new X(1,0,0),qc=new X(0,1,0),Yc=new X(0,0,1),$c={type:"added"},Xh={type:"removed"},Gr={type:"childadded",child:null},el={type:"childremoved",child:null};class ue extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ue.DEFAULT_UP.clone();const t=new X,e=new ri,n=new cr,r=new X(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new le},normalMatrix:{value:new Qt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,e){return zr.setFromAxisAngle(t,e),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(Xc,t)}rotateY(t){return this.rotateOnAxis(qc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Wc.copy(t).applyQuaternion(this.quaternion),this.position.add(Wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xc,t)}translateY(t){return this.translateOnAxis(qc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Ds,Mo,this.up):Ei.lookAt(Mo,Ds,this.up),this.quaternion.setFromRotationMatrix(Ei),r&&(Ei.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(Ei),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xh),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Hh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}ue.DEFAULT_UP=new X(0,1,0);ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _e extends ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qh={type:"move"};class nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const d=e.getJointPose(x,n),g=this._getHandJoint(l,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,p=.005;l.inputState.pinching&&f>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qh)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},yo={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ae.workingColorSpace){if(t=ec(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=il(o,s,t+1/3),this.g=il(o,s,t),this.b=il(o,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=Cn){function n(s){s!==void 0&&parseFloat(s)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){const n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return ae.workingToColorSpace(tn.copy(this),t),Math.round(ie(tn.r*255,0,255))*65536+Math.round(ie(tn.g*255,0,255))*256+Math.round(ie(tn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(tn.copy(this),e);const n=tn.r,r=tn.g,s=tn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Cn){ae.workingToColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,r=tn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(yo);const n=io(ki.h,yo.h,e),r=io(ki.s,yo.s,e),s=io(ki.l,yo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Pt;Pt.NAMES=Mf;class Ba{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new Ba(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rc extends ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Yn=new X,wi=new X,rl=new X,Ti=new X,kr=new X,Vr=new X,Zc=new X,sl=new X,ol=new X,al=new X,ll=new Fe,cl=new Fe,ul=new Fe;class On{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Yn.subVectors(t,e),r.cross(Yn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Yn.subVectors(r,e),wi.subVectors(n,e),rl.subVectors(t,e);const o=Yn.dot(Yn),a=Yn.dot(wi),c=Yn.dot(rl),l=wi.dot(wi),u=wi.dot(rl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(l*c-a*u)*f,p=(o*u-a*c)*f;return s.set(1-m-p,p,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return ll.setScalar(0),cl.setScalar(0),ul.setScalar(0),ll.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ll,s.x),o.addScaledVector(cl,s.y),o.addScaledVector(ul,s.z),o}static isFrontFacing(t,e,n,r){return Yn.subVectors(n,e),wi.subVectors(t,e),Yn.cross(wi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Yn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return On.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;kr.subVectors(r,n),Vr.subVectors(s,n),sl.subVectors(t,n);const c=kr.dot(sl),l=Vr.dot(sl);if(c<=0&&l<=0)return e.copy(n);ol.subVectors(t,r);const u=kr.dot(ol),h=Vr.dot(ol);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(kr,o);al.subVectors(t,s);const m=kr.dot(al),p=Vr.dot(al);if(p>=0&&m<=p)return e.copy(s);const x=m*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Vr,a);const d=u*p-m*h;if(d<=0&&h-u>=0&&m-p>=0)return Zc.subVectors(s,r),a=(h-u)/(h-u+(m-p)),e.copy(r).addScaledVector(Zc,a);const g=1/(d+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(kr,o).addScaledVector(Vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ur{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),bo.subVectors(this.max,Ls),Hr.subVectors(t.a,Ls),Wr.subVectors(t.b,Ls),Xr.subVectors(t.c,Ls),Vi.subVectors(Wr,Hr),Hi.subVectors(Xr,Wr),pr.subVectors(Hr,Xr);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-pr.z,pr.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,pr.z,0,-pr.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-pr.y,pr.x,0];return!fl(e,Hr,Wr,Xr,bo)||(e=[1,0,0,0,1,0,0,0,1],!fl(e,Hr,Wr,Xr,bo))?!1:(Eo.crossVectors(Vi,Hi),e=[Eo.x,Eo.y,Eo.z],fl(e,Hr,Wr,Xr,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ai=[new X,new X,new X,new X,new X,new X,new X,new X],$n=new X,So=new ur,Hr=new X,Wr=new X,Xr=new X,Vi=new X,Hi=new X,pr=new X,Ls=new X,bo=new X,Eo=new X,mr=new X;function fl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){mr.fromArray(i,s);const a=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),c=t.dot(mr),l=e.dot(mr),u=n.dot(mr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Be=new X,wo=new St;let Yh=0;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),r=pe(r,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class yf extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sf extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}const $h=new ur,Is=new X,hl=new X;class Fr{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$h.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Is,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(hl)),this.expandByPoint(Is.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Zh=0;const Ln=new le,dl=new ue,qr=new X,Sn=new ur,Fs=new ur,qe=new X;class re extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Sf:yf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Sn.min,Fs.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,Fs.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(Fs.min),Sn.expandByPoint(Fs.max))}Sn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)qe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(qe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)qe.fromBufferAttribute(a,l),c&&(qr.fromBufferAttribute(t,l),qe.add(qr)),r=Math.max(r,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new X,c[M]=new X;const l=new X,u=new X,h=new X,f=new St,m=new St,p=new St,x=new X,d=new X;function g(M,E,z){l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,z),f.fromBufferAttribute(s,M),m.fromBufferAttribute(s,E),p.fromBufferAttribute(s,z),u.sub(l),h.sub(l),m.sub(f),p.sub(f);const R=1/(m.x*p.y-p.x*m.y);isFinite(R)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-m.y).multiplyScalar(R),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-p.x).multiplyScalar(R),a[M].add(x),a[E].add(x),a[z].add(x),c[M].add(d),c[E].add(d),c[z].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,E=v.length;M<E;++M){const z=v[M],R=z.start,k=z.count;for(let D=R,V=R+k;D<V;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new X,_=new X,w=new X,A=new X;function C(M){w.fromBufferAttribute(r,M),A.copy(w);const E=a[M];y.copy(E),y.sub(w.multiplyScalar(w.dot(E))).normalize(),_.crossVectors(A,E);const R=_.dot(c[M])<0?-1:1;o.setXYZW(M,y.x,y.y,y.z,R)}for(let M=0,E=v.length;M<E;++M){const z=v[M],R=z.start,k=z.count;for(let D=R,V=R+k;D<V;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new X,s=new X,o=new X,a=new X,c=new X,l=new X,u=new X,h=new X;if(t)for(let f=0,m=t.count;f<m;f+=3){const p=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let m=0,p=0;for(let x=0,d=c.length;x<d;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[m++]}return new Pe(f,u,h)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const rn=new X;class Ma{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),r=pe(r,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Jh=0;class Oi extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class bf extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yr;const Us=new X,$r=new X,Zr=new X,jr=new St,Ns=new St,Ef=new le,To=new X,Os=new X,Ao=new X,jc=new St,pl=new St,Jc=new St;class Kh extends ue{constructor(t=new bf){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jh(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new Ma(n,3,0,!1)),Yr.setAttribute("uv",new Ma(n,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new St(.5,.5),this.count=1}raycast(t,e){t.camera===null&&se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),Ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-Zr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Co(To.set(-.5,-.5,0),Zr,o,$r,r,s),Co(Os.set(.5,-.5,0),Zr,o,$r,r,s),Co(Ao.set(.5,.5,0),Zr,o,$r,r,s),jc.set(0,0),pl.set(1,0),Jc.set(1,1);let a=t.ray.intersectTriangle(To,Os,Ao,!1,Us);if(a===null&&(Co(Os.set(-.5,.5,0),Zr,o,$r,r,s),pl.set(0,1),a=t.ray.intersectTriangle(To,Ao,Os,!1,Us),a===null))return;const c=t.ray.origin.distanceTo(Us);c<t.near||c>t.far||e.push({distance:c,point:Us.clone(),uv:On.getInterpolation(Us,To,Os,Ao,jc,pl,Jc,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Co(i,t,e,n,r,s){jr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Ns.x=s*jr.x-r*jr.y,Ns.y=r*jr.x+s*jr.y):Ns.copy(jr),i.copy(t),i.x+=Ns.x,i.y+=Ns.y,i.applyMatrix4(Ef)}const Ci=new X,ml=new X,Ro=new X,Wi=new X,gl=new X,Po=new X,xl=new X;class za{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ml.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(ml);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Wi.dot(this.direction),c=-Wi.dot(Ro),l=Wi.lengthSq(),u=Math.abs(1-o*o);let h,f,m,p;if(u>0)if(h=o*c-a,f=o*a-c,p=s*u,h>=0)if(f>=-p)if(f<=p){const x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ml).addScaledVector(Ro,f),m}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);const n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,r,s){gl.subVectors(e,t),Po.subVectors(n,t),xl.crossVectors(gl,Po);let o=this.direction.dot(xl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wi.subVectors(this.origin,t);const c=a*this.direction.dot(Po.crossVectors(Wi,Po));if(c<0)return null;const l=a*this.direction.dot(gl.cross(Wi));if(l<0||c+l>o)return null;const u=-a*Wi.dot(xl);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Kc=new le,gr=new za,Do=new Fr,Qc=new X,Lo=new X,Io=new X,Fo=new X,_l=new X,Uo=new X,tu=new X,No=new X;class Zt extends ue{constructor(t=new re,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Uo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(_l.fromBufferAttribute(h,t),o?Uo.addScaledVector(_l,u):Uo.addScaledVector(_l.sub(e),u))}e.add(Uo)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),gr.copy(t.ray).recast(t.near),!(Do.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Do,Qc)===null||gr.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(Kc.copy(s).invert(),gr.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gr)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const d=f[p],g=o[d.materialIndex],v=Math.max(d.start,m.start),y=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let _=v,w=y;_<w;_+=3){const A=a.getX(_),C=a.getX(_+1),M=a.getX(_+2);r=Oo(this,g,t,n,l,u,h,A,C,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let d=p,g=x;d<g;d+=3){const v=a.getX(d),y=a.getX(d+1),_=a.getX(d+2);r=Oo(this,o,t,n,l,u,h,v,y,_),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const d=f[p],g=o[d.materialIndex],v=Math.max(d.start,m.start),y=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let _=v,w=y;_<w;_+=3){const A=_,C=_+1,M=_+2;r=Oo(this,g,t,n,l,u,h,A,C,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let d=p,g=x;d<g;d+=3){const v=d,y=d+1,_=d+2;r=Oo(this,o,t,n,l,u,h,v,y,_),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function Qh(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(No);return l<e.near||l>e.far?null:{distance:l,point:No.clone(),object:i}}function Oo(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Lo),i.getVertexPosition(c,Io),i.getVertexPosition(l,Fo);const u=Qh(i,t,e,n,Lo,Io,Fo,tu);if(u){const h=new X;On.getBarycoord(tu,Lo,Io,Fo,h),r&&(u.uv=On.getInterpolatedAttribute(r,a,c,l,h,new St)),s&&(u.uv1=On.getInterpolatedAttribute(s,a,c,l,h,new St)),o&&(u.normal=On.getInterpolatedAttribute(o,a,c,l,h,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new X,materialIndex:0};On.getNormal(Lo,Io,Fo,f.normal),u.face=f,u.barycoord=h}return u}class td extends ue{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Rs extends nn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=1003,u=1003,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eu extends Pe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Jr=new le,nu=new le,Bo=[],iu=new ur,ed=new le,Bs=new Zt,zs=new Fr;class fr extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eu(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ed)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ur),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),iu.copy(t.boundingBox).applyMatrix4(Jr),this.boundingBox.union(iu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Jr),zs.copy(t.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Jr),nu.multiplyMatrices(n,Jr),Bs.matrixWorld=nu,Bs.raycast(t,Bo);for(let o=0,a=Bo.length;o<a;o++){const c=Bo[o];c.instanceId=s,c.object=this,e.push(c)}Bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new eu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vl=new X,nd=new X,id=new Qt;class $i{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=vl.subVectors(n,e).cross(nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(vl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||id.getNormalMatrix(t),r=this.coplanarPoint(vl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xr=new Fr,rd=new St(.5,.5),zo=new X;class Ga{constructor(t=new $i,e=new $i,n=new $i,r=new $i,s=new $i,o=new $i){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],m=s[7],p=s[8],x=s[9],d=s[10],g=s[11],v=s[12],y=s[13],_=s[14],w=s[15];if(r[0].setComponents(l-o,m-u,g-p,w-v).normalize(),r[1].setComponents(l+o,m+u,g+p,w+v).normalize(),r[2].setComponents(l+a,m+h,g+x,w+y).normalize(),r[3].setComponents(l-a,m-h,g-x,w-y).normalize(),n)r[4].setComponents(c,f,d,_).normalize(),r[5].setComponents(l-c,m-f,g-d,w-_).normalize();else if(r[4].setComponents(l-c,m-f,g-d,w-_).normalize(),e===2e3)r[5].setComponents(l+c,m+f,g+d,w+_).normalize();else if(e===2001)r[5].setComponents(c,f,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);const e=rd.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(zo.x=r.normal.x>0?t.max.x:t.min.x,zo.y=r.normal.y>0?t.max.y:t.min.y,zo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mo extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ya=new X,Sa=new X,ru=new le,Gs=new za,Go=new Fr,Ml=new X,su=new X;class ka extends ue{constructor(t=new re,e=new mo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)ya.fromBufferAttribute(e,r-1),Sa.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=ya.distanceTo(Sa);t.setAttribute("lineDistance",new Yt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(r),Go.radius+=s,t.ray.intersectsSphere(Go)===!1)return;ru.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(ru);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=m,d=p-1;x<d;x+=l){const g=u.getX(x),v=u.getX(x+1),y=ko(this,t,Gs,c,g,v,x);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(p-1),d=u.getX(m),g=ko(this,t,Gs,c,x,d,p-1);g&&e.push(g)}}else{const m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=m,d=p-1;x<d;x+=l){const g=ko(this,t,Gs,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=ko(this,t,Gs,c,p-1,m,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ko(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(ya.fromBufferAttribute(a,r),Sa.fromBufferAttribute(a,s),e.distanceSqToSegment(ya,Sa,Ml,su)>n)return;Ml.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ml);if(!(l<t.near||l>t.far))return{distance:l,point:su.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ou=new X,au=new X;class sd extends ka{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)ou.fromBufferAttribute(e,r),au.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ou.distanceTo(au);t.setAttribute("lineDistance",new Yt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sc extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const lu=new le,Vl=new za,Vo=new Fr,Ho=new X;class wf extends ue{constructor(t=new re,e=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Vo.radius+=s,t.ray.intersectsSphere(Vo)===!1)return;lu.copy(r).invert(),Vl.copy(t.ray).applyMatrix4(lu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=f,x=m;p<x;p++){const d=l.getX(p);Ho.fromBufferAttribute(h,d),cu(Ho,d,c,r,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let p=f,x=m;p<x;p++)Ho.fromBufferAttribute(h,p),cu(Ho,p,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function cu(i,t,e,n,r,s,o){const a=Vl.distanceSqToPoint(i);if(a<e){const c=new X;Vl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Tf extends nn{constructor(t=[],e=301,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class oc extends nn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bs extends nn{constructor(t,e,n=1014,r,s,o,a=1003,c=1003,l,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class od extends bs{constructor(t,e=1014,n=301,r,s,o=1003,a=1003,c,l=1026){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Af extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class un extends re{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,m=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,r,o,2),p("x","z","y",1,-1,t,n,-e,r,o,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function p(x,d,g,v,y,_,w,A,C,M,E){const z=_/C,R=w/M,k=_/2,D=w/2,V=A/2,q=C+1,I=M+1;let F=0,et=0;const W=new X;for(let Z=0;Z<I;Z++){const J=Z*R-D;for(let B=0;B<q;B++){const L=B*z-k;W[x]=L*v,W[d]=J*y,W[g]=V,l.push(W.x,W.y,W.z),W[x]=0,W[d]=0,W[g]=A>0?1:-1,u.push(W.x,W.y,W.z),h.push(B/C),h.push(1-Z/M),F+=1}}for(let Z=0;Z<M;Z++)for(let J=0;J<C;J++){const B=f+J+q*Z,L=f+J+q*(Z+1),G=f+(J+1)+q*(Z+1),$=f+(J+1)+q*Z;c.push(B,L,$),c.push(L,G,$),et+=6}a.addGroup(m,et,E),m+=et,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ac extends re{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,m=2*h+f,p=n*2+s,x=r+1,d=new X,g=new X;for(let v=0;v<=p;v++){let y=0,_=0,w=0,A=0;if(v<=n){const E=v/n,z=E*Math.PI/2;_=-u-t*Math.cos(z),w=t*Math.sin(z),A=-t*Math.cos(z),y=E*h}else if(v<=n+s){const E=(v-n)/s;_=-u+E*e,w=t,A=0,y=h+E*f}else{const E=(v-n-s)/n,z=E*Math.PI/2;_=u+t*Math.sin(z),w=t*Math.cos(z),A=t*Math.sin(z),y=h+f+E*h}const C=Math.max(0,Math.min(1,y/m));let M=0;v===0?M=.5/r:v===p&&(M=-.5/r);for(let E=0;E<=r;E++){const z=E/r,R=z*Math.PI*2,k=Math.sin(R),D=Math.cos(R);g.x=-w*D,g.y=_,g.z=w*k,a.push(g.x,g.y,g.z),d.set(-w*D,A,w*k),d.normalize(),c.push(d.x,d.y,d.z),l.push(z+M,C)}if(v>0){const E=(v-1)*x;for(let z=0;z<r;z++){const R=E+z,k=E+z+1,D=v*x+z,V=v*x+z+1;o.push(R,k,D),o.push(k,V,D)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Me extends re{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let p=0;const x=[],d=n/2;let g=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function v(){const _=new X,w=new X;let A=0;const C=(e-t)/n;for(let M=0;M<=s;M++){const E=[],z=M/s,R=z*(e-t)+t;for(let k=0;k<=r;k++){const D=k/r,V=D*c+a,q=Math.sin(V),I=Math.cos(V);w.x=R*q,w.y=-z*n+d,w.z=R*I,h.push(w.x,w.y,w.z),_.set(q,C,I).normalize(),f.push(_.x,_.y,_.z),m.push(D,1-z),E.push(p++)}x.push(E)}for(let M=0;M<r;M++)for(let E=0;E<s;E++){const z=x[E][M],R=x[E+1][M],k=x[E+1][M+1],D=x[E][M+1];(t>0||E!==0)&&(u.push(z,R,D),A+=3),(e>0||E!==s-1)&&(u.push(R,k,D),A+=3)}l.addGroup(g,A,0),g+=A}function y(_){const w=p,A=new St,C=new X;let M=0;const E=_===!0?t:e,z=_===!0?1:-1;for(let k=1;k<=r;k++)h.push(0,d*z,0),f.push(0,z,0),m.push(.5,.5),p++;const R=p;for(let k=0;k<=r;k++){const V=k/r*c+a,q=Math.cos(V),I=Math.sin(V);C.x=E*I,C.y=d*z,C.z=E*q,h.push(C.x,C.y,C.z),f.push(0,z,0),A.x=q*.5+.5,A.y=I*.5*z+.5,m.push(A.x,A.y),p++}for(let k=0;k<r;k++){const D=w+k,V=R+k;_===!0?u.push(V,V+1,D):u.push(V+1,V,D),M+=3}l.addGroup(g,M,_===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mi extends Me{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Mi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class go extends re{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new X,_=new X,w=new X;for(let A=0;A<e.length;A+=3)m(e[A+0],y),m(e[A+1],_),m(e[A+2],w),c(y,_,w,v)}function c(v,y,_,w){const A=w+1,C=[];for(let M=0;M<=A;M++){C[M]=[];const E=v.clone().lerp(_,M/A),z=y.clone().lerp(_,M/A),R=A-M;for(let k=0;k<=R;k++)k===0&&M===A?C[M][k]=E:C[M][k]=E.clone().lerp(z,k/R)}for(let M=0;M<A;M++)for(let E=0;E<2*(A-M)-1;E++){const z=Math.floor(E/2);E%2===0?(f(C[M][z+1]),f(C[M+1][z]),f(C[M][z])):(f(C[M][z+1]),f(C[M+1][z+1]),f(C[M+1][z]))}}function l(v){const y=new X;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(v),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function u(){const v=new X;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const _=d(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;o.push(_,1-w)}p(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],_=o[v+2],w=o[v+4],A=Math.max(y,_,w),C=Math.min(y,_,w);A>.9&&C<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function m(v,y){const _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){const v=new X,y=new X,_=new X,w=new X,A=new St,C=new St,M=new St;for(let E=0,z=0;E<s.length;E+=9,z+=6){v.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),_.set(s[E+6],s[E+7],s[E+8]),A.set(o[z+0],o[z+1]),C.set(o[z+2],o[z+3]),M.set(o[z+4],o[z+5]),w.copy(v).add(y).add(_).divideScalar(3);const R=d(w);x(A,z+0,v,R),x(C,z+2,y,R),x(M,z+4,_,R)}}function x(v,y,_,w){w<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=w/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.vertices,t.indices,t.radius,t.detail)}}class Va extends go{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Va(t.radius,t.detail)}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new St:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new X,r=[],s=[],o=[],a=new X,c=new le;for(let m=0;m<=t;m++){const p=m/t;r[m]=this.getTangentAt(p,new X)}s[0]=new X,o[0]=new X;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ie(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,p))}o[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(ie(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(m=-m);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],m*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lc extends yi{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new St){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*u-m*h+this.aX,l=f*h+m*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ad extends lc{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function cc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,m*=u,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Wo=new X,yl=new cc,Sl=new cc,bl=new cc;class uc extends yi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new X){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Wo.subVectors(r[0],r[1]).add(r[0]),l=Wo);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Wo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),p<1e-4&&(p=x),d<1e-4&&(d=x),yl.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,d),Sl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,d),bl.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,d)}else this.curveType==="catmullrom"&&(yl.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Sl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),bl.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(yl.calc(c),Sl.calc(c),bl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new X().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uu(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function ld(i,t){const e=1-i;return e*e*t}function cd(i,t){return 2*(1-i)*i*t}function ud(i,t){return i*i*t}function ro(i,t,e,n){return ld(i,t)+cd(i,e)+ud(i,n)}function fd(i,t){const e=1-i;return e*e*e*t}function hd(i,t){const e=1-i;return 3*e*e*i*t}function dd(i,t){return 3*(1-i)*i*i*t}function pd(i,t){return i*i*i*t}function so(i,t,e,n,r){return fd(i,t)+hd(i,e)+dd(i,n)+pd(i,r)}class Cf extends yi{constructor(t=new St,e=new St,n=new St,r=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new St){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(so(t,r.x,s.x,o.x,a.x),so(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class md extends yi{constructor(t=new X,e=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new X){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(so(t,r.x,s.x,o.x,a.x),so(t,r.y,s.y,o.y,a.y),so(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rf extends yi{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gd extends yi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pf extends yi{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ro(t,r.x,s.x,o.x),ro(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Df extends yi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ro(t,r.x,s.x,o.x),ro(t,r.y,s.y,o.y),ro(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lf extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(uu(a,c.x,l.x,u.x,h.x),uu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new St().fromArray(r))}return this}}var ba=Object.freeze({__proto__:null,ArcCurve:ad,CatmullRomCurve3:uc,CubicBezierCurve:Cf,CubicBezierCurve3:md,EllipseCurve:lc,LineCurve:Rf,LineCurve3:gd,QuadraticBezierCurve:Pf,QuadraticBezierCurve3:Df,SplineCurve:Lf});class xd extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new ba[r.type]().fromJSON(r))}return this}}class fu extends xd{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Rf(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Pf(this.currentPoint.clone(),new St(t,e),new St(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Cf(this.currentPoint.clone(),new St(t,e),new St(n,r),new St(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Lf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new lc(t,e,n,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class If extends fu{constructor(t){super(t),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new fu().fromJSON(r))}return this}}function _d(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Ff(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=bd(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,h=c;for(let f=e;f<r;f+=e){const m=i[f],p=i[f+1];m<a&&(a=m),p<c&&(c=p),m>u&&(u=m),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return co(s,o,e,a,c,l,0),o}function Ff(i,t,e,n,r){let s;if(r===Fd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=hu(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=hu(o/n|0,i[o],i[o+1],s);return s&&Es(s,s.next)&&(fo(s),s=s.next),s}function Lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Es(e,e.next)||Re(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Cd(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Md(i,n,r,s):vd(i)){t.push(c.i,i.i,l.i),fo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=yd(Lr(i),t),co(i,t,e,n,r,s,2)):o===2&&Sd(i,t,e,n,r,s):co(Lr(i),t,e,n,r,s,1);break}}}function vd(i){const t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),m=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=m&&Zs(r,a,s,c,o,l,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Md(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Re(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,m=Math.min(a,c,l),p=Math.min(u,h,f),x=Math.max(a,c,l),d=Math.max(u,h,f),g=Hl(m,p,t,e,n),v=Hl(x,d,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=d&&y!==r&&y!==o&&Zs(a,u,c,h,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=x&&_.y>=p&&_.y<=d&&_!==r&&_!==o&&Zs(a,u,c,h,l,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=d&&y!==r&&y!==o&&Zs(a,u,c,h,l,f,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=p&&_.y<=d&&_!==r&&_!==o&&Zs(a,u,c,h,l,f,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function yd(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Es(n,r)&&Nf(n,e,e.next,r)&&uo(n,r)&&uo(r,n)&&(t.push(n.i,e.i,r.i),fo(e),fo(e.next),e=i=r),e=e.next}while(e!==i);return Lr(e)}function Sd(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dd(o,a)){let c=Of(o,a);o=Lr(o,o.next),c=Lr(c,c.next),co(o,t,e,n,r,s,0),co(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function bd(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Ff(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Pd(l))}r.sort(Ed);for(let s=0;s<r.length;s++)e=wd(r[s],e);return e}function Ed(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function wd(i,t){const e=Td(i,t);if(!e)return t;const n=Of(e,i);return Lr(n,n.next),Lr(e,e.next)}function Td(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(Es(i,e))return e;do{if(Es(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Uf(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const h=Math.abs(r-e.y)/(n-e.x);uo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Ad(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Ad(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function Cd(i,t,e,n){let r=i;do r.z===0&&(r.z=Hl(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Rd(r)}function Rd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Hl(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Uf(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Zs(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Uf(i,t,e,n,r,s,o,a)}function Dd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ld(i,t)&&(uo(i,t)&&uo(t,i)&&Id(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||Es(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Es(i,t){return i.x===t.x&&i.y===t.y}function Nf(i,t,e,n){const r=qo(Re(i,t,e)),s=qo(Re(i,t,n)),o=qo(Re(e,n,i)),a=qo(Re(e,n,t));return!!(r!==s&&o!==a||r===0&&Xo(i,e,t)||s===0&&Xo(i,n,t)||o===0&&Xo(e,i,n)||a===0&&Xo(e,t,n))}function Xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qo(i){return i>0?1:i<0?-1:0}function Ld(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function uo(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function Id(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Of(i,t){const e=Wl(i.i,i.x,i.y),n=Wl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function hu(i,t,e,n){const r=Wl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Ud{static triangulate(t,e,n=2){return _d(t,e,n)}}class cs{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return cs.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];du(t),pu(n,t);let o=t.length;e.forEach(du);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,pu(n,e[c]);const a=Ud.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function du(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fc extends re{constructor(t=new If([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Nd;let y,_=!1,w,A,C,M;if(g){y=g.getSpacedPoints(u),_=!0,f=!1;const j=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,j),A=new X,C=new X,M=new X}f||(d=0,m=0,p=0,x=0);const E=a.extractPoints(l);let z=E.shape;const R=E.holes;if(!cs.isClockWise(z)){z=z.reverse();for(let j=0,nt=R.length;j<nt;j++){const at=R[j];cs.isClockWise(at)&&(R[j]=at.reverse())}}function D(j){const at=10000000000000001e-36;let ft=j[0];for(let U=1;U<=j.length;U++){const vt=U%j.length,xt=j[vt],wt=xt.x-ft.x,H=xt.y-ft.y,b=wt*wt+H*H,S=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(ft.x),Math.abs(ft.y)),O=at*S*S;if(b<=O){j.splice(vt,1),U--;continue}ft=xt}}D(z),R.forEach(D);const V=R.length,q=z;for(let j=0;j<V;j++){const nt=R[j];z=z.concat(nt)}function I(j,nt,at){return nt||se("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(nt,at)}const F=z.length;function et(j,nt,at){let ft,U,vt;const xt=j.x-nt.x,wt=j.y-nt.y,H=at.x-j.x,b=at.y-j.y,S=xt*xt+wt*wt,O=xt*b-wt*H;if(Math.abs(O)>Number.EPSILON){const Q=Math.sqrt(S),dt=Math.sqrt(H*H+b*b),lt=nt.x-wt/Q,bt=nt.y+xt/Q,_t=at.x-b/dt,Dt=at.y+H/dt,Lt=((_t-lt)*b-(Dt-bt)*H)/(xt*b-wt*H);ft=lt+xt*Lt-j.x,U=bt+wt*Lt-j.y;const gt=ft*ft+U*U;if(gt<=2)return new St(ft,U);vt=Math.sqrt(gt/2)}else{let Q=!1;xt>Number.EPSILON?H>Number.EPSILON&&(Q=!0):xt<-Number.EPSILON?H<-Number.EPSILON&&(Q=!0):Math.sign(wt)===Math.sign(b)&&(Q=!0),Q?(ft=-wt,U=xt,vt=Math.sqrt(S)):(ft=xt,U=wt,vt=Math.sqrt(S/2))}return new St(ft/vt,U/vt)}const W=[];for(let j=0,nt=q.length,at=nt-1,ft=j+1;j<nt;j++,at++,ft++)at===nt&&(at=0),ft===nt&&(ft=0),W[j]=et(q[j],q[at],q[ft]);const Z=[];let J,B=W.concat();for(let j=0,nt=V;j<nt;j++){const at=R[j];J=[];for(let ft=0,U=at.length,vt=U-1,xt=ft+1;ft<U;ft++,vt++,xt++)vt===U&&(vt=0),xt===U&&(xt=0),J[ft]=et(at[ft],at[vt],at[xt]);Z.push(J),B=B.concat(J)}let L;if(d===0)L=cs.triangulateShape(q,R);else{const j=[],nt=[];for(let at=0;at<d;at++){const ft=at/d,U=m*Math.cos(ft*Math.PI/2),vt=p*Math.sin(ft*Math.PI/2)+x;for(let xt=0,wt=q.length;xt<wt;xt++){const H=I(q[xt],W[xt],vt);it(H.x,H.y,-U),ft===0&&j.push(H)}for(let xt=0,wt=V;xt<wt;xt++){const H=R[xt];J=Z[xt];const b=[];for(let S=0,O=H.length;S<O;S++){const Q=I(H[S],J[S],vt);it(Q.x,Q.y,-U),ft===0&&b.push(Q)}ft===0&&nt.push(b)}}L=cs.triangulateShape(j,nt)}const G=L.length,$=p+x;for(let j=0;j<F;j++){const nt=f?I(z[j],B[j],$):z[j];_?(C.copy(w.normals[0]).multiplyScalar(nt.x),A.copy(w.binormals[0]).multiplyScalar(nt.y),M.copy(y[0]).add(C).add(A),it(M.x,M.y,M.z)):it(nt.x,nt.y,0)}for(let j=1;j<=u;j++)for(let nt=0;nt<F;nt++){const at=f?I(z[nt],B[nt],$):z[nt];_?(C.copy(w.normals[j]).multiplyScalar(at.x),A.copy(w.binormals[j]).multiplyScalar(at.y),M.copy(y[j]).add(C).add(A),it(M.x,M.y,M.z)):it(at.x,at.y,h/u*j)}for(let j=d-1;j>=0;j--){const nt=j/d,at=m*Math.cos(nt*Math.PI/2),ft=p*Math.sin(nt*Math.PI/2)+x;for(let U=0,vt=q.length;U<vt;U++){const xt=I(q[U],W[U],ft);it(xt.x,xt.y,h+at)}for(let U=0,vt=R.length;U<vt;U++){const xt=R[U];J=Z[U];for(let wt=0,H=xt.length;wt<H;wt++){const b=I(xt[wt],J[wt],ft);_?it(b.x,b.y+y[u-1].y,y[u-1].x+at):it(b.x,b.y,h+at)}}}T(),N();function T(){const j=r.length/3;if(f){let nt=0,at=F*nt;for(let ft=0;ft<G;ft++){const U=L[ft];ct(U[2]+at,U[1]+at,U[0]+at)}nt=u+d*2,at=F*nt;for(let ft=0;ft<G;ft++){const U=L[ft];ct(U[0]+at,U[1]+at,U[2]+at)}}else{for(let nt=0;nt<G;nt++){const at=L[nt];ct(at[2],at[1],at[0])}for(let nt=0;nt<G;nt++){const at=L[nt];ct(at[0]+F*u,at[1]+F*u,at[2]+F*u)}}n.addGroup(j,r.length/3-j,0)}function N(){const j=r.length/3;let nt=0;Y(q,nt),nt+=q.length;for(let at=0,ft=R.length;at<ft;at++){const U=R[at];Y(U,nt),nt+=U.length}n.addGroup(j,r.length/3-j,1)}function Y(j,nt){let at=j.length;for(;--at>=0;){const ft=at;let U=at-1;U<0&&(U=j.length-1);for(let vt=0,xt=u+d*2;vt<xt;vt++){const wt=F*vt,H=F*(vt+1),b=nt+ft+wt,S=nt+U+wt,O=nt+U+H,Q=nt+ft+H;rt(b,S,O,Q)}}}function it(j,nt,at){c.push(j),c.push(nt),c.push(at)}function ct(j,nt,at){K(j),K(nt),K(at);const ft=r.length/3,U=v.generateTopUV(n,r,ft-3,ft-2,ft-1);ot(U[0]),ot(U[1]),ot(U[2])}function rt(j,nt,at,ft){K(j),K(nt),K(ft),K(nt),K(at),K(ft);const U=r.length/3,vt=v.generateSideWallUV(n,r,U-6,U-3,U-2,U-1);ot(vt[0]),ot(vt[1]),ot(vt[3]),ot(vt[1]),ot(vt[2]),ot(vt[3])}function K(j){r.push(c[j*3+0]),r.push(c[j*3+1]),r.push(c[j*3+2])}function ot(j){s.push(j.x),s.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Od(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new ba[r.type]().fromJSON(r)),new fc(n,t.options)}}const Nd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new St(s,o),new St(a,c),new St(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[r*3],m=t[r*3+1],p=t[r*3+2],x=t[s*3],d=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new St(o,1-c),new St(l,1-h),new St(f,1-p),new St(x,1-g)]:[new St(a,1-c),new St(u,1-h),new St(m,1-p),new St(d,1-g)]}};function Od(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vn extends go{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vn(t.radius,t.detail)}}class Pn extends go{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pn(t.radius,t.detail)}}class si extends re{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=t/a,f=e/c,m=[],p=[],x=[],d=[];for(let g=0;g<u;g++){const v=g*f-o;for(let y=0;y<l;y++){const _=y*h-s;p.push(_,-v,0),x.push(0,0,1),d.push(y/a),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){const y=v+l*g,_=v+l*(g+1),w=v+1+l*(g+1),A=v+1+l*g;m.push(y,_,A),m.push(_,w,A)}this.setIndex(m),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}class ke extends re{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new X,f=new X,m=[],p=[],x=[],d=[];for(let g=0;g<=n;g++){const v=[],y=g/n;let _=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const A=w/e;h.x=-t*Math.cos(r+A*s)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(r+A*s)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(A+_,1-y),v.push(l++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const y=u[g][v+1],_=u[g][v],w=u[g+1][v],A=u[g+1][v+1];(g!==0||o>0)&&m.push(y,_,A),(g!==n-1||c<Math.PI)&&m.push(_,w,A)}this.setIndex(m),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ke(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ha extends re{constructor(t=new Df(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new X,c=new X,l=new St;let u=new X;const h=[],f=[],m=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function x(){for(let y=0;y<e;y++)d(y);d(s===!1?e:0),v(),g()}function d(y){u=t.getPointAt(y/e,u);const _=o.normals[y],w=o.binormals[y];for(let A=0;A<=r;A++){const C=A/r*Math.PI*2,M=Math.sin(C),E=-Math.cos(C);c.x=E*_.x+M*w.x,c.y=E*_.y+M*w.y,c.z=E*_.z+M*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=e;y++)for(let _=1;_<=r;_++){const w=(r+1)*(y-1)+(_-1),A=(r+1)*y+(_-1),C=(r+1)*y+_,M=(r+1)*(y-1)+_;p.push(w,A,M),p.push(A,C,M)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=r;_++)l.x=y/e,l.y=_/r,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ha(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function ws(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function on(i){const t={};for(let e=0;e<i.length;e++){const n=ws(i[e]);for(const r in n)t[r]=n[r]}return t}function Bd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const zd={clone:ws,merge:on};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fn extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vd extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class we extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zf extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hd extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wd extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class hc extends ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Gf extends hc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const El=new le,mu=new X,gu=new X;class kf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(mu),gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gu),e.updateMatrixWorld(),El.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===2001||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yo=new X,$o=new cr,ai=new X;class Vf extends ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,$o,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,$o,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Yo,$o,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,$o,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new X,xu=new St,_u=new St;class cn extends Vf{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,xu,_u),e.subVectors(_u,xu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(no*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Xd extends kf{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class vs extends hc{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Xd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Wa extends Vf{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qd extends kf{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yd extends hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ue.DEFAULT_UP),this.updateMatrix(),this.target=new ue,this.shadow=new qd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Kr=-90,Qr=1;class $d extends ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(Kr,Qr,t,e);r.layers=this.layers,this.add(r);const s=new cn(Kr,Qr,t,e);s.layers=this.layers,this.add(s);const o=new cn(Kr,Qr,t,e);o.layers=this.layers,this.add(o);const a=new cn(Kr,Qr,t,e);a.layers=this.layers,this.add(a);const c=new cn(Kr,Qr,t,e);c.layers=this.layers,this.add(c);const l=new cn(Kr,Qr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Zd extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const vu=new le;class jd{constructor(t,e,n=0,r=1/0){this.ray=new za(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(t,e=!0,n=[]){return Xl(t,this,n,e),n.sort(Mu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Xl(t[r],this,n,e);return n.sort(Mu),n}}function Mu(i,t){return i.distance-t.distance}function Xl(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Xl(s[o],t,e,!0)}}function yu(i,t,e,n){const r=Jd(n);switch(e){case 1021:return i*t;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jd(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Hf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Kd(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((m,p)=>m.start-p.start);let f=0;for(let m=1;m<h.length;m++){const p=h[f],x=h[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,p=h.length;m<p;m++){const x=h[m];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ep=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wp=`uniform bool receiveShadow;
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
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,Jp=`uniform sampler2D dfgLUT;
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
}`,Kp=`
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O0=`float getShadowMask() {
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
}`,B0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,wm=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Qd,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:rp,aomap_fragment:sp,aomap_pars_fragment:op,batching_pars_vertex:ap,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:up,bsdfs:fp,iridescence_fragment:hp,bumpmap_pars_fragment:dp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:xp,color_fragment:_p,color_pars_fragment:vp,color_pars_vertex:Mp,color_vertex:yp,common:Sp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Ep,displacementmap_pars_vertex:wp,displacementmap_vertex:Tp,emissivemap_fragment:Ap,emissivemap_pars_fragment:Cp,colorspace_fragment:Rp,colorspace_pars_fragment:Pp,envmap_fragment:Dp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Ip,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Xp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Op,fog_fragment:Bp,fog_pars_fragment:zp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:kp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Wp,lights_toon_fragment:qp,lights_toon_pars_fragment:Yp,lights_phong_fragment:$p,lights_phong_pars_fragment:Zp,lights_physical_fragment:jp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Kp,lights_fragment_maps:Qp,lights_fragment_end:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:r0,map_fragment:s0,map_pars_fragment:o0,map_particle_fragment:a0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:u0,morphinstance_vertex:f0,morphcolor_vertex:h0,morphnormal_vertex:d0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:_0,normal_pars_vertex:v0,normal_vertex:M0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:w0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:C0,project_vertex:R0,dithering_fragment:P0,dithering_pars_fragment:D0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:O0,skinbase_vertex:B0,skinning_pars_vertex:z0,skinning_vertex:G0,skinnormal_vertex:k0,specularmap_fragment:V0,specularmap_pars_fragment:H0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:$0,uv_pars_vertex:Z0,uv_vertex:j0,worldpos_vertex:J0,background_vert:K0,background_frag:Q0,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:nm,cube_frag:im,depth_vert:rm,depth_frag:sm,distance_vert:om,distance_frag:am,equirect_vert:lm,equirect_frag:cm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:hm,meshbasic_frag:dm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:vm,meshphong_vert:Mm,meshphong_frag:ym,meshphysical_vert:Sm,meshphysical_frag:bm,meshtoon_vert:Em,meshtoon_frag:wm,points_vert:Tm,points_frag:Am,shadow_vert:Cm,shadow_frag:Rm,sprite_vert:Pm,sprite_frag:Dm},At={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},pi={basic:{uniforms:on([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:on([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:on([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:on([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:on([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Pt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:on([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:on([At.points,At.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:on([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:on([At.common,At.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:on([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:on([At.sprite,At.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:on([At.common,At.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:on([At.lights,At.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};pi.physical={uniforms:on([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Zo={r:0,b:0,g:0},_r=new ri,Lm=new le;function Im(i,t,e,n,r,s){const o=new Pt(0);let a=r===!0?0:1,c,l,u=null,h=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const _=v.backgroundBlurriness>0;y=t.get(y,_)}return y}function p(v){let y=!1;const _=m(v);_===null?d(o,a):_&&_.isColor&&(d(_,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){const _=m(y);_&&(_.isCubeTexture||_.mapping===306)?(l===void 0&&(l=new Zt(new un(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ws(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),_r.copy(y.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(_r)),l.material.toneMapped=ae.getTransfer(_.colorSpace)!==de,(u!==_||h!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Zt(new si(2,2),new fn({name:"BackgroundMaterial",uniforms:ws(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ae.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function d(v,y){v.getRGB(Zo,Bf(i)),e.buffers.color.setClear(Zo.r,Zo.g,Zo.b,y,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,d(o,a)},render:p,addToRenderList:x,dispose:g}}function Fm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(R,k,D,V,q){let I=!1;const F=h(R,V,D,k);s!==F&&(s=F,l(s.object)),I=m(R,V,D,q),I&&p(R,V,D,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,_(R,k,D,V),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,k,D,V){const q=V.wireframe===!0;let I=n[k.id];I===void 0&&(I={},n[k.id]=I);const F=R.isInstancedMesh===!0?R.id:0;let et=I[F];et===void 0&&(et={},I[F]=et);let W=et[D.id];W===void 0&&(W={},et[D.id]=W);let Z=W[q];return Z===void 0&&(Z=f(c()),W[q]=Z),Z}function f(R){const k=[],D=[],V=[];for(let q=0;q<e;q++)k[q]=0,D[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:V,object:R,attributes:{},index:null}}function m(R,k,D,V){const q=s.attributes,I=k.attributes;let F=0;const et=D.getAttributes();for(const W in et)if(et[W].location>=0){const J=q[W];let B=I[W];if(B===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),J===void 0||J.attribute!==B||B&&J.data!==B.data)return!0;F++}return s.attributesNum!==F||s.index!==V}function p(R,k,D,V){const q={},I=k.attributes;let F=0;const et=D.getAttributes();for(const W in et)if(et[W].location>=0){let J=I[W];J===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));const B={};B.attribute=J,J&&J.data&&(B.data=J.data),q[W]=B,F++}s.attributes=q,s.attributesNum=F,s.index=V}function x(){const R=s.newAttributes;for(let k=0,D=R.length;k<D;k++)R[k]=0}function d(R){g(R,0)}function g(R,k){const D=s.newAttributes,V=s.enabledAttributes,q=s.attributeDivisors;D[R]=1,V[R]===0&&(i.enableVertexAttribArray(R),V[R]=1),q[R]!==k&&(i.vertexAttribDivisor(R,k),q[R]=k)}function v(){const R=s.newAttributes,k=s.enabledAttributes;for(let D=0,V=k.length;D<V;D++)k[D]!==R[D]&&(i.disableVertexAttribArray(D),k[D]=0)}function y(R,k,D,V,q,I,F){F===!0?i.vertexAttribIPointer(R,k,D,q,I):i.vertexAttribPointer(R,k,D,V,q,I)}function _(R,k,D,V){x();const q=V.attributes,I=D.getAttributes(),F=k.defaultAttributeValues;for(const et in I){const W=I[et];if(W.location>=0){let Z=q[et];if(Z===void 0&&(et==="instanceMatrix"&&R.instanceMatrix&&(Z=R.instanceMatrix),et==="instanceColor"&&R.instanceColor&&(Z=R.instanceColor)),Z!==void 0){const J=Z.normalized,B=Z.itemSize,L=t.get(Z);if(L===void 0)continue;const G=L.buffer,$=L.type,T=L.bytesPerElement,N=$===i.INT||$===i.UNSIGNED_INT||Z.gpuType===1013;if(Z.isInterleavedBufferAttribute){const Y=Z.data,it=Y.stride,ct=Z.offset;if(Y.isInstancedInterleavedBuffer){for(let rt=0;rt<W.locationSize;rt++)g(W.location+rt,Y.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<W.locationSize;rt++)d(W.location+rt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let rt=0;rt<W.locationSize;rt++)y(W.location+rt,B/W.locationSize,$,J,it*T,(ct+B/W.locationSize*rt)*T,N)}else{if(Z.isInstancedBufferAttribute){for(let Y=0;Y<W.locationSize;Y++)g(W.location+Y,Z.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Y=0;Y<W.locationSize;Y++)d(W.location+Y);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Y=0;Y<W.locationSize;Y++)y(W.location+Y,B/W.locationSize,$,J,B*T,B/W.locationSize*Y*T,N)}}else if(F!==void 0){const J=F[et];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(W.location,J);break;case 3:i.vertexAttrib3fv(W.location,J);break;case 4:i.vertexAttrib4fv(W.location,J);break;default:i.vertexAttrib1fv(W.location,J)}}}}v()}function w(){E();for(const R in n){const k=n[R];for(const D in k){const V=k[D];for(const q in V){const I=V[q];for(const F in I)u(I[F].object),delete I[F];delete V[q]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;const k=n[R.id];for(const D in k){const V=k[D];for(const q in V){const I=V[q];for(const F in I)u(I[F].object),delete I[F];delete V[q]}}delete n[R.id]}function C(R){for(const k in n){const D=n[k];for(const V in D){const q=D[V];if(q[R.id]===void 0)continue;const I=q[R.id];for(const F in I)u(I[F].object),delete I[F];delete q[R.id]}}}function M(R){for(const k in n){const D=n[k],V=R.isInstancedMesh===!0?R.id:0,q=D[V];if(q!==void 0){for(const I in q){const F=q[I];for(const et in F)u(F[et].object),delete F[et];delete q[I]}delete D[V],Object.keys(D).length===0&&delete n[k]}}}function E(){z(),o=!0,s!==r&&(s=r,l(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:z,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function Um(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let m=0;for(let p=0;p<h;p++)m+=u[p];e.update(m,n,1)}function c(l,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];e.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Nm(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==1023&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const M=C===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==1009&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!M)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&($t("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:w,samples:A}}function Om(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new $i,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||r;return r=f,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const p=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,g=i.get(h);if(!r||p===null||p.length===0||s&&!d)s?u(null):l();else{const v=s?0:n,y=v*4;let _=g.clippingState||null;c.value=_,_=u(p,f,y,m);for(let w=0;w!==y;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,m,p){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=c.value,p!==!0||d===null){const g=m+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<g)&&(d=new Float32Array(g));for(let y=0,_=m;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(d,_),d[_+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}const er=4,Su=[.125,.215,.35,.446,.526,.582],Dr=20,Bm=256,ks=new Wa,bu=new Pt;let wl=null,Tl=0,Al=0,Cl=!1;const zm=new X;class Eu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=zm}=s;wl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,Tl,Al),this._renderer.xr.enabled=Cl,t.scissorTest=!1,ts(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Ss,depthBuffer:!1},r=wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Gm(s)),this._blurMaterial=Vm(s,t,e),this._ggxMaterial=km(s,t,e)}return r}_compileMaterial(t){const e=new Zt(new re,t);this._renderer.compile(e,ks)}_sceneToCubeUV(t,e,n,r,s){const c=new cn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(bu),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zt(new un,new Ze({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,d=x.material;let g=!1;const v=t.background;v?v.isColor&&(d.color.copy(v),t.background=null,g=!0):(d.color.copy(bu),g=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));const w=this._cubeSize;ts(r,_*w,y>2?w:0,w,w),h.setRenderTarget(r),g&&h.render(x,c),h.render(t,c)}h.toneMapping=m,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tu());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;ts(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ks)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),f=0+l*1.25,m=h*f,{_lodMax:p}=this,x=this._sizeLods[n],d=3*x*(n>p-er?n-p+er:0),g=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=m,c.mipInt.value=p-e,ts(s,d,g,3*x,2*x),r.setRenderTarget(s),r.render(a,ks),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=p-n,ts(t,d,g,3*x,2*x),r.setRenderTarget(t),r.render(a,ks)}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&se("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[r];h.material=l;const f=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Dr-1),x=s/p,d=isFinite(s)?1+Math.floor(u*x):Dr;d>Dr&&$t(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Dr}`);const g=[];let v=0;for(let C=0;C<Dr;++C){const M=C/x,E=Math.exp(-M*M/2);g.push(E),C===0?v+=E:C<d&&(v+=2*E)}for(let C=0;C<g.length;C++)g[C]=g[C]/v;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;const _=this._sizeLods[r],w=3*_*(r>y-er?r-y+er:0),A=4*(this._cubeSize-_);ts(e,w,A,3*_,2*_),c.setRenderTarget(e),c.render(h,ks)}}function Gm(i){const t=[],e=[],n=[];let r=i;const s=i-er+1+Su.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-er?c=Su[o-i+er-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,p=6,x=3,d=2,g=1,v=new Float32Array(x*p*m),y=new Float32Array(d*p*m),_=new Float32Array(g*p*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,M=A>2?0:-1,E=[C,M,0,C+2/3,M,0,C+2/3,M+1,0,C,M,0,C+2/3,M+1,0,C,M+1,0];v.set(E,x*p*A),y.set(f,d*p*A);const z=[A,A,A,A,A,A];_.set(z,g*p*A)}const w=new re;w.setAttribute("position",new Pe(v,x)),w.setAttribute("uv",new Pe(y,d)),w.setAttribute("faceIndex",new Pe(_,g)),n.push(new Zt(w,null)),r>er&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function wu(i,t,e){const n=new Hn(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ts(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function km(i,t,e){return new fn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bm,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vm(i,t,e){const n=new Float32Array(Dr),r=new X(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tu(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Au(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Xa(){return`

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
	`}class Wf extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Tf(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new un(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new Zt(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new $d(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}function Hm(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===303||m===304)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Wf(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){const m=f.mapping,p=m===303||m===304,x=m===301||m===302;if(p||x){let d=e.get(f);const g=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Eu(i)),d=p?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Eu(i)),d=p?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function a(f,m){return m===303?f.mapping=301:m===304&&(f.mapping=302),f}function c(f){let m=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&m++;return m===p}function l(f){const m=f.target;m.removeEventListener("dispose",l);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(f){const m=f.target;m.removeEventListener("dispose",u);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Wm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&va("WebGLRenderer: "+n+" extension not supported."),r}}}function Xm(i,t,e,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function l(h){const f=[],m=h.index,p=h.attributes.position;let x=0;if(p===void 0)return;if(m!==null){const v=m.array;x=m.version;for(let y=0,_=v.length;y<_;y+=3){const w=v[y+0],A=v[y+1],C=v[y+2];f.push(w,A,A,C,C,w)}}else{const v=p.array;x=p.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const w=y+0,A=y+1,C=y+2;f.push(w,A,A,C,C,w)}}const d=new(p.count>=65535?Sf:yf)(f,1);d.version=x;const g=s.get(h);g&&t.remove(g),s.set(h,d)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function qm(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,s,f*o),e.update(m,n,1)}function l(f,m,p){p!==0&&(i.drawElementsInstanced(n,m,s,f*o,p),e.update(m,n,p))}function u(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,p);let d=0;for(let g=0;g<p;g++)d+=m[g];e.update(d,n,1)}function h(f,m,p,x){if(p===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f.length;g++)l(f[g]/o,m[g],x[g]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,x,0,p);let g=0;for(let v=0;v<p;v++)g+=m[v]*x[v];e.update(g,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ym(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:se("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function $m(i,t,e){const n=new WeakMap,r=new Fe;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let z=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",z)};var m=z;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),d===!0&&(_=3);let w=a.attributes.position.count*_,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const C=new Float32Array(w*A*4*h),M=new vf(C,w,A,h);M.type=1015,M.needsUpdate=!0;const E=_*4;for(let R=0;R<h;R++){const k=g[R],D=v[R],V=y[R],q=w*A*4*R;for(let I=0;I<k.count;I++){const F=I*E;p===!0&&(r.fromBufferAttribute(k,I),C[q+F+0]=r.x,C[q+F+1]=r.y,C[q+F+2]=r.z,C[q+F+3]=0),x===!0&&(r.fromBufferAttribute(D,I),C[q+F+4]=r.x,C[q+F+5]=r.y,C[q+F+6]=r.z,C[q+F+7]=0),d===!0&&(r.fromBufferAttribute(V,I),C[q+F+8]=r.x,C[q+F+9]=r.y,C[q+F+10]=r.z,C[q+F+11]=V.itemSize===4?r.w:1)}}f={count:h,texture:M,size:new St(w,A)},n.set(a,f),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let d=0;d<l.length;d++)p+=l[d];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Zm(i,t,e,n,r){let s=new WeakMap;function o(l){const u=r.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return f}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const jm={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Jm(i,t,e,n,r){const s=new Hn(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),o=new Hn(t,e,{type:1016,depthBuffer:!1,stencilBuffer:!1}),a=new re;a.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const c=new Vd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Zt(a,c),u=new Wa(-1,1,1,-1,0,1);let h=null,f=null,m=!1,p,x=null,d=[],g=!1;this.setSize=function(v,y){s.setSize(v,y),o.setSize(v,y);for(let _=0;_<d.length;_++){const w=d[_];w.setSize&&w.setSize(v,y)}},this.setEffects=function(v){d=v,g=d.length>0&&d[0].isRenderPass===!0;const y=s.width,_=s.height;for(let w=0;w<d.length;w++){const A=d[w];A.setSize&&A.setSize(y,_)}},this.begin=function(v,y){if(m||v.toneMapping===0&&d.length===0)return!1;if(x=y,y!==null){const _=y.width,w=y.height;(s.width!==_||s.height!==w)&&this.setSize(_,w)}return g===!1&&v.setRenderTarget(s),p=v.toneMapping,v.toneMapping=0,!0},this.hasRenderPass=function(){return g},this.end=function(v,y){v.toneMapping=p,m=!0;let _=s,w=o;for(let A=0;A<d.length;A++){const C=d[A];if(C.enabled!==!1&&(C.render(v,w,_,y),C.needsSwap!==!1)){const M=_;_=w,w=M}}if(h!==v.outputColorSpace||f!==v.toneMapping){h=v.outputColorSpace,f=v.toneMapping,c.defines={},ae.getTransfer(h)===de&&(c.defines.SRGB_TRANSFER="");const A=jm[f];A&&(c.defines[A]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(x),v.render(l,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}const Xf=new nn,ql=new bs(1,1),qf=new vf,Yf=new zh,$f=new Tf,Cu=[],Ru=[],Pu=new Float32Array(16),Du=new Float32Array(9),Lu=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Cu[r];if(s===void 0&&(s=new Float32Array(r),Cu[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qa(i,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),We(e,n)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Du.set(n),i.uniformMatrix3fv(this.addr,!1,Du),We(e,n)}}function rg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),We(e,n)}}function sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function dg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=e.isReversedDepthBuffer()?518:515,s=ql):s=Xf,e.setTexture2D(t||s,r)}function pg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Yf,r)}function mg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||$f,r)}function gg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||qf,r)}function xg(i){switch(i){case 5126:return Km;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return rg;case 5124:case 35670:return sg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return ug;case 36295:return fg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function _g(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function Mg(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function yg(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function Sg(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bg(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Eg(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wg(i,t){i.uniform1iv(this.addr,t)}function Tg(i,t){i.uniform2iv(this.addr,t)}function Ag(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Rg(i,t){i.uniform1uiv(this.addr,t)}function Pg(i,t){i.uniform2uiv(this.addr,t)}function Dg(i,t){i.uniform3uiv(this.addr,t)}function Lg(i,t){i.uniform4uiv(this.addr,t)}function Ig(i,t,e){const n=this.cache,r=t.length,s=qa(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=ql:o=Xf;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Fg(i,t,e){const n=this.cache,r=t.length,s=qa(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Yf,s[o])}function Ug(i,t,e){const n=this.cache,r=t.length,s=qa(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||$f,s[o])}function Ng(i,t,e){const n=this.cache,r=t.length,s=qa(e,r);He(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||qf,s[o])}function Og(i){switch(i){case 5126:return _g;case 35664:return vg;case 35665:return Mg;case 35666:return yg;case 35674:return Sg;case 35675:return bg;case 35676:return Eg;case 5124:case 35670:return wg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Pg;case 36295:return Dg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}}class zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}}class Gg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Rl=/(\w+)(\])?(\[|\.)?/g;function Iu(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){const n=i.name,r=n.length;for(Rl.lastIndex=0;;){const s=Rl.exec(n),o=Rl.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Iu(e,l===void 0?new Bg(a,i,t):new zg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Gg(a),Iu(e,h)),e=h}}}class oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);kg(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Fu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vg=37297;let Hg=0;function Wg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Uu=new Qt;function Xg(i){ae._getMatrix(Uu,ae.workingColorSpace,i);const t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ga:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Wg(i.getShaderSource(t),a)}else return s}function qg(i,t){const e=Xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Yg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function $g(i,t){const e=Yg[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jo=new X;function Zg(){ae.getLuminanceCoefficients(jo);const i=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Jg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function js(i){return i!==""}function Ou(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(Qg,e1)}const t1=new Map;function e1(i,t){let e=te[t];if(e===void 0){const n=t1.get(t);if(n!==void 0)e=te[n],$t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yl(e)}const n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(i){return i.replace(n1,i1)}function i1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const r1={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function s1(i){return r1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const o1={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function a1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":o1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const l1={302:"ENVMAP_MODE_REFRACTION"};function c1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const u1={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function f1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u1[i.combine]||"ENVMAP_BLENDING_NONE"}function h1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=s1(e),l=a1(e),u=c1(e),h=f1(e),f=h1(e),m=jg(e),p=Jg(s),x=r.createProgram();let d,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(js).join(`
`),d.length>0&&(d+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(js).join(`
`),g.length>0&&(g+=`
`)):(d=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),g=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?te.tonemapping_pars_fragment:"",e.toneMapping!==0?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),o=Yl(o),o=Ou(o,e),o=Bu(o,e),a=Yl(a),a=Ou(a,e),a=Bu(a,e),o=zu(o),a=zu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,g=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=v+d+o,_=v+g+a,w=Fu(r,r.VERTEX_SHADER,y),A=Fu(r,r.FRAGMENT_SHADER,_);r.attachShader(x,w),r.attachShader(x,A),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){const k=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(A)||"",q=k.trim(),I=D.trim(),F=V.trim();let et=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,A);else{const Z=Nu(r,w,"vertex"),J=Nu(r,A,"fragment");se("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+q+`
`+Z+`
`+J)}else q!==""?$t("WebGLProgram: Program Info Log:",q):(I===""||F==="")&&(W=!1);W&&(R.diagnostics={runnable:et,programLog:q,vertexShader:{log:I,prefix:d},fragmentShader:{log:F,prefix:g}})}r.deleteShader(w),r.deleteShader(A),M=new oa(r,x),E=Kg(r,x)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(x,Vg)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}let p1=0;class m1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new g1(t),e.set(t,n)),n}}class g1{constructor(t){this.id=p1++,this.code=t,this.usedTimes=0}}function x1(i,t,e,n,r,s){const o=new ic,a=new m1,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,E,z,R,k){const D=R.fog,V=k.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,I=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,F=t.get(M.envMap||q,I),et=F&&F.mapping===306?F.image.height:null,W=m[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&$t("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,J=Z!==void 0?Z.length:0;let B=0;V.morphAttributes.position!==void 0&&(B=1),V.morphAttributes.normal!==void 0&&(B=2),V.morphAttributes.color!==void 0&&(B=3);let L,G,$,T;if(W){const he=pi[W];L=he.vertexShader,G=he.fragmentShader}else L=M.vertexShader,G=M.fragmentShader,a.update(M),$=a.getVertexShaderID(M),T=a.getFragmentShaderID(M);const N=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),it=k.isInstancedMesh===!0,ct=k.isBatchedMesh===!0,rt=!!M.map,K=!!M.matcap,ot=!!F,j=!!M.aoMap,nt=!!M.lightMap,at=!!M.bumpMap,ft=!!M.normalMap,U=!!M.displacementMap,vt=!!M.emissiveMap,xt=!!M.metalnessMap,wt=!!M.roughnessMap,H=M.anisotropy>0,b=M.clearcoat>0,S=M.dispersion>0,O=M.iridescence>0,Q=M.sheen>0,dt=M.transmission>0,lt=H&&!!M.anisotropyMap,bt=b&&!!M.clearcoatMap,_t=b&&!!M.clearcoatNormalMap,Dt=b&&!!M.clearcoatRoughnessMap,Lt=O&&!!M.iridescenceMap,gt=O&&!!M.iridescenceThicknessMap,yt=Q&&!!M.sheenColorMap,Bt=Q&&!!M.sheenRoughnessMap,kt=!!M.specularMap,Ft=!!M.specularColorMap,ee=!!M.specularIntensityMap,tt=dt&&!!M.transmissionMap,Tt=dt&&!!M.thicknessMap,Et=!!M.gradientMap,Nt=!!M.alphaMap,Mt=M.alphaTest>0,mt=!!M.alphaHash,Gt=!!M.extensions;let Jt=0;M.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const Se={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:L,fragmentShader:G,defines:M.defines,customVertexShaderID:$,customFragmentShaderID:T,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ct,batchingColor:ct&&k._colorsTexture!==null,instancing:it,instancingColor:it&&k.instanceColor!==null,instancingMorph:it&&k.morphTexture!==null,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ss,alphaToCoverage:!!M.alphaToCoverage,map:rt,matcap:K,envMap:ot,envMapMode:ot&&F.mapping,envMapCubeUVHeight:et,aoMap:j,lightMap:nt,bumpMap:at,normalMap:ft,displacementMap:U,emissiveMap:vt,normalMapObjectSpace:ft&&M.normalMapType===1,normalMapTangentSpace:ft&&M.normalMapType===0,metalnessMap:xt,roughnessMap:wt,anisotropy:H,anisotropyMap:lt,clearcoat:b,clearcoatMap:bt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Dt,dispersion:S,iridescence:O,iridescenceMap:Lt,iridescenceThicknessMap:gt,sheen:Q,sheenColorMap:yt,sheenRoughnessMap:Bt,specularMap:kt,specularColorMap:Ft,specularIntensityMap:ee,transmission:dt,transmissionMap:tt,thicknessMap:Tt,gradientMap:Et,opaque:M.transparent===!1&&M.blending===1&&M.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Mt,alphaHash:mt,combine:M.combine,mapUv:rt&&p(M.map.channel),aoMapUv:j&&p(M.aoMap.channel),lightMapUv:nt&&p(M.lightMap.channel),bumpMapUv:at&&p(M.bumpMap.channel),normalMapUv:ft&&p(M.normalMap.channel),displacementMapUv:U&&p(M.displacementMap.channel),emissiveMapUv:vt&&p(M.emissiveMap.channel),metalnessMapUv:xt&&p(M.metalnessMap.channel),roughnessMapUv:wt&&p(M.roughnessMap.channel),anisotropyMapUv:lt&&p(M.anisotropyMap.channel),clearcoatMapUv:bt&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:_t&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&p(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&p(M.sheenRoughnessMap.channel),specularMapUv:kt&&p(M.specularMap.channel),specularColorMapUv:Ft&&p(M.specularColorMap.channel),specularIntensityMapUv:ee&&p(M.specularIntensityMap.channel),transmissionMapUv:tt&&p(M.transmissionMap.channel),thicknessMapUv:Tt&&p(M.thicknessMap.channel),alphaMapUv:Nt&&p(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ft||H),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(rt||Nt),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||V.attributes.normal===void 0&&ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Y,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:B,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:rt&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===de,decodeVideoTextureEmissive:vt&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===de,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Gt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&M.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function d(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const z in M.defines)E.push(z),E.push(M.defines[z]);return M.isRawShaderMaterial===!1&&(g(E,M),v(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function g(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const E=m[M.type];let z;if(E){const R=pi[E];z=zd.clone(R.uniforms)}else z=M.uniforms;return z}function _(M,E){let z=u.get(E);return z!==void 0?++z.usedTimes:(z=new d1(i,E,M,r),l.push(z),u.set(E,z)),z}function w(M){if(--M.usedTimes===0){const E=l.indexOf(M);l[E]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function A(M){a.remove(M)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:C}}function _1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function v1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vu(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,p,x,d,g){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:m,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:g},i[t]=v):(v.id=f.id,v.object=f,v.geometry=m,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=d,v.group=g),t++,v}function c(f,m,p,x,d,g){const v=a(f,m,p,x,d,g);p.transmission>0?n.push(v):p.transparent===!0?r.push(v):e.push(v)}function l(f,m,p,x,d,g){const v=a(f,m,p,x,d,g);p.transmission>0?n.unshift(v):p.transparent===!0?r.unshift(v):e.unshift(v)}function u(f,m){e.length>1&&e.sort(f||v1),n.length>1&&n.sort(m||ku),r.length>1&&r.sort(m||ku)}function h(){for(let f=t,m=i.length;f<m;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function M1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Vu,i.set(n,[o])):r>=s.length?(o=new Vu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function y1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Pt};break;case"SpotLight":e={position:new X,direction:new X,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function S1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let b1=0;function E1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w1(i){const t=new y1,e=S1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);const r=new X,s=new le,o=new le;function a(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,p=0,x=0,d=0,g=0,v=0,y=0,_=0,w=0,A=0,C=0;l.sort(E1);for(let E=0,z=l.length;E<z;E++){const R=l[E],k=R.color,D=R.intensity,V=R.distance;let q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===1030?q=R.shadow.map.texture:q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=k.r*D,h+=k.g*D,f+=k.b*D;else if(R.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(R.sh.coefficients[I],D);C++}else if(R.isDirectionalLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const F=R.shadow,et=e.get(R);et.shadowIntensity=F.intensity,et.shadowBias=F.bias,et.shadowNormalBias=F.normalBias,et.shadowRadius=F.radius,et.shadowMapSize=F.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=R.shadow.matrix,v++}n.directional[m]=I,m++}else if(R.isSpotLight){const I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(k).multiplyScalar(D),I.distance=V,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,n.spot[x]=I;const F=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,F.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=F.matrix,R.castShadow){const et=e.get(R);et.shadowIntensity=F.intensity,et.shadowBias=F.bias,et.shadowNormalBias=F.normalBias,et.shadowRadius=F.radius,et.shadowMapSize=F.mapSize,n.spotShadow[x]=et,n.spotShadowMap[x]=q,_++}x++}else if(R.isRectAreaLight){const I=t.get(R);I.color.copy(k).multiplyScalar(D),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),n.rectArea[d]=I,d++}else if(R.isPointLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){const F=R.shadow,et=e.get(R);et.shadowIntensity=F.intensity,et.shadowBias=F.bias,et.shadowNormalBias=F.normalBias,et.shadowRadius=F.radius,et.shadowMapSize=F.mapSize,et.shadowCameraNear=F.camera.near,et.shadowCameraFar=F.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=R.shadow.matrix,y++}n.point[p]=I,p++}else if(R.isHemisphereLight){const I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(D),I.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[g]=I,g++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const M=n.hash;(M.directionalLength!==m||M.pointLength!==p||M.spotLength!==x||M.rectAreaLength!==d||M.hemiLength!==g||M.numDirectionalShadows!==v||M.numPointShadows!==y||M.numSpotShadows!==_||M.numSpotMaps!==w||M.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=d,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,M.directionalLength=m,M.pointLength=p,M.spotLength=x,M.rectAreaLength=d,M.hemiLength=g,M.numDirectionalShadows=v,M.numPointShadows=y,M.numSpotShadows=_,M.numSpotMaps=w,M.numLightProbes=C,n.version=b1++)}function c(l,u){let h=0,f=0,m=0,p=0,x=0;const d=u.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){const y=l[g];if(y.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),h++}else if(y.isSpotLight){const _=n.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(d),x++}}}return{setup:a,setupView:c,state:n}}function Hu(i){const t=new w1(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function T1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Hu(i),t.set(r,[a])):s>=o.length?(a=new Hu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
}`,R1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],P1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Wu=new le,Vs=new X,Pl=new X;function D1(i,t,e){let n=new Ga;const r=new St,s=new St,o=new Fe,a=new Hd,c=new Wd,l={},u=e.maxTextureSize,h={0:1,1:0,2:2},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:A1,fragmentShader:C1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const p=new re;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Zt(p,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;this.render=function(A,C,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===2&&($t("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const E=i.getRenderTarget(),z=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(0),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const D=g!==this.type;D&&C.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=A.length;V<q;V++){const I=A[V],F=I.shadow;if(F===void 0){$t("WebGLShadowMap:",I,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const et=F.getFrameExtents();r.multiply(et),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/et.x),r.x=s.x*et.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/et.y),r.y=s.y*et.y,F.mapSize.y=s.y));const W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===3){if(I.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Hn(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),F.map.texture.name=I.name+".shadowMap",F.map.depthTexture=new bs(r.x,r.y,1015),F.map.depthTexture.name=I.name+".shadowMapDepth",F.map.depthTexture.format=1026,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=1003,F.map.depthTexture.magFilter=1003}else I.isPointLight?(F.map=new Wf(r.x),F.map.depthTexture=new od(r.x,1014)):(F.map=new Hn(r.x,r.y),F.map.depthTexture=new bs(r.x,r.y,1014)),F.map.depthTexture.name=I.name+".shadowMap",F.map.depthTexture.format=1026,this.type===1?(F.map.depthTexture.compareFunction=W?518:515,F.map.depthTexture.minFilter=1006,F.map.depthTexture.magFilter=1006):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=1003,F.map.depthTexture.magFilter=1003);F.camera.updateProjectionMatrix()}const Z=F.map.isWebGLCubeRenderTarget?6:1;for(let J=0;J<Z;J++){if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,J),i.clear();else{J===0&&(i.setRenderTarget(F.map),i.clear());const B=F.getViewport(J);o.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),k.viewport(o)}if(I.isPointLight){const B=F.camera,L=F.matrix,G=I.distance||B.far;G!==B.far&&(B.far=G,B.updateProjectionMatrix()),Vs.setFromMatrixPosition(I.matrixWorld),B.position.copy(Vs),Pl.copy(B.position),Pl.add(R1[J]),B.up.copy(P1[J]),B.lookAt(Pl),B.updateMatrixWorld(),L.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Wu.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Wu,B.coordinateSystem,B.reversedDepth)}else F.updateMatrices(I);n=F.getFrustum(),_(C,M,F.camera,I,this.type)}F.isPointLightShadow!==!0&&this.type===3&&v(F,M),F.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(E,z,R)};function v(A,C){const M=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hn(r.x,r.y,{format:1030,type:1016})),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,M,f,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,M,m,x,null)}function y(A,C,M,E){let z=null;const R=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)z=R;else if(z=M.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const k=z.uuid,D=C.uuid;let V=l[k];V===void 0&&(V={},l[k]=V);let q=V[D];q===void 0&&(q=z.clone(),V[D]=q,C.addEventListener("dispose",w)),z=q}if(z.visible=C.visible,z.wireframe=C.wireframe,E===3?z.side=C.shadowSide!==null?C.shadowSide:C.side:z.side=C.shadowSide!==null?C.shadowSide:h[C.side],z.alphaMap=C.alphaMap,z.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,z.map=C.map,z.clipShadows=C.clipShadows,z.clippingPlanes=C.clippingPlanes,z.clipIntersection=C.clipIntersection,z.displacementMap=C.displacementMap,z.displacementScale=C.displacementScale,z.displacementBias=C.displacementBias,z.wireframeLinewidth=C.wireframeLinewidth,z.linewidth=C.linewidth,M.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const k=i.properties.get(z);k.light=M}return z}function _(A,C,M,E,z){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);const D=t.update(A),V=A.material;if(Array.isArray(V)){const q=D.groups;for(let I=0,F=q.length;I<F;I++){const et=q[I],W=V[et.materialIndex];if(W&&W.visible){const Z=y(A,W,E,z);A.onBeforeShadow(i,A,C,M,D,Z,et),i.renderBufferDirect(M,null,D,Z,A,et),A.onAfterShadow(i,A,C,M,D,Z,et)}}}else if(V.visible){const q=y(A,V,E,z);A.onBeforeShadow(i,A,C,M,D,q,null),i.renderBufferDirect(M,null,D,q,A,null),A.onAfterShadow(i,A,C,M,D,q,null)}}const k=A.children;for(let D=0,V=k.length;D<V;D++)_(k[D],C,M,E,z)}function w(A){A.target.removeEventListener("dispose",w);for(const M in l){const E=l[M],z=A.target.uuid;z in E&&(E[z].dispose(),delete E[z])}}}function L1(i,t){function e(){let tt=!1;const Tt=new Fe;let Et=null;const Nt=new Fe(0,0,0,0);return{setMask:function(Mt){Et!==Mt&&!tt&&(i.colorMask(Mt,Mt,Mt,Mt),Et=Mt)},setLocked:function(Mt){tt=Mt},setClear:function(Mt,mt,Gt,Jt,Se){Se===!0&&(Mt*=Jt,mt*=Jt,Gt*=Jt),Tt.set(Mt,mt,Gt,Jt),Nt.equals(Tt)===!1&&(i.clearColor(Mt,mt,Gt,Jt),Nt.copy(Tt))},reset:function(){tt=!1,Et=null,Nt.set(-1,0,0,0)}}}function n(){let tt=!1,Tt=!1,Et=null,Nt=null,Mt=null;return{setReversed:function(mt){if(Tt!==mt){const Gt=t.get("EXT_clip_control");mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),Tt=mt;const Jt=Mt;Mt=null,this.setClear(Jt)}},getReversed:function(){return Tt},setTest:function(mt){mt?N(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(mt){Et!==mt&&!tt&&(i.depthMask(mt),Et=mt)},setFunc:function(mt){if(Tt&&(mt=xh[mt]),Nt!==mt){switch(mt){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=mt}},setLocked:function(mt){tt=mt},setClear:function(mt){Mt!==mt&&(Mt=mt,Tt&&(mt=1-mt),i.clearDepth(mt))},reset:function(){tt=!1,Et=null,Nt=null,Mt=null,Tt=!1}}}function r(){let tt=!1,Tt=null,Et=null,Nt=null,Mt=null,mt=null,Gt=null,Jt=null,Se=null;return{setTest:function(he){tt||(he?N(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(he){Tt!==he&&!tt&&(i.stencilMask(he),Tt=he)},setFunc:function(he,Si,bi){(Et!==he||Nt!==Si||Mt!==bi)&&(i.stencilFunc(he,Si,bi),Et=he,Nt=Si,Mt=bi)},setOp:function(he,Si,bi){(mt!==he||Gt!==Si||Jt!==bi)&&(i.stencilOp(he,Si,bi),mt=he,Gt=Si,Jt=bi)},setLocked:function(he){tt=he},setClear:function(he){Se!==he&&(i.clearStencil(he),Se=he)},reset:function(){tt=!1,Tt=null,Et=null,Nt=null,Mt=null,mt=null,Gt=null,Jt=null,Se=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,m=[],p=null,x=!1,d=null,g=null,v=null,y=null,_=null,w=null,A=null,C=new Pt(0,0,0),M=0,E=!1,z=null,R=null,k=null,D=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,F=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(et)[1]),I=F>=1):et.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),I=F>=2);let W=null,Z={};const J=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),L=new Fe().fromArray(J),G=new Fe().fromArray(B);function $(tt,Tt,Et,Nt){const Mt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(tt,mt),i.texParameteri(tt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(tt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Et;Gt++)tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(Tt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return mt}const T={};T[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),T[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),T[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),T[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(3),at(!1),ft(1),N(i.CULL_FACE),j(0);function N(tt){u[tt]!==!0&&(i.enable(tt),u[tt]=!0)}function Y(tt){u[tt]!==!1&&(i.disable(tt),u[tt]=!1)}function it(tt,Tt){return h[tt]!==Tt?(i.bindFramebuffer(tt,Tt),h[tt]=Tt,tt===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Tt),tt===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function ct(tt,Tt){let Et=m,Nt=!1;if(tt){Et=f.get(Tt),Et===void 0&&(Et=[],f.set(Tt,Et));const Mt=tt.textures;if(Et.length!==Mt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Gt=Mt.length;mt<Gt;mt++)Et[mt]=i.COLOR_ATTACHMENT0+mt;Et.length=Mt.length,Nt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(Et)}function rt(tt){return p!==tt?(i.useProgram(tt),p=tt,!0):!1}const K={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};K[103]=i.MIN,K[104]=i.MAX;const ot={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function j(tt,Tt,Et,Nt,Mt,mt,Gt,Jt,Se,he){if(tt===0){x===!0&&(Y(i.BLEND),x=!1);return}if(x===!1&&(N(i.BLEND),x=!0),tt!==5){if(tt!==d||he!==E){if((g!==100||_!==100)&&(i.blendEquation(i.FUNC_ADD),g=100,_=100),he)switch(tt){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",tt);break}else switch(tt){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",tt);break}v=null,y=null,w=null,A=null,C.set(0,0,0),M=0,d=tt,E=he}return}Mt=Mt||Tt,mt=mt||Et,Gt=Gt||Nt,(Tt!==g||Mt!==_)&&(i.blendEquationSeparate(K[Tt],K[Mt]),g=Tt,_=Mt),(Et!==v||Nt!==y||mt!==w||Gt!==A)&&(i.blendFuncSeparate(ot[Et],ot[Nt],ot[mt],ot[Gt]),v=Et,y=Nt,w=mt,A=Gt),(Jt.equals(C)===!1||Se!==M)&&(i.blendColor(Jt.r,Jt.g,Jt.b,Se),C.copy(Jt),M=Se),d=tt,E=!1}function nt(tt,Tt){tt.side===2?Y(i.CULL_FACE):N(i.CULL_FACE);let Et=tt.side===1;Tt&&(Et=!Et),at(Et),tt.blending===1&&tt.transparent===!1?j(0):j(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),s.setMask(tt.colorWrite);const Nt=tt.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),vt(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(tt){z!==tt&&(tt?i.frontFace(i.CW):i.frontFace(i.CCW),z=tt)}function ft(tt){tt!==0?(N(i.CULL_FACE),tt!==R&&(tt===1?i.cullFace(i.BACK):tt===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),R=tt}function U(tt){tt!==k&&(I&&i.lineWidth(tt),k=tt)}function vt(tt,Tt,Et){tt?(N(i.POLYGON_OFFSET_FILL),(D!==Tt||V!==Et)&&(D=Tt,V=Et,o.getReversed()&&(Tt=-Tt),i.polygonOffset(Tt,Et))):Y(i.POLYGON_OFFSET_FILL)}function xt(tt){tt?N(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function wt(tt){tt===void 0&&(tt=i.TEXTURE0+q-1),W!==tt&&(i.activeTexture(tt),W=tt)}function H(tt,Tt,Et){Et===void 0&&(W===null?Et=i.TEXTURE0+q-1:Et=W);let Nt=Z[Et];Nt===void 0&&(Nt={type:void 0,texture:void 0},Z[Et]=Nt),(Nt.type!==tt||Nt.texture!==Tt)&&(W!==Et&&(i.activeTexture(Et),W=Et),i.bindTexture(tt,Tt||T[tt]),Nt.type=tt,Nt.texture=Tt)}function b(){const tt=Z[W];tt!==void 0&&tt.type!==void 0&&(i.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(tt){se("WebGLState:",tt)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(tt){se("WebGLState:",tt)}}function Q(){try{i.texSubImage2D(...arguments)}catch(tt){se("WebGLState:",tt)}}function dt(){try{i.texSubImage3D(...arguments)}catch(tt){se("WebGLState:",tt)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(tt){se("WebGLState:",tt)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(tt){se("WebGLState:",tt)}}function _t(){try{i.texStorage2D(...arguments)}catch(tt){se("WebGLState:",tt)}}function Dt(){try{i.texStorage3D(...arguments)}catch(tt){se("WebGLState:",tt)}}function Lt(){try{i.texImage2D(...arguments)}catch(tt){se("WebGLState:",tt)}}function gt(){try{i.texImage3D(...arguments)}catch(tt){se("WebGLState:",tt)}}function yt(tt){L.equals(tt)===!1&&(i.scissor(tt.x,tt.y,tt.z,tt.w),L.copy(tt))}function Bt(tt){G.equals(tt)===!1&&(i.viewport(tt.x,tt.y,tt.z,tt.w),G.copy(tt))}function kt(tt,Tt){let Et=l.get(Tt);Et===void 0&&(Et=new WeakMap,l.set(Tt,Et));let Nt=Et.get(tt);Nt===void 0&&(Nt=i.getUniformBlockIndex(Tt,tt.name),Et.set(tt,Nt))}function Ft(tt,Tt){const Nt=l.get(Tt).get(tt);c.get(Tt)!==Nt&&(i.uniformBlockBinding(Tt,Nt,tt.__bindingPointIndex),c.set(Tt,Nt))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},W=null,Z={},h={},f=new WeakMap,m=[],p=null,x=!1,d=null,g=null,v=null,y=null,_=null,w=null,A=null,C=new Pt(0,0,0),M=0,E=!1,z=null,R=null,k=null,D=null,V=null,L.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:N,disable:Y,bindFramebuffer:it,drawBuffers:ct,useProgram:rt,setBlending:j,setMaterial:nt,setFlipSided:at,setCullFace:ft,setLineWidth:U,setPolygonOffset:vt,setScissorTest:xt,activeTexture:wt,bindTexture:H,unbindTexture:b,compressedTexImage2D:S,compressedTexImage3D:O,texImage2D:Lt,texImage3D:gt,updateUBOMapping:kt,uniformBlockBinding:Ft,texStorage2D:_t,texStorage3D:Dt,texSubImage2D:Q,texSubImage3D:dt,compressedTexSubImage2D:lt,compressedTexSubImage3D:bt,scissor:yt,viewport:Bt,reset:ee}}function I1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,S){return m?new OffscreenCanvas(b,S):xa("canvas")}function x(b,S,O){let Q=1;const dt=H(b);if((dt.width>O||dt.height>O)&&(Q=O/Math.max(dt.width,dt.height)),Q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const lt=Math.floor(Q*dt.width),bt=Math.floor(Q*dt.height);h===void 0&&(h=p(lt,bt));const _t=S?p(lt,bt):h;return _t.width=lt,_t.height=bt,_t.getContext("2d").drawImage(b,0,0,lt,bt),$t("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+lt+"x"+bt+")."),_t}else return"data"in b&&$t("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),b;return b}function d(b){return b.generateMipmaps}function g(b){i.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(b,S,O,Q,dt=!1){if(b!==null){if(i[b]!==void 0)return i[b];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let lt=S;if(S===i.RED&&(O===i.FLOAT&&(lt=i.R32F),O===i.HALF_FLOAT&&(lt=i.R16F),O===i.UNSIGNED_BYTE&&(lt=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(lt=i.R8UI),O===i.UNSIGNED_SHORT&&(lt=i.R16UI),O===i.UNSIGNED_INT&&(lt=i.R32UI),O===i.BYTE&&(lt=i.R8I),O===i.SHORT&&(lt=i.R16I),O===i.INT&&(lt=i.R32I)),S===i.RG&&(O===i.FLOAT&&(lt=i.RG32F),O===i.HALF_FLOAT&&(lt=i.RG16F),O===i.UNSIGNED_BYTE&&(lt=i.RG8)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(lt=i.RG8UI),O===i.UNSIGNED_SHORT&&(lt=i.RG16UI),O===i.UNSIGNED_INT&&(lt=i.RG32UI),O===i.BYTE&&(lt=i.RG8I),O===i.SHORT&&(lt=i.RG16I),O===i.INT&&(lt=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),O===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),O===i.UNSIGNED_INT&&(lt=i.RGB32UI),O===i.BYTE&&(lt=i.RGB8I),O===i.SHORT&&(lt=i.RGB16I),O===i.INT&&(lt=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),O===i.UNSIGNED_INT&&(lt=i.RGBA32UI),O===i.BYTE&&(lt=i.RGBA8I),O===i.SHORT&&(lt=i.RGBA16I),O===i.INT&&(lt=i.RGBA32I)),S===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),S===i.RGBA){const bt=dt?ga:ae.getTransfer(Q);O===i.FLOAT&&(lt=i.RGBA32F),O===i.HALF_FLOAT&&(lt=i.RGBA16F),O===i.UNSIGNED_BYTE&&(lt=bt===de?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(b,S){let O;return b?S===null||S===1014||S===1020?O=i.DEPTH24_STENCIL8:S===1015?O=i.DEPTH32F_STENCIL8:S===1012&&(O=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?O=i.DEPTH_COMPONENT24:S===1015?O=i.DEPTH_COMPONENT32F:S===1012&&(O=i.DEPTH_COMPONENT16),O}function w(b,S){return d(b)===!0||b.isFramebufferTexture&&b.minFilter!==1003&&b.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function A(b){const S=b.target;S.removeEventListener("dispose",A),M(S),S.isVideoTexture&&u.delete(S)}function C(b){const S=b.target;S.removeEventListener("dispose",C),z(S)}function M(b){const S=n.get(b);if(S.__webglInit===void 0)return;const O=b.source,Q=f.get(O);if(Q){const dt=Q[S.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&E(b),Object.keys(Q).length===0&&f.delete(O)}n.remove(b)}function E(b){const S=n.get(b);i.deleteTexture(S.__webglTexture);const O=b.source,Q=f.get(O);delete Q[S.__cacheKey],o.memory.textures--}function z(b){const S=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let dt=0;dt<S.__webglFramebuffer[Q].length;dt++)i.deleteFramebuffer(S.__webglFramebuffer[Q][dt]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=b.textures;for(let Q=0,dt=O.length;Q<dt;Q++){const lt=n.get(O[Q]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(O[Q])}n.remove(b)}let R=0;function k(){R=0}function D(){const b=R;return b>=r.maxTextures&&$t("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),R+=1,b}function V(b){const S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function q(b,S){const O=n.get(b);if(b.isVideoTexture&&xt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){const Q=b.image;if(Q===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{T(O,b,S);return}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function I(b,S){const O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){T(O,b,S);return}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function F(b,S){const O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){T(O,b,S);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function et(b,S){const O=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&O.__version!==b.version){N(O,b,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}const W={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},Z={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},J={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function B(b,S){if(S.type===1015&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,W[S.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,W[S.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,W[S.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Z[S.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Z[S.minFilter]),S.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,J[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003||S.minFilter!==1005&&S.minFilter!==1008||S.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function L(b,S){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",A));const Q=S.source;let dt=f.get(Q);dt===void 0&&(dt={},f.set(Q,dt));const lt=V(S);if(lt!==b.__cacheKey){dt[lt]===void 0&&(dt[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),dt[lt].usedTimes++;const bt=dt[b.__cacheKey];bt!==void 0&&(dt[b.__cacheKey].usedTimes--,bt.usedTimes===0&&E(S)),b.__cacheKey=lt,b.__webglTexture=dt[lt].texture}return O}function G(b,S,O){return Math.floor(Math.floor(b/O)/S)}function $(b,S,O,Q){const lt=b.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,O,Q,S.data);else{lt.sort((gt,yt)=>gt.start-yt.start);let bt=0;for(let gt=1;gt<lt.length;gt++){const yt=lt[bt],Bt=lt[gt],kt=yt.start+yt.count,Ft=G(Bt.start,S.width,4),ee=G(yt.start,S.width,4);Bt.start<=kt+1&&Ft===ee&&G(Bt.start+Bt.count-1,S.width,4)===Ft?yt.count=Math.max(yt.count,Bt.start+Bt.count-yt.start):(++bt,lt[bt]=Bt)}lt.length=bt+1;const _t=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let gt=0,yt=lt.length;gt<yt;gt++){const Bt=lt[gt],kt=Math.floor(Bt.start/4),Ft=Math.ceil(Bt.count/4),ee=kt%S.width,tt=Math.floor(kt/S.width),Tt=Ft,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(i.TEXTURE_2D,0,ee,tt,Tt,Et,O,Q,S.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_t),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function T(b,S,O){let Q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=i.TEXTURE_3D);const dt=L(b,S),lt=S.source;e.bindTexture(Q,b.__webglTexture,i.TEXTURE0+O);const bt=n.get(lt);if(lt.version!==bt.__version||dt===!0){e.activeTexture(i.TEXTURE0+O);const _t=ae.getPrimaries(ae.workingColorSpace),Dt=S.colorSpace===""?null:ae.getPrimaries(S.colorSpace),Lt=S.colorSpace===""||_t===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let gt=x(S.image,!1,r.maxTextureSize);gt=wt(S,gt);const yt=s.convert(S.format,S.colorSpace),Bt=s.convert(S.type);let kt=y(S.internalFormat,yt,Bt,S.colorSpace,S.isVideoTexture);B(Q,S);let Ft;const ee=S.mipmaps,tt=S.isVideoTexture!==!0,Tt=bt.__version===void 0||dt===!0,Et=lt.dataReady,Nt=w(S,gt);if(S.isDepthTexture)kt=_(S.format===1027,S.type),Tt&&(tt?e.texStorage2D(i.TEXTURE_2D,1,kt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,kt,gt.width,gt.height,0,yt,Bt,null));else if(S.isDataTexture)if(ee.length>0){tt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Nt,kt,ee[0].width,ee[0].height);for(let Mt=0,mt=ee.length;Mt<mt;Mt++)Ft=ee[Mt],tt?Et&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ft.width,Ft.height,yt,Bt,Ft.data):e.texImage2D(i.TEXTURE_2D,Mt,kt,Ft.width,Ft.height,0,yt,Bt,Ft.data);S.generateMipmaps=!1}else tt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Nt,kt,gt.width,gt.height),Et&&$(S,gt,yt,Bt)):e.texImage2D(i.TEXTURE_2D,0,kt,gt.width,gt.height,0,yt,Bt,gt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){tt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,kt,ee[0].width,ee[0].height,gt.depth);for(let Mt=0,mt=ee.length;Mt<mt;Mt++)if(Ft=ee[Mt],S.format!==1023)if(yt!==null)if(tt){if(Et)if(S.layerUpdates.size>0){const Gt=yu(Ft.width,Ft.height,S.format,S.type);for(const Jt of S.layerUpdates){const Se=Ft.data.subarray(Jt*Gt/Ft.data.BYTES_PER_ELEMENT,(Jt+1)*Gt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Jt,Ft.width,Ft.height,1,yt,Se)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Ft.width,Ft.height,gt.depth,yt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,kt,Ft.width,Ft.height,gt.depth,0,Ft.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Ft.width,Ft.height,gt.depth,yt,Bt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,kt,Ft.width,Ft.height,gt.depth,0,yt,Bt,Ft.data)}else{tt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Nt,kt,ee[0].width,ee[0].height);for(let Mt=0,mt=ee.length;Mt<mt;Mt++)Ft=ee[Mt],S.format!==1023?yt!==null?tt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,Ft.width,Ft.height,yt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,kt,Ft.width,Ft.height,0,Ft.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?Et&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ft.width,Ft.height,yt,Bt,Ft.data):e.texImage2D(i.TEXTURE_2D,Mt,kt,Ft.width,Ft.height,0,yt,Bt,Ft.data)}else if(S.isDataArrayTexture)if(tt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,kt,gt.width,gt.height,gt.depth),Et)if(S.layerUpdates.size>0){const Mt=yu(gt.width,gt.height,S.format,S.type);for(const mt of S.layerUpdates){const Gt=gt.data.subarray(mt*Mt/gt.data.BYTES_PER_ELEMENT,(mt+1)*Mt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,gt.width,gt.height,1,yt,Bt,Gt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,yt,Bt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,gt.width,gt.height,gt.depth,0,yt,Bt,gt.data);else if(S.isData3DTexture)tt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Nt,kt,gt.width,gt.height,gt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,yt,Bt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,gt.width,gt.height,gt.depth,0,yt,Bt,gt.data);else if(S.isFramebufferTexture){if(Tt)if(tt)e.texStorage2D(i.TEXTURE_2D,Nt,kt,gt.width,gt.height);else{let Mt=gt.width,mt=gt.height;for(let Gt=0;Gt<Nt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,kt,Mt,mt,0,yt,Bt,null),Mt>>=1,mt>>=1}}else if(ee.length>0){if(tt&&Tt){const Mt=H(ee[0]);e.texStorage2D(i.TEXTURE_2D,Nt,kt,Mt.width,Mt.height)}for(let Mt=0,mt=ee.length;Mt<mt;Mt++)Ft=ee[Mt],tt?Et&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,yt,Bt,Ft):e.texImage2D(i.TEXTURE_2D,Mt,kt,yt,Bt,Ft);S.generateMipmaps=!1}else if(tt){if(Tt){const Mt=H(gt);e.texStorage2D(i.TEXTURE_2D,Nt,kt,Mt.width,Mt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Bt,gt)}else e.texImage2D(i.TEXTURE_2D,0,kt,yt,Bt,gt);d(S)&&g(Q),bt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function N(b,S,O){if(S.image.length!==6)return;const Q=L(b,S),dt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);const lt=n.get(dt);if(dt.version!==lt.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);const bt=ae.getPrimaries(ae.workingColorSpace),_t=S.colorSpace===""?null:ae.getPrimaries(S.colorSpace),Dt=S.colorSpace===""||bt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,gt=S.image[0]&&S.image[0].isDataTexture,yt=[];for(let mt=0;mt<6;mt++)!Lt&&!gt?yt[mt]=x(S.image[mt],!0,r.maxCubemapSize):yt[mt]=gt?S.image[mt].image:S.image[mt],yt[mt]=wt(S,yt[mt]);const Bt=yt[0],kt=s.convert(S.format,S.colorSpace),Ft=s.convert(S.type),ee=y(S.internalFormat,kt,Ft,S.colorSpace),tt=S.isVideoTexture!==!0,Tt=lt.__version===void 0||Q===!0,Et=dt.dataReady;let Nt=w(S,Bt);B(i.TEXTURE_CUBE_MAP,S);let Mt;if(Lt){tt&&Tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ee,Bt.width,Bt.height);for(let mt=0;mt<6;mt++){Mt=yt[mt].mipmaps;for(let Gt=0;Gt<Mt.length;Gt++){const Jt=Mt[Gt];S.format!==1023?kt!==null?tt?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,0,0,Jt.width,Jt.height,kt,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,ee,Jt.width,Jt.height,0,Jt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,0,0,Jt.width,Jt.height,kt,Ft,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt,ee,Jt.width,Jt.height,0,kt,Ft,Jt.data)}}}else{if(Mt=S.mipmaps,tt&&Tt){Mt.length>0&&Nt++;const mt=H(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,ee,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(gt){tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,yt[mt].width,yt[mt].height,kt,Ft,yt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ee,yt[mt].width,yt[mt].height,0,kt,Ft,yt[mt].data);for(let Gt=0;Gt<Mt.length;Gt++){const Se=Mt[Gt].image[mt].image;tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,0,0,Se.width,Se.height,kt,Ft,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,ee,Se.width,Se.height,0,kt,Ft,Se.data)}}else{tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,kt,Ft,yt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ee,kt,Ft,yt[mt]);for(let Gt=0;Gt<Mt.length;Gt++){const Jt=Mt[Gt];tt?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,0,0,kt,Ft,Jt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Gt+1,ee,kt,Ft,Jt.image[mt])}}}d(S)&&g(i.TEXTURE_CUBE_MAP),lt.__version=dt.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function Y(b,S,O,Q,dt,lt){const bt=s.convert(O.format,O.colorSpace),_t=s.convert(O.type),Dt=y(O.internalFormat,bt,_t,O.colorSpace),Lt=n.get(S),gt=n.get(O);if(gt.__renderTarget=S,!Lt.__hasExternalTextures){const yt=Math.max(1,S.width>>lt),Bt=Math.max(1,S.height>>lt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,lt,Dt,yt,Bt,S.depth,0,bt,_t,null):e.texImage2D(dt,lt,Dt,yt,Bt,0,bt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,dt,gt.__webglTexture,0,U(S)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,dt,gt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(b,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),S.depthBuffer){const Q=S.depthTexture,dt=Q&&Q.isDepthTexture?Q.type:null,lt=_(S.stencilBuffer,dt),bt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(S),lt,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(S),lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,b)}else{const Q=S.textures;for(let dt=0;dt<Q.length;dt++){const lt=Q[dt],bt=s.convert(lt.format,lt.colorSpace),_t=s.convert(lt.type),Dt=y(lt.internalFormat,bt,_t,lt.colorSpace);vt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(S),Dt,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(S),Dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(b,S,O){const Q=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=n.get(S.depthTexture);if(dt.__renderTarget=S,(!dt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Q){if(dt.__webglInit===void 0&&(dt.__webglInit=!0,S.depthTexture.addEventListener("dispose",A)),dt.__webglTexture===void 0){dt.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),B(i.TEXTURE_CUBE_MAP,S.depthTexture);const Lt=s.convert(S.depthTexture.format),gt=s.convert(S.depthTexture.type);let yt;S.depthTexture.format===1026?yt=i.DEPTH_COMPONENT24:S.depthTexture.format===1027&&(yt=i.DEPTH24_STENCIL8);for(let Bt=0;Bt<6;Bt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,yt,S.width,S.height,0,Lt,gt,null)}}else q(S.depthTexture,0);const lt=dt.__webglTexture,bt=U(S),_t=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,Dt=S.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===1026)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,_t,lt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,_t,lt,0);else if(S.depthTexture.format===1027)vt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,_t,lt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,_t,lt,0);else throw new Error("Unknown depthTexture format")}function rt(b){const S=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){const Q=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){const dt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",dt)};Q.addEventListener("dispose",dt),S.__depthDisposeCallback=dt}S.__boundDepthTexture=Q}if(b.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let Q=0;Q<6;Q++)ct(S.__webglFramebuffer[Q],b,Q);else{const Q=b.texture.mipmaps;Q&&Q.length>0?ct(S.__webglFramebuffer[0],b,0):ct(S.__webglFramebuffer,b,0)}else if(O){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=i.createRenderbuffer(),it(S.__webglDepthbuffer[Q],b,!1);else{const dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,lt)}}else{const Q=b.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),it(S.__webglDepthbuffer,b,!1);else{const dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,lt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(b,S,O){const Q=n.get(b);S!==void 0&&Y(Q.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&rt(b)}function ot(b){const S=b.texture,O=n.get(b),Q=n.get(S);b.addEventListener("dispose",C);const dt=b.textures,lt=b.isWebGLCubeRenderTarget===!0,bt=dt.length>1;if(bt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=S.version,o.memory.textures++),lt){O.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[_t]=[];for(let Dt=0;Dt<S.mipmaps.length;Dt++)O.__webglFramebuffer[_t][Dt]=i.createFramebuffer()}else O.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let _t=0;_t<S.mipmaps.length;_t++)O.__webglFramebuffer[_t]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(bt)for(let _t=0,Dt=dt.length;_t<Dt;_t++){const Lt=n.get(dt[_t]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&vt(b)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let _t=0;_t<dt.length;_t++){const Dt=dt[_t];O.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[_t]);const Lt=s.convert(Dt.format,Dt.colorSpace),gt=s.convert(Dt.type),yt=y(Dt.internalFormat,Lt,gt,Dt.colorSpace,b.isXRRenderTarget===!0),Bt=U(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,yt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,O.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),it(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),B(i.TEXTURE_CUBE_MAP,S);for(let _t=0;_t<6;_t++)if(S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)Y(O.__webglFramebuffer[_t][Dt],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt);else Y(O.__webglFramebuffer[_t],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);d(S)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let _t=0,Dt=dt.length;_t<Dt;_t++){const Lt=dt[_t],gt=n.get(Lt);let yt=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(yt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,gt.__webglTexture),B(yt,Lt),Y(O.__webglFramebuffer,b,Lt,i.COLOR_ATTACHMENT0+_t,yt,0),d(Lt)&&g(yt)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(_t=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Q.__webglTexture),B(_t,S),S.mipmaps&&S.mipmaps.length>0)for(let Dt=0;Dt<S.mipmaps.length;Dt++)Y(O.__webglFramebuffer[Dt],b,S,i.COLOR_ATTACHMENT0,_t,Dt);else Y(O.__webglFramebuffer,b,S,i.COLOR_ATTACHMENT0,_t,0);d(S)&&g(_t),e.unbindTexture()}b.depthBuffer&&rt(b)}function j(b){const S=b.textures;for(let O=0,Q=S.length;O<Q;O++){const dt=S[O];if(d(dt)){const lt=v(b),bt=n.get(dt).__webglTexture;e.bindTexture(lt,bt),g(lt),e.unbindTexture()}}}const nt=[],at=[];function ft(b){if(b.samples>0){if(vt(b)===!1){const S=b.textures,O=b.width,Q=b.height;let dt=i.COLOR_BUFFER_BIT;const lt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(b),_t=S.length>1;if(_t)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const Dt=b.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Lt]);const gt=n.get(S[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,O,Q,0,0,O,Q,dt,i.NEAREST),c===!0&&(nt.length=0,at.length=0,nt.push(i.COLOR_ATTACHMENT0+Lt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(nt.push(lt),at.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,at)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Lt]);const gt=n.get(S[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const S=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function U(b){return Math.min(r.maxSamples,b.samples)}function vt(b){const S=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(b){const S=o.render.frame;u.get(b)!==S&&(u.set(b,S),b.update())}function wt(b,S){const O=b.colorSpace,Q=b.format,dt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Ss&&O!==""&&(ae.getTransfer(O)===de?(Q!==1023||dt!==1009)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",O)),S}function H(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=k,this.setTexture2D=q,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=et,this.rebindTextures=K,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=vt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function F1(i,t){function e(n,r=""){let s;const o=ae.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===de)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===de?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return s.COMPRESSED_R11_EAC;if(n===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return s.COMPRESSED_RG11_EAC;if(n===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===de?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===de?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const U1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N1=`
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

}`;class O1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Af(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new fn({vertexShader:U1,fragmentShader:N1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B1 extends Cs{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,p=null;const x=typeof XRWebGLBinding<"u",d=new O1,g={},v=e.getContextAttributes();let y=null,_=null;const w=[],A=[],C=new St;let M=null;const E=new cn;E.viewport=new Fe;const z=new cn;z.viewport=new Fe;const R=[E,z],k=new Zd;let D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let N=w[T];return N===void 0&&(N=new nl,w[T]=N),N.getTargetRaySpace()},this.getControllerGrip=function(T){let N=w[T];return N===void 0&&(N=new nl,w[T]=N),N.getGripSpace()},this.getHand=function(T){let N=w[T];return N===void 0&&(N=new nl,w[T]=N),N.getHandSpace()};function q(T){const N=A.indexOf(T.inputSource);if(N===-1)return;const Y=w[N];Y!==void 0&&(Y.update(T.inputSource,T.frame,l||o),Y.dispatchEvent({type:T.type,data:T.inputSource}))}function I(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",F);for(let T=0;T<w.length;T++){const N=A[T];N!==null&&(A[T]=null,w[T].disconnect(N))}D=null,V=null,d.reset();for(const T in g)delete g[T];t.setRenderTarget(y),m=null,f=null,h=null,r=null,_=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){s=T,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(T){l=T},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(T){if(r=T,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",I),r.addEventListener("inputsourceschange",F),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,it=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=v.stencil?1027:1026,it=v.stencil?1020:1014);const rt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(rt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Hn(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new bs(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,Y),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Hn(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),$.setContext(r),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function F(T){for(let N=0;N<T.removed.length;N++){const Y=T.removed[N],it=A.indexOf(Y);it>=0&&(A[it]=null,w[it].disconnect(Y))}for(let N=0;N<T.added.length;N++){const Y=T.added[N];let it=A.indexOf(Y);if(it===-1){for(let rt=0;rt<w.length;rt++)if(rt>=A.length){A.push(Y),it=rt;break}else if(A[rt]===null){A[rt]=Y,it=rt;break}if(it===-1)break}const ct=w[it];ct&&ct.connect(Y)}}const et=new X,W=new X;function Z(T,N,Y){et.setFromMatrixPosition(N.matrixWorld),W.setFromMatrixPosition(Y.matrixWorld);const it=et.distanceTo(W),ct=N.projectionMatrix.elements,rt=Y.projectionMatrix.elements,K=ct[14]/(ct[10]-1),ot=ct[14]/(ct[10]+1),j=(ct[9]+1)/ct[5],nt=(ct[9]-1)/ct[5],at=(ct[8]-1)/ct[0],ft=(rt[8]+1)/rt[0],U=K*at,vt=K*ft,xt=it/(-at+ft),wt=xt*-at;if(N.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(wt),T.translateZ(xt),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),ct[10]===-1)T.projectionMatrix.copy(N.projectionMatrix),T.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const H=K+xt,b=ot+xt,S=U-wt,O=vt+(it-wt),Q=j*ot/b*H,dt=nt*ot/b*H;T.projectionMatrix.makePerspective(S,O,Q,dt,H,b),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}}function J(T,N){N===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(N.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(r===null)return;let N=T.near,Y=T.far;d.texture!==null&&(d.depthNear>0&&(N=d.depthNear),d.depthFar>0&&(Y=d.depthFar)),k.near=z.near=E.near=N,k.far=z.far=E.far=Y,(D!==k.near||V!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),D=k.near,V=k.far),k.layers.mask=T.layers.mask|6,E.layers.mask=k.layers.mask&-5,z.layers.mask=k.layers.mask&-3;const it=T.parent,ct=k.cameras;J(k,it);for(let rt=0;rt<ct.length;rt++)J(ct[rt],it);ct.length===2?Z(k,E,z):k.projectionMatrix.copy(E.projectionMatrix),B(T,k,it)};function B(T,N,Y){Y===null?T.matrix.copy(N.matrixWorld):(T.matrix.copy(Y.matrixWorld),T.matrix.invert(),T.matrix.multiply(N.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(N.projectionMatrix),T.projectionMatrixInverse.copy(N.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=lo*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(T){c=T,f!==null&&(f.fixedFoveation=T),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=T)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(T){return g[T]};let L=null;function G(T,N){if(u=N.getViewerPose(l||o),p=N,u!==null){const Y=u.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let it=!1;Y.length!==k.cameras.length&&(k.cameras.length=0,it=!0);for(let ot=0;ot<Y.length;ot++){const j=Y[ot];let nt=null;if(m!==null)nt=m.getViewport(j);else{const ft=h.getViewSubImage(f,j);nt=ft.viewport,ot===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let at=R[ot];at===void 0&&(at=new cn,at.layers.enable(ot),at.viewport=new Fe,R[ot]=at),at.matrix.fromArray(j.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(j.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(nt.x,nt.y,nt.width,nt.height),ot===0&&(k.matrix.copy(at.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),it===!0&&k.cameras.push(at)}const ct=r.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const ot=h.getDepthInformation(Y[0]);ot&&ot.isValid&&ot.texture&&d.init(ot,r.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let ot=0;ot<Y.length;ot++){const j=Y[ot].camera;if(j){let nt=g[j];nt||(nt=new Af,g[j]=nt);const at=h.getCameraImage(j);nt.sourceTexture=at}}}}for(let Y=0;Y<w.length;Y++){const it=A[Y],ct=w[Y];it!==null&&ct!==void 0&&ct.update(it,N,l||o)}L&&L(T,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),p=null}const $=new Hf;$.setAnimationLoop(G),this.setAnimationLoop=function(T){L=T},this.dispose=function(){}}}const vr=new ri,z1=new le;function G1(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Bf(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function r(d,g,v,y,_){g.isMeshBasicMaterial?s(d,g):g.isMeshLambertMaterial?(s(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(d,g),h(d,g)):g.isMeshPhongMaterial?(s(d,g),u(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(d,g),f(d,g),g.isMeshPhysicalMaterial&&m(d,g,_)):g.isMeshMatcapMaterial?(s(d,g),p(d,g)):g.isMeshDepthMaterial?s(d,g):g.isMeshDistanceMaterial?(s(d,g),x(d,g)):g.isMeshNormalMaterial?s(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?c(d,g,v,y):g.isSpriteMaterial?l(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===1&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===1&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);const v=t.get(g),y=v.envMap,_=v.envMapRotation;y&&(d.envMap.value=y,vr.copy(_),vr.x*=-1,vr.y*=-1,vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),d.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(vr)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,v,y){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*v,d.scale.value=y*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function l(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function u(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function h(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function f(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,v){d.ior.value=g.ior,g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===1&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){const v=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function k1(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=r[v.id];_===void 0&&(p(v),_=u(v),r[v.id]=_,v.addEventListener("dispose",d));const w=y.program;n.updateUBOMapping(v,w);const A=t.render.frame;s[v.id]!==A&&(f(v),s[v.id]=A)}function u(v){const y=h();v.__bindingPointIndex=y;const _=i.createBuffer(),w=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return se("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const y=r[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,C=_.length;A<C;A++){const M=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,z=M.length;E<z;E++){const R=M[E];if(m(R,A,E,w)===!0){const k=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let q=0;q<D.length;q++){const I=D[q],F=x(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,k+V,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,V),V+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,y,_,w){const A=v.value,C=y+"_"+_;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{const M=w[C];if(typeof A=="number"||typeof A=="boolean"){if(M!==A)return w[C]=A,!0}else if(M.equals(A)===!1)return M.copy(A),!0}return!1}function p(v){const y=v.uniforms;let _=0;const w=16;for(let C=0,M=y.length;C<M;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let z=0,R=E.length;z<R;z++){const k=E[z],D=Array.isArray(k.value)?k.value:[k.value];for(let V=0,q=D.length;V<q;V++){const I=D[V],F=x(I),et=_%w,W=et%F.boundary,Z=et+W;_+=W,Z!==0&&w-Z<F.storage&&(_+=w-Z),k.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=F.storage}}}const A=_%w;return A>0&&(_+=w-A),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$t("WebGLRenderer: Unsupported uniform value type.",v),y}function d(v){const y=v.target;y.removeEventListener("dispose",d);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function g(){for(const v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:g}}const V1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let li=null;function H1(){return li===null&&(li=new Rs(V1,16,16,1030,1016),li.name="DFG_LUT",li.minFilter=1006,li.magFilter=1006,li.wrapS=1001,li.wrapT=1001,li.generateMipmaps=!1,li.needsUpdate=!0),li}class W1{constructor(t={}){const{canvas:e=mh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:m=1009}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=m,d=new Set([1033,1031,1029]),g=new Set([1009,1014,1012,1020,1017,1018]),v=new Uint32Array(4),y=new Int32Array(4);let _=null,w=null;const A=[],C=[];let M=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let z=!1;this._outputColorSpace=Cn;let R=0,k=0,D=null,V=-1,q=null;const I=new Fe,F=new Fe;let et=null;const W=new Pt(0);let Z=0,J=e.width,B=e.height,L=1,G=null,$=null;const T=new Fe(0,0,J,B),N=new Fe(0,0,J,B);let Y=!1;const it=new Ga;let ct=!1,rt=!1;const K=new le,ot=new X,j=new Fe,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function ft(){return D===null?L:1}let U=n;function vt(P,st){return e.getContext(P,st)}try{const P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r183"),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Se,!1),U===null){const st="webgl2";if(U=vt(st,P),U===null)throw vt(st)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw se("WebGLRenderer: "+P.message),P}let xt,wt,H,b,S,O,Q,dt,lt,bt,_t,Dt,Lt,gt,yt,Bt,kt,Ft,ee,tt,Tt,Et,Nt;function Mt(){xt=new Wm(U),xt.init(),Tt=new F1(U,xt),wt=new Nm(U,xt,t,Tt),H=new L1(U,xt),wt.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),b=new Ym(U),S=new _1,O=new I1(U,xt,H,S,wt,Tt,b),Q=new Hm(E),dt=new Kd(U),Et=new Fm(U,dt),lt=new Xm(U,dt,b,Et),bt=new Zm(U,lt,dt,Et,b),Ft=new $m(U,wt,O),yt=new Om(S),_t=new x1(E,Q,xt,wt,Et,yt),Dt=new G1(E,S),Lt=new M1,gt=new T1(xt),kt=new Im(E,Q,H,bt,p,c),Bt=new D1(E,bt,wt),Nt=new k1(U,b,wt,H),ee=new Um(U,xt,b),tt=new qm(U,xt,b),b.programs=_t.programs,E.capabilities=wt,E.extensions=xt,E.properties=S,E.renderLists=Lt,E.shadowMap=Bt,E.state=H,E.info=b}Mt(),x!==1009&&(M=new Jm(x,e.width,e.height,r,s));const mt=new B1(E,U);this.xr=mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=xt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=xt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(P){P!==void 0&&(L=P,this.setSize(J,B,!1))},this.getSize=function(P){return P.set(J,B)},this.setSize=function(P,st,pt=!0){if(mt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}J=P,B=st,e.width=Math.floor(P*L),e.height=Math.floor(st*L),pt===!0&&(e.style.width=P+"px",e.style.height=st+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,P,st)},this.getDrawingBufferSize=function(P){return P.set(J*L,B*L).floor()},this.setDrawingBufferSize=function(P,st,pt){J=P,B=st,L=pt,e.width=Math.floor(P*pt),e.height=Math.floor(st*pt),this.setViewport(0,0,P,st)},this.setEffects=function(P){if(x===1009){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let st=0;st<P.length;st++)if(P[st].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(T)},this.setViewport=function(P,st,pt,ht){P.isVector4?T.set(P.x,P.y,P.z,P.w):T.set(P,st,pt,ht),H.viewport(I.copy(T).multiplyScalar(L).round())},this.getScissor=function(P){return P.copy(N)},this.setScissor=function(P,st,pt,ht){P.isVector4?N.set(P.x,P.y,P.z,P.w):N.set(P,st,pt,ht),H.scissor(F.copy(N).multiplyScalar(L).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(P){H.setScissorTest(Y=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(P=!0,st=!0,pt=!0){let ht=0;if(P){let ut=!1;if(D!==null){const Ct=D.texture.format;ut=d.has(Ct)}if(ut){const Ct=D.texture.type,Ut=g.has(Ct),Rt=kt.getClearColor(),Vt=kt.getClearAlpha(),Xt=Rt.r,Kt=Rt.g,ne=Rt.b;Ut?(v[0]=Xt,v[1]=Kt,v[2]=ne,v[3]=Vt,U.clearBufferuiv(U.COLOR,0,v)):(y[0]=Xt,y[1]=Kt,y[2]=ne,y[3]=Vt,U.clearBufferiv(U.COLOR,0,y))}else ht|=U.COLOR_BUFFER_BIT}st&&(ht|=U.DEPTH_BUFFER_BIT),pt&&(ht|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&U.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Se,!1),kt.dispose(),Lt.dispose(),gt.dispose(),S.dispose(),Q.dispose(),bt.dispose(),Et.dispose(),Nt.dispose(),_t.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Cc),mt.removeEventListener("sessionend",Rc),hr.stop()};function Gt(P){P.preventDefault(),_a("WebGLRenderer: Context Lost."),z=!0}function Jt(){_a("WebGLRenderer: Context Restored."),z=!1;const P=b.autoReset,st=Bt.enabled,pt=Bt.autoUpdate,ht=Bt.needsUpdate,ut=Bt.type;Mt(),b.autoReset=P,Bt.enabled=st,Bt.autoUpdate=pt,Bt.needsUpdate=ht,Bt.type=ut}function Se(P){se("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function he(P){const st=P.target;st.removeEventListener("dispose",he),Si(st)}function Si(P){bi(P),S.remove(P)}function bi(P){const st=S.get(P).programs;st!==void 0&&(st.forEach(function(pt){_t.releaseProgram(pt)}),P.isShaderMaterial&&_t.releaseShaderCache(P))}this.renderBufferDirect=function(P,st,pt,ht,ut,Ct){st===null&&(st=nt);const Ut=ut.isMesh&&ut.matrixWorld.determinant()<0,Rt=lh(P,st,pt,ht,ut);H.setMaterial(ht,Ut);let Vt=pt.index,Xt=1;if(ht.wireframe===!0){if(Vt=lt.getWireframeAttribute(pt),Vt===void 0)return;Xt=2}const Kt=pt.drawRange,ne=pt.attributes.position;let qt=Kt.start*Xt,ge=(Kt.start+Kt.count)*Xt;Ct!==null&&(qt=Math.max(qt,Ct.start*Xt),ge=Math.min(ge,(Ct.start+Ct.count)*Xt)),Vt!==null?(qt=Math.max(qt,0),ge=Math.min(ge,Vt.count)):ne!=null&&(qt=Math.max(qt,0),ge=Math.min(ge,ne.count));const Ne=ge-qt;if(Ne<0||Ne===1/0)return;Et.setup(ut,ht,Rt,pt,Vt);let De,xe=ee;if(Vt!==null&&(De=dt.get(Vt),xe=tt,xe.setIndex(De)),ut.isMesh)ht.wireframe===!0?(H.setLineWidth(ht.wireframeLinewidth*ft()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(ut.isLine){let Ke=ht.linewidth;Ke===void 0&&(Ke=1),H.setLineWidth(Ke*ft()),ut.isLineSegments?xe.setMode(U.LINES):ut.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else ut.isPoints?xe.setMode(U.POINTS):ut.isSprite&&xe.setMode(U.TRIANGLES);if(ut.isBatchedMesh)if(ut._multiDrawInstances!==null)va("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount,ut._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))xe.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{const Ke=ut._multiDrawStarts,Wt=ut._multiDrawCounts,Mn=ut._multiDrawCount,ce=Vt?dt.get(Vt).bytesPerElement:1,Xn=S.get(ht).currentProgram.getUniforms();for(let oi=0;oi<Mn;oi++)Xn.setValue(U,"_gl_DrawID",oi),xe.render(Ke[oi]/ce,Wt[oi])}else if(ut.isInstancedMesh)xe.renderInstances(qt,Ne,ut.count);else if(pt.isInstancedBufferGeometry){const Ke=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Wt=Math.min(pt.instanceCount,Ke);xe.renderInstances(qt,Ne,Wt)}else xe.render(qt,Ne)};function Ac(P,st,pt){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,_o(P,st,pt),P.side=0,P.needsUpdate=!0,_o(P,st,pt),P.side=2):_o(P,st,pt)}this.compile=function(P,st,pt=null){pt===null&&(pt=P),w=gt.get(pt),w.init(st),C.push(w),pt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(st.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),P!==pt&&P.traverseVisible(function(ut){ut.isLight&&ut.layers.test(st.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),w.setupLights();const ht=new Set;return P.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;const Ct=ut.material;if(Ct)if(Array.isArray(Ct))for(let Ut=0;Ut<Ct.length;Ut++){const Rt=Ct[Ut];Ac(Rt,pt,ut),ht.add(Rt)}else Ac(Ct,pt,ut),ht.add(Ct)}),w=C.pop(),ht},this.compileAsync=function(P,st,pt=null){const ht=this.compile(P,st,pt);return new Promise(ut=>{function Ct(){if(ht.forEach(function(Ut){S.get(Ut).currentProgram.isReady()&&ht.delete(Ut)}),ht.size===0){ut(P);return}setTimeout(Ct,10)}xt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Za=null;function ah(P){Za&&Za(P)}function Cc(){hr.stop()}function Rc(){hr.start()}const hr=new Hf;hr.setAnimationLoop(ah),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(P){Za=P,mt.setAnimationLoop(P),P===null?hr.stop():hr.start()},mt.addEventListener("sessionstart",Cc),mt.addEventListener("sessionend",Rc),this.render=function(P,st){if(st!==void 0&&st.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;const pt=mt.enabled===!0&&mt.isPresenting===!0,ht=M!==null&&(D===null||pt)&&M.begin(E,D);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),st.parent===null&&st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(st),st=mt.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,st,D),w=gt.get(P,C.length),w.init(st),C.push(w),K.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),it.setFromProjectionMatrix(K,2e3,st.reversedDepth),rt=this.localClippingEnabled,ct=yt.init(this.clippingPlanes,rt),_=Lt.get(P,A.length),_.init(),A.push(_),mt.enabled===!0&&mt.isPresenting===!0){const Ut=E.xr.getDepthSensingMesh();Ut!==null&&ja(Ut,st,-1/0,E.sortObjects)}ja(P,st,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(G,$),at=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,at&&kt.addToRenderList(_,P),this.info.render.frame++,ct===!0&&yt.beginShadows();const ut=w.state.shadowsArray;if(Bt.render(ut,P,st),ct===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ht&&M.hasRenderPass())===!1){const Ut=_.opaque,Rt=_.transmissive;if(w.setupLights(),st.isArrayCamera){const Vt=st.cameras;if(Rt.length>0)for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ne=Vt[Xt];Dc(Ut,Rt,P,ne)}at&&kt.render(P);for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ne=Vt[Xt];Pc(_,P,ne,ne.viewport)}}else Rt.length>0&&Dc(Ut,Rt,P,st),at&&kt.render(P),Pc(_,P,st)}D!==null&&k===0&&(O.updateMultisampleRenderTarget(D),O.updateRenderTargetMipmap(D)),ht&&M.end(E),P.isScene===!0&&P.onAfterRender(E,P,st),Et.resetDefaultState(),V=-1,q=null,C.pop(),C.length>0?(w=C[C.length-1],ct===!0&&yt.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,A.pop(),A.length>0?_=A[A.length-1]:_=null};function ja(P,st,pt,ht){if(P.visible===!1)return;if(P.layers.test(st.layers)){if(P.isGroup)pt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(st);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||it.intersectsSprite(P)){ht&&j.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);const Ut=bt.update(P),Rt=P.material;Rt.visible&&_.push(P,Ut,Rt,pt,j.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||it.intersectsObject(P))){const Ut=bt.update(P),Rt=P.material;if(ht&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),j.copy(P.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),j.copy(Ut.boundingSphere.center)),j.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(Rt)){const Vt=Ut.groups;for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ne=Vt[Xt],qt=Rt[ne.materialIndex];qt&&qt.visible&&_.push(P,Ut,qt,pt,j.z,ne)}}else Rt.visible&&_.push(P,Ut,Rt,pt,j.z,null)}}const Ct=P.children;for(let Ut=0,Rt=Ct.length;Ut<Rt;Ut++)ja(Ct[Ut],st,pt,ht)}function Pc(P,st,pt,ht){const{opaque:ut,transmissive:Ct,transparent:Ut}=P;w.setupLightsView(pt),ct===!0&&yt.setGlobalState(E.clippingPlanes,pt),ht&&H.viewport(I.copy(ht)),ut.length>0&&xo(ut,st,pt),Ct.length>0&&xo(Ct,st,pt),Ut.length>0&&xo(Ut,st,pt),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Dc(P,st,pt,ht){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ht.id]===void 0){const qt=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ht.id]=new Hn(1,1,{generateMipmaps:!0,type:qt?1016:1009,minFilter:1008,samples:wt.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const Ct=w.state.transmissionRenderTarget[ht.id],Ut=ht.viewport||I;Ct.setSize(Ut.z*E.transmissionResolutionScale,Ut.w*E.transmissionResolutionScale);const Rt=E.getRenderTarget(),Vt=E.getActiveCubeFace(),Xt=E.getActiveMipmapLevel();E.setRenderTarget(Ct),E.getClearColor(W),Z=E.getClearAlpha(),Z<1&&E.setClearColor(16777215,.5),E.clear(),at&&kt.render(pt);const Kt=E.toneMapping;E.toneMapping=0;const ne=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),w.setupLightsView(ht),ct===!0&&yt.setGlobalState(E.clippingPlanes,ht),xo(P,pt,ht),O.updateMultisampleRenderTarget(Ct),O.updateRenderTargetMipmap(Ct),xt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ge=0,Ne=st.length;ge<Ne;ge++){const De=st[ge],{object:xe,geometry:Ke,material:Wt,group:Mn}=De;if(Wt.side===2&&xe.layers.test(ht.layers)){const ce=Wt.side;Wt.side=1,Wt.needsUpdate=!0,Lc(xe,pt,ht,Ke,Wt,Mn),Wt.side=ce,Wt.needsUpdate=!0,qt=!0}}qt===!0&&(O.updateMultisampleRenderTarget(Ct),O.updateRenderTargetMipmap(Ct))}E.setRenderTarget(Rt,Vt,Xt),E.setClearColor(W,Z),ne!==void 0&&(ht.viewport=ne),E.toneMapping=Kt}function xo(P,st,pt){const ht=st.isScene===!0?st.overrideMaterial:null;for(let ut=0,Ct=P.length;ut<Ct;ut++){const Ut=P[ut],{object:Rt,geometry:Vt,group:Xt}=Ut;let Kt=Ut.material;Kt.allowOverride===!0&&ht!==null&&(Kt=ht),Rt.layers.test(pt.layers)&&Lc(Rt,st,pt,Vt,Kt,Xt)}}function Lc(P,st,pt,ht,ut,Ct){P.onBeforeRender(E,st,pt,ht,ut,Ct),P.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ut.onBeforeRender(E,st,pt,ht,P,Ct),ut.transparent===!0&&ut.side===2&&ut.forceSinglePass===!1?(ut.side=1,ut.needsUpdate=!0,E.renderBufferDirect(pt,st,ht,ut,P,Ct),ut.side=0,ut.needsUpdate=!0,E.renderBufferDirect(pt,st,ht,ut,P,Ct),ut.side=2):E.renderBufferDirect(pt,st,ht,ut,P,Ct),P.onAfterRender(E,st,pt,ht,ut,Ct)}function _o(P,st,pt){st.isScene!==!0&&(st=nt);const ht=S.get(P),ut=w.state.lights,Ct=w.state.shadowsArray,Ut=ut.state.version,Rt=_t.getParameters(P,ut.state,Ct,st,pt),Vt=_t.getProgramCacheKey(Rt);let Xt=ht.programs;ht.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?st.environment:null,ht.fog=st.fog;const Kt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ht.envMap=Q.get(P.envMap||ht.environment,Kt),ht.envMapRotation=ht.environment!==null&&P.envMap===null?st.environmentRotation:P.envMapRotation,Xt===void 0&&(P.addEventListener("dispose",he),Xt=new Map,ht.programs=Xt);let ne=Xt.get(Vt);if(ne!==void 0){if(ht.currentProgram===ne&&ht.lightsStateVersion===Ut)return Fc(P,Rt),ne}else Rt.uniforms=_t.getUniforms(P),P.onBeforeCompile(Rt,E),ne=_t.acquireProgram(Rt,Vt),Xt.set(Vt,ne),ht.uniforms=Rt.uniforms;const qt=ht.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qt.clippingPlanes=yt.uniform),Fc(P,Rt),ht.needsLights=uh(P),ht.lightsStateVersion=Ut,ht.needsLights&&(qt.ambientLightColor.value=ut.state.ambient,qt.lightProbe.value=ut.state.probe,qt.directionalLights.value=ut.state.directional,qt.directionalLightShadows.value=ut.state.directionalShadow,qt.spotLights.value=ut.state.spot,qt.spotLightShadows.value=ut.state.spotShadow,qt.rectAreaLights.value=ut.state.rectArea,qt.ltc_1.value=ut.state.rectAreaLTC1,qt.ltc_2.value=ut.state.rectAreaLTC2,qt.pointLights.value=ut.state.point,qt.pointLightShadows.value=ut.state.pointShadow,qt.hemisphereLights.value=ut.state.hemi,qt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,qt.spotLightMatrix.value=ut.state.spotLightMatrix,qt.spotLightMap.value=ut.state.spotLightMap,qt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ht.currentProgram=ne,ht.uniformsList=null,ne}function Ic(P){if(P.uniformsList===null){const st=P.currentProgram.getUniforms();P.uniformsList=oa.seqWithValue(st.seq,P.uniforms)}return P.uniformsList}function Fc(P,st){const pt=S.get(P);pt.outputColorSpace=st.outputColorSpace,pt.batching=st.batching,pt.batchingColor=st.batchingColor,pt.instancing=st.instancing,pt.instancingColor=st.instancingColor,pt.instancingMorph=st.instancingMorph,pt.skinning=st.skinning,pt.morphTargets=st.morphTargets,pt.morphNormals=st.morphNormals,pt.morphColors=st.morphColors,pt.morphTargetsCount=st.morphTargetsCount,pt.numClippingPlanes=st.numClippingPlanes,pt.numIntersection=st.numClipIntersection,pt.vertexAlphas=st.vertexAlphas,pt.vertexTangents=st.vertexTangents,pt.toneMapping=st.toneMapping}function lh(P,st,pt,ht,ut){st.isScene!==!0&&(st=nt),O.resetTextureUnits();const Ct=st.fog,Ut=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?st.environment:null,Rt=D===null?E.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ss,Vt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,Xt=Q.get(ht.envMap||Ut,Vt),Kt=ht.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,ne=!!pt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),qt=!!pt.morphAttributes.position,ge=!!pt.morphAttributes.normal,Ne=!!pt.morphAttributes.color;let De=0;ht.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(De=E.toneMapping);const xe=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Ke=xe!==void 0?xe.length:0,Wt=S.get(ht),Mn=w.state.lights;if(ct===!0&&(rt===!0||P!==q)){const Xe=P===q&&ht.id===V;yt.setState(ht,P,Xe)}let ce=!1;ht.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Mn.state.version||Wt.outputColorSpace!==Rt||ut.isBatchedMesh&&Wt.batching===!1||!ut.isBatchedMesh&&Wt.batching===!0||ut.isBatchedMesh&&Wt.batchingColor===!0&&ut.colorTexture===null||ut.isBatchedMesh&&Wt.batchingColor===!1&&ut.colorTexture!==null||ut.isInstancedMesh&&Wt.instancing===!1||!ut.isInstancedMesh&&Wt.instancing===!0||ut.isSkinnedMesh&&Wt.skinning===!1||!ut.isSkinnedMesh&&Wt.skinning===!0||ut.isInstancedMesh&&Wt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Wt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Wt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Wt.instancingMorph===!1&&ut.morphTexture!==null||Wt.envMap!==Xt||ht.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==yt.numPlanes||Wt.numIntersection!==yt.numIntersection)||Wt.vertexAlphas!==Kt||Wt.vertexTangents!==ne||Wt.morphTargets!==qt||Wt.morphNormals!==ge||Wt.morphColors!==Ne||Wt.toneMapping!==De||Wt.morphTargetsCount!==Ke)&&(ce=!0):(ce=!0,Wt.__version=ht.version);let Xn=Wt.currentProgram;ce===!0&&(Xn=_o(ht,st,ut));let oi=!1,dr=!1,Ur=!1;const ve=Xn.getUniforms(),je=Wt.uniforms;if(H.useProgram(Xn.program)&&(oi=!0,dr=!0,Ur=!0),ht.id!==V&&(V=ht.id,dr=!0),oi||q!==P){H.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",P.projectionMatrix),ve.setValue(U,"viewMatrix",P.matrixWorldInverse);const zi=ve.map.cameraPosition;zi!==void 0&&zi.setValue(U,ot.setFromMatrixPosition(P.matrixWorld)),wt.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ve.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),q!==P&&(q=P,dr=!0,Ur=!0)}if(Wt.needsLights&&(Mn.state.directionalShadowMap.length>0&&ve.setValue(U,"directionalShadowMap",Mn.state.directionalShadowMap,O),Mn.state.spotShadowMap.length>0&&ve.setValue(U,"spotShadowMap",Mn.state.spotShadowMap,O),Mn.state.pointShadowMap.length>0&&ve.setValue(U,"pointShadowMap",Mn.state.pointShadowMap,O)),ut.isSkinnedMesh){ve.setOptional(U,ut,"bindMatrix"),ve.setOptional(U,ut,"bindMatrixInverse");const Xe=ut.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ve.setValue(U,"boneTexture",Xe.boneTexture,O))}ut.isBatchedMesh&&(ve.setOptional(U,ut,"batchingTexture"),ve.setValue(U,"batchingTexture",ut._matricesTexture,O),ve.setOptional(U,ut,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",ut._indirectTexture,O),ve.setOptional(U,ut,"batchingColorTexture"),ut._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",ut._colorsTexture,O));const Bi=pt.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&Ft.update(ut,pt,Xn),(dr||Wt.receiveShadow!==ut.receiveShadow)&&(Wt.receiveShadow=ut.receiveShadow,ve.setValue(U,"receiveShadow",ut.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&st.environment!==null&&(je.envMapIntensity.value=st.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=H1()),dr&&(ve.setValue(U,"toneMappingExposure",E.toneMappingExposure),Wt.needsLights&&ch(je,Ur),Ct&&ht.fog===!0&&Dt.refreshFogUniforms(je,Ct),Dt.refreshMaterialUniforms(je,ht,L,B,w.state.transmissionRenderTarget[P.id]),oa.upload(U,Ic(Wt),je,O)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(oa.upload(U,Ic(Wt),je,O),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ve.setValue(U,"center",ut.center),ve.setValue(U,"modelViewMatrix",ut.modelViewMatrix),ve.setValue(U,"normalMatrix",ut.normalMatrix),ve.setValue(U,"modelMatrix",ut.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const Xe=ht.uniformsGroups;for(let zi=0,Nr=Xe.length;zi<Nr;zi++){const Uc=Xe[zi];Nt.update(Uc,Xn),Nt.bind(Uc,Xn)}}return Xn}function ch(P,st){P.ambientLightColor.needsUpdate=st,P.lightProbe.needsUpdate=st,P.directionalLights.needsUpdate=st,P.directionalLightShadows.needsUpdate=st,P.pointLights.needsUpdate=st,P.pointLightShadows.needsUpdate=st,P.spotLights.needsUpdate=st,P.spotLightShadows.needsUpdate=st,P.rectAreaLights.needsUpdate=st,P.hemisphereLights.needsUpdate=st}function uh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(P,st,pt){const ht=S.get(P);ht.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),S.get(P.texture).__webglTexture=st,S.get(P.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:pt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,st){const pt=S.get(P);pt.__webglFramebuffer=st,pt.__useDefaultFramebuffer=st===void 0};const fh=U.createFramebuffer();this.setRenderTarget=function(P,st=0,pt=0){D=P,R=st,k=pt;let ht=null,ut=!1,Ct=!1;if(P){const Rt=S.get(P);if(Rt.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(U.FRAMEBUFFER,Rt.__webglFramebuffer),I.copy(P.viewport),F.copy(P.scissor),et=P.scissorTest,H.viewport(I),H.scissor(F),H.setScissorTest(et),V=-1;return}else if(Rt.__webglFramebuffer===void 0)O.setupRenderTarget(P);else if(Rt.__hasExternalTextures)O.rebindTextures(P,S.get(P.texture).__webglTexture,S.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Kt=P.depthTexture;if(Rt.__boundDepthTexture!==Kt){if(Kt!==null&&S.has(Kt)&&(P.width!==Kt.image.width||P.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(P)}}const Vt=P.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Ct=!0);const Xt=S.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Xt[st])?ht=Xt[st][pt]:ht=Xt[st],ut=!0):P.samples>0&&O.useMultisampledRTT(P)===!1?ht=S.get(P).__webglMultisampledFramebuffer:Array.isArray(Xt)?ht=Xt[pt]:ht=Xt,I.copy(P.viewport),F.copy(P.scissor),et=P.scissorTest}else I.copy(T).multiplyScalar(L).floor(),F.copy(N).multiplyScalar(L).floor(),et=Y;if(pt!==0&&(ht=fh),H.bindFramebuffer(U.FRAMEBUFFER,ht)&&H.drawBuffers(P,ht),H.viewport(I),H.scissor(F),H.setScissorTest(et),ut){const Rt=S.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+st,Rt.__webglTexture,pt)}else if(Ct){const Rt=st;for(let Vt=0;Vt<P.textures.length;Vt++){const Xt=S.get(P.textures[Vt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Vt,Xt.__webglTexture,pt,Rt)}}else if(P!==null&&pt!==0){const Rt=S.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,pt)}V=-1},this.readRenderTargetPixels=function(P,st,pt,ht,ut,Ct,Ut,Rt=0){if(!(P&&P.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=S.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(Vt=Vt[Ut]),Vt){H.bindFramebuffer(U.FRAMEBUFFER,Vt);try{const Xt=P.textures[Rt],Kt=Xt.format,ne=Xt.type;if(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt),!wt.textureFormatReadable(Kt)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(ne)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}st>=0&&st<=P.width-ht&&pt>=0&&pt<=P.height-ut&&U.readPixels(st,pt,ht,ut,Tt.convert(Kt),Tt.convert(ne),Ct)}finally{const Xt=D!==null?S.get(D).__webglFramebuffer:null;H.bindFramebuffer(U.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(P,st,pt,ht,ut,Ct,Ut,Rt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=S.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(Vt=Vt[Ut]),Vt)if(st>=0&&st<=P.width-ht&&pt>=0&&pt<=P.height-ut){H.bindFramebuffer(U.FRAMEBUFFER,Vt);const Xt=P.textures[Rt],Kt=Xt.format,ne=Xt.type;if(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Rt),!wt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,qt),U.bufferData(U.PIXEL_PACK_BUFFER,Ct.byteLength,U.STREAM_READ),U.readPixels(st,pt,ht,ut,Tt.convert(Kt),Tt.convert(ne),0);const ge=D!==null?S.get(D).__webglFramebuffer:null;H.bindFramebuffer(U.FRAMEBUFFER,ge);const Ne=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await gh(U,Ne,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ct),U.deleteBuffer(qt),U.deleteSync(Ne),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,st=null,pt=0){const ht=Math.pow(2,-pt),ut=Math.floor(P.image.width*ht),Ct=Math.floor(P.image.height*ht),Ut=st!==null?st.x:0,Rt=st!==null?st.y:0;O.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,pt,0,0,Ut,Rt,ut,Ct),H.unbindTexture()};const hh=U.createFramebuffer(),dh=U.createFramebuffer();this.copyTextureToTexture=function(P,st,pt=null,ht=null,ut=0,Ct=0){let Ut,Rt,Vt,Xt,Kt,ne,qt,ge,Ne;const De=P.isCompressedTexture?P.mipmaps[Ct]:P.image;if(pt!==null)Ut=pt.max.x-pt.min.x,Rt=pt.max.y-pt.min.y,Vt=pt.isBox3?pt.max.z-pt.min.z:1,Xt=pt.min.x,Kt=pt.min.y,ne=pt.isBox3?pt.min.z:0;else{const je=Math.pow(2,-ut);Ut=Math.floor(De.width*je),Rt=Math.floor(De.height*je),P.isDataArrayTexture?Vt=De.depth:P.isData3DTexture?Vt=Math.floor(De.depth*je):Vt=1,Xt=0,Kt=0,ne=0}ht!==null?(qt=ht.x,ge=ht.y,Ne=ht.z):(qt=0,ge=0,Ne=0);const xe=Tt.convert(st.format),Ke=Tt.convert(st.type);let Wt;st.isData3DTexture?(O.setTexture3D(st,0),Wt=U.TEXTURE_3D):st.isDataArrayTexture||st.isCompressedArrayTexture?(O.setTexture2DArray(st,0),Wt=U.TEXTURE_2D_ARRAY):(O.setTexture2D(st,0),Wt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,st.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,st.unpackAlignment);const Mn=U.getParameter(U.UNPACK_ROW_LENGTH),ce=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Xn=U.getParameter(U.UNPACK_SKIP_PIXELS),oi=U.getParameter(U.UNPACK_SKIP_ROWS),dr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,De.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ne);const Ur=P.isDataArrayTexture||P.isData3DTexture,ve=st.isDataArrayTexture||st.isData3DTexture;if(P.isDepthTexture){const je=S.get(P),Bi=S.get(st),Xe=S.get(je.__renderTarget),zi=S.get(Bi.__renderTarget);H.bindFramebuffer(U.READ_FRAMEBUFFER,Xe.__webglFramebuffer),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let Nr=0;Nr<Vt;Nr++)Ur&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,S.get(P).__webglTexture,ut,ne+Nr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,S.get(st).__webglTexture,Ct,Ne+Nr)),U.blitFramebuffer(Xt,Kt,Ut,Rt,qt,ge,Ut,Rt,U.DEPTH_BUFFER_BIT,U.NEAREST);H.bindFramebuffer(U.READ_FRAMEBUFFER,null),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ut!==0||P.isRenderTargetTexture||S.has(P)){const je=S.get(P),Bi=S.get(st);H.bindFramebuffer(U.READ_FRAMEBUFFER,hh),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,dh);for(let Xe=0;Xe<Vt;Xe++)Ur?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,ut,ne+Xe):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,ut),ve?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bi.__webglTexture,Ct,Ne+Xe):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bi.__webglTexture,Ct),ut!==0?U.blitFramebuffer(Xt,Kt,Ut,Rt,qt,ge,Ut,Rt,U.COLOR_BUFFER_BIT,U.NEAREST):ve?U.copyTexSubImage3D(Wt,Ct,qt,ge,Ne+Xe,Xt,Kt,Ut,Rt):U.copyTexSubImage2D(Wt,Ct,qt,ge,Xt,Kt,Ut,Rt);H.bindFramebuffer(U.READ_FRAMEBUFFER,null),H.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ve?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Wt,Ct,qt,ge,Ne,Ut,Rt,Vt,xe,Ke,De.data):st.isCompressedArrayTexture?U.compressedTexSubImage3D(Wt,Ct,qt,ge,Ne,Ut,Rt,Vt,xe,De.data):U.texSubImage3D(Wt,Ct,qt,ge,Ne,Ut,Rt,Vt,xe,Ke,De):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ct,qt,ge,Ut,Rt,xe,Ke,De.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ct,qt,ge,De.width,De.height,xe,De.data):U.texSubImage2D(U.TEXTURE_2D,Ct,qt,ge,Ut,Rt,xe,Ke,De);U.pixelStorei(U.UNPACK_ROW_LENGTH,Mn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ce),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xn),U.pixelStorei(U.UNPACK_SKIP_ROWS,oi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,dr),Ct===0&&st.generateMipmaps&&U.generateMipmap(Wt),H.unbindTexture()},this.initRenderTarget=function(P){S.get(P).__webglFramebuffer===void 0&&O.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?O.setTextureCube(P,0):P.isData3DTexture?O.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?O.setTexture2DArray(P,0):O.setTexture2D(P,0),H.unbindTexture()},this.resetState=function(){R=0,k=0,D=null,H.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const Gn=265,Ea=2/3,Qn=new Float32Array(Gn*Gn),Ts=new Rs(new Uint8Array(Gn*Gn),Gn,Gn,1028);Ts.minFilter=Ts.magFilter=1006;Ts.needsUpdate=!0;let oo,Zf;function X1(i){oo=i,Zf=i.attributes.position.array.slice(),oo.setAttribute("cut",new Pe(Qn,1))}function q1(i,t){return Math.round((t+88)/Ea)*Gn+Math.round((i+88)/Ea)}function oe(i,t){if(Math.abs(i)>=88||Math.abs(t)>=88)return 0;const e=(i+88)/Ea,n=(t+88)/Ea,r=e%1,s=n%1,o=Math.floor(e)+Gn*Math.floor(n);return r+s<=1?Qn[o]*(1-r-s)+Qn[o+1]*r+Qn[o+Gn]*s:Qn[o+Gn+1]*(r+s-1)+Qn[o+1]*(1-s)+Qn[o+Gn]*(1-r)}function Y1(i,t,e){const n=t.edits,r=t.found,s=oo.attributes.position;function o(l,u){Qn[l]=u,Ts.image.data[l]=Math.min(255,u*1100),s.setY(l,Zf[l*3+1]-u)}function a(){s.needsUpdate=oo.attributes.cut.needsUpdate=Ts.needsUpdate=!0,oo.computeVertexNormals()}for(const[l,u]of Object.entries(n))o(+l,u);a();function c(l,u,h){const f=q1(l,u);let m=!1;for(let g=-5;g<=5;g++)for(let v=-5;v<=5;v++){const y=f+g*Gn+v,_=s.getX(y),w=s.getZ(y),A=Math.hypot(l-_,u-w);if(A>=2.92||!h&&e(_,w))continue;const C=1-me.smoothstep(A,1.22,2.92),M=h?Math.max(0,Qn[y]-1.2):Math.min(6,Qn[y]+.75*C),E=Math.round(M*100)/100;Math.abs(E-Qn[y])<.005||(E?n[y]=E:delete n[y],o(y,E),m=!0)}m&&a();const p=Math.round(oe(l,u)/.75),x=Math.round(l/3)+","+Math.round(u/3),d=m&&!h&&p>(r[x]||0);return d&&(r[x]=p),{changed:m,fresh:d,level:p}}return c}function $1(i,t){function a(p,x,d,g,v,y,_,w=0,A=0){i(p-8,x+1.95,d+25,g,v,y,_,A,0,w)}const c=new Me(1,1,.1,32).rotateX(Math.PI/2);function l(p,x,d,g,v){t(c,p-8,x+1.95,d+25,g,g,1,v)}const u=new vn(1,0);function h(p,x,d,g){for(let v=0;v<g;v++){const y=p+.68*Math.sin(v*4.62),_=x+.124*Math.cos(v*16),w=d+.128*Math.cos(v*8);t(u,y-8,_+1.95,w+25,.183,.164,.16,v%2?4748073:2840366),t(u,y-8,_+2.048,w+25.1,.084,.085,.089,[16733512,16746389,16766826,16775132][v%4])}}a(0,1.58,-2.31,5.9,3.26,.2,16770483),a(-2.435,1.58,2.31,1.03,3.26,.2,16770483),a(-.21,1.58,2.31,.74,3.26,.2,16770483),a(2.51,1.58,2.31,.88,3.26,.2,16770483),a(-1.25,2.873,2.31,1.36,.68,.2,16770483),a(1.12,.5,2.31,1.94,1.03,.2,16770483),a(1.12,2.89,2.31,1.94,.63,.2,16770483);for(const p of[-1,1]){const x=p*2.85;a(x,.445,0,.2,.98,4.62,16770483),a(x,2.85,0,.2,.73,4.62,16770483),a(x,1.71,0,.2,1.56,1.05,16770483);for(const d of[-1,1])a(x,1.71,d*1.99,.2,1.56,.5,16770483)}for(let p=0;p<3;p++)for(let x=0;x<11;x++)x>=2&&x<=4||a(-2.78+x*.552,.083+p*.215,2.427,.539,.205,.164,[8681832,11508604,7957341][(x+p*2)%3]);for(let p=0;p<22;p++)a(0,3.21+.116*p,0,5.95-p*.266,.13,4.77,16770483);function f(p,x,d,g,v,y,_,w){const A=Math.atan2(g,v),C=Math.hypot(g,v);for(const M of[-1,1]){a(p+M*v*.5,x-g*.5,d,C+.08,.195,y,5844512,-M*A);for(let E=0;E<_;E++){const z=(E+.5)/_;for(let R=0;R<w;R++){const k=new Pt(2967638).multiplyScalar(1.04+.26*Math.sin(E*73+R*53));a(p+M*(z*v+.087),x-g*z+.136,d+((R+.5)/w-.5)*y,C/_+.067,.092,y/w-.009,k,-M*(A-.095))}}a(p+M*v*.5,x-g*.5,d+y*.5+.052,C+.19,.201,.158,8605746,-M*A),a(p+M*v*.5,x-g*.5-.074,d+y*.5+.146,C+.13,.032,.048,16107398,-M*A)}a(p,x+.169,d,.294,.176,y+.16,2967638)}f(0,5.86,0,3.07,3.61,6.18,16,19);for(const p of[-1,1]){a(2.82*p,1.76,2.444,.17,3.08,.15,5844512),a(p*1.94,3.53,2.431,1.43,.147,.156,5844512,p*.68),a(2.97*p,1.55,-2.3,.14,3.1,.17,5844512);for(let x=0;x<2;x++){const d=-1.13+x*2.26;for(const g of[-1,1])a(2.87*p,1.71,d+g*.582,.35,1.6,.114,5844512),a(2.87*p,1.71+g*.733,d,.41,.128,1.29,5844512);a(2.87*p,1.71,d,.18,1.44,.054,8605746),a(2.87*p,1.71,d,.18,.057,1.1,8605746)}}a(0,3.08,2.45,5.9,.166,.205,5844512),l(0,4.17,2.448,.678,5844512),l(0,4.17,2.509,.567,16761171),a(0,4.17,2.576,.071,1.18,.082,5844512),a(0,4.17,2.576,1.18,.071,.082,5844512);const m=-1.25;for(let p=0;p<3;p++)a(m,.058+p*.098,3.49-p*.254,2.26,.144+p*.092,.514,10918017);for(const p of[-1,1])a(m+p*.932,1.425,3.193,.146,2.43,.149,5844512),a(m+p*.693,2.396,3.197,.756,.112,.126,8605746,-p*.72);a(m,2.632,3.17,2.32,.172,.172,5844512),a(m,2.92,2.95,2.61,.134,1.48,2967638,0,.348);for(const p of[-1,1])a(m+.69*p,1.436,2.37,.13,2.3,.45,5844512),a(1.12+p*.905,1.8,2.38,.14,1.64,.43,5844512),a(1.12,1.8+p*.75,2.38,1.942,.136,.51,5844512),a(1.12+p*.288,1.8,2.39,.054,1.42,.145,8605746),a(1.12,1.8+p*.222,2.39,1.822,.056,.145,8605746);a(m,2.534,2.37,1.49,.146,.43,5844512),a(m,.17,2.53,1.46,.33,.53,8605746);for(const p of[-.065,2.318])for(let x=0;x<8;x++)a(p,1.177+.18*x,2.543,.375,.169,.11,1400927,-.029);a(1.115,.924,2.667,2.25,.305,.494,8605746),h(1.12,1.158,2.822,31);for(const p of[-2.534,2.54]){h(p,.344,2.924,17);for(let x=0;x<14;x++){const d=p+.167*Math.sin(x*4.71);t(u,d-8,2.37+x*.184,27.575,.19,.169,.114,x%2?5731364:2774566),x%3===0&&t(u,d-8,2.42+x*.184,27.703,.097,.079,.093,15960461)}}for(let p=0;p<14;p++)a(1.74,3.436+p*.212,-.71,.784,.207,.832,p%2?10254180:8873559);a(1.74,6.405,-.71,.954,.226,.996,4799288)}function Z1(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.lineCap="round";let e=942;const n=()=>(e=e*16807%2147483647)/2147483647;function r(s,o,a,c,l){const u=Math.sin(a)*c,h=-Math.cos(a)*c;if(t.strokeStyle=l===0?"#ecffee":l===1?"#b6d5bf":"#789784",t.lineWidth=[2.4,5,8,12][l],t.beginPath(),t.moveTo(s,o),t.lineTo(s+u,o+h),t.stroke(),!l)return;const f=l===3?34:l===2?19:11;for(let m=0;m<f;m++){const p=(m+n())/f,x=a+(m%2?1:-1)*(.38+.75*n())*(1-.32*p);r(s+u*p,o+h*p,x,c*(.34+n()*.18)*(1-.74*p),l-1)}}return r(192,506,0,488,3),new oc(i)}function j1(i,t){const e=Z1(),n=new zf({map:e,alphaTest:.3,side:2,alphaToCoverage:!0,vertexColors:!0}),s=matchMedia("(pointer:coarse)").matches?54:84,o=new re,a=[],c=[],l=[],u=[];for(let p=0;p<=3;p++){const x=p/3;for(let d=-1;d<=1;d++){a.push(d*.53,.14*Math.sin(x*Math.PI)-.135*Math.abs(d)-.19*x,x);const g=.49+.51*x-.1*Math.abs(d);c.push(g,g,g),l.push(d*.5+.5,x);const v=p*3+d+1;p&&d>-1&&u.push(v-4,v-1,v,v-4,v,v-3)}}o.setAttribute("position",new Yt(a,3)),o.setAttribute("uv",new Yt(l,2)),o.setAttribute("color",new Yt(c,3)),o.setIndex(u),o.computeVertexNormals();const h=new Map;for(const p of t){const x=Math.floor(p.x/32)+","+Math.floor(p.z/32);h.has(x)||h.set(x,[]),h.get(x).push(p)}const f=new ue,m=new Pt;for(const p of h.values()){const x=new fr(o,n,p.length*s);let d=0;for(const{x:g,y:v,z:y,h:_,snow:w,phase:A}of p){const C=.205+.083*A;for(let M=0;M<s;M++){const E=M/s,z=M*2.4+A*21,R=C*_*(1-.89*E)*(.9+.17*Math.sin(z*7));f.position.set(g,v+_*(.22+.77*E),y),f.rotation.set(.22-.88*E+.24*Math.sin(z*2),z,.16*Math.cos(z),"YXZ"),f.scale.set(R*1.21,R*1.35,R),f.updateMatrix(),x.setMatrixAt(d,f.matrix),m.set(w&&Math.sin(z*12)>-.44?15135999:1323827),w||m.lerp(new Pt(4551781),E*E*.73),x.setColorAt(d++,m.multiplyScalar(.84+A*.42+.18*Math.cos(z)))}}x.castShadow=x.receiveShadow=!0,i.add(x)}}const wa=new Rs(new Uint8Array(512*512),512,512,1028);wa.needsUpdate=!0;function Xu(i){const t=wa.image.data;t.fill(0);for(const e of i){const n=256+e.x*2.85,r=256+e.z*2.85,s=e.kind==="fire"?3:2;for(let o=Math.floor(n-s);o<=n+s;o++)for(let a=Math.floor(r-s);a<=r+s;a++)Math.hypot(o+.5-n,a+.5-r)<s&&(t[a*512+o]=255)}wa.needsUpdate=!0}function J1(i,t,e){const n=dc();return i.customProgramCacheKey=()=>t,i.onBeforeCompile=r=>{r.uniforms.landTime=e,r.uniforms.grain={value:n},r.vertexShader=`varying vec3 land;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),t==="terrain"&&(r.vertexShader=`attribute float cut; varying float dug;
`+r.vertexShader.replace("land=position;","land=position;dug=cut;")),r.uniforms.excavationMap={value:Ts},t==="props"&&(r.uniforms.footprints={value:wa},r.vertexShader=`uniform sampler2D footprints;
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
   `)},i}let ci;function dc(){if(ci)return ci;let i=92;const t=Uint8Array.from({length:65536},()=>(i=i*16807%2147483647)%256);return ci=new Rs(t,256,256,1028),ci.wrapS=ci.wrapT=1e3,ci.generateMipmaps=!0,ci.minFilter=1008,ci.magFilter=1006,ci.needsUpdate=!0,ci}function ho(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new re;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m])}if(t){let m;if(e)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const m=i[f].index;for(let p=0;p<m.count;++p)h.push(m.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in s){const h=qu(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const m=[];for(let x=0;x<o[u].length;++x)m.push(o[u][x][f]);const p=qu(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function qu(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Pe(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,m=u.count;f<m;f++)for(let p=0;p<e;p++){const x=u.getComponent(f,p);a.setComponent(f+h,p,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function K1(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,y=a.length;v<y;v++){const _=a[v],w=i.attributes[_];c[_]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);const A=i.morphAttributes[_];A&&(l[_]||(l[_]=[]),A.forEach((C,M)=>{const E=new C.array.constructor(C.count*C.itemSize);l[_][M]=new C.constructor(E,C.itemSize,C.normalized)}))}const m=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),d=m*x;for(let v=0;v<s;v++){const y=n?n.getX(v):v;let _="";for(let w=0,A=a.length;w<A;w++){const C=a[w],M=i.getAttribute(C),E=M.itemSize;for(let z=0;z<E;z++)_+=`${~~(M[h[z]](y)*x+d)},`}if(_ in e)u.push(e[_]);else{for(let w=0,A=a.length;w<A;w++){const C=a[w],M=i.getAttribute(C),E=i.morphAttributes[C],z=M.itemSize,R=c[C],k=l[C];for(let D=0;D<z;D++){const V=h[D],q=f[D];if(R[q](o,M[V](y)),E)for(let I=0,F=E.length;I<F;I++)k[I][q](o,E[I][V](y))}}e[_]=o,u.push(o),o++}}const g=i.clone();for(const v in i.attributes){const y=c[v];if(g.setAttribute(v,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),v in l)for(let _=0;_<l[v].length;_++){const w=l[v][_];g.morphAttributes[v][_]=new w.constructor(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)}}return g.setIndex(u),g}const{sin:Te,cos:Jn,abs:an,hypot:ji,max:nr,min:$l,PI:Ji}=Math,jt=(i,t=0,e=1)=>$l(e,nr(t,i)),Le=i=>i-176*Math.floor((i+88)/176);let Ta=2133;const Ht=()=>(Ta=Ta*16807%2147483647)/2147483647,Zl=i=>-5+3*Te((i-33)*.24),jf=(i,t)=>ji((i-12)/24,t/32)-1+.044*Te(.41*i+.22*t)+.037*Te(.65*t);function zt(i,t){i=Le(i),t=Le(t);const e=jf(i,t),n=ji(i,t),r=Te(i*.19+t*.09)+.65*Jn(t*.27)+.32*Te(.56*i-.33*t),s=jt((t-27)/16)*jt((i+23)/16)*jt((19-i)/17);let o=$l(2.2+r*.7,e*10)+s*3.2+nr(0,-t-33)*.36+nr(0,n-57)*.23;o+=jt((i-39)/10)*1.4*Te(.32*t+.09*i),o+=jt((-i-24)/16)*1.8*Jn(.28*i+.17*t);const a=jt((ji(i+8,t-25)-5)/4),c=nr(o*a+1.95*(1-a),$l(.85,e*8)),l=me.smoothstep(nr(an(i),an(t)),70,88);if(!l)return c;const u=i*Ji/88,h=t*Ji/88;return c*(1-l)+l*(6+1.6*Te(4*u+3*h)+1.1*Jn(6*h-u)+.55*Te(8*u-7*h))}const Je=(i,t)=>t<-33+4*Te(i*.17)?3:i>39+3*Te(t*.21)?2:i<-25+3*Jn(t*.19)?1:0,ii=[["Amber Fields",0,42,0],["Emerald Jungle",-44,16,.5],["Sunstone Desert",54,21,-.18],["Frostpeak",5,-42,3.03],["Glasswater Lake",12,10,0],["Cottage porch",-9.25,29.72,0]];function Q1(i,t,e){if(e<.43)return e<-.9?1608597:14929812;const n=Je(i,t);return n?[0,5608263,15314016,14939647][n]:t>21&&an(i-Zl(t))<1.22+.25*Te(2*t)?14394460:Te(.38*i+.3*t)+Te(t*.8-i*.16)>.5?11713860:9549369}const Wn=[];ii.push(["Horizon Pass",81,0,Ji/2]);function tx(i,t){const e=[],n=B=>J1(new we({vertexColors:!0,roughness:1,side:2}),B,t),r=n("props"),s=new Map,o=new un,a=new vn(1,2),c=new Pn(1),l=new Me(.58,1,1,12).toNonIndexed(),u=a.attributes.position;for(let B=0;B<u.count;B++){const L=u.getX(B),G=u.getY(B),$=u.getZ(B),T=1+.105*Te(4*L+G)*Jn(3*$-G)+.05*Jn(G*7+$);u.setXYZ(B,L*T,G*T,$*T)}function h(B,L,G,$,T,N,Y,it,ct=0,rt=0,K=0){const ot=B.index?B.toNonIndexed():B.clone();ot.deleteAttribute("uv"),ot.scale(T,N,Y).rotateX(ct).rotateZ(K).rotateY(rt).translate(L,G,$);const j=new Pt(it),nt=new Float32Array(ot.attributes.position.count*3);for(let ft=0;ft<nt.length;ft+=3)j.toArray(nt,ft);ot.setAttribute("color",new Pe(nt,3));const at=Math.floor(L/24)+","+Math.floor($/24);s.has(at)||s.set(at,[]),s.get(at).push(ot)}const f=(...B)=>h(o,...B),m=(...B)=>h(a,...B),p=[],x=[],d=new Pt;function g(B,L,G,$,T=1){p.push(...B,...L,...G),d.set($).multiplyScalar(T);for(let N=0;N<3;N++)x.push(d.r,d.g,d.b)}const v=new si(176,176,264,264).rotateX(-Ji/2),y=v.attributes.position;for(let B=0;B<y.count;B++)y.setY(B,zt(y.getX(B),y.getZ(B)));X1(v),v.computeVertexNormals(),v.setAttribute("color",new Pe(new Float32Array(y.count*3).fill(1),3));const _=F(v,n("terrain")),w=[_.clone(),_.clone(),_.clone()];w.forEach(B=>{B.castShadow=!1,i.add(B)});for(let B=0;B<30976*2;B++)Ht();for(let B=0;B<51;B++){const L=B*2.4,G=84+Ht()*38,$=Te(L)*G,T=Jn(L)*G,N=15+Ht()*26+(T<-55?9:0),Y=20+Ht()*24;let it;const ct=Array.from({length:17},()=>.64+Ht()*.52);for(let rt=0;rt<6;rt++){const K=ct.map((ot,j)=>{const nt=j*2*Ji/17,at=rt/5,ft=Y*ot*(1-at)**1.37,U=$+Jn(nt)*ft+13*at*Te(L*8),vt=T+Te(nt)*ft,xt=nr(1,73/ji(U,vt));return[U*xt,N*at+(rt&&rt<5?Ht()*11-6:2*Te(L*7)*at),vt*xt]});if(it)for(let ot=0;ot<17;ot++){const j=(ot+1)%17;for(const nt of[[it[ot],K[ot],it[j]],[it[j],K[ot],K[j]]]){let ft=function(S,O){const Q=(S[0]+O[0])*.5,dt=(S[1]+O[1])*.5,lt=(S[2]+O[2])*.5;return[Q,dt+2.14*Te(Q*4.3+lt*.81+dt)*Jn(lt*1.35),lt]};var J=ft;const at=$>50&&T>-45?11689790:5728121;Ht();const[U,vt,xt]=nt,wt=ft(U,vt),H=ft(vt,xt),b=ft(xt,U);for(const S of[[U,wt,b],[vt,H,wt],[xt,b,H],[wt,H,b]])g(...S,at)}}it=K}}const A=new re;A.setAttribute("position",new Yt(p,3)),A.setAttribute("color",new Yt(x,3)),p.length=x.length=0;const C=K1(A);C.computeVertexNormals();const M=F(C,n("cliff"));M.castShadow=!1;const E=new Me(.055,1,1,10).toNonIndexed();function z(B,L,G,$,T){if(T&&an(B-6)<3.6&&G>-42&&G<-30){for(let N=0;N<8;N++)Ht();return}h(E,B,L+.446*$,G,$*.024,$*1.07,$*.024,5453349),e.push({x:B,y:L,z:G,h:$,snow:T,phase:Ht()});for(let N=1;N<(T?8:4);N++)Ht();Wn.push([B,G,$*.04])}const R=new re,k=[];for(let B=0;B<12;B++){const L=B/12,G=(B+1)/12,$=(T,N)=>[N*.34*nr(0,Te(Ji*(.09+.86*T)))**.64,.53*Te(T*Ji)-T*.45-an(N)*.21,T*2];for(const T of[-1,1]){const N=$(L,0),Y=$(G,0),it=$(L+.077,T),ct=$(G+.046,T);k.push(...N,...it,...Y,...Y,...it,...ct)}}R.setAttribute("position",new Yt(k,3)),R.computeVertexNormals();const D=new ac(.5,1,4,12).toNonIndexed();function V(B,L,G,$){h(l,B,L+$*.46,G,.25,$*1.11,.25,6636594,0,0,.09);for(let T=0;T<10;T++){const N=T*2.4;h(R,B-$*.09,L+$,G,2.14,1.74,1.92,T%2?1344330:6991673,Ht()-.54,N)}Wn.push([B,G,.22])}for(let B=0;B<1100;B++){const L=Ht()*144-72,G=Ht()*144-72,$=zt(L,G),T=Je(L,G);if(!($<.55||!T&&G>17&&L>-15&&L<17&&G<48||ii.some(([,N,Y])=>ji(L-N,G-Y)<3)))if(T===2){if(Ht()<.72)continue;const N=1+Ht()*3;h(D,L,$+N*.43,G,.47,N*.59,.47,4228178);for(const Y of[-1,1]){const it=$+N*(.32+Ht()*.25);h(D,L+Y*.26,it,G,.24,.35,.23,3568964,0,0,Y*1.42),h(D,L+Y*.51,it+.29,G,.255,.42,.255,5345360)}}else T===1?V(L,$,G,4+Ht()*7):Ht()<.72&&z(L,$-.22,G,3+Ht()*9,T===3)}for(const[B,L,G]of[[-9,34,12],[-12,33,9],[-13,27,13],[-3,21,8],[-5,19,11],[10,35,11],[13,36,8],[6,33,6]])z(B,zt(B,L)-.3,L,G);for(let B=0;B<680;B++){const L=Ht()*6.28,G=.89+Ht()*.24,$=B<210?12+24*G*Jn(L):Ht()*136-68,T=B<210?32*G*Te(L):Ht()*136-68,N=zt($,T);if(N<-1.1||T>21&&an($-Zl(T))<2||ji($+8,T-25)<6)continue;const Y=Je($,T),it=.15+Ht()**3*(Y===2?4:1.55),ct=Y===2?12149814:Y===3?12243933:Ht()<.5?6780025:8950154,rt=Ht()*.4,K=Ht();ii.some(([,ot,j])=>ji($-ot,T-j)<it+3)||(m($,N,T,it,it*(Y===2?2:.78),it*.83,ct,rt,K),it>1&&Wn.push([$,T,it*(Y===2?1.04:.84)]))}$1(f,h);for(let B=0;B<8;B++){const L=-1.65+.24*B,G=29+B*.99,$=zt(L,G);if(f(L,$+.47,G,.15,1.23,.15,7356710,0,0,.07*Te(B)),B<7)for(const T of[.39,.81])f(L+.12,($+zt(L+.24,G+.99))/2+T,G+.49,.12,.12,1.12,9851948,Math.atan($-zt(L+.24,G+.99)),.24)}const q=ho(Array.from({length:7},(B,L)=>new Pn(1).scale(.395,.22,.58).rotateX(-.34).translate(0,.18,.55).rotateY(L*Ji*2/7)));for(let B=0;B<22500;B++){const L=B<7800,G=L?Ht()*22-11:Ht()*124-62,$=L?28+Ht()*18:Ht()*116-58,T=zt(G,$),N=Je(G,$);if(T<.42||N>=2||ji(G+8,$-25)<4)continue;if($>21&&an(G-Zl($))<1.25){Ht()<.09&&m(G,T,$,.09,.048,.075,11237702);continue}const Y=.12+Ht()*.38,it=[6447929,10262590,12225852,3428934][B%4];for(let ct=-1;ct<=1;ct++){const rt=G+ct*.086;g([rt-.025,T-.08,$],[rt+ct*.16,T+Y*Ht()+.09,$-.06],[rt+.025,T-.08,$],it)}if(Ht()<.055){const ct=[14979360,16772034,14235425,8936341][Math.floor(Ht()*4)];for(let rt=0;rt<3;rt++){const K=G+Ht()*.45,ot=Y+Ht()*.24;g([K-.018,T,$],[K,T+ot,$+.12],[K+.018,T,$],4747299),h(q,K,T+ot,$+.12,.083,.083,.083,ct,.4,rt),h(c,K,T+ot+.014,$+.12,.034,.032,.034,16758831)}}}for(let B=0;B<540;B++){const L=Ht()*44-10,G=Ht()*58-29,$=zt(L,G);if($>-1.5)continue;const T=.18+Ht()**3*1.25;m(L,$,G,T,T*.82,T*.7,4614249,.1,Ht());for(let N=0;N<6;N++){const Y=L+Ht()*1.6-.8,it=.4+Ht()*1.6;g([Y-.09,$-.18,G],[Y+Te(N)*.34,$+it,G+.1],[Y+.09,$-.18,G],N%2?3839828:8698434)}}for(let B=0;B<480;B++){const L=-30-Ht()*34,G=Ht()*87-32,$=zt(L,G);for(let T=0;T<7;T++){const N=T*2.4,Y=.35+Ht()*.76;h(c,L+Te(N)*Y*.61,$+Y*.43,G+Jn(N)*Y*.61,.27,.1,Y,T%2?1275460:6338606,-.64,N)}}const I=new re;I.setAttribute("position",new Yt(p,3)),I.setAttribute("color",new Yt(x,3));function F(B,L=r){B.attributes.normal||B.computeVertexNormals();const G=new Zt(B,L);return G.castShadow=G.receiveShadow=!0,i.add(G),G}F(I);const et=i.children.length,W=Ta;for(let B=0;B<440;B++){const L=Ht()*169-84.5,G=(72+Ht()*12.5)*(Ht()<.5?-1:1),$=B%2?L:G,T=B%2?G:L,N=zt($,T),Y=Je($,T);an($)>72&&an(T)<3.5||(Y===2?h(D,$,N+.94,T,.42,1.35,.42,4419667):Y===1&&B%3===0?V($,N,T,4+Ht()*4):Ht()<.73?z($,N-.2,T,3+Ht()*5,Y===3):h(c,$,N+.17,T,.7,.9,.51,6905944))}Ta=W,j1(i,e);for(const B of s.values())F(ho(B));const Z=i.children.slice(et).map(B=>{B.isInstancedMesh?B.computeBoundingSphere():B.geometry.computeBoundingSphere();const{center:L}=B.isInstancedMesh?B.boundingSphere:B.geometry.boundingSphere;return{m:B,x:L.x,z:L.z}});return B=>{const{x:L,z:G}=B,$=nr(an(L),an(G)),T=me.smoothstep($,46,83),N=176*Math.sign(L),Y=176*Math.sign(G),[it,ct,rt]=w;it.visible=an(L)>32,ct.visible=an(G)>32,rt.visible=it.visible&&ct.visible,it.position.x=N,ct.position.z=Y,rt.position.set(N,0,Y),M.position.set(L*T,0,G*T);for(const K of Z){const ot=K.x-L,j=K.z-G;K.m.position.set(an(L)>54?Le(ot)-ot:0,0,an(G)>54?Le(j)-j:0)}return T}}const{sin:Ki,cos:Jo,atan2:Yu,hypot:ex}=Math;function Ir(i,t,e,n){return(.028+.045*n)*(Ki(i*2+e)+Ki(t*2.6+e*1.4)+.3*Ki(t*5+i*3-e))}const Aa=Array.from({length:8},()=>new X(0,0,-50));let nx=0;function vi(i,t,e){Aa[nx++%Aa.length].set(i,t,e)}function ix(){const i=[],t=[];function e(r,s,o,a){i.push(...r,...s,...o);for(let c=0;c<3;c++)t.push(a,a,a)}for(const r of[-1,1]){const s=[r*.67,.36,0],o=[r*.36,-.048,0],a=[0,.55,0];for(const c of[-1,1]){const l=[0,.195,.235*c],u=[0,-.046,.135*c],h=[r*.32,.115,0];e(s,l,o,r===c?.95:.78),e(l,o,u,.66),e(a,h,[0,.11,.106*c],r>0?1:.72),e(h,o,s,.46)}}const n=new re;return n.setAttribute("position",new Yt(i,3)),n.setAttribute("color",new Yt(t,3)),n.computeVertexNormals(),n}function rx(i,t){const e=document.querySelector("#toast"),n=[],r=[],s=ix(),o=new vn(.105,1),a=new we({color:5852231}),c=[16774874,16742750,16766049,8774399,16172529].map(D=>new we({color:D,vertexColors:!0,side:2}));let l=0,u=0,h=0,f;const m=t.position;let p,x=0;function d({x:D,z:V,dx:q,dz:I,angle:F,color:et,born:W}){const Z=c[et].clone();Z.transparent=!0;const J=new Zt(s,Z);J.position.set(D,0,V),J.rotation.order="YXZ",J.rotation.y=F,i.add(J),n.push({boat:J,dx:q,dz:I,born:W,color:et})}function g(){p.trail.boats=n.map(({boat:D,dx:V,dz:q,born:I,color:F})=>({x:D.position.x,z:D.position.z,angle:D.rotation.y,dx:V,dz:q,born:I,color:F})),p.save()}function v(D){p=D;for(const V of p.trail.boats)Date.now()-V.born<75e3&&d(V);n.length!==p.trail.boats.length&&g(),addEventListener("pagehide",()=>{n.length&&g()})}function y(D){if(m.y<.12||D.y>.36)return null;const V=Yu(D.x,D.z),q=Ki(V),I=Jo(V),F=et=>zt(m.x+q*et,m.z+I*et)<-.55;for(let et=Math.max(2.4,m.y*1.45);et<=10;et+=.4){if(!F(et)||!F(et+.7))continue;const W=et+.7;if(Math.abs(Math.atan2(m.y,W)+Math.asin(D.y))>t.fov*.0085)return null;for(let Z=.4;Z<W;Z+=.4)if(zt(m.x+q*Z,m.z+I*Z)>m.y*(1-Z/W)-.09)return null;return W}return null}const _=new X;function w(){return y(t.getWorldDirection(_))!==null}function A(D){clearTimeout(f),e.textContent=D,f=setTimeout(()=>e.textContent="",2400)}function C(D,V,q=.49){if(m.y<.12||document.querySelector("#boat").hidden)return;t.updateMatrixWorld();const I=new jd;I.setFromCamera(V||new St,t);const F=I.ray.direction,et=Yu(F.x,F.z),W=Ki(et),Z=Jo(et);let J=V&&F.y<0?-m.y/F.y*ex(F.x,F.z):Math.max(2.4,m.y*1.45);if(V&&(F.y>=0||J>12)||V&&!($=>zt(m.x+W*$,m.z+Z*$)<-.55)(J)||!V&&(J=y(F),J===null))return;const L=m.x+W*J,G=m.z+Z*J;if(D==="boat"){if(n.length>=16){A("Wait for a boat to dissolve");return}d({x:L,z:G,dx:W,dz:Z,angle:et,color:h++%c.length,born:Date.now()}),g(),vi(L,G,l),A("Paper boat launched")}else{const $=new Zt(o,a);$.scale.y=.39,$.position.copy(m),$.position.y-=.15;const T=10+q*9,N=J/T;r.push({stone:$,dx:W,dz:Z,speed:T,vy:4.9*N-$.position.y/N,count:0}),i.add($),r.length>5&&i.remove(r.shift().stone)}}document.querySelector("#boat").onclick=()=>C("boat");const M=document.querySelector("#skip");let E=null;function z(D){E||M.hidden||!w()||(E={id:D,at:performance.now()})}function R(D,V=!1){if(E?.id!==D)return;const q=performance.now()-E.at;E=null,M.style.background="",V||C("stone",null,q<210?.49:jt(q/1200))}M.onpointerdown=D=>{M.setPointerCapture(D.pointerId),z(D.pointerId)},M.onpointerup=D=>R(D.pointerId),M.onlostpointercapture=D=>R(D.pointerId,!0),M.onclick=D=>{D.detail===0&&C("stone")},addEventListener("blur",()=>{E&&R(E.id,!0)}),addEventListener("keyup",D=>{D.code==="KeyK"&&R("keyboard")}),addEventListener("keydown",D=>{D.repeat||(D.code==="KeyB"&&C("boat"),D.code==="KeyK"&&z("keyboard"))});function k(D,V,q){if(l=D,u=q,E){const et=jt((performance.now()-E.at)/1200)*100;M.style.background="linear-gradient(90deg,#99702b "+et+"%,#102433ee "+et+"%)"}const I=Date.now();let F=!1;for(let et=n.length-1;et>=0;et--){const{boat:W,dx:Z,dz:J,born:B,color:L}=n[et],G=W.position,$=Math.max(0,(I-B)/1e3),T=jt(($-18)/45),N=jt(($-61)/14);if(N>=1){vi(G.x,G.z,l),i.remove(W),W.material.dispose(),n.splice(et,1),F=!0;continue}W.material.color.copy(c[L].color).multiplyScalar(1-.58*T),W.material.opacity=1-N,W.scale.set(1-N*.62,1-T*.74,.98-N*.4);const Y=.82*Math.exp(-$*.51)+.12,it=G.x+V*(Z*Y+u*.24+.08*Ki(l*.51+G.z)),ct=G.z+V*(J*Y-u*.21+.07*Jo(l*.72+G.x));zt(it,ct)<-.34&&(G.x=it,G.z=ct),G.y=Ir(G.x,G.z,l,u)+.022-.085*N,W.rotation.y+=V*(.08*Ki(l*.79+et)+.032),W.rotation.x=.095*Ki(l*1.7+G.z)+T*.21,W.rotation.z=.11*Jo(l*1.8+G.x)+N*.37}(F||n.length&&I>x)&&(g(),x=I+1e4);for(let et=r.length-1;et>=0;et--){const W=r[et],Z=W.stone.position;let J=!1;const B=Math.ceil(V/.012);for(let L=0;L<B&&!J;L++){const G=V/B;Z.x+=W.dx*W.speed*G,Z.z+=W.dz*W.speed*G,Z.y+=W.vy*G-4.9*G*G,W.vy-=9.8*G,W.stone.rotation.z+=G*13;const $=Ir(Z.x,Z.z,l,u);if(zt(Z.x,Z.z)>Z.y){J=!0;break}Z.y<=$&&W.vy<0&&(vi(Z.x,Z.z,l),W.count++,Z.y=$+.036,W.speed*=.855,W.vy=2.95*Math.pow(.8,W.count-1),J=W.speed<5.3,A(W.count+(W.count===1?" skip":" skips")+(J?" · sunk":"")),W.count===5&&p.score("skip"))}J&&(i.remove(W.stone),r.splice(et,1))}}return{restore:v,update:k,available:w,message:A,tap:(D,V)=>C("boat",new St(D/innerWidth*2-1,1-V/innerHeight*2))}}const{sin:Tn,cos:Fi,hypot:Jf,abs:sx}=Math,es=(i,t)=>zt(i,t)-oe(i,t),ox=()=>new X;function ax(i,t,e){const n=new ue,r=ox().set(0,1,0);function s(p,x,d){const g=new fr(p,new zf({color:x}),d);return g.count=0,g.frustumCulled=!1,i.add(g),g}const o=s(new Pn,11792383,120),a=s(new vn(1,1),8557998,100),c=[];let l=0,u=1,h=t.x,f=t.z,m=!1;return(p,x,d,g)=>{const v=t.x-h,y=t.z-f,_=Jf(v,y);h=t.x,f=t.z;const w=es(h,f),A=!g&&w<-.04&&t.y>=-.1&&t.y<1.8&&!oe(h,f);if(_>2?l=0:A&&!m&&vi(h+v*2,f+y*2,p),m=A,_>.001&&_<2&&(l+=_,l>(m?1.45:.72))){if(l=0,u*=-1,m)vi(h+v/_*.84,f+y/_*.84,p);else if(!g&&w>.3&&sx(t.y-w-1.72)<.17&&(Je(h,f)===3||d===4)){const C=Math.atan2(v,y);c.push({x:h+.119*u*Fi(C),z:f-.119*u*Tn(C),a:C,t:p}),c.length>50&&c.shift(),e("tracks")}}a.count=0;for(const C of c){const M=jt((C.t+42-p)/8);if(M)for(const E of[-1,1]){const z=C.x+.086*E*Tn(C.a),R=C.z+.086*E*Fi(C.a);n.position.set(h+Le(z-h),es(z,R)+.023,f+Le(R-f)),n.quaternion.setFromUnitVectors(r,r.clone().set(es(z-.1,R)-es(z+.1,R),.2,es(z,R-.1)-es(z,R+.1)).normalize()),n.rotateY(C.a),n.scale.set(E>0?.094:.077,.019,E>0?.129:.072).multiplyScalar(M),n.updateMatrix(),a.setMatrixAt(a.count++,n.matrix)}}a.instanceMatrix.needsUpdate=!0,o.count=0;for(const C of Aa){const M=p-C.z;if(!(M<0||M>.72))for(let E=0;E<15;E++){const z=E*2.4+C.x,R=.07+M*(.7+.36*Fi(E*5)),k=(2.5+.84*Tn(E*12))*M-4.9*M*M;if(k<0)continue;const D=C.x+R*Fi(z),V=C.y+R*Tn(z);n.position.set(D,Ir(D,V,p,x)+k,V),n.rotation.set(0,z,.61*Tn(E)),n.scale.set(.032,.076,.032).multiplyScalar(1-M),n.updateMatrix(),o.setMatrixAt(o.count++,n.matrix)}}o.instanceMatrix.needsUpdate=!0}}function lx(i,t){const e=new re,n=[],r=[];function s(f,m,p,x){n.push(...f,...m,...p);const d=new Pt(x);for(let g=0;g<3;g++)r.push(d.r,d.g,d.b)}let o;for(const[f,m,p]of[[-.36,.027,.018],[-.22,.088,.06],[.02,.145,.098],[.21,.112,.074],[.34,.02,.012]]){const x=Array.from({length:10},(d,g)=>[f,m*Fi(g*.62832),p*Tn(g*.62832)]);if(o)for(let d=0;d<10;d++){const g=(d+1)%10,v=[4675684,10004393,15245972,16777183,16777215][Math.min(d,9-d)];s(o[d],o[g],x[d],v),s(o[g],x[g],x[d],v)}o=x}for(const f of[-1,1]){s([-.31,.033*f,0],[-.55,.156*f,0],[-.458,0,0],15307090),s([-.31,.033*f,0],[-.458,0,0],[-.31,0,0],16761190),s([.1,-.02,.095*f],[-.061,-.086,.173*f],[.014,-.047,.084*f],15044666);for(let m=0;m<8;m++){const p=x=>[.208+.024*Fi(x*.7854),.032+.024*Tn(x*.7854),.078*f];s([.208,.032,.085*f],p(m),p(m+1),1512234)}}s([.05,.126,0],[-.15,.226,0],[-.19,.076,0],6449016),e.setAttribute("position",new Yt(n,3)),e.setAttribute("color",new Yt(r,3)),e.computeVertexNormals();const a={value:0},c=new we({side:2,vertexColors:!0,flatShading:!0});c.onBeforeCompile=f=>{f.uniforms.swimTime=a,f.vertexShader=`uniform float swimTime;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.z+=.135*pow(max(0.,.2-position.x),1.6)*sin(swimTime*12.+position.x*7.+float(gl_InstanceID));`)};const l=new fr(e,c,48),u=new ue;i.add(l),l.frustumCulled=!1;const h=Array.from({length:48},(f,m)=>(l.setColorAt(m,new Pt([16765600,10674139,16759671,13155327][m%4])),{a:m*2.39,r:4+8*Tn(m*9)**2,offset:0}));return(f,m)=>{a.value=f,h.forEach((p,x)=>{let{a:d,r:g}=p;const v=-1.37-3.34*Tn(x*6.68)**2+.17*Tn(f*2+x),y=Jf(12+g*Tn(d)-t.position.x,1+g*Fi(d)-t.position.z,v-t.position.y),_=jt((3.7-y)/2);p.offset=me.damp(p.offset,_,6,m),p.a+=m*(.19+p.offset*.54),d=p.a,g+=p.offset*(x%2?1:-1);const w=12+g*Tn(d),A=1+g*Fi(d);u.position.set(w,Math.max(v,zt(w,A)+.42),A),u.rotation.set(0,d,.11*Fi(f*2+x),"YXZ"),u.scale.setScalar(.81+.41*Tn(x*42)**2),u.updateMatrix(),l.setMatrixAt(x,u.matrix)}),l.instanceMatrix.needsUpdate=!0}}function cx(i,t){const e=new St,n=new Hn(1,1,{samples:t?0:2});n.texture.colorSpace=Cn,n.depthTexture=new bs(1,1);const r=new rc,s=new Wa(-1,1,1,-1,0,1),o={paint:{value:n.texture},depthMap:{value:n.depthTexture},paper:{value:dc()},size:{value:e}};o.dream={value:new X};const a=new fn({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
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
 }`});return r.add(new Zt(new si(2,2),a)),{tint(c,l,u){o.dream.value.set(c,l,u?1:0)},begin(){i.getDrawingBufferSize(e),(n.width!==e.x||n.height!==e.y)&&n.setSize(e.x,e.y),i.setRenderTarget(n)},finish(){i.setRenderTarget(null),i.render(r,s)}}}const Kf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Qf=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e?.length&&e.forEach(r=>{const s=Qf(r);n.appendChild(s)}),n},ux=(i,t={})=>{const n={...Kf,...t};return Qf(["svg",n,i])};const fx=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const $u=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const hx=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const dx=i=>{const t=hx(i);return t.charAt(0).toUpperCase()+t.slice(1)};const px=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Zu=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],ju=(i,{nameAttr:t,icons:e,attrs:n})=>{const r=i.getAttribute(t);if(r==null)return;const s=dx(r),o=e[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=px(i),c=$u(a)||$u(n)?{}:{"aria-hidden":"true"},l={...Kf,"data-lucide":r,...c,...n,...a},u=Zu(a),h=Zu(n),f=fx("lucide",`lucide-${r}`,...u,...h);f&&Object.assign(l,{class:f});const m=ux(o,l);return i.parentNode?.replaceChild(m,i)};const mx=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];const gx=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const xx=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const _x=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];const vx=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];const Mx=[["path",{d:"M7.001 15.085A1.5 1.5 0 0 1 9 16.5"}],["circle",{cx:"18.5",cy:"8.5",r:"3.5"}],["circle",{cx:"7.5",cy:"16.5",r:"5.5"}],["circle",{cx:"7.5",cy:"4.5",r:"2.5"}]];const yx=[["path",{d:"M20 6 9 17l-5-5"}]];const Sx=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const bx=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const Ex=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];const wx=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];const Tx=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const Ax=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];const Cx=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];const Rx=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const Px=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];const Dx=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];const Lx=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];const Ix=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const Fx=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const Ux=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const Nx=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Ox=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Bx=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];const zx=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Gx=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];const kx=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];const Vx=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const Hx=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];const Wx=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Xx=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const qx=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Yx=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const $x=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];const pc=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(o=>ju(o,{nameAttr:t,icons:i,attrs:e})),r&&Array.from(n.querySelectorAll("template")).forEach(a=>pc({icons:i,nameAttr:t,attrs:e,root:a.content,inTemplates:r})),t==="data-lucide"){const o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>ju(a,{nameAttr:"icon-name",icons:i,attrs:e})))}},{sin:Mr,cos:Dl,hypot:Ju}=Math,yr=(...i)=>new X(...i),dn=i=>document.getElementById(i),th=(i,t)=>zt(i,t)-oe(i,t),Ku=i=>Math.max(0,th(i.x,i.z));function Zx(i,t,e,n,r){const s=t.position,o=yr(),a=yr(),c=yr(),l=new _e;i.add(l);const u=dn("play"),h=dn("prevAction"),f=dn("nextAction");function m(){const rt=u.scrollWidth-u.clientWidth;h.disabled=u.scrollLeft<1,f.disabled=u.scrollLeft>rt-1,dn("rail").classList.toggle("overflowing",rt>1)}u.onscroll=m,u.addEventListener("wheel",rt=>{u.scrollWidth>u.clientWidth&&Math.abs(rt.deltaY)>Math.abs(rt.deltaX)&&(rt.preventDefault(),u.scrollLeft+=rt.deltaY)},{passive:!1});for(const[rt,K]of[[h,-1],[f,1]])rt.onclick=()=>u.scrollBy({left:K*u.clientWidth*.82,behavior:"smooth"});new ResizeObserver(m).observe(u);let p="",x=0,d=0,g=!1;const v=[],y=[],_=[],w=new vn(.132,1),A=new we({color:15857919}),C=new Ze({color:16773080});function M(rt,K){for(let ot=0;ot<9;ot++){const j=new Zt(w,C);j.position.copy(rt),j.scale.setScalar(K);const nt=2.4*ot;_.push({m:j,v:yr(Mr(nt)*1.2,1+Mr(ot*5)*1.3,Dl(nt)*1.2),size:K,age:0}),l.add(j)}}const E=new fn({transparent:!0,depthWrite:!1,vertexShader:`varying vec3 n;
   void main(){n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n;
   void main(){
    vec3 v=normalize(n);
    float edge=pow(1.-abs(v.z),1.5);
    float glint=smoothstep(.977,1.,dot(v,normalize(vec3(-.38,.56,.72))));
    vec3 rainbow=.57+.43*cos(8.*v.y+3.*v.x+4.*edge+vec3(0.,2.1,4.2));
    gl_FragColor=vec4(rainbow+.12+glint,.13+.85*edge+.76*glint);
    #include <colorspace_fragment>
   }`}),z=new ke(1,20,14);function R(){t.getWorldDirection(o),a.set(1,0,0).applyQuaternion(t.quaternion)}dn("bubbles").onclick=()=>{if(!g)return;R();const rt=6+Math.floor(Math.random()*7),K=Math.random()-.5;for(let ot=0;ot<rt;ot++){const j=new Zt(z,E);j.renderOrder=2,j.position.copy(s).addScaledVector(o,1.15+Math.random()*1.44).addScaledVector(a,(Math.random()-.5)*.93),j.position.y+=.48*Math.random()-.38,l.add(j);const nt=o.clone().multiplyScalar(.9+Math.random()*2).addScaledVector(a,K+1.5*(Math.random()-.5));nt.y+=.19+.66*Math.random(),y.push({m:j,v:nt,phase:Math.random()*6.28,age:0,r:.065+.165*Math.random()}),y.length>36&&l.remove(y.shift().m)}e("Tap a bubble to pop it")};function k(rt,K){t.updateMatrixWorld();for(const ot of y){if(c.copy(ot.m.position).project(t),c.z>1||c.z<0)continue;const j=innerHeight*ot.m.scale.x*t.projectionMatrix.elements[5]/(2*s.distanceTo(ot.m.position));if(Ju((1+c.x)*innerWidth/2-rt,(1-c.y)*innerHeight/2-K)<Math.max(18,j+6))return M(ot.m.position,.14),l.remove(ot.m),y.splice(y.indexOf(ot),1),r("pop"),!0}return!1}dn("snowball").onclick=()=>{if(!g||dn("snowball").hidden)return;R();const rt=new Zt(w,A);rt.position.copy(s).addScaledVector(o,.63).addScaledVector(a,.23),rt.position.y-=.22;const K=o.clone().multiplyScalar(13);K.y+=2.65,v.push({m:rt,v:K,age:0}),l.add(rt),v.length>10&&l.remove(v.shift().m)};const D=new _e;l.add(D);const V=[[0,1,0],[.94,.19,0],[0,-1.43,0],[-.94,.19,0]];for(let rt=0;rt<4;rt++){const K=new re;K.setAttribute("position",new Yt([...V[rt],...V[(rt+1)%4],0,.11,.23],3)),D.add(new Zt(K,new Ze({side:2,color:[16757053,11806241,15882533,16773059][rt]})))}function q(rt,K){const ot=new re;ot.setAttribute("position",new Pe(new Float32Array(rt*3),3));const j=new ka(ot,new mo({color:K}));return j.frustumCulled=!1,l.add(j),j}const I=q(18,16773583),F=q(20,16759122),et=Array.from({length:5},(rt,K)=>{const ot=new Zt(new Pn(1),new Ze({color:K%2?16770721:16735794}));return ot.scale.set(.26,.086,.05),l.add(ot),ot});let W=!1,Z=0,J=0,B=0,L=0;const G=yr(),$=yr(),T=yr();function N(rt){W=rt,D.visible=I.visible=F.visible=rt;for(const K of et)K.visible=rt;dn("kite").lastChild.textContent=rt?"Reel in":"Fly kite",rt||(Z=J=B=0)}dn("higher").onclick=()=>{!W||J>=3||(J++,n(.46+J*.15),e("Kite line · "+[12,19,27,36][J]+" m"))},N(!1),dn("kite").onclick=()=>{if(g){if(W){N(!1),n(L);return}L=t.rotation.x,R(),G.copy(o),G.y=0,G.normalize(),N(!0),n(.42)}};function Y(rt){if(!W)return;Z=me.damp(Z,1,1.4,rt),B=me.damp(B,J,1.4,rt),B>2.85&&d>.6&&r("kite");const K=Mr(x*1.12)*(.5+d*1.1),ot=2.7+d*6+.55*Mr(x*2.16)+B*7.8,j=2+Z*(8+B*2.6);D.position.copy(s).addScaledVector(G,j),D.position.x+=Z*(K*G.z+d*1.5),D.position.z-=Z*K*G.x,D.position.y=Math.max(Ku(D.position)+2.4,s.y+1+Z*ot),D.lookAt(s),D.rotateZ(.24*K),D.rotateX(-.15+.09*Dl(x*3));const nt=I.geometry.attributes.position,at=F.geometry.attributes.position;$.set(.33,-.46,-.48).applyQuaternion(t.quaternion).add(s);for(let ft=0;ft<nt.count;ft++){const U=ft/(nt.count-1);c.lerpVectors($,D.position,U),nt.setXYZ(ft,c.x,c.y-U*(1-U)*Z*(3-d*2),c.z)}T.set(0,-1.43,0).applyQuaternion(D.quaternion).add(D.position);for(let ft=0;ft<at.count;ft++){const U=ft/(at.count-1),vt=.53*U*Mr(x*4-U*6);if(c.set(T.x+U*d*2.3+vt*G.z,T.y-U*2.64,T.z-vt*G.x),at.setXYZ(ft,c.x,c.y,c.z),ft%4===3){const xt=et[(ft-3)/4];xt.position.copy(c),xt.quaternion.copy(D.quaternion),xt.rotateZ(vt)}}nt.needsUpdate=at.needsUpdate=!0}function it(){N(!1),u.scrollLeft=0;for(const rt of[v,y,_]){for(const{m:K}of rt)l.remove(K);rt.length=0}}function ct(rt,K,ot,j,nt){x=rt,d=ot,g&&!nt&&it(),g=nt,dn("bubbles").hidden=!nt,dn("snowball").hidden=!nt||j!==4&&Je(s.x,s.z)!==3,dn("kite").hidden=!nt||j===3,dn("higher").hidden=!nt||!W||J>=3||j===3;const at=Array.from(u.children).filter(ft=>!ft.hidden).map(ft=>ft.id).join();if(u.hidden=!at,at!==p&&(p=at,m()),!!nt){W&&j===3&&(N(!1),e("Kite reeled in for the storm")),Y(K);for(const ft of[v,y,_])for(let U=ft.length-1;U>=0;U--){const vt=ft[U],{m:xt,v:wt}=vt,H=xt.position;vt.age+=K;const b=vt.age;let S=!1;ft===y?(wt.x=me.damp(wt.x,d*1.9+.27*Mr(rt*2+vt.phase),1.2,K),wt.y=me.damp(wt.y,.42+.22*Mr(rt+vt.phase),1.5,K),wt.z=me.damp(wt.z,-d*.76,1,K),xt.scale.setScalar(vt.r*jt(b*3)),S=b>6+2*Dl(vt.phase)):wt.y-=K*9.8,H.addScaledVector(wt,K),H.x=s.x+Le(H.x-s.x),H.z=s.z+Le(H.z-s.z),ft===_?(xt.scale.setScalar(vt.size*jt(1-b*2)),S=b>.5):(H.y<=Ku(H)+xt.scale.x*(ft===v?.13:1)||b>9||ft===v&&Wn.some(([O,Q,dt])=>Math.abs(O-H.x)<dt+.12&&Ju(O-H.x,Q-H.z)<dt+.12&&H.y<th(O,Q)+(dt>.5?dt*1.2:5)))&&(H.y<.18&&(vi(H.x,H.z,rt),ft===v&&r("splash")),S=!0),S&&(ft!==_&&M(H,ft===v?.37:.12),l.remove(xt),ft.splice(U,1))}}}return{update:ct,reset:it,pop:k}}const{sin:xn,cos:Ms,hypot:aa}=Math;function jx(i,t){const e=Math.random,n=me.smoothstep,r=new fr(new si,new fn({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p; varying vec3 tint;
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
   }`}),12);r.visible=!1,r.frustumCulled=!1,r.renderOrder=2,i.add(r);const s=t.position,o=new X,a=new ue,c=new Pt;let l=3+e()*5,u=0,h=0,f,m,p,x,d=[];function g(){t.getWorldDirection(o);for(let v=0;v<8;v++){const y=Math.atan2(o.x,o.z)+(e()-.5)*1.1,_=5+e()*5;if(f=Le(s.x+_*xn(y)),m=Le(s.z+_*Ms(y)),p=Math.max(Math.max(0,zt(f,m))+1.55,s.y-.55),!(Math.abs(p-s.y)>2.6||oe(f,m)>.2||aa(f+8,m-25)<6||Wn.some(([w,A,C])=>aa(w-f,A-m)<C+1))){u=0,h=5+e()*4,x=e()<.5?-1:1,r.count=7+Math.floor(e()*6),d=Array.from({length:r.count},()=>({phase:e()*6.28,r:.38+e()*.91,speed:1.1+e()*.8,escape:e()*6.28,lift:e()*1.8,delay:e()*.8})),r.visible=!0;return}}l=3}return(v,y,_)=>{if(!y||s.y<0){r.visible&&(r.visible=!1,l=3+e()*5);return}if(!r.visible&&(l-=v,l<=0&&g(),!r.visible))return;u+=v;const w=s.x+Le(f-s.x),A=s.z+Le(m-s.z);if(aa(s.x-w,s.z-A)<2.7&&(h=Math.min(h,u)),u>h+4){r.visible=!1,l=18+e()*32;return}d.forEach(({phase:C,r:M,speed:E,escape:z,lift:R,delay:k},D)=>{const V=C+x*E*u,q=n(u-h-k,0,3.2),I=M*(1-.65*q),F=w+I*xn(V)+q*(4*xn(z)+_*2)+.36*xn(u),et=A+I*Ms(V)+q*4*Ms(z),W=p+.52*xn(V*1.45+C)+.27*xn(u*1.7)+R*q;a.position.set(F,Math.max(W,zt(F,et)+.26),et),a.quaternion.copy(t.quaternion);const Z=.5+.5*xn(u*(2+E)+C),J=n(u-k,0,1.1)*(1-n(q,.28,1))*(.18+.82*Z);a.scale.setScalar(.39+.22*Z),a.updateMatrix(),r.setMatrixAt(D,a.matrix),r.setColorAt(D,c.setRGB(.87+.13*xn(C),.95,.16).multiplyScalar(J))}),r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0}}function jl(i,t,e){const n=new fr(t,new we({side:2,flatShading:!0}),e);n.frustumCulled=!1,i.add(n);const r=new ue,s=new Pt;return{begin(){n.count=0},add(o,a,c,l,u,h,f,m,p=0,x=0){r.position.set(c,l,u),r.scale.set(h,f,m),r.rotation.set(x,p,0),r.updateMatrix(),r.matrix.premultiply(o.matrix),n.setMatrixAt(n.count,r.matrix),n.setColorAt(n.count++,s.set(a))},end(){n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}}}function Jx(i){const t=new ue,e=jl(i,new vn,15),n=new re,r=[],s=[[.07,0],[.18,.21],[.08,.37],[-.12,.53],[-.06,.36],[-.17,.32],[-.1,.21],[-.21,.14],[-.1,0]];for(let a=1;a<s.length;a++){const[c,l]=s[a-1],[u,h]=s[a];r.push(.04,.05,.18,c,0,l,u,0,h)}n.setAttribute("position",new Yt(r,3)),n.computeVertexNormals();const o=jl(i,n,10);return(a,c)=>{if(e.begin(),o.begin(),c)for(let l=0;l<5;l++){const u=a*(.48+l*.037)+l*4,h=6+l*1.45;t.position.set(6+h*xn(u),4.65+1.6*xn(u*3+l),2+h*Ms(u)),t.rotation.set(0,u,.34*Ms(u*3+l),"YXZ"),t.updateMatrix(),e.add(t,3286067,0,0,0,.18,.081,.085);for(const f of[-1,1])e.add(t,2170158,.087,.075,f*.046,.036,.08,.025),o.add(t,3548990,0,0,0,1,1,f,-f*.14,-f*(.2+.95*xn(a*19+l)))}e.end(),o.end()}}function Kx(i,t,e){const n=new ue,r=jl(i,new vn(1,1),48),s=[5,19,34].map((o,a)=>({s:o,x:t(o),side:a===1?-1:1,away:!1,phase:0}));return(o,a,c)=>{r.begin(),s.forEach((l,u)=>{const{s:h,x:f,side:m}=l,p=aa(f-c.x,h+c.z);p<3&&(l.away=!0),p>5&&(l.away=!1);const x=t(h)+m*(l.away?2.93:.52*xn(o*.56+u));if(l.x=me.damp(f,x,l.away?3:1,a),l.phase+=Math.abs(l.x-f)*17,p>13)return;const d=[3845025,7898303,13992260][u];n.position.set(l.x,e(l.x,h)+.092,-h),n.rotation.y=x<f?Math.PI:0,n.rotation.z=Math.atan2(e(l.x+.15,h)-e(l.x-.15,h),.3)*Ms(n.rotation.y),n.updateMatrix();const g=(...v)=>r.add(n,...v);g(d,0,0,0,.21,.071,.084),g(d,.207,.028,0,.109,.067,.088);for(let v=0;v<6;v++)g(d,-.19-.073*v,0,v*.019*xn(l.phase-v*.6+o),.091,.045-.006*v,.05-.007*v);for(const v of[-1,1]){g(16765561,.248,.06,v*.069,.023,.023,.017),g(2103593,.252,.06,v*.083,.01,.018,.006);for(const y of[-1,1])g(d,y*.12,-.05,v*.096,.034,.032,.092,.72*y*v*xn(l.phase),v*.39)}}),r.end()}}const qi=new we({color:16499555,metalness:.42,roughness:.34,emissive:7418624}),Ko=new we({color:9520675}),Qu=new we({color:4006171}),Qx=new Ze({color:16767844}),t_=new un,e_=new Me(.093,.093,.03,14);function eh(){const i=new _e,t=new _e,e=new _e;i.add(t,e),t.position.set(0,.59,-.364);function n(l,u,h,f,m,p,x,d){const g=new Zt(t_,d);return g.position.set(u,h,f),g.scale.set(m,p,x),l.add(g),g}n(i,0,.083,0,1.16,.08,.72,Qu);for(let l=-2;l<=2;l++)n(i,l*.21,.127,0,.201,.022,.66,Ko);for(const l of[-1,1]){n(i,l*.572,.29,0,.07,.58,.76,Ko);for(let u=0;u<3;u++)n(i,0,.104+u*.192,l*.36,1.223,.182,.065,Ko);for(const u of[-1,1])n(i,l*.44,.305,u*.377,.082,.61,.055,qi);n(t,l*.44,.129,.364,.092,.263,.827,qi)}n(i,0,.041,0,1.247,.067,.803,qi);for(const l of[-1,1])n(i,0,.563,l*.36,1.247,.067,.083,qi),n(i,l*.575,.563,0,.097,.067,.72,qi);n(t,0,.126,.364,1.224,.242,.786,Ko),n(t,0,.235,.364,1.27,.059,.82,qi),n(t,0,0,.773,.19,.238,.061,qi),n(t,0,-.014,.811,.046,.088,.015,Qu);for(let l=0;l<12;l++){const u=new Zt(e_,l%3?qi:Qx);u.position.set(.46*Math.sin(l*13),.56+.102*Math.cos(l*7)**2,.241*Math.cos(l*31)),u.rotation.x=Math.sin(l*5)*.61,e.add(u)}let r=0,s=1/0,o,a;function c(l,u,h="vault"){if(o!==h?(o=h,s=1/0,r=u?-1.91:0):u&&!a&&(s=0),a=u,r=me.damp(r,u?-1.91:0,6,l),t.rotation.x=r,s+=l,e.visible=u&&s<.72,e.visible){const f=me.clamp((s-.15)/.57,0,1);e.position.y=f*.98,e.rotation.y=f*2;for(const m of e.children)m.scale.setScalar(1-f*f)}}return e.visible=!1,{group:i,update:c}}const or=[["Honeycap","Amber Fields",15310134],["Sunplum","Emerald Jungle",16742484],["Fan cap","Emerald Jungle",16671103],["Thorn pear","Sunstone Desert",15287672],["Ember root","Sunstone Desert",15697982],["Frostberry","Frostpeak",6786047],["Snowcap","Frostpeak",13036799],["Prismcap","Violet Grotto",15373823],["Glowbell","Caves",6946764]];function tf(i,t){return[[0,0,1,1,2,2,3,3,19,19],[0,1,1,3,20,20,20,21,21,21],[0,0,0,1,22,22,22,23,23,23],[0,0,1,1,24,24,24,25,25,25]][i][Math.floor(t*10)]}function n_(i,t){const e=or[i-19][2];if([19,21,25].includes(i))for(let n=0;n<3;n++){const r=[0,-.22,.19][n],s=[-.09,.12,.16][n],o=[.46,.26,.32][n],a=(n-1)*.21;t(r,o*.45,s,.057,o*.62,.057,16768939,a),t(r-a*o*.4,o-.033,s,o*.54,.052,o*.5,16768159,a),t(r-a*o*.4,o+.033,s,o*.61,o*(i===21?.2:.37),o*.53,e,a)}else if(i===23){for(let n=0;n<3;n++)t(.12*(n-1),.1,.052*n,.111,.21,.104,e,(1-n)*.44);for(let n=0;n<4;n++)t(.09*(n-1.5),.36,0,.045,.28,.064,10597195,(1.5-n)*.51,n*.15)}else{const n=i===22;for(let r=0;r<3;r++){const s=.19*(r-1);t(s,.21,.07*r,n?.16:.19,n?.34:.09,.095,n?4955521:5736012,-s*3.4,r*.45);const o=n?.53:.36;t(s*1.29,o,.07*r,.108,n?.155:.103,.107,e,-s*2),i===24&&t(s*1.29,o+.107,.07*r,.059,.029,.059,12116735)}}}const la=[["Acorn cakes",[[2,2]],2],["Grilled fish",[["fish",1]],4],["Honeycap crumble",[[19,1],[2,1]],4,"forage"],["Sunplum skewers",[[20,1],[21,1]],5,"angler"],["Dune stew",[[22,1],[23,1]],5,"forage"],["Frostberry buns",[[24,1],[25,1]],5,"angler"],["Glowbell chowder",[[27,1],["fish",1]],6,"glow"],["Prism tea",[[26,1]],0,"prism"],["Horizon feast",[[19,1],[20,1],[22,1],[24,1]],10,"feast"]],Hs={forage:"Double picked produce",angler:"Quick bites without worms",glow:"Brighter shadows",prism:"30 seconds of shifting colours · stop anytime",feast:"Double produce and quick bites"};function i_(i,t){return i[1].map(([e,n])=>{const r=e==="fish"?[4,5,6,7].find(o=>t[o]):e,s=e==="fish"?"fish":e===2?n===1?"acorn":"acorns":or[e-19][0];return{item:r,n,name:s,have:t[r]||0,place:e==="fish"?"Glasswater Lake":e===2?"Amber Fields":or[e-19][1]}})}const{PI:ns,sin:ei,cos:ir,hypot:Qo,exp:r_}=Math,Ll=(i,t,e)=>r_(-(((i-t)/e)**2)),Js=i=>2.21+4.5*Ll(i,6,5.2)+5.75*Ll(i,21,4.35)+4.88*Ll(i,36,4.74),wn=i=>1.24*ei(i*.247),Cr=(i,t)=>.083*ir(i*2.36+t)+.176*ei(t*.84)+.07*ir(i*4-t*.5)-.045*t,In=i=>document.getElementById(i);function s_(){let i=18713;const t=()=>(i=i*16807%2147483647)/2147483647,e=new rc,n=new Map;e.background=new Pt(463905),e.fog=new Ba(1057849,.047);const r=new we({vertexColors:!0,roughness:.69,side:2,flatShading:!0}),s=new Ze({vertexColors:!0,side:2});function o(I,F){const et=new Float32Array(I.attributes.position.count*3);for(let W=0;W<et.length;W+=3)F.toArray(et,W);I.setAttribute("color",new Pe(et,3))}function a(I,F,et,W,Z,J,B,L,G=0,$=r){const T=I.index?I.toNonIndexed():I.clone();T.deleteAttribute("uv"),T.deleteAttribute("normal"),T.scale(J,B,L).rotateY(I===g?t()*ns:0).rotateZ(G).translate(et,W,Z),o(T,new Pt(F).multiplyScalar(.74+t()*.41)),n.has($)||n.set($,[]),n.get($).push(T)}const c=[],l=[],u=32;function h(I,F,et){c.push(...I,...F,...et);const W=new Pt(5466492).lerp(new Pt(5849949),t()*.66).multiplyScalar(.68+t()*.43);for(let Z=0;Z<3;Z++)l.push(...W.toArray())}let f;for(let I=0;I<=92;I++){const F=I*.5-4,et=wn(F),W=Js(F),Z=[];for(let J=0;J<u;J++){const B=J*ns*2/u,L=1+.079*ei(5*B+F*.6)+.092*t(),G=et+W*ir(B)*L;Z.push([G,1.28+F*-.045+(W*.91+1)*ei(B)*L,-F])}if(f)for(let J=0;J<u;J++){const B=(J+1)%u;h(f[J],Z[J],f[B]),h(Z[J],Z[B],f[B])}if(I===0||I===92)for(let J=0;J<u;J++)h(Z[J],Z[(J+1)%u],[et,1.4-F*.045,-F]);f=Z}const m=new re;m.setAttribute("position",new Yt(c,3)),m.setAttribute("color",new Yt(l,3)),m.computeVertexNormals(),e.add(new Zt(m,r));const p=new si(23,46,72,154).rotateX(-ns/2).translate(0,0,-19),x=p.attributes.position;for(let I=0;I<x.count;I++)x.setY(I,Cr(x.getX(I),-x.getZ(I)));p.computeVertexNormals();const d=new we({color:4608098,roughness:.48});d.onBeforeCompile=I=>{I.vertexShader=`varying vec3 groundPos;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=position;`),I.fragmentShader=`varying vec3 groundPos;
`+I.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=groundPos.xz;
   float stripe=sin(p.y*5.+p.x*2.+2.*sin(3.*p.x+p.y)+.55*sin(p.x*14.));
   diffuseColor.rgb*=.91+.15*stripe+.07*sin(p.x*27.+stripe)*sin(p.y*41.);
  `)},e.add(new Zt(p,d));const g=new Va,v=new Mi(1,1,8),y=new Me(.86,1,1,6),_=new ke(1,10,5,0,ns*2,0,ns/2);for(let I=0;I<640;I++){const F=t()*44-3,et=Js(F),W=wn(F)+(I%2?1:-1)*(et-.04-t()*.86),Z=Cr(W,F),J=.14+t()**2*1.08;if(a(g,4741481,W,Z,-F,J,J*1.21,J*.79,t()),I%2===0){const B=(t()-.5)*1.6,L=(.31+t()**3*2.36)*Math.min(1,et*.19);a(v,7235448,wn(F)+et*B,1.3-.045*F+(et*.91+1)*Math.sqrt(1-B*B)-L*.26,-F,L*.19,L,L*.19,ns)}}const w=[],A=[],C=[26,27].map(I=>new Ze({color:or[I-19][2],side:2})),M=new we({color:16768187});for(let I=0;I<23;I++){const F=.7+I*1.82,et=wn(F),W=Js(F),Z=I%2?1:-1,J=et+Z*(W-1.06),B=Cr(J,F),L=F<14?3597823:F<29?12680959:16758349;for(let N=0;N<8;N++){const Y=J+t()-.5,it=-F+t()-.5,ct=(.25+t()**2*1.7)*Math.min(1,W*.23),rt=ct*.159+.042,K=Z*(.17+t()*.41);a(y,L,Y,B+ct*.34,it,rt,ct*.84,rt,K),a(v,L,Y-.546*ct*ei(K),B+ct*.34+.546*ct*ir(K),it,rt*.94,ct*.274,rt*.94,K,s)}if(I%3===0){const N=new vs(L,23,9,1.62);N.position.set(J-Z*.84,B+1.38,-F),e.add(N),w.push(N)}const G=F>=14&&F<29?26:27,$=new _e,T=et+Z*Math.min(1.7,W*.55);$.position.set(T,Cr(T,F),-F);for(let N=0;N<4;N++){const Y=.54-N*.095,it=N?.32*ir(N*2.4):0,ct=N?.28*ei(N*2.4):0,rt=new Zt(y,M),K=new Zt(_,C[G-26]);rt.scale.set(.052,Y+.06,.052),rt.position.set(it,Y*.5-.03,ct),K.scale.set(Y*.55,Y*(G===26?.68:.4),Y*.55),K.position.set(it,Y,ct),K.rotation.z=.17*ei(I+N),$.add(rt,K)}e.add($),A.push({patch:$,type:G})}for(const[I,F]of n){const et=ho(F);et.computeVertexNormals(),e.add(new Zt(et,I))}const E=new vs(16762234,8,8,1.58);e.add(E,new Gf(12241404,7954552,.77));const z=new re,R=[];for(let I=0;I<310;I++){const F=t()*42;R.push(wn(F)+Js(F)*(t()-.5)*1.64,t()*4-F*.045,-F)}z.setAttribute("position",new Yt(R,3));const k=new wf(z,new sc({color:16772249,size:.038,transparent:!0,opacity:.85}));e.add(k);const D=eh();D.group.position.set(wn(37),Cr(wn(37),37),-37),D.group.scale.setScalar(1.39),e.add(D.group);const V=new vs(16755249,9,8);V.position.copy(D.group.position),V.position.y+=1.4,V.position.z+=.8,e.add(V);const q=[6,21].map((I,F)=>{const et=new Zt(new Pn(.322),new we({color:F?16742634:7929855,emissive:F?10103954:34961,metalness:.35,roughness:.26}));return et.position.set(wn(I),1,-I),et.scale.y=1.66,e.add(et),et});return{lizards:Kx(e,wn,Cr),scene:e,torch:E,nodes:q,relic:D,lights:w,specks:k,patches:A}}function o_(i,t,e,n){let r,s=null,o=-1;const a=i.position,c=t.trail.caps??={};let l=-1;In("pickCap").onclick=()=>{if(!s||l<0||c[l]>Date.now())return;const{type:p,patch:x}=r.patches[l],d=t.active("forage")?2:1;t.items[p]+=d,c[l]=Date.now()+18e4,x.visible=!1,l=-1,In("pickCap").hidden=!0,t.save(),e("+"+d+" "+or[p-19][0])};function u(p,x){r??=s_(),s={pos:a.clone(),yaw:p,pitch:x},a.set(0,1.66,0),n(0,-.082),document.body.classList.add("below"),In("underground").hidden=!1,e("Follow the crystals into the mountain")}function h(){s&&(a.copy(s.pos),n(s.yaw,s.pitch),s=null,document.body.classList.remove("below"),In("underground").hidden=!0)}In("returnPit").onclick=h,In("claim").onclick=()=>{o<0||(o===2?(t.loot("vault",[[14,30],[17,1]]),e("30 gold coins · Crown of the deep")):(t.loot("gem"+o,[[15+o,1]]),e(o?"Violet geode found":"Glowstone found")),In("claim").hidden=!0,o=-1)};function f(p,x,d,g,v){const y=g*v/Math.max(1,Qo(p,x)),_=me.clamp(-a.z+(p*ir(d)-x*ei(d))*y,-2.7,40.6),w=Js(_)-1.22,A=me.clamp(a.x+(p*ei(d)+x*ir(d))*y,wn(_)-w,wn(_)+w);Qo(A-wn(37),_-37)>1.34&&(a.x=A,a.z=-_),a.y=Cr(a.x,-a.z)+1.64}function m(p,x,d){const{scene:g,lights:v,torch:y,nodes:_,relic:w,specks:A}=r;r.lizards(x,d,a),y.position.copy(a),y.position.y-=.24,v.forEach((R,k)=>R.intensity=22+3*ei(x*1.7+k)),A.position.y=.25*ei(.67*x);const C=-a.z;let M=2.75;l=-1;const E=Date.now();r.patches.forEach(({patch:R},k)=>{R.visible=!(c[k]>E);const D=Qo(a.x-R.position.x,a.z-R.position.z);R.visible&&D<M&&(M=D,l=k)}),In("pickCap").hidden=l<0,l>=0&&(In("pickCap").textContent="Pick "+or[r.patches[l].type-19][0]),In("region").textContent=C<14?"Glowstone Hollow":C<29?"Violet Grotto":"Amber Vault",o=-1,_.forEach((R,k)=>{R.visible=!t.opened["gem"+k],R.rotation.y=x,R.position.y=1.24+.16*ir(x*2)+R.position.z*.045,R.visible&&a.distanceTo(R.position)<2.89&&(o=k)});const z=!!t.opened.vault;!z&&Qo(a.x-wn(37),C-37)<3.3&&(o=2),w.update(d,z),In("claim").hidden=o<0,In("claim").lastChild.textContent=o===2?"Open chest":"Collect gem",p.render(g,i)}return{enter:u,leave:h,move:f,render:m,active:()=>!!s}}const{sin:Fn,cos:Sr,hypot:Ws,abs:br,PI:is}=Math,ui=i=>document.getElementById(i),a_={0:"Stone",8:"Earthworm",9:"Copper ore",10:"Iron ore",11:"Ammonite fossil",12:"Quartz crystal",13:"Fossil tooth"},l_=["Topsoil","Clay","Sandstone","Shale","Bedrock"];function c_(i,t,e,n,r,s,o){const a=t.position,c=new X;let l=[],u=!1,h=0,f=0,m=0,p=-10,x=null,d=!1;function g(K,ot){return Math.max(br(K),br(ot))>84||zt(K,ot)<.78||br(K+8)<4.05&&br(ot-25)<4.79||ot>27&&ot<38&&br(K+1.65-.24*(ot-29))<.88||l.some(j=>Ws(j.x-K,j.z-ot)<1.86)?!0:Wn.some(([j,nt,at])=>br(K-j)<at+.62&&Ws(K-j,ot-nt)<at+.62)}const v=Y1(zt,e.soil,g),y=(K,ot)=>zt(K,ot)-oe(K,ot),_=!e.soil.caches,w=e.soil.caches??=[];if(_)for(const[K,ot]of Object.entries(e.soil.edits).sort((j,nt)=>nt[1]-j[1])){if(ot<3.6)break;const j=K%265*2/3-88,nt=Math.floor(K/265)*2/3-88;w.some(at=>Ws(at.x-j,at.z-nt)<4.5)||w.push({x:j,z:nt})}const A=eh();i.add(A.group);let C=null,M=0;function E(){w.some(K=>Ws(K.x-f,K.z-m)<4.5)||w.push({x:f,z:m})}ui("treasure").onclick=()=>{!C||e.opened[C]||(e.loot(C,[[14,8],[18,1]]),n("8 gold coins · Trilobite fossil"),ui("treasure").hidden=!0)};function z(K){C=null;let ot=6.4;for(let j=0;j<w.length;j++){const nt=w[j],at=Ws(a.x-nt.x,a.z-nt.z);at>=ot||oe(nt.x,nt.z)<3.57||(ot=at,C="cache"+j,A.group.position.set(nt.x,y(nt.x,nt.z)+.05,nt.z))}A.group.visible=!!C,A.update(Math.max(0,h-M),!!e.opened[C],C),M=h,ui("treasure").hidden=!K||!C||!!e.opened[C]||!!x,ui("descend").hidden=!K||!!x||Math.max(oe(a.x,a.z),oe(f,m))<5.7}const R=new re().setAttribute("position",new Pe(new Float32Array(291),3)),k=new ka(R,new mo({color:16765047,transparent:!0,opacity:.89}));k.frustumCulled=!1,i.add(k);const D=new _e;i.add(D);function V(K,ot,j,nt,at=0){const ft=new Zt(ot,new we({color:j,side:2,roughness:.66}));return ft.position.set(0,nt,at),K.add(ft),ft}V(D,new Me(.025,.023,.86,9),10643001,0),V(D,new Me(.042,.032,.137,10),4476506,-.385);const q=new If;q.moveTo(-.142,0),q.lineTo(-.129,-.188),q.quadraticCurveTo(-.104,-.271,0,-.319),q.quadraticCurveTo(.104,-.271,.129,-.188),q.lineTo(.142,0),q.closePath(),V(D,new fc(q,{depth:.009,bevelSize:.005,bevelThickness:.006,bevelSegments:2}),10464690,-.433),V(D,new un(.278,.027,.039),3688785,-.441);const I=new fr(new vn(1,0),new we({color:9981996}),29);I.frustumCulled=!1,i.add(I);const F=new ue,et=new X,W=new Map;for(const K of[0,8,9,10,11,12,13]){const ot=new _e;if(K===11||K===8){const j=[];for(let nt=0;nt<=48;nt++){const at=nt*.29,ft=.016+nt*.0041;j.push(K===11?new X(Sr(at)*ft,Fn(at)*ft,0):new X(nt*.009-.21,Fn(at*.64)*.052,0))}V(ot,new Ha(new uc(j),64,K===11?.042:.026,9,!1),K===11?16768150:16291201,0),K===11&&V(ot,new Me(.223,.214,.063,28).rotateX(is/2),8608055,0,-.041)}else if(K===13)V(ot,new Mi(.117,.338,10).rotateZ(is),16772027,0),V(ot,new un(.27,.081,.165),7754300,.161);else if(K===12)for(let j=-1;j<=1;j++){const nt=V(ot,new Pn(.116),10415871,0);nt.scale.y=2.13,nt.position.x=j*.09,nt.rotation.z=-j*.46}else if(V(ot,new Va(.174),7431771,0),K)for(let j=0;j<9;j++){const nt=V(ot,new vn(.061),K===9?16090934:10134717,.119*Fn(j*2),.128*Sr(j*2));nt.position.x=.104*Fn(j*5)}i.add(ot),ot.visible=!1,W.set(K,ot)}let Z=null,J=3.05,B=null;function L(K=!1){if(!d||x)return;u||(u=!0);const ot=y(f,m);oe(f,m)>=3.6&&E();const{changed:j,fresh:nt,level:at}=v(f,m,K);if(!j){it=null,n(K?"Already filled":"Bedrock · move to widen the pit");return}if(B=-jt(Math.atan2(a.y-y(f,m),J),.46,1.42),o(B),et.set(f,ot,m),p=h,s.shadowMap.needsUpdate=!0,Z=null,nt){const ft=Math.abs(Math.floor(f/3)*17+Math.floor(m/3)*5);if(at===2&&ft%3===0){Z=0;for(let U=0;U<12;U++){const vt=U*2.4,xt=f+2.94*Fn(vt),wt=m+2.94*Sr(vt);if(!g(xt,wt)&&oe(xt,wt)<.16){r.burrow(xt,wt),Z=null,n("A rabbit bolted from its burrow!");break}}}else Z=[0,8,ft%2?0:8,9,11,10,12,ft%2?9:11,13][Math.min(8,at)],n("+1 · "+a_[Z])}oe(f,m)>=3.6&&E(),e.dug(Z)}let G=null;function $(){if(oe(a.x,a.z)<.32||x)return;if(G&&oe(G.x,G.z)<.05&&G.distanceTo(a)<13&&!g(G.x,G.z)){x={start:a.clone(),end:G.clone(),at:h},o(-.48),Y();return}const K=Math.atan2(c.x,c.z);for(let ot=1;ot<=20;ot+=.45)for(let j=0;j<24;j++){const nt=K+j*(j%2?1:-1)*is/24,at=a.x+Fn(nt)*ot,ft=a.z+Sr(nt)*ot;if(!g(at,ft)&&oe(at,ft)<.05){x={start:a.clone(),end:new X(at,y(at,ft)+1.72,ft),at:h},o(-.31),Y();return}}n("Fill beneath your feet to climb up")}function T(){if(!x)return!1;const K=jt((h-x.at)/1.3);return a.lerpVectors(x.start,x.end,me.smoothstep(K,.45,1)),a.y=N(x.start.y,x.end.y,K),K>=1&&(x=null),!0}function N(K,ot,j){const nt=Math.max(K,ot)+.86;return K+(nt-K)*me.smoothstep(j,0,.55)-(nt-ot)*me.smoothstep(j,.78,1)}function Y(){u=!1,it=null,B=null}let it=null;const ct=ui("dig");ct.onpointerdown=K=>{K.button===0&&(ct.setPointerCapture(K.pointerId),it=h+.58,L())},ct.onlostpointercapture=()=>it=null,ct.onclick=K=>{K.detail===0&&L()},ui("fill").onclick=()=>L(!0),ui("finish").onclick=Y,ui("climb").onclick=$,addEventListener("keydown",K=>{K.repeat||(K.code==="KeyF"&&!ct.hidden&&!document.body.classList.contains("below")&&(it=h+.58,L()),K.code==="Escape"&&Y())}),addEventListener("keyup",K=>{K.code==="KeyF"&&(it=null)}),addEventListener("blur",()=>it=null);function rt(K,ot,j,nt){h=K,l=j,t.getWorldDirection(c);const at=Math.atan2(c.x,-c.z);B!==null&&br(B-t.rotation.x)>.015&&(B=null),B===null&&(J=jt(3.05+Math.min(0,t.rotation.x+.68)*3.88,.03,3.05)),f=a.x+Fn(at)*J,m=a.z-Sr(at)*J,d=ot&&!x&&!g(f,m);const ft=oe(f,m),U=oe(a.x,a.z);if(!x&&ot&&U<.01&&!g(a.x,a.z)&&(G=a.clone(),G.y=zt(a.x,a.z)+1.72),!ot&&!x&&U<.08&&Y(),it!==null&&h>=it&&(it=h+.36,d&&L()),z(ot),nt("dig",d,u?"Scoop":"Dig"),nt("fill",d&&ft>.02,"Fill in"),nt("climb",U>.32&&!x,"Climb out"),nt("finish",u,"Done"),ui("soil").hidden=!u,ui("soil").textContent=d?l_[ft<.61?0:ft<1.9?1:ft<3.3?2:ft<4.85?3:4]+" · "+ft.toFixed(1)+" m  /  6 m":"Aim at open ground",k.visible=u&&d,k.visible){const wt=R.attributes.position;for(let H=0;H<=96;H++){const b=f+.98*Sr(H*is/48),S=m+.98*Fn(H*is/48);wt.setXYZ(H,b,y(b,S)+.065,S)}wt.needsUpdate=!0}const vt=h-p,xt=Fn(is*jt(vt/.42));if(D.visible=u,D.position.set(Math.min(.52,.341*t.aspect),-.445+xt*.08,-.608-xt*.142).applyQuaternion(t.quaternion).add(a),D.quaternion.copy(t.quaternion),D.rotateX(2.24-xt*.35),D.rotateZ(-.31),D.rotateY(.27),I.visible=vt<.83,I.visible){for(let wt=0;wt<I.count;wt++){const H=wt*2.4,b=.418+vt*(.71+wt%5*.41);F.position.copy(et),F.position.x+=b*Fn(H),F.position.z+=b*Sr(H),F.position.y+=vt*(1.6+wt%6*.45)-5.2*vt*vt,F.rotation.set(H,vt*8,H+vt*4),F.scale.setScalar((.032+.019*(wt%4))*(1-vt/.83)),F.updateMatrix(),I.setMatrixAt(wt,F.matrix)}I.instanceMatrix.needsUpdate=!0}for(const[wt,H]of W)H.visible=wt===Z&&vt<1.55,H.visible&&(H.position.set(-.135,.092+.036*Fn(vt*4),-1.27).applyQuaternion(t.quaternion).add(a),H.quaternion.copy(t.quaternion),H.rotateY(.73*Fn(vt*5)),H.scale.setScalar(Math.min(1,vt*7,(1.55-vt)*4)*.68));return u||!!x||d&&ft>.02}return{update:rt,move:T,reset(){Y(),G=null,x=null,p=-10},active:()=>u}}const Er=i=>document.getElementById(i),as=["Stones","Twigs","Acorns","Wildflowers","Rainbow trout","Yellow perch","Lake char","Moon carp","Earthworms","Copper ore","Iron ore","Ammonites","Quartz crystals","Fossil teeth","Gold coins","Glowstone","Violet geodes","Crown of the deep","Trilobites"],ef=[12172480,12878913,11494962,16741522],Il="wildreach.pack.1";as.push(...or.map(([i])=>i));function u_(i,t,e){let n;try{n=JSON.parse(localStorage.getItem(Il))}catch{}for(n?.items||(n={items:[10,5,0,0,0,0,0,0],taken:{},best:[0,0,0,0],sites:[]});n.items.length<as.length;)n.items.push(0);n.dig??={edits:{},found:{}},n.opened??={};const r=n.trail??={planes:[],boats:[],food:[0,0],until:0};for(;r.food.length<la.length;)r.food.push(0);r.effects??={};const s=L=>r.effects[L]>Date.now(),o=r.games??={},a={pop:["Pop five bubbles",5],kite:["Fly at full line in strong wind",1],splash:["Land a snowball in water",1],skip:["Skip a stone five times",1],plane:["Glide 20 metres",1],tracks:["Leave 12 snowy steps",12]};function c(L){const[G,$]=a[L];if(!(o[L]>=$))if(o[L]=(o[L]||0)+1,o[L]===$)e(G+" · +10 points"),m();else try{localStorage.setItem(Il,JSON.stringify(n))}catch{f=!1}}const l=()=>r.until>Date.now(),u=()=>n.sites.filter(L=>L.lantern).length>=4;function h(L,G){if(!n.opened[L]){for(const[$,T]of G)n.items[$]+=T;n.opened[L]=!0,m()}}let f=!0;function m(){try{localStorage.setItem(Il,JSON.stringify(n))}catch{f=!1}p()}function p(){Er("packItems").innerHTML=as.map((L,G)=>(G===4?"<h3>Fish · personal best</h3>":G===8?"<h3>Excavation finds</h3>":G===14?"<h3>Treasure</h3>":G===19?"<h3>Foraging guide</h3>":"")+'<div class="packRow"><span>'+L+"</span><small>"+(G>=19?or[G-19][1]:n.best[G-4]?n.best[G-4]+" cm":"")+"</small><b>"+n.items[G]+"</b></div>").join(""),Er("saveStatus").textContent=f?"Saved in this browser":"Session only · storage unavailable",Er("total").textContent=n.items.reduce((L,G)=>L+G,0)}function x(L,G){n.items[L+4]++,n.best[L]=Math.max(G,n.best[L]),m(),e(as[L+4]+" · "+G+" cm")}function d(L,G){return n.items[0]<L||n.items[1]<G?(e("Need "+L+(L===1?" stone":" stones")+(G?" and "+G+" twigs":"")),!1):(n.items[0]-=L,n.items[1]-=G,!0)}function g(L){n.items[0]+=L.kind==="cairn"?L.stack:2}function v(L){n.sites=L.map(({x:G,y:$,z:T,kind:N,stack:Y,lit:it,lantern:ct,fallen:rt,planted:K,harvest:ot})=>({x:G,y:$,z:T,kind:N,stack:Y,lit:it,lantern:ct,fallen:rt,planted:K,harvest:ot})),m()}const y=[],_=new ue,w=new fr(new vn(1,1),new we,5200);w.frustumCulled=!1,i.add(w);const A=new Zt(new Pn(.086),new Ze({color:16768121}));i.add(A);let C=91245,M,E=!0,z=1/0,R=1/0;const k=()=>(C=C*16807%2147483647)/2147483647;function D(L,G,$){const T=zt(L,G);if(T<.42||Math.abs(L+8)<4.1&&Math.abs(G-25)<5||Wn.some(([it,ct,rt])=>Math.hypot(L-it,G-ct)<rt+.44))return;const N={x:L,y:T,z:G,type:$,index:y.length,parts:[]};y.push(N);function Y(it,ct,rt,K,ot,j,nt,at=0,ft=0){_.position.set(L+it,T+ct,G+rt),_.scale.set(K,ot,j),_.rotation.set(0,ft,at,"YXZ"),_.updateMatrix(),N.parts.push([new Pt(nt),_.matrix.clone()])}if($>=19)n_($,Y);else if($===0)Y(0,.107,0,.287,.162,.192,ef[0],.13),Y(.162,.062,.133,.155,.103,.147,8616566);else if($===1)for(let it=0;it<3;it++)Y(0,.081+it*.028,it*.064,.487,.035,.035,it===1?8999989:ef[1],.08,it*.42);else if($===2){for(let it=0;it<2;it++){const ct=it*.225,rt=it?-.67:.44,K=it*.081,ot=(j,nt,at,ft)=>Y(ct-j*Math.sin(rt),.128+j*Math.cos(rt),K,nt,at,nt,ft,rt);ot(0,.091,.137,it?11757099:13337403),ot(-.119,.024,.038,7881503),ot(.093,.107,.075,5845786),ot(.072,.111,.025,9787684),ot(.177,.018,.056,4729366)}Y(-.09,.044,.12,.177,.025,.062,8811315,.11,.36)}else{const it=.14*Math.sin(L+G),ct=[15164265,16762754,14582702,16772553][N.index%4];Y(0,.305,0,.015,.347,.015,5669173,it);for(const rt of[-1,1])Y(rt*.083,.32+rt*.071,.01,.157,.024,.052,rt>0?6523449:4155700,rt*.52,rt*.32);for(let rt=0;rt<10;rt++){const K=rt*.6283,ot=rt%2?.121:.094;Y(ot*Math.cos(K)-it*.31,.625+.014*Math.cos(rt*3),-ot*Math.sin(K),.115,.028,.055,ct,.18+.26*Math.sin(rt),K)}Y(-it*.31,.651,0,.083,.033,.083,9127963),Y(-it*.31,.67,0,.063,.031,.063,16761679)}}for(const L of[[-2.6,39.4,0],[-3.66,37,1],[-5.2,34.1,2],[-1.75,35.7,3],[3,42,1]])D(...L);for(let L=0;L<1030;L++){const G=k()*6.283,$=Math.sqrt(k())*68,T=Math.sin(G)*$,N=Math.cos(G)*$,Y=Je(T,N),it=k();D(T,N,tf(Y,it))}for(let L=0;L<740;L++){const G=k()*168-84,$=k()*168-84;Math.hypot(G,$)>68&&D(G,$,tf(Je(G,$),k()))}for(const[L,G]of[[0,[19]],[1,[20,21]],[2,[22,23]],[3,[24,25]]]){const[,$,T,N]=ii[L];G.forEach((Y,it)=>{const ct=N+(it?.23:-.23),rt=L?2.65:4.8;D($+rt*Math.sin(ct),T-rt*Math.cos(ct),Y)})}function V(L){if(!E&&Math.hypot(L.x-z,L.z-R)<5)return;let G=0;for(const $ of y)if(!($.missing||($.x-L.x)**2+($.z-L.z)**2>36**2))for(const[T,N]of $.parts){let Y=N;if($.growth<1){Y=_.matrix.copy(N).scale(_.scale.setScalar($.growth));for(const[it,ct]of[[12,$.x],[13,$.y],[14,$.z]])Y.elements[it]=ct+(Y.elements[it]-ct)*$.growth}w.setColorAt(G,T),w.setMatrixAt(G++,Y)}w.count=G,w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),z=L.x,R=L.z,E=!1}function q(L){const G=(n.taken[L.index]||0)-Date.now(),$=L.type>=19||L.type===3,T=$?Math.min(1,Math.max(0,1-G/75e3)):1,N=G>0&&(!$||!T)||oe(L.x,L.z)>.05;(L.missing!==N||L.growth!==T)&&(L.growth=T,L.missing=N,E=!0)}y.forEach(q);let I=0;const F=["stones","twigs","acorn","wildflower"],et=L=>F[L]||as[L];function W(L){const G=Array(as.length).fill(0);for(const $ of L){if($.missing)continue;const T=$.type<2?3:s("forage")?2:1;n.items[$.type]+=T,G[$.type]+=T,n.taken[$.index]=Date.now()+18e4,q($)}G.some(Boolean)&&(e(G.map(($,T)=>$?"+"+$+" "+et(T)+(T===2&&$>1?"s":""):"").filter(Boolean).join(" · ")),m())}function Z(L,G,$=!1){M=null;const T=[],N=t.position,Y=Date.now();let it=3.65;const ct=Je(N.x,N.z),rt=new X;t.getWorldDirection(rt);for(const K of y){if(Y>I&&(K.missing||K.growth<1)&&q(K),K.missing||K.growth<1||Math.abs(K.x-N.x)>3.65)continue;const ot=K.x-N.x,j=K.z-N.z,nt=Math.hypot(ot,j);if($&&K.type!==3&&nt<1.05&&Math.abs(N.y-1.72-K.y)<.65){T.push(K);continue}const at=K.type>=19&&ct!==0&&Je(K.x,K.z)===ct?nt-3.65:nt;G&&nt<3.65&&at<it&&(nt<1.3||ot*rt.x+j*rt.z>.49*nt)&&(M=K,it=at)}if(T.length&&W(T),V(N),Y>I&&(I=Y+2e3),A.visible=!!M,M){const{x:K,y:ot,z:j,type:nt}=M;A.position.set(K,ot+(nt===3||nt>=19?.94:.64)+.061*Math.sin(L*3),j),A.rotation.y=L*2,A.scale.set(.69,1.34,.69),Er("gather").lastChild.textContent=nt===3?"Pick flower":(nt>=19?"Pick ":"Pick up ")+et(nt)}Er("gather").hidden=!M}Er("gather").onclick=()=>{M&&(W([M]),M=null,A.visible=!1,Er("gather").hidden=!0)},p();function J(L){L!==null&&n.items[L]++,y.forEach(q),m()}function B(){return s("angler")?!0:n.items[8]?(n.items[8]--,m(),!0):!1}return{trail:r,save:m,fed:l,active:s,score:c,challenges:a,complete:u,opened:n.opened,loot:h,dug:J,bait:B,soil:n.dig,items:n.items,update:Z,catchFish:x,spend:d,reclaim:g,commit:v,initial:n.sites}}const{sin:Ri,cos:wr,PI:ta,hypot:Fl}=Math,rs=i=>document.getElementById(i);function f_(i,t,e,n,r){const s=t.position,o=new _e;i.add(o),o.position.set(12,0,24);const a=11892031,c=7157277,l=1532772;function u(W,Z,J,B,L,G,$,T=0,N=o){const Y=new Zt(new un(B,L,G),new we({color:$}));return Y.position.set(W,Z,J),Y.rotation.y=T,N.add(Y),Y}const h=[.568,.718,.771,.664,.385,.026];for(let W=0;W<5;W++){const Z=1.4-W*.7,J=h[W],B=h[W+1],L=new re;L.setAttribute("position",new Yt([-J,.094,Z+.35,J,.094,Z+.35,-B,.094,Z-.35,B,.094,Z-.35],3)),L.setIndex([0,1,2,2,1,3]),L.computeVertexNormals(),o.add(new Zt(L,new we({color:W%2?a:c,side:2})));for(const G of[-1,1]){const $=G*Math.atan2(J-B,.7),T=Fl(J-B,.7)+.052;u(G*(J+B)/2,.115,Z,.083,.526,T,l,$),u(G*(J+B)/2,.396,Z,.115,.076,T,a,$)}}u(0,.127,1.75,1.21,.51,.098,l);for(const W of[-.89,.466,1.26])u(0,.342,W,W<0?1.18:1.382,.078,.299,a);const f=[-1,1].map(W=>{const Z=new _e;return o.add(Z),Z.position.set(.74*W,.428,-.22),u(.276*W,0,0,1.97,.062,.061,c,0,Z),u(1.135*W,0,0,.603,.063,.202,a,0,Z),Z}),m=new _e;i.add(m);for(const W of[1,-1]){const Z=new Zt(new ke(.122,14,10,0,ta*2,W>0?0:ta/2,ta/2),new Ze({color:W>0?16729125:16774076}));m.add(Z)}const p=new Zt(new Me(.01,.03,1,9),new we({color:9459499})),x=new ka(new re().setFromPoints([new X,new X,new X]),new mo({color:16776669,transparent:!0,opacity:.75}));x.frustumCulled=!1,i.add(p,x);let d=!1,g=null,v=0,y=0,_=0,w=0,A=0,C=0,M=null;const E=new X,z=new X,R=new X(0,1,0);function k(W,Z){return zt(W,Z)<-.94&&zt(W+1.34,Z)<-.38&&zt(W-1.34,Z)<-.38&&zt(W,Z+1.52)<-.38&&zt(W,Z-1.52)<-.38}function D(W){t.getWorldDirection(E),E.y=0,E.normalize();for(let Z=W;Z<14;Z+=.45){const J=s.x+E.x*Z,B=s.z+E.z*Z;if(k(J,B))return new X(J,0,B)}}function V(){g=null,m.visible=x.visible=p.visible=!1,rs("bite").hidden=!0}V();function q(){V(),d=!1}rs("row").onclick=()=>{if(V(),d){const W=o.position;let Z=null;for(let J=0;J<28;J++){const B=A+J*ta/14,L=W.x+2.45*Ri(B),G=W.z-2.45*wr(B);(!Z||zt(L,G)>zt(Z.x,Z.z))&&(Z={x:L,z:G})}zt(Z.x,Z.z)<-.6&&(Z.x=W.x+wr(A)*1.43,Z.z=W.z+Ri(A)*1.43),s.set(Z.x,Math.max(.49,zt(Z.x,Z.z)+1.72),Z.z),d=!1,r(-.15);return}M&&(A=Math.atan2(E.x,-E.z),k(s.x,s.z)?o.position.set(s.x,0,s.z):o.position.copy(M),d=!0,r(-.265),n("Move to row · Drag to steer"))};function I(W,Z,J,B){const L=o.position;A=J;const G=B*(g?0:3.62)/Math.max(1,Fl(W,Z)),$=L.x+(Ri(J)*W+wr(J)*Z)*G,T=L.z+(Ri(J)*Z-wr(J)*W)*G;if(k($,T)?(L.x=$,L.z=T):k($,L.z)?L.x=$:k(L.x,T)&&(L.z=T),(W||Z)&&!g){const N=C;C+=B*4.55,Math.floor(N/6.28)!==Math.floor(C/6.28)&&vi(L.x,L.z,v)}s.set(L.x-Ri(J)*.45,1.238+o.position.y,L.z+wr(J)*.45)}function F(){if(g){if(v>=g.bite&&v<g.bite+2.55){const B=(_<6||_>18)&&Math.random()<.72?3:w===2||w===3?2:Math.random()<.48?0:1;e.catchFish(B,Math.round([26,13,32,38][B]+Math.random()*32))}else n("Line reeled in");V();return}const W=D(d?5:3.6);if(!W)return;const Z=e.bait();g={p:W,bait:Z,bite:v+(Z?1:2.1)+Math.random()*(Z?1:2.8),origin:s.clone()},vi(W.x,W.z,v),r(-Math.atan2(s.y,Fl(W.x-s.x,W.z-s.z))+.068)}rs("fish").onclick=F;function et(W,Z,J,B,L,G){v=W,y=Z,_=J,w=B;const $=o.position;if($.y=Ir($.x,$.z,W,y),o.rotation.set(.031*Ri(W*1.8),-A,.05*wr(W*1.77),"YXZ"),f.forEach((T,N)=>{const Y=N?1:-1;T.rotation.set(0,Y*.59*Ri(C),Y*(-.31+.221*wr(C)),"YXZ")}),M=L?D(2.4):null,g&&(g.origin.distanceTo(s)>1.7||s.y<.12)&&V(),g){const T=W>=g.bite,N=m.position.copy(g.p);N.y=Ir(N.x,N.z,W,y)+(T?.09*Ri(W*21):.057),x.visible=m.visible=p.visible=!0,t.getWorldDirection(E),z.crossVectors(E,R).normalize();const Y=s.clone().addScaledVector(z,.241).addScaledVector(E,.33);Y.y-=.24;const it=s.clone().addScaledVector(E,1.42).addScaledVector(z,.456);it.y+=.236+.08*Ri(W*(T?16:3));const ct=it.clone().sub(Y);p.position.lerpVectors(Y,it,.5),p.scale.y=ct.length(),p.quaternion.setFromUnitVectors(R,ct.normalize());const rt=x.geometry.attributes.position;rt.setXYZ(0,it.x,it.y,it.z),rt.setXYZ(1,(it.x+N.x)*.5,(it.y+N.y)*.5-.16,(it.z+N.z)*.5),rt.setXYZ(2,N.x,N.y,N.z),rt.needsUpdate=!0,rs("bite").hidden=!1,rs("bite").textContent=T?"Bite! Reel in now":"Watching the float…",T&&!g.splash&&(g.splash=!0,vi(N.x,N.z,W)),W>g.bite+2.55&&(V(),n("It got away"))}G("row",!g&&(d||M),d?"Get out":"Rowboat"),G("fish",g||d&&D(5)||L&&D(3.6),g?"Reel in":"Fish"),rs("fish").classList.toggle("strike",!!g&&W>=g.bite)}return{move:I,update:et,reset:q,aboard:()=>d,hull:()=>d?o.position:null,fishing:()=>!!g}}function h_(i,t){const e=new _e;e.position.set(.071,2.363,-1.97),i.add(e);const n=7356452,r=14789450,s=[],o=(d,g,v,y,_,w)=>{const A=new we({color:v,roughness:.49,metalness:v===r?.41:.032,emissive:new Pt(v).multiplyScalar(.21)}),C=new Zt(g,A);return C.position.set(y,_,w),d.add(C),C};function a(d,g,v,y,_,w,A){o(e,new un(y,_,w),A,d,g,v)}a(0,0,-.159,1.173,1.132,.05,1060664);for(const d of[-1,0,1])a(0,.54*d,0,1.246,.048,.37,n),a(0,.54*d,.19,1.232,.012,.009,r);for(const d of[-1,1])a(d*.578,0,0,.061,1.13,.372,n),a(d*.578,0,.188,.015,1.12,.016,r),a(d*.18,0,-.044,.016,1.073,.229,4335899);const c=[[11,"Ammonite","A coiled shell from the sandstone layer."],[13,"Fossil tooth","A sharp tooth unearthed at bedrock."],[18,"Trilobite","An armoured fossil from a buried chest."],[15,"Glowstone","A luminous crystal from the first chamber."],[16,"Violet geode","Found deep in the violet grotto."],[17,"Crown of the deep","Recovered from the Amber Vault."]];for(let d=0;d<6;d++){const g=(d%3-1)*.364,v=d<3?.26:-.28,y=new _e;if(y.position.set(g,v,.025),e.add(y),s.push(y),a(g,v-.17,.02,.291,.064,.253,4532507),a(g,v-.172,.155,.159,.04,.008,r),d===0){const _=[];for(let w=0;w<=63;w++){const A=w*.247,C=.01+w*.0019;_.push(new X(C*Math.cos(A),C*Math.sin(A),.039))}o(y,new Me(.144,.138,.045,30),10844238,0,0,0).rotation.x=Math.PI/2,o(y,new Ha(new uc(_),90,.019,8,!1),16770476,0,0,0)}else if(d===1){o(y,new Mi(.095,.236,12),16771516,0,-.007,0).rotation.z=3.33;for(const _ of[-1,1])o(y,new ke(.07,12,8),11958867,_*.061,.121,0).scale.y=.69}else if(d===2){for(let _=0;_<11;_++)o(y,new ke(1,12,7),_%2?13142087:14923127,0,.132-.025*_,0).scale.set(.12-.0023*(_-4)**2,.022,.054);o(y,new ke(1,14,8),9000242,0,.014,.05).scale.set(.033,.143,.026)}else if(d===5){o(y,new Me(.128,.115,.082,18),r,0,-.076,0);for(let _=0;_<8;_++){const w=.111*Math.sin(_*Math.PI/4),A=.111*Math.cos(_*Math.PI/4);o(y,new Mi(.053,.15,6),r,w,.034,A),o(y,new Pn(.024),_%2?16731430:2485497,w,.113,A)}}else for(let _=-1;_<=1;_++){const w=o(y,new Pn(.067),d===3?4915194:12276735,_*.065,_?-.018:.032,0);w.scale.y=_?1.86:2.51,w.rotation.z=-_*.31}}const l=o(e,new un(1.1,1.06,.009),11529727,0,0,.176);l.material.transparent=!0,l.material.opacity=.088,l.material.depthWrite=!1;const u=d=>document.getElementById(d),h=new cn(49,1,.02,3);let f=!1;function m(d){f=d,document.body.classList.toggle("inspecting",d),u("exhibit").hidden=!d,d&&(u("catalogue").innerHTML=c.map(([g,v,y])=>'<div class="'+(t.items[g]?"owned":"")+'"><b>'+v+"</b><span>"+y+"</span></div>").join(""),u("tally").textContent=s.filter((g,v)=>t.items[c[v][0]]).length+" / 6")}u("cabinet").onclick=()=>m(!0),u("backRoom").onclick=()=>m(!1),addEventListener("keydown",d=>{d.code==="Escape"&&m(!1)});function p(){s.forEach((d,g)=>d.visible=t.items[c[g][0]]>0)}function x(d,g){const v=innerWidth/innerHeight,y=innerWidth<740&&innerHeight>innerWidth,_=y?Math.max(2.62,1.62/v):Math.max(1.79,2.69/v);h.aspect=v,h.updateProjectionMatrix();const w=e.getWorldPosition(new X);h.position.copy(w),h.position.z+=1.51,h.fov=2*Math.atan(_/3.02)*180/Math.PI,h.updateProjectionMatrix();const A=h.projectionMatrix.elements;A[8]=y?0:.302,A[9]=y?-.352:0,d.render(g,h)}return{update:p,render:x,active:()=>f}}const Xs=new X;function Un(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Xs.copy(t),Xs[n]=0,Xs.normalize();const l=.5*o/(o+a),u=1-Xs.angleTo(i)/c;return Math.sign(Xs[e])===1?u*l:a/(o+a)+l+l*(1-u)}class mc extends un{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new X,l=new X,u=new X(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,p=h.length/6,x=new X,d=.5/o;for(let g=0,v=0;g<h.length;g+=3,v+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*s,h[g+1]=u.y*Math.sign(c.y)+l.y*s,h[g+2]=u.z*Math.sign(c.z)+l.z*s,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),m[v+0]=Un(x,l,"z","y",s,n),m[v+1]=1-Un(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),m[v+0]=1-Un(x,l,"z","y",s,n),m[v+1]=1-Un(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),m[v+0]=1-Un(x,l,"x","z",s,t),m[v+1]=Un(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),m[v+0]=1-Un(x,l,"x","z",s,t),m[v+1]=1-Un(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),m[v+0]=1-Un(x,l,"x","y",s,t),m[v+1]=1-Un(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),m[v+0]=Un(x,l,"x","y",s,t),m[v+1]=1-Un(x,l,"y","x",s,e);break}}static fromJSON(t){return new mc(t.width,t.height,t.depth,t.segments,t.radius)}}const{abs:pn,sin:Zn,cos:ss,PI:Pi,hypot:nf}=Math;function d_(i,t,e,n,r){const s=new _e,o=t.position;s.position.set(-8,1.95,25),i.add(s);const a=8866860,c=4991262,l=16771257,u=1532776,h=11814693,f=12683577,m=new we({vertexColors:!0,roughness:.85}),p=[];function x(T,N,Y,it,ct,rt=0,K=0,ot=0){T.index&&(T=T.toNonIndexed()),T.deleteAttribute("uv"),T.rotateX(rt).rotateY(K).rotateZ(ot).translate(Y,it,ct);const j=new Float32Array(T.attributes.position.count*3),nt=new Pt(N);for(let at=0;at<j.length;at+=3)nt.toArray(j,at);T.setAttribute("color",new Pe(j,3)),p.push(T)}function d(T,N,Y,it,ct,rt,K,ot=0){x(ot?new mc(it,ct,rt,2,ot):new un(it,ct,rt),K,T,N,Y)}function g(T){const N=new Zt(ho(p),m);p.length=0,N.receiveShadow=N.castShadow=!0,T.add(N)}function v(T,N,Y,it,ct,rt=s){const K=new Zt(T,N);return K.position.set(Y,it,ct),rt.add(K),K}d(0,.115,0,5.8,.26,4.74,c);for(let T=0;T<21;T++)d(0,.283,(T-10)*.219,5.59,.099,.215,new Pt(11825475).multiplyScalar(.81+.19*Zn(T*2.1))),d(0,3.119,(T-10)*.219,5.59,.14,.214,a);for(let T=-2;T<=2;T++)d(T*1.25,2.99,0,.154,.194,4.62,c);for(const T of[-1,1]){d(0,.49,2.18*T,5.58,.31,.07,a),d(T*2.72,.49,0,.085,.31,4.48,a),d(T*2.7,1.65,-2.12,.164,2.85,.174,c);for(const N of[-1.13,1.13])d(T*2.701,.949,N,.28,.113,1.49,a),d(T*2.701,2.504,N,.24,.111,1.49,c)}d(.02,.345,.19,2.41,.025,2.32,h),d(.02,.36,.19,2.23,.008,2.15,l),d(.02,.369,.19,2.14,.012,2.05,u);for(let T=-1;T<=1;T++)for(let N=-1;N<=1;N++)for(const[Y,it]of[[.403,l],[.317,h],[.164,f]])x(new un(Y,.005,Y),it,N*.675,.381-Y*.014,T*.64+.19,0,Pi/4);d(-1.92,.604,-1.021,1.42,.27,2.15,c,.039),d(-1.92,1.033,-2.03,1.48,1.04,.128,a,.043),d(-1.92,.805,-1.02,1.41,.245,2.03,l,.09);for(const T of[-1,1])d(-1.92+.327*T,1.016,-1.663,.616,.207,.472,16773069,.092),d(-1.92+.606*T,.474,-.055,.119,.32,.12,c);d(-1.92,.895,-.663,1.47,.246,1.461,u,.089);for(let T=0;T<3;T++)d(-1.92,1.022,-.18-T*.083,1.33,.011,.044,T===1?h:l);d(-.858,.643,-1.868,.58,.63,.583,a,.03),d(-.858,.959,-1.868,.65,.064,.642,c);for(const T of[.52,.796])d(-.858,T,-1.562,.5,.224,.054,11495738),d(-.858,T,-1.512,.074,.057,.065,f);for(const T of[-.455,.598])d(T,1.05,-1.98,.07,1.46,.401,c);for(let T=0;T<4;T++)if(d(.07,.38+.452*T,-1.98,1.09,.072,.438,a),T<3)for(let N=0;N<8;N++){const Y=.254+.116*Math.abs(Zn(N*7+T));d(-.345+.117*N,.416+T*.452+Y*.5,-1.965,.103,Y,.293,[h,c,u,4746565,f][(N+T*3)%5]),d(-.345+.117*N,.476+T*.452,-1.813,.095,.012,.013,f)}d(-1.43,2.169,-2.157,1.892,.911,.083,c),d(-1.43,2.169,-2.106,1.748,.796,.022,6920612),x(new Me(.15,.15,.03,24),16760393,-1.88,2.367,-2.078,Pi/2);for(let T=0;T<3;T++)x(new Mi(.44,.51+.18*Zn(T*2),4),[3630179,2377547,4289908][T],-1.92+T*.49,1.995,-2.054+T*.019,0,Pi/4);d(-1.43,1.835,-2.008,1.77,.126,.07,2638403),d(1.32,1.097,1.797,2.065,.126,.735,a,.037);for(const T of[.438,2.204])for(const N of[1.54,2.041])d(T,.71,N,.091,.766,.096,c);d(1.26,.797,.979,.55,.123,.53,u,.047);for(const T of[1.042,1.478])d(T,.92,.762,.068,1.15,.071,c),d(T,.557,1.17,.064,.459,.06,a);d(1.26,1.379,.769,.549,.227,.092,a,.018);for(const T of[1.095,1.396])d(T,1.19,1.715,.293,.048,.337,l);x(new Me(.139,.091,.229,12),h,2.001,1.274,1.842);for(let T=0;T<9;T++)x(new ke(1,8,6).scale(.071,.21,.039),T%2?4882751:7509826,2.001+.1*Zn(T*2.4),1.499,1.842+.1*ss(T*2.4),.75,T*2.4);d(1.699,.429,-1.728,1.884,.182,.947,5851206,.031),d(1.699,1.04,-2.128,1.73,1.165,.136,2693656);for(let T=0;T<6;T++)for(const N of[-1,1])d(1.7+N*.714,.613+T*.183,-1.871,.365,.179,.612,T%2?9730153:8482142,.024);d(1.699,1.505,-1.873,1.213,.249,.613,11835e3,.03),d(1.699,1.671,-1.864,1.912,.138,.757,c,.026),d(1.699,2.397,-1.97,1.366,1.29,.432,12227191);for(let T=0;T<3;T++)x(new Me(.09,.09,.816,9),c,1.7,.614+T*.052,-1.641,0,0,Pi/2+T*.131);for(const T of[-.858,1.137,2.199])x(new Me(.079,.082,.213,12),l,T,T<0?1.101:1.851,-1.613);x(new Me(.018,.018,.335,8),c,0,2.834,.014),x(new Me(.097,.326,.188,28),f,0,2.673,.014),g(s);const y=new Ze({color:12380927,transparent:!0,opacity:.09,depthWrite:!1,side:2});for(const T of[-2.862,2.862])for(const N of[-1.13,1.13])v(new si(1.17,1.47),y,T,1.71,N).rotation.y=Pi/2;v(new si(1.814,1.49),y,1.12,1.8,2.376);const _=new _e;_.position.set(-1.882,0,2.354),s.add(_);for(let T=0;T<8;T++)d(.079+T*.158,1.39,0,.157,2.154,.103,T%2?u:2120027);for(const T of[-1,1]){for(const[N,Y,it]of[[.275,c,.063],[.211,f,.083]])x(new Me(N,N,.034,32),Y,.632,1.895,it*T,Pi/2);x(new ke(.067,12,9),f,1.067,1.284,.113*T),d(.634,.642,T*.056,1.25,.099,.052,c)}g(_);const w=new vs(16760680,0,5.1,1.56),A=new vs(16738852,0,3.4,1.43);w.position.set(.06,2.38,.05),A.position.set(1.71,.939,-1.351),s.add(w,A);const C=new Ze({color:16768896});v(new ke(.12,18,12),C,0,2.54,.014);for(const T of[-.858,1.137,2.199])v(new ke(.042,8,6),C,T,T<0?1.245:1.993,-1.613).scale.y=1.7;const M=Array.from({length:9},(T,N)=>v(new Mi(.122,1,10),new Ze({color:[16736801,16756272,16768102][N%3]}),1.34+N*.091,.859,-1.68+.061*Zn(N))),E=new _e;s.add(E),x(new Me(.069,.11,.222,16),3171973,.584,1.274,1.82),x(new Me(.184,.091,.096,18),11758642,1.69,1.207,1.835),g(E);const z=[],R=[];for(let T=0;T<7;T++){const N=T*2.4,Y=.236+.056*Zn(T*3.42),it=.185+.333*ss(N),ct=new _e;E.add(ct),x(new Me(.006,.007,Y,5),3695406,0,Y/2,0);for(let K=0;K<6;K++)x(new ke(.032,6,5),[16737140,l,15896614][T%3],.035*ss(K*Pi/3),Y,.035*Zn(K*Pi/3));x(new ke(.028,6,5),f,0,Y+.02,0),g(ct),ct.position.set(.584,1.359,1.82),ct.rotation.set(it,N,0,"YXZ"),z.push(ct);const rt=new _e;E.add(rt),x(new ke(1,9,6).scale(.039,.054,.038),12679489,0,0,0),x(new ke(1,9,6).scale(.042,.027,.042),c,0,.034,0),g(rt),rt.position.set(1.69+.102*Zn(N),1.283+.009*T,1.835+.085*ss(N)),rt.rotation.z=T,R.push(rt)}const k=h_(s,r);let D=!1,V=!0,q=!0;const I=T=>document.getElementById(T),F=()=>Math.abs(o.x+8)<2.95&&Math.abs(o.z-25)<2.41,et=()=>nf(o.x+9.25,o.z-27.35)<2.71&&o.x>-11.04,W=()=>o.z>25.91&&o.z<27.75&&pn(o.x+9.25)<.89;function Z(){!et()||D&&W()||(D=!D)}I("door").onclick=Z,I("lamp").onclick=()=>V=!V,I("hearth").onclick=()=>q=!q,I("sleep").onclick=()=>{n(),e("Morning · 07:00")},addEventListener("keydown",T=>{!k.active()&&!T.repeat&&T.code==="KeyE"&&Z()});function J(T){const N=F(),Y=et();return T("door",Y&&(!D||!W()),D?"Close door":"Open door"),T("cabinet",N,"Cabinet"),T("lamp",N,V?"Lights off":"Lights on"),T("hearth",N&&o.x>-7.85&&o.z<25.67,q?"Put out":"Light hearth"),T("sleep",N&&o.x<-8.57&&o.z<26.03&&!et(),"Sleep"),N||Y}function B(T,N){k.update();for(let Y=0;Y<7;Y++)z[Y].visible=Y<r.items[3],R[Y].visible=Y<r.items[2];_.rotation.y=me.damp(_.rotation.y,D?Pi/2:0,12,N),w.intensity=V?5.7:0,C.color.set(V?16768902:6443072),A.intensity=q?2+.39*Zn(T*13)+.21*ss(18*T):0;for(const[Y,it]of M.entries())it.visible=q,it.scale.y=.351+.119*Zn(13*T+Y)+.087*ss(17*T+Y*4),it.position.y=.676+it.scale.y/2,it.rotation.z=.2*Zn(T*9+Y)}function L(T,N){return pn(T)>3.42||pn(N)>3.68?!1:pn(T)<3.19&&pn(N)<2.633&&(pn(T)>2.51||N<-1.98||N>1.966&&(pn(T+1.25)>.423||_.rotation.y<1.275)||N<.274&&T<-.99||N<-1.341&&T<.65||N<-1.047&&T>.539||T>.036&&N>1.181||T>.765&&T<1.765&&N>.48||_.rotation.y>.25&&N>.943&&pn(T+1.88)<.217)?!0:pn(pn(T+1.25)-.932)<.25&&pn(N-3.193)<.25}function G(T,N){let Y=o.x+8,it=o.z-25;const ct=Math.max(1,Math.ceil(nf(T-o.x,N-o.z)/.09)),rt=(T-o.x)/ct,K=(N-o.z)/ct;for(let ot=0;ot<ct;ot++)L(Y+rt,it)||(Y+=rt),L(Y,it+K)||(it+=K);return[Y-8,it+25]}function $(T,N,Y){return pn(T+8)<2.95&&pn(N-25)<2.41?2.29:pn(T+9.25)<1.14&&N>=27.41&&N<28.76?1.95+(N<28.22?.33:N<28.49?.25:.128):Y}return{exhibit:k,inside:F,near:et,context:J,update:B,resolve:G,floor:$,burning:()=>q}}const bn=i=>document.getElementById(i),Ks=i=>Date.now()>=i.harvest;function p_(i,t,e,n,r,s){const{items:o,trail:a}=i,c=bn("journal");let l="",u=0,h,f,m=!1,p=!1,x=!1;function d(){const g=ii.slice(0,4).map((J,B)=>t.find(L=>L.lantern&&Je(L.x,L.z)===B)),v=g.filter(Boolean).length,y=h?.lantern,_=h?.kind==="cairn"&&!h.fallen,w=_&&h.stack===8&&!y,A=h?.kind==="grove",C=w?Je(h.x,h.z):null,M=[9,10,12].find(J=>o[J]),E=[4,5,6,7].find(J=>o[J]),z=Math.ceil((a.until-Date.now())/1e3),R=["forage","angler","glow","prism"].filter(i.active),k=document.body.classList.contains("below"),D=JSON.stringify([o,g.map(Boolean),m,p,!!f,_,y,w,C,A,h?.stack,A&&Ks(h),a.food,z>0,R,k,a.games]);if(l===D)return;l=D,c.replaceChildren();function V(J,B,L=c){const G=document.createElement(J);return G.textContent=B,L.append(G),G}function q(J,B,L,G){const $=V("button",J,G);return $.disabled=!B,$.onclick=()=>{!$.isConnected||$.disabled||(L(),i.commit(t),l="",d())},$}V("h3","The four lanterns · "+v+" / 4"),V("p",v===4?"The northern lights are awake. Look up after dark.":"Stack 8 stones in each region. Bind each cairn with a wildflower and copper, iron or quartz to light a permanent travel lantern. Light all four to wake the northern lights.");const I=V("div","");I.className="stamps",g.forEach((J,B)=>q((J?"✦ ":"◇ ")+ii[B][0],!!J&&!k,()=>i.visit(J),I)),v&&V("p","Tap a lit lantern above to travel.");const F=V("details",""),et=Object.entries(i.challenges),W=et.filter(([J,[,B]])=>a.games[J]>=B).length*10;V("summary","Little challenges · "+W+" / "+et.length*10+" pts",F);for(const[J,[B,L]]of et){const G=a.games[J]||0;V("p",(G>=L?"✓ ":"◇ ")+B+" · "+G+"/"+L,F)}w&&(g[C]?V("p","This region already has a lantern."):q("Light lantern · 1 flower + 1 mineral",!!M&&o[3]>0,()=>{o[M]--,o[3]--,r(h),e(v===3?"All four lit · look up tonight":"Lantern lit · travel unlocked")})),A?(q(Ks(h)?"Harvest · 3 acorns + 1 flower":"Growing · ready in about a minute",Ks(h),()=>{h.harvest=Date.now()+9e4,o[2]+=3,o[3]++,e("Harvested acorns and a flower")}),q("Uproot grove · recover 1 acorn",!0,()=>{s(h),o[2]++,h=null,e("Grove cleared")})):f&&q("Plant a grove · 1 acorn + 1 flower",o[2]>0&&o[3]>0,()=>{n()&&(o[2]--,o[3]--,f=null,e("Planted · come back in a minute"))}),V("h3","Camp kitchen").id="kitchen",m||V("p","Cook by a lit campfire or cottage hearth. Find the glowing mushrooms in caves below deep pits."),la.forEach(([J,,B,L],G)=>{if(!a.food[G])return;const $=L==="prism",T=q(($?"Drink":"Eat")+" · "+J+" × "+a.food[G],!$||!i.active("prism"),()=>{a.food[G]--;const N=Date.now(),Y=B*6e4;if($){a.effects.prism=N+3e4,bn("pack").hidden=!0,e("Prism tea · 30 seconds");return}if(a.until=Math.max(N,a.until)+Y,L)for(const it of L==="feast"?["forage","angler"]:[L])a.effects[it]=Math.max(N,a.effects[it]||0)+Y;e(L?Hs[L]:"Trail speed +35%")});T.className=$?"tea":"meal",V("small",$?Hs.prism:B+" min · "+(Hs[L]||"Trail speed +35%"),T)}),z>0&&V("p","Trail speed +35% · active");for(const J of R)J!=="prism"&&V("p",Hs[J]+" · active");const Z=V("details","");Z.open=m||x,Z.ontoggle=()=>{Z.isConnected&&!m&&(x=Z.open)},V("summary","Recipe book · "+la.length+" recipes",Z),V("p","Meals boost speed by 35%. Missing ingredients show where to look.",Z),la.forEach((J,B)=>{const[L,,G,$]=J,T=i_(J,o),N=T.every(ct=>ct.have>=ct.n),Y=B===0?"Bake acorn cakes":B===1?"Grill "+(E?["rainbow trout","yellow perch","lake char","moon carp"][E-4]:"fish"):$==="prism"?"Brew prism tea":L,it=q(Y,m&&N,()=>{if(!(!m||T.some(ct=>!(o[ct.item]>=ct.n)))){for(const ct of T)o[ct.item]-=ct.n;a.food[B]++,e(L+" packed"),requestAnimationFrame(()=>bn("kitchen")?.scrollIntoView({block:"start"}))}},Z);it.className="dish",V("small",T.map(ct=>ct.n+" "+ct.name+(ct.have<ct.n?" ("+ct.place+")":" ✓")).join(" · "),it),V("small",(G?G+" min":"")+($?(G?" · ":"")+Hs[$]:""),it)}),p?(V("h3","Cottage supplies · "+o[14]+" gold"),q("2 gold · 4 stones + 3 twigs",o[14]>=2,()=>{o[14]-=2,o[0]+=4,o[1]+=3,e("Supplies packed")}),q("3 gold · 2 acorns + 1 flower",o[14]>=3,()=>{o[14]-=3,o[2]+=2,o[3]++,e("Seeds packed")})):o[14]&&V("p","Spend gold on seeds and supplies at the cottage porch."),!f&&!A&&V("p","On flat ground, plant an acorn and a flower to grow a harvestable grove.")}return bn("project").onclick=()=>{bn("pack").hidden=!1,bn("travel").hidden=bn("panel").hidden=!0,bn("pack").scrollTop=0,l="",d(),m&&bn("kitchen").scrollIntoView({block:"start"})},(g,v,y,_,w=!1)=>{h=g,f=v,m=y,p=w;const A=m?"Cook":w&&o[14]?"Supplies":g?.kind==="grove"?Ks(g)?"Harvest":"Grove":g?.kind==="cairn"&&g.stack===8&&!g.fallen&&!g.lantern?"Lantern":f&&o[2]&&o[3]?"Plant":"";bn("project").hidden=!_||!A,bn("project").textContent!==A&&(bn("project").textContent=A),!bn("pack").hidden&&performance.now()>u&&(u=performance.now()+180,d())}}const{sin:Ae,cos:sn,hypot:qs,abs:Nn,atan2:ea}=Math,Yi=i=>document.getElementById(i);function m_(i,t,e,n,r,s,o,a){const c=t.position,l=new X,u=[],h=[],f=new vn(1,2),m=new Me(.074,.085,.91,9),p=new ke(1,12,12),x=p.attributes.position;for(let H=0;H<x.count;H++){const b=x.getY(H),S=(1-b)*.71;x.setXYZ(H,x.getX(H)*S+.25*b*b,b,x.getZ(H)*S)}const d=new Map;function g(H,b,S,O,Q,dt,lt=1,bt=1,_t=1,Dt=!1){d.has(S)||d.set(S,Dt?new Ze({color:S}):new we({color:S}));const Lt=new Zt(b,d.get(S));return Lt.position.set(O,Q,dt),Lt.scale.set(lt,bt,_t),H.add(Lt),Lt}const v=new vs(16751164,0,10,1.65);i.add(v);let y=!1,_=null,w=null,A=0,C=0,M=0;function E(H,b,S){return Math.max(Nn(H),Nn(b))>85||Nn(H+8)<3.35+S&&Nn(b-25)<3.97+S||b>28&&b<37&&Nn(H+1.65-.24*(b-29))<.29+S?!1:!Wn.some(([O,Q,dt])=>Nn(O-H)<dt+S&&qs(O-H,Q-b)<dt+S)}function z(){const H=ea(l.x,l.z);for(const b of[3.6,3.1,4.2,2.6,4.8]){const S=c.x+Ae(H)*b,O=c.z+sn(H)*b,Q=zt(S,O);if(oe(S,O)>.01||Q<.52||Nn(ea(Q-c.y+.35,b)-Math.asin(l.y))>.56||!E(S,O,.88)||u.some(lt=>qs(S-lt.x,O-lt.z)<1.82))continue;let dt=0;for(let lt=0;lt<8;lt++)dt=Math.max(dt,Nn(zt(S+.67*sn(lt*.785),O+.67*Ae(lt*.785))-Q));if(dt<.216)return{x:S,y:Q,z:O}}}function R(H){if(!w)return;const b={...w,kind:H,group:new _e,stack:0,top:-.063,lit:!1};return b.group.position.set(b.x,b.y,b.z),i.add(b.group),u.push(b),y||n(),Xu(u),b}function k(H){H.kind!=="grove"&&s.reclaim(H),i.remove(H.group),u.splice(u.indexOf(H),1),Xu(u)}function D(){if(_){if(_.lantern||_.kind==="grove")return;if(_.kind==="fire"||_.fallen||_.stack===8){k(_);return}}if(!y&&!s.spend(1,0))return;const H=_||R("cairn");if(!H)return;const b=H.stack++,S=.63-.058*b,O=.173-.008*b,Q=[6643803,11441795,7108983,11510931,8873816,12500658,5662580,14396534][b];g(H.group,f,Q,.03*Ae(b*4),H.top+O,0,S,O,S*.76).rotation.set(.045*Ae(b),b*1.26,.05*sn(b)),H.top+=O*1.93,y||e.message(H.stack===8?"Cairn complete · light a lantern":H.stack+" / 8 stones")}const V=new Pn(.27),q=new Me(.07,.17,1.7,6),I=new vn(1,1),F=new re,et=[],W=[];for(let H=0;H<160;H++){const b=H*2.4,S=.32+.64*Math.sqrt(H%29/29),O=sn(b)*S,Q=Ae(b)*S,dt=1.78+.87*(1-S)+.41*Ae(13*H),lt=.29*sn(b),bt=.29*Ae(b),_t=new Pt([6190640,10721084,7638069,11899969,4220467][H%5]);for(const Dt of[-1,1]){et.push(O,dt,Q,O+lt*.64+Dt*bt*.36,dt+.08,Q+bt*.64-Dt*lt*.36,O+lt,dt+.17*Ae(H*7),Q+bt);for(let Lt=0;Lt<3;Lt++)W.push(_t.r,_t.g,_t.b)}}F.setAttribute("position",new Yt(et,3)),F.setAttribute("color",new Yt(W,3)),F.computeVertexNormals();const Z=new we({vertexColors:!0,side:2});function J(H){H.lantern=!0;const b=[16760148,7798706,16742218,8451327][Je(H.x,H.z)],S=document.createElement("i");S.className="lanternPin",S.style.cssText="left:"+(50+H.x*.38)+"%;top:"+(50+H.z*.38)+"%;background:#"+b.toString(16),Yi("map").append(S),H.beacon=g(H.group,V,b,0,H.top+.49,0,.8,1.42,.8,!0);const O=new bf({map:$,color:b,depthWrite:!1,transparent:!0,opacity:.58,blending:2}),Q=new Kh(O);Q.scale.setScalar(2.3),H.beacon.add(Q)}const B=document.createElement("canvas");B.width=B.height=64;const L=B.getContext("2d"),G=L.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,"white"),G.addColorStop(1,"#ffffff00"),L.fillStyle=G,L.fillRect(0,0,64,64);const $=new oc(B);function T(){const H=R("grove");H.planted=Date.now(),H.harvest=H.planted+6e4,g(H.group,q,5780519,0,.86,0,.69,1.09,.69),H.group.add(new Zt(F,Z));for(let b=0;b<7;b++){const S=sn(b*2.4)*.56,O=Ae(b*2.4)*.56,Q=1.62+b*.124;g(H.group,q,6570282,S*.5,Q-.34,O*.5,.34,.52,.34).quaternion.setFromUnitVectors(new X(0,1,0),new X(S,.68,O).normalize()),g(H.group,I,b%2?3622689:6121766,S,Q,O,.51,.35,.54).rotation.y=b,g(H.group,V,15769736,S*2,.106,O*2,.41,.5,.45)}H.fruit=new _e,H.group.add(H.fruit);for(let b=0;b<7;b++)g(H.fruit,I,13596465,.92*sn(b*2.4),1.38+b*.124,.92*Ae(b*2.4),.077,.11,.077);return H}function N(H){for(const b of u)b.group.position.set(c.x+Le(b.x-c.x),b.y,c.z+Le(b.z-c.z)),b.beacon?(b.beacon.rotation.y=A,b.beacon.position.y=b.top+.52+.071*Ae(A*2)):b.kind==="grove"?(b.group.scale.setScalar(.18+.82*jt((Date.now()-b.planted)/6e4)),b.fruit.visible=Ks(b)):b.kind==="cairn"&&(!b.fallen&&b.stack>=3&&H&&qs(c.x-b.x,c.z-b.z)<.81&&Nn(c.y-1.72-b.y)<.72&&(b.fallen=!0,b.fell=A,s.commit(u),e.message("Cairn toppled · gather the stones")),b.fallen&&b.group.children.forEach((S,O)=>{const Q=jt((A-(b.fell??-2)-O*.023)/.78),dt=O*2.4,lt=.42+O*.16,bt=Ae(dt)*lt,_t=sn(dt)*lt,Dt=zt(b.x+bt,b.z+_t)-b.y+.112;S.position.set(bt*Q,Dt+(1-Q*Q)*(.08+O*.28-Dt)+.18*Nn(Ae(Q*6.28)),_t*Q),S.rotation.z=Q*.17,S.rotation.y=O*1.26+Q}))}function Y(){if(!y&&!_&&!s.spend(2,3))return;const H=_||R("fire");if(H){if(!H.flames){for(let b=0;b<12;b++){const S=b*Math.PI/6,O=.612*Ae(S),Q=.612*sn(S);g(H.group,f,b%2?6445908:9668987,O,zt(H.x+O,H.z+Q)-H.y+.06,Q,.21,.158,.19).rotation.y=S}for(let b=0;b<6;b++)g(H.group,m,b%2?4662554:6634276,0,.134+b*.046,0).rotation.set(Math.PI*.5,b*1.96,.14,"YXZ");H.flames=new _e,H.group.add(H.flames);for(let b=0;b<17;b++){const S=g(H.flames,p,[16731664,16755738,16771963][b%3],0,0,0,1,1,1,!0);S.material.transparent=!0,S.material.depthWrite=!1,S.material.opacity=.79,S.renderOrder=3+b%3}}H.lit=!H.lit,y||e.message(H.lit?"Campfire lit":"Fire out")}}function it(){let H=1/0;v.intensity=0;for(const b of u){if(!b.flames||(b.lit&&(C===2||C===3)&&(b.lit=!1,s.commit(u),e.message("Rain put out the fire")),b.flames.visible=b.lit,!b.lit))continue;const S=c.distanceTo(b.group.position);S<H&&(v.position.set(b.x,b.y+.93,b.z),H=S,v.intensity=7+.85*Ae(A*15)+.67*sn(A*23)),b.flames.children.forEach((O,Q)=>{const dt=(A*(.7+.14*sn(Q))+Q*.392)%1;if(Q>=10)O.scale.setScalar(.019*(1-dt)),O.position.set(.27*sn(Q)+dt*M,.55+dt*1.64,.24*Ae(Q+A));else{const lt=.32+.113*Ae(13*A+Q)+.064*sn(A*17+Q*4)-.05*(Q%3);O.scale.set(.163,lt,.174),O.position.set(.227*sn(Q*2.4)+lt*M,.26+lt,.214*Ae(Q*2.4)),O.rotation.z=-M*.43+.27*Ae(A*9+Q)}})}}const ct=new re,rt=[],K=[];for(const H of[-1,1])for(const[b,S]of[[[H*.54,.11,.428],H>0?16776168:16770477],[[0,-.14,.43],15035191]]){rt.push(0,0,-.72,H*.044,0,.49,...b);for(let O=0;O<3;O++)K.push(...new Pt(S).toArray())}ct.setAttribute("position",new Yt(rt,3)),ct.setAttribute("color",new Yt(K,3)),ct.computeVertexNormals();const ot=new we({side:2,vertexColors:!0});function j(){s.trail.planes=h.filter(H=>H.landed).map(({x:H,z:b,angle:S,wet:O})=>({x:H,z:b,angle:S,wet:O})),s.save()}for(const H of s.trail.planes){if(H.wet&&Date.now()-H.wet>6e4)continue;const b=new Zt(ct,ot);b.rotation.y=-H.angle,i.add(b),h.push({...H,m:b,landed:!0})}h.length!==s.trail.planes.length&&j();function nt(){const H=new Zt(ct,ot);H.position.copy(c).addScaledVector(l,.85),H.position.y-=.18,i.add(H),h.push({m:H,born:A,angle:ea(l.x,-l.z),vy:l.y*7+1.7,turn:h.length%2?1:-1,distance:0}),h.length>24&&(i.remove(h.shift().m),j())}function at(H){for(const b of[...h]){const S=b.m,O=S.position,Q=A-b.born;if(b.landed){if(O.x=c.x+Le(b.x-c.x),O.z=c.z+Le(b.z-c.z),O.y=zt(b.x,b.z)-oe(b.x,b.z)+.104,b.wet){const Bt=jt((b.wet+6e4-Date.now())/12e3);S.scale.setScalar(Bt),O.y=Ir(O.x,O.z,A,M)+.025,Bt||(i.remove(S),h.splice(h.indexOf(b),1),j())}continue}const dt=8.9*Math.exp(-.21*Q)+2,lt=b.turn*(.2+.14*Ae(Q*2.6));b.angle+=H*lt*(.65+M),b.vy=me.damp(b.vy,-.71-.082*Q+.26*Ae(Q*3),2.2,H);const bt=M*(2.4+.9*Ae(A*2.7)),_t=Ae(b.angle)*dt+bt,Dt=-sn(b.angle)*dt-.38*bt;O.x+=H*_t,O.z+=H*Dt,O.y+=H*(b.vy+.26*bt*Ae(Q*2.2)),b.distance+=H*qs(_t,Dt),S.rotation.set(ea(b.vy,dt),-b.angle,-lt,"YXZ"),O.x=c.x+Le(O.x-c.x),O.z=c.z+Le(O.z-c.z);const Lt=Le(O.x),gt=Le(O.z),yt=zt(Lt,gt)-oe(Lt,gt);(O.y<Math.max(.03,yt+.12)||Math.max(Nn(Lt),Nn(gt))<85&&!E(Lt,gt,.08)&&O.y<yt+4.6)&&(b.landed=!0,b.wet=yt<0&&!oe(Lt,gt)?Date.now():0,b.x=Lt,b.z=gt,j(),b.distance>=20&&s.score("plane"),O.y=Math.max(.04,yt+.104),S.rotation.x=S.rotation.z=0,b.wet&&vi(O.x,O.z,A))}}function ft(H,b,S){const O=Yi(H);O.hidden=!b,S&&O.lastChild.textContent!==S&&(O.lastChild.textContent=S)}y=!0;for(const H of s.initial)if(w={x:H.x,y:H.y,z:H.z},_=H.kind==="grove"?T():R(H.kind),H.kind==="grove")_.planted=H.planted,_.harvest=H.harvest;else if(H.kind==="cairn"){for(let b=0;b<H.stack;b++)D();H.lantern&&J(_),_.fallen=H.fallen}else Y(),_.lit=H.lit;y=!1,w=_=null;const U=p_(s,u,e.message,T,J,k);let vt=16;function xt(H=!1){t.getWorldDirection(l);const b=r.context(ft),S=!a.active()&&oe(c.x,c.z)<.1&&!b&&!o.aboard()&&e.available();o.update(A,M,vt,C,S,ft);const O=S&&!o.fishing(),Q=!b&&!o.aboard()&&!o.fishing()&&zt(c.x,c.z)>.18&&c.y-zt(c.x,c.z)<2.12;if(a.update(A,Q&&!S,u,ft)||oe(c.x,c.z)>.25){U(null,null,!1,!1),s.update(A,!1);for(const bt of["boat","skip","cairn","fire","plane"])ft(bt,!1);Yi("play").hidden=!Array.from(Yi("play").children).some(bt=>!bt.hidden);return}const lt=C===2||C===3;_=Q&&u.find(bt=>{const _t=bt.x-c.x,Dt=bt.z-c.z,Lt=qs(_t,Dt);return Lt<5.45&&(Lt<1.4||_t*l.x+Dt*l.z>Lt*.72)}),w=Q&&!_&&!O&&u.length<40&&z(),U(_,w,_?.lit||r.inside()&&r.burning(),!0,b),s.update(A,Q&&!S&&!_,H&&Q),ft("boat",O),ft("skip",O),ft("cairn",_?!_.lantern&&_.kind!=="grove"&&(_.fallen||_.kind==="fire"||_.stack===8||s.items[0]>0):w&&s.items[0]>0,_?_.kind==="fire"?"Pack up":_.fallen?"Recover stones":_.stack===8?"Take down":"Add stone":"Build cairn"),ft("fire",_?_.kind==="fire"&&!lt:w&&!lt&&s.items[0]>=2&&s.items[1]>=3,_?_.lit?"Put out":"Relight":"Campfire"),ft("plane",Q&&!O&&!lt&&l.y>-.72&&E(c.x+l.x,c.z+l.z,.06),"Fly plane"),Yi("play").hidden=!Array.from(Yi("play").children).some(bt=>!bt.hidden)}for(const[H,b]of[["cairn",D],["fire",Y],["plane",nt]])Yi(H).onclick=()=>{xt(),Yi(H).hidden||(b(),H!=="plane"&&s.commit(u)),xt()};function wt(H,b,S,O,Q,dt){vt=Q,A=H,C=O,M=S,N(dt>.01),it(),at(b),xt(dt>.01)}return wt.underground=()=>U(null,null,!1,!1),wt}const{sin:os,cos:na,hypot:Ul,PI:rf}=Math,Ui=(i,t)=>zt(i,t)-oe(i,t),Nl=()=>new X;function g_(){const i=[];for(const s of[-1,1])for(const o of[-1,1])i.push({end:s,side:o,at:Nl(),from:Nl(),to:Nl(),swing:!1,offset:(o===1?.5:0)+(s===1?.75:0)});let t=null,e=0,n=0;function r(s,o,a){const c=t?s.x-t.x:0,l=t?s.z-t.z:0,u=t?Math.atan2(os(s.dir-t.dir),na(s.dir-t.dir)):0,h=Ul(c,l),f=Ul(h/o,.52*u),m=a?h/a:0;n=me.damp(n,jt((m-1)/3),10,a);const p=.94+n*1.18;e+=f/p;for(const x of i){const{end:d,side:g}=x,v=(e+x.offset+n*(g*.144+d*.085)+2)%1,y=.61-.32*n,_=d*.44,w=g*.146,A=s.x+o*(_*na(s.dir)+w*os(s.dir)),C=s.z+o*(w*na(s.dir)-_*os(s.dir)),M=Ul(x.at.x-A,x.at.z-C)/o;if(!t)x.at.set(A,Ui(A,C),C);else if(x.recover||!x.swing&&M>.65&&v<y){x.recover||(x.from.copy(x.at),x.recover=0,x.swing=!0);const E=x.recover=Math.min(1,x.recover+a/.115);x.to.set(A,Ui(A,C),C),x.at.lerpVectors(x.from,x.to,E*E*(3-2*E)),x.at.y+=.12*o*os(rf*E),E===1&&(x.recover=0,x.swing=!1)}else if(f>2e-4&&v>=y){x.swing||(x.from.copy(x.at),x.swing=!0);const E=(v-y)/(1-y),z=jt((1-E)*(1-y)+y*.5,0,.66)*p*o,R=s.dir+jt(u*.42/Math.max(f,.001),-.49,.49);x.to.set(A+na(R)*z*h/(f*o),0,C-os(R)*z*h/(f*o)),x.to.y=Ui(x.to.x,x.to.z),x.at.lerpVectors(x.from,x.to,E*E*(3-2*E)),x.at.y=Math.max(x.at.y,Ui(x.at.x,x.at.z))+o*(.119+.165*n)*os(rf*E)}else x.swing&&(f>2e-4&&x.at.copy(x.to),x.swing=!1),x.at.y=Ui(x.at.x,x.at.z)}return t={x:s.x,z:s.z,dir:s.dir},{cycle:e,feet:i,speed:m,run:n}}return r}const{sin:be,cos:Rn,hypot:Jl,PI:Ca}=Math,Ee=(...i)=>new X(...i),x_=Ee(0,-1,0),__=Ee(0,1,0),v_=new we({vertexColors:!0,roughness:1,flatShading:!0,side:2}),As=2169381,ys=15059351;function M_(i){const t=-.44999999999999996,e=29+.99*5,n=zt(t,e)+1.085,r=Ie(i,"Raven"),s=Ie(r,"Breast",0,.25),o=Ie(s,"Head",.14,.095),a=[],c=2565688;Oe(s,c,[[-.49,-.042,.009,.07],[-.19,0,.061,.067],[0,0,.14,.125],[.14,0,.113,.091],[.207,.041,0,0]]),Oe(o,c,[[-.115,0,0,0],[-.022,.014,.107,.099],[.071,.019,.076,.073],[.097,0,0,0]]),Oe(o,4801873,[[.055,.009,.047,.053],[.175,.002,.024,.025],[.219,-.03,0,0]]);const l=xc(o,.04,.036,.088,.019);for(const f of[-1,1]){Bn(r,Ee(-.045,.2,.053*f),Ee(0,.015,.053*f),.022,.011,As),Bn(r,Ee(-.04,.015,.053*f),Ee(.082,.01,.053*f),.015,.005,As);const m=Ie(s,"Wing",.084,.034,.081*f);Oe(m,3486535,[[-.43,.013,0,0],[-.18,0,.076,.063],[-.056,0,.09,.052],[.026,0,0,0]]);const p=Ie(m,"Primaries",-.225,0);for(let x=0;x<5;x++){const d=(x-2)*.026;Oe(p,x%2?2565429:1645096,[[-.36+.023*x,d*2.35,0,0],[0,d,.029,.02],[.094,d,0,0]],4)}a.push({wing:m,tips:p,side:f})}gc(r);let u=0,h=0;return(f,m,p,x)=>{const d=Jl(x.x-t,x.z-e);!u&&d<2.6&&f>h&&(u=.001),u&&(u+=m,u>=9&&(u=0,h=f+3));const g=u*2*Ca/9,v=jt(Math.min(u,9-u)*4);r.position.set(t+7*be(g),n+6*be(g*.5)+v*.09*be(f*14),e-10*(1-Rn(g))),r.rotation.y=Math.atan2(10*be(g),7*Rn(g)),s.rotation.z=.48*(1-v)+.018*be(f*4)+v*.26*Rn(g*.5),o.rotation.y=(1-v)*jt(Math.atan2(e-x.z,x.x-t),-1.25,1.25),o.rotation.z=-.42*(1-v)+.34*Math.max(0,be(1.8*f))**8;for(const{wing:y,tips:_,side:w}of a)y.rotation.set(w*v*(.85*be(f*14)+.17),w*v*1.52,0,"XYZ"),_.rotation.y=w*v*(-.34+.27*Rn(f*14)),_.scale.x=.55+.45*v;l(f,p,d<4)}}function Ie(i,t,e=0,n=0,r=0){const s=new td;return s.name=t,s.position.set(e,n,r),i.add(s),s}function Oe(i,t,e,n=8){const r=[],s=[];let o;for(const[c,l,u,h,f=0]of e){const m=Array.from({length:n},(p,x)=>{const d=x*Ca*2/n;return[c,l+Rn(d)*u,f+be(d)*h]});if(o)for(let p=0;p<n;p++){const x=(p+1)%n,d=new Pt(t).multiplyScalar(.84+.22*Rn((p+.5)*Ca*2/n));r.push(...o[p],...o[x],...m[p],...m[p],...o[x],...m[x]);for(let g=0;g<6;g++)s.push(...d.toArray())}o=m}const a=new re;a.setAttribute("position",new Yt(r,3)),a.setAttribute("color",new Yt(s,3)),a.computeVertexNormals(),i.userData.parts??=[],i.userData.parts.push(a)}function Bn(i,t,e,n,r,s){const o=e.clone().sub(t),a=new Me(r,n,o.length(),6).toNonIndexed();a.deleteAttribute("uv");const c=t.clone().lerp(e,.5);a.applyQuaternion(new cr().setFromUnitVectors(__,o.normalize())).translate(...c.toArray());const l=new Pt(s),u=new Float32Array(a.attributes.position.count*3);for(let h=0;h<u.length;h+=3)l.toArray(u,h);a.setAttribute("color",new Pe(u,3)),i.userData.parts??=[],i.userData.parts.push(a)}function gc(i){i.traverse(t=>{if(!t.userData.parts)return;const e=new Zt(ho(t.userData.parts),v_);e.receiveShadow=!0,t.add(e),delete t.userData.parts})}function xc(i,t,e,n,r){const s=new Ze({color:As}),o=new _e;i.add(o),o.position.set(t,e,0);for(const a of[-1,1]){const c=new Zt(new Pn(r),s);c.position.z=n*a,c.scale.set(1.24,.74,.77),o.add(c)}return(a,c,l)=>{o.scale.y=1-.95*Math.pow(Math.max(0,Rn(a*1.59)),220),s.color.set(As).lerp(new Pt(l?16730642:16758342),1-c)}}function y_(i,t,e){const n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(x_,n.normalize()),i.position.copy(t)}function S_(i,t,e,n){const r=Ie(i,t===1?"Shoulder":"Hip"),s=Ie(r,t===1?"Carpus":"Hock"),o=Ie(s,"Hoof"),a=Ie(o,"Fetlock"),c=Ee(0,-1,0);Bn(r,Ee(0,.058,0),c,t===1?.11:.15,.048,n),Bn(s,Ee(0,.06,0),c,.053,.027,6502444),Bn(o,Ee(0,.075,0),c,.034,.026,3678758),Oe(a,As,[[-.049,.04,0,0],[-.027,.044,.044,.04],[.072,.033,.034,.043],[.103,.01,0,0]],6);const l=[r,s,o];function u(h,f,m){const p=f.clone().add(Ee(-.038,.158+m*.028,0)),x=p.clone().sub(h),d=x.length(),g=Ee(-x.y,x.x,0).normalize(),v=Math.sqrt(Math.max(.003,.488**2-d**2*.25)),y=h.clone().lerp(p,.52).addScaledVector(g,v*(t===1?.42:-.85)),_=[h,y,p,f.clone().add(Ee(0,.055,0))],w=new cr;for(let A=0;A<3;A++){const C=l[A];y_(C,_[A],_[A+1]);const M=C.quaternion.clone();if(A){const E=w.clone().invert();C.position.sub(_[A-1]).applyQuaternion(E),C.quaternion.premultiply(E)}w.copy(M),C.children.find(E=>E.isMesh).scale.y=C.scale.y,C.scale.y=1}a.position.copy(f).sub(p).applyQuaternion(w.clone().invert()),a.quaternion.copy(w).invert()}return u}function b_(i,t,e){const n=Ie(i,"Stag"),r=Ie(n,"Spine"),s=Ie(r,"Neck",.377,.054),o=Ie(s,"Skull",.567,.025),a=t?8601639:11231805;n.scale.setScalar(e),Oe(r,a,[[-.712,.052,0,0],[-.625,.021,.189,.17],[-.448,.008,.268,.212],[-.256,.02,.207,.157],[.058,-.021,.232,.194],[.32,-.01,.307,.206],[.49,.027,.267,.177],[.602,.03,.112,.132],[.614,.053,0,0]]),Oe(r,14402203,[[-.4,-.132,0,0],[.236,-.206,.082,.135],[.48,-.15,0,0]]);const c=Ie(r,"Tail",-.636,.127);Oe(c,ys,[[-.206,-.128,0,0],[-.07,-.046,.072,.064],[.032,0,0,0]]),Oe(s,a,[[-.09,0,.132,.143],[.094,-.008,.224,.168],[.348,.002,.142,.119],[.594,.023,.093,.095]]),Oe(s,ys,[[.132,-.157,0,0],[.32,-.116,.044,.069],[.54,-.071,0,0]]),Oe(o,a,[[-.124,.036,0,0],[-.064,.028,.151,.104],[.062,.033,.158,.123],[.168,.019,.098,.086],[.31,-.027,.057,.057]]),Oe(o,As,[[.281,-.015,.054,.062],[.33,-.021,.044,.059],[.353,-.025,0,0]]),Oe(o,ys,[[.026,-.067,0,0],[.121,-.084,.032,.072],[.3,-.071,0,0]]);const l=[],u=xc(o,.117,.057,.104,.027);for(const p of[-1,1]){const x=Ie(o,"Pinna",-.029,.127,p*.068);if(l.push(x),Oe(x,a,[[0,0,.023,.026],[.116,0,.057,.039],[.251,.032,0,0]],6),Oe(x,13797992,[[.037,0,0,0,p*.02],[.115,.005,.04,.016,p*.033],[.222,.031,0,0,p*.016]],5),t){let d=Ee(.031,.129,.062*p);for(const[g,[v,y,_]]of[[.045,.244,.111],[-.136,.396,.166],[-.219,.539,.214],[-.186,.71,.286]].entries()){const w=Ee(v,y,_*p);Bn(o,d,w,.033-.006*g,g===3?.001:.027-.006*g,4664617),g<3&&Bn(o,w,Ee(v+.145,y+.104+g*.055,p*(_+.069)),.019,.001,6504242),d=w}}}const h=g_(),f=[-1,1].flatMap(p=>[-1,1].map(x=>S_(n,p,x,a)));gc(n);let m=.65;return(p,x,d,g,v)=>{const{feet:y,cycle:_,speed:w,run:A}=h(p,e,d);n.position.set(p.x,Ui(p.x,p.z),p.z),n.rotation.y=p.dir,n.visible=Jl(v.x-p.x,v.z-p.z)<53;const C=_*2*Ca,M=jt(w*2),E=(Ui(p.x+.44*Rn(p.dir),p.z-.44*be(p.dir))-Ui(p.x-.44*Rn(p.dir),p.z+.44*be(p.dir)))/.88;r.rotation.z=jt(Math.atan(E),-.39,.39)+.095*A*be(C),r.position.y=.98+.012*be(x*2.1)+M*(.022*Rn(2*C)+.074*A*be(C)),r.scale.z=1+.026*be(x*2.1);const z=p.fear>0||Jl(v.x-p.x,v.z-p.z)<6,R=!z&&w<.07&&be(x*.65)<-.06;m=me.damp(m,(R?-1.19:z?1.19:.82)-A*.64,5,d),s.rotation.z=m+.052*be(C)*M+.024*Rn(x*2.1),R&&(r.position.y-=.087*jt(-m));const k=Math.atan2(p.z-v.z,v.x-p.x)-p.dir;o.rotation.set(0,z&&!p.fear?jt(Math.atan2(be(k),Rn(k)),-.72,.72):.147*be(x*1.4),-m-(R?1.08:.41)+.055*be(x*2),"YXZ"),l.forEach((V,q)=>V.rotation.set(0,(q?1:-1)*(.64+.22*be(x*3+q)**13),1.59+.12*be(x+q)+.48*A,"YXZ")),c.rotation.z=A*-.9+.21*be(x*3)**11,u(x,g,z),n.updateMatrix(),r.updateMatrix();const D=n.matrix.clone().invert();y.forEach((V,q)=>{const I=Ee(V.end*.44,.012,V.side*.138).applyMatrix4(r.matrix),F=V.at.clone().applyMatrix4(D);f[q](I,F,A)})}}function E_(i,t){const e=Ie(i,"Hare"),n=Ie(e,"Back"),r=Ie(n,"Skull",.173,.146);e.visible=!1,Oe(n,t,[[-.254,.032,0,0],[-.195,.022,.138,.129],[-.046,.018,.176,.14],[.137,.027,.103,.083],[.2,.092,0,0]]),Oe(n,ys,[[-.305,.068,0,0],[-.233,.061,.064,.052],[-.16,.058,0,0]]),Oe(r,t,[[-.122,0,0,0],[0,.014,.126,.113],[.089,0,.074,.076],[.154,-.037,0,0]]);const s=xc(r,.052,.043,.103,.022),o=[];for(const a of[-1,1]){const c=Ie(r,"Ear",-.044,.092,a*.043);Oe(c,t,[[0,0,.018,.02],[.149,0,.043,.034],[.32,.01,0,0]]),Oe(c,14129276,[[.027,0,0,0,a*.022],[.132,.006,.031,.017,a*.023],[.277,0,0,0,a*.012]]);const l=Ie(n,"Haunch",-.156,.038,.083*a),u=Ie(l,"Ankle",.06,-.122),h=Ie(n,"Foreleg",.12,.011,.067*a);Bn(l,Ee(),u.position,.085,.043,t),Bn(u,Ee(),Ee(-.113,-.074,0),.046,.023,t),Bn(u,Ee(-.113,-.074,0),Ee(.047,-.08,0),.028,.023,ys),Bn(h,Ee(),Ee(.045,-.168,0),.035,.02,t),Bn(h,Ee(.045,-.168,0),Ee(.125,-.174,0),.02,.022,ys),o.push({ear:c,thigh:l,ankle:u,fore:h})}return gc(e),(a,c,l)=>{e.visible=!0;const u=Math.pow((1+Rn(a.phase))*.5,1.35)*jt(a.speed*1.6),h=be(a.phase)*jt(a.speed);e.position.set(a.x,Ui(a.x,a.z),a.z),e.rotation.y=a.dir,n.position.y=.178+u*(.219+.032*a.speed)+.006*be(c*5),n.rotation.z=-h*.25,r.rotation.z=.11+.051*be(c*7)+h*.153,o.forEach(({ear:f,thigh:m,ankle:p,fore:x},d)=>{f.rotation.set(0,d?.28:-.28,1.75+u*.87+.32*be(c*3+d)**11,"YXZ"),m.rotation.z=-u*.79,p.rotation.z=u*.59,x.rotation.z=u*.89-h*.239}),s(c,l,!!a.fear)}}const{sin:ia,cos:Ys,hypot:Ra,abs:us,atan2:Ol}=Math;function Di(i,t,e,n=!1){return{x:i,z:t,homeX:i,homeZ:t,dir:e,goal:e,rabbit:n,speed:0,fear:0,next:0,phase:0,rest:0}}function sf(i,t){return oe(i,t)>.52||Ra(i,t)>66||zt(i,t)<.54||us(i+8)<4.15&&us(t-25)<4.8||t>28&&t<38&&us(i+1.65-.24*(t-29))<.94?!1:!Wn.some(([e,n,r])=>us(i-e)<r+.52&&Ra(i-e,t-n)<r+.52)}function of(i,t,e,n,r,s,o){const a=i.x-t.x,c=i.z-t.z,l=Ra(a,c),u=e>6?14:e>2?8.5:e>.2?3.15:2.1,h=Ol(-c,a),f=Ol(i.z-i.homeZ,i.homeX-i.x),m=o===3||o===2||s<5||s>21,p=us(s-6)<2||us(s-18)<2;if(i.fear=Math.max(0,i.fear-n),l<u*(i.rabbit?.8:1)&&(i.fear=i.rabbit?1.85:2.9),i.fear>0)i.goal=h+.25*ia(r*3),i.next=r+1.6,i.rest=r+.45;else if(r>=i.next){const E=Ra(i.x-i.homeX,i.z-i.homeZ);i.goal=E>(m?3:13)?f:i.dir+Math.random()*3.6-1.8,i.rest=r+(m?7:p?.7:2)+Math.random()*4,i.next=i.rest+2+Math.random()*5}const x=i.fear?i.rabbit?4.8:6.35:r<i.rest?0:i.rabbit?1.1:.68,d=.6+i.speed*.17;let g=null;for(const E of[0,.42,-.42,.85,-.85,1.36,-1.36,2,-2,Math.PI]){const z=i.goal+E;if(sf(i.x+Ys(z)*d,i.z-ia(z)*d)){g=z;break}}const v=(g??f)-i.dir,y=Ol(ia(v),Ys(v)),_=n*(i.fear?5.6:1.68);x>0&&(i.dir+=Math.max(-_,Math.min(_,y)));const w=g===null?0:x*Math.max(0,Ys(y));if(i.speed+=(w-i.speed)*(1-Math.exp(-9*n)),i.speed<.025){i.speed=0;return}const A=i.speed*n*(i.rabbit?1+.94*Ys(i.phase):1),C=i.x+Ys(i.dir)*A,M=i.z-ia(i.dir)*A;if(!sf(C,M)){i.speed=0,i.goal=g??f;return}i.x=C,i.z=M,i.phase+=i.speed*n*(i.rabbit?6:3.2)}const{sin:Tr,cos:$s,hypot:Ar,atan2:ra,exp:w_}=Math;function T_(){const i=[];let t,e;return(n,r,s,o,a)=>{const c=s&&r?(s.x-t)/r:0,l=s&&r?(s.z-e)/r:0;t=s?.x,e=s?.z;const u=Ar(c,l),h=u>.1&&u<5,f=h?c/u:0,m=h?l/u:0;for(let p=0;p<2;p++)for(let x=0;x<4;x++){const d=n*.151+p*2.4-x*.205,g=5+.18*Tr(x*2),v=(p?17:11)+g*Tr(d),y=(p?-10:14)+3.2*$s(d)+.21*Tr(x*4),_=p*4+x,w=i[_]??={x:v,z:y,yaw:ra(3.2*Tr(d),g*$s(d))};let A=(v-w.x)*1.45+g*.151*$s(d),C=(y-w.z)*1.45-3.2*.151*Tr(d);const M=Math.max(1,Ar(A,C)/1.85);if(A/=M,C/=M,s){const k=w.x-s.x,D=w.z-s.z,V=Ar(k,D)||.001,q=k*f+D*m,I=D*f-k*m,F=jt((8-q)/3)*jt(q/1.6)*jt((4-Math.abs(I))/1.8),et=Math.sign(I)||1,W=jt((5-V)/2);A=A*(1-W)+4.6*W*k/V-4*F*m*et,C=C*(1-W)+4.6*W*D/V+4*F*f*et}for(let k=p*4;k<_;k++){const D=i[k],V=w.x-D.x,q=w.z-D.z,I=Ar(V,q)||.001,F=Math.max(0,(k===p*4?.94:.66)-I)*6/I;A+=V*F,C+=q*F}const E=r/Math.max(1,Ar(A,C)/5);let z=w.x+A*E,R=w.z+C*E;if(s){const k=z-s.x,D=R-s.z;if(Ar(k,D)<2.45){const q=ra(D,k);z=s.x+2.45*$s(q),R=s.z+2.45*Tr(q)}}if(zt(z,R)>-.22){const k=z<12?1:-1;z=w.x+k*r*3,R=w.z-Math.sign(w.z)*r*3}if(Ar(z-w.x,R-w.z)>.001){const k=ra(w.z-R,z-w.x)-w.yaw;w.yaw+=ra(Tr(k),$s(k))*(1-w_(-r*12))}w.x=z,w.z=R,(!p||o)&&a(z,R,w.yaw,x?.52:1,x!==0)}}}const{sin:ze,cos:fi,hypot:af}=Math,sa=1448225,lf=16774357,cf=16358705;function A_(i,t){const e=M_(i),n=Jx(i),r=new fr(new ke(1,10,7),new we({roughness:.89}),1250);r.frustumCulled=!1,r.instanceMatrix.setUsage(35048),i.add(r);const s=new ue,o=new ue,a=new le,c=new Pt;let l=0;function u(_,w,A,C=0,M=1){s.position.set(_,w,A),s.scale.setScalar(M),s.rotation.set(0,C,0),s.updateMatrix()}function h(_,w,A,C,M,E,z,R=0,k=0,D=0){o.position.set(_,w,A),o.scale.set(C,M,E),o.rotation.set(k,D,R,"YXZ"),o.updateMatrix(),r.setMatrixAt(l,a.multiplyMatrices(s.matrix,o.matrix)),r.setColorAt(l++,c.set(z))}function f(_,w,A,C,M,E,z){u(_,Ir(_,w,E,z)+.07*C,w,A,C),h(0,.03,0,.414,.192,.201,M?14856013:8867894),h(-.11,.09,0,.33,.136,.218,M?12093252:11905696);const k=.039*ze(E*3.4+A*4);h(.256,.177+k*.5,0,.109,.14,.109,lf),h(.277,.304+k,0,.146,.149,.142,M?16042856:1270353),h(.445,.278+k,0,.122,.048,.073,cf);for(const D of[-1,1])h(.35,.34+k,D*.117,.019,.022,.018,sa)}const m=jx(i,t),p=[Di(8,38,.24),Di(19,-40,2.6),Di(-31,12,.71),Di(-18,-21,1.3)],x=[Di(-13,34,.72,!0),Di(6,-45,.1,!0),Di(51,13,1.6,!0),Di(29,37,-.6,!0)],d=p.map((_,w)=>b_(i,w%2===0,w%2?.86:1)),g=Array.from({length:9},(_,w)=>E_(i,[9988422,lf,10318151,8414025][w%4])),v=T_();function y(_,w,A,C,M,E,z,R,k){e(_,M,A,t.position),l=0;for(const[I,F]of p.entries())of(F,t.position,E,M,_,z,R),d[I](F,_+I*3,M,A,t.position);for(const[I,F]of x.entries())of(F,t.position,E,M,_,z,R),g[I](F,_+I,A);const D=Math.abs(z-18)<1.8||Math.abs(z-6)<1.8;v(_,M,k,R===2,(I,F,et,W,Z)=>f(I,F,et,W,Z,_,w));const V=A<.35;n(_,V&&R!==3);const q=V||R===3?0:R===2||R===4?2:D?9:4;for(let I=0;I<q;I++){const F=I*1.91+_*.185,et=10+I*1.9,W=12+ze(F)*et,Z=fi(F)*et,J=Math.max(zt(W,Z)+2.8,4+I*.91+1.74*ze(F*3+I));u(W,J,Z,F,.61+.16*ze(I));const B=16051420,L=.85*ze(_*9+I)*Math.max(.08,ze(_*.9+I));h(0,0,0,.27,.069,.073,B),h(.2,.046,0,.088,.077,.08,B),h(.29,.037,0,.069,.023,.023,cf),h(-.249,.047,0,.124,.019,.091,sa,-.23);for(const G of[-1,1])h(0,.19*ze(L),G*.19*fi(L),.117,.032,.23,14082027,0,-G*L),h(-.08,.38*ze(L)+.15*ze(L-.31),G*(.38*fi(L)+.14*fi(L-.31)),.067,.022,.21,2701127,0,-G*(L-.31),-G*.45)}if(m(M,V&&R<2,w),A>.65&&R<2)for(let I=0;I<76;I+=6){const F=_*(.61+.14*ze(I))+I*5.41,et=(I<36?-2:I<56?-43:14)+ze(I*22)*12+3.1*ze(F),W=(I<36?35:I<56?14:-2)+fi(I*7)*10+2.7*fi(F*.86),Z=Math.max(.1,zt(et,W))+.95+.44*ze(F*2)+.2*ze(F*4);if(ze(.27*_+I)>.04&&af(et-t.position.x,W-t.position.z)>1.8&&af(et-t.position.x,W-t.position.z)<19){u(et,Z,W,F,(.47+.13*fi(I))*Math.min(1,4*ze(.27*_+I)));const J=.47+ze(_*17+I)*.87;h(0,0,0,.069,.012,.013,sa);for(const B of[-1,1]){const L=[16748053,16767538,5098239,16772832][I%4];h(.026,.074*ze(J),B*.074*fi(J),.066,.009,.099,sa,0,-B*J),h(.026,.074*ze(J),B*.074*fi(J),.056,.013,.084,L,0,-B*J),h(-.045,.051*ze(J),B*.051*fi(J),.041,.009,.063,L,0,-B*J)}}}r.visible=l>0,r.count=l,r.instanceMatrix.needsUpdate=!0,l&&(r.instanceColor.needsUpdate=!0)}return y.burrow=(_,w)=>{const A=Di(_,w,Math.random()*6.28,!0);A.fear=3,x.length>=9&&x.splice(4,1),x.push(A)},y}function C_(i,t,e,n){const r=new Hn(n?384:768,n?256:512),s=new cn,o=new Uint8Array(256*256);for(let d=0;d<o.length;d++)o[d]=me.clamp((zt(12+(d%256-128)*.32,((d>>8)-128)*.32)+10)*16,0,255);const a=new Rs(o,256,256,1028);a.magFilter=a.minFilter=1006,a.needsUpdate=!0;const c={clock:{value:0},wind:{value:0},ground:{value:a},reflection:{value:r.texture},vp:{value:new le},light:{value:1},sun:{value:new X}};c.rings={value:Aa};const l=new fn({transparent:!0,side:2,uniforms:c,vertexShader:`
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
 }`}),u=new Zt(new si(60,76,128,160).rotateX(-Math.PI/2).translate(12,0,0),l);u.renderOrder=1,i.add(u);const h=[new $i(new X(0,1,0),0)],f=new Ga,m=new le,p=new ur(new X(-15,-.2,-35),new X(39,.2,35));let x=0;return(d,g,v,y)=>{c.clock.value=d,c.wind.value=g,c.light.value=v,c.sun.value.copy(y).normalize(),!(e.position.y<0||n&&x++%2)&&(e.updateMatrixWorld(),f.setFromProjectionMatrix(m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),f.intersectsBox(p)&&(s.copy(e),s.position.y*=-1,s.rotation.order="YXZ",s.rotation.x=-e.rotation.x,s.updateMatrixWorld(),c.vp.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),u.visible=!1,t.clippingPlanes=h,t.setRenderTarget(r),t.render(i,s),t.setRenderTarget(null),t.clippingPlanes=[],u.visible=!0))}}const{hypot:fs,sin:uf,cos:Bl,abs:hs}=Math;function R_(i,t,e){const n=e?38:19,r=Wn.filter(([l,u,h])=>fs(i.x-l,i.z-u)<n+h+6);function s(l,u,h,f){let m=fs(l+8,u-25)<10?10:0;for(const[p,x,d]of r){const g=p-l,v=x-u,y=jt(g*h+v*f,0,3),_=fs(g-h*y,v-f*y)-d;m=Math.max(m,4*Math.max(0,2.35-_))}return m}function o(l,u,h,f){for(const[m,p,x]of r){const d=m-l.x,g=p-l.z,v=jt(d*u+g*h,0,f);if(v>0&&fs(d-v*u,g-v*h)<x+.32)return!1}return!0}function a(l,u){let h=null,f=1/0;for(let m=0;m<72;m++){const p=t+m*Math.PI/36,x=uf(p),d=-Bl(p),g=1.6*(1-Bl(p-t));for(let v=.4;v<=u&&v+g<f;v+=.4){const y=l.x+x*v,_=l.z+d*v;if(hs(y+8)<3.6&&hs(_-25)<4||oe(y,_)>.04)break;const w=zt(y,_);if(e?w>.45:w<-2.65){if(o(l,x,d,v)){const A=v+g+(e?s(y,_,x,d):0);A<f&&(h={x:y,z:_},f=A)}break}}}return h}const c=a(i,n);if(c)return[c];for(const l of[1,-1,2,-2,0,3,-3,4]){const u=t+l*Math.PI/4,h=uf(u),f=-Bl(u);if(!o(i,h,f,2))continue;const m={x:i.x+h*2,z:i.z+f*2};if(oe(m.x,m.z)>.04||hs(m.x+8)<4&&hs(m.z-25)<5)continue;const p=a(m,n);if(p)return[m,p]}return[]}function P_(i,t){const e=fs(i,t);if(e<.14)return[0,0];const n=jt((e-.14)/.86)**1.32,r=Math.sign(i)*Math.max(0,hs(i)-.16*e),s=Math.sign(t)*Math.max(0,hs(t)-.16*e),o=n/fs(r,s);return[r*o,s*o]}const Ot=i=>document.querySelector(i),{sin:gn,cos:mi,PI:Pa,hypot:Kn}=Math,ar=matchMedia("(pointer:coarse)").matches||innerWidth<760,kn=new W1({canvas:Ot("#view"),antialias:!ar,powerPreference:"high-performance"}),Rr=cx(kn,ar),Ue=new cn(65,1,.055,340),ye=new rc,It=Ue.position;Ue.rotation.order="YXZ";function nh(){kn.setPixelRatio(Math.min(devicePixelRatio,ar?1.2:1.5)),kn.setSize(innerWidth,innerHeight),Ue.aspect=innerWidth/innerHeight,Ue.fov=ar&&Ue.aspect<1?76:65,Ue.updateProjectionMatrix()}nh();addEventListener("resize",nh);const ds=new Pt,ao=new Pt,Kl=new Gf(15004671,16768173,1.55),Vn=new Yd(16772038,2.1);ye.fog=new Ba(ao,.009);ye.background=ds;ye.add(Kl,Vn,Vn.target);kn.shadowMap.enabled=!0;kn.shadowMap.autoUpdate=!1;kn.shadowMap.type=1;Vn.castShadow=!0;Object.assign(Vn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:205});Vn.shadow.mapSize.setScalar(ar?1024:2048);Vn.shadow.normalBias=.035;Vn.shadow.bias=-2e-4;Vn.shadow.camera.updateProjectionMatrix();const ih={value:0},D_=tx(ye,ih),L_=C_(ye,kn,Ue,ar),Dn=rx(ye,Ue),rh=A_(ye,Ue),hn=u_(ye,Ue,Dn.message);Dn.restore(hn);const Ve=d_(ye,Ue,Dn.message,()=>bc(7),hn),_n=f_(ye,Ue,hn,Dn.message,i=>{Ce=i,Ii=En=0}),rr=c_(ye,Ue,hn,Dn.message,rh,kn,i=>Ce=i),ff=m_(ye,Ue,Dn,()=>{Ce=Math.min(Ce,-.39)},Ve,hn,_n,rr),I_=lx(ye,Ue),F_=ax(ye,It,hn.score),hi=new Zt(new ke(260,40,32),new fn({side:1,depthWrite:!1,uniforms:{sunshine:{value:0},aurora:{value:0},cloudNoise:{value:dc()},cloudOffset:{value:0},cover:{value:0},sky:{value:ds},foggy:{value:ao},sun:{value:new X},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sky,foggy,sun;uniform float night,cloudOffset,cover;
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
 }`}));hi.renderOrder=-10;ye.add(hi);const U_=new ke(1,12,8),N_=Array.from({length:9},()=>{const i=new Zt(U_,new Ze({color:16774887,transparent:!0,depthWrite:!1}));return ye.add(i),i}),ps=new _e;for(let i=0;i<12;i++){const t=new _e;t.position.set(Ht()*18,Ht()*4,Ht()*8);for(const e of[-1,1]){const n=new Zt(new Mi(.13,.69,3).rotateZ(-e*Pa/2).translate(e*.32,0,0),new Ze({color:1649980}));t.add(n)}ps.add(t)}ye.add(ps);const Ge=new Float32Array((ar?2600:3900)*3);for(let i=0;i<Ge.length;i++)Ge[i]=Ht()*32-16;const _c=new re;_c.setAttribute("position",new Pe(Ge,3));const Da=document.createElement("canvas");Da.width=Da.height=32;const vc=Da.getContext("2d"),Ya=vc.createRadialGradient(16,16,0,16,16,16);Ya.addColorStop(0,"white");Ya.addColorStop(.49,"#fffffff2");Ya.addColorStop(1,"#ffffff00");vc.fillStyle=Ya;vc.fillRect(0,0,32,32);const Zi=new wf(_c,new sc({map:new oc(Da),size:.147,color:16777215,transparent:!0,opacity:.94,depthWrite:!1}));Zi.frustumCulled=!1;ye.add(Zi);const La=new re,Pr=new Float32Array(Ge.length*2);La.setAttribute("position",new Pe(Pr,3));const ms=new sd(La,new mo({color:13035007,transparent:!0,opacity:.47,depthWrite:!1}));ms.frustumCulled=!1;ye.add(ms);const O_=Array.from({length:14},()=>{const i=new Zt(new Mi(.27,15,6),new Ze({color:16768921}));return ye.add(i),i}),po=Ot("#clockMode"),Ia=Ot("#hour");function Mc(){const i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600}let ln=Mc(),mn=.35,jn=0,en=0,ls=0,Qs=100,Ql=100,Ye=0,zn=!1;const yc=Zx(ye,Ue,Dn.message,i=>{Ce=i},hn.score);let fe=0,Ce=-.135,En=0,Ii=0,di=!1,An={},ca=0,ua=0,$e=[],ni=!1,fa=0,Qi=0,tr=0,Fa=!1,tc=0,gi=!1,ha=!1;const to=Ot("#cross"),da=Ot("#dive");function lr(){$e=[],fa=0}to.onclick=()=>{if($e.length){lr();return}ni=!1,gi=!0,$e=R_(It,fe,zt(It.x,It.z)<0),$e.length||Dn.message("Move past the rocks and try again")};da.onclick=()=>{lr(),gi=!0,ni=!(ni||zn)};function B_(){const i=zt(It.x,It.z),t=_n.aboard(),e=!t&&!_n.fishing()&&!Ve.inside()&&!Ve.near()&&!rr.active()&&!sr.active()&&oe(It.x,It.z)<.04;document.body.classList.toggle("aboard",t),document.body.classList.toggle("swimming",e&&i<0),to.hidden=!e||!$e.length&&jf(It.x,It.z)>.23,da.hidden=!e||$e.length>0||!zn&&!ni&&i>-2.5;const n=$e.length?"Stop":i<0?"To shore":"Swim",r=ni||zn?"Surface":"Dive";to.textContent!==n&&(to.textContent=n),da.textContent!==r&&(da.textContent=r),to.classList.toggle("active",!!$e.length)}const sr=o_(Ue,hn,Dn.message,(i,t)=>{fe=i,Ce=t,di=!1,Ii=En=0});Ot("#descend").onclick=()=>{rr.reset(),sr.enter(fe,Ce)};const sh={Bubbles:Mx,Diamond:wx,Gem:Px,KeyRound:Lx,ArrowDown:gx,Archive:mx,Shovel:Hx,Mountain:Bx,Check:yx,Undo2:Yx,Backpack:_x,Ship:Vx,Fish:Cx,Hand:Dx,DoorOpen:Tx,Lightbulb:Fx,Bed:vx,Flame:Rx,Layers:Ix,Send:kx,Feather:Ax,Sailboat:Gx,Waves:$x,MapPin:Ux,Sun:qx,Cloud:Ex,CloudRain:bx,CloudLightning:Sx,Snowflake:Xx,Maximize:Nx,Mouse:zx,SlidersHorizontal:Wx,ArrowUp:xx,Moon:Ox},z_=["Clear","Cloudy","Rain","Storm","Snow"],Ua=Ot("#weatherChoice");function oh(i){jn=i,Ua.value=String(i),document.querySelectorAll("nav button").forEach((t,e)=>{t.classList.toggle("active",e===i),t.setAttribute("aria-pressed",String(e===i))}),i===3&&(ls=1)}Ua.onchange=()=>oh(Number(Ua.value));z_.forEach((i,t)=>{const e=document.createElement("button");e.innerHTML='<i data-lucide="'+["sun","cloud","cloud-rain","cloud-lightning","snowflake"][t]+'"></i>'+i,Ua.add(new Option(i,t)),e.onclick=()=>oh(t),Ot("nav").append(e)});Ot("nav button").click();pc({icons:sh});const G_=["N","NE","E","SE","S","SW","W","NW"];for(let i=-12;i<=84;i++){const t=document.createElement("span");t.style.left=i*14+"px",i%9===0&&(t.className="major",t.textContent=G_[(i/9+8)%8]),Ot("#ticks").append(t)}function Sc(i){yc.reset(),lr(),ni=!1,Qi=tr=0,gi=!1,Ot("#gather").hidden=!0,_n.reset(),rr.reset();const[,t,e,n]=ii[i];It.set(t,Math.max(.49,zt(t,e)+1.75)-oe(t,e),e),fe=!i&&innerWidth<innerHeight?-.31:n,Ce=-.085,Ii=En=0,Ot("#travel").hidden=!0}ii.forEach(([i],t)=>{const e=document.createElement("button");e.textContent=i,e.onclick=()=>Sc(t),Ot("#travel").append(e)});Sc(0);const Na=Ot("#map canvas").getContext("2d");for(let i=0;i<360;i+=2)for(let t=0;t<360;t+=2){const e=(i-180)/1.43,n=(t-180)/1.43,r=zt(e,n),s=new Pt(r<0?2526625:Q1(e,n,r));s.multiplyScalar(.68+.27*Ht()+.31*(r-zt(e+1,n))),Na.fillStyle="#"+s.getHexString(),Na.fillRect(i,t,2,2)}Na.fillStyle="#6b2c13";Na.fillRect(163,211,10,9);hn.visit=i=>{Sc(Je(i.x,i.z));for(let t=0;t<25;t++){const e=t*2.4,n=t===24?0:2.8,r=i.x-gn(e)*n,s=i.z+mi(e)*n;if(!(n&&(zt(r,s)<.35||oe(r,s)>.1||Wn.some(([o,a,c])=>Kn(r-o,s-a)<c+.32)))){fe=e,Ce=-.2,It.set(r,zt(r,s)+1.72,s);break}}Ot("#pack").hidden=!0};function $a(i){const t=Ot(i).hidden;Ot("#pack").hidden=Ot("#panel").hidden=Ot("#travel").hidden=!0,Ot(i).hidden=!t}Ot("#settings").onclick=Ot("#time").onclick=()=>$a("#panel");Ot("#bag").onclick=()=>$a("#pack");Ot("#map").onclick=()=>$a("#travel");Ot("#help").onclick=()=>Ot("#panel p").hidden=!Ot("#panel p").hidden;Ot("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Ot("#flock").onclick=()=>{Qs=0,Ot("#panel").hidden=!0};Ot("#meteor").onclick=()=>{bc(22),Ql=0,Ce=.29,Ot("#panel").hidden=!0};const Oa=()=>Math.floor(ln*60+1e-7)%1440,hf=()=>[Math.floor(Oa()/60),Oa()%60].map(i=>String(i).padStart(2,"0")).join(":");function bc(i){po.value="fixed",ln=i}Ia.oninput=()=>bc(+Ia.value/60);po.onchange=()=>{po.value==="live"&&(ln=Mc())};function k_(i){po.value==="live"?ln=Mc():po.value==="fast"&&(ln=(ln+i*.12)%24),+Ia.value!==Oa()&&(Ia.value=Oa()),Ot("#time span").textContent=hf(),document.querySelectorAll("output").forEach((t,e)=>t.value=[hf(),Math.round(mn*100)+"%",Ot("#sound").value+"%"][e])}Ot("#wind").oninput=i=>mn=i.target.value/100;let Li,zl,gs;Ot("#sound").oninput=()=>{if(!Li){Li=new AudioContext;const i=Li.createBuffer(1,Li.sampleRate*3,Li.sampleRate),t=i.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Ht()*2-1;const e=Li.createBufferSource();e.buffer=i,e.loop=!0,gs=Li.createBiquadFilter(),zl=Li.createGain(),e.connect(gs).connect(zl).connect(Li.destination),e.start()}zl.gain.value=Ot("#sound").value*.003};addEventListener("keydown",i=>{Ve.exhibit.active()||(/^(Arrow|Key[WASDC]$|Space$)/.test(i.code)&&(lr(),gi=!1,ni=!1),An[i.code]=!0,i.code==="Space"&&!i.repeat&&(di=!0,i.preventDefault()),i.code==="KeyI"&&!i.repeat&&$a("#pack"),i.code==="KeyH"&&!i.repeat&&document.body.classList.toggle("hidden"),i.code==="Escape"&&(Ot("#pack").hidden=Ot("#panel").hidden=Ot("#travel").hidden=!0))});addEventListener("keyup",i=>An[i.code]=!1);addEventListener("blur",()=>{An={},lr(),Qi=tr=0});function Ec(i,t,e,n){let r;i.onpointerdown=o=>{r==null&&(r=o.pointerId,i.setPointerCapture(r),t(o))},i.onpointermove=o=>{r===o.pointerId&&e(o)};function s(){r!=null&&(r=null,n())}i.onlostpointercapture=i.onpointercancel=o=>{r===o.pointerId&&s()},addEventListener("blur",s)}let Gl,kl,xi;Ot("#view").addEventListener("pointerup",i=>{!sr.active()&&!Ve.inside()&&xi&&xi.id===i.pointerId&&Kn(i.clientX-xi.x,i.clientY-xi.y)<6&&!yc.pop(i.clientX,i.clientY)&&!_n.aboard()&&!_n.fishing()&&Dn.tap(i.clientX,i.clientY),xi=null});Ec(Ot("#view"),i=>{Fa=!0,xi=Ot("#pack").hidden&&Ot("#travel").hidden&&Ot("#panel").hidden?{x:i.clientX,y:i.clientY,id:i.pointerId}:null,Gl=i.clientX,kl=i.clientY,Ot("#pack").hidden=Ot("#travel").hidden=Ot("#panel").hidden=!0},i=>{const t=i.clientX-Gl,e=i.clientY-kl;i.pointerType==="touch"?(Qi+=t*.0054,tr-=e*.0033,tc=Ye,ha=!1,xi&&Kn(i.clientX-xi.x,i.clientY-xi.y)>6&&(xi=null)):(fe+=t*.005,Ce=jt(Ce-e*.005,-1.47,1.47)),Gl=i.clientX,kl=i.clientY},()=>{Fa=!1,tc=Ye});let wc=0,Tc=0;function df(i){const t=Ot("#stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,r=Math.max(43,Kn(e,n));[wc,Tc]=P_(e/r,-n/r),gi=!0,lr(),Ot("#stick b").style.transform="translate("+38*e/r+"px,"+38*n/r+"px)"}Ec(Ot("#stick"),df,df,()=>{wc=Tc=ca=ua=0,Ot("#stick b").style.transform=""});Ec(Ot("#jump"),()=>{di=An.Space=!0},()=>{},()=>An.Space=!1);let xs=0,eo=!1;Ot("#quiet").onclick=()=>{eo=!eo,Ot("#quiet").classList.toggle("active",eo),Ot("#quiet").setAttribute("aria-pressed",eo)};function pf(i){const t=1-Math.exp(-28*i);(Qi||tr)&&(fe+=Qi*t,Ce=jt(Ce+tr*t,-1.47,1.47),Qi*=1-t,tr*=1-t,Kn(Qi,tr)<1e-4&&(Qi=tr=0)),ca=me.damp(ca,wc,17,i),ua=me.damp(ua,Tc,17,i),(_n.aboard()||_n.fishing()||rr.active()||sr.active())&&(lr(),ni=!1);const e=(s,o)=>+!!(An[s]||An[o]),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown")+ua,r=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft")+ca;if(sr.active())sr.move(n,r,fe,i,An.ShiftLeft?8:4.5),Ue.rotation.set(Ce,-fe,0,"YXZ"),di=!1,En=0;else if(rr.move())di=!1,Ii=En=xs=0,zn=!1,Ue.rotation.set(Ce,-fe,0,"YXZ");else if(_n.aboard())_n.move(n,r,fe,i),di=!1,Ii=En=xs=0,zn=!1,Ue.rotation.set(Ce,-fe,0,"YXZ"),Ot("#region").textContent="Glasswater Lake";else{const s=(eo||An.KeyZ?1.2:An.ShiftLeft||An.ShiftRight?9:gi?3.85:4.4)*(hn.fed()?1.35:1)*i/Math.max(1,Kn(n,r));let o=It.x+(gn(fe)*n+mi(fe)*r)*s,a=It.z+(gn(fe)*r-mi(fe)*n)*s;if($e.length){const h=$e[0].x-It.x,f=$e[0].z-It.z,m=Kn(h,f),p=Math.atan2(h,-f)-fe;Fa||(fe+=jt(Math.atan2(gn(p),mi(p)),-3*i,3*i));const x=Math.min(1,i*4.4/Math.max(.001,m));o=It.x+h*x,a=It.z+f*x}gi&&!Fa&&!rr.active()&&!ni&&($e.length||Ye-tc>.85&&n>.2)&&(Math.abs(Ce)>.48&&(ha=!0),($e.length||ha)&&(Ce=me.damp(Ce,-.12,$e.length?4:2,i)),Math.abs(Ce+.12)<.02&&(ha=!1));for(const[h,f,m]of Wn){const p=Kn(o-h,a-f);p<m+.23&&p>0&&(o=h+(o-h)*(m+.23)/p,a=f+(a-f)*(m+.23)/p)}[o,a]=Ve.resolve(o,a);const c=oe(It.x,It.z);c>.04&&c-oe(o,a)>Kn(o-It.x,a-It.z)*1.15+.008&&It.y<=zt(It.x,It.z)-c+1.82&&!di&&(o=It.x,a=It.z),xs=i>0?Kn(It.x-o,It.z-a)/i:0,$e.length&&(Kn(o-$e[0].x,a-$e[0].z)<.08&&$e.shift(),fa=xs<.4?fa+i:0,fa>.45&&(lr(),Dn.message("Path blocked · try a different angle"))),It.x=Le(o),It.z=Le(a),(It.x!==o||It.z!==a)&&(o=It.x,a=It.z,Dn.message("Over the horizon · "+ii[Je(o,a)][0]));const l=oe(o,a),u=Ve.floor(o,a,zt(o,a)-l)+1.72;if(u>-.12&&(ni=!1),!l&&u<.49&&It.y<.75){const h=An.Space?-5:An.KeyC?4:gi?ni?2.6:-4:n&&Math.abs(Ce)>.23?-n*gn(Ce)*5:0;Ii=jt(Ii+i*h,0,.49-u),It.y=me.damp(It.y,.49-Ii,9,i),En=0}else Ii=0,di&&!Ve.inside()&&!Ve.near()&&It.y<=u+.12&&(En=6.7),gi&&!l&&En===0&&!di&&It.y-u<.35?It.y=me.damp(It.y,u,19,i):(En-=19*i,It.y+=En*i),It.y<u&&(It.y=gi&&!l&&!Ve.near()&&En===0?Math.max(It.y,u-.13):u,En=0);(Ve.inside()||Ve.near())&&(It.y=Math.min(It.y,u+.14)),di=!1,zn=!l&&It.y<0,Ue.rotation.set(Ce,-fe,0,"YXZ"),Ot("#region").textContent=Ve.inside()?"Lake Cottage":zn?"Underwater":l>.32?"Pit · "+Math.max(0,zt(o,a)+1.72-It.y).toFixed(1)+" m":u<1.4?ii[4][0]:ii[Je(o,a)][0]}ar&&B_(),Ot("#ticks").style.transform="translateX("+-((fe/(2*Pa)%1+1)%1)*1008+"px)",Ot("#map span").style.transform="translate(-50%,-50%) rotate("+fe+"rad)",Ot("#map span").style.left=50+It.x*.38+"%",Ot("#map span").style.top=50+It.z*.38+"%"}let mf=performance.now(),gf=new X(100,0,0),xf=-1;const pa=Ot("#clearDream"),V_=matchMedia("(prefers-reduced-motion: reduce)");pa.onclick=()=>{hn.trail.effects.prism=0,hn.save()};function H_(){const i=jt(((hn.trail.effects.prism||0)-Date.now())/1e3,0,30);if(pa.hidden=i<=0,i){const t="End colours · "+Math.ceil(i)+"s";pa.textContent!==t&&(pa.textContent=t)}Rr.tint(Math.min(1,(30-i)/1.4,i/2),V_.matches?0:(30-i)*.55,hn.active("glow"))}function ma(i){H_();const t=jt((i-mf)/1e3,0,.06);if(mf=i,Ye+=t,Qs+=t,Ql+=t,k_(t),Ve.exhibit.active()){Rr.begin(),Ve.exhibit.render(kn,ye),Rr.finish(),requestAnimationFrame(ma);return}if(sr.active()){ff.underground(),pf(t),Rr.begin(),sr.render(kn,Ye,t),Rr.finish(),gs&&(gs.frequency.value=180),requestAnimationFrame(ma);return}Ve.update(Ye,t),pf(t),ih.value=Ye,I_(Ye,t);const e=ln>=6&&ln<18?"sun":"moon";Ot("#time svg").getAttribute("data-lucide")!==e&&(Ot("#time svg").setAttribute("data-lucide",e),pc({icons:sh})),en=me.damp(en,[0,.46,.72,.9,.46][jn],6,t),jn===3&&Ht()<t*.27&&(ls=1),ls=Math.max(0,ls-t*4);const n=jt((gn((ln-6)*Pa/12)+.14)*2.4),r=Math.exp(-(((Math.abs(ln-12)-5.8)*1.25)**2)),s=n*(1-en*.73),o=(ln-12)*Pa/12,a=n*jt(mi(o)*1.55)*jt(1-en*2.2);hi.material.uniforms.sunshine.value=a;const c=hi.material.uniforms.sun.value;if(c.set(gn(o),Math.abs(mi(o))+.18,.38).normalize(),Vn.position.copy(It).addScaledVector(c,104),Vn.target.position.copy(It),Vn.color.set(16766109).lerp(new Pt(16742195),r),Vn.intensity=.18+n*2.65*(1-en)+ls*2+a*.88,Kl.intensity=.38+s*.94+ls*2+a*.46,Kl.color.set(8625657).lerp(new Pt(11979245),n),ds.set(1055810).lerp(new Pt(4547707),n).lerp(new Pt(3684684),en),ds.lerp(new Pt(5413582),a),ao.set(2504025).lerp(new Pt(16767922),n).lerp(new Pt(16750183),r).lerp(new Pt(7436423),en),ao.lerp(new Pt(16772305),a*.63),ye.fog.color.copy(ao),ye.fog.density=.009+en*.021+D_(It)*.032,hi.material.uniforms.aurora.value=hn.complete()?1:0,zn&&(ds.set(554634),ye.fog.color.copy(ds),ye.fog.density=.087),hi.visible=!zn,hi.position.copy(It),hi.material.uniforms.night.value=1-n,hi.material.uniforms.cloudOffset.value+=t*(7e-5+mn*51e-5),hi.material.uniforms.cover.value=en,N_.forEach((l,u)=>{l.visible=Ve.burning();const h=(Ye*.18+u/9)%1;l.position.set(-6.26+h*h*mn*9,8.4+4*h,24.29),l.scale.setScalar(.25+h*.69),l.material.opacity=(.13+.19*n)*(1-h)}),ps.position.set(It.x+gn(fe)*37+mi(fe)*(Qs*3-18),It.y+9,It.z-mi(fe)*37+gn(fe)*(Qs*3-18)),ps.rotation.y=-fe,ps.visible=Qs<20,ps.children.forEach((l,u)=>l.children.forEach((h,f)=>h.rotation.z=(f?1:-1)*(.25+.6*gn(Ye*5+u)))),O_.forEach((l,u)=>{const h=Ql-u*.39;l.visible=h>0&&h<1.9,l.position.set(It.x+gn(fe)*58+mi(fe)*(h*24-35+u%4*12),It.y+51-25*h,It.z-mi(fe)*58+gn(fe)*(h*24-35+u%4*12)),l.rotation.set(0,-fe,.76,"YXZ")}),Zi.visible=jn===4&&!zn&&!Ve.inside(),ms.visible=(jn===2||jn===3)&&!zn&&!Ve.inside(),Zi.visible||ms.visible){ms.position.copy(It),Zi.position.copy(It);const l=jn===3;La.setDrawRange(0,Math.floor(Ge.length/3*(l?1:.73))*2),ms.material.opacity=l?.61:.47;for(let u=0;u<Ge.length;u+=3)Ge[u]+=t*(Zi.visible?mn*2+.52*gn(u+Ye*1.8):mn*8+(l?5:0)),Ge[u]>16&&(Ge[u]-=32),Ge[u]<-16&&(Ge[u]+=32),Ge[u+1]-=t*(Zi.visible?1.25+u%7*.18:l?24:17),Ge[u+1]<-16&&(Ge[u+1]+=32),Pr[u*2]=Ge[u],Pr[u*2+1]=Ge[u+1],Pr[u*2+2]=Ge[u+2],Pr[u*2+3]=Ge[u]-.23*mn-(l?.15:0),Pr[u*2+4]=Ge[u+1]+(l?.63:.45),Pr[u*2+5]=Ge[u+2];Zi.visible?_c.attributes.position.needsUpdate=!0:La.attributes.position.needsUpdate=!0}gs&&(gs.frequency.value=zn?150:420+mn*300+en*1800+100*gn(Ye)),(gf.distanceTo(It)>8||Math.abs(xf-ln)>.12)&&(gf.copy(It),xf=ln,kn.shadowMap.needsUpdate=!0),Dn.update(Ye,t,mn+en*.5),ff(Ye,t,mn+en*.5,jn,ln,xs),yc.update(Ye,t,mn,jn,!Ve.inside()&&!_n.aboard()&&!_n.fishing()&&!rr.active()&&oe(It.x,It.z)<.1&&zt(It.x,It.z)>.18),F_(Ye,mn+en*.5,jn,_n.aboard()),rh(Ye,mn+en*.5,n,en,t,xs,ln,jn,_n.hull()),L_(Ye,mn+en*.5,s+.13,c),Rr.begin(),kn.render(ye,Ue),Rr.finish(),requestAnimationFrame(ma)}requestAnimationFrame(i=>{ma(i),requestAnimationFrame(()=>window.dispatchEvent(new Event("wildreach-ready")))});
