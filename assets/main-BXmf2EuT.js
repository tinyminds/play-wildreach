const Rn="srgb",Cs="srgb-linear",ya="linear",pe="srgb";const Vc="300 es";function Mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){const i=Sa("canvas");return i.style.display="block",i}const Hc={};function ba(...i){const t="THREE."+i.shift();console.log(t,...i)}function Sf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Sf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Sf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wa(...i){const t=i.join(" ");t in Hc||(Hc[t]=!0,$t(...i))}function Sh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const bh={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wc=1234567;const oo=Math.PI/180,po=180/Math.PI;function Mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function oc(i,t){return(i%t+t)%t}function wh(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Eh(i,t,e){return i!==t?(e-i)/(t-i):0}function ao(i,t,e){return(1-e)*i+e*t}function Th(i,t,e,n){return ao(i,t,1-Math.exp(-e*n))}function Ah(i,t=1){return t-Math.abs(oc(i,t*2)-t)}function Ch(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ph(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dh(i,t){return i+Math.random()*(t-i)}function Lh(i){return i*(.5-Math.random())}function Ih(i){i!==void 0&&(Wc=i);let t=Wc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fh(i){return i*oo}function Uh(i){return i*po}function Nh(i){return(i&i-1)===0&&i!==0}function Oh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zh(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),f=o((t-n)/2),m=s((n-t)/2),p=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*m,a*l);break;case"YXY":i.set(c*m,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*m,a*u,a*l);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function si(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const he={DEG2RAD:oo,RAD2DEG:po,generateUUID:Mi,clamp:se,euclideanModulo:oc,mapLinear:wh,inverseLerp:Eh,lerp:ao,damp:Th,pingpong:Ah,smoothstep:Ch,smootherstep:Rh,randInt:Ph,randFloat:Dh,randFloatSpread:Lh,seededRandom:Ih,degToRad:Fh,radToDeg:Uh,isPowerOfTwo:Nh,ceilPowerOfTwo:Oh,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:zh,normalize:me,denormalize:si};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gr{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],m=s[o+1],p=s[o+2],x=s[o+3];if(h!==x||c!==f||l!==m||u!==p){let d=c*f+l*m+u*p+h*x;d<0&&(f=-f,m=-m,p=-p,x=-x,d=-d);let g=1-a;if(d<.9995){const _=Math.acos(d),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,c=c*g+f*a,l=l*g+m*a,u=u*g+p*a,h=h*g+x*a}else{c=c*g+f*a,l=l*g+m*a,u=u*g+p*a,h=h*g+x*a;const _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],m=s[o+2],p=s[o+3];return t[e]=a*p+u*h+c*m-l*f,t[e+1]=c*p+u*f+l*h-a*m,t[e+2]=l*p+u*m+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),m=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h-f*m*p;break;case"YXZ":this._x=f*u*h+l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h+f*m*p;break;case"ZXY":this._x=f*u*h-l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h-f*m*p;break;case"ZYX":this._x=f*u*h-l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h+f*m*p;break;case"YZX":this._x=f*u*h+l*m*p,this._y=l*m*h+f*u*p,this._z=l*u*p-f*m*h,this._w=l*u*h-f*m*p;break;case"XZY":this._x=f*u*h-l*m*p,this._y=l*m*h-f*u*p,this._z=l*u*p+f*m*h,this._w=l*u*h+f*m*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,n=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const el=new q,Xc=new gr;class Qt{constructor(t,e,n,r,s,o,a,c,l){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],m=n[5],p=n[8],x=r[0],d=r[3],g=r[6],_=r[1],M=r[4],v=r[7],E=r[2],A=r[5],C=r[8];return s[0]=o*x+a*_+c*E,s[3]=o*d+a*M+c*A,s[6]=o*g+a*v+c*C,s[1]=l*x+u*_+h*E,s[4]=l*d+u*M+h*A,s[7]=l*g+u*v+h*C,s[2]=f*x+m*_+p*E,s[5]=f*d+m*M+p*A,s[8]=f*g+m*v+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*s,m=l*s-o*c,p=e*h+n*f+r*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=h*x,t[1]=(r*l-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=f*x,t[4]=(u*e-r*c)*x,t[5]=(r*s-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nl.makeScale(t,e)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new Qt,qc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kh(){const i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pe&&(r.r=zi(r.r),r.g=zi(r.g),r.b=zi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ya:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return wa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return wa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}const le=kh();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Vr;class Gh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vr===void 0&&(Vr=Sa("canvas")),Vr.width=t.width,Vr.height=t.height;const r=Vr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Vr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=zi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vh=0;class ac{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(il(r[o].image)):s.push(il(r[o]))}else s=il(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}let Hh=0;const rl=new q;class sn extends Fs{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,l=sn.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Mi(),this.name="",this.source=new ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rl).x}get height(){return this.source.getSize(rl).y}get depth(){return this.source.getSize(rl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=300;sn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,r=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],p=c[9],x=c[2],d=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+d)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(m+1)/2,E=(g+1)/2,A=(u+f)/4,C=(h+x)/4,S=(p+d)/4;return M>v&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=A/n,s=C/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=A/r,s=S/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=C/s,r=S/s),this.set(n,r,s,e),this}let _=Math.sqrt((d-p)*(d-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(d-p)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wh extends Fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];const r={width:t,height:e,depth:n.depth},s=new sn(r),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new ac(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends Wh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bf extends sn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xh extends sn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ae{constructor(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d)}set(t,e,n,r,s,o,a,c,l,u,h,f,m,p,x,d){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=m,g[7]=p,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,r=1/Hr.setFromMatrixColumn(t,0).length(),s=1/Hr.setFromMatrixColumn(t,1).length(),o=1/Hr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=o*u,m=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,m=c*h,p=l*u,x=l*h;e[0]=f+x*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,m=c*h,p=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,m=o*h,p=a*u,x=a*h;e[0]=c*u,e[4]=p*l-m,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=p*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*h+p,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*c,m=o*l,p=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=m*h-p,e[2]=p*h-m,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qh,t,Yh)}lookAt(t,e,n){const r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Wi.crossVectors(n,wn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Wi.crossVectors(n,wn)),Wi.normalize(),wo.crossVectors(wn,Wi),r[0]=Wi.x,r[4]=wo.x,r[8]=wn.x,r[1]=Wi.y,r[5]=wo.y,r[9]=wn.y,r[2]=Wi.z,r[6]=wo.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],m=n[13],p=n[2],x=n[6],d=n[10],g=n[14],_=n[3],M=n[7],v=n[11],E=n[15],A=r[0],C=r[4],S=r[8],T=r[12],B=r[1],R=r[5],H=r[9],O=r[13],G=r[2],z=r[6],I=r[10],F=r[14],Q=r[3],W=r[7],$=r[11],tt=r[15];return s[0]=o*A+a*B+c*G+l*Q,s[4]=o*C+a*R+c*z+l*W,s[8]=o*S+a*H+c*I+l*$,s[12]=o*T+a*O+c*F+l*tt,s[1]=u*A+h*B+f*G+m*Q,s[5]=u*C+h*R+f*z+m*W,s[9]=u*S+h*H+f*I+m*$,s[13]=u*T+h*O+f*F+m*tt,s[2]=p*A+x*B+d*G+g*Q,s[6]=p*C+x*R+d*z+g*W,s[10]=p*S+x*H+d*I+g*$,s[14]=p*T+x*O+d*F+g*tt,s[3]=_*A+M*B+v*G+E*Q,s[7]=_*C+M*R+v*z+E*W,s[11]=_*S+M*H+v*I+E*$,s[15]=_*T+M*O+v*F+E*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],m=t[14],p=t[3],x=t[7],d=t[11],g=t[15],_=c*m-l*f,M=a*m-l*h,v=a*f-c*h,E=o*m-l*u,A=o*f-c*u,C=o*h-a*u;return e*(x*_-d*M+g*v)-n*(p*_-d*E+g*A)+r*(p*M-x*E+g*C)-s*(p*v-x*A+d*C)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],m=t[11],p=t[12],x=t[13],d=t[14],g=t[15],_=e*a-n*o,M=e*c-r*o,v=e*l-s*o,E=n*c-r*a,A=n*l-s*a,C=r*l-s*c,S=u*x-h*p,T=u*d-f*p,B=u*g-m*p,R=h*d-f*x,H=h*g-m*x,O=f*g-m*d,G=_*O-M*H+v*R+E*B-A*T+C*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/G;return t[0]=(a*O-c*H+l*R)*z,t[1]=(r*H-n*O-s*R)*z,t[2]=(x*C-d*A+g*E)*z,t[3]=(f*A-h*C-m*E)*z,t[4]=(c*B-o*O-l*T)*z,t[5]=(e*O-r*B+s*T)*z,t[6]=(d*v-p*C-g*M)*z,t[7]=(u*C-f*v+m*M)*z,t[8]=(o*H-a*B+l*S)*z,t[9]=(n*B-e*H-s*S)*z,t[10]=(p*A-x*v+g*_)*z,t[11]=(h*v-u*A-m*_)*z,t[12]=(a*T-o*R-c*S)*z,t[13]=(e*R-n*T+r*S)*z,t[14]=(x*M-p*E-d*_)*z,t[15]=(u*E-h*M+f*_)*z,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,f=s*l,m=s*u,p=s*h,x=o*u,d=o*h,g=a*h,_=c*l,M=c*u,v=c*h,E=n.x,A=n.y,C=n.z;return r[0]=(1-(x+g))*E,r[1]=(m+v)*E,r[2]=(p-M)*E,r[3]=0,r[4]=(m-v)*A,r[5]=(1-(f+g))*A,r[6]=(d+_)*A,r[7]=0,r[8]=(p+M)*C,r[9]=(d-_)*C,r[10]=(1-(f+x))*C,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Hr.set(r[0],r[1],r[2]).length();const a=Hr.set(r[4],r[5],r[6]).length(),c=Hr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Kn.copy(this);const l=1/o,u=1/a,h=1/c;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2*s/(e-t),h=2*s/(n-r),f=(e+t)/(e-t),m=(n+r)/(n-r);let p,x;if(c)p=s/(o-s),x=o*s/(o-s);else if(a===2e3)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===2001)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=2e3,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-r),f=-(e+t)/(e-t),m=-(n+r)/(n-r);let p,x;if(c)p=1/(o-s),x=o/(o-s);else if(a===2e3)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===2001)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Hr=new q,Kn=new ae,qh=new q(0,0,0),Yh=new q(1,1,1),Wi=new q,wo=new q,wn=new q,Zc=new ae,$c=new gr;class ai{constructor(t=0,e=0,n=0,r=ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ai.DEFAULT_ORDER="XYZ";let lc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zh=0;const jc=new q,Wr=new gr,Ci=new ae,Eo=new q,Os=new q,$h=new q,jh=new gr,Jc=new q(1,0,0),Kc=new q(0,1,0),Qc=new q(0,0,1),tu={type:"added"},Jh={type:"removed"},Xr={type:"childadded",child:null},sl={type:"childremoved",child:null};class fe extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new q,e=new ai,n=new gr,r=new q(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ae},normalMatrix:{value:new Qt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(Qc,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(Qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Os,Eo,this.up):Ci.lookAt(Eo,Os,this.up),this.quaternion.setFromRotationMatrix(Ci),r&&(Ci.extractRotation(r.matrixWorld),Wr.setFromRotationMatrix(Ci),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jh),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,$h),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}fe.DEFAULT_UP=new q(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ve extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kh={type:"move"};class ol{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const d=e.getJointPose(x,n),g=this._getHandJoint(l,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,p=.005;l.inputState.pinching&&f>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kh)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},To={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=le.workingColorSpace){if(t=oc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=al(o,s,t+1/3),this.g=al(o,s,t),this.b=al(o,s,t-1/3)}return le.colorSpaceToWorking(this,r),this}setStyle(t,e=Rn){function n(s){s!==void 0&&parseFloat(s)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){const n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return le.workingToColorSpace(nn.copy(this),t),Math.round(se(nn.r*255,0,255))*65536+Math.round(se(nn.g*255,0,255))*256+Math.round(se(nn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(nn.copy(this),e);const n=nn.r,r=nn.g,s=nn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=Rn){le.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,r=nn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(To);const n=ao(Xi.h,To.h,e),r=ao(Xi.s,To.s,e),s=ao(Xi.l,To.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new Pt;Pt.NAMES=wf;class Ga{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new Ga(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cc extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Qn=new q,Ri=new q,ll=new q,Pi=new q,qr=new q,Yr=new q,eu=new q,cl=new q,ul=new q,fl=new q,hl=new Ne,dl=new Ne,pl=new Ne;class Hn{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Qn.subVectors(t,e),r.cross(Qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Qn.subVectors(r,e),Ri.subVectors(n,e),ll.subVectors(t,e);const o=Qn.dot(Qn),a=Qn.dot(Ri),c=Qn.dot(ll),l=Ri.dot(Ri),u=Ri.dot(ll),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(l*c-a*u)*f,p=(o*u-a*c)*f;return s.set(1-m-p,p,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return hl.setScalar(0),dl.setScalar(0),pl.setScalar(0),hl.fromBufferAttribute(t,e),dl.fromBufferAttribute(t,n),pl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(hl,s.x),o.addScaledVector(dl,s.y),o.addScaledVector(pl,s.z),o}static isFrontFacing(t,e,n,r){return Qn.subVectors(n,e),Ri.subVectors(t,e),Qn.cross(Ri).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Qn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Hn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;qr.subVectors(r,n),Yr.subVectors(s,n),cl.subVectors(t,n);const c=qr.dot(cl),l=Yr.dot(cl);if(c<=0&&l<=0)return e.copy(n);ul.subVectors(t,r);const u=qr.dot(ul),h=Yr.dot(ul);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(qr,o);fl.subVectors(t,s);const m=qr.dot(fl),p=Yr.dot(fl);if(p>=0&&m<=p)return e.copy(s);const x=m*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Yr,a);const d=u*p-m*h;if(d<=0&&h-u>=0&&m-p>=0)return eu.subVectors(s,r),a=(h-u)/(h-u+(m-p)),e.copy(r).addScaledVector(eu,a);const g=1/(d+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class xr{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(s,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),Co.subVectors(this.max,Bs),Zr.subVectors(t.a,Bs),$r.subVectors(t.b,Bs),jr.subVectors(t.c,Bs),qi.subVectors($r,Zr),Yi.subVectors(jr,$r),Mr.subVectors(Zr,jr);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-Mr.z,Mr.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,Mr.z,0,-Mr.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-Mr.y,Mr.x,0];return!ml(e,Zr,$r,jr,Co)||(e=[1,0,0,0,1,0,0,0,1],!ml(e,Zr,$r,jr,Co))?!1:(Ro.crossVectors(qi,Yi),e=[Ro.x,Ro.y,Ro.z],ml(e,Zr,$r,jr,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Di=[new q,new q,new q,new q,new q,new q,new q,new q],ti=new q,Ao=new xr,Zr=new q,$r=new q,jr=new q,qi=new q,Yi=new q,Mr=new q,Bs=new q,Co=new q,Ro=new q,yr=new q;function ml(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){yr.fromArray(i,s);const a=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),c=t.dot(yr),l=e.dot(yr),u=n.dot(yr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const ke=new q,Po=new bt;let Qh=0;class De{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),r=me(r,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Ef extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tf extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}}const td=new xr,zs=new q,gl=new q;class zr{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);const e=zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(zs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(gl)),this.expandByPoint(zs.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ed=0;const Fn=new ae,xl=new fe,Jr=new q,En=new xr,ks=new xr,Ye=new q;class ee extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mh(t)?Tf:Ef)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];En.setFromBufferAttribute(s),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(En.min,ks.min),En.expandByPoint(Ye),Ye.addVectors(En.max,ks.max),En.expandByPoint(Ye)):(En.expandByPoint(ks.min),En.expandByPoint(ks.max))}En.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ye.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ye));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ye.fromBufferAttribute(a,l),c&&(Jr.fromBufferAttribute(t,l),Ye.add(Jr)),r=Math.max(r,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new q,c[S]=new q;const l=new q,u=new q,h=new q,f=new bt,m=new bt,p=new bt,x=new q,d=new q;function g(S,T,B){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,B),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,T),p.fromBufferAttribute(s,B),u.sub(l),h.sub(l),m.sub(f),p.sub(f);const R=1/(m.x*p.y-p.x*m.y);isFinite(R)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-m.y).multiplyScalar(R),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-p.x).multiplyScalar(R),a[S].add(x),a[T].add(x),a[B].add(x),c[S].add(d),c[T].add(d),c[B].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let S=0,T=_.length;S<T;++S){const B=_[S],R=B.start,H=B.count;for(let O=R,G=R+H;O<G;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new q,v=new q,E=new q,A=new q;function C(S){E.fromBufferAttribute(r,S),A.copy(E);const T=a[S];M.copy(T),M.sub(E.multiplyScalar(E.dot(T))).normalize(),v.crossVectors(A,T);const R=v.dot(c[S])<0?-1:1;o.setXYZW(S,M.x,M.y,M.z,R)}for(let S=0,T=_.length;S<T;++S){const B=_[S],R=B.start,H=B.count;for(let O=R,G=R+H;O<G;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new q,s=new q,o=new q,a=new q,c=new q,l=new q,u=new q,h=new q;if(t)for(let f=0,m=t.count;f<m;f+=3){const p=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let m=0,p=0;for(let x=0,d=c.length;x<d;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let g=0;g<u;g++)f[p++]=l[m++]}return new De(f,u,h)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ee,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new q;class Ea{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),r=me(r,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let id=0;class Gi extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Af extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Kr;const Gs=new q,Qr=new q,ts=new q,es=new bt,Vs=new bt,Cf=new ae,Do=new q,Hs=new q,Lo=new q,nu=new bt,_l=new bt,iu=new bt;class rd extends fe{constructor(t=new Af){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nd(e,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new Ea(n,3,0,!1)),Kr.setAttribute("uv",new Ea(n,2,3,!1))}this.geometry=Kr,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-ts.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Io(Do.set(-.5,-.5,0),ts,o,Qr,r,s),Io(Hs.set(.5,-.5,0),ts,o,Qr,r,s),Io(Lo.set(.5,.5,0),ts,o,Qr,r,s),nu.set(0,0),_l.set(1,0),iu.set(1,1);let a=t.ray.intersectTriangle(Do,Hs,Lo,!1,Gs);if(a===null&&(Io(Hs.set(-.5,.5,0),ts,o,Qr,r,s),_l.set(0,1),a=t.ray.intersectTriangle(Do,Lo,Hs,!1,Gs),a===null))return;const c=t.ray.origin.distanceTo(Gs);c<t.near||c>t.far||e.push({distance:c,point:Gs.clone(),uv:Hn.getInterpolation(Gs,Do,Hs,Lo,nu,_l,iu,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Io(i,t,e,n,r,s){es.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Vs.x=s*es.x-r*es.y,Vs.y=r*es.x+s*es.y):Vs.copy(es),i.copy(t),i.x+=Vs.x,i.y+=Vs.y,i.applyMatrix4(Cf)}const Li=new q,vl=new q,Fo=new q,Zi=new q,Ml=new q,Uo=new q,yl=new q;class Va{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){vl.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(vl);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=Zi.dot(this.direction),c=-Zi.dot(Fo),l=Zi.lengthSq(),u=Math.abs(1-o*o);let h,f,m,p;if(u>0)if(h=o*c-a,f=o*a-c,p=s*u,h>=0)if(f>=-p)if(f<=p){const x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(vl).addScaledVector(Fo,f),m}intersectSphere(t,e){Li.subVectors(t.center,this.origin);const n=Li.dot(this.direction),r=Li.dot(Li)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,r,s){Ml.subVectors(e,t),Uo.subVectors(n,t),yl.crossVectors(Ml,Uo);let o=this.direction.dot(yl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,t);const c=a*this.direction.dot(Uo.crossVectors(Zi,Uo));if(c<0)return null;const l=a*this.direction.dot(Ml.cross(Zi));if(l<0||c+l>o)return null;const u=-a*Zi.dot(yl);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ru=new ae,Sr=new Va,No=new zr,su=new q,Oo=new q,Bo=new q,zo=new q,Sl=new q,ko=new q,ou=new q,Go=new q;class jt extends fe{constructor(t=new ee,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ko.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(Sl.fromBufferAttribute(h,t),o?ko.addScaledVector(Sl,u):ko.addScaledVector(Sl.sub(e),u))}e.add(ko)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),Sr.copy(t.ray).recast(t.near),!(No.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(No,su)===null||Sr.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(ru.copy(s).invert(),Sr.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Sr)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const d=f[p],g=o[d.materialIndex],_=Math.max(d.start,m.start),M=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,E=M;v<E;v+=3){const A=a.getX(v),C=a.getX(v+1),S=a.getX(v+2);r=Vo(this,g,t,n,l,u,h,A,C,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let d=p,g=x;d<g;d+=3){const _=a.getX(d),M=a.getX(d+1),v=a.getX(d+2);r=Vo(this,o,t,n,l,u,h,_,M,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const d=f[p],g=o[d.materialIndex],_=Math.max(d.start,m.start),M=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,E=M;v<E;v+=3){const A=v,C=v+1,S=v+2;r=Vo(this,g,t,n,l,u,h,A,C,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const p=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let d=p,g=x;d<g;d+=3){const _=d,M=d+1,v=d+2;r=Vo(this,o,t,n,l,u,h,_,M,v),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function sd(i,t,e,n,r,s,o,a){let c;if(t.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===0,a),c===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Go);return l<e.near||l>e.far?null:{distance:l,point:Go.clone(),object:i}}function Vo(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Oo),i.getVertexPosition(c,Bo),i.getVertexPosition(l,zo);const u=sd(i,t,e,n,Oo,Bo,zo,ou);if(u){const h=new q;Hn.getBarycoord(ou,Oo,Bo,zo,h),r&&(u.uv=Hn.getInterpolatedAttribute(r,a,c,l,h,new bt)),s&&(u.uv1=Hn.getInterpolatedAttribute(s,a,c,l,h,new bt)),o&&(u.normal=Hn.getInterpolatedAttribute(o,a,c,l,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new q,materialIndex:0};Hn.getNormal(Oo,Bo,zo,f.normal),u.face=f,u.barycoord=h}return u}class od extends fe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Us extends sn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=1003,u=1003,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xl extends De{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ns=new ae,au=new ae,Ho=[],lu=new xr,ad=new ae,Ws=new jt,Xs=new zr;class bi extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xl(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ad)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),lu.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(lu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ns),Xs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ns),au.multiplyMatrices(n,ns),Ws.matrixWorld=au,Ws.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){const c=Ho[o];c.instanceId=s,c.object=this,e.push(c)}Ho.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bl=new q,ld=new q,cd=new Qt;class nr{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=bl.subVectors(n,e).cross(ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(bl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cd.getNormalMatrix(t),r=this.coplanarPoint(bl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const br=new zr,ud=new bt(.5,.5),Wo=new q;class Ha{constructor(t=new nr,e=new nr,n=new nr,r=new nr,s=new nr,o=new nr){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],m=s[7],p=s[8],x=s[9],d=s[10],g=s[11],_=s[12],M=s[13],v=s[14],E=s[15];if(r[0].setComponents(l-o,m-u,g-p,E-_).normalize(),r[1].setComponents(l+o,m+u,g+p,E+_).normalize(),r[2].setComponents(l+a,m+h,g+x,E+M).normalize(),r[3].setComponents(l-a,m-h,g-x,E-M).normalize(),n)r[4].setComponents(c,f,d,v).normalize(),r[5].setComponents(l-c,m-f,g-d,E-v).normalize();else if(r[4].setComponents(l-c,m-f,g-d,E-v).normalize(),e===2e3)r[5].setComponents(l+c,m+f,g+d,E+v).normalize();else if(e===2001)r[5].setComponents(c,f,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);const e=ud.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Wo.x=r.normal.x>0?t.max.x:t.min.x,Wo.y=r.normal.y>0?t.max.y:t.min.y,Wo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mo extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ta=new q,Aa=new q,cu=new ae,qs=new Va,Xo=new zr,wl=new q,uu=new q;class Wa extends fe{constructor(t=new ee,e=new Mo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Ta.fromBufferAttribute(e,r-1),Aa.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Ta.distanceTo(Aa);t.setAttribute("lineDistance",new qt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(r),Xo.radius+=s,t.ray.intersectsSphere(Xo)===!1)return;cu.copy(r).invert(),qs.copy(t.ray).applyMatrix4(cu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=m,d=p-1;x<d;x+=l){const g=u.getX(x),_=u.getX(x+1),M=qo(this,t,qs,c,g,_,x);M&&e.push(M)}if(this.isLineLoop){const x=u.getX(p-1),d=u.getX(m),g=qo(this,t,qs,c,x,d,p-1);g&&e.push(g)}}else{const m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=m,d=p-1;x<d;x+=l){const g=qo(this,t,qs,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=qo(this,t,qs,c,p-1,m,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function qo(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Ta.fromBufferAttribute(a,r),Aa.fromBufferAttribute(a,s),e.distanceSqToSegment(Ta,Aa,wl,uu)>n)return;wl.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(wl);if(!(l<t.near||l>t.far))return{distance:l,point:uu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const fu=new q,hu=new q;class fd extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)fu.fromBufferAttribute(e,r),hu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+fu.distanceTo(hu);t.setAttribute("lineDistance",new qt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uc extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const du=new ae,ql=new Va,Yo=new zr,Zo=new q;class fc extends fe{constructor(t=new ee,e=new uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Yo.radius+=s,t.ray.intersectsSphere(Yo)===!1)return;du.copy(r).invert(),ql.copy(t.ray).applyMatrix4(du);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let p=f,x=m;p<x;p++){const d=l.getX(p);Zo.fromBufferAttribute(h,d),pu(Zo,d,c,r,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let p=f,x=m;p<x;p++)Zo.fromBufferAttribute(h,p),pu(Zo,p,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pu(i,t,e,n,r,s,o){const a=ql.distanceSqToPoint(i);if(a<e){const c=new q;ql.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Rf extends sn{constructor(t=[],e=301,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hc extends sn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rs extends sn{constructor(t,e,n=1014,r,s,o,a=1003,c=1003,l,u=1026,h=1){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ac(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hd extends Rs{constructor(t,e=1014,n=301,r,s,o=1003,a=1003,c,l=1026){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,r,s,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Pf extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class dn extends ee{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,m=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,r,o,2),p("x","z","y",1,-1,t,n,-e,r,o,3),p("x","y","z",1,-1,t,e,n,r,s,4),p("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(h,2));function p(x,d,g,_,M,v,E,A,C,S,T){const B=v/C,R=E/S,H=v/2,O=E/2,G=A/2,z=C+1,I=S+1;let F=0,Q=0;const W=new q;for(let $=0;$<I;$++){const tt=$*R-O;for(let k=0;k<z;k++){const j=k*B-H;W[x]=j*_,W[d]=tt*M,W[g]=G,l.push(W.x,W.y,W.z),W[x]=0,W[d]=0,W[g]=A>0?1:-1,u.push(W.x,W.y,W.z),h.push(k/C),h.push(1-$/S),F+=1}}for(let $=0;$<S;$++)for(let tt=0;tt<C;tt++){const k=f+tt+z*$,j=f+tt+z*($+1),Y=f+(tt+1)+z*($+1),U=f+(tt+1)+z*$;c.push(k,j,U),c.push(j,Y,U),Q+=6}a.addGroup(m,Q,T),m+=Q,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class dc extends ee{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,m=2*h+f,p=n*2+s,x=r+1,d=new q,g=new q;for(let _=0;_<=p;_++){let M=0,v=0,E=0,A=0;if(_<=n){const T=_/n,B=T*Math.PI/2;v=-u-t*Math.cos(B),E=t*Math.sin(B),A=-t*Math.cos(B),M=T*h}else if(_<=n+s){const T=(_-n)/s;v=-u+T*e,E=t,A=0,M=h+T*f}else{const T=(_-n-s)/n,B=T*Math.PI/2;v=u+t*Math.sin(B),E=t*Math.cos(B),A=t*Math.sin(B),M=h+f+T*h}const C=Math.max(0,Math.min(1,M/m));let S=0;_===0?S=.5/r:_===p&&(S=-.5/r);for(let T=0;T<=r;T++){const B=T/r,R=B*Math.PI*2,H=Math.sin(R),O=Math.cos(R);g.x=-E*O,g.y=v,g.z=E*H,a.push(g.x,g.y,g.z),d.set(-E*O,A,E*H),d.normalize(),c.push(d.x,d.y,d.z),l.push(B+S,C)}if(_>0){const T=(_-1)*x;for(let B=0;B<r;B++){const R=T+B,H=T+B+1,O=_*x+B,G=_*x+B+1;o.push(R,H,O),o.push(H,G,O)}}}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ye extends ee{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let p=0;const x=[],d=n/2;let g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2));function _(){const v=new q,E=new q;let A=0;const C=(e-t)/n;for(let S=0;S<=s;S++){const T=[],B=S/s,R=B*(e-t)+t;for(let H=0;H<=r;H++){const O=H/r,G=O*c+a,z=Math.sin(G),I=Math.cos(G);E.x=R*z,E.y=-B*n+d,E.z=R*I,h.push(E.x,E.y,E.z),v.set(z,C,I).normalize(),f.push(v.x,v.y,v.z),m.push(O,1-B),T.push(p++)}x.push(T)}for(let S=0;S<r;S++)for(let T=0;T<s;T++){const B=x[T][S],R=x[T+1][S],H=x[T+1][S+1],O=x[T][S+1];(t>0||T!==0)&&(u.push(B,R,O),A+=3),(e>0||T!==s-1)&&(u.push(R,H,O),A+=3)}l.addGroup(g,A,0),g+=A}function M(v){const E=p,A=new bt,C=new q;let S=0;const T=v===!0?t:e,B=v===!0?1:-1;for(let H=1;H<=r;H++)h.push(0,d*B,0),f.push(0,B,0),m.push(.5,.5),p++;const R=p;for(let H=0;H<=r;H++){const G=H/r*c+a,z=Math.cos(G),I=Math.sin(G);C.x=T*I,C.y=d*B,C.z=T*z,h.push(C.x,C.y,C.z),f.push(0,B,0),A.x=z*.5+.5,A.y=I*.5*B+.5,m.push(A.x,A.y),p++}for(let H=0;H<r;H++){const O=E+H,G=R+H;v===!0?u.push(G,G+1,O):u.push(G+1,G,O),S+=3}l.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wi extends ye{constructor(t=1,e=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new wi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yo extends ee{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new q,v=new q,E=new q;for(let A=0;A<e.length;A+=3)m(e[A+0],M),m(e[A+1],v),m(e[A+2],E),c(M,v,E,_)}function c(_,M,v,E){const A=E+1,C=[];for(let S=0;S<=A;S++){C[S]=[];const T=_.clone().lerp(v,S/A),B=M.clone().lerp(v,S/A),R=A-S;for(let H=0;H<=R;H++)H===0&&S===A?C[S][H]=T:C[S][H]=T.clone().lerp(B,H/R)}for(let S=0;S<A;S++)for(let T=0;T<2*(A-S)-1;T++){const B=Math.floor(T/2);T%2===0?(f(C[S][B+1]),f(C[S+1][B]),f(C[S][B])):(f(C[S][B+1]),f(C[S+1][B+1]),f(C[S+1][B]))}}function l(_){const M=new q;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(_),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const _=new q;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const v=d(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;o.push(v,1-E)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){const M=o[_+0],v=o[_+2],E=o[_+4],A=Math.max(M,v,E),C=Math.min(M,v,E);A>.9&&C<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function m(_,M){const v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){const _=new q,M=new q,v=new q,E=new q,A=new bt,C=new bt,S=new bt;for(let T=0,B=0;T<s.length;T+=9,B+=6){_.set(s[T+0],s[T+1],s[T+2]),M.set(s[T+3],s[T+4],s[T+5]),v.set(s[T+6],s[T+7],s[T+8]),A.set(o[B+0],o[B+1]),C.set(o[B+2],o[B+3]),S.set(o[B+4],o[B+5]),E.copy(_).add(M).add(v).divideScalar(3);const R=d(E);x(A,B+0,_,R),x(C,B+2,M,R),x(S,B+4,v,R)}}function x(_,M,v,E){E<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.vertices,t.indices,t.radius,t.detail)}}class Xa extends yo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xa(t.radius,t.detail)}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new bt:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new q,r=[],s=[],o=[],a=new q,c=new ae;for(let m=0;m<=t;m++){const p=m/t;r[m]=this.getTangentAt(p,new q)}s[0]=new q,o[0]=new q;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(se(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,p))}o[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(se(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(m=-m);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],m*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class pc extends Ei{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*u-m*h+this.aX,l=f*h+m*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dd extends pc{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function mc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,m*=u,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const $o=new q,El=new mc,Tl=new mc,Al=new mc;class gc extends Ei{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new q){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:($o.subVectors(r[0],r[1]).add(r[0]),l=$o);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:($o.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$o),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),p<1e-4&&(p=x),d<1e-4&&(d=x),El.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,x,d),Tl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,x,d),Al.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,x,d)}else this.curveType==="catmullrom"&&(El.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Tl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Al.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(El.calc(c),Tl.calc(c),Al.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new q().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function mu(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function pd(i,t){const e=1-i;return e*e*t}function md(i,t){return 2*(1-i)*i*t}function gd(i,t){return i*i*t}function lo(i,t,e,n){return pd(i,t)+md(i,e)+gd(i,n)}function xd(i,t){const e=1-i;return e*e*e*t}function _d(i,t){const e=1-i;return 3*e*e*i*t}function vd(i,t){return 3*(1-i)*i*i*t}function Md(i,t){return i*i*i*t}function co(i,t,e,n,r){return xd(i,t)+_d(i,e)+vd(i,n)+Md(i,r)}class Df extends Ei{constructor(t=new bt,e=new bt,n=new bt,r=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new bt){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(co(t,r.x,s.x,o.x,a.x),co(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yd extends Ei{constructor(t=new q,e=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new q){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(co(t,r.x,s.x,o.x,a.x),co(t,r.y,s.y,o.y,a.y),co(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lf extends Ei{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sd extends Ei{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class If extends Ei{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(lo(t,r.x,s.x,o.x),lo(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ff extends Ei{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(lo(t,r.x,s.x,o.x),lo(t,r.y,s.y,o.y),lo(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uf extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(mu(a,c.x,l.x,u.x,h.x),mu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new bt().fromArray(r))}return this}}var Ca=Object.freeze({__proto__:null,ArcCurve:dd,CatmullRomCurve3:gc,CubicBezierCurve:Df,CubicBezierCurve3:yd,EllipseCurve:pc,LineCurve:Lf,LineCurve3:Sd,QuadraticBezierCurve:If,QuadraticBezierCurve3:Ff,SplineCurve:Uf});class bd extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new Ca[r.type]().fromJSON(r))}return this}}class gu extends bd{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Lf(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new If(this.currentPoint.clone(),new bt(t,e),new bt(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Df(this.currentPoint.clone(),new bt(t,e),new bt(n,r),new bt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Uf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new pc(t,e,n,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Nf extends gu{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new gu().fromJSON(r))}return this}}function wd(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Of(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Rd(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let u=a,h=c;for(let f=e;f<r;f+=e){const m=i[f],p=i[f+1];m<a&&(a=m),p<c&&(c=p),m>u&&(u=m),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return mo(s,o,e,a,c,l,0),o}function Of(i,t,e,n,r){let s;if(r===kd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=xu(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=xu(o/n|0,i[o],i[o+1],s);return s&&Ps(s,s.next)&&(xo(s),s=s.next),s}function Or(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ps(e,e.next)||Pe(e.prev,e,e.next)===0)){if(xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function mo(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Fd(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Td(i,n,r,s):Ed(i)){t.push(c.i,i.i,l.i),xo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ad(Or(i),t),mo(i,t,e,n,r,s,2)):o===2&&Cd(i,t,e,n,r,s):mo(Or(i),t,e,n,r,s,1);break}}}function Ed(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),m=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=m&&eo(r,a,s,c,o,l,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Td(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Pe(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,m=Math.min(a,c,l),p=Math.min(u,h,f),x=Math.max(a,c,l),d=Math.max(u,h,f),g=Yl(m,p,t,e,n),_=Yl(x,d,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=m&&M.x<=x&&M.y>=p&&M.y<=d&&M!==r&&M!==o&&eo(a,u,c,h,l,f,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=m&&v.x<=x&&v.y>=p&&v.y<=d&&v!==r&&v!==o&&eo(a,u,c,h,l,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=x&&M.y>=p&&M.y<=d&&M!==r&&M!==o&&eo(a,u,c,h,l,f,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=m&&v.x<=x&&v.y>=p&&v.y<=d&&v!==r&&v!==o&&eo(a,u,c,h,l,f,v.x,v.y)&&Pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ad(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Ps(n,r)&&zf(n,e,e.next,r)&&go(n,r)&&go(r,n)&&(t.push(n.i,e.i,r.i),xo(e),xo(e.next),e=i=r),e=e.next}while(e!==i);return Or(e)}function Cd(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Od(o,a)){let c=kf(o,a);o=Or(o,o.next),c=Or(c,c.next),mo(o,t,e,n,r,s,0),mo(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Rd(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Of(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Nd(l))}r.sort(Pd);for(let s=0;s<r.length;s++)e=Dd(r[s],e);return e}function Pd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Dd(i,t){const e=Ld(i,t);if(!e)return t;const n=kf(e,i);return Or(n,n.next),Or(e,e.next)}function Ld(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(Ps(i,e))return e;do{if(Ps(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Bf(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const h=Math.abs(r-e.y)/(n-e.x);go(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Id(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Id(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Fd(i,t,e,n){let r=i;do r.z===0&&(r.z=Yl(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Ud(r)}function Ud(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Yl(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bf(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function eo(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Bf(i,t,e,n,r,s,o,a)}function Od(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Bd(i,t)&&(go(i,t)&&go(t,i)&&zd(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||Ps(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ps(i,t){return i.x===t.x&&i.y===t.y}function zf(i,t,e,n){const r=Jo(Pe(i,t,e)),s=Jo(Pe(i,t,n)),o=Jo(Pe(e,n,i)),a=Jo(Pe(e,n,t));return!!(r!==s&&o!==a||r===0&&jo(i,e,t)||s===0&&jo(i,n,t)||o===0&&jo(e,i,n)||a===0&&jo(e,t,n))}function jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function Bd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function go(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function zd(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function kf(i,t){const e=Zl(i.i,i.x,i.y),n=Zl(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function xu(i,t,e,n){const r=Zl(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Gd{static triangulate(t,e,n=2){return wd(t,e,n)}}class ps{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return ps.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];_u(t),vu(n,t);let o=t.length;e.forEach(_u);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,vu(n,e[c]);const a=Gd.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function _u(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class xc extends ee{constructor(t=new Nf([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new qt(r,3)),this.setAttribute("uv",new qt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Vd;let M,v=!1,E,A,C,S;if(g){M=g.getSpacedPoints(u),v=!0,f=!1;const Z=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,Z),A=new q,C=new q,S=new q}f||(d=0,m=0,p=0,x=0);const T=a.extractPoints(l);let B=T.shape;const R=T.holes;if(!ps.isClockWise(B)){B=B.reverse();for(let Z=0,it=R.length;Z<it;Z++){const st=R[Z];ps.isClockWise(st)&&(R[Z]=st.reverse())}}function O(Z){const st=10000000000000001e-36;let lt=Z[0];for(let P=1;P<=Z.length;P++){const xt=P%Z.length,gt=Z[xt],Mt=gt.x-lt.x,V=gt.y-lt.y,b=Mt*Mt+V*V,y=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(lt.x),Math.abs(lt.y)),N=st*y*y;if(b<=N){Z.splice(xt,1),P--;continue}lt=gt}}O(B),R.forEach(O);const G=R.length,z=B;for(let Z=0;Z<G;Z++){const it=R[Z];B=B.concat(it)}function I(Z,it,st){return it||oe("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(it,st)}const F=B.length;function Q(Z,it,st){let lt,P,xt;const gt=Z.x-it.x,Mt=Z.y-it.y,V=st.x-Z.x,b=st.y-Z.y,y=gt*gt+Mt*Mt,N=gt*b-Mt*V;if(Math.abs(N)>Number.EPSILON){const K=Math.sqrt(y),ft=Math.sqrt(V*V+b*b),at=it.x-Mt/K,wt=it.y+gt/K,vt=st.x-b/ft,It=st.y+V/ft,Ft=((vt-at)*b-(It-wt)*V)/(gt*b-Mt*V);lt=at+gt*Ft-Z.x,P=wt+Mt*Ft-Z.y;const _t=lt*lt+P*P;if(_t<=2)return new bt(lt,P);xt=Math.sqrt(_t/2)}else{let K=!1;gt>Number.EPSILON?V>Number.EPSILON&&(K=!0):gt<-Number.EPSILON?V<-Number.EPSILON&&(K=!0):Math.sign(Mt)===Math.sign(b)&&(K=!0),K?(lt=-Mt,P=gt,xt=Math.sqrt(y)):(lt=gt,P=Mt,xt=Math.sqrt(y/2))}return new bt(lt/xt,P/xt)}const W=[];for(let Z=0,it=z.length,st=it-1,lt=Z+1;Z<it;Z++,st++,lt++)st===it&&(st=0),lt===it&&(lt=0),W[Z]=Q(z[Z],z[st],z[lt]);const $=[];let tt,k=W.concat();for(let Z=0,it=G;Z<it;Z++){const st=R[Z];tt=[];for(let lt=0,P=st.length,xt=P-1,gt=lt+1;lt<P;lt++,xt++,gt++)xt===P&&(xt=0),gt===P&&(gt=0),tt[lt]=Q(st[lt],st[xt],st[gt]);$.push(tt),k=k.concat(tt)}let j;if(d===0)j=ps.triangulateShape(z,R);else{const Z=[],it=[];for(let st=0;st<d;st++){const lt=st/d,P=m*Math.cos(lt*Math.PI/2),xt=p*Math.sin(lt*Math.PI/2)+x;for(let gt=0,Mt=z.length;gt<Mt;gt++){const V=I(z[gt],W[gt],xt);ot(V.x,V.y,-P),lt===0&&Z.push(V)}for(let gt=0,Mt=G;gt<Mt;gt++){const V=R[gt];tt=$[gt];const b=[];for(let y=0,N=V.length;y<N;y++){const K=I(V[y],tt[y],xt);ot(K.x,K.y,-P),lt===0&&b.push(K)}lt===0&&it.push(b)}}j=ps.triangulateShape(Z,it)}const Y=j.length,U=p+x;for(let Z=0;Z<F;Z++){const it=f?I(B[Z],k[Z],U):B[Z];v?(C.copy(E.normals[0]).multiplyScalar(it.x),A.copy(E.binormals[0]).multiplyScalar(it.y),S.copy(M[0]).add(C).add(A),ot(S.x,S.y,S.z)):ot(it.x,it.y,0)}for(let Z=1;Z<=u;Z++)for(let it=0;it<F;it++){const st=f?I(B[it],k[it],U):B[it];v?(C.copy(E.normals[Z]).multiplyScalar(st.x),A.copy(E.binormals[Z]).multiplyScalar(st.y),S.copy(M[Z]).add(C).add(A),ot(S.x,S.y,S.z)):ot(st.x,st.y,h/u*Z)}for(let Z=d-1;Z>=0;Z--){const it=Z/d,st=m*Math.cos(it*Math.PI/2),lt=p*Math.sin(it*Math.PI/2)+x;for(let P=0,xt=z.length;P<xt;P++){const gt=I(z[P],W[P],lt);ot(gt.x,gt.y,h+st)}for(let P=0,xt=R.length;P<xt;P++){const gt=R[P];tt=$[P];for(let Mt=0,V=gt.length;Mt<V;Mt++){const b=I(gt[Mt],tt[Mt],lt);v?ot(b.x,b.y+M[u-1].y,M[u-1].x+st):ot(b.x,b.y,h+st)}}}w(),D();function w(){const Z=r.length/3;if(f){let it=0,st=F*it;for(let lt=0;lt<Y;lt++){const P=j[lt];ht(P[2]+st,P[1]+st,P[0]+st)}it=u+d*2,st=F*it;for(let lt=0;lt<Y;lt++){const P=j[lt];ht(P[0]+st,P[1]+st,P[2]+st)}}else{for(let it=0;it<Y;it++){const st=j[it];ht(st[2],st[1],st[0])}for(let it=0;it<Y;it++){const st=j[it];ht(st[0]+F*u,st[1]+F*u,st[2]+F*u)}}n.addGroup(Z,r.length/3-Z,0)}function D(){const Z=r.length/3;let it=0;X(z,it),it+=z.length;for(let st=0,lt=R.length;st<lt;st++){const P=R[st];X(P,it),it+=P.length}n.addGroup(Z,r.length/3-Z,1)}function X(Z,it){let st=Z.length;for(;--st>=0;){const lt=st;let P=st-1;P<0&&(P=Z.length-1);for(let xt=0,gt=u+d*2;xt<gt;xt++){const Mt=F*xt,V=F*(xt+1),b=it+lt+Mt,y=it+P+Mt,N=it+P+V,K=it+lt+V;pt(b,y,N,K)}}}function ot(Z,it,st){c.push(Z),c.push(it),c.push(st)}function ht(Z,it,st){J(Z),J(it),J(st);const lt=r.length/3,P=_.generateTopUV(n,r,lt-3,lt-2,lt-1);nt(P[0]),nt(P[1]),nt(P[2])}function pt(Z,it,st,lt){J(Z),J(it),J(lt),J(it),J(st),J(lt);const P=r.length/3,xt=_.generateSideWallUV(n,r,P-6,P-3,P-2,P-1);nt(xt[0]),nt(xt[1]),nt(xt[3]),nt(xt[1]),nt(xt[2]),nt(xt[3])}function J(Z){r.push(c[Z*3+0]),r.push(c[Z*3+1]),r.push(c[Z*3+2])}function nt(Z){s.push(Z.x),s.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ca[r.type]().fromJSON(r)),new xc(n,t.options)}}const Vd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new bt(s,o),new bt(a,c),new bt(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[r*3],m=t[r*3+1],p=t[r*3+2],x=t[s*3],d=t[s*3+1],g=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new bt(o,1-c),new bt(l,1-h),new bt(f,1-p),new bt(x,1-g)]:[new bt(a,1-c),new bt(u,1-h),new bt(m,1-p),new bt(d,1-g)]}};function Hd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class yn extends yo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yn(t.radius,t.detail)}}class li extends yo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new li(t.radius,t.detail)}}class In extends ee{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=t/a,f=e/c,m=[],p=[],x=[],d=[];for(let g=0;g<u;g++){const _=g*f-o;for(let M=0;M<l;M++){const v=M*h-s;p.push(v,-_,0),x.push(0,0,1),d.push(M/a),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){const M=_+l*g,v=_+l*(g+1),E=_+1+l*(g+1),A=_+1+l*g;m.push(M,v,A),m.push(v,E,A)}this.setIndex(m),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.width,t.height,t.widthSegments,t.heightSegments)}}class _c extends ee{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let h=t;const f=(e-t)/r,m=new q,p=new bt;for(let x=0;x<=r;x++){for(let d=0;d<=n;d++){const g=s+d/n*o;m.x=h*Math.cos(g),m.y=h*Math.sin(g),c.push(m.x,m.y,m.z),l.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<r;x++){const d=x*(n+1);for(let g=0;g<n;g++){const _=g+d,M=_,v=_+n+1,E=_+n+2,A=_+1;a.push(M,v,A),a.push(v,E,A)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _c(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class He extends ee{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new q,f=new q,m=[],p=[],x=[],d=[];for(let g=0;g<=n;g++){const _=[],M=g/n;let v=0;g===0&&o===0?v=.5/e:g===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const A=E/e;h.x=-t*Math.cos(r+A*s)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(r+A*s)*Math.sin(o+M*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(A+v,1-M),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const M=u[g][_+1],v=u[g][_],E=u[g+1][_],A=u[g+1][_+1];(g!==0||o>0)&&m.push(M,v,A),(g!==n-1||c<Math.PI)&&m.push(v,E,A)}this.setIndex(m),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qa extends ee{constructor(t=new Ff(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new q,c=new q,l=new bt;let u=new q;const h=[],f=[],m=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2));function x(){for(let M=0;M<e;M++)d(M);d(s===!1?e:0),_(),g()}function d(M){u=t.getPointAt(M/e,u);const v=o.normals[M],E=o.binormals[M];for(let A=0;A<=r;A++){const C=A/r*Math.PI*2,S=Math.sin(C),T=-Math.cos(C);c.x=T*v.x+S*E.x,c.y=T*v.y+S*E.y,c.z=T*v.z+S*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let v=1;v<=r;v++){const E=(r+1)*(M-1)+(v-1),A=(r+1)*M+(v-1),C=(r+1)*M+v,S=(r+1)*(M-1)+v;p.push(E,A,S),p.push(A,C,S)}}function _(){for(let M=0;M<=e;M++)for(let v=0;v<=r;v++)l.x=M/e,l.y=v/r,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qa(new Ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function ln(i){const t={};for(let e=0;e<i.length;e++){const n=Ds(i[e]);for(const r in n)t[r]=n[r]}return t}function Wd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Xd={clone:Ds,merge:ln};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zd extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ee extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vf extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $d extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jd extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vc extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Hf extends vc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Cl=new ae,Mu=new q,yu=new q;class Wf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),Cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===2001||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ko=new q,Qo=new gr,ui=new q;class Xf extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,Qo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Ko,Qo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,Qo,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new q,Su=new bt,bu=new bt;class fn extends Xf{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return po*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Su,bu),e.subVectors(bu,Su)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oo*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Jd extends Wf{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}}class bs extends vc{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Jd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ya extends Xf{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kd extends Wf{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qd extends vc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new Kd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const is=-90,rs=1;class tp extends fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(is,rs,t,e);r.layers=this.layers,this.add(r);const s=new fn(is,rs,t,e);s.layers=this.layers,this.add(s);const o=new fn(is,rs,t,e);o.layers=this.layers,this.add(o);const a=new fn(is,rs,t,e);a.layers=this.layers,this.add(a);const c=new fn(is,rs,t,e);c.layers=this.layers,this.add(c);const l=new fn(is,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ep extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const wu=new ae;class qf{constructor(t,e,n=0,r=1/0){this.ray=new Va(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(t,e=!0,n=[]){return $l(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)$l(t[r],this,n,e);return n.sort(Eu),n}}function Eu(i,t){return i.distance-t.distance}function $l(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)$l(s[o],t,e,!0)}}function Tu(i,t,e,n){const r=np(n);switch(e){case 1021:return i*t;case 1028:return i*t/r.components*r.byteLength;case 1029:return i*t/r.components*r.byteLength;case 1030:return i*t*2/r.components*r.byteLength;case 1031:return i*t*2/r.components*r.byteLength;case 1022:return i*t*3/r.components*r.byteLength;case 1023:return i*t*4/r.components*r.byteLength;case 1033:return i*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function np(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Yf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ip(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((m,p)=>m.start-p.start);let f=0;for(let m=1;m<h.length;m++){const p=h[f],x=h[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,p=h.length;m<p;m++){const x=h[m];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`uniform sampler2D dfgLUT;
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
}`,im=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,h0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,S0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
}`,E0=`#define PHONG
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
}`,T0=`#define PHONG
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
}`,A0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,P0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:rp,alphahash_pars_fragment:sp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:up,aomap_pars_fragment:fp,batching_pars_vertex:hp,batching_vertex:dp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:xp,bumpmap_pars_fragment:_p,clipping_planes_fragment:vp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:yp,clipping_planes_vertex:Sp,color_fragment:bp,color_pars_fragment:wp,color_pars_vertex:Ep,color_vertex:Tp,common:Ap,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Dp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Ip,colorspace_fragment:Fp,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Op,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:jp,envmap_vertex:kp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Hp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Zp,lights_pars_begin:$p,lights_toon_fragment:Jp,lights_toon_pars_fragment:Kp,lights_phong_fragment:Qp,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:rm,lights_fragment_end:sm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:um,map_pars_fragment:fm,map_particle_fragment:hm,map_particle_pars_fragment:dm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:_m,morphtarget_pars_vertex:vm,morphtarget_vertex:Mm,normal_fragment_begin:ym,normal_fragment_maps:Sm,normal_pars_fragment:bm,normal_pars_vertex:wm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Pm,opaque_fragment:Dm,packing:Lm,premultiplied_alpha_fragment:Im,project_vertex:Fm,dithering_fragment:Um,dithering_pars_fragment:Nm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:km,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Hm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:Zm,tonemapping_fragment:$m,tonemapping_pars_fragment:jm,transmission_fragment:Jm,transmission_pars_fragment:Km,uv_pars_fragment:Qm,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:i0,background_frag:r0,backgroundCube_vert:s0,backgroundCube_frag:o0,cube_vert:a0,cube_frag:l0,depth_vert:c0,depth_frag:u0,distance_vert:f0,distance_frag:h0,equirect_vert:d0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:x0,meshbasic_frag:_0,meshlambert_vert:v0,meshlambert_frag:M0,meshmatcap_vert:y0,meshmatcap_frag:S0,meshnormal_vert:b0,meshnormal_frag:w0,meshphong_vert:E0,meshphong_frag:T0,meshphysical_vert:A0,meshphysical_frag:C0,meshtoon_vert:R0,meshtoon_frag:P0,points_vert:D0,points_frag:L0,shadow_vert:I0,shadow_frag:F0,sprite_vert:U0,sprite_frag:N0},Rt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},xi={basic:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ln([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ln([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ln([Rt.points,Rt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ln([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ln([Rt.common,Rt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ln([Rt.sprite,Rt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:ln([Rt.common,Rt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:ln([Rt.lights,Rt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};xi.physical={uniforms:ln([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const ta={r:0,b:0,g:0},wr=new ai,O0=new ae;function B0(i,t,e,n,r,s){const o=new Pt(0);let a=r===!0?0:1,c,l,u=null,h=0,f=null;function m(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function p(_){let M=!1;const v=m(_);v===null?d(o,a):v&&v.isColor&&(d(v,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===306)?(l===void 0&&(l=new jt(new dn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Ds(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),wr.copy(M.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(wr)),l.material.toneMapped=le.getTransfer(v.colorSpace)!==pe,(u!==v||h!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new In(2,2),new $e({name:"BackgroundMaterial",uniforms:Ds(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=le.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,M){_.getRGB(ta,Gf(i)),e.buffers.color.setClear(ta.r,ta.g,ta.b,M,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,d(o,a)},render:p,addToRenderList:x,dispose:g}}function z0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(R,H,O,G,z){let I=!1;const F=h(R,G,O,H);s!==F&&(s=F,l(s.object)),I=m(R,G,O,z),I&&p(R,G,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(R,H,O,G),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,H,O,G){const z=G.wireframe===!0;let I=n[H.id];I===void 0&&(I={},n[H.id]=I);const F=R.isInstancedMesh===!0?R.id:0;let Q=I[F];Q===void 0&&(Q={},I[F]=Q);let W=Q[O.id];W===void 0&&(W={},Q[O.id]=W);let $=W[z];return $===void 0&&($=f(c()),W[z]=$),$}function f(R){const H=[],O=[],G=[];for(let z=0;z<e;z++)H[z]=0,O[z]=0,G[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:O,attributeDivisors:G,object:R,attributes:{},index:null}}function m(R,H,O,G){const z=s.attributes,I=H.attributes;let F=0;const Q=O.getAttributes();for(const W in Q)if(Q[W].location>=0){const tt=z[W];let k=I[W];if(k===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),tt===void 0||tt.attribute!==k||k&&tt.data!==k.data)return!0;F++}return s.attributesNum!==F||s.index!==G}function p(R,H,O,G){const z={},I=H.attributes;let F=0;const Q=O.getAttributes();for(const W in Q)if(Q[W].location>=0){let tt=I[W];tt===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor));const k={};k.attribute=tt,tt&&tt.data&&(k.data=tt.data),z[W]=k,F++}s.attributes=z,s.attributesNum=F,s.index=G}function x(){const R=s.newAttributes;for(let H=0,O=R.length;H<O;H++)R[H]=0}function d(R){g(R,0)}function g(R,H){const O=s.newAttributes,G=s.enabledAttributes,z=s.attributeDivisors;O[R]=1,G[R]===0&&(i.enableVertexAttribArray(R),G[R]=1),z[R]!==H&&(i.vertexAttribDivisor(R,H),z[R]=H)}function _(){const R=s.newAttributes,H=s.enabledAttributes;for(let O=0,G=H.length;O<G;O++)H[O]!==R[O]&&(i.disableVertexAttribArray(O),H[O]=0)}function M(R,H,O,G,z,I,F){F===!0?i.vertexAttribIPointer(R,H,O,z,I):i.vertexAttribPointer(R,H,O,G,z,I)}function v(R,H,O,G){x();const z=G.attributes,I=O.getAttributes(),F=H.defaultAttributeValues;for(const Q in I){const W=I[Q];if(W.location>=0){let $=z[Q];if($===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){const tt=$.normalized,k=$.itemSize,j=t.get($);if(j===void 0)continue;const Y=j.buffer,U=j.type,w=j.bytesPerElement,D=U===i.INT||U===i.UNSIGNED_INT||$.gpuType===1013;if($.isInterleavedBufferAttribute){const X=$.data,ot=X.stride,ht=$.offset;if(X.isInstancedInterleavedBuffer){for(let pt=0;pt<W.locationSize;pt++)g(W.location+pt,X.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let pt=0;pt<W.locationSize;pt++)d(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let pt=0;pt<W.locationSize;pt++)M(W.location+pt,k/W.locationSize,U,tt,ot*w,(ht+k/W.locationSize*pt)*w,D)}else{if($.isInstancedBufferAttribute){for(let X=0;X<W.locationSize;X++)g(W.location+X,$.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let X=0;X<W.locationSize;X++)d(W.location+X);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let X=0;X<W.locationSize;X++)M(W.location+X,k/W.locationSize,U,tt,k*w,k/W.locationSize*X*w,D)}}else if(F!==void 0){const tt=F[Q];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(W.location,tt);break;case 3:i.vertexAttrib3fv(W.location,tt);break;case 4:i.vertexAttrib4fv(W.location,tt);break;default:i.vertexAttrib1fv(W.location,tt)}}}}_()}function E(){T();for(const R in n){const H=n[R];for(const O in H){const G=H[O];for(const z in G){const I=G[z];for(const F in I)u(I[F].object),delete I[F];delete G[z]}}delete n[R]}}function A(R){if(n[R.id]===void 0)return;const H=n[R.id];for(const O in H){const G=H[O];for(const z in G){const I=G[z];for(const F in I)u(I[F].object),delete I[F];delete G[z]}}delete n[R.id]}function C(R){for(const H in n){const O=n[H];for(const G in O){const z=O[G];if(z[R.id]===void 0)continue;const I=z[R.id];for(const F in I)u(I[F].object),delete I[F];delete z[R.id]}}}function S(R){for(const H in n){const O=n[H],G=R.isInstancedMesh===!0?R.id:0,z=O[G];if(z!==void 0){for(const I in z){const F=z[I];for(const Q in F)u(F[Q].object),delete F[Q];delete z[I]}delete O[G],Object.keys(O).length===0&&delete n[H]}}}function T(){B(),o=!0,s!==r&&(s=r,l(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:B,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function k0(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let m=0;for(let p=0;p<h;p++)m+=u[p];e.update(m,n,1)}function c(l,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];e.update(p,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function G0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==1023&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const S=C===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==1009&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!S)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&($t("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:A}}function V0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new nr,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||r;return r=f,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const p=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,g=i.get(h);if(!r||p===null||p.length===0||s&&!d)s?u(null):l();else{const _=s?0:n,M=_*4;let v=g.clippingState||null;c.value=v,v=u(p,f,M,m);for(let E=0;E!==M;++E)v[E]=e[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,m,p){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=c.value,p!==!0||d===null){const g=m+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<g)&&(d=new Float32Array(g));for(let M=0,v=m;M!==x;++M,v+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(d,v),d[v+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}const cr=4,Au=[.125,.215,.35,.446,.526,.582],Nr=20,H0=256,Ys=new Ya,Cu=new Pt;let Rl=null,Pl=0,Dl=0,Ll=!1;const W0=new q;class Ru{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=W0}=s;Rl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Rl,Pl,Dl),this._renderer.xr.enabled=Ll,t.scissorTest=!1,ss(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rl=this._renderer.getRenderTarget(),Pl=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Cs,depthBuffer:!1},r=Pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=X0(s)),this._blurMaterial=Y0(s,t,e),this._ggxMaterial=q0(s,t,e)}return r}_compileMaterial(t){const e=new jt(new ee,t);this._renderer.compile(e,Ys)}_sceneToCubeUV(t,e,n,r,s){const c=new fn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(Cu),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new jt(new dn,new Qe({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,d=x.material;let g=!1;const _=t.background;_?_.isColor&&(d.color.copy(_),t.background=null,g=!0):(d.color.copy(Cu),g=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const E=this._cubeSize;ss(r,v*E,M>2?E:0,E,E),h.setRenderTarget(r),g&&h.render(x,c),h.render(t,c)}h.toneMapping=m,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Du());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;ss(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ys)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-u*u),f=0+l*1.25,m=h*f,{_lodMax:p}=this,x=this._sizeLods[n],d=3*x*(n>p-cr?n-p+cr:0),g=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=m,c.mipInt.value=p-e,ss(s,d,g,3*x,2*x),r.setRenderTarget(s),r.render(a,Ys),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=p-n,ss(t,d,g,3*x,2*x),r.setRenderTarget(t),r.render(a,Ys)}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&oe("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[r];h.material=l;const f=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Nr-1),x=s/p,d=isFinite(s)?1+Math.floor(u*x):Nr;d>Nr&&$t(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Nr}`);const g=[];let _=0;for(let C=0;C<Nr;++C){const S=C/x,T=Math.exp(-S*S/2);g.push(T),C===0?_+=T:C<d&&(_+=2*T)}for(let C=0;C<g.length;C++)g[C]=g[C]/_;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;const v=this._sizeLods[r],E=3*v*(r>M-cr?r-M+cr:0),A=4*(this._cubeSize-v);ss(e,E,A,3*v,2*v),c.setRenderTarget(e),c.render(h,Ys)}}function X0(i){const t=[],e=[],n=[];let r=i;const s=i-cr+1+Au.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-cr?c=Au[o-i+cr-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,p=6,x=3,d=2,g=1,_=new Float32Array(x*p*m),M=new Float32Array(d*p*m),v=new Float32Array(g*p*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,S=A>2?0:-1,T=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];_.set(T,x*p*A),M.set(f,d*p*A);const B=[A,A,A,A,A,A];v.set(B,g*p*A)}const E=new ee;E.setAttribute("position",new De(_,x)),E.setAttribute("uv",new De(M,d)),E.setAttribute("faceIndex",new De(v,g)),n.push(new jt(E,null)),r>cr&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function Pu(i,t,e){const n=new $n(i,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ss(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function q0(i,t,e){return new $e({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:H0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Za(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Y0(i,t,e){const n=new Float32Array(Nr),r=new q(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Za(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Du(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Lu(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Za(){return`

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
	`}class Zf extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Rf(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dn(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;const o=new jt(r,s),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new tp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}function Z0(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===303||m===304)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new Zf(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){const m=f.mapping,p=m===303||m===304,x=m===301||m===302;if(p||x){let d=e.get(f);const g=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ru(i)),d=p?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{const _=f.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Ru(i)),d=p?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function a(f,m){return m===303?f.mapping=301:m===304&&(f.mapping=302),f}function c(f){let m=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&m++;return m===p}function l(f){const m=f.target;m.removeEventListener("dispose",l);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(f){const m=f.target;m.removeEventListener("dispose",u);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function $0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&wa("WebGLRenderer: "+n+" extension not supported."),r}}}function j0(i,t,e,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function l(h){const f=[],m=h.index,p=h.attributes.position;let x=0;if(p===void 0)return;if(m!==null){const _=m.array;x=m.version;for(let M=0,v=_.length;M<v;M+=3){const E=_[M+0],A=_[M+1],C=_[M+2];f.push(E,A,A,C,C,E)}}else{const _=p.array;x=p.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const E=M+0,A=M+1,C=M+2;f.push(E,A,A,C,C,E)}}const d=new(p.count>=65535?Tf:Ef)(f,1);d.version=x;const g=s.get(h);g&&t.remove(g),s.set(h,d)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function J0(i,t,e){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,s,f*o),e.update(m,n,1)}function l(f,m,p){p!==0&&(i.drawElementsInstanced(n,m,s,f*o,p),e.update(m,n,p))}function u(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,p);let d=0;for(let g=0;g<p;g++)d+=m[g];e.update(d,n,1)}function h(f,m,p,x){if(p===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f.length;g++)l(f[g]/o,m[g],x[g]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,x,0,p);let g=0;for(let _=0;_<p;_++)g+=m[_]*x[_];e.update(g,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function K0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Q0(i,t,e){const n=new WeakMap,r=new Ne;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let B=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",B)};var m=B;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),d===!0&&(v=3);let E=a.attributes.position.count*v,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*A*4*h),S=new bf(C,E,A,h);S.type=1015,S.needsUpdate=!0;const T=v*4;for(let R=0;R<h;R++){const H=g[R],O=_[R],G=M[R],z=E*A*4*R;for(let I=0;I<H.count;I++){const F=I*T;p===!0&&(r.fromBufferAttribute(H,I),C[z+F+0]=r.x,C[z+F+1]=r.y,C[z+F+2]=r.z,C[z+F+3]=0),x===!0&&(r.fromBufferAttribute(O,I),C[z+F+4]=r.x,C[z+F+5]=r.y,C[z+F+6]=r.z,C[z+F+7]=0),d===!0&&(r.fromBufferAttribute(G,I),C[z+F+8]=r.x,C[z+F+9]=r.y,C[z+F+10]=r.z,C[z+F+11]=G.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new bt(E,A)},n.set(a,f),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let d=0;d<l.length;d++)p+=l[d];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function tg(i,t,e,n,r){let s=new WeakMap;function o(l){const u=r.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return f}function a(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const eg={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function ng(i,t,e,n,r){const s=new $n(t,e,{type:i,depthBuffer:n,stencilBuffer:r}),o=new $n(t,e,{type:1016,depthBuffer:!1,stencilBuffer:!1}),a=new ee;a.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new qt([0,2,0,0,2,0],2));const c=new Zd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new jt(a,c),u=new Ya(-1,1,1,-1,0,1);let h=null,f=null,m=!1,p,x=null,d=[],g=!1;this.setSize=function(_,M){s.setSize(_,M),o.setSize(_,M);for(let v=0;v<d.length;v++){const E=d[v];E.setSize&&E.setSize(_,M)}},this.setEffects=function(_){d=_,g=d.length>0&&d[0].isRenderPass===!0;const M=s.width,v=s.height;for(let E=0;E<d.length;E++){const A=d[E];A.setSize&&A.setSize(M,v)}},this.begin=function(_,M){if(m||_.toneMapping===0&&d.length===0)return!1;if(x=M,M!==null){const v=M.width,E=M.height;(s.width!==v||s.height!==E)&&this.setSize(v,E)}return g===!1&&_.setRenderTarget(s),p=_.toneMapping,_.toneMapping=0,!0},this.hasRenderPass=function(){return g},this.end=function(_,M){_.toneMapping=p,m=!0;let v=s,E=o;for(let A=0;A<d.length;A++){const C=d[A];if(C.enabled!==!1&&(C.render(_,E,v,M),C.needsSwap!==!1)){const S=v;v=E,E=S}}if(h!==_.outputColorSpace||f!==_.toneMapping){h=_.outputColorSpace,f=_.toneMapping,c.defines={},le.getTransfer(h)===pe&&(c.defines.SRGB_TRANSFER="");const A=eg[f];A&&(c.defines[A]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=v.texture,_.setRenderTarget(x),_.render(l,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o.dispose(),a.dispose(),c.dispose()}}const $f=new sn,jl=new Rs(1,1),jf=new bf,Jf=new Xh,Kf=new Rf,Iu=[],Fu=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Ou=new Float32Array(4);function Ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Iu[r];if(s===void 0&&(s=new Float32Array(r),Iu[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $a(i,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function ag(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ou.set(n),i.uniformMatrix2fv(this.addr,!1,Ou),Xe(e,n)}}function lg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),Xe(e,n)}}function cg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),Xe(e,n)}}function ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function pg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function _g(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(jl.compareFunction=e.isReversedDepthBuffer()?518:515,s=jl):s=$f,e.setTexture2D(t||s,r)}function vg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Jf,r)}function Mg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Kf,r)}function yg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||jf,r)}function Sg(i){switch(i){case 5126:return ig;case 35664:return rg;case 35665:return sg;case 35666:return og;case 35674:return ag;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return hg;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return yg}}function bg(i,t){i.uniform1fv(this.addr,t)}function wg(i,t){const e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Eg(i,t){const e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function Tg(i,t){const e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function Ag(i,t){const e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cg(i,t){const e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rg(i,t){const e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pg(i,t){i.uniform1iv(this.addr,t)}function Dg(i,t){i.uniform2iv(this.addr,t)}function Lg(i,t){i.uniform3iv(this.addr,t)}function Ig(i,t){i.uniform4iv(this.addr,t)}function Fg(i,t){i.uniform1uiv(this.addr,t)}function Ug(i,t){i.uniform2uiv(this.addr,t)}function Ng(i,t){i.uniform3uiv(this.addr,t)}function Og(i,t){i.uniform4uiv(this.addr,t)}function Bg(i,t,e){const n=this.cache,r=t.length,s=$a(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=jl:o=$f;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function zg(i,t,e){const n=this.cache,r=t.length,s=$a(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Jf,s[o])}function kg(i,t,e){const n=this.cache,r=t.length,s=$a(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Kf,s[o])}function Gg(i,t,e){const n=this.cache,r=t.length,s=$a(e,r);We(n,s)||(i.uniform1iv(this.addr,s),Xe(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||jf,s[o])}function Vg(i){switch(i){case 5126:return bg;case 35664:return wg;case 35665:return Eg;case 35666:return Tg;case 35674:return Ag;case 35675:return Cg;case 35676:return Rg;case 5124:case 35670:return Pg;case 35667:case 35671:return Dg;case 35668:case 35672:return Lg;case 35669:case 35673:return Ig;case 5125:return Fg;case 36294:return Ug;case 36295:return Ng;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Gg}}class Hg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}}class Wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}}class Xg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Il=/(\w+)(\])?(\[|\.)?/g;function Bu(i,t){i.seq.push(t),i.map[t.id]=t}function qg(i,t,e){const n=i.name,r=n.length;for(Il.lastIndex=0;;){const s=Il.exec(n),o=Il.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Bu(e,l===void 0?new Hg(a,i,t):new Wg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Xg(a),Bu(e,h)),e=h}}}class ha{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);qg(a,c,this)}const r=[],s=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function zu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Yg=37297;let Zg=0;function $g(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ku=new Qt;function jg(i){le._getMatrix(ku,le.workingColorSpace,i);const t=`mat3( ${ku.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+$g(i.getShaderSource(t),a)}else return s}function Jg(i,t){const e=jg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const Kg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Qg(i,t){const e=Kg[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ea=new q;function t1(){le.getLuminanceCoefficients(ea);const i=ea.x.toFixed(4),t=ea.y.toFixed(4),e=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function n1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function Vu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const r1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(r1,o1)}const s1=new Map;function o1(i,t){let e=te[t];if(e===void 0){const n=s1.get(t);if(n!==void 0)e=te[n],$t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}const a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(i){return i.replace(a1,l1)}function l1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const c1={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function u1(i){return c1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const f1={301:"ENVMAP_TYPE_CUBE",302:"ENVMAP_TYPE_CUBE",306:"ENVMAP_TYPE_CUBE_UV"};function h1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":f1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const d1={302:"ENVMAP_MODE_REFRACTION"};function p1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const m1={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function g1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":m1[i.combine]||"ENVMAP_BLENDING_NONE"}function x1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=u1(e),l=h1(e),u=p1(e),h=g1(e),f=x1(e),m=e1(e),p=n1(s),x=r.createProgram();let d,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(no).join(`
`),d.length>0&&(d+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(no).join(`
`),g.length>0&&(g+=`
`)):(d=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),g=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?te.tonemapping_pars_fragment:"",e.toneMapping!==0?Qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Jg("linearToOutputTexel",e.outputColorSpace),t1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=Jl(o),o=Vu(o,e),o=Hu(o,e),a=Jl(a),a=Vu(a,e),a=Hu(a,e),o=Wu(o),a=Wu(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,g=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=_+d+o,v=_+g+a,E=zu(r,r.VERTEX_SHADER,M),A=zu(r,r.FRAGMENT_SHADER,v);r.attachShader(x,E),r.attachShader(x,A),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){const H=r.getProgramInfoLog(x)||"",O=r.getShaderInfoLog(E)||"",G=r.getShaderInfoLog(A)||"",z=H.trim(),I=O.trim(),F=G.trim();let Q=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,A);else{const $=Gu(r,E,"vertex"),tt=Gu(r,A,"fragment");oe("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+$+`
`+tt)}else z!==""?$t("WebGLProgram: Program Info Log:",z):(I===""||F==="")&&(W=!1);W&&(R.diagnostics={runnable:Q,programLog:z,vertexShader:{log:I,prefix:d},fragmentShader:{log:F,prefix:g}})}r.deleteShader(E),r.deleteShader(A),S=new ha(r,x),T=i1(r,x)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(x,Yg)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}let v1=0;class M1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y1(t),e.set(t,n)),n}}class y1{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}}function S1(i,t,e,n,r,s){const o=new lc,a=new M1,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer;let f=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,T,B,R,H){const O=R.fog,G=H.geometry,z=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?R.environment:null,I=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,F=t.get(S.envMap||z,I),Q=F&&F.mapping===306?F.image.height:null,W=m[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&$t("WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const $=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tt=$!==void 0?$.length:0;let k=0;G.morphAttributes.position!==void 0&&(k=1),G.morphAttributes.normal!==void 0&&(k=2),G.morphAttributes.color!==void 0&&(k=3);let j,Y,U,w;if(W){const de=xi[W];j=de.vertexShader,Y=de.fragmentShader}else j=S.vertexShader,Y=S.fragmentShader,a.update(S),U=a.getVertexShaderID(S),w=a.getFragmentShaderID(S);const D=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),ot=H.isInstancedMesh===!0,ht=H.isBatchedMesh===!0,pt=!!S.map,J=!!S.matcap,nt=!!F,Z=!!S.aoMap,it=!!S.lightMap,st=!!S.bumpMap,lt=!!S.normalMap,P=!!S.displacementMap,xt=!!S.emissiveMap,gt=!!S.metalnessMap,Mt=!!S.roughnessMap,V=S.anisotropy>0,b=S.clearcoat>0,y=S.dispersion>0,N=S.iridescence>0,K=S.sheen>0,ft=S.transmission>0,at=V&&!!S.anisotropyMap,wt=b&&!!S.clearcoatMap,vt=b&&!!S.clearcoatNormalMap,It=b&&!!S.clearcoatRoughnessMap,Ft=N&&!!S.iridescenceMap,_t=N&&!!S.iridescenceThicknessMap,St=K&&!!S.sheenColorMap,zt=K&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Ut=!!S.specularColorMap,ne=!!S.specularIntensityMap,et=ft&&!!S.transmissionMap,At=ft&&!!S.thicknessMap,Et=!!S.gradientMap,Bt=!!S.alphaMap,yt=S.alphaTest>0,mt=!!S.alphaHash,kt=!!S.extensions;let Jt=0;S.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Jt=i.toneMapping);const Se={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:j,fragmentShader:Y,defines:S.defines,customVertexShaderID:U,customFragmentShaderID:w,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ht,batchingColor:ht&&H._colorsTexture!==null,instancing:ot,instancingColor:ot&&H.instanceColor!==null,instancingMorph:ot&&H.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Cs,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:J,envMap:nt,envMapMode:nt&&F.mapping,envMapCubeUVHeight:Q,aoMap:Z,lightMap:it,bumpMap:st,normalMap:lt,displacementMap:P,emissiveMap:xt,normalMapObjectSpace:lt&&S.normalMapType===1,normalMapTangentSpace:lt&&S.normalMapType===0,metalnessMap:gt,roughnessMap:Mt,anisotropy:V,anisotropyMap:at,clearcoat:b,clearcoatMap:wt,clearcoatNormalMap:vt,clearcoatRoughnessMap:It,dispersion:y,iridescence:N,iridescenceMap:Ft,iridescenceThicknessMap:_t,sheen:K,sheenColorMap:St,sheenRoughnessMap:zt,specularMap:Gt,specularColorMap:Ut,specularIntensityMap:ne,transmission:ft,transmissionMap:et,thicknessMap:At,gradientMap:Et,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:Bt,alphaTest:yt,alphaHash:mt,combine:S.combine,mapUv:pt&&p(S.map.channel),aoMapUv:Z&&p(S.aoMap.channel),lightMapUv:it&&p(S.lightMap.channel),bumpMapUv:st&&p(S.bumpMap.channel),normalMapUv:lt&&p(S.normalMap.channel),displacementMapUv:P&&p(S.displacementMap.channel),emissiveMapUv:xt&&p(S.emissiveMap.channel),metalnessMapUv:gt&&p(S.metalnessMap.channel),roughnessMapUv:Mt&&p(S.roughnessMap.channel),anisotropyMapUv:at&&p(S.anisotropyMap.channel),clearcoatMapUv:wt&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:vt&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:zt&&p(S.sheenRoughnessMap.channel),specularMapUv:Gt&&p(S.specularMap.channel),specularColorMapUv:Ut&&p(S.specularColorMap.channel),specularIntensityMapUv:ne&&p(S.specularIntensityMap.channel),transmissionMapUv:et&&p(S.transmissionMap.channel),thicknessMapUv:At&&p(S.thicknessMap.channel),alphaMapUv:Bt&&p(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(lt||V),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(pt||Bt),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||G.attributes.normal===void 0&&lt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:H.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:k,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:xt&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function d(S){const T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(const B in S.defines)T.push(B),T.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(g(T,S),_(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function g(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function _(S,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const T=m[S.type];let B;if(T){const R=xi[T];B=Xd.clone(R.uniforms)}else B=S.uniforms;return B}function v(S,T){let B=u.get(T);return B!==void 0?++B.usedTimes:(B=new _1(i,T,S,r),l.push(B),u.set(T,B)),B}function E(S){if(--S.usedTimes===0){const T=l.indexOf(S);l[T]=l[l.length-1],l.pop(),u.delete(S.cacheKey),S.destroy()}}function A(S){a.remove(S)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:M,acquireProgram:v,releaseProgram:E,releaseShaderCache:A,programs:l,dispose:C}}function b1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function w1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yu(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,p,x,d,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:m,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:d,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=m,_.material=p,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=d,_.group=g),t++,_}function c(f,m,p,x,d,g){const _=a(f,m,p,x,d,g);p.transmission>0?n.push(_):p.transparent===!0?r.push(_):e.push(_)}function l(f,m,p,x,d,g){const _=a(f,m,p,x,d,g);p.transmission>0?n.unshift(_):p.transparent===!0?r.unshift(_):e.unshift(_)}function u(f,m){e.length>1&&e.sort(f||w1),n.length>1&&n.sort(m||qu),r.length>1&&r.sort(m||qu)}function h(){for(let f=t,m=i.length;f<m;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:h,sort:u}}function E1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Yu,i.set(n,[o])):r>=s.length?(o=new Yu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function T1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Pt};break;case"SpotLight":e={position:new q,direction:new q,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function A1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let C1=0;function R1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P1(i){const t=new T1,e=A1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);const r=new q,s=new ae,o=new ae;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,p=0,x=0,d=0,g=0,_=0,M=0,v=0,E=0,A=0,C=0;l.sort(R1);for(let T=0,B=l.length;T<B;T++){const R=l[T],H=R.color,O=R.intensity,G=R.distance;let z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===1030?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=H.r*O,h+=H.g*O,f+=H.b*O;else if(R.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(R.sh.coefficients[I],O);C++}else if(R.isDirectionalLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const F=R.shadow,Q=e.get(R);Q.shadowIntensity=F.intensity,Q.shadowBias=F.bias,Q.shadowNormalBias=F.normalBias,Q.shadowRadius=F.radius,Q.shadowMapSize=F.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,_++}n.directional[m]=I,m++}else if(R.isSpotLight){const I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(H).multiplyScalar(O),I.distance=G,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,n.spot[x]=I;const F=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,F.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[x]=F.matrix,R.castShadow){const Q=e.get(R);Q.shadowIntensity=F.intensity,Q.shadowBias=F.bias,Q.shadowNormalBias=F.normalBias,Q.shadowRadius=F.radius,Q.shadowMapSize=F.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=z,v++}x++}else if(R.isRectAreaLight){const I=t.get(R);I.color.copy(H).multiplyScalar(O),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),n.rectArea[d]=I,d++}else if(R.isPointLight){const I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){const F=R.shadow,Q=e.get(R);Q.shadowIntensity=F.intensity,Q.shadowBias=F.bias,Q.shadowNormalBias=F.normalBias,Q.shadowRadius=F.radius,Q.shadowMapSize=F.mapSize,Q.shadowCameraNear=F.camera.near,Q.shadowCameraFar=F.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=I,p++}else if(R.isHemisphereLight){const I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(O),I.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[g]=I,g++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const S=n.hash;(S.directionalLength!==m||S.pointLength!==p||S.spotLength!==x||S.rectAreaLength!==d||S.hemiLength!==g||S.numDirectionalShadows!==_||S.numPointShadows!==M||S.numSpotShadows!==v||S.numSpotMaps!==E||S.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=d,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,S.directionalLength=m,S.pointLength=p,S.spotLength=x,S.rectAreaLength=d,S.hemiLength=g,S.numDirectionalShadows=_,S.numPointShadows=M,S.numSpotShadows=v,S.numSpotMaps=E,S.numLightProbes=C,n.version=C1++)}function c(l,u){let h=0,f=0,m=0,p=0,x=0;const d=u.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){const M=l[g];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),h++}else if(M.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(d),m++}else if(M.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),o.identity(),s.copy(M.matrixWorld),s.premultiply(d),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(d),f++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(d),x++}}}return{setup:a,setupView:c,state:n}}function Zu(i){const t=new P1(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function D1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Zu(i),t.set(r,[a])):s>=o.length?(a=new Zu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`,F1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],U1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],$u=new ae,Zs=new q,Fl=new q;function N1(i,t,e){let n=new Ha;const r=new bt,s=new bt,o=new Ne,a=new $d,c=new jd,l={},u=e.maxTextureSize,h={0:1,1:0,2:2},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:L1,fragmentShader:I1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const p=new ee;p.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new jt(p,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;this.render=function(A,C,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===2&&($t("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=1);const T=i.getRenderTarget(),B=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),H=i.state;H.setBlending(0),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=g!==this.type;O&&C.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(z=>z.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,z=A.length;G<z;G++){const I=A[G],F=I.shadow;if(F===void 0){$t("WebGLShadowMap:",I,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const Q=F.getFrameExtents();r.multiply(Q),s.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,F.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,F.mapSize.y=s.y));const W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||O===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===3){if(I.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new $n(r.x,r.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),F.map.texture.name=I.name+".shadowMap",F.map.depthTexture=new Rs(r.x,r.y,1015),F.map.depthTexture.name=I.name+".shadowMapDepth",F.map.depthTexture.format=1026,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=1003,F.map.depthTexture.magFilter=1003}else I.isPointLight?(F.map=new Zf(r.x),F.map.depthTexture=new hd(r.x,1014)):(F.map=new $n(r.x,r.y),F.map.depthTexture=new Rs(r.x,r.y,1014)),F.map.depthTexture.name=I.name+".shadowMap",F.map.depthTexture.format=1026,this.type===1?(F.map.depthTexture.compareFunction=W?518:515,F.map.depthTexture.minFilter=1006,F.map.depthTexture.magFilter=1006):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=1003,F.map.depthTexture.magFilter=1003);F.camera.updateProjectionMatrix()}const $=F.map.isWebGLCubeRenderTarget?6:1;for(let tt=0;tt<$;tt++){if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,tt),i.clear();else{tt===0&&(i.setRenderTarget(F.map),i.clear());const k=F.getViewport(tt);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),H.viewport(o)}if(I.isPointLight){const k=F.camera,j=F.matrix,Y=I.distance||k.far;Y!==k.far&&(k.far=Y,k.updateProjectionMatrix()),Zs.setFromMatrixPosition(I.matrixWorld),k.position.copy(Zs),Fl.copy(k.position),Fl.add(F1[tt]),k.up.copy(U1[tt]),k.lookAt(Fl),k.updateMatrixWorld(),j.makeTranslation(-Zs.x,-Zs.y,-Zs.z),$u.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),F._frustum.setFromProjectionMatrix($u,k.coordinateSystem,k.reversedDepth)}else F.updateMatrices(I);n=F.getFrustum(),v(C,S,F.camera,I,this.type)}F.isPointLightShadow!==!0&&this.type===3&&_(F,S),F.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(T,B,R)};function _(A,C){const S=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new $n(r.x,r.y,{format:1030,type:1016})),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,S,f,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,S,m,x,null)}function M(A,C,S,T){let B=null;const R=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)B=R;else if(B=S.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const H=B.uuid,O=C.uuid;let G=l[H];G===void 0&&(G={},l[H]=G);let z=G[O];z===void 0&&(z=B.clone(),G[O]=z,C.addEventListener("dispose",E)),B=z}if(B.visible=C.visible,B.wireframe=C.wireframe,T===3?B.side=C.shadowSide!==null?C.shadowSide:C.side:B.side=C.shadowSide!==null?C.shadowSide:h[C.side],B.alphaMap=C.alphaMap,B.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,B.map=C.map,B.clipShadows=C.clipShadows,B.clippingPlanes=C.clippingPlanes,B.clipIntersection=C.clipIntersection,B.displacementMap=C.displacementMap,B.displacementScale=C.displacementScale,B.displacementBias=C.displacementBias,B.wireframeLinewidth=C.wireframeLinewidth,B.linewidth=C.linewidth,S.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const H=i.properties.get(B);H.light=S}return B}function v(A,C,S,T,B){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&B===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);const O=t.update(A),G=A.material;if(Array.isArray(G)){const z=O.groups;for(let I=0,F=z.length;I<F;I++){const Q=z[I],W=G[Q.materialIndex];if(W&&W.visible){const $=M(A,W,T,B);A.onBeforeShadow(i,A,C,S,O,$,Q),i.renderBufferDirect(S,null,O,$,A,Q),A.onAfterShadow(i,A,C,S,O,$,Q)}}}else if(G.visible){const z=M(A,G,T,B);A.onBeforeShadow(i,A,C,S,O,z,null),i.renderBufferDirect(S,null,O,z,A,null),A.onAfterShadow(i,A,C,S,O,z,null)}}const H=A.children;for(let O=0,G=H.length;O<G;O++)v(H[O],C,S,T,B)}function E(A){A.target.removeEventListener("dispose",E);for(const S in l){const T=l[S],B=A.target.uuid;B in T&&(T[B].dispose(),delete T[B])}}}function O1(i,t){function e(){let et=!1;const At=new Ne;let Et=null;const Bt=new Ne(0,0,0,0);return{setMask:function(yt){Et!==yt&&!et&&(i.colorMask(yt,yt,yt,yt),Et=yt)},setLocked:function(yt){et=yt},setClear:function(yt,mt,kt,Jt,Se){Se===!0&&(yt*=Jt,mt*=Jt,kt*=Jt),At.set(yt,mt,kt,Jt),Bt.equals(At)===!1&&(i.clearColor(yt,mt,kt,Jt),Bt.copy(At))},reset:function(){et=!1,Et=null,Bt.set(-1,0,0,0)}}}function n(){let et=!1,At=!1,Et=null,Bt=null,yt=null;return{setReversed:function(mt){if(At!==mt){const kt=t.get("EXT_clip_control");mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),At=mt;const Jt=yt;yt=null,this.setClear(Jt)}},getReversed:function(){return At},setTest:function(mt){mt?D(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(mt){Et!==mt&&!et&&(i.depthMask(mt),Et=mt)},setFunc:function(mt){if(At&&(mt=bh[mt]),Bt!==mt){switch(mt){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=mt}},setLocked:function(mt){et=mt},setClear:function(mt){yt!==mt&&(yt=mt,At&&(mt=1-mt),i.clearDepth(mt))},reset:function(){et=!1,Et=null,Bt=null,yt=null,At=!1}}}function r(){let et=!1,At=null,Et=null,Bt=null,yt=null,mt=null,kt=null,Jt=null,Se=null;return{setTest:function(de){et||(de?D(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(de){At!==de&&!et&&(i.stencilMask(de),At=de)},setFunc:function(de,Ti,Ai){(Et!==de||Bt!==Ti||yt!==Ai)&&(i.stencilFunc(de,Ti,Ai),Et=de,Bt=Ti,yt=Ai)},setOp:function(de,Ti,Ai){(mt!==de||kt!==Ti||Jt!==Ai)&&(i.stencilOp(de,Ti,Ai),mt=de,kt=Ti,Jt=Ai)},setLocked:function(de){et=de},setClear:function(de){Se!==de&&(i.clearStencil(de),Se=de)},reset:function(){et=!1,At=null,Et=null,Bt=null,yt=null,mt=null,kt=null,Jt=null,Se=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,m=[],p=null,x=!1,d=null,g=null,_=null,M=null,v=null,E=null,A=null,C=new Pt(0,0,0),S=0,T=!1,B=null,R=null,H=null,O=null,G=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,F=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Q)[1]),I=F>=1):Q.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),I=F>=2);let W=null,$={};const tt=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),j=new Ne().fromArray(tt),Y=new Ne().fromArray(k);function U(et,At,Et,Bt){const yt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(et,mt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<Et;kt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(At+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return mt}const w={};w[i.TEXTURE_2D]=U(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=U(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=U(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=U(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(3),st(!1),lt(1),D(i.CULL_FACE),Z(0);function D(et){u[et]!==!0&&(i.enable(et),u[et]=!0)}function X(et){u[et]!==!1&&(i.disable(et),u[et]=!1)}function ot(et,At){return h[et]!==At?(i.bindFramebuffer(et,At),h[et]=At,et===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),et===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function ht(et,At){let Et=m,Bt=!1;if(et){Et=f.get(At),Et===void 0&&(Et=[],f.set(At,Et));const yt=et.textures;if(Et.length!==yt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,kt=yt.length;mt<kt;mt++)Et[mt]=i.COLOR_ATTACHMENT0+mt;Et.length=yt.length,Bt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Et)}function pt(et){return p!==et?(i.useProgram(et),p=et,!0):!1}const J={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};J[103]=i.MIN,J[104]=i.MAX;const nt={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Z(et,At,Et,Bt,yt,mt,kt,Jt,Se,de){if(et===0){x===!0&&(X(i.BLEND),x=!1);return}if(x===!1&&(D(i.BLEND),x=!0),et!==5){if(et!==d||de!==T){if((g!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),g=100,v=100),de)switch(et){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",et);break}else switch(et){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",et);break}_=null,M=null,E=null,A=null,C.set(0,0,0),S=0,d=et,T=de}return}yt=yt||At,mt=mt||Et,kt=kt||Bt,(At!==g||yt!==v)&&(i.blendEquationSeparate(J[At],J[yt]),g=At,v=yt),(Et!==_||Bt!==M||mt!==E||kt!==A)&&(i.blendFuncSeparate(nt[Et],nt[Bt],nt[mt],nt[kt]),_=Et,M=Bt,E=mt,A=kt),(Jt.equals(C)===!1||Se!==S)&&(i.blendColor(Jt.r,Jt.g,Jt.b,Se),C.copy(Jt),S=Se),d=et,T=!1}function it(et,At){et.side===2?X(i.CULL_FACE):D(i.CULL_FACE);let Et=et.side===1;At&&(Et=!Et),st(Et),et.blending===1&&et.transparent===!1?Z(0):Z(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),s.setMask(et.colorWrite);const Bt=et.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),xt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(et){B!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),B=et)}function lt(et){et!==0?(D(i.CULL_FACE),et!==R&&(et===1?i.cullFace(i.BACK):et===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),R=et}function P(et){et!==H&&(I&&i.lineWidth(et),H=et)}function xt(et,At,Et){et?(D(i.POLYGON_OFFSET_FILL),(O!==At||G!==Et)&&(O=At,G=Et,o.getReversed()&&(At=-At),i.polygonOffset(At,Et))):X(i.POLYGON_OFFSET_FILL)}function gt(et){et?D(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function Mt(et){et===void 0&&(et=i.TEXTURE0+z-1),W!==et&&(i.activeTexture(et),W=et)}function V(et,At,Et){Et===void 0&&(W===null?Et=i.TEXTURE0+z-1:Et=W);let Bt=$[Et];Bt===void 0&&(Bt={type:void 0,texture:void 0},$[Et]=Bt),(Bt.type!==et||Bt.texture!==At)&&(W!==Et&&(i.activeTexture(Et),W=Et),i.bindTexture(et,At||w[et]),Bt.type=et,Bt.texture=At)}function b(){const et=$[W];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(et){oe("WebGLState:",et)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(et){oe("WebGLState:",et)}}function K(){try{i.texSubImage2D(...arguments)}catch(et){oe("WebGLState:",et)}}function ft(){try{i.texSubImage3D(...arguments)}catch(et){oe("WebGLState:",et)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(et){oe("WebGLState:",et)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(et){oe("WebGLState:",et)}}function vt(){try{i.texStorage2D(...arguments)}catch(et){oe("WebGLState:",et)}}function It(){try{i.texStorage3D(...arguments)}catch(et){oe("WebGLState:",et)}}function Ft(){try{i.texImage2D(...arguments)}catch(et){oe("WebGLState:",et)}}function _t(){try{i.texImage3D(...arguments)}catch(et){oe("WebGLState:",et)}}function St(et){j.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),j.copy(et))}function zt(et){Y.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),Y.copy(et))}function Gt(et,At){let Et=l.get(At);Et===void 0&&(Et=new WeakMap,l.set(At,Et));let Bt=Et.get(et);Bt===void 0&&(Bt=i.getUniformBlockIndex(At,et.name),Et.set(et,Bt))}function Ut(et,At){const Bt=l.get(At).get(et);c.get(At)!==Bt&&(i.uniformBlockBinding(At,Bt,et.__bindingPointIndex),c.set(At,Bt))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},W=null,$={},h={},f=new WeakMap,m=[],p=null,x=!1,d=null,g=null,_=null,M=null,v=null,E=null,A=null,C=new Pt(0,0,0),S=0,T=!1,B=null,R=null,H=null,O=null,G=null,j.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:D,disable:X,bindFramebuffer:ot,drawBuffers:ht,useProgram:pt,setBlending:Z,setMaterial:it,setFlipSided:st,setCullFace:lt,setLineWidth:P,setPolygonOffset:xt,setScissorTest:gt,activeTexture:Mt,bindTexture:V,unbindTexture:b,compressedTexImage2D:y,compressedTexImage3D:N,texImage2D:Ft,texImage3D:_t,updateUBOMapping:Gt,uniformBlockBinding:Ut,texStorage2D:vt,texStorage3D:It,texSubImage2D:K,texSubImage3D:ft,compressedTexSubImage2D:at,compressedTexSubImage3D:wt,scissor:St,viewport:zt,reset:ne}}function B1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,y){return m?new OffscreenCanvas(b,y):Sa("canvas")}function x(b,y,N){let K=1;const ft=V(b);if((ft.width>N||ft.height>N)&&(K=N/Math.max(ft.width,ft.height)),K<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const at=Math.floor(K*ft.width),wt=Math.floor(K*ft.height);h===void 0&&(h=p(at,wt));const vt=y?p(at,wt):h;return vt.width=at,vt.height=wt,vt.getContext("2d").drawImage(b,0,0,at,wt),$t("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+at+"x"+wt+")."),vt}else return"data"in b&&$t("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),b;return b}function d(b){return b.generateMipmaps}function g(b){i.generateMipmap(b)}function _(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(b,y,N,K,ft=!1){if(b!==null){if(i[b]!==void 0)return i[b];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let at=y;if(y===i.RED&&(N===i.FLOAT&&(at=i.R32F),N===i.HALF_FLOAT&&(at=i.R16F),N===i.UNSIGNED_BYTE&&(at=i.R8)),y===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(at=i.R8UI),N===i.UNSIGNED_SHORT&&(at=i.R16UI),N===i.UNSIGNED_INT&&(at=i.R32UI),N===i.BYTE&&(at=i.R8I),N===i.SHORT&&(at=i.R16I),N===i.INT&&(at=i.R32I)),y===i.RG&&(N===i.FLOAT&&(at=i.RG32F),N===i.HALF_FLOAT&&(at=i.RG16F),N===i.UNSIGNED_BYTE&&(at=i.RG8)),y===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(at=i.RG8UI),N===i.UNSIGNED_SHORT&&(at=i.RG16UI),N===i.UNSIGNED_INT&&(at=i.RG32UI),N===i.BYTE&&(at=i.RG8I),N===i.SHORT&&(at=i.RG16I),N===i.INT&&(at=i.RG32I)),y===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(at=i.RGB8UI),N===i.UNSIGNED_SHORT&&(at=i.RGB16UI),N===i.UNSIGNED_INT&&(at=i.RGB32UI),N===i.BYTE&&(at=i.RGB8I),N===i.SHORT&&(at=i.RGB16I),N===i.INT&&(at=i.RGB32I)),y===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),N===i.UNSIGNED_INT&&(at=i.RGBA32UI),N===i.BYTE&&(at=i.RGBA8I),N===i.SHORT&&(at=i.RGBA16I),N===i.INT&&(at=i.RGBA32I)),y===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),y===i.RGBA){const wt=ft?ya:le.getTransfer(K);N===i.FLOAT&&(at=i.RGBA32F),N===i.HALF_FLOAT&&(at=i.RGBA16F),N===i.UNSIGNED_BYTE&&(at=wt===pe?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(b,y){let N;return b?y===null||y===1014||y===1020?N=i.DEPTH24_STENCIL8:y===1015?N=i.DEPTH32F_STENCIL8:y===1012&&(N=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===1014||y===1020?N=i.DEPTH_COMPONENT24:y===1015?N=i.DEPTH_COMPONENT32F:y===1012&&(N=i.DEPTH_COMPONENT16),N}function E(b,y){return d(b)===!0||b.isFramebufferTexture&&b.minFilter!==1003&&b.minFilter!==1006?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function A(b){const y=b.target;y.removeEventListener("dispose",A),S(y),y.isVideoTexture&&u.delete(y)}function C(b){const y=b.target;y.removeEventListener("dispose",C),B(y)}function S(b){const y=n.get(b);if(y.__webglInit===void 0)return;const N=b.source,K=f.get(N);if(K){const ft=K[y.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&T(b),Object.keys(K).length===0&&f.delete(N)}n.remove(b)}function T(b){const y=n.get(b);i.deleteTexture(y.__webglTexture);const N=b.source,K=f.get(N);delete K[y.__cacheKey],o.memory.textures--}function B(b){const y=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ft=0;ft<y.__webglFramebuffer[K].length;ft++)i.deleteFramebuffer(y.__webglFramebuffer[K][ft]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const N=b.textures;for(let K=0,ft=N.length;K<ft;K++){const at=n.get(N[K]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(N[K])}n.remove(b)}let R=0;function H(){R=0}function O(){const b=R;return b>=r.maxTextures&&$t("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),R+=1,b}function G(b){const y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function z(b,y){const N=n.get(b);if(b.isVideoTexture&&gt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){const K=b.image;if(K===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{w(N,b,y);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+y)}function I(b,y){const N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){w(N,b,y);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+y)}function F(b,y){const N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){w(N,b,y);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+y)}function Q(b,y){const N=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&N.__version!==b.version){D(N,b,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+y)}const W={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},$={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},tt={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function k(b,y){if(y.type===1015&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===1006||y.magFilter===1007||y.magFilter===1005||y.magFilter===1008||y.minFilter===1006||y.minFilter===1007||y.minFilter===1005||y.minFilter===1008)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,W[y.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,W[y.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,W[y.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,$[y.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,$[y.minFilter]),y.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,tt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===1003||y.minFilter!==1005&&y.minFilter!==1008||y.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function j(b,y){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",A));const K=y.source;let ft=f.get(K);ft===void 0&&(ft={},f.set(K,ft));const at=G(y);if(at!==b.__cacheKey){ft[at]===void 0&&(ft[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),ft[at].usedTimes++;const wt=ft[b.__cacheKey];wt!==void 0&&(ft[b.__cacheKey].usedTimes--,wt.usedTimes===0&&T(y)),b.__cacheKey=at,b.__webglTexture=ft[at].texture}return N}function Y(b,y,N){return Math.floor(Math.floor(b/N)/y)}function U(b,y,N,K){const at=b.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,N,K,y.data);else{at.sort((_t,St)=>_t.start-St.start);let wt=0;for(let _t=1;_t<at.length;_t++){const St=at[wt],zt=at[_t],Gt=St.start+St.count,Ut=Y(zt.start,y.width,4),ne=Y(St.start,y.width,4);zt.start<=Gt+1&&Ut===ne&&Y(zt.start+zt.count-1,y.width,4)===Ut?St.count=Math.max(St.count,zt.start+zt.count-St.start):(++wt,at[wt]=zt)}at.length=wt+1;const vt=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),Ft=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let _t=0,St=at.length;_t<St;_t++){const zt=at[_t],Gt=Math.floor(zt.start/4),Ut=Math.ceil(zt.count/4),ne=Gt%y.width,et=Math.floor(Gt/y.width),At=Ut,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,et),e.texSubImage2D(i.TEXTURE_2D,0,ne,et,At,Et,N,K,y.data)}b.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ft)}}function w(b,y,N){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);const ft=j(b,y),at=y.source;e.bindTexture(K,b.__webglTexture,i.TEXTURE0+N);const wt=n.get(at);if(at.version!==wt.__version||ft===!0){e.activeTexture(i.TEXTURE0+N);const vt=le.getPrimaries(le.workingColorSpace),It=y.colorSpace===""?null:le.getPrimaries(y.colorSpace),Ft=y.colorSpace===""||vt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let _t=x(y.image,!1,r.maxTextureSize);_t=Mt(y,_t);const St=s.convert(y.format,y.colorSpace),zt=s.convert(y.type);let Gt=M(y.internalFormat,St,zt,y.colorSpace,y.isVideoTexture);k(K,y);let Ut;const ne=y.mipmaps,et=y.isVideoTexture!==!0,At=wt.__version===void 0||ft===!0,Et=at.dataReady,Bt=E(y,_t);if(y.isDepthTexture)Gt=v(y.format===1027,y.type),At&&(et?e.texStorage2D(i.TEXTURE_2D,1,Gt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Gt,_t.width,_t.height,0,St,zt,null));else if(y.isDataTexture)if(ne.length>0){et&&At&&e.texStorage2D(i.TEXTURE_2D,Bt,Gt,ne[0].width,ne[0].height);for(let yt=0,mt=ne.length;yt<mt;yt++)Ut=ne[yt],et?Et&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ut.width,Ut.height,St,zt,Ut.data):e.texImage2D(i.TEXTURE_2D,yt,Gt,Ut.width,Ut.height,0,St,zt,Ut.data);y.generateMipmaps=!1}else et?(At&&e.texStorage2D(i.TEXTURE_2D,Bt,Gt,_t.width,_t.height),Et&&U(y,_t,St,zt)):e.texImage2D(i.TEXTURE_2D,0,Gt,_t.width,_t.height,0,St,zt,_t.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){et&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Gt,ne[0].width,ne[0].height,_t.depth);for(let yt=0,mt=ne.length;yt<mt;yt++)if(Ut=ne[yt],y.format!==1023)if(St!==null)if(et){if(Et)if(y.layerUpdates.size>0){const kt=Tu(Ut.width,Ut.height,y.format,y.type);for(const Jt of y.layerUpdates){const Se=Ut.data.subarray(Jt*kt/Ut.data.BYTES_PER_ELEMENT,(Jt+1)*kt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Jt,Ut.width,Ut.height,1,St,Se)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Ut.width,Ut.height,_t.depth,St,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Gt,Ut.width,Ut.height,_t.depth,0,Ut.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Ut.width,Ut.height,_t.depth,St,zt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Gt,Ut.width,Ut.height,_t.depth,0,St,zt,Ut.data)}else{et&&At&&e.texStorage2D(i.TEXTURE_2D,Bt,Gt,ne[0].width,ne[0].height);for(let yt=0,mt=ne.length;yt<mt;yt++)Ut=ne[yt],y.format!==1023?St!==null?et?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,Ut.width,Ut.height,St,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Gt,Ut.width,Ut.height,0,Ut.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?Et&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ut.width,Ut.height,St,zt,Ut.data):e.texImage2D(i.TEXTURE_2D,yt,Gt,Ut.width,Ut.height,0,St,zt,Ut.data)}else if(y.isDataArrayTexture)if(et){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Gt,_t.width,_t.height,_t.depth),Et)if(y.layerUpdates.size>0){const yt=Tu(_t.width,_t.height,y.format,y.type);for(const mt of y.layerUpdates){const kt=_t.data.subarray(mt*yt/_t.data.BYTES_PER_ELEMENT,(mt+1)*yt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,_t.width,_t.height,1,St,zt,kt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,St,zt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,_t.width,_t.height,_t.depth,0,St,zt,_t.data);else if(y.isData3DTexture)et?(At&&e.texStorage3D(i.TEXTURE_3D,Bt,Gt,_t.width,_t.height,_t.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,St,zt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,_t.width,_t.height,_t.depth,0,St,zt,_t.data);else if(y.isFramebufferTexture){if(At)if(et)e.texStorage2D(i.TEXTURE_2D,Bt,Gt,_t.width,_t.height);else{let yt=_t.width,mt=_t.height;for(let kt=0;kt<Bt;kt++)e.texImage2D(i.TEXTURE_2D,kt,Gt,yt,mt,0,St,zt,null),yt>>=1,mt>>=1}}else if(ne.length>0){if(et&&At){const yt=V(ne[0]);e.texStorage2D(i.TEXTURE_2D,Bt,Gt,yt.width,yt.height)}for(let yt=0,mt=ne.length;yt<mt;yt++)Ut=ne[yt],et?Et&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,St,zt,Ut):e.texImage2D(i.TEXTURE_2D,yt,Gt,St,zt,Ut);y.generateMipmaps=!1}else if(et){if(At){const yt=V(_t);e.texStorage2D(i.TEXTURE_2D,Bt,Gt,yt.width,yt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,zt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Gt,St,zt,_t);d(y)&&g(K),wt.__version=at.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function D(b,y,N){if(y.image.length!==6)return;const K=j(b,y),ft=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);const at=n.get(ft);if(ft.version!==at.__version||K===!0){e.activeTexture(i.TEXTURE0+N);const wt=le.getPrimaries(le.workingColorSpace),vt=y.colorSpace===""?null:le.getPrimaries(y.colorSpace),It=y.colorSpace===""||wt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Ft=y.isCompressedTexture||y.image[0].isCompressedTexture,_t=y.image[0]&&y.image[0].isDataTexture,St=[];for(let mt=0;mt<6;mt++)!Ft&&!_t?St[mt]=x(y.image[mt],!0,r.maxCubemapSize):St[mt]=_t?y.image[mt].image:y.image[mt],St[mt]=Mt(y,St[mt]);const zt=St[0],Gt=s.convert(y.format,y.colorSpace),Ut=s.convert(y.type),ne=M(y.internalFormat,Gt,Ut,y.colorSpace),et=y.isVideoTexture!==!0,At=at.__version===void 0||K===!0,Et=ft.dataReady;let Bt=E(y,zt);k(i.TEXTURE_CUBE_MAP,y);let yt;if(Ft){et&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ne,zt.width,zt.height);for(let mt=0;mt<6;mt++){yt=St[mt].mipmaps;for(let kt=0;kt<yt.length;kt++){const Jt=yt[kt];y.format!==1023?Gt!==null?et?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,0,0,Jt.width,Jt.height,Gt,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,ne,Jt.width,Jt.height,0,Jt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,0,0,Jt.width,Jt.height,Gt,Ut,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,ne,Jt.width,Jt.height,0,Gt,Ut,Jt.data)}}}else{if(yt=y.mipmaps,et&&At){yt.length>0&&Bt++;const mt=V(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ne,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(_t){et?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,St[mt].width,St[mt].height,Gt,Ut,St[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ne,St[mt].width,St[mt].height,0,Gt,Ut,St[mt].data);for(let kt=0;kt<yt.length;kt++){const Se=yt[kt].image[mt].image;et?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,0,0,Se.width,Se.height,Gt,Ut,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,ne,Se.width,Se.height,0,Gt,Ut,Se.data)}}else{et?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Gt,Ut,St[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ne,Gt,Ut,St[mt]);for(let kt=0;kt<yt.length;kt++){const Jt=yt[kt];et?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,0,0,Gt,Ut,Jt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,ne,Gt,Ut,Jt.image[mt])}}}d(y)&&g(i.TEXTURE_CUBE_MAP),at.__version=ft.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function X(b,y,N,K,ft,at){const wt=s.convert(N.format,N.colorSpace),vt=s.convert(N.type),It=M(N.internalFormat,wt,vt,N.colorSpace),Ft=n.get(y),_t=n.get(N);if(_t.__renderTarget=y,!Ft.__hasExternalTextures){const St=Math.max(1,y.width>>at),zt=Math.max(1,y.height>>at);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,at,It,St,zt,y.depth,0,wt,vt,null):e.texImage2D(ft,at,It,St,zt,0,wt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),xt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ft,_t.__webglTexture,0,P(y)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ft,_t.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(b,y,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),y.depthBuffer){const K=y.depthTexture,ft=K&&K.isDepthTexture?K.type:null,at=v(y.stencilBuffer,ft),wt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(y),at,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(y),at,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,at,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,b)}else{const K=y.textures;for(let ft=0;ft<K.length;ft++){const at=K[ft],wt=s.convert(at.format,at.colorSpace),vt=s.convert(at.type),It=M(at.internalFormat,wt,vt,at.colorSpace);xt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,P(y),It,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,P(y),It,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,It,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(b,y,N){const K=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ft=n.get(y.depthTexture);if(ft.__renderTarget=y,(!ft.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K){if(ft.__webglInit===void 0&&(ft.__webglInit=!0,y.depthTexture.addEventListener("dispose",A)),ft.__webglTexture===void 0){ft.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),k(i.TEXTURE_CUBE_MAP,y.depthTexture);const Ft=s.convert(y.depthTexture.format),_t=s.convert(y.depthTexture.type);let St;y.depthTexture.format===1026?St=i.DEPTH_COMPONENT24:y.depthTexture.format===1027&&(St=i.DEPTH24_STENCIL8);for(let zt=0;zt<6;zt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,St,y.width,y.height,0,Ft,_t,null)}}else z(y.depthTexture,0);const at=ft.__webglTexture,wt=P(y),vt=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,It=y.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===1026)xt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,vt,at,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,It,vt,at,0);else if(y.depthTexture.format===1027)xt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,vt,at,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,It,vt,at,0);else throw new Error("Unknown depthTexture format")}function pt(b){const y=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){const K=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const ft=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",ft)};K.addEventListener("dispose",ft),y.__depthDisposeCallback=ft}y.__boundDepthTexture=K}if(b.depthTexture&&!y.__autoAllocateDepthBuffer)if(N)for(let K=0;K<6;K++)ht(y.__webglFramebuffer[K],b,K);else{const K=b.texture.mipmaps;K&&K.length>0?ht(y.__webglFramebuffer[0],b,0):ht(y.__webglFramebuffer,b,0)}else if(N){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),ot(y.__webglDepthbuffer[K],b,!1);else{const ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,at)}}else{const K=b.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ot(y.__webglDepthbuffer,b,!1);else{const ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(b,y,N){const K=n.get(b);y!==void 0&&X(K.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&pt(b)}function nt(b){const y=b.texture,N=n.get(b),K=n.get(y);b.addEventListener("dispose",C);const ft=b.textures,at=b.isWebGLCubeRenderTarget===!0,wt=ft.length>1;if(wt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,o.memory.textures++),at){N.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[vt]=[];for(let It=0;It<y.mipmaps.length;It++)N.__webglFramebuffer[vt][It]=i.createFramebuffer()}else N.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let vt=0;vt<y.mipmaps.length;vt++)N.__webglFramebuffer[vt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(wt)for(let vt=0,It=ft.length;vt<It;vt++){const Ft=n.get(ft[vt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&xt(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let vt=0;vt<ft.length;vt++){const It=ft[vt];N.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[vt]);const Ft=s.convert(It.format,It.colorSpace),_t=s.convert(It.type),St=M(It.internalFormat,Ft,_t,It.colorSpace,b.isXRRenderTarget===!0),zt=P(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,St,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,N.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(N.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),k(i.TEXTURE_CUBE_MAP,y);for(let vt=0;vt<6;vt++)if(y.mipmaps&&y.mipmaps.length>0)for(let It=0;It<y.mipmaps.length;It++)X(N.__webglFramebuffer[vt][It],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,It);else X(N.__webglFramebuffer[vt],b,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);d(y)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let vt=0,It=ft.length;vt<It;vt++){const Ft=ft[vt],_t=n.get(Ft);let St=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(St=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,_t.__webglTexture),k(St,Ft),X(N.__webglFramebuffer,b,Ft,i.COLOR_ATTACHMENT0+vt,St,0),d(Ft)&&g(St)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(vt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,K.__webglTexture),k(vt,y),y.mipmaps&&y.mipmaps.length>0)for(let It=0;It<y.mipmaps.length;It++)X(N.__webglFramebuffer[It],b,y,i.COLOR_ATTACHMENT0,vt,It);else X(N.__webglFramebuffer,b,y,i.COLOR_ATTACHMENT0,vt,0);d(y)&&g(vt),e.unbindTexture()}b.depthBuffer&&pt(b)}function Z(b){const y=b.textures;for(let N=0,K=y.length;N<K;N++){const ft=y[N];if(d(ft)){const at=_(b),wt=n.get(ft).__webglTexture;e.bindTexture(at,wt),g(at),e.unbindTexture()}}}const it=[],st=[];function lt(b){if(b.samples>0){if(xt(b)===!1){const y=b.textures,N=b.width,K=b.height;let ft=i.COLOR_BUFFER_BIT;const at=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(b),vt=y.length>1;if(vt)for(let Ft=0;Ft<y.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const It=b.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ft=0;Ft<y.length;Ft++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ft]);const _t=n.get(y[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,N,K,0,0,N,K,ft,i.NEAREST),c===!0&&(it.length=0,st.length=0,it.push(i.COLOR_ATTACHMENT0+Ft),b.depthBuffer&&b.resolveDepthBuffer===!1&&(it.push(at),st.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Ft=0;Ft<y.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Ft]);const _t=n.get(y[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){const y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function P(b){return Math.min(r.maxSamples,b.samples)}function xt(b){const y=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function gt(b){const y=o.render.frame;u.get(b)!==y&&(u.set(b,y),b.update())}function Mt(b,y){const N=b.colorSpace,K=b.format,ft=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Cs&&N!==""&&(le.getTransfer(N)===pe?(K!==1023||ft!==1009)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",N)),y}function V(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=z,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=Q,this.rebindTextures=J,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=X,this.useMultisampledRTT=xt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function z1(i,t){function e(n,r=""){let s;const o=le.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return s.COMPRESSED_R11_EAC;if(n===37489)return s.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return s.COMPRESSED_RG11_EAC;if(n===37491)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`;class V1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Pf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:k1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H1 extends Fs{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,p=null;const x=typeof XRWebGLBinding<"u",d=new V1,g={},_=e.getContextAttributes();let M=null,v=null;const E=[],A=[],C=new bt;let S=null;const T=new fn;T.viewport=new Ne;const B=new fn;B.viewport=new Ne;const R=[T,B],H=new ep;let O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let D=E[w];return D===void 0&&(D=new ol,E[w]=D),D.getTargetRaySpace()},this.getControllerGrip=function(w){let D=E[w];return D===void 0&&(D=new ol,E[w]=D),D.getGripSpace()},this.getHand=function(w){let D=E[w];return D===void 0&&(D=new ol,E[w]=D),D.getHandSpace()};function z(w){const D=A.indexOf(w.inputSource);if(D===-1)return;const X=E[D];X!==void 0&&(X.update(w.inputSource,w.frame,l||o),X.dispatchEvent({type:w.type,data:w.inputSource}))}function I(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",F);for(let w=0;w<E.length;w++){const D=A[w];D!==null&&(A[w]=null,E[w].disconnect(D))}O=null,G=null,d.reset();for(const w in g)delete g[w];t.setRenderTarget(M),m=null,f=null,h=null,r=null,v=null,U.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){s=w,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(w){l=w},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(w){if(r=w,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",I),r.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,ot=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,X=_.stencil?1027:1026,ot=_.stencil?1020:1014);const pt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(pt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new $n(f.textureWidth,f.textureHeight,{format:1023,type:1009,depthTexture:new Rs(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const X={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,X),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new $n(m.framebufferWidth,m.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),U.setContext(r),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function F(w){for(let D=0;D<w.removed.length;D++){const X=w.removed[D],ot=A.indexOf(X);ot>=0&&(A[ot]=null,E[ot].disconnect(X))}for(let D=0;D<w.added.length;D++){const X=w.added[D];let ot=A.indexOf(X);if(ot===-1){for(let pt=0;pt<E.length;pt++)if(pt>=A.length){A.push(X),ot=pt;break}else if(A[pt]===null){A[pt]=X,ot=pt;break}if(ot===-1)break}const ht=E[ot];ht&&ht.connect(X)}}const Q=new q,W=new q;function $(w,D,X){Q.setFromMatrixPosition(D.matrixWorld),W.setFromMatrixPosition(X.matrixWorld);const ot=Q.distanceTo(W),ht=D.projectionMatrix.elements,pt=X.projectionMatrix.elements,J=ht[14]/(ht[10]-1),nt=ht[14]/(ht[10]+1),Z=(ht[9]+1)/ht[5],it=(ht[9]-1)/ht[5],st=(ht[8]-1)/ht[0],lt=(pt[8]+1)/pt[0],P=J*st,xt=J*lt,gt=ot/(-st+lt),Mt=gt*-st;if(D.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Mt),w.translateZ(gt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),ht[10]===-1)w.projectionMatrix.copy(D.projectionMatrix),w.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{const V=J+gt,b=nt+gt,y=P-Mt,N=xt+(ot-Mt),K=Z*nt/b*V,ft=it*nt/b*V;w.projectionMatrix.makePerspective(y,N,K,ft,V,b),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function tt(w,D){D===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(D.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(r===null)return;let D=w.near,X=w.far;d.texture!==null&&(d.depthNear>0&&(D=d.depthNear),d.depthFar>0&&(X=d.depthFar)),H.near=B.near=T.near=D,H.far=B.far=T.far=X,(O!==H.near||G!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),O=H.near,G=H.far),H.layers.mask=w.layers.mask|6,T.layers.mask=H.layers.mask&-5,B.layers.mask=H.layers.mask&-3;const ot=w.parent,ht=H.cameras;tt(H,ot);for(let pt=0;pt<ht.length;pt++)tt(ht[pt],ot);ht.length===2?$(H,T,B):H.projectionMatrix.copy(T.projectionMatrix),k(w,H,ot)};function k(w,D,X){X===null?w.matrix.copy(D.matrixWorld):(w.matrix.copy(X.matrixWorld),w.matrix.invert(),w.matrix.multiply(D.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(D.projectionMatrix),w.projectionMatrixInverse.copy(D.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=po*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(w){c=w,f!==null&&(f.fixedFoveation=w),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=w)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(H)},this.getCameraTexture=function(w){return g[w]};let j=null;function Y(w,D){if(u=D.getViewerPose(l||o),p=D,u!==null){const X=u.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let ot=!1;X.length!==H.cameras.length&&(H.cameras.length=0,ot=!0);for(let nt=0;nt<X.length;nt++){const Z=X[nt];let it=null;if(m!==null)it=m.getViewport(Z);else{const lt=h.getViewSubImage(f,Z);it=lt.viewport,nt===0&&(t.setRenderTargetTextures(v,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(v))}let st=R[nt];st===void 0&&(st=new fn,st.layers.enable(nt),st.viewport=new Ne,R[nt]=st),st.matrix.fromArray(Z.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Z.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(it.x,it.y,it.width,it.height),nt===0&&(H.matrix.copy(st.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ot===!0&&H.cameras.push(st)}const ht=r.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const nt=h.getDepthInformation(X[0]);nt&&nt.isValid&&nt.texture&&d.init(nt,r.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let nt=0;nt<X.length;nt++){const Z=X[nt].camera;if(Z){let it=g[Z];it||(it=new Pf,g[Z]=it);const st=h.getCameraImage(Z);it.sourceTexture=st}}}}for(let X=0;X<E.length;X++){const ot=A[X],ht=E[X];ot!==null&&ht!==void 0&&ht.update(ot,D,l||o)}j&&j(w,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),p=null}const U=new Yf;U.setAnimationLoop(Y),this.setAnimationLoop=function(w){j=w},this.dispose=function(){}}}const Er=new ai,W1=new ae;function X1(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Gf(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function r(d,g,_,M,v){g.isMeshBasicMaterial?s(d,g):g.isMeshLambertMaterial?(s(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(d,g),h(d,g)):g.isMeshPhongMaterial?(s(d,g),u(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(d,g),f(d,g),g.isMeshPhysicalMaterial&&m(d,g,v)):g.isMeshMatcapMaterial?(s(d,g),p(d,g)):g.isMeshDepthMaterial?s(d,g):g.isMeshDistanceMaterial?(s(d,g),x(d,g)):g.isMeshNormalMaterial?s(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?c(d,g,_,M):g.isSpriteMaterial?l(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===1&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===1&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);const _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(d.envMap.value=M,Er.copy(v),Er.x*=-1,Er.y*=-1,Er.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),d.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(Er)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,_,M){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*_,d.scale.value=M*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function l(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function u(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function h(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function f(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,_){d.ior.value=g.ior,g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===1&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){const _=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function q1(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const v=M.program;n.uniformBlockBinding(_,v)}function l(_,M){let v=r[_.id];v===void 0&&(p(_),v=u(_),r[_.id]=v,_.addEventListener("dispose",d));const E=M.program;n.updateUBOMapping(_,E);const A=t.render.frame;s[_.id]!==A&&(f(_),s[_.id]=A)}function u(_){const M=h();_.__bindingPointIndex=M;const v=i.createBuffer(),E=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const M=r[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,C=v.length;A<C;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let T=0,B=S.length;T<B;T++){const R=S[T];if(m(R,A,T,E)===!0){const H=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let z=0;z<O.length;z++){const I=O[z],F=x(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,H+G,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,G),G+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,M,v,E){const A=_.value,C=M+"_"+v;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{const S=E[C];if(typeof A=="number"||typeof A=="boolean"){if(S!==A)return E[C]=A,!0}else if(S.equals(A)===!1)return S.copy(A),!0}return!1}function p(_){const M=_.uniforms;let v=0;const E=16;for(let C=0,S=M.length;C<S;C++){const T=Array.isArray(M[C])?M[C]:[M[C]];for(let B=0,R=T.length;B<R;B++){const H=T[B],O=Array.isArray(H.value)?H.value:[H.value];for(let G=0,z=O.length;G<z;G++){const I=O[G],F=x(I),Q=v%E,W=Q%F.boundary,$=Q+W;v+=W,$!==0&&E-$<F.storage&&(v+=E-$),H.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=F.storage}}}const A=v%E;return A>0&&(v+=E-A),_.__size=v,_.__cache={},this}function x(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$t("WebGLRenderer: Unsupported uniform value type.",_),M}function d(_){const M=_.target;M.removeEventListener("dispose",d);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(const _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:g}}const Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let fi=null;function Z1(){return fi===null&&(fi=new Us(Y1,16,16,1030,1016),fi.name="DFG_LUT",fi.minFilter=1006,fi.magFilter=1006,fi.wrapS=1001,fi.wrapT=1001,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}class $1{constructor(t={}){const{canvas:e=yh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:m=1009}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=m,d=new Set([1033,1031,1029]),g=new Set([1009,1014,1012,1020,1017,1018]),_=new Uint32Array(4),M=new Int32Array(4);let v=null,E=null;const A=[],C=[];let S=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let B=!1;this._outputColorSpace=Rn;let R=0,H=0,O=null,G=-1,z=null;const I=new Ne,F=new Ne;let Q=null;const W=new Pt(0);let $=0,tt=e.width,k=e.height,j=1,Y=null,U=null;const w=new Ne(0,0,tt,k),D=new Ne(0,0,tt,k);let X=!1;const ot=new Ha;let ht=!1,pt=!1;const J=new ae,nt=new q,Z=new Ne,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function lt(){return O===null?j:1}let P=n;function xt(L,rt){return e.getContext(L,rt)}try{const L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r183"),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Se,!1),P===null){const rt="webgl2";if(P=xt(rt,L),P===null)throw xt(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw oe("WebGLRenderer: "+L.message),L}let gt,Mt,V,b,y,N,K,ft,at,wt,vt,It,Ft,_t,St,zt,Gt,Ut,ne,et,At,Et,Bt;function yt(){gt=new $0(P),gt.init(),At=new z1(P,gt),Mt=new G0(P,gt,t,At),V=new O1(P,gt),Mt.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),b=new K0(P),y=new b1,N=new B1(P,gt,V,y,Mt,At,b),K=new Z0(T),ft=new ip(P),Et=new z0(P,ft),at=new j0(P,ft,b,Et),wt=new tg(P,at,ft,Et,b),Ut=new Q0(P,Mt,N),St=new V0(y),vt=new S1(T,K,gt,Mt,Et,St),It=new X1(T,y),Ft=new E1,_t=new D1(gt),Gt=new B0(T,K,V,wt,p,c),zt=new N1(T,wt,Mt),Bt=new q1(P,b,Mt,V),ne=new k0(P,gt,b),et=new J0(P,gt,b),b.programs=vt.programs,T.capabilities=Mt,T.extensions=gt,T.properties=y,T.renderLists=Ft,T.shadowMap=zt,T.state=V,T.info=b}yt(),x!==1009&&(S=new ng(x,e.width,e.height,r,s));const mt=new H1(T,P);this.xr=mt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const L=gt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=gt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(L){L!==void 0&&(j=L,this.setSize(tt,k,!1))},this.getSize=function(L){return L.set(tt,k)},this.setSize=function(L,rt,dt=!0){if(mt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=L,k=rt,e.width=Math.floor(L*j),e.height=Math.floor(rt*j),dt===!0&&(e.style.width=L+"px",e.style.height=rt+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,L,rt)},this.getDrawingBufferSize=function(L){return L.set(tt*j,k*j).floor()},this.setDrawingBufferSize=function(L,rt,dt){tt=L,k=rt,j=dt,e.width=Math.floor(L*dt),e.height=Math.floor(rt*dt),this.setViewport(0,0,L,rt)},this.setEffects=function(L){if(x===1009){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let rt=0;rt<L.length;rt++)if(L[rt].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(w)},this.setViewport=function(L,rt,dt,ut){L.isVector4?w.set(L.x,L.y,L.z,L.w):w.set(L,rt,dt,ut),V.viewport(I.copy(w).multiplyScalar(j).round())},this.getScissor=function(L){return L.copy(D)},this.setScissor=function(L,rt,dt,ut){L.isVector4?D.set(L.x,L.y,L.z,L.w):D.set(L,rt,dt,ut),V.scissor(F.copy(D).multiplyScalar(j).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(L){V.setScissorTest(X=L)},this.setOpaqueSort=function(L){Y=L},this.setTransparentSort=function(L){U=L},this.getClearColor=function(L){return L.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(L=!0,rt=!0,dt=!0){let ut=0;if(L){let ct=!1;if(O!==null){const Dt=O.texture.format;ct=d.has(Dt)}if(ct){const Dt=O.texture.type,Ot=g.has(Dt),Lt=Gt.getClearColor(),Vt=Gt.getClearAlpha(),Xt=Lt.r,Kt=Lt.g,ie=Lt.b;Ot?(_[0]=Xt,_[1]=Kt,_[2]=ie,_[3]=Vt,P.clearBufferuiv(P.COLOR,0,_)):(M[0]=Xt,M[1]=Kt,M[2]=ie,M[3]=Vt,P.clearBufferiv(P.COLOR,0,M))}else ut|=P.COLOR_BUFFER_BIT}rt&&(ut|=P.DEPTH_BUFFER_BIT),dt&&(ut|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&P.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Se,!1),Gt.dispose(),Ft.dispose(),_t.dispose(),y.dispose(),K.dispose(),wt.dispose(),Et.dispose(),Bt.dispose(),vt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Fc),mt.removeEventListener("sessionend",Uc),_r.stop()};function kt(L){L.preventDefault(),ba("WebGLRenderer: Context Lost."),B=!0}function Jt(){ba("WebGLRenderer: Context Restored."),B=!1;const L=b.autoReset,rt=zt.enabled,dt=zt.autoUpdate,ut=zt.needsUpdate,ct=zt.type;yt(),b.autoReset=L,zt.enabled=rt,zt.autoUpdate=dt,zt.needsUpdate=ut,zt.type=ct}function Se(L){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function de(L){const rt=L.target;rt.removeEventListener("dispose",de),Ti(rt)}function Ti(L){Ai(L),y.remove(L)}function Ai(L){const rt=y.get(L).programs;rt!==void 0&&(rt.forEach(function(dt){vt.releaseProgram(dt)}),L.isShaderMaterial&&vt.releaseShaderCache(L))}this.renderBufferDirect=function(L,rt,dt,ut,ct,Dt){rt===null&&(rt=it);const Ot=ct.isMesh&&ct.matrixWorld.determinant()<0,Lt=ph(L,rt,dt,ut,ct);V.setMaterial(ut,Ot);let Vt=dt.index,Xt=1;if(ut.wireframe===!0){if(Vt=at.getWireframeAttribute(dt),Vt===void 0)return;Xt=2}const Kt=dt.drawRange,ie=dt.attributes.position;let Yt=Kt.start*Xt,ge=(Kt.start+Kt.count)*Xt;Dt!==null&&(Yt=Math.max(Yt,Dt.start*Xt),ge=Math.min(ge,(Dt.start+Dt.count)*Xt)),Vt!==null?(Yt=Math.max(Yt,0),ge=Math.min(ge,Vt.count)):ie!=null&&(Yt=Math.max(Yt,0),ge=Math.min(ge,ie.count));const Oe=ge-Yt;if(Oe<0||Oe===1/0)return;Et.setup(ct,ut,Lt,dt,Vt);let Le,xe=ne;if(Vt!==null&&(Le=ft.get(Vt),xe=et,xe.setIndex(Le)),ct.isMesh)ut.wireframe===!0?(V.setLineWidth(ut.wireframeLinewidth*lt()),xe.setMode(P.LINES)):xe.setMode(P.TRIANGLES);else if(ct.isLine){let tn=ut.linewidth;tn===void 0&&(tn=1),V.setLineWidth(tn*lt()),ct.isLineSegments?xe.setMode(P.LINES):ct.isLineLoop?xe.setMode(P.LINE_LOOP):xe.setMode(P.LINE_STRIP)}else ct.isPoints?xe.setMode(P.POINTS):ct.isSprite&&xe.setMode(P.TRIANGLES);if(ct.isBatchedMesh)if(ct._multiDrawInstances!==null)wa("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount,ct._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))xe.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{const tn=ct._multiDrawStarts,Wt=ct._multiDrawCounts,bn=ct._multiDrawCount,ce=Vt?ft.get(Vt).bytesPerElement:1,Jn=y.get(ut).currentProgram.getUniforms();for(let ci=0;ci<bn;ci++)Jn.setValue(P,"_gl_DrawID",ci),xe.render(tn[ci]/ce,Wt[ci])}else if(ct.isInstancedMesh)xe.renderInstances(Yt,Oe,ct.count);else if(dt.isInstancedBufferGeometry){const tn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Wt=Math.min(dt.instanceCount,tn);xe.renderInstances(Yt,Oe,Wt)}else xe.render(Yt,Oe)};function Ic(L,rt,dt){L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=1,L.needsUpdate=!0,bo(L,rt,dt),L.side=0,L.needsUpdate=!0,bo(L,rt,dt),L.side=2):bo(L,rt,dt)}this.compile=function(L,rt,dt=null){dt===null&&(dt=L),E=_t.get(dt),E.init(rt),C.push(E),dt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(E.pushLight(ct),ct.castShadow&&E.pushShadow(ct))}),L!==dt&&L.traverseVisible(function(ct){ct.isLight&&ct.layers.test(rt.layers)&&(E.pushLight(ct),ct.castShadow&&E.pushShadow(ct))}),E.setupLights();const ut=new Set;return L.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;const Dt=ct.material;if(Dt)if(Array.isArray(Dt))for(let Ot=0;Ot<Dt.length;Ot++){const Lt=Dt[Ot];Ic(Lt,dt,ct),ut.add(Lt)}else Ic(Dt,dt,ct),ut.add(Dt)}),E=C.pop(),ut},this.compileAsync=function(L,rt,dt=null){const ut=this.compile(L,rt,dt);return new Promise(ct=>{function Dt(){if(ut.forEach(function(Ot){y.get(Ot).currentProgram.isReady()&&ut.delete(Ot)}),ut.size===0){ct(L);return}setTimeout(Dt,10)}gt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Qa=null;function dh(L){Qa&&Qa(L)}function Fc(){_r.stop()}function Uc(){_r.start()}const _r=new Yf;_r.setAnimationLoop(dh),typeof self<"u"&&_r.setContext(self),this.setAnimationLoop=function(L){Qa=L,mt.setAnimationLoop(L),L===null?_r.stop():_r.start()},mt.addEventListener("sessionstart",Fc),mt.addEventListener("sessionend",Uc),this.render=function(L,rt){if(rt!==void 0&&rt.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;const dt=mt.enabled===!0&&mt.isPresenting===!0,ut=S!==null&&(O===null||dt)&&S.begin(T,O);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(rt),rt=mt.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,rt,O),E=_t.get(L,C.length),E.init(rt),C.push(E),J.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),ot.setFromProjectionMatrix(J,2e3,rt.reversedDepth),pt=this.localClippingEnabled,ht=St.init(this.clippingPlanes,pt),v=Ft.get(L,A.length),v.init(),A.push(v),mt.enabled===!0&&mt.isPresenting===!0){const Ot=T.xr.getDepthSensingMesh();Ot!==null&&tl(Ot,rt,-1/0,T.sortObjects)}tl(L,rt,0,T.sortObjects),v.finish(),T.sortObjects===!0&&v.sort(Y,U),st=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,st&&Gt.addToRenderList(v,L),this.info.render.frame++,ht===!0&&St.beginShadows();const ct=E.state.shadowsArray;if(zt.render(ct,L,rt),ht===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ut&&S.hasRenderPass())===!1){const Ot=v.opaque,Lt=v.transmissive;if(E.setupLights(),rt.isArrayCamera){const Vt=rt.cameras;if(Lt.length>0)for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ie=Vt[Xt];Oc(Ot,Lt,L,ie)}st&&Gt.render(L);for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ie=Vt[Xt];Nc(v,L,ie,ie.viewport)}}else Lt.length>0&&Oc(Ot,Lt,L,rt),st&&Gt.render(L),Nc(v,L,rt)}O!==null&&H===0&&(N.updateMultisampleRenderTarget(O),N.updateRenderTargetMipmap(O)),ut&&S.end(T),L.isScene===!0&&L.onAfterRender(T,L,rt),Et.resetDefaultState(),G=-1,z=null,C.pop(),C.length>0?(E=C[C.length-1],ht===!0&&St.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function tl(L,rt,dt,ut){if(L.visible===!1)return;if(L.layers.test(rt.layers)){if(L.isGroup)dt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(rt);else if(L.isLight)E.pushLight(L),L.castShadow&&E.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ot.intersectsSprite(L)){ut&&Z.setFromMatrixPosition(L.matrixWorld).applyMatrix4(J);const Ot=wt.update(L),Lt=L.material;Lt.visible&&v.push(L,Ot,Lt,dt,Z.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ot.intersectsObject(L))){const Ot=wt.update(L),Lt=L.material;if(ut&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Z.copy(L.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Z.copy(Ot.boundingSphere.center)),Z.applyMatrix4(L.matrixWorld).applyMatrix4(J)),Array.isArray(Lt)){const Vt=Ot.groups;for(let Xt=0,Kt=Vt.length;Xt<Kt;Xt++){const ie=Vt[Xt],Yt=Lt[ie.materialIndex];Yt&&Yt.visible&&v.push(L,Ot,Yt,dt,Z.z,ie)}}else Lt.visible&&v.push(L,Ot,Lt,dt,Z.z,null)}}const Dt=L.children;for(let Ot=0,Lt=Dt.length;Ot<Lt;Ot++)tl(Dt[Ot],rt,dt,ut)}function Nc(L,rt,dt,ut){const{opaque:ct,transmissive:Dt,transparent:Ot}=L;E.setupLightsView(dt),ht===!0&&St.setGlobalState(T.clippingPlanes,dt),ut&&V.viewport(I.copy(ut)),ct.length>0&&So(ct,rt,dt),Dt.length>0&&So(Dt,rt,dt),Ot.length>0&&So(Ot,rt,dt),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Oc(L,rt,dt,ut){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ut.id]===void 0){const Yt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ut.id]=new $n(1,1,{generateMipmaps:!0,type:Yt?1016:1009,minFilter:1008,samples:Mt.samples,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace})}const Dt=E.state.transmissionRenderTarget[ut.id],Ot=ut.viewport||I;Dt.setSize(Ot.z*T.transmissionResolutionScale,Ot.w*T.transmissionResolutionScale);const Lt=T.getRenderTarget(),Vt=T.getActiveCubeFace(),Xt=T.getActiveMipmapLevel();T.setRenderTarget(Dt),T.getClearColor(W),$=T.getClearAlpha(),$<1&&T.setClearColor(16777215,.5),T.clear(),st&&Gt.render(dt);const Kt=T.toneMapping;T.toneMapping=0;const ie=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),E.setupLightsView(ut),ht===!0&&St.setGlobalState(T.clippingPlanes,ut),So(L,dt,ut),N.updateMultisampleRenderTarget(Dt),N.updateRenderTargetMipmap(Dt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ge=0,Oe=rt.length;ge<Oe;ge++){const Le=rt[ge],{object:xe,geometry:tn,material:Wt,group:bn}=Le;if(Wt.side===2&&xe.layers.test(ut.layers)){const ce=Wt.side;Wt.side=1,Wt.needsUpdate=!0,Bc(xe,dt,ut,tn,Wt,bn),Wt.side=ce,Wt.needsUpdate=!0,Yt=!0}}Yt===!0&&(N.updateMultisampleRenderTarget(Dt),N.updateRenderTargetMipmap(Dt))}T.setRenderTarget(Lt,Vt,Xt),T.setClearColor(W,$),ie!==void 0&&(ut.viewport=ie),T.toneMapping=Kt}function So(L,rt,dt){const ut=rt.isScene===!0?rt.overrideMaterial:null;for(let ct=0,Dt=L.length;ct<Dt;ct++){const Ot=L[ct],{object:Lt,geometry:Vt,group:Xt}=Ot;let Kt=Ot.material;Kt.allowOverride===!0&&ut!==null&&(Kt=ut),Lt.layers.test(dt.layers)&&Bc(Lt,rt,dt,Vt,Kt,Xt)}}function Bc(L,rt,dt,ut,ct,Dt){L.onBeforeRender(T,rt,dt,ut,ct,Dt),L.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ct.onBeforeRender(T,rt,dt,ut,L,Dt),ct.transparent===!0&&ct.side===2&&ct.forceSinglePass===!1?(ct.side=1,ct.needsUpdate=!0,T.renderBufferDirect(dt,rt,ut,ct,L,Dt),ct.side=0,ct.needsUpdate=!0,T.renderBufferDirect(dt,rt,ut,ct,L,Dt),ct.side=2):T.renderBufferDirect(dt,rt,ut,ct,L,Dt),L.onAfterRender(T,rt,dt,ut,ct,Dt)}function bo(L,rt,dt){rt.isScene!==!0&&(rt=it);const ut=y.get(L),ct=E.state.lights,Dt=E.state.shadowsArray,Ot=ct.state.version,Lt=vt.getParameters(L,ct.state,Dt,rt,dt),Vt=vt.getProgramCacheKey(Lt);let Xt=ut.programs;ut.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?rt.environment:null,ut.fog=rt.fog;const Kt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ut.envMap=K.get(L.envMap||ut.environment,Kt),ut.envMapRotation=ut.environment!==null&&L.envMap===null?rt.environmentRotation:L.envMapRotation,Xt===void 0&&(L.addEventListener("dispose",de),Xt=new Map,ut.programs=Xt);let ie=Xt.get(Vt);if(ie!==void 0){if(ut.currentProgram===ie&&ut.lightsStateVersion===Ot)return kc(L,Lt),ie}else Lt.uniforms=vt.getUniforms(L),L.onBeforeCompile(Lt,T),ie=vt.acquireProgram(Lt,Vt),Xt.set(Vt,ie),ut.uniforms=Lt.uniforms;const Yt=ut.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Yt.clippingPlanes=St.uniform),kc(L,Lt),ut.needsLights=gh(L),ut.lightsStateVersion=Ot,ut.needsLights&&(Yt.ambientLightColor.value=ct.state.ambient,Yt.lightProbe.value=ct.state.probe,Yt.directionalLights.value=ct.state.directional,Yt.directionalLightShadows.value=ct.state.directionalShadow,Yt.spotLights.value=ct.state.spot,Yt.spotLightShadows.value=ct.state.spotShadow,Yt.rectAreaLights.value=ct.state.rectArea,Yt.ltc_1.value=ct.state.rectAreaLTC1,Yt.ltc_2.value=ct.state.rectAreaLTC2,Yt.pointLights.value=ct.state.point,Yt.pointLightShadows.value=ct.state.pointShadow,Yt.hemisphereLights.value=ct.state.hemi,Yt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Yt.spotLightMatrix.value=ct.state.spotLightMatrix,Yt.spotLightMap.value=ct.state.spotLightMap,Yt.pointShadowMatrix.value=ct.state.pointShadowMatrix),ut.currentProgram=ie,ut.uniformsList=null,ie}function zc(L){if(L.uniformsList===null){const rt=L.currentProgram.getUniforms();L.uniformsList=ha.seqWithValue(rt.seq,L.uniforms)}return L.uniformsList}function kc(L,rt){const dt=y.get(L);dt.outputColorSpace=rt.outputColorSpace,dt.batching=rt.batching,dt.batchingColor=rt.batchingColor,dt.instancing=rt.instancing,dt.instancingColor=rt.instancingColor,dt.instancingMorph=rt.instancingMorph,dt.skinning=rt.skinning,dt.morphTargets=rt.morphTargets,dt.morphNormals=rt.morphNormals,dt.morphColors=rt.morphColors,dt.morphTargetsCount=rt.morphTargetsCount,dt.numClippingPlanes=rt.numClippingPlanes,dt.numIntersection=rt.numClipIntersection,dt.vertexAlphas=rt.vertexAlphas,dt.vertexTangents=rt.vertexTangents,dt.toneMapping=rt.toneMapping}function ph(L,rt,dt,ut,ct){rt.isScene!==!0&&(rt=it),N.resetTextureUnits();const Dt=rt.fog,Ot=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?rt.environment:null,Lt=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Cs,Vt=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,Xt=K.get(ut.envMap||Ot,Vt),Kt=ut.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,ie=!!dt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Yt=!!dt.morphAttributes.position,ge=!!dt.morphAttributes.normal,Oe=!!dt.morphAttributes.color;let Le=0;ut.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Le=T.toneMapping);const xe=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,tn=xe!==void 0?xe.length:0,Wt=y.get(ut),bn=E.state.lights;if(ht===!0&&(pt===!0||L!==z)){const qe=L===z&&ut.id===G;St.setState(ut,L,qe)}let ce=!1;ut.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==bn.state.version||Wt.outputColorSpace!==Lt||ct.isBatchedMesh&&Wt.batching===!1||!ct.isBatchedMesh&&Wt.batching===!0||ct.isBatchedMesh&&Wt.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&Wt.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&Wt.instancing===!1||!ct.isInstancedMesh&&Wt.instancing===!0||ct.isSkinnedMesh&&Wt.skinning===!1||!ct.isSkinnedMesh&&Wt.skinning===!0||ct.isInstancedMesh&&Wt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Wt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Wt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Wt.instancingMorph===!1&&ct.morphTexture!==null||Wt.envMap!==Xt||ut.fog===!0&&Wt.fog!==Dt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==St.numPlanes||Wt.numIntersection!==St.numIntersection)||Wt.vertexAlphas!==Kt||Wt.vertexTangents!==ie||Wt.morphTargets!==Yt||Wt.morphNormals!==ge||Wt.morphColors!==Oe||Wt.toneMapping!==Le||Wt.morphTargetsCount!==tn)&&(ce=!0):(ce=!0,Wt.__version=ut.version);let Jn=Wt.currentProgram;ce===!0&&(Jn=bo(ut,rt,ct));let ci=!1,vr=!1,kr=!1;const Me=Jn.getUniforms(),je=Wt.uniforms;if(V.useProgram(Jn.program)&&(ci=!0,vr=!0,kr=!0),ut.id!==G&&(G=ut.id,vr=!0),ci||z!==L){V.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Me.setValue(P,"projectionMatrix",L.projectionMatrix),Me.setValue(P,"viewMatrix",L.matrixWorldInverse);const Hi=Me.map.cameraPosition;Hi!==void 0&&Hi.setValue(P,nt.setFromMatrixPosition(L.matrixWorld)),Mt.logarithmicDepthBuffer&&Me.setValue(P,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Me.setValue(P,"isOrthographic",L.isOrthographicCamera===!0),z!==L&&(z=L,vr=!0,kr=!0)}if(Wt.needsLights&&(bn.state.directionalShadowMap.length>0&&Me.setValue(P,"directionalShadowMap",bn.state.directionalShadowMap,N),bn.state.spotShadowMap.length>0&&Me.setValue(P,"spotShadowMap",bn.state.spotShadowMap,N),bn.state.pointShadowMap.length>0&&Me.setValue(P,"pointShadowMap",bn.state.pointShadowMap,N)),ct.isSkinnedMesh){Me.setOptional(P,ct,"bindMatrix"),Me.setOptional(P,ct,"bindMatrixInverse");const qe=ct.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Me.setValue(P,"boneTexture",qe.boneTexture,N))}ct.isBatchedMesh&&(Me.setOptional(P,ct,"batchingTexture"),Me.setValue(P,"batchingTexture",ct._matricesTexture,N),Me.setOptional(P,ct,"batchingIdTexture"),Me.setValue(P,"batchingIdTexture",ct._indirectTexture,N),Me.setOptional(P,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Me.setValue(P,"batchingColorTexture",ct._colorsTexture,N));const Vi=dt.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&Ut.update(ct,dt,Jn),(vr||Wt.receiveShadow!==ct.receiveShadow)&&(Wt.receiveShadow=ct.receiveShadow,Me.setValue(P,"receiveShadow",ct.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&rt.environment!==null&&(je.envMapIntensity.value=rt.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Z1()),vr&&(Me.setValue(P,"toneMappingExposure",T.toneMappingExposure),Wt.needsLights&&mh(je,kr),Dt&&ut.fog===!0&&It.refreshFogUniforms(je,Dt),It.refreshMaterialUniforms(je,ut,j,k,E.state.transmissionRenderTarget[L.id]),ha.upload(P,zc(Wt),je,N)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(ha.upload(P,zc(Wt),je,N),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Me.setValue(P,"center",ct.center),Me.setValue(P,"modelViewMatrix",ct.modelViewMatrix),Me.setValue(P,"normalMatrix",ct.normalMatrix),Me.setValue(P,"modelMatrix",ct.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const qe=ut.uniformsGroups;for(let Hi=0,Gr=qe.length;Hi<Gr;Hi++){const Gc=qe[Hi];Bt.update(Gc,Jn),Bt.bind(Gc,Jn)}}return Jn}function mh(L,rt){L.ambientLightColor.needsUpdate=rt,L.lightProbe.needsUpdate=rt,L.directionalLights.needsUpdate=rt,L.directionalLightShadows.needsUpdate=rt,L.pointLights.needsUpdate=rt,L.pointLightShadows.needsUpdate=rt,L.spotLights.needsUpdate=rt,L.spotLightShadows.needsUpdate=rt,L.rectAreaLights.needsUpdate=rt,L.hemisphereLights.needsUpdate=rt}function gh(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,rt,dt){const ut=y.get(L);ut.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),y.get(L.texture).__webglTexture=rt,y.get(L.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:dt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,rt){const dt=y.get(L);dt.__webglFramebuffer=rt,dt.__useDefaultFramebuffer=rt===void 0};const xh=P.createFramebuffer();this.setRenderTarget=function(L,rt=0,dt=0){O=L,R=rt,H=dt;let ut=null,ct=!1,Dt=!1;if(L){const Lt=y.get(L);if(Lt.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(P.FRAMEBUFFER,Lt.__webglFramebuffer),I.copy(L.viewport),F.copy(L.scissor),Q=L.scissorTest,V.viewport(I),V.scissor(F),V.setScissorTest(Q),G=-1;return}else if(Lt.__webglFramebuffer===void 0)N.setupRenderTarget(L);else if(Lt.__hasExternalTextures)N.rebindTextures(L,y.get(L.texture).__webglTexture,y.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Kt=L.depthTexture;if(Lt.__boundDepthTexture!==Kt){if(Kt!==null&&y.has(Kt)&&(L.width!==Kt.image.width||L.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(L)}}const Vt=L.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Dt=!0);const Xt=y.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Xt[rt])?ut=Xt[rt][dt]:ut=Xt[rt],ct=!0):L.samples>0&&N.useMultisampledRTT(L)===!1?ut=y.get(L).__webglMultisampledFramebuffer:Array.isArray(Xt)?ut=Xt[dt]:ut=Xt,I.copy(L.viewport),F.copy(L.scissor),Q=L.scissorTest}else I.copy(w).multiplyScalar(j).floor(),F.copy(D).multiplyScalar(j).floor(),Q=X;if(dt!==0&&(ut=xh),V.bindFramebuffer(P.FRAMEBUFFER,ut)&&V.drawBuffers(L,ut),V.viewport(I),V.scissor(F),V.setScissorTest(Q),ct){const Lt=y.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Lt.__webglTexture,dt)}else if(Dt){const Lt=rt;for(let Vt=0;Vt<L.textures.length;Vt++){const Xt=y.get(L.textures[Vt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Vt,Xt.__webglTexture,dt,Lt)}}else if(L!==null&&dt!==0){const Lt=y.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Lt.__webglTexture,dt)}G=-1},this.readRenderTargetPixels=function(L,rt,dt,ut,ct,Dt,Ot,Lt=0){if(!(L&&L.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=y.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt){V.bindFramebuffer(P.FRAMEBUFFER,Vt);try{const Xt=L.textures[Lt],Kt=Xt.format,ie=Xt.type;if(L.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Lt),!Mt.textureFormatReadable(Kt)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(ie)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=L.width-ut&&dt>=0&&dt<=L.height-ct&&P.readPixels(rt,dt,ut,ct,At.convert(Kt),At.convert(ie),Dt)}finally{const Xt=O!==null?y.get(O).__webglFramebuffer:null;V.bindFramebuffer(P.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(L,rt,dt,ut,ct,Dt,Ot,Lt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=y.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Vt=Vt[Ot]),Vt)if(rt>=0&&rt<=L.width-ut&&dt>=0&&dt<=L.height-ct){V.bindFramebuffer(P.FRAMEBUFFER,Vt);const Xt=L.textures[Lt],Kt=Xt.format,ie=Xt.type;if(L.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Lt),!Mt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Yt),P.bufferData(P.PIXEL_PACK_BUFFER,Dt.byteLength,P.STREAM_READ),P.readPixels(rt,dt,ut,ct,At.convert(Kt),At.convert(ie),0);const ge=O!==null?y.get(O).__webglFramebuffer:null;V.bindFramebuffer(P.FRAMEBUFFER,ge);const Oe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Sh(P,Oe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Yt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Dt),P.deleteBuffer(Yt),P.deleteSync(Oe),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,rt=null,dt=0){const ut=Math.pow(2,-dt),ct=Math.floor(L.image.width*ut),Dt=Math.floor(L.image.height*ut),Ot=rt!==null?rt.x:0,Lt=rt!==null?rt.y:0;N.setTexture2D(L,0),P.copyTexSubImage2D(P.TEXTURE_2D,dt,0,0,Ot,Lt,ct,Dt),V.unbindTexture()};const _h=P.createFramebuffer(),vh=P.createFramebuffer();this.copyTextureToTexture=function(L,rt,dt=null,ut=null,ct=0,Dt=0){let Ot,Lt,Vt,Xt,Kt,ie,Yt,ge,Oe;const Le=L.isCompressedTexture?L.mipmaps[Dt]:L.image;if(dt!==null)Ot=dt.max.x-dt.min.x,Lt=dt.max.y-dt.min.y,Vt=dt.isBox3?dt.max.z-dt.min.z:1,Xt=dt.min.x,Kt=dt.min.y,ie=dt.isBox3?dt.min.z:0;else{const je=Math.pow(2,-ct);Ot=Math.floor(Le.width*je),Lt=Math.floor(Le.height*je),L.isDataArrayTexture?Vt=Le.depth:L.isData3DTexture?Vt=Math.floor(Le.depth*je):Vt=1,Xt=0,Kt=0,ie=0}ut!==null?(Yt=ut.x,ge=ut.y,Oe=ut.z):(Yt=0,ge=0,Oe=0);const xe=At.convert(rt.format),tn=At.convert(rt.type);let Wt;rt.isData3DTexture?(N.setTexture3D(rt,0),Wt=P.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(N.setTexture2DArray(rt,0),Wt=P.TEXTURE_2D_ARRAY):(N.setTexture2D(rt,0),Wt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,rt.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,rt.unpackAlignment);const bn=P.getParameter(P.UNPACK_ROW_LENGTH),ce=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Jn=P.getParameter(P.UNPACK_SKIP_PIXELS),ci=P.getParameter(P.UNPACK_SKIP_ROWS),vr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Le.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Le.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ie);const kr=L.isDataArrayTexture||L.isData3DTexture,Me=rt.isDataArrayTexture||rt.isData3DTexture;if(L.isDepthTexture){const je=y.get(L),Vi=y.get(rt),qe=y.get(je.__renderTarget),Hi=y.get(Vi.__renderTarget);V.bindFramebuffer(P.READ_FRAMEBUFFER,qe.__webglFramebuffer),V.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hi.__webglFramebuffer);for(let Gr=0;Gr<Vt;Gr++)kr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(L).__webglTexture,ct,ie+Gr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(rt).__webglTexture,Dt,Oe+Gr)),P.blitFramebuffer(Xt,Kt,Ot,Lt,Yt,ge,Ot,Lt,P.DEPTH_BUFFER_BIT,P.NEAREST);V.bindFramebuffer(P.READ_FRAMEBUFFER,null),V.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ct!==0||L.isRenderTargetTexture||y.has(L)){const je=y.get(L),Vi=y.get(rt);V.bindFramebuffer(P.READ_FRAMEBUFFER,_h),V.bindFramebuffer(P.DRAW_FRAMEBUFFER,vh);for(let qe=0;qe<Vt;qe++)kr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,je.__webglTexture,ct,ie+qe):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,je.__webglTexture,ct),Me?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vi.__webglTexture,Dt,Oe+qe):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vi.__webglTexture,Dt),ct!==0?P.blitFramebuffer(Xt,Kt,Ot,Lt,Yt,ge,Ot,Lt,P.COLOR_BUFFER_BIT,P.NEAREST):Me?P.copyTexSubImage3D(Wt,Dt,Yt,ge,Oe+qe,Xt,Kt,Ot,Lt):P.copyTexSubImage2D(Wt,Dt,Yt,ge,Xt,Kt,Ot,Lt);V.bindFramebuffer(P.READ_FRAMEBUFFER,null),V.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Me?L.isDataTexture||L.isData3DTexture?P.texSubImage3D(Wt,Dt,Yt,ge,Oe,Ot,Lt,Vt,xe,tn,Le.data):rt.isCompressedArrayTexture?P.compressedTexSubImage3D(Wt,Dt,Yt,ge,Oe,Ot,Lt,Vt,xe,Le.data):P.texSubImage3D(Wt,Dt,Yt,ge,Oe,Ot,Lt,Vt,xe,tn,Le):L.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Dt,Yt,ge,Ot,Lt,xe,tn,Le.data):L.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Dt,Yt,ge,Le.width,Le.height,xe,Le.data):P.texSubImage2D(P.TEXTURE_2D,Dt,Yt,ge,Ot,Lt,xe,tn,Le);P.pixelStorei(P.UNPACK_ROW_LENGTH,bn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ce),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Jn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ci),P.pixelStorei(P.UNPACK_SKIP_IMAGES,vr),Dt===0&&rt.generateMipmaps&&P.generateMipmap(Wt),V.unbindTexture()},this.initRenderTarget=function(L){y.get(L).__webglFramebuffer===void 0&&N.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?N.setTextureCube(L,0):L.isData3DTexture?N.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?N.setTexture2DArray(L,0):N.setTexture2D(L,0),V.unbindTexture()},this.resetState=function(){R=0,H=0,O=null,V.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}function j1(i){const t={value:new q(-1,-1,0)};return i.material.onBeforeCompile=e=>{e.uniforms.pickupFocus=t,e.vertexShader=`uniform vec3 pickupFocus; varying float gleam;
`+e.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   float id=float(gl_InstanceID);
   bool chosen=id>=pickupFocus.x && id<pickupFocus.y;
   float nearItem=1.-smoothstep(2.,6.,length(mvPosition.xyz));
   float pulse=.5+.5*sin(pickupFocus.z*2.9+instanceMatrix[3].x);
   gleam=chosen ? .31+.1*pulse : nearItem*(.12+.14*pulse);
  `),e.fragmentShader=`varying float gleam;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
   float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.55);
   outgoingLight+=vec3(1.,.68,.26)*gleam*(.105+1.65*rim);
   #include <opaque_fragment>
  `)},(e,n)=>t.value.set(e?.first??-1,e?e.first+e.parts.length:-1,n)}function Qf(i){const e=new ee,n=new qt(new Float32Array(18),3),r=new qt(new Float32Array(6),1);e.setAttribute("position",n),e.setAttribute("power",r);const s=new fc(e,new $e({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float power; varying float light;
   void main(){
    light=power;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    gl_PointSize=3.+power*8.;
   }`,fragmentShader:`varying float light;
   void main(){
    vec2 q=abs(gl_PointCoord*2.-1.);
    float d=length(q);
    float rays=exp(-14.*min(q.x,q.y))*(1.-smoothstep(.1,1.,d));
    float core=1.-smoothstep(.02,.39,d);
    gl_FragColor=vec4(1.,.86,.49,light*(core+.7*rays+.23*exp(-3.*d)));
    #include <colorspace_fragment>
   }`}));return s.frustumCulled=!1,s.visible=!1,s.renderOrder=3,i.add(s),(o,a)=>{if(s.visible=!!o,!o)return;const c=o.top??.28;for(let l=0;l<6;l++){const u=l*2.4+.53*a+o.x,h=a*(3.4+.19*l)+l*4.8+o.z,f=.11+.07*Math.sin(l*19);n.setXYZ(l,o.x+f*Math.cos(u),o.y+c*(.55+.47*Math.sin(u*1.7))+.07+.035*Math.sin(h),o.z+f*Math.sin(u)),r.setX(l,.96*Math.max(0,Math.cos(h))**4)}n.needsUpdate=r.needsUpdate=!0}}function J1(i,t){const e=document.getElementById("chimes");try{e.value=localStorage.getItem("wildreach.chimes")??"35"}catch{}const n=matchMedia("(prefers-reduced-motion: reduce)");let r=-1,s=0;function o(){if(+e.value&&window.AudioContext){const u=t();u.state==="suspended"&&u.resume().catch(()=>{})}}for(const u of["pointerdown","pointerup","keydown"])addEventListener(u,o,{capture:!0});function a(u=0){if(!+e.value||!window.AudioContext)return;const h=t(),f=h.currentTime;if(f-r<.11)return;s=f-r<1.6?(s+1)%5:0,r=f;const m=[523.25,587.33,659.25,784,880][s];for(const[p,x,d]of[[0,1,1],[.064,1.5,.62],[.067,3,.105]]){const g=h.createOscillator(),_=h.createGain(),M=f+u+p;g.frequency.value=m*x,_.gain.setValueAtTime(0,M),_.gain.linearRampToValueAtTime(d*e.value*.001,M+.009),_.gain.exponentialRampToValueAtTime(1e-5,M+.51),g.connect(_).connect(h.destination),g.start(M),g.stop(M+.52)}}e.onchange=()=>{try{localStorage.setItem("wildreach.chimes",e.value)}catch{}o(),a()};const c=new q;function l(u){let h=.5,f=.43;if(u){const _=c.set(u.x,u.y+(u.top??.24)*.65,u.z).project(i);h=_.z>0&&_.z<1?he.clamp((_.x+1)/2,.025,.975):.5,f=_.z>0&&_.z<1?he.clamp((1-_.y)/2,.03,.97):.94}const m=document.createElement("div");m.className="pickupSpark",m.style.left=h*100+"%",m.style.top=f*100+"%",document.body.append(m);const p=(.5-h)*innerWidth,x=(.68-f)*innerHeight,d=Math.min(118,innerHeight*.17),g=(h<.5?1:-1)*Math.min(54,innerWidth*.09);for(let _=0;_<(n.matches?3:16);_++){const M=document.createElement("i");m.append(M);const v=2.4*_,E=6+Math.random()*14,A=_%4===0?1:.32+.39*Math.random(),C=[];for(let S=0;S<=20;S++){const T=S/20,B=T*T*(3-2*T),R=Math.sin(Math.PI*T),H=v+3*B,O=E*(1-B)*(1+1.1*R),G=p*B+g*R+Math.cos(H)*O,z=x*B-d*R+Math.sin(H)*O,I=.75+.25*Math.sin(v+T*16),F=Math.min(1,T*9,(1-T)*7),Q=n.matches?"translate("+E*Math.cos(v)+"px,"+E*Math.sin(v)+"px)":"translate("+G+"px,"+z+"px) scale("+A*I*(1+.45*B)+")";C.push({opacity:F*I,transform:Q})}M.animate(C,{duration:n.matches?270:530+Math.random()*85,delay:_*10,fill:"both"})}setTimeout(()=>m.remove(),820)}return(u,...h)=>{i.updateMatrixWorld(),l(u);for(const f of h)l(f);a(n.matches?0:.49)}}const Xn=265,Ra=2/3,ri=new Float32Array(Xn*Xn),Ls=new Us(new Uint8Array(Xn*Xn),Xn,Xn,1028);Ls.minFilter=Ls.magFilter=1006;Ls.needsUpdate=!0;let uo,th;function K1(i){uo=i,th=i.attributes.position.array.slice(),uo.setAttribute("cut",new De(ri,1))}function Q1(i,t){return Math.round((t+88)/Ra)*Xn+Math.round((i+88)/Ra)}function re(i,t){if(Math.abs(i)>=88||Math.abs(t)>=88)return 0;const e=(i+88)/Ra,n=(t+88)/Ra,r=e%1,s=n%1,o=Math.floor(e)+Xn*Math.floor(n);return r+s<=1?ri[o]*(1-r-s)+ri[o+1]*r+ri[o+Xn]*s:ri[o+Xn+1]*(r+s-1)+ri[o+1]*(1-s)+ri[o+Xn]*(1-r)}function tx(i,t,e){const n=t.edits,r=t.found,s=uo.attributes.position;function o(l,u){ri[l]=u,Ls.image.data[l]=Math.min(255,u*1100),s.setY(l,th[l*3+1]-u)}function a(){s.needsUpdate=uo.attributes.cut.needsUpdate=Ls.needsUpdate=!0,uo.computeVertexNormals()}for(const[l,u]of Object.entries(n))o(+l,u);a();function c(l,u,h){const f=Q1(l,u);let m=!1;for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++){const M=f+g*Xn+_,v=s.getX(M),E=s.getZ(M),A=Math.hypot(l-v,u-E);if(A>=2.92||!h&&e(v,E))continue;const C=1-he.smoothstep(A,1.22,2.92),S=h?Math.max(0,ri[M]-1.2):Math.min(6,ri[M]+.75*C),T=Math.round(S*100)/100;Math.abs(T-ri[M])<.005||(T?n[M]=T:delete n[M],o(M,T),m=!0)}m&&a();const p=Math.round(re(l,u)/.75),x=Math.round(l/3)+","+Math.round(u/3),d=m&&!h&&p>(r[x]||0);return d&&(r[x]=p),{changed:m,fresh:d,level:p}}return c}const Pa=new Us(new Uint8Array(512*512),512,512,1028);Pa.needsUpdate=!0;function ju(i){const t=Pa.image.data;t.fill(0);for(const e of i){const n=256+e.x*2.85,r=256+e.z*2.85,s=e.kind==="fire"?3:2;for(let o=Math.floor(n-s);o<=n+s;o++)for(let a=Math.floor(r-s);a<=r+s;a++)Math.hypot(o+.5-n,a+.5-r)<s&&(t[a*512+o]=255)}Pa.needsUpdate=!0}function ex(i,t,e){const n=ja();return i.customProgramCacheKey=()=>t,i.onBeforeCompile=r=>{r.uniforms.landTime=e,r.uniforms.grain={value:n},r.vertexShader=`varying vec3 land;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),t==="terrain"&&(r.vertexShader=`attribute float cut; varying float dug;
`+r.vertexShader.replace("land=position;","land=position;dug=cut;")),r.uniforms.excavationMap={value:Ls},t==="props"&&(r.uniforms.footprints={value:Pa},r.vertexShader=`uniform sampler2D footprints;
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
   `)},i}let hi;function ja(){if(hi)return hi;let i=92;const t=Uint8Array.from({length:65536},()=>(i=i*16807%2147483647)%256);return hi=new Us(t,256,256,1028),hi.wrapS=hi.wrapT=1e3,hi.generateMipmaps=!0,hi.minFilter=1008,hi.magFilter=1006,hi.needsUpdate=!0,hi}function nx(i,t){const e=t?32:46,n=6.4,r=n/e,s={grain:{value:ja()},lightLevel:{value:1},clock:{value:0},opacity:{value:12.5/e}},o=new $e({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec3 plume;
   varying vec2 st;
   varying vec3 parcel;
   void main(){
    st=uv*2.-1.;
    parcel=plume;
    vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    p.xy+=position.xy*vec2(instanceMatrix[0][0],instanceMatrix[1][1]);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   uniform sampler2D grain;
   uniform float lightLevel,clock,opacity;
   varying vec2 st;
   varying vec3 parcel;
   float noise(vec2 p){return texture2D(grain,p/256.).r-.5;}
   void main(){
    float age=parcel.x;
    vec2 p=st*(1.65+age)+parcel.yz;
    p.y-=clock*.28;
    vec2 warp=vec2(noise(p),noise(p+41.3));
    p+=warp*.82;
    float eddy=noise(p)+.52*noise(p*2.16)+.23*noise(p*4.73);
    float radius=length(st+warp*.21)+eddy*.18;
    float veil=1.-smoothstep(.03,.95,radius);
    float density=veil*(.29+.71*smoothstep(-.38,.42,eddy+.13-age*.32));
    float fade=smoothstep(0.,.04,age)*(1.-smoothstep(.04,1.,age));
    vec3 ash=mix(vec3(.56,.6,.69),vec3(.25,.24,.235),lightLevel);
    ash*=.83+.42*eddy+.14*st.y;
    gl_FragColor=vec4(ash,density*fade*opacity);
    #include <colorspace_fragment>
   }`}),a=new In(1,1),c=new Xl(new Float32Array(e*3),3);a.setAttribute("plume",c);const l=new bi(a,o,e);l.position.set(-6.26,8.46,24.29),l.frustumCulled=!1,i.add(l);const u=new ae,h=[];let f=0,m=-n;return(p,x,d,g)=>{function _(M,v){const E=M.age/n;M.age+=v,M.x+=v*(x*(.15+2.8*E)+.17*Math.sin(M.birth*2.1+E*5)),M.z+=v*(.16*Math.cos(M.birth*1.73+E*4)-.44*x*E),M.y+=v*(1.29-.68*E-.26*x+.08*Math.cos(M.birth*2.8))}for(;m<=f;){if(g){const M={birth:m,x:0,y:0,z:0,age:0};for(;M.age+.001<f-m;)_(M,Math.min(r,f-m-M.age));h.push(M)}m+=r}f+=p;for(const M of h)_(M,p);for(;h.length&&(h[0].age>=n||h.length>e);)h.shift();l.visible=h.length>0,l.visible&&(s.clock.value=f,s.lightLevel.value=d,l.count=h.length,h.forEach((M,v)=>{const E=M.age/n,A=(.65+3.8*E)*(1+.15*Math.sin(M.birth*3.4));u.makeScale(A,A*1.29,1).setPosition(M.x,M.y,M.z),l.setMatrixAt(v,u),c.setXYZ(v,E,13*Math.sin(M.birth*.27),M.birth*1.28)}),c.needsUpdate=l.instanceMatrix.needsUpdate=!0)}}function ix(i,t){function a(p,x,d,g,_,M,v,E=0,A=0){i(p-8,x+1.95,d+25,g,_,M,v,A,0,E)}const c=new ye(1,1,.1,32).rotateX(Math.PI/2);function l(p,x,d,g,_){t(c,p-8,x+1.95,d+25,g,g,1,_)}const u=new yn(1,0);function h(p,x,d,g){for(let _=0;_<g;_++){const M=p+.68*Math.sin(_*4.62),v=x+.124*Math.cos(_*16),E=d+.128*Math.cos(_*8);t(u,M-8,v+1.95,E+25,.183,.164,.16,_%2?4748073:2840366),t(u,M-8,v+2.048,E+25.1,.084,.085,.089,[16733512,16746389,16766826,16775132][_%4])}}a(0,1.58,-2.31,5.9,3.26,.2,16770483),a(-2.435,1.58,2.31,1.03,3.26,.2,16770483),a(-.21,1.58,2.31,.74,3.26,.2,16770483),a(2.51,1.58,2.31,.88,3.26,.2,16770483),a(-1.25,2.873,2.31,1.36,.68,.2,16770483),a(1.12,.5,2.31,1.94,1.03,.2,16770483),a(1.12,2.89,2.31,1.94,.63,.2,16770483);for(const p of[-1,1]){const x=p*2.85;a(x,.445,0,.2,.98,4.62,16770483),a(x,2.85,0,.2,.73,4.62,16770483),a(x,1.71,0,.2,1.56,1.05,16770483);for(const d of[-1,1])a(x,1.71,d*1.99,.2,1.56,.5,16770483)}for(let p=0;p<3;p++)for(let x=0;x<11;x++)x>=2&&x<=4||a(-2.78+x*.552,.083+p*.215,2.427,.539,.205,.164,[8681832,11508604,7957341][(x+p*2)%3]);for(let p=0;p<22;p++)a(0,3.21+.116*p,0,5.95-p*.266,.13,4.77,16770483);function f(p,x,d,g,_,M,v,E){const A=Math.atan2(g,_),C=Math.hypot(g,_);for(const S of[-1,1]){a(p+S*_*.5,x-g*.5,d,C+.08,.195,M,5844512,-S*A);for(let T=0;T<v;T++){const B=(T+.5)/v;for(let R=0;R<E;R++){const H=new Pt(2967638).multiplyScalar(1.04+.26*Math.sin(T*73+R*53));a(p+S*(B*_+.087),x-g*B+.136,d+((R+.5)/E-.5)*M,C/v+.067,.092,M/E-.009,H,-S*(A-.095))}}a(p+S*_*.5,x-g*.5,d+M*.5+.052,C+.19,.201,.158,8605746,-S*A),a(p+S*_*.5,x-g*.5-.074,d+M*.5+.146,C+.13,.032,.048,16107398,-S*A)}a(p,x+.169,d,.294,.176,M+.16,2967638)}f(0,5.86,0,3.07,3.61,6.18,16,19);for(const p of[-1,1]){a(2.82*p,1.76,2.444,.17,3.08,.15,5844512),a(p*1.94,3.53,2.431,1.43,.147,.156,5844512,p*.68),a(2.97*p,1.55,-2.3,.14,3.1,.17,5844512);for(let x=0;x<2;x++){const d=-1.13+x*2.26;for(const g of[-1,1])a(2.87*p,1.71,d+g*.582,.35,1.6,.114,5844512),a(2.87*p,1.71+g*.733,d,.41,.128,1.29,5844512);a(2.87*p,1.71,d,.18,1.44,.054,8605746),a(2.87*p,1.71,d,.18,.057,1.1,8605746)}}a(0,3.08,2.45,5.9,.166,.205,5844512),l(0,4.17,2.448,.678,5844512),l(0,4.17,2.509,.567,16761171),a(0,4.17,2.576,.071,1.18,.082,5844512),a(0,4.17,2.576,1.18,.071,.082,5844512);const m=-1.25;for(let p=0;p<3;p++)a(m,.058+p*.098,3.49-p*.254,2.26,.144+p*.092,.514,10918017);for(const p of[-1,1])a(m+p*.932,1.425,3.193,.146,2.43,.149,5844512),a(m+p*.693,2.396,3.197,.756,.112,.126,8605746,-p*.72);a(m,2.632,3.17,2.32,.172,.172,5844512),a(m,2.92,2.95,2.61,.134,1.48,2967638,0,.348);for(const p of[-1,1])a(m+.69*p,1.436,2.37,.13,2.3,.45,5844512),a(1.12+p*.905,1.8,2.38,.14,1.64,.43,5844512),a(1.12,1.8+p*.75,2.38,1.942,.136,.51,5844512),a(1.12+p*.288,1.8,2.39,.054,1.42,.145,8605746),a(1.12,1.8+p*.222,2.39,1.822,.056,.145,8605746);a(m,2.534,2.37,1.49,.146,.43,5844512),a(m,.17,2.53,1.46,.33,.53,8605746);for(const p of[-.065,2.318])for(let x=0;x<8;x++)a(p,1.177+.18*x,2.543,.375,.169,.11,1400927,-.029);a(1.115,.924,2.667,2.25,.305,.494,8605746),h(1.12,1.158,2.822,31);for(const p of[-2.534,2.54]){h(p,.344,2.924,17);for(let x=0;x<14;x++){const d=p+.167*Math.sin(x*4.71);t(u,d-8,2.37+x*.184,27.575,.19,.169,.114,x%2?5731364:2774566),x%3===0&&t(u,d-8,2.42+x*.184,27.703,.097,.079,.093,15960461)}}for(let p=0;p<14;p++)a(1.74,3.436+p*.212,-.71,.784,.207,.832,p%2?10254180:8873559);a(1.74,6.405,-.71,.954,.226,.996,4799288)}function rx(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.lineCap="round";let e=942;const n=()=>(e=e*16807%2147483647)/2147483647;function r(s,o,a,c,l){const u=Math.sin(a)*c,h=-Math.cos(a)*c;if(t.strokeStyle=l===0?"#ecffee":l===1?"#b6d5bf":"#789784",t.lineWidth=[2.4,5,8,12][l],t.beginPath(),t.moveTo(s,o),t.lineTo(s+u,o+h),t.stroke(),!l)return;const f=l===3?34:l===2?19:11;for(let m=0;m<f;m++){const p=(m+n())/f,x=a+(m%2?1:-1)*(.38+.75*n())*(1-.32*p);r(s+u*p,o+h*p,x,c*(.34+n()*.18)*(1-.74*p),l-1)}}return r(192,506,0,488,3),new hc(i)}function sx(i,t){const e=rx(),n=new Vf({map:e,alphaTest:.3,side:2,alphaToCoverage:!0,vertexColors:!0}),s=matchMedia("(pointer:coarse)").matches?54:84,o=new ee,a=[],c=[],l=[],u=[];for(let p=0;p<=3;p++){const x=p/3;for(let d=-1;d<=1;d++){a.push(d*.53,.14*Math.sin(x*Math.PI)-.135*Math.abs(d)-.19*x,x);const g=.49+.51*x-.1*Math.abs(d);c.push(g,g,g),l.push(d*.5+.5,x);const _=p*3+d+1;p&&d>-1&&u.push(_-4,_-1,_,_-4,_,_-3)}}o.setAttribute("position",new qt(a,3)),o.setAttribute("uv",new qt(l,2)),o.setAttribute("color",new qt(c,3)),o.setIndex(u),o.computeVertexNormals();const h=new Map;for(const p of t){const x=Math.floor(p.x/32)+","+Math.floor(p.z/32);h.has(x)||h.set(x,[]),h.get(x).push(p)}const f=new fe,m=new Pt;for(const p of h.values()){const x=new bi(o,n,p.length*s);let d=0;for(const{x:g,y:_,z:M,h:v,snow:E,phase:A}of p){const C=.205+.083*A;for(let S=0;S<s;S++){const T=S/s,B=S*2.4+A*21,R=C*v*(1-.89*T)*(.9+.17*Math.sin(B*7));f.position.set(g,_+v*(.22+.77*T),M),f.rotation.set(.22-.88*T+.24*Math.sin(B*2),B,.16*Math.cos(B),"YXZ"),f.scale.set(R*1.21,R*1.35,R),f.updateMatrix(),x.setMatrixAt(d,f.matrix),m.set(E&&Math.sin(B*12)>-.44?15135999:1323827),E||m.lerp(new Pt(4551781),T*T*.73),x.setColorAt(d++,m.multiplyScalar(.84+A*.42+.18*Math.cos(B)))}}x.castShadow=x.receiveShadow=!0,i.add(x)}}function _o(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ee;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m])}if(t){let m;if(e)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const m=i[f].index;for(let p=0;p<m.count;++p)h.push(m.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Ju(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const m=[];for(let x=0;x<o[u].length;++x)m.push(o[u][x][f]);const p=Ju(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Ju(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new De(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,m=u.count;f<m;f++)for(let p=0;p<e;p++){const x=u.getComponent(f,p);a.setComponent(f+h,p,x)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function ox(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),r=i.getAttribute("position"),s=n?n.count:r.count;let o=0;const a=Object.keys(i.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,M=a.length;_<M;_++){const v=a[_],E=i.attributes[v];c[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);const A=i.morphAttributes[v];A&&(l[v]||(l[v]=[]),A.forEach((C,S)=>{const T=new C.array.constructor(C.count*C.itemSize);l[v][S]=new C.constructor(T,C.itemSize,C.normalized)}))}const m=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),d=m*x;for(let _=0;_<s;_++){const M=n?n.getX(_):_;let v="";for(let E=0,A=a.length;E<A;E++){const C=a[E],S=i.getAttribute(C),T=S.itemSize;for(let B=0;B<T;B++)v+=`${~~(S[h[B]](M)*x+d)},`}if(v in e)u.push(e[v]);else{for(let E=0,A=a.length;E<A;E++){const C=a[E],S=i.getAttribute(C),T=i.morphAttributes[C],B=S.itemSize,R=c[C],H=l[C];for(let O=0;O<B;O++){const G=h[O],z=f[O];if(R[z](o,S[G](M)),T)for(let I=0,F=T.length;I<F;I++)H[I][z](o,T[I][G](M))}}e[v]=o,u.push(o),o++}}const g=i.clone();for(const _ in i.attributes){const M=c[_];if(g.setAttribute(_,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),_ in l)for(let v=0;v<l[_].length;v++){const E=l[_][v];g.morphAttributes[_][v]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return g.setIndex(u),g}const{sin:Te,cos:ii,abs:cn,hypot:rr,max:ur,min:Kl,PI:sr}=Math,Zt=(i,t=0,e=1)=>Kl(e,ur(t,i)),Fe=i=>i-176*Math.floor((i+88)/176);let Da=2133;const Ht=()=>(Da=Da*16807%2147483647)/2147483647,Ql=i=>-5+3*Te((i-33)*.24),eh=(i,t)=>rr((i-12)/24,t/32)-1+.044*Te(.41*i+.22*t)+.037*Te(.65*t);function Ct(i,t){i=Fe(i),t=Fe(t);const e=eh(i,t),n=rr(i,t),r=Te(i*.19+t*.09)+.65*ii(t*.27)+.32*Te(.56*i-.33*t),s=Zt((t-27)/16)*Zt((i+23)/16)*Zt((19-i)/17);let o=Kl(2.2+r*.7,e*10)+s*3.2+ur(0,-t-33)*.36+ur(0,n-57)*.23;o+=Zt((i-39)/10)*1.4*Te(.32*t+.09*i),o+=Zt((-i-24)/16)*1.8*ii(.28*i+.17*t);const a=Zt((rr(i+8,t-25)-5)/4),c=ur(o*a+1.95*(1-a),Kl(.85,e*8)),l=he.smoothstep(ur(cn(i),cn(t)),70,88);if(!l)return c;const u=i*sr/88,h=t*sr/88;return c*(1-l)+l*(6+1.6*Te(4*u+3*h)+1.1*ii(6*h-u)+.55*Te(8*u-7*h))}const Ze=(i,t)=>t<-33+4*Te(i*.17)?3:i>39+3*Te(t*.21)?2:i<-25+3*ii(t*.19)?1:0,jn=[["Amber Fields",0,42,0],["Emerald Jungle",-44,16,.5],["Sunstone Desert",54,21,-.18],["Frostpeak",5,-42,3.03],["Glasswater Lake",12,10,0],["Cottage porch",-9.25,29.72,0]];function ax(i,t,e){if(e<.43)return e<-.9?1608597:14929812;const n=Ze(i,t);return n?[0,5608263,15314016,14939647][n]:t>21&&cn(i-Ql(t))<1.22+.25*Te(2*t)?14394460:Te(.38*i+.3*t)+Te(t*.8-i*.16)>.5?11713860:9549369}const Ln=[];jn.push(["Horizon Pass",81,0,sr/2]);function lx(i,t){const e=[],n=k=>ex(new Ee({vertexColors:!0,roughness:1,side:2}),k,t),r=n("props"),s=new Map,o=new dn,a=new yn(1,2),c=new li(1),l=new ye(.58,1,1,12).toNonIndexed(),u=a.attributes.position;for(let k=0;k<u.count;k++){const j=u.getX(k),Y=u.getY(k),U=u.getZ(k),w=1+.105*Te(4*j+Y)*ii(3*U-Y)+.05*ii(Y*7+U);u.setXYZ(k,j*w,Y*w,U*w)}function h(k,j,Y,U,w,D,X,ot,ht=0,pt=0,J=0){const nt=k.index?k.toNonIndexed():k.clone();nt.deleteAttribute("uv"),nt.scale(w,D,X).rotateX(ht).rotateZ(J).rotateY(pt).translate(j,Y,U);const Z=new Pt(ot),it=new Float32Array(nt.attributes.position.count*3);for(let lt=0;lt<it.length;lt+=3)Z.toArray(it,lt);nt.setAttribute("color",new De(it,3));const st=Math.floor(j/24)+","+Math.floor(U/24);s.has(st)||s.set(st,[]),s.get(st).push(nt)}const f=(...k)=>h(o,...k),m=(...k)=>h(a,...k),p=[],x=[],d=new Pt;function g(k,j,Y,U,w=1){p.push(...k,...j,...Y),d.set(U).multiplyScalar(w);for(let D=0;D<3;D++)x.push(d.r,d.g,d.b)}const _=new In(176,176,264,264).rotateX(-sr/2),M=_.attributes.position;for(let k=0;k<M.count;k++)M.setY(k,Ct(M.getX(k),M.getZ(k)));K1(_),_.computeVertexNormals(),_.setAttribute("color",new De(new Float32Array(M.count*3).fill(1),3));const v=F(_,n("terrain")),E=[v.clone(),v.clone(),v.clone()];E.forEach(k=>{k.castShadow=!1,i.add(k)});for(let k=0;k<30976*2;k++)Ht();for(let k=0;k<51;k++){const j=k*2.4,Y=84+Ht()*38,U=Te(j)*Y,w=ii(j)*Y,D=15+Ht()*26+(w<-55?9:0),X=20+Ht()*24;let ot;const ht=Array.from({length:17},()=>.64+Ht()*.52);for(let pt=0;pt<6;pt++){const J=ht.map((nt,Z)=>{const it=Z*2*sr/17,st=pt/5,lt=X*nt*(1-st)**1.37,P=U+ii(it)*lt+13*st*Te(j*8),xt=w+Te(it)*lt,gt=ur(1,73/rr(P,xt));return[P*gt,D*st+(pt&&pt<5?Ht()*11-6:2*Te(j*7)*st),xt*gt]});if(ot)for(let nt=0;nt<17;nt++){const Z=(nt+1)%17;for(const it of[[ot[nt],J[nt],ot[Z]],[ot[Z],J[nt],J[Z]]]){let lt=function(y,N){const K=(y[0]+N[0])*.5,ft=(y[1]+N[1])*.5,at=(y[2]+N[2])*.5;return[K,ft+2.14*Te(K*4.3+at*.81+ft)*ii(at*1.35),at]};var tt=lt;const st=U>50&&w>-45?11689790:5728121;Ht();const[P,xt,gt]=it,Mt=lt(P,xt),V=lt(xt,gt),b=lt(gt,P);for(const y of[[P,Mt,b],[xt,V,Mt],[gt,b,V],[Mt,V,b]])g(...y,st)}}ot=J}}const A=new ee;A.setAttribute("position",new qt(p,3)),A.setAttribute("color",new qt(x,3)),p.length=x.length=0;const C=ox(A);C.computeVertexNormals();const S=F(C,n("cliff"));S.castShadow=!1;const T=new ye(.055,1,1,10).toNonIndexed();function B(k,j,Y,U,w){if(w&&cn(k-6)<3.6&&Y>-42&&Y<-30){for(let D=0;D<8;D++)Ht();return}h(T,k,j+.446*U,Y,U*.024,U*1.07,U*.024,5453349),e.push({x:k,y:j,z:Y,h:U,snow:w,phase:Ht()});for(let D=1;D<(w?8:4);D++)Ht();Ln.push([k,Y,U*.04])}const R=new ee,H=[];for(let k=0;k<12;k++){const j=k/12,Y=(k+1)/12,U=(w,D)=>[D*.34*ur(0,Te(sr*(.09+.86*w)))**.64,.53*Te(w*sr)-w*.45-cn(D)*.21,w*2];for(const w of[-1,1]){const D=U(j,0),X=U(Y,0),ot=U(j+.077,w),ht=U(Y+.046,w);H.push(...D,...ot,...X,...X,...ot,...ht)}}R.setAttribute("position",new qt(H,3)),R.computeVertexNormals();const O=new dc(.5,1,4,12).toNonIndexed();function G(k,j,Y,U){h(l,k,j+U*.46,Y,.25,U*1.11,.25,6636594,0,0,.09);for(let w=0;w<10;w++){const D=w*2.4;h(R,k-U*.09,j+U,Y,2.14,1.74,1.92,w%2?1344330:6991673,Ht()-.54,D)}Ln.push([k,Y,.22])}for(let k=0;k<1100;k++){const j=Ht()*144-72,Y=Ht()*144-72,U=Ct(j,Y),w=Ze(j,Y);if(!(U<.55||!w&&Y>17&&j>-15&&j<17&&Y<48||jn.some(([,D,X])=>rr(j-D,Y-X)<3)))if(w===2){if(Ht()<.72)continue;const D=1+Ht()*3;h(O,j,U+D*.43,Y,.47,D*.59,.47,4228178);for(const X of[-1,1]){const ot=U+D*(.32+Ht()*.25);h(O,j+X*.26,ot,Y,.24,.35,.23,3568964,0,0,X*1.42),h(O,j+X*.51,ot+.29,Y,.255,.42,.255,5345360)}}else w===1?G(j,U,Y,4+Ht()*7):Ht()<.72&&B(j,U-.22,Y,3+Ht()*9,w===3)}for(const[k,j,Y]of[[-9,34,12],[-12,33,9],[-13,27,13],[-3,21,8],[-5,19,11],[10,35,11],[13,36,8],[6,33,6]])B(k,Ct(k,j)-.3,j,Y);for(let k=0;k<680;k++){const j=Ht()*6.28,Y=.89+Ht()*.24,U=k<210?12+24*Y*ii(j):Ht()*136-68,w=k<210?32*Y*Te(j):Ht()*136-68,D=Ct(U,w);if(D<-1.1||w>21&&cn(U-Ql(w))<2||rr(U+8,w-25)<6)continue;const X=Ze(U,w),ot=.15+Ht()**3*(X===2?4:1.55),ht=X===2?12149814:X===3?12243933:Ht()<.5?6780025:8950154,pt=Ht()*.4,J=Ht();jn.some(([,nt,Z])=>rr(U-nt,w-Z)<ot+3)||(m(U,D,w,ot,ot*(X===2?2:.78),ot*.83,ht,pt,J),ot>1&&Ln.push([U,w,ot*(X===2?1.04:.84)]))}ix(f,h);for(let k=0;k<8;k++){const j=-1.65+.24*k,Y=29+k*.99,U=Ct(j,Y);if(f(j,U+.47,Y,.15,1.23,.15,7356710,0,0,.07*Te(k)),k<7)for(const w of[.39,.81])f(j+.12,(U+Ct(j+.24,Y+.99))/2+w,Y+.49,.12,.12,1.12,9851948,Math.atan(U-Ct(j+.24,Y+.99)),.24)}const z=_o(Array.from({length:7},(k,j)=>new li(1).scale(.395,.22,.58).rotateX(-.34).translate(0,.18,.55).rotateY(j*sr*2/7)));for(let k=0;k<22500;k++){const j=k<7800,Y=j?Ht()*22-11:Ht()*124-62,U=j?28+Ht()*18:Ht()*116-58,w=Ct(Y,U),D=Ze(Y,U);if(w<.42||D>=2||rr(Y+8,U-25)<4)continue;if(U>21&&cn(Y-Ql(U))<1.25){Ht()<.09&&m(Y,w,U,.09,.048,.075,11237702);continue}const X=.12+Ht()*.38,ot=[6447929,10262590,12225852,3428934][k%4];for(let ht=-1;ht<=1;ht++){const pt=Y+ht*.086;g([pt-.025,w-.08,U],[pt+ht*.16,w+X*Ht()+.09,U-.06],[pt+.025,w-.08,U],ot)}if(Ht()<.055){const ht=[14979360,16772034,14235425,8936341][Math.floor(Ht()*4)];for(let pt=0;pt<3;pt++){const J=Y+Ht()*.45,nt=X+Ht()*.24;g([J-.018,w,U],[J,w+nt,U+.12],[J+.018,w,U],4747299),h(z,J,w+nt,U+.12,.083,.083,.083,ht,.4,pt),h(c,J,w+nt+.014,U+.12,.034,.032,.034,16758831)}}}for(let k=0;k<540;k++){const j=Ht()*44-10,Y=Ht()*58-29,U=Ct(j,Y);if(U>-1.5)continue;const w=.18+Ht()**3*1.25;m(j,U,Y,w,w*.82,w*.7,4614249,.1,Ht());for(let D=0;D<6;D++){const X=j+Ht()*1.6-.8,ot=.4+Ht()*1.6;g([X-.09,U-.18,Y],[X+Te(D)*.34,U+ot,Y+.1],[X+.09,U-.18,Y],D%2?3839828:8698434)}}for(let k=0;k<480;k++){const j=-30-Ht()*34,Y=Ht()*87-32,U=Ct(j,Y);for(let w=0;w<7;w++){const D=w*2.4,X=.35+Ht()*.76;h(c,j+Te(D)*X*.61,U+X*.43,Y+ii(D)*X*.61,.27,.1,X,w%2?1275460:6338606,-.64,D)}}const I=new ee;I.setAttribute("position",new qt(p,3)),I.setAttribute("color",new qt(x,3));function F(k,j=r){k.attributes.normal||k.computeVertexNormals();const Y=new jt(k,j);return Y.castShadow=Y.receiveShadow=!0,i.add(Y),Y}F(I);const Q=i.children.length,W=Da;for(let k=0;k<440;k++){const j=Ht()*169-84.5,Y=(72+Ht()*12.5)*(Ht()<.5?-1:1),U=k%2?j:Y,w=k%2?Y:j,D=Ct(U,w),X=Ze(U,w);cn(U)>72&&cn(w)<3.5||(X===2?h(O,U,D+.94,w,.42,1.35,.42,4419667):X===1&&k%3===0?G(U,D,w,4+Ht()*4):Ht()<.73?B(U,D-.2,w,3+Ht()*5,X===3):h(c,U,D+.17,w,.7,.9,.51,6905944))}Da=W,sx(i,e);for(const k of s.values())F(_o(k));const $=i.children.slice(Q).map(k=>{k.isInstancedMesh?k.computeBoundingSphere():k.geometry.computeBoundingSphere();const{center:j}=k.isInstancedMesh?k.boundingSphere:k.geometry.boundingSphere;return{m:k,x:j.x,z:j.z}});return k=>{const{x:j,z:Y}=k,U=ur(cn(j),cn(Y)),w=he.smoothstep(U,46,83),D=176*Math.sign(j),X=176*Math.sign(Y),[ot,ht,pt]=E;ot.visible=cn(j)>32,ht.visible=cn(Y)>32,pt.visible=ot.visible&&ht.visible,ot.position.x=D,ht.position.z=X,pt.position.set(D,0,X),S.position.set(j*w,0,Y*w);for(const J of $){const nt=J.x-j,Z=J.z-Y;J.m.position.set(cn(j)>54?Fe(nt)-nt:0,0,cn(Y)>54?Fe(Z)-Z:0)}return w}}const{sin:or,cos:na,atan2:Ku,hypot:cx}=Math;function pr(i,t,e,n){return(.028+.045*n)*(or(i*2+e)+or(t*2.6+e*1.4)+.3*or(t*5+i*3-e))}const ws=Array.from({length:8},()=>new q(0,0,-50));let ux=0;function yi(i,t,e,n=1){const r=ws[ux++%ws.length];r.set(i,t,e),r.splashScale=n}function fx(){const i=[],t=[];function e(r,s,o,a){i.push(...r,...s,...o);for(let c=0;c<3;c++)t.push(a,a,a)}for(const r of[-1,1]){const s=[r*.67,.36,0],o=[r*.36,-.048,0],a=[0,.55,0];for(const c of[-1,1]){const l=[0,.195,.235*c],u=[0,-.046,.135*c],h=[r*.32,.115,0];e(s,l,o,r===c?.95:.78),e(l,o,u,.66),e(a,h,[0,.11,.106*c],r>0?1:.72),e(h,o,s,.46)}}const n=new ee;return n.setAttribute("position",new qt(i,3)),n.setAttribute("color",new qt(t,3)),n.computeVertexNormals(),n}function hx(i,t){const e=document.querySelector("#toast"),n=[],r=[],s=fx(),o=new yn(.105,1),a=new Ee({color:5852231}),c=[16774874,16742750,16766049,8774399,16172529].map(O=>new Ee({color:O,vertexColors:!0,side:2}));let l=0,u=0,h=0,f;const m=t.position;let p,x=0;function d({x:O,z:G,dx:z,dz:I,angle:F,color:Q,born:W}){const $=c[Q].clone();$.transparent=!0;const tt=new jt(s,$);tt.position.set(O,0,G),tt.rotation.order="YXZ",tt.rotation.y=F,i.add(tt),n.push({boat:tt,dx:z,dz:I,born:W,color:Q})}function g(){p.trail.boats=n.map(({boat:O,dx:G,dz:z,born:I,color:F})=>({x:O.position.x,z:O.position.z,angle:O.rotation.y,dx:G,dz:z,born:I,color:F})),p.save()}function _(O){p=O;for(const G of p.trail.boats)Date.now()-G.born<75e3&&d(G);n.length!==p.trail.boats.length&&g(),addEventListener("pagehide",()=>{n.length&&g()})}function M(O){if(m.y<.12||O.y>.36)return null;const G=Ku(O.x,O.z),z=or(G),I=na(G),F=Q=>Ct(m.x+z*Q,m.z+I*Q)<-.55;for(let Q=Math.max(2.4,m.y*1.45);Q<=10;Q+=.4){if(!F(Q)||!F(Q+.7))continue;const W=Q+.7;if(Math.abs(Math.atan2(m.y,W)+Math.asin(O.y))>t.fov*.0085)return null;for(let $=.4;$<W;$+=.4)if(Ct(m.x+z*$,m.z+I*$)>m.y*(1-$/W)-.09)return null;return W}return null}const v=new q;function E(){return M(t.getWorldDirection(v))!==null}function A(O){clearTimeout(f),e.textContent=O,f=setTimeout(()=>e.textContent="",2400)}function C(O,G,z=.49){if(m.y<.12||document.querySelector("#boat").hidden)return;t.updateMatrixWorld();const I=new qf;I.setFromCamera(G||new bt,t);const F=I.ray.direction,Q=Ku(F.x,F.z),W=or(Q),$=na(Q);let tt=G&&F.y<0?-m.y/F.y*cx(F.x,F.z):Math.max(2.4,m.y*1.45);if(G&&(F.y>=0||tt>12)||G&&!(U=>Ct(m.x+W*U,m.z+$*U)<-.55)(tt)||!G&&(tt=M(F),tt===null))return;const j=m.x+W*tt,Y=m.z+$*tt;if(O==="boat"){if(n.length>=16){A("Wait for a boat to dissolve");return}d({x:j,z:Y,dx:W,dz:$,angle:Q,color:h++%c.length,born:Date.now()}),g(),yi(j,Y,l),A("Paper boat launched")}else{const U=new jt(o,a);U.scale.y=.39,U.position.copy(m),U.position.y-=.15;const w=10+z*9,D=tt/w;r.push({stone:U,dx:W,dz:$,speed:w,vy:4.9*D-U.position.y/D,count:0}),i.add(U),r.length>5&&i.remove(r.shift().stone)}}document.querySelector("#boat").onclick=()=>C("boat");const S=document.querySelector("#skip");let T=null;function B(O){T||S.hidden||!E()||(T={id:O,at:performance.now()})}function R(O,G=!1){if(T?.id!==O)return;const z=performance.now()-T.at;T=null,S.style.background="",G||C("stone",null,z<210?.49:Zt(z/1200))}S.onpointerdown=O=>{S.setPointerCapture(O.pointerId),B(O.pointerId)},S.onpointerup=O=>R(O.pointerId),S.onlostpointercapture=O=>R(O.pointerId,!0),S.onclick=O=>{O.detail===0&&C("stone")},addEventListener("blur",()=>{T&&R(T.id,!0)}),addEventListener("keyup",O=>{O.code==="KeyK"&&R("keyboard")}),addEventListener("keydown",O=>{O.repeat||(O.code==="KeyB"&&C("boat"),O.code==="KeyK"&&B("keyboard"))});function H(O,G,z){if(l=O,u=z,T){const Q=Zt((performance.now()-T.at)/1200)*100;S.style.background="linear-gradient(90deg,#99702b "+Q+"%,#102433ee "+Q+"%)"}const I=Date.now();let F=!1;for(let Q=n.length-1;Q>=0;Q--){const{boat:W,dx:$,dz:tt,born:k,color:j}=n[Q],Y=W.position,U=Math.max(0,(I-k)/1e3),w=Zt((U-18)/45),D=Zt((U-61)/14);if(D>=1){yi(Y.x,Y.z,l),i.remove(W),W.material.dispose(),n.splice(Q,1),F=!0;continue}W.material.color.copy(c[j].color).multiplyScalar(1-.58*w),W.material.opacity=1-D,W.scale.set(1-D*.62,1-w*.74,.98-D*.4);const X=.82*Math.exp(-U*.51)+.12,ot=Y.x+G*($*X+u*.24+.08*or(l*.51+Y.z)),ht=Y.z+G*(tt*X-u*.21+.07*na(l*.72+Y.x));Ct(ot,ht)<-.34&&(Y.x=ot,Y.z=ht),Y.y=pr(Y.x,Y.z,l,u)+.022-.085*D,W.rotation.y+=G*(.08*or(l*.79+Q)+.032),W.rotation.x=.095*or(l*1.7+Y.z)+w*.21,W.rotation.z=.11*na(l*1.8+Y.x)+D*.37}(F||n.length&&I>x)&&(g(),x=I+1e4);for(let Q=r.length-1;Q>=0;Q--){const W=r[Q],$=W.stone.position;let tt=!1;const k=Math.ceil(G/.012);for(let j=0;j<k&&!tt;j++){const Y=G/k;$.x+=W.dx*W.speed*Y,$.z+=W.dz*W.speed*Y,$.y+=W.vy*Y-4.9*Y*Y,W.vy-=9.8*Y,W.stone.rotation.z+=Y*13;const U=pr($.x,$.z,l,u);if(Ct($.x,$.z)>$.y){tt=!0;break}$.y<=U&&W.vy<0&&(yi($.x,$.z,l),W.count++,$.y=U+.036,W.speed*=.855,W.vy=2.95*Math.pow(.8,W.count-1),tt=W.speed<5.3,A(W.count+(W.count===1?" skip":" skips")+(tt?" · sunk":"")),W.count===5&&p.score("skip"))}tt&&(i.remove(W.stone),r.splice(Q,1))}}return{restore:_,update:H,available:E,message:A,tap:(O,G)=>C("boat",new bt(O/innerWidth*2-1,1-G/innerHeight*2))}}const{sin:rn,cos:kn,hypot:nh,abs:Qu}=Math,os=(i,t)=>Ct(i,t)-re(i,t),dx=()=>new q;function px(i,t,e){const n=new fe,r=dx().set(0,1,0);function s(v,E,A){const C=new bi(v,new Vf({color:E}),A);return C.count=0,C.frustumCulled=!1,i.add(C),C}const o={value:1};function a(v){return new $e({transparent:!0,depthWrite:!1,side:v?2:0,uniforms:{light:o},defines:v?{SHEET:1}:{},vertexShader:`
    varying vec3 eye,n;
    varying float edge;
    void main(){
     vec3 p=position;
     #ifdef SHEET
      edge=uv.y;
     #else
      p=(instanceMatrix*vec4(p,1.)).xyz;
      mat3 basis=mat3(instanceMatrix);
      n=normalMatrix*basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2])));
      edge=0.;
     #endif
     vec4 v=modelViewMatrix*vec4(p,1.);
     eye=-v.xyz;
     gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    uniform float light;
    varying vec3 eye,n;
    varying float edge;
    void main(){
     #ifdef SHEET
      vec3 N=normalize(cross(dFdx(eye),dFdy(eye)));
     #else
      vec3 N=normalize(n);
     #endif
     vec3 V=normalize(eye);
     float rim=pow(1.-min(1.,abs(dot(V,N))),1.7);
     float shine=pow(max(0.,dot(reflect(-V,N),normalize(vec3(-.4,.85,.3)))),10.);
     float crest=smoothstep(.76,1.,edge);
     vec3 col=mix(vec3(.10,.49,.54),vec3(.86,.99,1.),min(1.,.34+.74*rim+.62*crest));
     gl_FragColor=vec4((col+shine)*light,min(.9,.24+.53*rim+.35*crest+shine)*smoothstep(.1,.38,length(eye)));
     #include <colorspace_fragment>
    }`})}const c=new bi(new He(1,10,7),a(!1),ws.length*28),l=80,u=a(!0),h=new In(1,1,l,1),f=ws.map(()=>{const v=new jt(h.clone(),u);return v.frustumCulled=!1,v.renderOrder=2,i.add(v),v});c.frustumCulled=!1,c.renderOrder=3,i.add(c);const m=s(new yn(1,1),8557998,100),p=[];let x=0,d=1,g=t.x,_=t.z,M=!1;return(v,E,A,C,S=1)=>{o.value=S;const T=t.x-g,B=t.z-_,R=nh(T,B);g=t.x,_=t.z;const H=os(g,_),O=!C&&H<-.04&&t.y>=-.1&&t.y<1.8&&!re(g,_);if(R>2?x=0:O&&!M&&yi(g+T*2,_+B*2,v),M=O,R>.001&&R<2&&(x+=R,x>(M?1.45:.72))){if(x=0,d*=-1,M)yi(g+T/R*.84,_+B/R*.84,v,.57);else if(!C&&H>.3&&Qu(t.y-H-1.72)<.17&&(Ze(g,_)===3||A===4)){const G=Math.atan2(T,B);p.push({x:g+.119*d*kn(G),z:_-.119*d*rn(G),a:G,t:v}),p.length>50&&p.shift(),e("tracks")}}m.count=0;for(const G of p){const z=Zt((G.t+42-v)/8);if(z)for(const I of[-1,1]){const F=G.x+.086*I*rn(G.a),Q=G.z+.086*I*kn(G.a);n.position.set(g+Fe(F-g),os(F,Q)+.023,_+Fe(Q-_)),n.quaternion.setFromUnitVectors(r,r.clone().set(os(F-.1,Q)-os(F+.1,Q),.2,os(F,Q-.1)-os(F,Q+.1)).normalize()),n.rotateY(G.a),n.scale.set(I>0?.094:.077,.019,I>0?.129:.072).multiplyScalar(z),n.updateMatrix(),m.setMatrixAt(m.count++,n.matrix)}}m.instanceMatrix.needsUpdate=!0,c.count=0;for(const[G,z]of ws.entries()){const I=z.splashScale??1,F=(v-z.z)/Math.sqrt(I),Q=f[G];Q.visible=F>0&&F<.34;const W=z.x+z.y+z.z;if(Q.visible){const $=Q.geometry.attributes.position,tt=Math.sin(Math.PI*F/.34);for(let k=0;k<=l;k++){const j=k*2*Math.PI/l,Y=.075+.049*rn(j*7+W)+.034*kn(j*11-W)+.027*rn(j*17+W);for(let U=0;U<2;U++){const w=I*(.046+F*1.13+(U?0:tt*Y*.53)+.022*tt*rn(5*j+W)),D=z.x+w*kn(j),X=z.y+w*rn(j);$.setXYZ(k+U*(l+1),D,pr(D,X,v,E)+I*(U?-.055:tt*Y-.025),X)}}$.needsUpdate=!0}if(!(F<0||F>.72))for(let $=0;$<28;$++){const tt=$*2.4+W,k=1.05+.55*kn($*5+W),j=.045+F*k,Y=2.25+.95*rn($*11+W),U=Y*F-4.9*F*F;if(U<=0)continue;const w=z.x+j*I*kn(tt),D=z.y+j*I*rn(tt);n.position.set(w,pr(w,D,v,E)+U*I,D);const X=(.006+.011*kn($*7+W)**2)*Zt(U*22)*I;n.rotation.set(0,-tt,-Math.atan2(k,Y-9.8*F),"YXZ"),n.scale.set(X,X*(1+.42*Qu(Y-9.8*F)),X),n.updateMatrix(),c.setMatrixAt(c.count++,n.matrix)}}c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0}}function mx(i,t){const e=new ee,n=[],r=[];function s(f,m,p,x){n.push(...f,...m,...p);const d=new Pt(x);for(let g=0;g<3;g++)r.push(d.r,d.g,d.b)}let o;for(const[f,m,p]of[[-.36,.027,.018],[-.22,.088,.06],[.02,.145,.098],[.21,.112,.074],[.34,.02,.012]]){const x=Array.from({length:10},(d,g)=>[f,m*kn(g*.62832),p*rn(g*.62832)]);if(o)for(let d=0;d<10;d++){const g=(d+1)%10,_=[4675684,10004393,15245972,16777183,16777215][Math.min(d,9-d)];s(o[d],o[g],x[d],_),s(o[g],x[g],x[d],_)}o=x}for(const f of[-1,1]){s([-.31,.033*f,0],[-.55,.156*f,0],[-.458,0,0],15307090),s([-.31,.033*f,0],[-.458,0,0],[-.31,0,0],16761190),s([.1,-.02,.095*f],[-.061,-.086,.173*f],[.014,-.047,.084*f],15044666);for(let m=0;m<8;m++){const p=x=>[.208+.024*kn(x*.7854),.032+.024*rn(x*.7854),.078*f];s([.208,.032,.085*f],p(m),p(m+1),1512234)}}s([.05,.126,0],[-.15,.226,0],[-.19,.076,0],6449016),e.setAttribute("position",new qt(n,3)),e.setAttribute("color",new qt(r,3)),e.computeVertexNormals();const a={value:0},c=new Ee({side:2,vertexColors:!0,flatShading:!0});c.onBeforeCompile=f=>{f.uniforms.swimTime=a,f.vertexShader=`uniform float swimTime;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  transformed.z+=.135*pow(max(0.,.2-position.x),1.6)*sin(swimTime*12.+position.x*7.+float(gl_InstanceID));`)};const l=new bi(e,c,48),u=new fe;i.add(l),l.frustumCulled=!1;const h=Array.from({length:48},(f,m)=>(l.setColorAt(m,new Pt([16765600,10674139,16759671,13155327][m%4])),{a:m*2.39,r:4+8*rn(m*9)**2,offset:0}));return(f,m)=>{a.value=f,h.forEach((p,x)=>{let{a:d,r:g}=p;const _=-1.37-3.34*rn(x*6.68)**2+.17*rn(f*2+x),M=nh(12+g*rn(d)-t.position.x,1+g*kn(d)-t.position.z,_-t.position.y),v=Zt((3.7-M)/2);p.offset=he.damp(p.offset,v,6,m),p.a+=m*(.19+p.offset*.54),d=p.a,g+=p.offset*(x%2?1:-1);const E=12+g*rn(d),A=1+g*kn(d);u.position.set(E,Math.max(_,Ct(E,A)+.42),A),u.rotation.set(0,d,.11*kn(f*2+x),"YXZ"),u.scale.setScalar(.81+.41*rn(x*42)**2),u.updateMatrix(),l.setMatrixAt(x,u.matrix)}),l.instanceMatrix.needsUpdate=!0}}function gx(i,t){const e=new bt,n=new $n(1,1,{samples:t?0:2});n.texture.colorSpace=Rn,n.depthTexture=new Rs(1,1);const r=new cc,s=new Ya(-1,1,1,-1,0,1),o={paint:{value:n.texture},depthMap:{value:n.depthTexture},paper:{value:ja()},size:{value:e}};o.dream={value:new q};const a=new $e({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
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
 }`});return r.add(new jt(new In(2,2),a)),{tint(c,l,u){o.dream.value.set(c,l,u?1:0)},begin(){i.getDrawingBufferSize(e),(n.width!==e.x||n.height!==e.y)&&n.setSize(e.x,e.y),i.setRenderTarget(n)},finish(){i.setRenderTarget(null),i.render(r,s)}}}const ih={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const rh=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e?.length&&e.forEach(r=>{const s=rh(r);n.appendChild(s)}),n},xx=(i,t={})=>{const n={...ih,...t};return rh(["svg",n,i])};const _x=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const tf=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const vx=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const Mx=i=>{const t=vx(i);return t.charAt(0).toUpperCase()+t.slice(1)};const yx=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),ef=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],nf=(i,{nameAttr:t,icons:e,attrs:n})=>{const r=i.getAttribute(t);if(r==null)return;const s=Mx(r),o=e[s];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=yx(i),c=tf(a)||tf(n)?{}:{"aria-hidden":"true"},l={...ih,"data-lucide":r,...c,...n,...a},u=ef(a),h=ef(n),f=_x("lucide",`lucide-${r}`,...u,...h);f&&Object.assign(l,{class:f});const m=xx(o,l);return i.parentNode?.replaceChild(m,i)};const Sx=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];const bx=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const wx=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const Ex=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];const Tx=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];const Ax=[["path",{d:"M7.001 15.085A1.5 1.5 0 0 1 9 16.5"}],["circle",{cx:"18.5",cy:"8.5",r:"3.5"}],["circle",{cx:"7.5",cy:"16.5",r:"5.5"}],["circle",{cx:"7.5",cy:"4.5",r:"2.5"}]];const Cx=[["path",{d:"M20 6 9 17l-5-5"}]];const Rx=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const Px=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const Dx=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];const Lx=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];const Ix=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const Fx=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];const Ux=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];const Nx=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const Ox=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];const Bx=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];const zx=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];const kx=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const Gx=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const Vx=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const Hx=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Wx=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Xx=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];const qx=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Yx=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];const Zx=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];const $x=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const jx=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];const Jx=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Kx=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Qx=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const t_=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const e_=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];const Mc=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(o=>nf(o,{nameAttr:t,icons:i,attrs:e})),r&&Array.from(n.querySelectorAll("template")).forEach(a=>Mc({icons:i,nameAttr:t,attrs:e,root:a.content,inTemplates:r})),t==="data-lucide"){const o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>nf(a,{nameAttr:"icon-name",icons:i,attrs:e})))}},{sin:ji,cos:Ul,hypot:rf}=Math,Tr=(...i)=>new q(...i),mn=i=>document.getElementById(i),sh=(i,t)=>Ct(i,t)-re(i,t),sf=i=>Math.max(0,sh(i.x,i.z));function n_(i,t,e,n,r){const s=t.position,o=Tr(),a=Tr(),c=Tr(),l=new ve;i.add(l);const u=mn("play"),h=mn("prevAction"),f=mn("nextAction");function m(){const J=u.scrollWidth-u.clientWidth;h.disabled=u.scrollLeft<1,f.disabled=u.scrollLeft>J-1,mn("rail").classList.toggle("overflowing",J>1)}u.onscroll=m,u.addEventListener("wheel",J=>{u.scrollWidth>u.clientWidth&&Math.abs(J.deltaY)>Math.abs(J.deltaX)&&(J.preventDefault(),u.scrollLeft+=J.deltaY)},{passive:!1});for(const[J,nt]of[[h,-1],[f,1]])J.onclick=()=>u.scrollBy({left:nt*u.clientWidth*.82,behavior:"smooth"});new ResizeObserver(m).observe(u);let p="",x=0,d=0,g=!1;const _=[],M=[],v=[],E=new yn(.132,1),A=new Ee({color:15857919}),C=new Qe({color:16773080});function S(J,nt){for(let Z=0;Z<9;Z++){const it=new jt(E,C);it.position.copy(J),it.scale.setScalar(nt);const st=2.4*Z;v.push({m:it,v:Tr(ji(st)*1.2,1+ji(Z*5)*1.3,Ul(st)*1.2),size:nt,age:0}),l.add(it)}}const T={value:0},B=new $e({uniforms:{filmTime:T},transparent:!0,depthWrite:!1,vertexShader:`varying vec3 n,eye;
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
   }`}),R=new He(1,32,22);function H(){t.getWorldDirection(o),a.set(1,0,0).applyQuaternion(t.quaternion)}mn("bubbles").onclick=()=>{if(!g)return;H();const J=1+Math.floor(Math.random()**1.35*21),nt=.125+.19*Math.random(),Z=.19+Math.random()*.67,it=Math.random()-.5;for(let st=0;st<J;st++){const lt=new jt(R,B);lt.renderOrder=2,lt.position.copy(s).addScaledVector(o,1.12+Math.random()*.81).addScaledVector(a,(Math.random()-.5)*.67),lt.position.y+=.35*Math.random()-.3,lt.visible=!1,l.add(lt);const P=o.clone().multiplyScalar(.9+Math.random()*2).addScaledVector(a,it+1.5*(Math.random()-.5));P.y+=.19+.66*Math.random();const xt=J<=2&&st===0?.22+.19*Math.random():.032+nt*Math.random()**1.8;M.push({m:lt,v:P,phase:Math.random()*6.28,age:-Z*st/J,r:xt}),M.length>36&&l.remove(M.shift().m)}e("Tap a bubble to pop it")};function O(J,nt){t.updateMatrixWorld();for(const Z of M){if(!Z.m.visible||(c.copy(Z.m.position).project(t),c.z>1||c.z<0))continue;const it=innerHeight*Z.m.scale.x*t.projectionMatrix.elements[5]/(2*s.distanceTo(Z.m.position));if(rf((1+c.x)*innerWidth/2-J,(1-c.y)*innerHeight/2-nt)<Math.max(18,it+6))return S(Z.m.position,.14),l.remove(Z.m),M.splice(M.indexOf(Z),1),r("pop"),!0}return!1}mn("snowball").onclick=()=>{if(!g||mn("snowball").hidden)return;H();const J=new jt(E,A);J.position.copy(s).addScaledVector(o,.63).addScaledVector(a,.23),J.position.y-=.22;const nt=o.clone().multiplyScalar(13);nt.y+=2.65,_.push({m:J,v:nt,age:0}),l.add(J),_.length>10&&l.remove(_.shift().m)};const G=new ve;l.add(G);const z=[[0,1,0],[.94,.19,0],[0,-1.43,0],[-.94,.19,0]];for(let J=0;J<4;J++){const nt=new ee;nt.setAttribute("position",new qt([...z[J],...z[(J+1)%4],0,.11,.23],3)),G.add(new jt(nt,new Qe({side:2,color:[16757053,11806241,15882533,16773059][J]})))}function I(J,nt){const Z=new ee;Z.setAttribute("position",new De(new Float32Array(J*3),3));const it=new Wa(Z,new Mo({color:nt}));return it.frustumCulled=!1,l.add(it),it}const F=I(18,16773583),Q=I(20,16759122),W=Array.from({length:5},(J,nt)=>{const Z=new jt(new li(1),new Qe({color:nt%2?16770721:16735794}));return Z.scale.set(.26,.086,.05),l.add(Z),Z});let $=!1,tt=0,k=0,j=0,Y=0;const U=Tr(),w=Tr(),D=Tr();function X(J){$=J,G.visible=F.visible=Q.visible=J;for(const nt of W)nt.visible=J;mn("kite").lastChild.textContent=J?"Reel in":"Fly kite",J||(tt=k=j=0)}mn("higher").onclick=()=>{!$||k>=3||(k++,n(.46+k*.15),e("Kite line · "+[12,19,27,36][k]+" m"))},X(!1),mn("kite").onclick=()=>{if(g){if($){X(!1),n(Y);return}Y=t.rotation.x,H(),U.copy(o),U.y=0,U.normalize(),X(!0),n(.42)}};function ot(J){if(!$)return;tt=he.damp(tt,1,1.4,J),j=he.damp(j,k,1.4,J),j>2.85&&d>.6&&r("kite");const nt=ji(x*1.12)*(.5+d*1.1),Z=2.7+d*6+.55*ji(x*2.16)+j*7.8,it=2+tt*(8+j*2.6);G.position.copy(s).addScaledVector(U,it),G.position.x+=tt*(nt*U.z+d*1.5),G.position.z-=tt*nt*U.x,G.position.y=Math.max(sf(G.position)+2.4,s.y+1+tt*Z),G.lookAt(s),G.rotateZ(.24*nt),G.rotateX(-.15+.09*Ul(x*3));const st=F.geometry.attributes.position,lt=Q.geometry.attributes.position;w.set(.33,-.46,-.48).applyQuaternion(t.quaternion).add(s);for(let P=0;P<st.count;P++){const xt=P/(st.count-1);c.lerpVectors(w,G.position,xt),st.setXYZ(P,c.x,c.y-xt*(1-xt)*tt*(3-d*2),c.z)}D.set(0,-1.43,0).applyQuaternion(G.quaternion).add(G.position);for(let P=0;P<lt.count;P++){const xt=P/(lt.count-1),gt=.53*xt*ji(x*4-xt*6);if(c.set(D.x+xt*d*2.3+gt*U.z,D.y-xt*2.64,D.z-gt*U.x),lt.setXYZ(P,c.x,c.y,c.z),P%4===3){const Mt=W[(P-3)/4];Mt.position.copy(c),Mt.quaternion.copy(G.quaternion),Mt.rotateZ(gt)}}st.needsUpdate=lt.needsUpdate=!0}function ht(){X(!1),u.scrollLeft=0;for(const J of[_,M,v]){for(const{m:nt}of J)l.remove(nt);J.length=0}}function pt(J,nt,Z,it,st){x=J,d=Z,T.value=J,g&&!st&&ht(),g=st,mn("bubbles").hidden=!st,mn("snowball").hidden=!st||it!==4&&Ze(s.x,s.z)!==3,mn("kite").hidden=!st||it===3,mn("higher").hidden=!st||!$||k>=3||it===3;const lt=Array.from(u.children).filter(P=>!P.hidden).map(P=>P.id).join();if(u.hidden=!lt,lt!==p&&(p=lt,m()),!!st){$&&it===3&&(X(!1),e("Kite reeled in for the storm")),ot(nt);for(const P of[_,M,v])for(let xt=P.length-1;xt>=0;xt--){const gt=P[xt],{m:Mt,v:V}=gt,b=Mt.position;gt.age+=nt;const y=gt.age;let N=!1;if(P===M){if(y<0)continue;Mt.visible=!0,V.x=he.damp(V.x,d*1.9+.27*ji(J*2+gt.phase),1.2,nt),V.y=he.damp(V.y,.42+.22*ji(J+gt.phase),1.5,nt),V.z=he.damp(V.z,-d*.76,1,nt);const K=gt.r*Zt(y*5),ft=1+.029*ji(5*y+gt.phase);Mt.scale.set(K*ft,K/ft,K),N=y>6+2*Ul(gt.phase)}else V.y-=nt*9.8;b.addScaledVector(V,nt),b.x=s.x+Fe(b.x-s.x),b.z=s.z+Fe(b.z-s.z),P===v?(Mt.scale.setScalar(gt.size*Zt(1-y*2)),N=y>.5):(b.y<=sf(b)+Mt.scale.x*(P===_?.13:1)||y>9||P===_&&Ln.some(([K,ft,at])=>Math.abs(K-b.x)<at+.12&&rf(K-b.x,ft-b.z)<at+.12&&b.y<sh(K,ft)+(at>.5?at*1.2:5)))&&(b.y<.18&&(yi(b.x,b.z,J),P===_&&r("splash")),N=!0),N&&(P!==v&&!(P===_&&b.y<.18)&&S(b,P===_?.37:.12),l.remove(Mt),P.splice(xt,1))}}}return{update:pt,reset:ht,pop:O}}const{sin:Mn,cos:Es,hypot:da}=Math;function i_(i,t){const e=Math.random,n=he.smoothstep,r=new bi(new In,new $e({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 p; varying vec3 tint;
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
   }`}),12);r.visible=!1,r.frustumCulled=!1,r.renderOrder=2,i.add(r);const s=t.position,o=new q,a=new fe,c=new Pt;let l=3+e()*5,u=0,h=0,f,m,p,x,d=[];function g(){t.getWorldDirection(o);for(let _=0;_<8;_++){const M=Math.atan2(o.x,o.z)+(e()-.5)*1.1,v=5+e()*5;if(f=Fe(s.x+v*Mn(M)),m=Fe(s.z+v*Es(M)),p=Math.max(Math.max(0,Ct(f,m))+1.55,s.y-.55),!(Math.abs(p-s.y)>2.6||re(f,m)>.2||da(f+8,m-25)<6||Ln.some(([E,A,C])=>da(E-f,A-m)<C+1))){u=0,h=5+e()*4,x=e()<.5?-1:1,r.count=7+Math.floor(e()*6),d=Array.from({length:r.count},()=>({phase:e()*6.28,r:.38+e()*.91,speed:1.1+e()*.8,escape:e()*6.28,lift:e()*1.8,delay:e()*.8})),r.visible=!0;return}}l=3}return(_,M,v)=>{if(!M||s.y<0){r.visible&&(r.visible=!1,l=3+e()*5);return}if(!r.visible&&(l-=_,l<=0&&g(),!r.visible))return;u+=_;const E=s.x+Fe(f-s.x),A=s.z+Fe(m-s.z);if(da(s.x-E,s.z-A)<2.7&&(h=Math.min(h,u)),u>h+4){r.visible=!1,l=18+e()*32;return}d.forEach(({phase:C,r:S,speed:T,escape:B,lift:R,delay:H},O)=>{const G=C+x*T*u,z=n(u-h-H,0,3.2),I=S*(1-.65*z),F=E+I*Mn(G)+z*(4*Mn(B)+v*2)+.36*Mn(u),Q=A+I*Es(G)+z*4*Es(B),W=p+.52*Mn(G*1.45+C)+.27*Mn(u*1.7)+R*z;a.position.set(F,Math.max(W,Ct(F,Q)+.26),Q),a.quaternion.copy(t.quaternion);const $=.5+.5*Mn(u*(2+T)+C),tt=n(u-H,0,1.1)*(1-n(z,.28,1))*(.18+.82*$);a.scale.setScalar(.39+.22*$),a.updateMatrix(),r.setMatrixAt(O,a.matrix),r.setColorAt(O,c.setRGB(.87+.13*Mn(C),.95,.16).multiplyScalar(tt))}),r.instanceMatrix.needsUpdate=r.instanceColor.needsUpdate=!0}}function tc(i,t,e){const n=new bi(t,new Ee({side:2,flatShading:!0}),e);n.frustumCulled=!1,i.add(n);const r=new fe,s=new Pt;return{begin(){n.count=0},add(o,a,c,l,u,h,f,m,p=0,x=0){r.position.set(c,l,u),r.scale.set(h,f,m),r.rotation.set(x,p,0),r.updateMatrix(),r.matrix.premultiply(o.matrix),n.setMatrixAt(n.count,r.matrix),n.setColorAt(n.count++,s.set(a))},end(){n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0)}}}function r_(i){const t=new fe,e=tc(i,new yn,15),n=new ee,r=[],s=[[.07,0],[.18,.21],[.08,.37],[-.12,.53],[-.06,.36],[-.17,.32],[-.1,.21],[-.21,.14],[-.1,0]];for(let a=1;a<s.length;a++){const[c,l]=s[a-1],[u,h]=s[a];r.push(.04,.05,.18,c,0,l,u,0,h)}n.setAttribute("position",new qt(r,3)),n.computeVertexNormals();const o=tc(i,n,10);return(a,c)=>{if(e.begin(),o.begin(),c)for(let l=0;l<5;l++){const u=a*(.48+l*.037)+l*4,h=6+l*1.45;t.position.set(6+h*Mn(u),4.65+1.6*Mn(u*3+l),2+h*Es(u)),t.rotation.set(0,u,.34*Es(u*3+l),"YXZ"),t.updateMatrix(),e.add(t,3286067,0,0,0,.18,.081,.085);for(const f of[-1,1])e.add(t,2170158,.087,.075,f*.046,.036,.08,.025),o.add(t,3548990,0,0,0,1,1,f,-f*.14,-f*(.2+.95*Mn(a*19+l)))}e.end(),o.end()}}function s_(i,t,e){const n=new fe,r=tc(i,new yn(1,1),48),s=[5,19,34].map((o,a)=>({s:o,x:t(o),side:a===1?-1:1,away:!1,phase:0}));return(o,a,c)=>{r.begin(),s.forEach((l,u)=>{const{s:h,x:f,side:m}=l,p=da(f-c.x,h+c.z);p<3&&(l.away=!0),p>5&&(l.away=!1);const x=t(h)+m*(l.away?2.93:.52*Mn(o*.56+u));if(l.x=he.damp(f,x,l.away?3:1,a),l.phase+=Math.abs(l.x-f)*17,p>13)return;const d=[3845025,7898303,13992260][u];n.position.set(l.x,e(l.x,h)+.092,-h),n.rotation.y=x<f?Math.PI:0,n.rotation.z=Math.atan2(e(l.x+.15,h)-e(l.x-.15,h),.3)*Es(n.rotation.y),n.updateMatrix();const g=(..._)=>r.add(n,..._);g(d,0,0,0,.21,.071,.084),g(d,.207,.028,0,.109,.067,.088);for(let _=0;_<6;_++)g(d,-.19-.073*_,0,_*.019*Mn(l.phase-_*.6+o),.091,.045-.006*_,.05-.007*_);for(const _ of[-1,1]){g(16765561,.248,.06,_*.069,.023,.023,.017),g(2103593,.252,.06,_*.083,.01,.018,.006);for(const M of[-1,1])g(d,M*.12,-.05,_*.096,.034,.032,.092,.72*M*_*Mn(l.phase),_*.39)}}),r.end()}}const Ji=new Ee({color:16499555,metalness:.42,roughness:.34,emissive:7418624}),ia=new Ee({color:9520675}),of=new Ee({color:4006171}),o_=new Qe({color:16767844}),a_=new dn,l_=new ye(.093,.093,.03,14);function oh(){const i=new ve,t=new ve,e=new ve;i.add(t,e),t.position.set(0,.59,-.364);function n(l,u,h,f,m,p,x,d){const g=new jt(a_,d);return g.position.set(u,h,f),g.scale.set(m,p,x),l.add(g),g}n(i,0,.083,0,1.16,.08,.72,of);for(let l=-2;l<=2;l++)n(i,l*.21,.127,0,.201,.022,.66,ia);for(const l of[-1,1]){n(i,l*.572,.29,0,.07,.58,.76,ia);for(let u=0;u<3;u++)n(i,0,.104+u*.192,l*.36,1.223,.182,.065,ia);for(const u of[-1,1])n(i,l*.44,.305,u*.377,.082,.61,.055,Ji);n(t,l*.44,.129,.364,.092,.263,.827,Ji)}n(i,0,.041,0,1.247,.067,.803,Ji);for(const l of[-1,1])n(i,0,.563,l*.36,1.247,.067,.083,Ji),n(i,l*.575,.563,0,.097,.067,.72,Ji);n(t,0,.126,.364,1.224,.242,.786,ia),n(t,0,.235,.364,1.27,.059,.82,Ji),n(t,0,0,.773,.19,.238,.061,Ji),n(t,0,-.014,.811,.046,.088,.015,of);for(let l=0;l<12;l++){const u=new jt(l_,l%3?Ji:o_);u.position.set(.46*Math.sin(l*13),.56+.102*Math.cos(l*7)**2,.241*Math.cos(l*31)),u.rotation.x=Math.sin(l*5)*.61,e.add(u)}let r=0,s=1/0,o,a;function c(l,u,h="vault"){if(o!==h?(o=h,s=1/0,r=u?-1.91:0):u&&!a&&(s=0),a=u,r=he.damp(r,u?-1.91:0,6,l),t.rotation.x=r,s+=l,e.visible=u&&s<.72,e.visible){const f=he.clamp((s-.15)/.57,0,1);e.position.y=f*.98,e.rotation.y=f*2;for(const m of e.children)m.scale.setScalar(1-f*f)}}return e.visible=!1,{group:i,update:c}}const Br=[["Honeycap","Amber Fields",15310134],["Sunplum","Emerald Jungle",16742484],["Fan cap","Emerald Jungle",16671103],["Thorn pear","Sunstone Desert",15287672],["Ember root","Sunstone Desert",15697982],["Frostberry","Frostpeak",6786047],["Snowcap","Frostpeak",13036799],["Prismcap","Violet Grotto",15373823],["Glowbell","Caves",6946764],["Apple","Planted groves",13910830]];function af(i,t){return[[0,0,1,1,2,2,3,3,19,19],[0,1,1,3,20,20,20,21,21,21],[0,0,0,1,22,22,22,23,23,23],[0,0,1,1,24,24,24,25,25,25]][i][Math.floor(t*10)]}function c_(i,t,e=.5){const n=Br[i-19][2];if([19,21,25].includes(i)){const r=1+Math.floor(e*4);for(let s=0;s<r;s++){const o=[0,-.32,.27,.23][s],a=[0,.17,.26,-.31][s],c=s?.23+.11*Math.sin(s*7+e*14):.43,l=.32*Math.sin(e*17+s*2),u=c*(i===21?.78:i===25?.45:.59),h=o-Math.sin(l)*c*.47;t(o,c*.45,a,.05,c*.62,.05,16768939,l),t(h,c-.025,a,u*.94,.042,u*.82,16768159,l),t(h,c+.035,a,u,c*(i===21?.19:i===25?.49:.33),u*.91,n,l)}}else if(i===23){for(let r=0;r<3;r++)t(.12*(r-1),.1,.052*r,.111,.21,.104,n,(1-r)*.44);for(let r=0;r<4;r++)t(.09*(r-1.5),.36,0,.045,.28,.064,10597195,(1.5-r)*.51,r*.15)}else{const r=i===22;for(let s=0;s<3;s++){const o=.19*(s-1);t(o,.21,.07*s,r?.16:.19,r?.34:.09,.095,r?4955521:5736012,-o*3.4,s*.45);const a=r?.53:.36;t(o*1.29,a,.07*s,.108,r?.155:.103,.107,n,-o*2),i===24&&t(o*1.29,a+.107,.07*s,.059,.029,.059,12116735)}}}const pa=[["Acorn cakes",[[2,2]],2],["Grilled fish",[["fish",1]],4],["Honeycap crumble",[[19,1],[2,1]],4,"forage"],["Sunplum skewers",[[20,1],[21,1]],5,"angler"],["Dune stew",[[22,1],[23,1]],5,"forage"],["Frostberry buns",[[24,1],[25,1]],5,"angler"],["Glowbell chowder",[[27,1],["fish",1]],6,"glow"],["Prism tea",[[26,1]],0,"prism"],["Horizon feast",[[19,1],[20,1],[22,1],[24,1]],10,"feast"],["Baked apples",[[28,2]],4],["Apple & acorn crumble",[[28,2],[2,1]],7,"forage"],["Worm soup",[[8,2]],6,"angler"],["Orchard fish pie",[["fish",1],[28,1],[2,1]],8,"angler"],["Frostberry jam",[[24,2],[28,1]],6,"forage"],["Glowbell & ember broth",[[27,1],[23,1]],8,"glow"],["Wildflower fritters",[[3,1],[2,1]],3,"forage"],["Midnight banquet",[["fish",1],[25,1],[26,1],[28,1]],12,"feast"]],$s={forage:"Double picked produce",angler:"Bait perks without using worms",glow:"Brighter shadows",prism:"30 seconds of shifting colours · stop anytime",feast:"Double produce and quick bites"};function u_(i,t){return i[1].map(([e,n])=>{const r=e==="fish"?[4,5,6,7].find(c=>t[c]):e,[s,o]=e==="fish"?["fish","Glasswater Lake"]:e===2?["acorn","Amber Fields"]:e===3?["wildflower","fields and jungle"]:e===8?["worm","dig in soil"]:Br[e-19],a=s+(n>1&&e!=="fish"?"s":"");return{item:r,n,name:a,have:t[r]||0,place:o}})}const{PI:as,sin:Vn,cos:hr,hypot:ra,exp:f_}=Math,Nl=(i,t,e)=>f_(-(((i-t)/e)**2)),io=i=>2.21+4.5*Nl(i,6,5.2)+5.75*Nl(i,21,4.35)+4.88*Nl(i,36,4.74),Cn=i=>1.24*Vn(i*.247),Ir=(i,t)=>.083*hr(i*2.36+t)+.176*Vn(t*.84)+.07*hr(i*4-t*.5)-.045*t,Un=i=>document.getElementById(i);function h_(){let i=18713;const t=()=>(i=i*16807%2147483647)/2147483647,e=new cc,n=new Map;e.background=new Pt(463905),e.fog=new Ga(1057849,.047);const r=new Ee({vertexColors:!0,roughness:.69,side:2,flatShading:!0}),s=new Qe({vertexColors:!0,side:2});function o(I,F){const Q=new Float32Array(I.attributes.position.count*3);for(let W=0;W<Q.length;W+=3)F.toArray(Q,W);I.setAttribute("color",new De(Q,3))}function a(I,F,Q,W,$,tt,k,j,Y=0,U=r){const w=I.index?I.toNonIndexed():I.clone();w.deleteAttribute("uv"),w.deleteAttribute("normal"),w.scale(tt,k,j).rotateY(I===g?t()*as:0).rotateZ(Y).translate(Q,W,$),o(w,new Pt(F).multiplyScalar(.74+t()*.41)),n.has(U)||n.set(U,[]),n.get(U).push(w)}const c=[],l=[],u=32;function h(I,F,Q){c.push(...I,...F,...Q);const W=new Pt(5466492).lerp(new Pt(5849949),t()*.66).multiplyScalar(.68+t()*.43);for(let $=0;$<3;$++)l.push(...W.toArray())}let f;for(let I=0;I<=92;I++){const F=I*.5-4,Q=Cn(F),W=io(F),$=[];for(let tt=0;tt<u;tt++){const k=tt*as*2/u,j=1+.079*Vn(5*k+F*.6)+.092*t(),Y=Q+W*hr(k)*j;$.push([Y,1.28+F*-.045+(W*.91+1)*Vn(k)*j,-F])}if(f)for(let tt=0;tt<u;tt++){const k=(tt+1)%u;h(f[tt],$[tt],f[k]),h($[tt],$[k],f[k])}if(I===0||I===92)for(let tt=0;tt<u;tt++)h($[tt],$[(tt+1)%u],[Q,1.4-F*.045,-F]);f=$}const m=new ee;m.setAttribute("position",new qt(c,3)),m.setAttribute("color",new qt(l,3)),m.computeVertexNormals(),e.add(new jt(m,r));const p=new In(23,46,72,154).rotateX(-as/2).translate(0,0,-19),x=p.attributes.position;for(let I=0;I<x.count;I++)x.setY(I,Ir(x.getX(I),-x.getZ(I)));p.computeVertexNormals();const d=new Ee({color:4608098,roughness:.48});d.onBeforeCompile=I=>{I.vertexShader=`varying vec3 groundPos;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=position;`),I.fragmentShader=`varying vec3 groundPos;
`+I.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=groundPos.xz;
   float stripe=sin(p.y*5.+p.x*2.+2.*sin(3.*p.x+p.y)+.55*sin(p.x*14.));
   diffuseColor.rgb*=.91+.15*stripe+.07*sin(p.x*27.+stripe)*sin(p.y*41.);
  `)},e.add(new jt(p,d));const g=new Xa,_=new wi(1,1,8),M=new ye(.86,1,1,6),v=new He(1,10,5,0,as*2,0,as/2);for(let I=0;I<640;I++){const F=t()*44-3,Q=io(F),W=Cn(F)+(I%2?1:-1)*(Q-.04-t()*.86),$=Ir(W,F),tt=.14+t()**2*1.08;if(a(g,4741481,W,$,-F,tt,tt*1.21,tt*.79,t()),I%2===0){const k=(t()-.5)*1.6,j=(.31+t()**3*2.36)*Math.min(1,Q*.19);a(_,7235448,Cn(F)+Q*k,1.3-.045*F+(Q*.91+1)*Math.sqrt(1-k*k)-j*.26,-F,j*.19,j,j*.19,as)}}const E=[],A=[],C=[26,27].map(I=>new Qe({color:Br[I-19][2],side:2})),S=new Ee({color:16768187});for(let I=0;I<23;I++){const F=.7+I*1.82,Q=Cn(F),W=io(F),$=I%2?1:-1,tt=Q+$*(W-1.06),k=Ir(tt,F),j=F<14?3597823:F<29?12680959:16758349;for(let D=0;D<8;D++){const X=tt+t()-.5,ot=-F+t()-.5,ht=(.25+t()**2*1.7)*Math.min(1,W*.23),pt=ht*.159+.042,J=$*(.17+t()*.41);a(M,j,X,k+ht*.34,ot,pt,ht*.84,pt,J),a(_,j,X-.546*ht*Vn(J),k+ht*.34+.546*ht*hr(J),ot,pt*.94,ht*.274,pt*.94,J,s)}if(I%3===0){const D=new bs(j,23,9,1.62);D.position.set(tt-$*.84,k+1.38,-F),e.add(D),E.push(D)}const Y=F>=14&&F<29?26:27,U=new ve,w=Q+$*Math.min(1.7,W*.55);U.position.set(w,Ir(w,F),-F),U.scale.setScalar(.38+.082*Vn(I*41)),U.rotation.y=I*2.4;for(let D=0;D<2+I%3;D++){const X=.54-D*.095,ot=D?.32*hr(D*2.4):0,ht=D?.28*Vn(D*2.4):0,pt=new jt(M,S),J=new jt(v,C[Y-26]);pt.scale.set(.052,X+.06,.052),pt.position.set(ot,X*.5-.03,ht),J.scale.set(X*.55,X*(Y===26?.68:.4),X*.55),J.position.set(ot,X,ht),J.rotation.z=.17*Vn(I+D),U.add(pt,J)}e.add(U),A.push({patch:U,type:Y})}for(const[I,F]of n){const Q=_o(F);Q.computeVertexNormals(),e.add(new jt(Q,I))}const T=new bs(16762234,8,8,1.58);e.add(T,new Hf(12241404,7954552,.77));const B=new ee,R=[];for(let I=0;I<310;I++){const F=t()*42;R.push(Cn(F)+io(F)*(t()-.5)*1.64,t()*4-F*.045,-F)}B.setAttribute("position",new qt(R,3));const H=new fc(B,new uc({color:16772249,size:.038,transparent:!0,opacity:.85}));e.add(H);const O=oh();O.group.position.set(Cn(37),Ir(Cn(37),37),-37),O.group.scale.setScalar(1.39),e.add(O.group);const G=new bs(16755249,9,8);G.position.copy(O.group.position),G.position.y+=1.4,G.position.z+=.8,e.add(G);const z=[6,21].map((I,F)=>{const Q=new jt(new li(.322),new Ee({color:F?16742634:7929855,emissive:F?10103954:34961,metalness:.35,roughness:.26}));return Q.position.set(Cn(I),1,-I),Q.scale.y=1.66,e.add(Q),Q});return{sparkle:Qf(e),lizards:s_(e,Cn,Ir),scene:e,torch:T,nodes:z,relic:O,lights:E,specks:H,patches:A}}function d_(i,t,e,n){let r,s=null,o=-1;const a=i.position,c=t.trail.caps??={};let l=-1;Un("pickCap").onclick=()=>{if(!s||l<0||c[l]>Date.now())return;const{type:p,patch:x}=r.patches[l],d=t.active("forage")?2:1;t.items[p]+=d,t.reward(x.position),c[l]=Date.now()+18e4,x.visible=!1,l=-1,Un("pickCap").hidden=!0,t.save(),e("+"+d+" "+Br[p-19][0])};function u(p,x){r??=h_(),s={pos:a.clone(),yaw:p,pitch:x},a.set(0,1.66,0),n(0,-.082),document.body.classList.add("below"),Un("underground").hidden=!1,e("Follow the crystals into the mountain")}function h(){s&&(a.copy(s.pos),n(s.yaw,s.pitch),s=null,document.body.classList.remove("below"),Un("underground").hidden=!0)}Un("returnPit").onclick=h,Un("claim").onclick=()=>{o<0||(o===2?(t.loot("vault",[[14,30],[17,1]],r.relic.group.position),e("30 gold coins · Crown of the deep")):(t.loot("gem"+o,[[15+o,1]],r.nodes[o].position),e(o?"Violet geode found":"Glowstone found")),Un("claim").hidden=!0,o=-1)};function f(p,x,d,g,_){const M=g*_/Math.max(1,ra(p,x)),v=he.clamp(-a.z+(p*hr(d)-x*Vn(d))*M,-2.7,40.6),E=io(v)-1.22,A=he.clamp(a.x+(p*Vn(d)+x*hr(d))*M,Cn(v)-E,Cn(v)+E);ra(A-Cn(37),v-37)>1.34&&(a.x=A,a.z=-v),a.y=Ir(a.x,-a.z)+1.64}function m(p,x,d){const{scene:g,lights:_,torch:M,nodes:v,relic:E,specks:A}=r;r.lizards(x,d,a),M.position.copy(a),M.position.y-=.24,_.forEach((R,H)=>R.intensity=22+3*Vn(x*1.7+H)),A.position.y=.25*Vn(.67*x);const C=-a.z;let S=2.75;l=-1;const T=Date.now();r.patches.forEach(({patch:R},H)=>{R.visible=!(c[H]>T);const O=ra(a.x-R.position.x,a.z-R.position.z);R.visible&&O<S&&(S=O,l=H)}),Un("pickCap").hidden=l<0,l>=0&&(Un("pickCap").textContent="Pick "+Br[r.patches[l].type-19][0]),Un("region").textContent=C<14?"Glowstone Hollow":C<29?"Violet Grotto":"Amber Vault",o=-1,v.forEach((R,H)=>{R.visible=!t.opened["gem"+H],R.rotation.y=x,R.position.y=1.24+.16*hr(x*2)+R.position.z*.045,R.visible&&a.distanceTo(R.position)<2.89&&(o=H)});const B=!!t.opened.vault;!B&&ra(a.x-Cn(37),C-37)<3.3&&(o=2),E.update(d,B),Un("claim").hidden=o<0,Un("claim").lastChild.textContent=o===2?"Open chest":"Collect gem",r.sparkle(l>=0?r.patches[l].patch.position:null,x),p.render(g,i)}return{enter:u,leave:h,move:f,render:m,active:()=>!!s}}const{sin:Nn,cos:Ar,hypot:js,abs:Cr,PI:ls}=Math,di=i=>document.getElementById(i),p_={0:"Stone",8:"Earthworm",9:"Copper ore",10:"Iron ore",11:"Ammonite fossil",12:"Quartz crystal",13:"Fossil tooth"},m_=["Topsoil","Clay","Sandstone","Shale","Bedrock"];function g_(i,t,e,n,r,s,o){const a=t.position,c=new q;let l=[],u=!1,h=0,f=0,m=0,p=-10,x=null,d=!1;function g(J,nt){return Math.max(Cr(J),Cr(nt))>84||Ct(J,nt)<.78||Cr(J+8)<4.05&&Cr(nt-25)<4.79||nt>27&&nt<38&&Cr(J+1.65-.24*(nt-29))<.88||l.some(Z=>js(Z.x-J,Z.z-nt)<1.86)?!0:Ln.some(([Z,it,st])=>Cr(J-Z)<st+.62&&js(J-Z,nt-it)<st+.62)}const _=tx(Ct,e.soil,g),M=(J,nt)=>Ct(J,nt)-re(J,nt),v=!e.soil.caches,E=e.soil.caches??=[];if(v)for(const[J,nt]of Object.entries(e.soil.edits).sort((Z,it)=>it[1]-Z[1])){if(nt<3.6)break;const Z=J%265*2/3-88,it=Math.floor(J/265)*2/3-88;E.some(st=>js(st.x-Z,st.z-it)<4.5)||E.push({x:Z,z:it})}const A=oh();i.add(A.group);let C=null,S=0;function T(){E.some(J=>js(J.x-f,J.z-m)<4.5)||E.push({x:f,z:m})}di("treasure").onclick=()=>{!C||e.opened[C]||(e.loot(C,[[14,8],[18,1]],A.group.position),n("8 gold coins · Trilobite fossil"),di("treasure").hidden=!0)};function B(J){C=null;let nt=6.4;for(let Z=0;Z<E.length;Z++){const it=E[Z],st=js(a.x-it.x,a.z-it.z);st>=nt||re(it.x,it.z)<3.57||(nt=st,C="cache"+Z,A.group.position.set(it.x,M(it.x,it.z)+.05,it.z))}A.group.visible=!!C,A.update(Math.max(0,h-S),!!e.opened[C],C),S=h,di("treasure").hidden=!J||!C||!!e.opened[C]||!!x,di("descend").hidden=!J||!!x||Math.max(re(a.x,a.z),re(f,m))<5.7}const R=new ee().setAttribute("position",new De(new Float32Array(291),3)),H=new Wa(R,new Mo({color:16765047,transparent:!0,opacity:.89}));H.frustumCulled=!1,i.add(H);const O=new ve;i.add(O);function G(J,nt,Z,it,st=0){const lt=new jt(nt,new Ee({color:Z,side:2,roughness:.66}));return lt.position.set(0,it,st),J.add(lt),lt}G(O,new ye(.025,.023,.86,9),10643001,0),G(O,new ye(.042,.032,.137,10),4476506,-.385);const z=new Nf;z.moveTo(-.142,0),z.lineTo(-.129,-.188),z.quadraticCurveTo(-.104,-.271,0,-.319),z.quadraticCurveTo(.104,-.271,.129,-.188),z.lineTo(.142,0),z.closePath(),G(O,new xc(z,{depth:.009,bevelSize:.005,bevelThickness:.006,bevelSegments:2}),10464690,-.433),G(O,new dn(.278,.027,.039),3688785,-.441);const I=new bi(new yn(1,0),new Ee({color:9981996}),29);I.frustumCulled=!1,i.add(I);const F=new fe,Q=new q,W=new Map;for(const J of[0,8,9,10,11,12,13]){const nt=new ve;if(J===11||J===8){const Z=[];for(let it=0;it<=48;it++){const st=it*.29,lt=.016+it*.0041;Z.push(J===11?new q(Ar(st)*lt,Nn(st)*lt,0):new q(it*.009-.21,Nn(st*.64)*.052,0))}G(nt,new qa(new gc(Z),64,J===11?.042:.026,9,!1),J===11?16768150:16291201,0),J===11&&G(nt,new ye(.223,.214,.063,28).rotateX(ls/2),8608055,0,-.041)}else if(J===13)G(nt,new wi(.117,.338,10).rotateZ(ls),16772027,0),G(nt,new dn(.27,.081,.165),7754300,.161);else if(J===12)for(let Z=-1;Z<=1;Z++){const it=G(nt,new li(.116),10415871,0);it.scale.y=2.13,it.position.x=Z*.09,it.rotation.z=-Z*.46}else if(G(nt,new Xa(.174),7431771,0),J)for(let Z=0;Z<9;Z++){const it=G(nt,new yn(.061),J===9?16090934:10134717,.119*Nn(Z*2),.128*Ar(Z*2));it.position.x=.104*Nn(Z*5)}i.add(nt),nt.visible=!1,W.set(J,nt)}let $=null,tt=3.05,k=null;function j(J=!1){if(!d||x)return;u||(u=!0);const nt=M(f,m);re(f,m)>=3.6&&T();const{changed:Z,fresh:it,level:st}=_(f,m,J);if(!Z){ot=null,n(J?"Already filled":"Bedrock · move to widen the pit");return}if(k=-Zt(Math.atan2(a.y-M(f,m),tt),.46,1.42),o(k),Q.set(f,nt,m),p=h,s.shadowMap.needsUpdate=!0,$=null,it){const lt=Math.abs(Math.floor(f/3)*17+Math.floor(m/3)*5);if(st===2&&lt%3===0){$=0;for(let P=0;P<12;P++){const xt=P*2.4,gt=f+2.94*Nn(xt),Mt=m+2.94*Ar(xt);if(!g(gt,Mt)&&re(gt,Mt)<.16){r.burrow(gt,Mt),$=null,n("A rabbit bolted from its burrow!");break}}}else $=[0,8,lt%2?0:8,9,11,10,12,lt%2?9:11,13][Math.min(8,st)],n("+1 · "+p_[$])}re(f,m)>=3.6&&T(),e.dug($,Q)}let Y=null;function U(){if(re(a.x,a.z)<.32||x)return;if(Y&&re(Y.x,Y.z)<.05&&Y.distanceTo(a)<13&&!g(Y.x,Y.z)){x={start:a.clone(),end:Y.clone(),at:h},o(-.48),X();return}const J=Math.atan2(c.x,c.z);for(let nt=1;nt<=20;nt+=.45)for(let Z=0;Z<24;Z++){const it=J+Z*(Z%2?1:-1)*ls/24,st=a.x+Nn(it)*nt,lt=a.z+Ar(it)*nt;if(!g(st,lt)&&re(st,lt)<.05){x={start:a.clone(),end:new q(st,M(st,lt)+1.72,lt),at:h},o(-.31),X();return}}n("Fill beneath your feet to climb up")}function w(){if(!x)return!1;const J=Zt((h-x.at)/1.3);return a.lerpVectors(x.start,x.end,he.smoothstep(J,.45,1)),a.y=D(x.start.y,x.end.y,J),J>=1&&(x=null),!0}function D(J,nt,Z){const it=Math.max(J,nt)+.86;return J+(it-J)*he.smoothstep(Z,0,.55)-(it-nt)*he.smoothstep(Z,.78,1)}function X(){u=!1,ot=null,k=null}let ot=null;const ht=di("dig");ht.onpointerdown=J=>{J.button===0&&(ht.setPointerCapture(J.pointerId),ot=h+.58,j())},ht.onlostpointercapture=()=>ot=null,ht.onclick=J=>{J.detail===0&&j()},di("fill").onclick=()=>j(!0),di("finish").onclick=X,di("climb").onclick=U,addEventListener("keydown",J=>{J.repeat||(J.code==="KeyF"&&!ht.hidden&&!document.body.classList.contains("below")&&(ot=h+.58,j()),J.code==="Escape"&&X())}),addEventListener("keyup",J=>{J.code==="KeyF"&&(ot=null)}),addEventListener("blur",()=>ot=null);function pt(J,nt,Z,it){h=J,l=Z,t.getWorldDirection(c);const st=Math.atan2(c.x,-c.z);k!==null&&Cr(k-t.rotation.x)>.015&&(k=null),k===null&&(tt=Zt(3.05+Math.min(0,t.rotation.x+.68)*3.88,.03,3.05)),f=a.x+Nn(st)*tt,m=a.z-Ar(st)*tt,d=nt&&!x&&!g(f,m);const lt=re(f,m),P=re(a.x,a.z);if(!x&&nt&&P<.01&&!g(a.x,a.z)&&(Y=a.clone(),Y.y=Ct(a.x,a.z)+1.72),!nt&&!x&&P<.08&&X(),ot!==null&&h>=ot&&(ot=h+.36,d&&j()),B(nt),it("dig",d,u?"Scoop":"Dig"),it("fill",d&&lt>.02,"Fill in"),it("climb",P>.32&&!x,"Climb out"),it("finish",u,"Done"),di("soil").hidden=!u,di("soil").textContent=d?m_[lt<.61?0:lt<1.9?1:lt<3.3?2:lt<4.85?3:4]+" · "+lt.toFixed(1)+" m  /  6 m":"Aim at open ground",H.visible=u&&d,H.visible){const Mt=R.attributes.position;for(let V=0;V<=96;V++){const b=f+.98*Ar(V*ls/48),y=m+.98*Nn(V*ls/48);Mt.setXYZ(V,b,M(b,y)+.065,y)}Mt.needsUpdate=!0}const xt=h-p,gt=Nn(ls*Zt(xt/.42));if(O.visible=u,O.position.set(Math.min(.52,.341*t.aspect),-.445+gt*.08,-.608-gt*.142).applyQuaternion(t.quaternion).add(a),O.quaternion.copy(t.quaternion),O.rotateX(2.24-gt*.35),O.rotateZ(-.31),O.rotateY(.27),I.visible=xt<.83,I.visible){for(let Mt=0;Mt<I.count;Mt++){const V=Mt*2.4,b=.418+xt*(.71+Mt%5*.41);F.position.copy(Q),F.position.x+=b*Nn(V),F.position.z+=b*Ar(V),F.position.y+=xt*(1.6+Mt%6*.45)-5.2*xt*xt,F.rotation.set(V,xt*8,V+xt*4),F.scale.setScalar((.032+.019*(Mt%4))*(1-xt/.83)),F.updateMatrix(),I.setMatrixAt(Mt,F.matrix)}I.instanceMatrix.needsUpdate=!0}for(const[Mt,V]of W)V.visible=Mt===$&&xt<1.55,V.visible&&(V.position.set(-.135,.092+.036*Nn(xt*4),-1.27).applyQuaternion(t.quaternion).add(a),V.quaternion.copy(t.quaternion),V.rotateY(.73*Nn(xt*5)),V.scale.setScalar(Math.min(1,xt*7,(1.55-xt)*4)*.68));return u||!!x||d&&lt>.02}return{update:pt,move:w,reset(){X(),Y=null,x=null,p=-10},active:()=>u}}const Rr=i=>document.getElementById(i),hs=["Stones","Twigs","Acorns","Wildflowers","Rainbow trout","Yellow perch","Lake char","Moon carp","Earthworms","Copper ore","Iron ore","Ammonites","Quartz crystals","Fossil teeth","Gold coins","Glowstone","Violet geodes","Crown of the deep","Trilobites"],lf=[12172480,12878913,11494962,16741522],Ol="wildreach.pack.1";hs.push(...Br.map(([i])=>i));function x_(i,t,e,n=()=>{}){let r;try{r=JSON.parse(localStorage.getItem(Ol))}catch{}for(r?.items||(r={items:[10,5,0,0,0,0,0,0],taken:{},best:[0,0,0,0],sites:[]});r.items.length<hs.length;)r.items.push(0);r.dig??={edits:{},found:{}},r.opened??={};const s=r.trail??={planes:[],boats:[],food:[0,0],until:0};for(;s.food.length<pa.length;)s.food.push(0);s.effects??={};const o=U=>s.effects[U]>Date.now(),a=s.games??={},c={pop:["Pop five bubbles",5],kite:["Fly at full line in strong wind",1],splash:["Land a snowball in water",1],skip:["Skip a stone five times",1],plane:["Glide 20 metres",1],tracks:["Leave 12 snowy steps",12]};function l(U){const[w,D]=c[U];if(!(a[U]>=D))if(a[U]=(a[U]||0)+1,a[U]===D)e(w+" · +10 points"),p();else try{localStorage.setItem(Ol,JSON.stringify(r))}catch{m=!1}}const u=()=>s.until>Date.now(),h=()=>r.sites.filter(U=>U.lantern).length>=4;function f(U,w,D){if(!r.opened[U]){for(const[X,ot]of w)r.items[X]+=ot;r.opened[U]=!0,n(D),p()}}let m=!0;function p(){try{localStorage.setItem(Ol,JSON.stringify(r))}catch{m=!1}x()}function x(){Rr("packItems").innerHTML=hs.map((U,w)=>(w===4?"<h3>Fish · personal best</h3>":w===8?"<h3>Excavation finds</h3>":w===14?"<h3>Treasure</h3>":w===19?"<h3>Foraging guide</h3>":"")+'<div class="packRow"><span>'+U+"</span><small>"+(w>=19?Br[w-19][1]:r.best[w-4]?r.best[w-4]+" cm":"")+"</small><b>"+r.items[w]+"</b></div>").join(""),Rr("saveStatus").textContent=m?"Saved in this browser":"Session only · storage unavailable",Rr("total").textContent=r.items.reduce((U,w)=>U+w,0)}function d(U,w,D){r.items[U+4]++,r.best[U]=Math.max(w,r.best[U]),p(),n(D),e(hs[U+4]+" · "+w+" cm")}function g(U,w){return r.items[0]<U||r.items[1]<w?(e("Need "+U+(U===1?" stone":" stones")+(w?" and "+w+" twigs":"")),!1):(r.items[0]-=U,r.items[1]-=w,!0)}function _(U){r.items[0]+=U.kind==="cairn"?U.stack:2}function M(U){r.sites=U.map(({x:w,y:D,z:X,kind:ot,stack:ht,lit:pt,lantern:J,fallen:nt,planted:Z,harvest:it})=>({x:w,y:D,z:X,kind:ot,stack:ht,lit:pt,lantern:J,fallen:nt,planted:Z,harvest:it})),p()}const v=[],E=new fe,A=new bi(new yn(1,1),new Ee,5200);A.frustumCulled=!1,i.add(A);const C=j1(A),S=Qf(i);let T=91245,B,R=!0,H=1/0,O=1/0;const G=()=>(T=T*16807%2147483647)/2147483647;function z(U,w,D){const X=Ct(U,w);if(X<.42||Math.abs(U+8)<4.1&&Math.abs(w-25)<5||Ln.some(([P,xt,gt])=>Math.hypot(U-P,w-xt)<gt+.44))return;const ot={x:U,y:X,z:w,type:D,index:v.length,parts:[]};v.push(ot);const ht=Math.sin(U*71+w*51)*4813,pt=ht-Math.floor(ht),J=([.62,.65,.42,.64][D]??([19,21,25].includes(D)?.36:.61))*(.8+.4*pt),nt=ht*2,Z=Math.cos(nt),it=Math.sin(nt);let st=0;function lt(P,xt,gt,Mt,V,b,y,N=0,K=0){const ft=U+J*(P*Z+gt*it),at=w+J*(gt*Z-P*it),wt=D<3?Ct(ft,at):X;E.position.set(ft,wt+xt*J,at),E.scale.set(Mt*J,V*J,b*J),E.rotation.set(0,K+nt,N,"YXZ"),E.updateMatrix(),st=Math.max(st,(xt+V)*J),ot.parts.push([new Pt(y).offsetHSL((pt-.5)*.036,0,(pt-.5)*.09),E.matrix.clone()])}if(D>=19)c_(D,lt,pt);else if(D===0)lt(0,.107,0,.287,.162,.192,lf[0],.13),lt(.162,.062,.133,.155,.103,.147,8616566);else if(D===1)for(let P=0;P<3;P++)lt(0,.081+P*.028,P*.064,.487,.035,.035,P===1?8999989:lf[1],.08,P*.42);else if(D===2){for(let P=0;P<2;P++){const xt=P*.225,gt=P?-.67:.44,Mt=P*.081,V=(b,y,N,K)=>lt(xt-b*Math.sin(gt),.128+b*Math.cos(gt),Mt,y,N,y,K,gt);V(0,.091,.137,P?11757099:13337403),V(-.119,.024,.038,7881503),V(.093,.107,.075,5845786),V(.072,.111,.025,9787684),V(.177,.018,.056,4729366)}lt(-.09,.044,.12,.177,.025,.062,8811315,.11,.36)}else{const P=.14*Math.sin(U+w),xt=[15164265,16762754,14582702,16772553][ot.index%4];lt(0,.305,0,.015,.347,.015,5669173,P);for(const gt of[-1,1])lt(gt*.083,.32+gt*.071,.01,.157,.024,.052,gt>0?6523449:4155700,gt*.52,gt*.32);for(let gt=0;gt<10;gt++){const Mt=gt*.6283,V=gt%2?.121:.094;lt(V*Math.cos(Mt)-P*.31,.625+.014*Math.cos(gt*3),-V*Math.sin(Mt),.115,.028,.055,xt,.18+.26*Math.sin(gt),Mt)}lt(-P*.31,.651,0,.083,.033,.083,9127963),lt(-P*.31,.67,0,.063,.031,.063,16761679)}ot.top=st}for(const U of[[-2.6,39.4,0],[-3.66,37,1],[-5.2,34.1,2],[-1.75,35.7,3],[3,42,1]])z(...U);for(let U=0;U<1030;U++){const w=G()*6.283,D=Math.sqrt(G())*68,X=Math.sin(w)*D,ot=Math.cos(w)*D,ht=Ze(X,ot),pt=G();z(X,ot,af(ht,pt))}for(let U=0;U<740;U++){const w=G()*168-84,D=G()*168-84;Math.hypot(w,D)>68&&z(w,D,af(Ze(w,D),G()))}for(const[U,w]of[[0,[19]],[1,[20,21]],[2,[22,23]],[3,[24,25]]]){const[,D,X,ot]=jn[U];w.forEach((ht,pt)=>{const J=ot+(pt?.23:-.23),nt=U?2.65:4.8;z(D+nt*Math.sin(J),X-nt*Math.cos(J),ht)})}function I(U){if(!R&&Math.hypot(U.x-H,U.z-O)<5)return;let w=0;for(const D of v)if(!(D.missing||(D.x-U.x)**2+(D.z-U.z)**2>36**2)){D.first=w;for(const[X,ot]of D.parts){let ht=ot;if(D.growth<1){ht=E.matrix.copy(ot).scale(E.scale.setScalar(D.growth));for(const[pt,J]of[[12,D.x],[13,D.y],[14,D.z]])ht.elements[pt]=J+(ht.elements[pt]-J)*D.growth}A.setColorAt(w,X),A.setMatrixAt(w++,ht)}}A.count=w,A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),H=U.x,O=U.z,R=!1}function F(U){const w=(r.taken[U.index]||0)-Date.now(),D=U.type>=19||U.type===3,X=D?Math.min(1,Math.max(0,1-w/75e3)):1,ot=w>0&&(!D||!X)||re(U.x,U.z)>.05;(U.missing!==ot||U.growth!==X)&&(U.growth=X,U.missing=ot,R=!0)}v.forEach(F);let Q=0;const W=["stones","twigs","acorn","wildflower"],$=U=>W[U]||hs[U];function tt(U){const w=Array(hs.length).fill(0);for(const D of U){if(D.missing)continue;const X=D.type<2?3:o("forage")?2:1;r.items[D.type]+=X,w[D.type]+=X,r.taken[D.index]=Date.now()+18e4,F(D)}w.some(Boolean)&&(n(...U),e(w.map((D,X)=>D?"+"+D+" "+$(X)+(X===2&&D>1?"s":""):"").filter(Boolean).join(" · ")),p())}function k(U,w,D=!1){B=null;const X=[],ot=t.position,ht=Date.now();let pt=3.65;const J=Ze(ot.x,ot.z),nt=new q;t.getWorldDirection(nt);for(const Z of v){if(ht>Q&&(Z.missing||Z.growth<1)&&F(Z),Z.missing||Z.growth<1||Math.abs(Z.x-ot.x)>3.65)continue;const it=Z.x-ot.x,st=Z.z-ot.z,lt=Math.hypot(it,st);if(D&&Z.type!==3&&lt<1.05&&Math.abs(ot.y-1.72-Z.y)<.65){X.push(Z);continue}const P=Z.type>=19&&J!==0&&Ze(Z.x,Z.z)===J?lt-3.65:lt;w&&lt<3.65&&P<pt&&(lt<1.3||it*nt.x+st*nt.z>.49*lt)&&(B=Z,pt=P)}if(X.length&&tt(X),I(ot),ht>Q&&(Q=ht+2e3),C(B,U),S(B,U),B){const{type:Z}=B;Rr("gather").lastChild.textContent=Z===3?"Pick flower":(Z>=19?"Pick ":"Pick up ")+$(Z)}Rr("gather").hidden=!B}Rr("gather").onclick=()=>{B&&(tt([B]),B=null,C(null,0),S(null,0),Rr("gather").hidden=!0)},x();function j(U,w){U!==null&&(r.items[U]++,n(w)),v.forEach(F),p()}function Y(U=!1){return o("angler")?"meal":s.saveWorms||!r.items[8]?null:(U&&(r.items[8]--,p()),"worm")}return{reward:n,trail:s,save:p,fed:u,active:o,score:l,challenges:c,complete:h,opened:r.opened,loot:f,dug:j,bait:Y,soil:r.dig,items:r.items,update:k,catchFish:d,spend:g,reclaim:_,commit:M,initial:r.sites}}const{sin:Ii,cos:Pr,PI:sa,hypot:Bl}=Math,cs=i=>document.getElementById(i);function __(i,t,e,n,r){const s=t.position,o=new ve;i.add(o),o.position.set(12,0,24);const a=11892031,c=7157277,l=1532772;function u(W,$,tt,k,j,Y,U,w=0,D=o){const X=new jt(new dn(k,j,Y),new Ee({color:U}));return X.position.set(W,$,tt),X.rotation.y=w,D.add(X),X}const h=[.568,.718,.771,.664,.385,.026];for(let W=0;W<5;W++){const $=1.4-W*.7,tt=h[W],k=h[W+1],j=new ee;j.setAttribute("position",new qt([-tt,.094,$+.35,tt,.094,$+.35,-k,.094,$-.35,k,.094,$-.35],3)),j.setIndex([0,1,2,2,1,3]),j.computeVertexNormals(),o.add(new jt(j,new Ee({color:W%2?a:c,side:2})));for(const Y of[-1,1]){const U=Y*Math.atan2(tt-k,.7),w=Bl(tt-k,.7)+.052;u(Y*(tt+k)/2,.115,$,.083,.526,w,l,U),u(Y*(tt+k)/2,.396,$,.115,.076,w,a,U)}}u(0,.127,1.75,1.21,.51,.098,l);for(const W of[-.89,.466,1.26])u(0,.342,W,W<0?1.18:1.382,.078,.299,a);const f=[-1,1].map(W=>{const $=new ve;return o.add($),$.position.set(.74*W,.428,-.22),u(.276*W,0,0,1.97,.062,.061,c,0,$),u(1.135*W,0,0,.603,.063,.202,a,0,$),$}),m=new ve;i.add(m);for(const W of[1,-1]){const $=new jt(new He(.122,14,10,0,sa*2,W>0?0:sa/2,sa/2),new Qe({color:W>0?16729125:16774076}));m.add($)}const p=new jt(new ye(.01,.03,1,9),new Ee({color:9459499})),x=new Wa(new ee().setFromPoints([new q,new q,new q]),new Mo({color:16776669,transparent:!0,opacity:.75}));x.frustumCulled=!1,i.add(p,x);let d=!1,g=null,_=0,M=0,v=0,E=0,A=0,C=0,S=null;const T=new q,B=new q,R=new q(0,1,0);function H(W,$){return Ct(W,$)<-.94&&Ct(W+1.34,$)<-.38&&Ct(W-1.34,$)<-.38&&Ct(W,$+1.52)<-.38&&Ct(W,$-1.52)<-.38}function O(W){t.getWorldDirection(T),T.y=0,T.normalize();for(let $=W;$<14;$+=.45){const tt=s.x+T.x*$,k=s.z+T.z*$;if(H(tt,k))return new q(tt,0,k)}}function G(){g=null,m.visible=x.visible=p.visible=!1,cs("bite").hidden=!0}G();function z(){G(),d=!1}cs("row").onclick=()=>{if(G(),d){const W=o.position;let $=null;for(let tt=0;tt<28;tt++){const k=A+tt*sa/14,j=W.x+2.45*Ii(k),Y=W.z-2.45*Pr(k);(!$||Ct(j,Y)>Ct($.x,$.z))&&($={x:j,z:Y})}Ct($.x,$.z)<-.6&&($.x=W.x+Pr(A)*1.43,$.z=W.z+Ii(A)*1.43),s.set($.x,Math.max(.49,Ct($.x,$.z)+1.72),$.z),d=!1,r(-.15);return}S&&(A=Math.atan2(T.x,-T.z),H(s.x,s.z)?o.position.set(s.x,0,s.z):o.position.copy(S),d=!0,r(-.265),n("Move to row · Drag to steer"))};function I(W,$,tt,k){const j=o.position;A=tt;const Y=k*(g?0:3.62)/Math.max(1,Bl(W,$)),U=j.x+(Ii(tt)*W+Pr(tt)*$)*Y,w=j.z+(Ii(tt)*$-Pr(tt)*W)*Y;if(H(U,w)?(j.x=U,j.z=w):H(U,j.z)?j.x=U:H(j.x,w)&&(j.z=w),(W||$)&&!g){const D=C;C+=k*4.55,Math.floor(D/6.28)!==Math.floor(C/6.28)&&yi(j.x,j.z,_)}s.set(j.x-Ii(tt)*.45,1.238+o.position.y,j.z+Pr(tt)*.45)}function F(){if(g){if(_>=g.bite&&_<g.expires){const j=(v<6||v>18)&&Math.random()<.72?3:E===2||E===3?2:Math.random()<.48?0:1,Y=g.bait?Math.max(Math.random(),Math.random()):Math.random();e.catchFish(j,Math.round([26,13,32,38][j]+Y*32),m.position)}else n("Line reeled in");G();return}const W=O(d?5:3.6);if(!W)return;const $=e.bait(!0),tt=_+($?1:2.1)+Math.random()*($?1:2.8);g={p:W,bait:$,bite:tt,expires:tt+($?3.6:2.55),origin:s.clone()},yi(W.x,W.z,_,.46),r(-Math.atan2(s.y,Bl(W.x-s.x,W.z-s.z))+.068)}cs("fish").onclick=F;function Q(W,$,tt,k,j,Y){_=W,M=$,v=tt,E=k;const U=o.position;if(U.y=pr(U.x,U.z,W,M),o.rotation.set(.031*Ii(W*1.8),-A,.05*Pr(W*1.77),"YXZ"),f.forEach((w,D)=>{const X=D?1:-1;w.rotation.set(0,X*.59*Ii(C),X*(-.31+.221*Pr(C)),"YXZ")}),S=j?O(2.4):null,g&&(g.origin.distanceTo(s)>1.7||s.y<.12)&&G(),g){const w=W>=g.bite,D=m.position.copy(g.p);D.y=pr(D.x,D.z,W,M)+(w?.09*Ii(W*21):.057),x.visible=m.visible=p.visible=!0,t.getWorldDirection(T),B.crossVectors(T,R).normalize();const X=s.clone().addScaledVector(B,.241).addScaledVector(T,.33);X.y-=.24;const ot=s.clone().addScaledVector(T,1.42).addScaledVector(B,.456);ot.y+=.236+.08*Ii(W*(w?16:3));const ht=ot.clone().sub(X);p.position.lerpVectors(X,ot,.5),p.scale.y=ht.length(),p.quaternion.setFromUnitVectors(R,ht.normalize());const pt=x.geometry.attributes.position;pt.setXYZ(0,ot.x,ot.y,ot.z),pt.setXYZ(1,(ot.x+D.x)*.5,(ot.y+D.y)*.5-.16,(ot.z+D.z)*.5),pt.setXYZ(2,D.x,D.y,D.z),pt.needsUpdate=!0,cs("bite").hidden=!1,cs("bite").textContent=w?"Bite! Reel in now":g.bait==="worm"?"Worm on the hook…":g.bait?"Angler bonus…":"Watching the float…",w&&!g.splash&&(g.splash=!0,yi(D.x,D.z,W)),W>=g.expires&&(G(),n("It got away"))}Y("row",!g&&(d||S),d?"Get out":"Rowboat"),Y("fish",g||d&&O(5)||j&&O(3.6),g?"Reel in":e.bait()==="worm"?"Fish · 1 worm":e.bait()?"Fish · bonus":"Fish"),cs("fish").classList.toggle("strike",!!g&&W>=g.bite)}return{move:I,update:Q,reset:z,aboard:()=>d,hull:()=>d?o.position:null,fishing:()=>!!g}}function v_(i,t){const e=new ve;e.position.set(.071,2.363,-1.97),i.add(e);const n=7356452,r=14789450,s=[],o=(d,g,_,M,v,E)=>{const A=new Ee({color:_,roughness:.49,metalness:_===r?.41:.032,emissive:new Pt(_).multiplyScalar(.21)}),C=new jt(g,A);return C.position.set(M,v,E),d.add(C),C};function a(d,g,_,M,v,E,A){o(e,new dn(M,v,E),A,d,g,_)}a(0,0,-.159,1.173,1.132,.05,1060664);for(const d of[-1,0,1])a(0,.54*d,0,1.246,.048,.37,n),a(0,.54*d,.19,1.232,.012,.009,r);for(const d of[-1,1])a(d*.578,0,0,.061,1.13,.372,n),a(d*.578,0,.188,.015,1.12,.016,r),a(d*.18,0,-.044,.016,1.073,.229,4335899);const c=[[11,"Ammonite","A coiled shell from the sandstone layer."],[13,"Fossil tooth","A sharp tooth unearthed at bedrock."],[18,"Trilobite","An armoured fossil from a buried chest."],[15,"Glowstone","A luminous crystal from the first chamber."],[16,"Violet geode","Found deep in the violet grotto."],[17,"Crown of the deep","Recovered from the Amber Vault."]];for(let d=0;d<6;d++){const g=(d%3-1)*.364,_=d<3?.26:-.28,M=new ve;if(M.position.set(g,_,.025),e.add(M),s.push(M),a(g,_-.17,.02,.291,.064,.253,4532507),a(g,_-.172,.155,.159,.04,.008,r),d===0){const v=[];for(let E=0;E<=63;E++){const A=E*.247,C=.01+E*.0019;v.push(new q(C*Math.cos(A),C*Math.sin(A),.039))}o(M,new ye(.144,.138,.045,30),10844238,0,0,0).rotation.x=Math.PI/2,o(M,new qa(new gc(v),90,.019,8,!1),16770476,0,0,0)}else if(d===1){o(M,new wi(.095,.236,12),16771516,0,-.007,0).rotation.z=3.33;for(const v of[-1,1])o(M,new He(.07,12,8),11958867,v*.061,.121,0).scale.y=.69}else if(d===2){for(let v=0;v<11;v++)o(M,new He(1,12,7),v%2?13142087:14923127,0,.132-.025*v,0).scale.set(.12-.0023*(v-4)**2,.022,.054);o(M,new He(1,14,8),9000242,0,.014,.05).scale.set(.033,.143,.026)}else if(d===5){o(M,new ye(.128,.115,.082,18),r,0,-.076,0);for(let v=0;v<8;v++){const E=.111*Math.sin(v*Math.PI/4),A=.111*Math.cos(v*Math.PI/4);o(M,new wi(.053,.15,6),r,E,.034,A),o(M,new li(.024),v%2?16731430:2485497,E,.113,A)}}else for(let v=-1;v<=1;v++){const E=o(M,new li(.067),d===3?4915194:12276735,v*.065,v?-.018:.032,0);E.scale.y=v?1.86:2.51,E.rotation.z=-v*.31}}const l=o(e,new dn(1.1,1.06,.009),11529727,0,0,.176);l.material.transparent=!0,l.material.opacity=.088,l.material.depthWrite=!1;const u=d=>document.getElementById(d),h=new fn(49,1,.02,3);let f=!1;function m(d){f=d,document.body.classList.toggle("inspecting",d),u("exhibit").hidden=!d,d&&(u("catalogue").innerHTML=c.map(([g,_,M])=>'<div class="'+(t.items[g]?"owned":"")+'"><b>'+_+"</b><span>"+M+"</span></div>").join(""),u("tally").textContent=s.filter((g,_)=>t.items[c[_][0]]).length+" / 6")}u("cabinet").onclick=()=>m(!0),u("backRoom").onclick=()=>m(!1),addEventListener("keydown",d=>{d.code==="Escape"&&m(!1)});function p(){s.forEach((d,g)=>d.visible=t.items[c[g][0]]>0)}function x(d,g){const _=innerWidth/innerHeight,M=innerWidth<740&&innerHeight>innerWidth,v=M?Math.max(2.62,1.62/_):Math.max(1.79,2.69/_);h.aspect=_,h.updateProjectionMatrix();const E=e.getWorldPosition(new q);h.position.copy(E),h.position.z+=1.51,h.fov=2*Math.atan(v/3.02)*180/Math.PI,h.updateProjectionMatrix();const A=h.projectionMatrix.elements;A[8]=M?0:.302,A[9]=M?-.352:0,d.render(g,h)}return{update:p,render:x,active:()=>f}}const Js=new q;function On(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Js.copy(t),Js[n]=0,Js.normalize();const l=.5*o/(o+a),u=1-Js.angleTo(i)/c;return Math.sign(Js[e])===1?u*l:a/(o+a)+l+l*(1-u)}class yc extends dn{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new q,l=new q,u=new q(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,p=h.length/6,x=new q,d=.5/o;for(let g=0,_=0;g<h.length;g+=3,_+=2)switch(c.fromArray(h,g),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),h[g+0]=u.x*Math.sign(c.x)+l.x*s,h[g+1]=u.y*Math.sign(c.y)+l.y*s,h[g+2]=u.z*Math.sign(c.z)+l.z*s,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),m[_+0]=On(x,l,"z","y",s,n),m[_+1]=1-On(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),m[_+0]=1-On(x,l,"z","y",s,n),m[_+1]=1-On(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),m[_+0]=1-On(x,l,"x","z",s,t),m[_+1]=On(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),m[_+0]=1-On(x,l,"x","z",s,t),m[_+1]=1-On(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),m[_+0]=1-On(x,l,"x","y",s,t),m[_+1]=1-On(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),m[_+0]=On(x,l,"x","y",s,t),m[_+1]=1-On(x,l,"y","x",s,e);break}}static fromJSON(t){return new yc(t.width,t.height,t.depth,t.segments,t.radius)}}const{abs:gn,sin:ei,cos:us,PI:Fi,hypot:cf}=Math;function M_(i,t,e,n,r){const s=new ve,o=t.position;s.position.set(-8,1.95,25),i.add(s);const a=8866860,c=4991262,l=16771257,u=1532776,h=11814693,f=12683577,m=new Ee({vertexColors:!0,roughness:.85}),p=[];function x(w,D,X,ot,ht,pt=0,J=0,nt=0){w.index&&(w=w.toNonIndexed()),w.deleteAttribute("uv"),w.rotateX(pt).rotateY(J).rotateZ(nt).translate(X,ot,ht);const Z=new Float32Array(w.attributes.position.count*3),it=new Pt(D);for(let st=0;st<Z.length;st+=3)it.toArray(Z,st);w.setAttribute("color",new De(Z,3)),p.push(w)}function d(w,D,X,ot,ht,pt,J,nt=0){x(nt?new yc(ot,ht,pt,2,nt):new dn(ot,ht,pt),J,w,D,X)}function g(w){const D=new jt(_o(p),m);p.length=0,D.receiveShadow=D.castShadow=!0,w.add(D)}function _(w,D,X,ot,ht,pt=s){const J=new jt(w,D);return J.position.set(X,ot,ht),pt.add(J),J}d(0,.115,0,5.8,.26,4.74,c);for(let w=0;w<21;w++)d(0,.283,(w-10)*.219,5.59,.099,.215,new Pt(11825475).multiplyScalar(.81+.19*ei(w*2.1))),d(0,3.119,(w-10)*.219,5.59,.14,.214,a);for(let w=-2;w<=2;w++)d(w*1.25,2.99,0,.154,.194,4.62,c);for(const w of[-1,1]){d(0,.49,2.18*w,5.58,.31,.07,a),d(w*2.72,.49,0,.085,.31,4.48,a),d(w*2.7,1.65,-2.12,.164,2.85,.174,c);for(const D of[-1.13,1.13])d(w*2.701,.949,D,.28,.113,1.49,a),d(w*2.701,2.504,D,.24,.111,1.49,c)}d(.02,.345,.19,2.41,.025,2.32,h),d(.02,.36,.19,2.23,.008,2.15,l),d(.02,.369,.19,2.14,.012,2.05,u);for(let w=-1;w<=1;w++)for(let D=-1;D<=1;D++)for(const[X,ot]of[[.403,l],[.317,h],[.164,f]])x(new dn(X,.005,X),ot,D*.675,.381-X*.014,w*.64+.19,0,Fi/4);d(-1.92,.604,-1.021,1.42,.27,2.15,c,.039),d(-1.92,1.033,-2.03,1.48,1.04,.128,a,.043),d(-1.92,.805,-1.02,1.41,.245,2.03,l,.09);for(const w of[-1,1])d(-1.92+.327*w,1.016,-1.663,.616,.207,.472,16773069,.092),d(-1.92+.606*w,.474,-.055,.119,.32,.12,c);d(-1.92,.895,-.663,1.47,.246,1.461,u,.089);for(let w=0;w<3;w++)d(-1.92,1.022,-.18-w*.083,1.33,.011,.044,w===1?h:l);d(-.858,.643,-1.868,.58,.63,.583,a,.03),d(-.858,.959,-1.868,.65,.064,.642,c);for(const w of[.52,.796])d(-.858,w,-1.562,.5,.224,.054,11495738),d(-.858,w,-1.512,.074,.057,.065,f);for(const w of[-.455,.598])d(w,1.05,-1.98,.07,1.46,.401,c);for(let w=0;w<4;w++)if(d(.07,.38+.452*w,-1.98,1.09,.072,.438,a),w<3)for(let D=0;D<8;D++){const X=.254+.116*Math.abs(ei(D*7+w));d(-.345+.117*D,.416+w*.452+X*.5,-1.965,.103,X,.293,[h,c,u,4746565,f][(D+w*3)%5]),d(-.345+.117*D,.476+w*.452,-1.813,.095,.012,.013,f)}d(-1.43,2.169,-2.157,1.892,.911,.083,c),d(-1.43,2.169,-2.106,1.748,.796,.022,6920612),x(new ye(.15,.15,.03,24),16760393,-1.88,2.367,-2.078,Fi/2);for(let w=0;w<3;w++)x(new wi(.44,.51+.18*ei(w*2),4),[3630179,2377547,4289908][w],-1.92+w*.49,1.995,-2.054+w*.019,0,Fi/4);d(-1.43,1.835,-2.008,1.77,.126,.07,2638403),d(1.32,1.097,1.797,2.065,.126,.735,a,.037);for(const w of[.438,2.204])for(const D of[1.54,2.041])d(w,.71,D,.091,.766,.096,c);d(1.26,.797,.979,.55,.123,.53,u,.047);for(const w of[1.042,1.478])d(w,.92,.762,.068,1.15,.071,c),d(w,.557,1.17,.064,.459,.06,a);d(1.26,1.379,.769,.549,.227,.092,a,.018);for(const w of[1.095,1.396])d(w,1.19,1.715,.293,.048,.337,l);x(new ye(.139,.091,.229,12),h,2.001,1.274,1.842);for(let w=0;w<9;w++)x(new He(1,8,6).scale(.071,.21,.039),w%2?4882751:7509826,2.001+.1*ei(w*2.4),1.499,1.842+.1*us(w*2.4),.75,w*2.4);d(1.699,.429,-1.728,1.884,.182,.947,5851206,.031),d(1.699,1.04,-2.128,1.73,1.165,.136,2693656);for(let w=0;w<6;w++)for(const D of[-1,1])d(1.7+D*.714,.613+w*.183,-1.871,.365,.179,.612,w%2?9730153:8482142,.024);d(1.699,1.505,-1.873,1.213,.249,.613,11835e3,.03),d(1.699,1.671,-1.864,1.912,.138,.757,c,.026),d(1.699,2.397,-1.97,1.366,1.29,.432,12227191);for(let w=0;w<3;w++)x(new ye(.09,.09,.816,9),c,1.7,.614+w*.052,-1.641,0,0,Fi/2+w*.131);for(const w of[-.858,1.137,2.199])x(new ye(.079,.082,.213,12),l,w,w<0?1.101:1.851,-1.613);x(new ye(.018,.018,.335,8),c,0,2.834,.014),x(new ye(.097,.326,.188,28),f,0,2.673,.014),g(s);const M=new Qe({color:12380927,transparent:!0,opacity:.09,depthWrite:!1,side:2});for(const w of[-2.862,2.862])for(const D of[-1.13,1.13])_(new In(1.17,1.47),M,w,1.71,D).rotation.y=Fi/2;_(new In(1.814,1.49),M,1.12,1.8,2.376);const v=new ve;v.position.set(-1.882,0,2.354),s.add(v);for(let w=0;w<8;w++)d(.079+w*.158,1.39,0,.157,2.154,.103,w%2?u:2120027);for(const w of[-1,1]){for(const[D,X,ot]of[[.275,c,.063],[.211,f,.083]])x(new ye(D,D,.034,32),X,.632,1.895,ot*w,Fi/2);x(new He(.067,12,9),f,1.067,1.284,.113*w),d(.634,.642,w*.056,1.25,.099,.052,c)}g(v);const E=new bs(16760680,0,5.1,1.56),A=new bs(16738852,0,3.4,1.43);E.position.set(.06,2.38,.05),A.position.set(1.71,.939,-1.351),s.add(E,A);const C=new Qe({color:16768896});_(new He(.12,18,12),C,0,2.54,.014);for(const w of[-.858,1.137,2.199])_(new He(.042,8,6),C,w,w<0?1.245:1.993,-1.613).scale.y=1.7;const S=Array.from({length:9},(w,D)=>_(new wi(.122,1,10),new Qe({color:[16736801,16756272,16768102][D%3]}),1.34+D*.091,.859,-1.68+.061*ei(D))),T=new ve;s.add(T),x(new ye(.069,.11,.222,16),3171973,.584,1.274,1.82),x(new ye(.184,.091,.096,18),11758642,1.69,1.207,1.835),g(T);const B=[],R=[];for(let w=0;w<7;w++){const D=w*2.4,X=.236+.056*ei(w*3.42),ot=.185+.333*us(D),ht=new ve;T.add(ht),x(new ye(.006,.007,X,5),3695406,0,X/2,0);for(let J=0;J<6;J++)x(new He(.032,6,5),[16737140,l,15896614][w%3],.035*us(J*Fi/3),X,.035*ei(J*Fi/3));x(new He(.028,6,5),f,0,X+.02,0),g(ht),ht.position.set(.584,1.359,1.82),ht.rotation.set(ot,D,0,"YXZ"),B.push(ht);const pt=new ve;T.add(pt),x(new He(1,9,6).scale(.039,.054,.038),12679489,0,0,0),x(new He(1,9,6).scale(.042,.027,.042),c,0,.034,0),g(pt),pt.position.set(1.69+.102*ei(D),1.283+.009*w,1.835+.085*us(D)),pt.rotation.z=w,R.push(pt)}const H=v_(s,r);let O=!1,G=!0,z=!0;const I=w=>document.getElementById(w),F=()=>Math.abs(o.x+8)<2.95&&Math.abs(o.z-25)<2.41,Q=()=>cf(o.x+9.25,o.z-27.35)<2.71&&o.x>-11.04,W=()=>o.z>25.91&&o.z<27.75&&gn(o.x+9.25)<.89;function $(){!Q()||O&&W()||(O=!O)}I("door").onclick=$,I("lamp").onclick=()=>G=!G,I("hearth").onclick=()=>z=!z,I("sleep").onclick=()=>{n(),e("Morning · 07:00")},addEventListener("keydown",w=>{!H.active()&&!w.repeat&&w.code==="KeyE"&&$()});function tt(w){const D=F(),X=Q();return w("door",X&&(!O||!W()),O?"Close door":"Open door"),w("cabinet",D,"Cabinet"),w("lamp",D,G?"Lights off":"Lights on"),w("hearth",D&&o.x>-7.85&&o.z<25.67,z?"Put out":"Light hearth"),w("sleep",D&&o.x<-8.57&&o.z<26.03&&!Q(),"Sleep"),D||X}function k(w,D){H.update();for(let X=0;X<7;X++)B[X].visible=X<r.items[3],R[X].visible=X<r.items[2];v.rotation.y=he.damp(v.rotation.y,O?Fi/2:0,12,D),E.intensity=G?5.7:0,C.color.set(G?16768902:6443072),A.intensity=z?2+.39*ei(w*13)+.21*us(18*w):0;for(const[X,ot]of S.entries())ot.visible=z,ot.scale.y=.351+.119*ei(13*w+X)+.087*us(17*w+X*4),ot.position.y=.676+ot.scale.y/2,ot.rotation.z=.2*ei(w*9+X)}function j(w,D){return gn(w)>3.42||gn(D)>3.68?!1:gn(w)<3.19&&gn(D)<2.633&&(gn(w)>2.51||D<-1.98||D>1.966&&(gn(w+1.25)>.423||v.rotation.y<1.275)||D<.274&&w<-.99||D<-1.341&&w<.65||D<-1.047&&w>.539||w>.036&&D>1.181||w>.765&&w<1.765&&D>.48||v.rotation.y>.25&&D>.943&&gn(w+1.88)<.217)?!0:gn(gn(w+1.25)-.932)<.25&&gn(D-3.193)<.25}function Y(w,D){let X=o.x+8,ot=o.z-25;const ht=Math.max(1,Math.ceil(cf(w-o.x,D-o.z)/.09)),pt=(w-o.x)/ht,J=(D-o.z)/ht;for(let nt=0;nt<ht;nt++)j(X+pt,ot)||(X+=pt),j(X,ot+J)||(ot+=J);return[X-8,ot+25]}function U(w,D,X){return gn(w+8)<2.95&&gn(D-25)<2.41?2.29:gn(w+9.25)<1.14&&D>=27.41&&D<28.76?1.95+(D<28.22?.33:D<28.49?.25:.128):X}return{exhibit:H,inside:F,near:Q,context:tt,update:k,resolve:Y,floor:U,burning:()=>z}}const Tn=i=>document.getElementById(i),Qi=i=>Date.now()>=i.harvest;function y_(i,t,e,n,r,s){const{items:o,trail:a}=i,c=Tn("journal");let l="",u=0,h,f,m=!1,p=!1,x=!1;function d(){const g=jn.slice(0,4).map((Y,U)=>t.find(w=>w.lantern&&Ze(w.x,w.z)===U)),_=g.filter(Boolean).length,M=h?.lantern,v=h?.kind==="cairn"&&!h.fallen,E=v&&h.stack===8&&!M,A=h?.kind==="grove",C=t.filter(Y=>Y.kind==="grove"),S=E?Ze(h.x,h.z):null,T=[9,10,12].find(Y=>o[Y]),B=[4,5,6,7].find(Y=>o[Y]),R=Math.ceil((a.until-Date.now())/1e3),H=["forage","angler","glow","prism"].filter(i.active),O=document.body.classList.contains("below"),G=JSON.stringify([o,g.map(Boolean),m,p,!!f,v,M,E,S,A,h?.stack,C.map(Qi),a.food,R>0,H,O,a.games,a.saveWorms]);if(l===G)return;l=G,c.replaceChildren();function z(Y,U,w=c){const D=document.createElement(Y);return D.textContent=U,w.append(D),D}function I(Y,U,w,D){const X=z("button",Y,D);return X.disabled=!U,X.onclick=()=>{!X.isConnected||X.disabled||(w(),i.commit(t),l="",d())},X}z("h3","The four lanterns · "+_+" / 4"),z("p",_===4?"The northern lights are awake. Look up after dark.":"Stack 8 stones in each region. Bind each cairn with a wildflower and copper, iron or quartz to light a permanent travel lantern. Light all four to wake the northern lights.");const F=z("div","");F.className="stamps",g.forEach((Y,U)=>I((Y?"✦ ":"◇ ")+jn[U][0],!!Y&&!O,()=>i.visit(Y),F)),_&&z("p","Tap a lit lantern above to travel.");const Q=z("details",""),W=Object.entries(i.challenges),$=W.filter(([Y,[,U]])=>a.games[Y]>=U).length*10;z("summary","Little challenges · "+$+" / "+W.length*10+" pts",Q);for(const[Y,[U,w]]of W){const D=a.games[Y]||0;z("p",(D>=w?"✓ ":"◇ ")+U+" · "+D+"/"+w,Q)}if(E&&(g[S]?z("p","This region already has a lantern."):I("Light lantern · 1 flower + 1 mineral",!!T&&o[3]>0,()=>{o[T]--,o[3]--,r(h),e(_===3?"All four lit · look up tonight":"Lantern lit · travel unlocked")})),A?(I(Qi(h)?"Harvest · 3 apples + 1 acorn":"Growing apples · look for red fruit",Qi(h),()=>{Qi(h)&&(h.harvest=Date.now()+9e4,o[28]+=3,o[2]++,i.reward({...h,top:2.5}),e("Harvested 3 apples and an acorn"))}),I("Uproot grove · recover 1 acorn",!0,()=>{s(h),o[2]++,h=null,e("Grove cleared")})):f&&I("Plant a grove · 1 acorn + 1 flower",o[2]>0&&o[3]>0,()=>{n()&&(o[2]--,o[3]--,f=null,e("Planted · come back in a minute"))}),C.length){const Y=z("details","");z("summary","Visit a grove · "+C.filter(Qi).length+" / "+C.length+" ripe",Y),C.forEach((U,w)=>I(w+1+" · "+jn[Ze(U.x,U.z)][0]+(Qi(U)?" · Ripe":" · Growing"),!O,()=>i.visit(U),Y))}z("h3","Fishing · "+o[8]+" worms"),I(a.saveWorms?"Auto-bait off · saving worms":"Auto-bait on · 1 worm per cast",!0,()=>{a.saveWorms=!a.saveWorms}).setAttribute("aria-pressed",String(!a.saveWorms)),z("p","Bait brings quicker bites, bigger catches and more time to reel in. Dig for worms or cook two into worm soup for 6 minutes of free bait."),z("h3","Camp kitchen").id="kitchen",m||z("p","Cook by a lit campfire or cottage hearth. Find the glowing mushrooms in caves below deep pits."),pa.forEach(([Y,,U,w],D)=>{if(!a.food[D])return;const X=w==="prism",ot=I((X?"Drink":"Eat")+" · "+Y+" × "+a.food[D],!X||!i.active("prism"),()=>{a.food[D]--;const ht=Date.now(),pt=U*6e4;if(X){a.effects.prism=ht+3e4,Tn("pack").hidden=!0,e("Prism tea · 30 seconds");return}if(a.until=Math.max(ht,a.until)+pt,w)for(const J of w==="feast"?["forage","angler"]:[w])a.effects[J]=Math.max(ht,a.effects[J]||0)+pt;e(w?$s[w]:"Trail speed +35%")});ot.className=X?"tea":"meal",z("small",X?$s.prism:U+" min · "+($s[w]||"Trail speed +35%"),ot)}),R>0&&z("p","Trail speed +35% · active");for(const Y of H)Y!=="prism"&&z("p",$s[Y]+" · active");const k=z("details","");k.open=m||x,k.ontoggle=()=>{k.isConnected&&!m&&(x=k.open)};const j=pa.map((Y,U)=>{const w=u_(Y,o);return{recipe:Y,i:U,cost:w,enough:w.every(D=>D.have>=D.n)}}).sort((Y,U)=>Number(U.enough)-Number(Y.enough));z("summary","Recipe book · "+j.filter(Y=>Y.enough).length+" / "+pa.length+" ready",k),z("p","Ready recipes come first. Meals boost speed by 35%. Missing ingredients show where to look.",k),j.forEach(({recipe:Y,i:U,cost:w,enough:D})=>{const[X,,ot,ht]=Y,pt=U===0?"Bake acorn cakes":U===1?"Grill "+(B?["rainbow trout","yellow perch","lake char","moon carp"][B-4]:"fish"):ht==="prism"?"Brew prism tea":X,J=I(pt,m&&D,()=>{if(!(!m||w.some(nt=>!(o[nt.item]>=nt.n)))){for(const nt of w)o[nt.item]-=nt.n;a.food[U]++,e(X+" packed"),requestAnimationFrame(()=>Tn("kitchen")?.scrollIntoView({block:"start"}))}},k);J.className="dish",z("small",w.map(nt=>nt.n+" "+nt.name+(nt.have<nt.n?" ("+nt.place+")":" ✓")).join(" · "),J),z("small",(ot?ot+" min":"")+(ht?(ot?" · ":"")+$s[ht]:""),J)}),p?(z("h3","Cottage supplies · "+o[14]+" gold"),I("2 gold · 4 stones + 3 twigs",o[14]>=2,()=>{o[14]-=2,o[0]+=4,o[1]+=3,e("Supplies packed")}),I("3 gold · 2 acorns + 1 flower",o[14]>=3,()=>{o[14]-=3,o[2]+=2,o[3]++,e("Seeds packed")})):o[14]&&z("p","Spend gold on seeds and supplies at the cottage porch."),!f&&!A&&z("p","On flat ground, plant an acorn and a flower. Apples ripen after a minute and grow back every 90 seconds after picking.")}return Tn("project").onclick=()=>{Tn("pack").hidden=!1,Tn("travel").hidden=Tn("panel").hidden=!0,Tn("pack").scrollTop=0,l="",d(),m&&Tn("kitchen").scrollIntoView({block:"start"})},(g,_,M,v,E=!1)=>{h=g,f=_,m=M,p=E;const A=m?"Cook":E&&o[14]?"Supplies":g?.kind==="grove"?Qi(g)?"Harvest":"Grove":g?.kind==="cairn"&&g.stack===8&&!g.fallen&&!g.lantern?"Lantern":f&&o[2]&&o[3]?"Plant":"";Tn("project").hidden=!v||!A,Tn("project").textContent!==A&&(Tn("project").textContent=A),!Tn("pack").hidden&&performance.now()>u&&(u=performance.now()+180,d())}}const{sin:Ae,cos:an,hypot:Ks,abs:Bn,atan2:oa}=Math,Ki=i=>document.getElementById(i);function S_(i,t,e,n,r,s,o,a){const c=t.position,l=new q,u=[],h=[],f=new yn(1,2),m=new ye(.074,.085,.91,9),p=new He(1,12,12),x=p.attributes.position;for(let V=0;V<x.count;V++){const b=x.getY(V),y=(1-b)*.71;x.setXYZ(V,x.getX(V)*y+.25*b*b,b,x.getZ(V)*y)}const d=new Map;function g(V,b,y,N,K,ft,at=1,wt=1,vt=1,It=!1){d.has(y)||d.set(y,It?new Qe({color:y}):new Ee({color:y}));const Ft=new jt(b,d.get(y));return Ft.position.set(N,K,ft),Ft.scale.set(at,wt,vt),V.add(Ft),Ft}const _=new bs(16751164,0,10,1.65);i.add(_);let M=!1,v=null,E=null,A=0,C=0,S=0;function T(V,b,y){return Math.max(Bn(V),Bn(b))>85||Bn(V+8)<3.35+y&&Bn(b-25)<3.97+y||b>28&&b<37&&Bn(V+1.65-.24*(b-29))<.29+y?!1:!Ln.some(([N,K,ft])=>Bn(N-V)<ft+y&&Ks(N-V,K-b)<ft+y)}function B(){const V=oa(l.x,l.z);for(const b of[3.6,3.1,4.2,2.6,4.8]){const y=c.x+Ae(V)*b,N=c.z+an(V)*b,K=Ct(y,N);if(re(y,N)>.01||K<.52||Bn(oa(K-c.y+.35,b)-Math.asin(l.y))>.56||!T(y,N,.88)||u.some(at=>Ks(y-at.x,N-at.z)<1.82))continue;let ft=0;for(let at=0;at<8;at++)ft=Math.max(ft,Bn(Ct(y+.67*an(at*.785),N+.67*Ae(at*.785))-K));if(ft<.216)return{x:y,y:K,z:N}}}function R(V){if(!E)return;const b={...E,kind:V,group:new ve,stack:0,top:-.063,lit:!1};return b.group.position.set(b.x,b.y,b.z),i.add(b.group),u.push(b),M||n(),ju(u),b}function H(V){V.kind!=="grove"&&s.reclaim(V),i.remove(V.group),u.splice(u.indexOf(V),1),ju(u)}function O(){if(v){if(v.lantern||v.kind==="grove")return;if(v.kind==="fire"||v.fallen||v.stack===8){H(v);return}}if(!M&&!s.spend(1,0))return;const V=v||R("cairn");if(!V)return;const b=V.stack++,y=.63-.058*b,N=.173-.008*b,K=[6643803,11441795,7108983,11510931,8873816,12500658,5662580,14396534][b];g(V.group,f,K,.03*Ae(b*4),V.top+N,0,y,N,y*.76).rotation.set(.045*Ae(b),b*1.26,.05*an(b)),V.top+=N*1.93,M||e.message(V.stack===8?"Cairn complete · light a lantern":V.stack+" / 8 stones")}const G=new li(.27),z=new ye(.07,.17,1.7,6),I=new yn(1,1),F=new ee,Q=[],W=[];for(let V=0;V<160;V++){const b=V*2.4,y=.32+.64*Math.sqrt(V%29/29),N=an(b)*y,K=Ae(b)*y,ft=1.78+.87*(1-y)+.41*Ae(13*V),at=.29*an(b),wt=.29*Ae(b),vt=new Pt([6190640,10721084,7638069,11899969,4220467][V%5]);for(const It of[-1,1]){Q.push(N,ft,K,N+at*.64+It*wt*.36,ft+.08,K+wt*.64-It*at*.36,N+at,ft+.17*Ae(V*7),K+wt);for(let Ft=0;Ft<3;Ft++)W.push(vt.r,vt.g,vt.b)}}F.setAttribute("position",new qt(Q,3)),F.setAttribute("color",new qt(W,3)),F.computeVertexNormals();const $=new Ee({vertexColors:!0,side:2});function tt(V){V.lantern=!0;const b=[16760148,7798706,16742218,8451327][Ze(V.x,V.z)],y=document.createElement("i");y.className="lanternPin",y.style.cssText="left:"+(50+V.x*.38)+"%;top:"+(50+V.z*.38)+"%;background:#"+b.toString(16),Ki("map").append(y),V.beacon=g(V.group,G,b,0,V.top+.49,0,.8,1.42,.8,!0);const N=new Af({map:U,color:b,depthWrite:!1,transparent:!0,opacity:.58,blending:2}),K=new rd(N);K.scale.setScalar(2.3),V.beacon.add(K)}const k=document.createElement("canvas");k.width=k.height=64;const j=k.getContext("2d"),Y=j.createRadialGradient(32,32,0,32,32,32);Y.addColorStop(0,"white"),Y.addColorStop(1,"#ffffff00"),j.fillStyle=Y,j.fillRect(0,0,64,64);const U=new hc(k);function w(){const V=R("grove");V.planted=Date.now(),V.harvest=V.planted+6e4,g(V.group,z,5780519,0,.86,0,.69,1.09,.69),V.group.add(new jt(F,$));for(let b=0;b<7;b++){const y=an(b*2.4)*.56,N=Ae(b*2.4)*.56,K=1.62+b*.124;g(V.group,z,6570282,y*.5,K-.34,N*.5,.34,.52,.34).quaternion.setFromUnitVectors(new q(0,1,0),new q(y,.68,N).normalize()),g(V.group,I,b%2?3622689:6121766,y,K,N,.51,.35,.54).rotation.y=b,g(V.group,G,15769736,y*2,.106,N*2,.41,.5,.45)}V.fruit=new ve,V.group.add(V.fruit);for(let b=0;b<7;b++){const y=.91*an(b*2.4),N=.91*Ae(b*2.4),K=1.34+b*.124;g(V.fruit,I,b%2?12133154:15484974,y,K,N,.091,.086,.091),g(V.fruit,I,8491310,y+.036,K+.091,N,.066,.021,.034).rotation.z=.48}return V}function D(V){for(const b of u)b.group.position.set(c.x+Fe(b.x-c.x),b.y,c.z+Fe(b.z-c.z)),b.beacon?(b.beacon.rotation.y=A,b.beacon.position.y=b.top+.52+.071*Ae(A*2)):b.kind==="grove"?(b.group.scale.setScalar(.18+.82*Zt((Date.now()-b.planted)/6e4)),b.fruit.visible=Qi(b)):b.kind==="cairn"&&(!b.fallen&&b.stack>=3&&V&&Ks(c.x-b.x,c.z-b.z)<.81&&Bn(c.y-1.72-b.y)<.72&&(b.fallen=!0,b.fell=A,s.commit(u),e.message("Cairn toppled · gather the stones")),b.fallen&&b.group.children.forEach((y,N)=>{const K=Zt((A-(b.fell??-2)-N*.023)/.78),ft=N*2.4,at=.42+N*.16,wt=Ae(ft)*at,vt=an(ft)*at,It=Ct(b.x+wt,b.z+vt)-b.y+.112;y.position.set(wt*K,It+(1-K*K)*(.08+N*.28-It)+.18*Bn(Ae(K*6.28)),vt*K),y.rotation.z=K*.17,y.rotation.y=N*1.26+K}))}function X(){if(!M&&!v&&!s.spend(2,3))return;const V=v||R("fire");if(V){if(!V.flames){for(let b=0;b<12;b++){const y=b*Math.PI/6,N=.612*Ae(y),K=.612*an(y);g(V.group,f,b%2?6445908:9668987,N,Ct(V.x+N,V.z+K)-V.y+.06,K,.21,.158,.19).rotation.y=y}for(let b=0;b<6;b++)g(V.group,m,b%2?4662554:6634276,0,.134+b*.046,0).rotation.set(Math.PI*.5,b*1.96,.14,"YXZ");V.flames=new ve,V.group.add(V.flames);for(let b=0;b<17;b++){const y=g(V.flames,p,[16731664,16755738,16771963][b%3],0,0,0,1,1,1,!0);y.material.transparent=!0,y.material.depthWrite=!1,y.material.opacity=.79,y.renderOrder=3+b%3}}V.lit=!V.lit,M||e.message(V.lit?"Campfire lit":"Fire out")}}function ot(){let V=1/0;_.intensity=0;for(const b of u){if(!b.flames||(b.lit&&(C===2||C===3)&&(b.lit=!1,s.commit(u),e.message("Rain put out the fire")),b.flames.visible=b.lit,!b.lit))continue;const y=c.distanceTo(b.group.position);y<V&&(_.position.set(b.x,b.y+.93,b.z),V=y,_.intensity=7+.85*Ae(A*15)+.67*an(A*23)),b.flames.children.forEach((N,K)=>{const ft=(A*(.7+.14*an(K))+K*.392)%1;if(K>=10)N.scale.setScalar(.019*(1-ft)),N.position.set(.27*an(K)+ft*S,.55+ft*1.64,.24*Ae(K+A));else{const at=.32+.113*Ae(13*A+K)+.064*an(A*17+K*4)-.05*(K%3);N.scale.set(.163,at,.174),N.position.set(.227*an(K*2.4)+at*S,.26+at,.214*Ae(K*2.4)),N.rotation.z=-S*.43+.27*Ae(A*9+K)}})}}const ht=new ee,pt=[],J=[];for(const V of[-1,1])for(const[b,y]of[[[V*.54,.11,.428],V>0?16776168:16770477],[[0,-.14,.43],15035191]]){pt.push(0,0,-.72,V*.044,0,.49,...b);for(let N=0;N<3;N++)J.push(...new Pt(y).toArray())}ht.setAttribute("position",new qt(pt,3)),ht.setAttribute("color",new qt(J,3)),ht.computeVertexNormals();const nt=new Ee({side:2,vertexColors:!0});function Z(){s.trail.planes=h.filter(V=>V.landed).map(({x:V,z:b,angle:y,wet:N})=>({x:V,z:b,angle:y,wet:N})),s.save()}for(const V of s.trail.planes){if(V.wet&&Date.now()-V.wet>6e4)continue;const b=new jt(ht,nt);b.rotation.y=-V.angle,i.add(b),h.push({...V,m:b,landed:!0})}h.length!==s.trail.planes.length&&Z();function it(){const V=new jt(ht,nt);V.position.copy(c).addScaledVector(l,.85),V.position.y-=.18,i.add(V),h.push({m:V,born:A,angle:oa(l.x,-l.z),vy:l.y*7+1.7,turn:h.length%2?1:-1,distance:0}),h.length>24&&(i.remove(h.shift().m),Z())}function st(V){for(const b of[...h]){const y=b.m,N=y.position,K=A-b.born;if(b.landed){if(N.x=c.x+Fe(b.x-c.x),N.z=c.z+Fe(b.z-c.z),N.y=Ct(b.x,b.z)-re(b.x,b.z)+.104,b.wet){const zt=Zt((b.wet+6e4-Date.now())/12e3);y.scale.setScalar(zt),N.y=pr(N.x,N.z,A,S)+.025,zt||(i.remove(y),h.splice(h.indexOf(b),1),Z())}continue}const ft=8.9*Math.exp(-.21*K)+2,at=b.turn*(.2+.14*Ae(K*2.6));b.angle+=V*at*(.65+S),b.vy=he.damp(b.vy,-.71-.082*K+.26*Ae(K*3),2.2,V);const wt=S*(2.4+.9*Ae(A*2.7)),vt=Ae(b.angle)*ft+wt,It=-an(b.angle)*ft-.38*wt;N.x+=V*vt,N.z+=V*It,N.y+=V*(b.vy+.26*wt*Ae(K*2.2)),b.distance+=V*Ks(vt,It),y.rotation.set(oa(b.vy,ft),-b.angle,-at,"YXZ"),N.x=c.x+Fe(N.x-c.x),N.z=c.z+Fe(N.z-c.z);const Ft=Fe(N.x),_t=Fe(N.z),St=Ct(Ft,_t)-re(Ft,_t);(N.y<Math.max(.03,St+.12)||Math.max(Bn(Ft),Bn(_t))<85&&!T(Ft,_t,.08)&&N.y<St+4.6)&&(b.landed=!0,b.wet=St<0&&!re(Ft,_t)?Date.now():0,b.x=Ft,b.z=_t,Z(),b.distance>=20&&s.score("plane"),N.y=Math.max(.04,St+.104),y.rotation.x=y.rotation.z=0,b.wet&&yi(N.x,N.z,A))}}function lt(V,b,y){const N=Ki(V);N.hidden=!b,y&&N.lastChild.textContent!==y&&(N.lastChild.textContent=y)}M=!0;for(const V of s.initial)if(E={x:V.x,y:V.y,z:V.z},v=V.kind==="grove"?w():R(V.kind),V.kind==="grove")v.planted=V.planted,v.harvest=V.harvest;else if(V.kind==="cairn"){for(let b=0;b<V.stack;b++)O();V.lantern&&tt(v),v.fallen=V.fallen}else X(),v.lit=V.lit;M=!1,E=v=null;const P=y_(s,u,e.message,w,tt,H);let xt=16;function gt(V=!1){t.getWorldDirection(l);const b=r.context(lt),y=!a.active()&&re(c.x,c.z)<.1&&!b&&!o.aboard()&&e.available();o.update(A,S,xt,C,y,lt);const N=y&&!o.fishing(),K=!b&&!o.aboard()&&!o.fishing()&&Ct(c.x,c.z)>.18&&c.y-Ct(c.x,c.z)<2.12;if(a.update(A,K&&!y,u,lt)||re(c.x,c.z)>.25){P(null,null,!1,!1),s.update(A,!1);for(const wt of["boat","skip","cairn","fire","plane"])lt(wt,!1);Ki("play").hidden=!Array.from(Ki("play").children).some(wt=>!wt.hidden);return}const at=C===2||C===3;v=K&&u.find(wt=>{const vt=wt.x-c.x,It=wt.z-c.z,Ft=Ks(vt,It);return Ft<5.45&&(Ft<1.4||vt*l.x+It*l.z>Ft*.72)}),E=K&&!v&&!N&&u.length<40&&B(),P(v,E,v?.lit||r.inside()&&r.burning(),!0,b),s.update(A,K&&!y&&!v,V&&K),lt("boat",N),lt("skip",N),lt("cairn",v?!v.lantern&&v.kind!=="grove"&&(v.fallen||v.kind==="fire"||v.stack===8||s.items[0]>0):E&&s.items[0]>0,v?v.kind==="fire"?"Pack up":v.fallen?"Recover stones":v.stack===8?"Take down":"Add stone":"Build cairn"),lt("fire",v?v.kind==="fire"&&!at:E&&!at&&s.items[0]>=2&&s.items[1]>=3,v?v.lit?"Put out":"Relight":"Campfire"),lt("plane",K&&!N&&!at&&l.y>-.72&&T(c.x+l.x,c.z+l.z,.06),"Fly plane"),Ki("play").hidden=!Array.from(Ki("play").children).some(wt=>!wt.hidden)}for(const[V,b]of[["cairn",O],["fire",X],["plane",it]])Ki(V).onclick=()=>{gt(),Ki(V).hidden||(b(),V!=="plane"&&s.commit(u)),gt()};function Mt(V,b,y,N,K,ft){xt=K,A=V,C=N,S=y,D(ft>.01),ot(),st(b),gt(ft>.01)}return Mt.underground=()=>P(null,null,!1,!1),Mt}const{sin:fs,cos:aa,hypot:zl,PI:uf}=Math,Oi=(i,t)=>Ct(i,t)-re(i,t),kl=()=>new q;function b_(){const i=[];for(const s of[-1,1])for(const o of[-1,1])i.push({end:s,side:o,at:kl(),from:kl(),to:kl(),swing:!1,offset:(o===1?.5:0)+(s===1?.75:0)});let t=null,e=0,n=0;function r(s,o,a){const c=t?s.x-t.x:0,l=t?s.z-t.z:0,u=t?Math.atan2(fs(s.dir-t.dir),aa(s.dir-t.dir)):0,h=zl(c,l),f=zl(h/o,.52*u),m=a?h/a:0;n=he.damp(n,Zt((m-1)/3),10,a);const p=.94+n*1.18;e+=f/p;for(const x of i){const{end:d,side:g}=x,_=(e+x.offset+n*(g*.144+d*.085)+2)%1,M=.61-.32*n,v=d*.44,E=g*.146,A=s.x+o*(v*aa(s.dir)+E*fs(s.dir)),C=s.z+o*(E*aa(s.dir)-v*fs(s.dir)),S=zl(x.at.x-A,x.at.z-C)/o;if(!t)x.at.set(A,Oi(A,C),C);else if(x.recover||!x.swing&&S>.65&&_<M){x.recover||(x.from.copy(x.at),x.recover=0,x.swing=!0);const T=x.recover=Math.min(1,x.recover+a/.115);x.to.set(A,Oi(A,C),C),x.at.lerpVectors(x.from,x.to,T*T*(3-2*T)),x.at.y+=.12*o*fs(uf*T),T===1&&(x.recover=0,x.swing=!1)}else if(f>2e-4&&_>=M){x.swing||(x.from.copy(x.at),x.swing=!0);const T=(_-M)/(1-M),B=Zt((1-T)*(1-M)+M*.5,0,.66)*p*o,R=s.dir+Zt(u*.42/Math.max(f,.001),-.49,.49);x.to.set(A+aa(R)*B*h/(f*o),0,C-fs(R)*B*h/(f*o)),x.to.y=Oi(x.to.x,x.to.z),x.at.lerpVectors(x.from,x.to,T*T*(3-2*T)),x.at.y=Math.max(x.at.y,Oi(x.at.x,x.at.z))+o*(.119+.165*n)*fs(uf*T)}else x.swing&&(f>2e-4&&x.at.copy(x.to),x.swing=!1),x.at.y=Oi(x.at.x,x.at.z)}return t={x:s.x,z:s.z,dir:s.dir},{cycle:e,feet:i,speed:m,run:n}}return r}const{sin:be,cos:Pn,hypot:ec,PI:La}=Math,we=(...i)=>new q(...i),w_=we(0,-1,0),E_=we(0,1,0),T_=new Ee({vertexColors:!0,roughness:1,flatShading:!0,side:2}),Is=2169381,Ts=15059351;function A_(i){const t=-.44999999999999996,e=29+.99*5,n=Ct(t,e)+1.085,r=Ue(i,"Raven"),s=Ue(r,"Breast",0,.25),o=Ue(s,"Head",.14,.095),a=[],c=2565688;Be(s,c,[[-.49,-.042,.009,.07],[-.19,0,.061,.067],[0,0,.14,.125],[.14,0,.113,.091],[.207,.041,0,0]]),Be(o,c,[[-.115,0,0,0],[-.022,.014,.107,.099],[.071,.019,.076,.073],[.097,0,0,0]]),Be(o,4801873,[[.055,.009,.047,.053],[.175,.002,.024,.025],[.219,-.03,0,0]]);const l=bc(o,.04,.036,.088,.019);for(const f of[-1,1]){Wn(r,we(-.045,.2,.053*f),we(0,.015,.053*f),.022,.011,Is),Wn(r,we(-.04,.015,.053*f),we(.082,.01,.053*f),.015,.005,Is);const m=Ue(s,"Wing",.084,.034,.081*f);Be(m,3486535,[[-.43,.013,0,0],[-.18,0,.076,.063],[-.056,0,.09,.052],[.026,0,0,0]]);const p=Ue(m,"Primaries",-.225,0);for(let x=0;x<5;x++){const d=(x-2)*.026;Be(p,x%2?2565429:1645096,[[-.36+.023*x,d*2.35,0,0],[0,d,.029,.02],[.094,d,0,0]],4)}a.push({wing:m,tips:p,side:f})}Sc(r);let u=0,h=0;return(f,m,p,x)=>{const d=ec(x.x-t,x.z-e);!u&&d<2.6&&f>h&&(u=.001),u&&(u+=m,u>=9&&(u=0,h=f+3));const g=u*2*La/9,_=Zt(Math.min(u,9-u)*4);r.position.set(t+7*be(g),n+6*be(g*.5)+_*.09*be(f*14),e-10*(1-Pn(g))),r.rotation.y=Math.atan2(10*be(g),7*Pn(g)),s.rotation.z=.48*(1-_)+.018*be(f*4)+_*.26*Pn(g*.5),o.rotation.y=(1-_)*Zt(Math.atan2(e-x.z,x.x-t),-1.25,1.25),o.rotation.z=-.42*(1-_)+.34*Math.max(0,be(1.8*f))**8;for(const{wing:M,tips:v,side:E}of a)M.rotation.set(E*_*(.85*be(f*14)+.17),E*_*1.52,0,"XYZ"),v.rotation.y=E*_*(-.34+.27*Pn(f*14)),v.scale.x=.55+.45*_;l(f,p,d<4)}}function Ue(i,t,e=0,n=0,r=0){const s=new od;return s.name=t,s.position.set(e,n,r),i.add(s),s}function Be(i,t,e,n=8){const r=[],s=[];let o;for(const[c,l,u,h,f=0]of e){const m=Array.from({length:n},(p,x)=>{const d=x*La*2/n;return[c,l+Pn(d)*u,f+be(d)*h]});if(o)for(let p=0;p<n;p++){const x=(p+1)%n,d=new Pt(t).multiplyScalar(.84+.22*Pn((p+.5)*La*2/n));r.push(...o[p],...o[x],...m[p],...m[p],...o[x],...m[x]);for(let g=0;g<6;g++)s.push(...d.toArray())}o=m}const a=new ee;a.setAttribute("position",new qt(r,3)),a.setAttribute("color",new qt(s,3)),a.computeVertexNormals(),i.userData.parts??=[],i.userData.parts.push(a)}function Wn(i,t,e,n,r,s){const o=e.clone().sub(t),a=new ye(r,n,o.length(),6).toNonIndexed();a.deleteAttribute("uv");const c=t.clone().lerp(e,.5);a.applyQuaternion(new gr().setFromUnitVectors(E_,o.normalize())).translate(...c.toArray());const l=new Pt(s),u=new Float32Array(a.attributes.position.count*3);for(let h=0;h<u.length;h+=3)l.toArray(u,h);a.setAttribute("color",new De(u,3)),i.userData.parts??=[],i.userData.parts.push(a)}function Sc(i){i.traverse(t=>{if(!t.userData.parts)return;const e=new jt(_o(t.userData.parts),T_);e.receiveShadow=!0,t.add(e),delete t.userData.parts})}function bc(i,t,e,n,r){const s=new Qe({color:Is}),o=new ve;i.add(o),o.position.set(t,e,0);for(const a of[-1,1]){const c=new jt(new li(r),s);c.position.z=n*a,c.scale.set(1.24,.74,.77),o.add(c)}return(a,c,l)=>{o.scale.y=1-.95*Math.pow(Math.max(0,Pn(a*1.59)),220),s.color.set(Is).lerp(new Pt(l?16730642:16758342),1-c)}}function C_(i,t,e){const n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(w_,n.normalize()),i.position.copy(t)}function R_(i,t,e,n){const r=Ue(i,t===1?"Shoulder":"Hip"),s=Ue(r,t===1?"Carpus":"Hock"),o=Ue(s,"Hoof"),a=Ue(o,"Fetlock"),c=we(0,-1,0);Wn(r,we(0,.058,0),c,t===1?.11:.15,.048,n),Wn(s,we(0,.06,0),c,.053,.027,6502444),Wn(o,we(0,.075,0),c,.034,.026,3678758),Be(a,Is,[[-.049,.04,0,0],[-.027,.044,.044,.04],[.072,.033,.034,.043],[.103,.01,0,0]],6);const l=[r,s,o];function u(h,f,m){const p=f.clone().add(we(-.038,.158+m*.028,0)),x=p.clone().sub(h),d=x.length(),g=we(-x.y,x.x,0).normalize(),_=Math.sqrt(Math.max(.003,.488**2-d**2*.25)),M=h.clone().lerp(p,.52).addScaledVector(g,_*(t===1?.42:-.85)),v=[h,M,p,f.clone().add(we(0,.055,0))],E=new gr;for(let A=0;A<3;A++){const C=l[A];C_(C,v[A],v[A+1]);const S=C.quaternion.clone();if(A){const T=E.clone().invert();C.position.sub(v[A-1]).applyQuaternion(T),C.quaternion.premultiply(T)}E.copy(S),C.children.find(T=>T.isMesh).scale.y=C.scale.y,C.scale.y=1}a.position.copy(f).sub(p).applyQuaternion(E.clone().invert()),a.quaternion.copy(E).invert()}return u}function P_(i,t,e){const n=Ue(i,"Stag"),r=Ue(n,"Spine"),s=Ue(r,"Neck",.377,.054),o=Ue(s,"Skull",.567,.025),a=t?8601639:11231805;n.scale.setScalar(e),Be(r,a,[[-.712,.052,0,0],[-.625,.021,.189,.17],[-.448,.008,.268,.212],[-.256,.02,.207,.157],[.058,-.021,.232,.194],[.32,-.01,.307,.206],[.49,.027,.267,.177],[.602,.03,.112,.132],[.614,.053,0,0]]),Be(r,14402203,[[-.4,-.132,0,0],[.236,-.206,.082,.135],[.48,-.15,0,0]]);const c=Ue(r,"Tail",-.636,.127);Be(c,Ts,[[-.206,-.128,0,0],[-.07,-.046,.072,.064],[.032,0,0,0]]),Be(s,a,[[-.09,0,.132,.143],[.094,-.008,.224,.168],[.348,.002,.142,.119],[.594,.023,.093,.095]]),Be(s,Ts,[[.132,-.157,0,0],[.32,-.116,.044,.069],[.54,-.071,0,0]]),Be(o,a,[[-.124,.036,0,0],[-.064,.028,.151,.104],[.062,.033,.158,.123],[.168,.019,.098,.086],[.31,-.027,.057,.057]]),Be(o,Is,[[.281,-.015,.054,.062],[.33,-.021,.044,.059],[.353,-.025,0,0]]),Be(o,Ts,[[.026,-.067,0,0],[.121,-.084,.032,.072],[.3,-.071,0,0]]);const l=[],u=bc(o,.117,.057,.104,.027);for(const p of[-1,1]){const x=Ue(o,"Pinna",-.029,.127,p*.068);if(l.push(x),Be(x,a,[[0,0,.023,.026],[.116,0,.057,.039],[.251,.032,0,0]],6),Be(x,13797992,[[.037,0,0,0,p*.02],[.115,.005,.04,.016,p*.033],[.222,.031,0,0,p*.016]],5),t){let d=we(.031,.129,.062*p);for(const[g,[_,M,v]]of[[.045,.244,.111],[-.136,.396,.166],[-.219,.539,.214],[-.186,.71,.286]].entries()){const E=we(_,M,v*p);Wn(o,d,E,.033-.006*g,g===3?.001:.027-.006*g,4664617),g<3&&Wn(o,E,we(_+.145,M+.104+g*.055,p*(v+.069)),.019,.001,6504242),d=E}}}const h=b_(),f=[-1,1].flatMap(p=>[-1,1].map(x=>R_(n,p,x,a)));Sc(n);let m=.65;return(p,x,d,g,_)=>{const{feet:M,cycle:v,speed:E,run:A}=h(p,e,d);n.position.set(p.x,Oi(p.x,p.z),p.z),n.rotation.y=p.dir,n.visible=ec(_.x-p.x,_.z-p.z)<53;const C=v*2*La,S=Zt(E*2),T=(Oi(p.x+.44*Pn(p.dir),p.z-.44*be(p.dir))-Oi(p.x-.44*Pn(p.dir),p.z+.44*be(p.dir)))/.88;r.rotation.z=Zt(Math.atan(T),-.39,.39)+.095*A*be(C),r.position.y=.98+.012*be(x*2.1)+S*(.022*Pn(2*C)+.074*A*be(C)),r.scale.z=1+.026*be(x*2.1);const B=p.fear>0||ec(_.x-p.x,_.z-p.z)<6,R=!B&&E<.07&&be(x*.65)<-.06;m=he.damp(m,(R?-1.19:B?1.19:.82)-A*.64,5,d),s.rotation.z=m+.052*be(C)*S+.024*Pn(x*2.1),R&&(r.position.y-=.087*Zt(-m));const H=Math.atan2(p.z-_.z,_.x-p.x)-p.dir;o.rotation.set(0,B&&!p.fear?Zt(Math.atan2(be(H),Pn(H)),-.72,.72):.147*be(x*1.4),-m-(R?1.08:.41)+.055*be(x*2),"YXZ"),l.forEach((G,z)=>G.rotation.set(0,(z?1:-1)*(.64+.22*be(x*3+z)**13),1.59+.12*be(x+z)+.48*A,"YXZ")),c.rotation.z=A*-.9+.21*be(x*3)**11,u(x,g,B),n.updateMatrix(),r.updateMatrix();const O=n.matrix.clone().invert();M.forEach((G,z)=>{const I=we(G.end*.44,.012,G.side*.138).applyMatrix4(r.matrix),F=G.at.clone().applyMatrix4(O);f[z](I,F,A)})}}function D_(i,t){const e=Ue(i,"Hare"),n=Ue(e,"Back"),r=Ue(n,"Skull",.173,.146);e.visible=!1,Be(n,t,[[-.254,.032,0,0],[-.195,.022,.138,.129],[-.046,.018,.176,.14],[.137,.027,.103,.083],[.2,.092,0,0]]),Be(n,Ts,[[-.305,.068,0,0],[-.233,.061,.064,.052],[-.16,.058,0,0]]),Be(r,t,[[-.122,0,0,0],[0,.014,.126,.113],[.089,0,.074,.076],[.154,-.037,0,0]]);const s=bc(r,.052,.043,.103,.022),o=[];for(const a of[-1,1]){const c=Ue(r,"Ear",-.044,.092,a*.043);Be(c,t,[[0,0,.018,.02],[.149,0,.043,.034],[.32,.01,0,0]]),Be(c,14129276,[[.027,0,0,0,a*.022],[.132,.006,.031,.017,a*.023],[.277,0,0,0,a*.012]]);const l=Ue(n,"Haunch",-.156,.038,.083*a),u=Ue(l,"Ankle",.06,-.122),h=Ue(n,"Foreleg",.12,.011,.067*a);Wn(l,we(),u.position,.085,.043,t),Wn(u,we(),we(-.113,-.074,0),.046,.023,t),Wn(u,we(-.113,-.074,0),we(.047,-.08,0),.028,.023,Ts),Wn(h,we(),we(.045,-.168,0),.035,.02,t),Wn(h,we(.045,-.168,0),we(.125,-.174,0),.02,.022,Ts),o.push({ear:c,thigh:l,ankle:u,fore:h})}return Sc(e),(a,c,l)=>{e.visible=!0;const u=Math.pow((1+Pn(a.phase))*.5,1.35)*Zt(a.speed*1.6),h=be(a.phase)*Zt(a.speed);e.position.set(a.x,Oi(a.x,a.z),a.z),e.rotation.y=a.dir,n.position.y=.178+u*(.219+.032*a.speed)+.006*be(c*5),n.rotation.z=-h*.25,r.rotation.z=.11+.051*be(c*7)+h*.153,o.forEach(({ear:f,thigh:m,ankle:p,fore:x},d)=>{f.rotation.set(0,d?.28:-.28,1.75+u*.87+.32*be(c*3+d)**11,"YXZ"),m.rotation.z=-u*.79,p.rotation.z=u*.59,x.rotation.z=u*.89-h*.239}),s(c,l,!!a.fear)}}const{sin:la,cos:Qs,hypot:Ia,abs:ms,atan2:Gl}=Math;function Ui(i,t,e,n=!1){return{x:i,z:t,homeX:i,homeZ:t,dir:e,goal:e,rabbit:n,speed:0,fear:0,next:0,phase:0,rest:0}}function ff(i,t){return re(i,t)>.52||Ia(i,t)>66||Ct(i,t)<.54||ms(i+8)<4.15&&ms(t-25)<4.8||t>28&&t<38&&ms(i+1.65-.24*(t-29))<.94?!1:!Ln.some(([e,n,r])=>ms(i-e)<r+.52&&Ia(i-e,t-n)<r+.52)}function hf(i,t,e,n,r,s,o){const a=i.x-t.x,c=i.z-t.z,l=Ia(a,c),u=e>6?14:e>2?8.5:e>.2?3.15:2.1,h=Gl(-c,a),f=Gl(i.z-i.homeZ,i.homeX-i.x),m=o===3||o===2||s<5||s>21,p=ms(s-6)<2||ms(s-18)<2;if(i.fear=Math.max(0,i.fear-n),l<u*(i.rabbit?.8:1)&&(i.fear=i.rabbit?1.85:2.9),i.fear>0)i.goal=h+.25*la(r*3),i.next=r+1.6,i.rest=r+.45;else if(r>=i.next){const T=Ia(i.x-i.homeX,i.z-i.homeZ);i.goal=T>(m?3:13)?f:i.dir+Math.random()*3.6-1.8,i.rest=r+(m?7:p?.7:2)+Math.random()*4,i.next=i.rest+2+Math.random()*5}const x=i.fear?i.rabbit?4.8:6.35:r<i.rest?0:i.rabbit?1.1:.68,d=.6+i.speed*.17;let g=null;for(const T of[0,.42,-.42,.85,-.85,1.36,-1.36,2,-2,Math.PI]){const B=i.goal+T;if(ff(i.x+Qs(B)*d,i.z-la(B)*d)){g=B;break}}const _=(g??f)-i.dir,M=Gl(la(_),Qs(_)),v=n*(i.fear?5.6:1.68);x>0&&(i.dir+=Math.max(-v,Math.min(v,M)));const E=g===null?0:x*Math.max(0,Qs(M));if(i.speed+=(E-i.speed)*(1-Math.exp(-9*n)),i.speed<.025){i.speed=0;return}const A=i.speed*n*(i.rabbit?1+.94*Qs(i.phase):1),C=i.x+Qs(i.dir)*A,S=i.z-la(i.dir)*A;if(!ff(C,S)){i.speed=0,i.goal=g??f;return}i.x=C,i.z=S,i.phase+=i.speed*n*(i.rabbit?6:3.2)}const{sin:Dr,cos:to,hypot:Lr,atan2:ca,exp:L_}=Math;function I_(){const i=[];let t,e;return(n,r,s,o,a)=>{const c=s&&r?(s.x-t)/r:0,l=s&&r?(s.z-e)/r:0;t=s?.x,e=s?.z;const u=Lr(c,l),h=u>.1&&u<5,f=h?c/u:0,m=h?l/u:0;for(let p=0;p<2;p++)for(let x=0;x<4;x++){const d=n*.151+p*2.4-x*.205,g=5+.18*Dr(x*2),_=(p?17:11)+g*Dr(d),M=(p?-10:14)+3.2*to(d)+.21*Dr(x*4),v=p*4+x,E=i[v]??={x:_,z:M,yaw:ca(3.2*Dr(d),g*to(d))};let A=(_-E.x)*1.45+g*.151*to(d),C=(M-E.z)*1.45-3.2*.151*Dr(d);const S=Math.max(1,Lr(A,C)/1.85);if(A/=S,C/=S,s){const H=E.x-s.x,O=E.z-s.z,G=Lr(H,O)||.001,z=H*f+O*m,I=O*f-H*m,F=Zt((8-z)/3)*Zt(z/1.6)*Zt((4-Math.abs(I))/1.8),Q=Math.sign(I)||1,W=Zt((5-G)/2);A=A*(1-W)+4.6*W*H/G-4*F*m*Q,C=C*(1-W)+4.6*W*O/G+4*F*f*Q}for(let H=p*4;H<v;H++){const O=i[H],G=E.x-O.x,z=E.z-O.z,I=Lr(G,z)||.001,F=Math.max(0,(H===p*4?.94:.66)-I)*6/I;A+=G*F,C+=z*F}const T=r/Math.max(1,Lr(A,C)/5);let B=E.x+A*T,R=E.z+C*T;if(s){const H=B-s.x,O=R-s.z;if(Lr(H,O)<2.45){const z=ca(O,H);B=s.x+2.45*to(z),R=s.z+2.45*Dr(z)}}if(Ct(B,R)>-.22){const H=B<12?1:-1;B=E.x+H*r*3,R=E.z-Math.sign(E.z)*r*3}if(Lr(B-E.x,R-E.z)>.001){const H=ca(E.z-R,B-E.x)-E.yaw;E.yaw+=ca(Dr(H),to(H))*(1-L_(-r*12))}E.x=B,E.z=R,(!p||o)&&a(B,R,E.yaw,x?.52:1,x!==0)}}}const{sin:Ge,cos:pi,hypot:df}=Math,ua=1448225,pf=16774357,mf=16358705;function F_(i,t){const e=A_(i),n=r_(i),r=new bi(new He(1,10,7),new Ee({roughness:.89}),1250);r.frustumCulled=!1,r.instanceMatrix.setUsage(35048),i.add(r);const s=new fe,o=new fe,a=new ae,c=new Pt;let l=0;function u(v,E,A,C=0,S=1){s.position.set(v,E,A),s.scale.setScalar(S),s.rotation.set(0,C,0),s.updateMatrix()}function h(v,E,A,C,S,T,B,R=0,H=0,O=0){o.position.set(v,E,A),o.scale.set(C,S,T),o.rotation.set(H,O,R,"YXZ"),o.updateMatrix(),r.setMatrixAt(l,a.multiplyMatrices(s.matrix,o.matrix)),r.setColorAt(l++,c.set(B))}function f(v,E,A,C,S,T,B){u(v,pr(v,E,T,B)+.07*C,E,A,C),h(0,.03,0,.414,.192,.201,S?14856013:8867894),h(-.11,.09,0,.33,.136,.218,S?12093252:11905696);const H=.039*Ge(T*3.4+A*4);h(.256,.177+H*.5,0,.109,.14,.109,pf),h(.277,.304+H,0,.146,.149,.142,S?16042856:1270353),h(.445,.278+H,0,.122,.048,.073,mf);for(const O of[-1,1])h(.35,.34+H,O*.117,.019,.022,.018,ua)}const m=i_(i,t),p=[Ui(8,38,.24),Ui(19,-40,2.6),Ui(-31,12,.71),Ui(-18,-21,1.3)],x=[Ui(-13,34,.72,!0),Ui(6,-45,.1,!0),Ui(51,13,1.6,!0),Ui(29,37,-.6,!0)],d=p.map((v,E)=>P_(i,E%2===0,E%2?.86:1)),g=Array.from({length:9},(v,E)=>D_(i,[9988422,pf,10318151,8414025][E%4])),_=I_();function M(v,E,A,C,S,T,B,R,H){e(v,S,A,t.position),l=0;for(const[I,F]of p.entries())hf(F,t.position,T,S,v,B,R),d[I](F,v+I*3,S,A,t.position);for(const[I,F]of x.entries())hf(F,t.position,T,S,v,B,R),g[I](F,v+I,A);const O=Math.abs(B-18)<1.8||Math.abs(B-6)<1.8;_(v,S,H,R===2,(I,F,Q,W,$)=>f(I,F,Q,W,$,v,E));const G=A<.35;n(v,G&&R!==3);const z=G||R===3?0:R===2||R===4?2:O?9:4;for(let I=0;I<z;I++){const F=I*1.91+v*.185,Q=10+I*1.9,W=12+Ge(F)*Q,$=pi(F)*Q,tt=Math.max(Ct(W,$)+2.8,4+I*.91+1.74*Ge(F*3+I));u(W,tt,$,F,.61+.16*Ge(I));const k=16051420,j=.85*Ge(v*9+I)*Math.max(.08,Ge(v*.9+I));h(0,0,0,.27,.069,.073,k),h(.2,.046,0,.088,.077,.08,k),h(.29,.037,0,.069,.023,.023,mf),h(-.249,.047,0,.124,.019,.091,ua,-.23);for(const Y of[-1,1])h(0,.19*Ge(j),Y*.19*pi(j),.117,.032,.23,14082027,0,-Y*j),h(-.08,.38*Ge(j)+.15*Ge(j-.31),Y*(.38*pi(j)+.14*pi(j-.31)),.067,.022,.21,2701127,0,-Y*(j-.31),-Y*.45)}if(m(S,G&&R<2,E),A>.65&&R<2)for(let I=0;I<76;I+=6){const F=v*(.61+.14*Ge(I))+I*5.41,Q=(I<36?-2:I<56?-43:14)+Ge(I*22)*12+3.1*Ge(F),W=(I<36?35:I<56?14:-2)+pi(I*7)*10+2.7*pi(F*.86),$=Math.max(.1,Ct(Q,W))+.95+.44*Ge(F*2)+.2*Ge(F*4);if(Ge(.27*v+I)>.04&&df(Q-t.position.x,W-t.position.z)>1.8&&df(Q-t.position.x,W-t.position.z)<19){u(Q,$,W,F,(.47+.13*pi(I))*Math.min(1,4*Ge(.27*v+I)));const tt=.47+Ge(v*17+I)*.87;h(0,0,0,.069,.012,.013,ua);for(const k of[-1,1]){const j=[16748053,16767538,5098239,16772832][I%4];h(.026,.074*Ge(tt),k*.074*pi(tt),.066,.009,.099,ua,0,-k*tt),h(.026,.074*Ge(tt),k*.074*pi(tt),.056,.013,.084,j,0,-k*tt),h(-.045,.051*Ge(tt),k*.051*pi(tt),.041,.009,.063,j,0,-k*tt)}}}r.visible=l>0,r.count=l,r.instanceMatrix.needsUpdate=!0,l&&(r.instanceColor.needsUpdate=!0)}return M.burrow=(v,E)=>{const A=Ui(v,E,Math.random()*6.28,!0);A.fear=3,x.length>=9&&x.splice(4,1),x.push(A)},M}function U_(i,t,e,n){const r=new $n(n?384:768,n?256:512),s=new fn,o=new Uint8Array(256*256);for(let d=0;d<o.length;d++)o[d]=he.clamp((Ct(12+(d%256-128)*.32,((d>>8)-128)*.32)+10)*16,0,255);const a=new Us(o,256,256,1028);a.magFilter=a.minFilter=1006,a.needsUpdate=!0;const c={clock:{value:0},wind:{value:0},ground:{value:a},reflection:{value:r.texture},vp:{value:new ae},light:{value:1},sun:{value:new q}};c.rings={value:ws};const l=new $e({transparent:!0,side:2,uniforms:c,vertexShader:`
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
   vec2 delta=p-rings[i].xy;
   float chop=sin(dot(delta,vec2(24.,31.))+age*3.)*cos(dot(delta,vec2(-32.,17.)));
   float dist=length(delta)-age*1.13+.023*chop+.014*w;
   float ring=1.-smoothstep(.003,.041,abs(dist));
   float echo=1.-smoothstep(.002,.028,abs(dist+.23));
   foam+=(ring+.42*echo)*(.41+.24*chop)*(1.-.5*age);
  }
 }
 foam+=.65*(1.-smoothstep(.015,.052,abs(depth-.44+.1*w)));
 float glint=pow(max(0.,dot(reflect(-eye,n),sun)),180.);
 col+=light*(vec3(.77,.96,1.)*(foam+.29*smoothstep(1.44,1.64,w))+vec3(1.,.92,.6)*glint*3.);
 if(cameraPosition.y<0.)col=mix(vec3(.04,.48,.51)*light,vec3(.45,.9,.92)*light,abs(eye.y));
 gl_FragColor=vec4(col,clamp(.43+.24*depth+fr+foam,.48,.98));
 #include <colorspace_fragment>
 }`}),u=new jt(new In(60,76,128,160).rotateX(-Math.PI/2).translate(12,0,0),l);u.renderOrder=1,i.add(u);const h=[new nr(new q(0,1,0),0)],f=new Ha,m=new ae,p=new xr(new q(-15,-.2,-35),new q(39,.2,35));let x=0;return(d,g,_,M)=>{c.clock.value=d,c.wind.value=g,c.light.value=_,c.sun.value.copy(M).normalize(),!(e.position.y<0||n&&x++%2)&&(e.updateMatrixWorld(),f.setFromProjectionMatrix(m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),f.intersectsBox(p)&&(s.copy(e),s.position.y*=-1,s.rotation.order="YXZ",s.rotation.x=-e.rotation.x,s.updateMatrixWorld(),c.vp.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),u.visible=!1,t.clippingPlanes=h,t.setRenderTarget(r),t.render(i,s),t.setRenderTarget(null),t.clippingPlanes=[],u.visible=!0))}}const{hypot:vi,sin:nc,cos:ma,abs:qn}=Math;function N_(i,t){for(let e=.2;e<=32;e+=.1){const n=i.x+t.x*e,r=i.z+t.z*e;if(qn(n)>=88||qn(r)>=88)return null;const s=Ct(n,r)-re(n,r);if(i.y+t.y*e<=Math.max(0,s))return s>0?{x:n,z:r}:null}return null}function O_(i,t){const e=t.x-i.x,n=t.z-i.z,r=vi(e,n);if(r<.5)return[];const s=Ln.filter(([a,c,l])=>vi(i.x-a,i.z-c)<r+l+6);function o(a,c){const l=c.x-a.x,u=c.z-a.z,h=Math.ceil(vi(l,u)*4);for(const[f,m,p]of s){const x=Zt(((f-a.x)*l+(m-a.z)*u)/(l*l+u*u));if(x>0&&vi(f-a.x-x*l,m-a.z-x*u)<p+.29)return!1}for(let f=1;f<=h;f++){const m=a.x+l*f/h,p=a.z+u*f/h;if(qn(m)>=88||qn(p)>=88||Ct(m,p)<=0||re(m,p)>.08||qn(m+8)<3.7&&qn(p-25)<4.1)return!1}return!0}if(o(i,t))return[t];for(let a=1;a<=5;a++)for(const c of[.5,.25,.75])for(const l of[a,-a]){const u={x:i.x+e*c+l*n/r,z:i.z+n*c-l*e/r};if(o(i,u)&&o(u,t))return[u,t]}return[]}function B_(i,t){const e=Ct(i.x,i.z),n=r=>Math.max(0,Ct(i.x+nc(t)*r,i.z-ma(t)*r))-e;return Zt(-.105+.68*Math.atan((n(3)+n(6))/9),-.33,.42)}function z_(i,t,e){const n=e?38:19,r=Ln.filter(([l,u,h])=>vi(i.x-l,i.z-u)<n+h+6);function s(l,u,h,f){let m=vi(l+8,u-25)<10?10:0;for(const[p,x,d]of r){const g=p-l,_=x-u,M=Zt(g*h+_*f,0,3),v=vi(g-h*M,_-f*M)-d;m=Math.max(m,4*Math.max(0,2.35-v))}return m}function o(l,u,h,f){for(const[m,p,x]of r){const d=m-l.x,g=p-l.z,_=Zt(d*u+g*h,0,f);if(_>0&&vi(d-_*u,g-_*h)<x+.32)return!1}return!0}function a(l,u){let h=null,f=1/0;for(let m=0;m<72;m++){const p=t+m*Math.PI/36,x=nc(p),d=-ma(p),g=1.6*(1-ma(p-t));for(let _=.4;_<=u&&_+g<f;_+=.4){const M=l.x+x*_,v=l.z+d*_;if(qn(M+8)<3.6&&qn(v-25)<4||re(M,v)>.04)break;const E=Ct(M,v);if(e?E>.45:E<-2.65){if(o(l,x,d,_)){const A=_+g+(e?s(M,v,x,d):0);A<f&&(h={x:M,z:v},f=A)}break}}}return h}const c=a(i,n);if(c)return[c];for(const l of[1,-1,2,-2,0,3,-3,4]){const u=t+l*Math.PI/4,h=nc(u),f=-ma(u);if(!o(i,h,f,2))continue;const m={x:i.x+h*2,z:i.z+f*2};if(re(m.x,m.z)>.04||qn(m.x+8)<4&&qn(m.z-25)<5)continue;const p=a(m,n);if(p)return[m,p]}return[]}function k_(i,t){const e=vi(i,t);if(e<.14)return[0,0];const n=Zt((e-.14)/.86)**1.32,r=Math.sign(i)*Math.max(0,qn(i)-.16*e),s=Math.sign(t)*Math.max(0,qn(t)-.16*e),o=n/vi(r,s);return[r*o,s*o]}const Nt=i=>document.querySelector(i),{sin:_n,cos:zn,PI:As,hypot:Gn}=Math,ki=matchMedia("(pointer:coarse)").matches||innerWidth<760,Yn=new $1({canvas:Nt("#view"),antialias:!ki,powerPreference:"high-performance"}),Fr=gx(Yn,ki),Ce=new fn(65,1,.055,340),_e=new cc,Tt=Ce.position;Ce.rotation.order="YXZ";function ah(){Yn.setPixelRatio(Math.min(devicePixelRatio,ki?1.2:1.5)),Yn.setSize(innerWidth,innerHeight),Ce.aspect=innerWidth/innerHeight,Ce.fov=ki&&Ce.aspect<1?76:65,Ce.updateProjectionMatrix()}ah();addEventListener("resize",ah);const gs=new Pt,fo=new Pt,ic=new Hf(15004671,16768173,1.55),Zn=new Qd(16772038,2.1);_e.fog=new Ga(fo,.009);_e.background=gs;_e.add(ic,Zn,Zn.target);Yn.shadowMap.enabled=!0;Yn.shadowMap.autoUpdate=!1;Yn.shadowMap.type=1;Zn.castShadow=!0;Object.assign(Zn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:205});Zn.shadow.mapSize.setScalar(ki?1024:2048);Zn.shadow.normalBias=.035;Zn.shadow.bias=-2e-4;Zn.shadow.camera.updateProjectionMatrix();const lh={value:0},G_=lx(_e,lh),V_=U_(_e,Yn,Ce,ki),Sn=hx(_e,Ce),ch=F_(_e,Ce);let tr,fa,xs;const uh=()=>tr??=new AudioContext,pn=x_(_e,Ce,Sn.message,J1(Ce,uh));Sn.restore(pn);const Ie=M_(_e,Ce,Sn.message,()=>Rc(7),pn),hn=__(_e,Ce,pn,Sn.message,i=>{Re=i,Ni=An=0}),mr=g_(_e,Ce,pn,Sn.message,ch,Yn,i=>Re=i),gf=S_(_e,Ce,Sn,()=>{Re=Math.min(Re,-.39)},Ie,pn,hn,mr),H_=mx(_e,Ce),W_=px(_e,Tt,pn.score),mi=new jt(new He(260,40,32),new $e({side:1,depthWrite:!1,uniforms:{sunshine:{value:0},aurora:{value:0},cloudNoise:{value:ja()},cloudOffset:{value:0},cover:{value:0},sky:{value:gs},foggy:{value:fo},sun:{value:new q},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sky,foggy,sun;uniform float night,cloudOffset,cover;
 uniform sampler2D cloudNoise;
 uniform float aurora,sunshine;
 float vapour(vec2 p){
  return dot(vec4(texture2D(cloudNoise,p).r,texture2D(cloudNoise,p*2.1).r,texture2D(cloudNoise,p*4.3).r,texture2D(cloudNoise,p*9.1).r),vec4(.49,.28,.15,.08));
 }
 void main(){
 vec3 d=normalize(dir);
 vec3 c=mix(foggy,sky,smoothstep(.055,.53,d.y));
 float b=distance(d,sun),m=distance(d,-sun);
 float sunset=1.-smoothstep(.0,.36,abs(sun.y));
 vec3 gold=mix(vec3(1.,.82,.51),vec3(1.,.34,.085),sunset);
 vec3 silver=vec3(.52,.71,1.);
 float clearSky=1.-cover;
 c+=clearSky*(gold*(1.-night)*.61*exp(-5.*b)+silver*night*.21*exp(-7.*m));
 vec2 st=d.xz/(.1+max(d.y,0.))*125.;
 float r=fract(sin(dot(floor(st),vec2(31.7,127.1)))*43758.);
 c+=night*step(.993,r)*(1.-smoothstep(.05,.21,length(fract(st)-.5)));
 // Both discs pass below the horizon and behind the cloud layer.
 float horizon=smoothstep(-.012,.012,d.y);
 c+=gold*clearSky*horizon*2.8*(1.-smoothstep(.049,.052,b));
 if(m<.049){
  vec3 pole=vec3(0.,.6,.8);
  vec2 lunar=vec2(dot(d,pole),dot(d,cross(pole,sun)));
  float maria=smoothstep(.39,.62,vapour(lunar*.16+vec2(.28,.41)));
  vec3 moon=mix(vec3(.96,.97,1.),vec3(.46,.60,.8),maria*.75);
  c=mix(c,moon,clearSky*horizon*(1.-smoothstep(.043,.047,m)));
 }
 if(d.y>.035){
  vec2 p=d.xz/(.12+d.y)*.008+vec2(.42+cloudOffset,.63);
  float density=vapour(p);
  float edge=vapour(p+vec2(.00065,.001))-density;
  float mask=smoothstep(.445,.60,density+cover*.29-.055*sunshine)*smoothstep(.04,.23,d.y);
  vec3 cloud=mix(vec3(.065,.085,.151),vec3(.74,.49,.32),smoothstep(-.09,.065,edge));
  cloud=mix(cloud,vec3(.16,.21,.29),cover);
  cloud=mix(cloud,vec3(.77,.84,.92)+.11*edge,sunshine*.67);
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
 }`}));mi.renderOrder=-10;_e.add(mi);const X_=nx(_e,ki),_s=new ve;for(let i=0;i<12;i++){const t=new ve;t.position.set(Ht()*18,Ht()*4,Ht()*8);for(const e of[-1,1]){const n=new jt(new wi(.13,.69,3).rotateZ(-e*As/2).translate(e*.32,0,0),new Qe({color:1649980}));t.add(n)}_s.add(t)}_e.add(_s);const Ve=new Float32Array((ki?2600:3900)*3);for(let i=0;i<Ve.length;i++)Ve[i]=Ht()*32-16;const wc=new ee;wc.setAttribute("position",new De(Ve,3));const Fa=document.createElement("canvas");Fa.width=Fa.height=32;const Ec=Fa.getContext("2d"),Ja=Ec.createRadialGradient(16,16,0,16,16,16);Ja.addColorStop(0,"white");Ja.addColorStop(.49,"#fffffff2");Ja.addColorStop(1,"#ffffff00");Ec.fillStyle=Ja;Ec.fillRect(0,0,32,32);const ir=new fc(wc,new uc({map:new hc(Fa),size:.147,color:16777215,transparent:!0,opacity:.94,depthWrite:!1}));ir.frustumCulled=!1;_e.add(ir);const Ua=new ee,Ur=new Float32Array(Ve.length*2);Ua.setAttribute("position",new De(Ur,3));const vs=new fd(Ua,new Mo({color:13035007,transparent:!0,opacity:.47,depthWrite:!1}));vs.frustumCulled=!1;_e.add(vs);const q_=Array.from({length:14},()=>{const i=new jt(new wi(.27,15,6),new Qe({color:16768921}));return _e.add(i),i}),vo=Nt("#clockMode"),Na=Nt("#hour");function Tc(){const i=new Date;return i.getHours()+i.getMinutes()/60+i.getSeconds()/3600}let un=Tc(),xn=.35,ni=0,Je=0,ds=0,ro=100,rc=100,Ke=0,Dn=!1;const Ac=n_(_e,Ce,Sn.message,i=>{Re=i},pn.score);let ue=0,Re=-.135,An=0,Ni=0,gi=!1,vn={},ga=0,xa=0,ze=[],oi=!1,ho=0,ar=0,lr=0,Oa=!1,sc=0,dr=!1,er=null;const so=Nt("#cross"),_a=Nt("#dive"),fr=new jt(new _c(.22,.28,28),new Qe({color:16768394,side:2}));fr.rotation.x=-As/2;fr.visible=!1;_e.add(fr);function Si(){fr.visible=!1,er=null,ze=[],ho=0}so.onclick=()=>{if(ze.length){Si();return}oi=!1,dr=!0,ze=z_(Tt,ue,Ct(Tt.x,Tt.z)<0),ze.length||Sn.message("Move past the rocks and try again")};_a.onclick=()=>{Si(),dr=!0,oi=!(oi||Dn)};function Y_(){const i=Ct(Tt.x,Tt.z),t=hn.aboard(),e=!t&&!hn.fishing()&&!Ie.inside()&&!Ie.near()&&!mr.active()&&!Bi.active()&&re(Tt.x,Tt.z)<.04;document.body.classList.toggle("aboard",t),document.body.classList.toggle("swimming",e&&i<0),so.hidden=!e||!ze.length&&eh(Tt.x,Tt.z)>.23,_a.hidden=!e||ze.length>0||!Dn&&!oi&&i>-2.5;const n=ze.length?"Stop":i<0?"To shore":"Swim",r=oi||Dn?"Surface":"Dive";so.textContent!==n&&(so.textContent=n),_a.textContent!==r&&(_a.textContent=r),so.classList.toggle("active",!!ze.length)}const Bi=d_(Ce,pn,Sn.message,(i,t)=>{ue=i,Re=t,gi=!1,Ni=An=0});Nt("#descend").onclick=()=>{mr.reset(),Bi.enter(ue,Re)};const fh={Bubbles:Ax,Diamond:Lx,Gem:Ox,KeyRound:zx,ArrowDown:bx,Archive:Sx,Shovel:jx,Mountain:Xx,Check:Cx,Undo2:t_,Backpack:Ex,Ship:$x,Fish:Ux,Hand:Bx,DoorOpen:Ix,Lightbulb:Gx,Bed:Tx,Flame:Nx,Layers:kx,Send:Zx,Feather:Fx,Sailboat:Yx,Waves:e_,MapPin:Vx,Sun:Qx,Cloud:Dx,CloudRain:Px,CloudLightning:Rx,Snowflake:Kx,Maximize:Hx,Mouse:qx,SlidersHorizontal:Jx,ArrowUp:wx,Moon:Wx},Z_=["Clear","Cloudy","Rain","Storm","Snow"],Ba=Nt("#weatherChoice");function hh(i){ni=i,Ba.value=String(i),document.querySelectorAll("nav button").forEach((t,e)=>{t.classList.toggle("active",e===i),t.setAttribute("aria-pressed",String(e===i))}),i===3&&(ds=1)}Ba.onchange=()=>hh(Number(Ba.value));Z_.forEach((i,t)=>{const e=document.createElement("button");e.innerHTML='<i data-lucide="'+["sun","cloud","cloud-rain","cloud-lightning","snowflake"][t]+'"></i>'+i,Ba.add(new Option(i,t)),e.onclick=()=>hh(t),Nt("nav").append(e)});Nt("nav button").click();Mc({icons:fh});const $_=["N","NE","E","SE","S","SW","W","NW"];for(let i=-12;i<=84;i++){const t=document.createElement("span");t.style.left=i*14+"px",i%9===0&&(t.className="major",t.textContent=$_[(i/9+8)%8]),Nt("#ticks").append(t)}function Cc(i){Ac.reset(),Si(),oi=!1,ar=lr=0,dr=!1,Nt("#gather").hidden=!0,hn.reset(),mr.reset();const[,t,e,n]=jn[i];Tt.set(t,Math.max(.49,Ct(t,e)+1.75)-re(t,e),e),ue=!i&&innerWidth<innerHeight?-.31:n,Re=-.085,Ni=An=0,Nt("#travel").hidden=!0}jn.forEach(([i],t)=>{const e=document.createElement("button");e.textContent=i,e.onclick=()=>Cc(t),Nt("#travel").append(e)});Cc(0);const za=Nt("#map canvas").getContext("2d");for(let i=0;i<360;i+=2)for(let t=0;t<360;t+=2){const e=(i-180)/1.43,n=(t-180)/1.43,r=Ct(e,n),s=new Pt(r<0?2526625:ax(e,n,r));s.multiplyScalar(.68+.27*Ht()+.31*(r-Ct(e+1,n))),za.fillStyle="#"+s.getHexString(),za.fillRect(i,t,2,2)}za.fillStyle="#6b2c13";za.fillRect(163,211,10,9);pn.visit=i=>{Cc(Ze(i.x,i.z));for(let t=0;t<25;t++){const e=t*2.4,n=t===24?0:2.8,r=i.x-_n(e)*n,s=i.z+zn(e)*n;if(!(n&&(Ct(r,s)<.35||re(r,s)>.1||Ln.some(([o,a,c])=>Gn(r-o,s-a)<c+.32)))){ue=e,Re=-.2,Tt.set(r,Ct(r,s)+1.72,s);break}}Nt("#pack").hidden=!0};function Ka(i){const t=Nt(i).hidden;Nt("#pack").hidden=Nt("#panel").hidden=Nt("#travel").hidden=!0,Nt(i).hidden=!t}Nt("#settings").onclick=Nt("#time").onclick=()=>Ka("#panel");Nt("#bag").onclick=()=>Ka("#pack");Nt("#map").onclick=()=>Ka("#travel");Nt("#help").onclick=()=>Nt("#panel p").hidden=!Nt("#panel p").hidden;Nt("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Nt("#flock").onclick=()=>{ro=0,Nt("#panel").hidden=!0};Nt("#meteor").onclick=()=>{Rc(22),rc=0,Re=.29,Nt("#panel").hidden=!0};const ka=()=>Math.floor(un*60+1e-7)%1440,xf=()=>[Math.floor(ka()/60),ka()%60].map(i=>String(i).padStart(2,"0")).join(":");function Rc(i){vo.value="fixed",un=i}Na.oninput=()=>Rc(+Na.value/60);vo.onchange=()=>{vo.value==="live"&&(un=Tc())};function j_(i){vo.value==="live"?un=Tc():vo.value==="fast"&&(un=(un+i*.12)%24),+Na.value!==ka()&&(Na.value=ka()),Nt("#time span").textContent=xf(),document.querySelectorAll("output").forEach((t,e)=>t.value=[xf(),Math.round(xn*100)+"%",Nt("#chimes").value+"%",Nt("#sound").value+"%"][e])}Nt("#wind").oninput=i=>xn=i.target.value/100;Nt("#sound").oninput=()=>{if(!fa){uh();const i=tr.createBuffer(1,tr.sampleRate*3,tr.sampleRate),t=i.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Ht()*2-1;const e=tr.createBufferSource();e.buffer=i,e.loop=!0,xs=tr.createBiquadFilter(),fa=tr.createGain(),e.connect(xs).connect(fa).connect(tr.destination),e.start()}fa.gain.value=Nt("#sound").value*.003};addEventListener("keydown",i=>{Ie.exhibit.active()||(/^(Arrow|Key[WASDC]$|Space$)/.test(i.code)&&(Si(),dr=!1,oi=!1),vn[i.code]=!0,i.code==="Space"&&!i.repeat&&(gi=!0,i.preventDefault()),i.code==="KeyI"&&!i.repeat&&Ka("#pack"),i.code==="KeyH"&&!i.repeat&&document.body.classList.toggle("hidden"),i.code==="Escape"&&(Nt("#pack").hidden=Nt("#panel").hidden=Nt("#travel").hidden=!0))});addEventListener("keyup",i=>vn[i.code]=!1);addEventListener("blur",()=>{vn={},Si(),ar=lr=0});function Pc(i,t,e,n){let r;i.onpointerdown=o=>{r==null&&(r=o.pointerId,i.setPointerCapture(r),t(o))},i.onpointermove=o=>{r===o.pointerId&&e(o)};function s(){r!=null&&(r=null,n())}i.onlostpointercapture=i.onpointercancel=o=>{r===o.pointerId&&s()},addEventListener("blur",s)}let Vl,Hl,_i;Nt("#view").addEventListener("pointerup",i=>{if(!Bi.active()&&!Ie.inside()&&_i&&_i.id===i.pointerId&&Gn(i.clientX-_i.x,i.clientY-_i.y)<6){const t=i.clientX,e=i.clientY;if(!Ac.pop(t,e)&&!hn.aboard()&&!hn.fishing()&&!mr.active()){const n=new qf;n.setFromCamera(new bt(2*t/innerWidth-1,1-2*e/innerHeight),Ce);const r=N_(Tt,n.ray.direction),s=i.timeStamp;fr.visible?Si():r?er&&s-er.time<450&&Gn(t-er.x,e-er.y)<34?(er=null,Ct(Tt.x,Tt.z)>0&&!re(Tt.x,Tt.z)&&!ze.length&&(ze=O_(Tt,r),ze.length?(ho=0,fr.visible=!0,fr.position.set(r.x,Ct(r.x,r.z)+.055,r.z),fr.quaternion.setFromUnitVectors(new q(0,0,1),new q(Ct(r.x-.2,r.z)-Ct(r.x+.2,r.z),.4,Ct(r.x,r.z-.2)-Ct(r.x,r.z+.2)).normalize())):Sn.message("Choose a clear spot on the ground"))):er={x:t,y:e,time:s}:(er=null,Sn.tap(t,e))}}_i=null});Pc(Nt("#view"),i=>{Oa=!0,_i=Nt("#pack").hidden&&Nt("#travel").hidden&&Nt("#panel").hidden?{x:i.clientX,y:i.clientY,id:i.pointerId}:null,Vl=i.clientX,Hl=i.clientY,Nt("#pack").hidden=Nt("#travel").hidden=Nt("#panel").hidden=!0},i=>{const t=i.clientX-Vl,e=i.clientY-Hl;i.pointerType==="touch"?(ar+=t*.0054,lr-=e*.0033,sc=Ke,_i&&Gn(i.clientX-_i.x,i.clientY-_i.y)>6&&(_i=null)):(ue+=t*.005,Re=Zt(Re-e*.005,-1.47,1.47)),Vl=i.clientX,Hl=i.clientY},()=>{Oa=!1,sc=Ke});let Dc=0,Lc=0;function _f(i){const t=Nt("#stick").getBoundingClientRect(),e=i.clientX-t.left-t.width/2,n=i.clientY-t.top-t.height/2,r=Math.max(43,Gn(e,n));[Dc,Lc]=k_(e/r,-n/r),dr=!0,Si(),Nt("#stick b").style.transform="translate("+38*e/r+"px,"+38*n/r+"px)"}Pc(Nt("#stick"),_f,_f,()=>{Dc=Lc=ga=xa=0,Nt("#stick b").style.transform=""});Pc(Nt("#jump"),()=>{gi=vn.Space=!0},()=>{},()=>vn.Space=!1);let Ms=0,ys=!1;Nt("#quiet").onclick=()=>{ys=!ys,Nt("#quiet").classList.toggle("active",ys),Nt("#quiet").setAttribute("aria-pressed",ys)};function vf(i){const t=1-Math.exp(-28*i);(ar||lr)&&(ue+=ar*t,Re=Zt(Re+lr*t,-1.47,1.47),ar*=1-t,lr*=1-t,Gn(ar,lr)<1e-4&&(ar=lr=0)),ga=he.damp(ga,Dc,17,i),xa=he.damp(xa,Lc,17,i),(hn.aboard()||hn.fishing()||mr.active()||Bi.active())&&(Si(),oi=!1);const e=(s,o)=>+!!(vn[s]||vn[o]),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown")+xa,r=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft")+ga;if(Bi.active())Bi.move(n,r,ue,i,vn.ShiftLeft?8:4.5),Ce.rotation.set(Re,-ue,0,"YXZ"),gi=!1,An=0;else if(mr.move())gi=!1,Ni=An=Ms=0,Dn=!1,Ce.rotation.set(Re,-ue,0,"YXZ");else if(hn.aboard())hn.move(n,r,ue,i),gi=!1,Ni=An=Ms=0,Dn=!1,Ce.rotation.set(Re,-ue,0,"YXZ"),Nt("#region").textContent="Glasswater Lake";else{const s=(ys||vn.KeyZ?1.2:vn.ShiftLeft||vn.ShiftRight?9:dr?3.85:4.4)*(pn.fed()?1.35:1)*i/Math.max(1,Gn(n,r));let o=Tt.x+(_n(ue)*n+zn(ue)*r)*s,a=Tt.z+(_n(ue)*r-zn(ue)*n)*s;if(ze.length){const h=ze[0].x-Tt.x,f=ze[0].z-Tt.z,m=Gn(h,f),p=Math.atan2(h,-f)-ue;Oa||(ue+=Zt(Math.atan2(_n(p),zn(p)),-3*i,3*i));const x=Math.min(1,i*(ys||vn.KeyZ?1.2:4.4)/Math.max(.001,m));o=Tt.x+h*x,a=Tt.z+f*x}if(!Oa&&!oi&&!Dn&&!Ie.inside()&&!re(Tt.x,Tt.z)&&(ze.length||n>.16&&Ke-sc>.75&&Re<.53&&(dr||Ct(Tt.x,Tt.z)>=0))){const h=Ct(Tt.x,Tt.z)>.08?B_(Tt,ue):-.1;Re=he.damp(Re,h,ze.length?4:2.6,i)}for(const[h,f,m]of Ln){const p=Gn(o-h,a-f);p<m+.23&&p>0&&(o=h+(o-h)*(m+.23)/p,a=f+(a-f)*(m+.23)/p)}[o,a]=Ie.resolve(o,a);const c=re(Tt.x,Tt.z);c>.04&&c-re(o,a)>Gn(o-Tt.x,a-Tt.z)*1.15+.008&&Tt.y<=Ct(Tt.x,Tt.z)-c+1.82&&!gi&&(o=Tt.x,a=Tt.z),Ms=i>0?Gn(Tt.x-o,Tt.z-a)/i:0,ze.length&&(Gn(o-ze[0].x,a-ze[0].z)<.08&&(ze.shift(),ze.length||Si()),ho=Ms<.4?ho+i:0,ho>.45&&(Si(),Sn.message("Path blocked · try a different angle"))),Tt.x=Fe(o),Tt.z=Fe(a),(Tt.x!==o||Tt.z!==a)&&(o=Tt.x,a=Tt.z,Sn.message("Over the horizon · "+jn[Ze(o,a)][0]));const l=re(o,a),u=Ie.floor(o,a,Ct(o,a)-l)+1.72;if(u>-.12&&(oi=!1),!l&&u<.49&&Tt.y<.75){const h=n>0&&Math.abs(Re)>.23?-5*_n(Re):0,f=vn.Space?-5:vn.KeyC?4:dr?oi?2.6:-4:h;Ni=Zt(Ni+i*f,0,.49-u),Tt.y=he.damp(Tt.y,.49-Ni,9,i),An=0}else Ni=0,gi&&!Ie.inside()&&!Ie.near()&&Tt.y<=u+.12&&(An=6.7),!l&&!Ie.near()&&An===0&&!gi&&Tt.y-u<.65?Tt.y=Zt(he.damp(Tt.y,u,15,i),u-.07,u+.14):(An-=19*i,Tt.y+=An*i),Tt.y<u&&(Tt.y=!l&&!Ie.near()&&An===0?Math.max(Tt.y,u-.07):u,An=0);(Ie.inside()||Ie.near())&&(Tt.y=Math.min(Tt.y,u+.14)),gi=!1,Dn=!l&&Tt.y<0,Ce.rotation.set(Re,-ue,0,"YXZ"),Nt("#region").textContent=Ie.inside()?"Lake Cottage":Dn?"Underwater":l>.32?"Pit · "+Math.max(0,Ct(o,a)+1.72-Tt.y).toFixed(1)+" m":u<1.4?jn[4][0]:jn[Ze(o,a)][0]}ki?Y_():Nt("#tips").classList.toggle("inLake",!Bi.active()&&!hn.aboard()&&Ct(Tt.x,Tt.z)<-1.72),Nt("#ticks").style.transform="translateX("+-((ue/(2*As)%1+1)%1)*1008+"px)",Nt("#map span").style.transform="translate(-50%,-50%) rotate("+ue+"rad)",Nt("#map span").style.left=50+Tt.x*.38+"%",Nt("#map span").style.top=50+Tt.z*.38+"%"}let Mf=performance.now(),yf=new q(100,0,0),Wl=-1;const va=Nt("#clearDream"),J_=matchMedia("(prefers-reduced-motion: reduce)");va.onclick=()=>{pn.trail.effects.prism=0,pn.save()};function K_(){const i=Zt(((pn.trail.effects.prism||0)-Date.now())/1e3,0,30);if(va.hidden=i<=0,i){const t="End colours · "+Math.ceil(i)+"s";va.textContent!==t&&(va.textContent=t)}Fr.tint(Math.min(1,(30-i)/1.4,i/2),J_.matches?0:(30-i)*.55,pn.active("glow"))}function Ma(i){K_();const t=Zt((i-Mf)/1e3,0,.06);if(Mf=i,Ke+=t,ro+=t,rc+=t,j_(t),Ie.exhibit.active()){Fr.begin(),Ie.exhibit.render(Yn,_e),Fr.finish(),requestAnimationFrame(Ma);return}if(Bi.active()){gf.underground(),vf(t),Fr.begin(),Bi.render(Yn,Ke,t),Fr.finish(),xs&&(xs.frequency.value=180),requestAnimationFrame(Ma);return}Ie.update(Ke,t),vf(t),lh.value=Ke,H_(Ke,t);const e=un>=6&&un<18?"sun":"moon";Nt("#time svg").getAttribute("data-lucide")!==e&&(Nt("#time svg").setAttribute("data-lucide",e),Mc({icons:fh})),Je=he.damp(Je,[0,.46,.72,.9,.46][ni],6,t),ni===3&&Ht()<t*.27&&(ds=1),ds=Math.max(0,ds-t*4);const n=Zt((_n((un-6)*As/12)+.14)*2.4),r=Math.exp(-(((Math.abs(un-12)-5.8)*1.25)**2)),s=n*(1-Je*.73),o=(un-12)*As/12,a=n*Zt(zn(o)*1.55)*Zt(1-Je*2.2);mi.material.uniforms.sunshine.value=a;const c=mi.material.uniforms.sun.value;if(c.set(-_n(o),.8*zn(o),-.6*zn(o)),Zn.position.copy(Tt).addScaledVector(c,c.y>=0?104:-104),Zn.target.position.copy(Tt),Zn.color.set(16766109).lerp(new Pt(16742195),r).lerp(new Pt(9747199),1-n),Zn.intensity=.18+n*2.65*(1-Je)+ds*2+a*.88,ic.intensity=.38+s*.94+ds*2+a*.46,ic.color.set(8625657).lerp(new Pt(11979245),n),gs.set(1055810).lerp(new Pt(4547707),n).lerp(new Pt(3684684),Je),gs.lerp(new Pt(5413582),a),fo.set(2504025).lerp(new Pt(16767922),n).lerp(new Pt(16750183),r).lerp(new Pt(7436423),Je),fo.lerp(new Pt(16772305),a*.63),_e.fog.color.copy(fo),_e.fog.density=.008+Je*.018+G_(Tt)*.006,mi.material.uniforms.aurora.value=pn.complete()?1:0,Dn&&(gs.set(554634),_e.fog.color.copy(gs),_e.fog.density=.087),mi.visible=!Dn,mi.position.copy(Tt),mi.material.uniforms.night.value=1-n,mi.material.uniforms.cloudOffset.value+=t*(7e-5+xn*51e-5),mi.material.uniforms.cover.value=Je,X_(t,xn+Je*.5,s,Ie.burning()),_s.position.set(Tt.x+_n(ue)*37+zn(ue)*(ro*3-18),Tt.y+9,Tt.z-zn(ue)*37+_n(ue)*(ro*3-18)),_s.rotation.y=-ue,_s.visible=ro<20,_s.children.forEach((l,u)=>l.children.forEach((h,f)=>h.rotation.z=(f?1:-1)*(.25+.6*_n(Ke*5+u)))),q_.forEach((l,u)=>{const h=rc-u*.39;l.visible=h>0&&h<1.9,l.position.set(Tt.x+_n(ue)*58+zn(ue)*(h*24-35+u%4*12),Tt.y+51-25*h,Tt.z-zn(ue)*58+_n(ue)*(h*24-35+u%4*12)),l.rotation.set(0,-ue,.76,"YXZ")}),ir.visible=ni===4&&!Dn&&!Ie.inside(),vs.visible=(ni===2||ni===3)&&!Dn&&!Ie.inside(),ir.visible||vs.visible){vs.position.copy(Tt),ir.position.copy(Tt);const l=ni===3;Ua.setDrawRange(0,Math.floor(Ve.length/3*(l?1:.73))*2),vs.material.opacity=l?.61:.47;for(let u=0;u<Ve.length;u+=3)Ve[u]+=t*(ir.visible?xn*2+.52*_n(u+Ke*1.8):xn*8+(l?5:0)),Ve[u]>16&&(Ve[u]-=32),Ve[u]<-16&&(Ve[u]+=32),Ve[u+1]-=t*(ir.visible?1.25+u%7*.18:l?24:17),Ve[u+1]<-16&&(Ve[u+1]+=32),Ur[u*2]=Ve[u],Ur[u*2+1]=Ve[u+1],Ur[u*2+2]=Ve[u+2],Ur[u*2+3]=Ve[u]-.23*xn-(l?.15:0),Ur[u*2+4]=Ve[u+1]+(l?.63:.45),Ur[u*2+5]=Ve[u+2];ir.visible?wc.attributes.position.needsUpdate=!0:Ua.attributes.position.needsUpdate=!0}xs&&(xs.frequency.value=Dn?150:420+xn*300+Je*1800+100*_n(Ke)),(yf.distanceTo(Tt)>8||Math.abs(Wl-un)>.12||zn((Wl-12)*As/12)*c.y<0)&&(yf.copy(Tt),Wl=un,Yn.shadowMap.needsUpdate=!0),Sn.update(Ke,t,xn+Je*.5),gf(Ke,t,xn+Je*.5,ni,un,Ms),Ac.update(Ke,t,xn,ni,!Ie.inside()&&!hn.aboard()&&!hn.fishing()&&!mr.active()&&re(Tt.x,Tt.z)<.1&&Ct(Tt.x,Tt.z)>.18),W_(Ke,xn+Je*.5,ni,hn.aboard(),.26+.74*s),ch(Ke,xn+Je*.5,n,Je,t,Ms,un,ni,hn.hull()),V_(Ke,xn+Je*.5,s+.13,c),Fr.begin(),Yn.render(_e,Ce),Fr.finish(),requestAnimationFrame(Ma)}requestAnimationFrame(i=>{Ma(i),requestAnimationFrame(()=>window.dispatchEvent(new Event("wildreach-ready")))});
