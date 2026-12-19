(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Pl="183",sd=0,gu=1,rd=2,$r=1,od=2,Gr=3,Xi=0,rn=1,Ne=2,Si=0,nr=1,xu=2,_u=3,vu=4,ad=5,hs=100,cd=101,ld=102,ud=103,hd=104,fd=200,dd=201,pd=202,md=203,Pc=204,Lc=205,gd=206,xd=207,_d=208,vd=209,Md=210,yd=211,Sd=212,bd=213,Ed=214,Dc=0,Ic=1,Uc=2,ur=3,Nc=4,Fc=5,Oc=6,Bc=7,Ll=0,wd=1,Td=2,Kn=0,Kh=1,Qh=2,tf=3,ef=4,nf=5,sf=6,rf=7,of=300,gs=301,hr=302,Ba=303,za=304,Ea=306,ua=1e3,Mi=1001,zc=1002,qe=1003,Ad=1004,vo=1005,Fe=1006,Va=1007,ds=1008,Cd=1008,gn=1009,af=1010,cf=1011,so=1012,Dl=1013,Qn=1014,Bn=1015,Ei=1016,Il=1017,Ul=1018,ro=1020,lf=35902,uf=35899,hf=1021,ff=1022,zn=1023,wi=1026,ps=1027,vs=1028,Nl=1029,fr=1030,Fl=1031,Ol=1033,sa=33776,ra=33777,oa=33778,aa=33779,Vc=35840,kc=35841,Gc=35842,Hc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37488,Zc=37489,$c=37490,jc=37491,Jc=37808,Kc=37809,Qc=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,ol=37817,al=37818,cl=37819,ll=37820,ul=37821,hl=36492,fl=36494,dl=36495,pl=36283,ml=36284,gl=36285,xl=36286,Rd=3200,Bl=0,Pd=1,Vi="",mn="srgb",dr="srgb-linear",ha="linear",ue="srgb",Es=7680,Mu=519,Ld=512,Dd=513,Id=514,zl=515,Ud=516,Nd=517,Vl=518,Fd=519,yu=35044,Od=35048,Su="300 es",Jn=2e3,oo=2001;function Bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zd(){const i=fa("canvas");return i.style.display="block",i}const bu={};function Eu(...i){const t="THREE."+i.shift();console.log(t,...i)}function df(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=df(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=df(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function da(...i){const t=i.join(" ");t in bu||(bu[t]=!0,Xt(...i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const kd={[Dc]:Ic,[Uc]:Oc,[Nc]:Bc,[ur]:Fc,[Ic]:Dc,[Oc]:Uc,[Bc]:Nc,[Fc]:ur};class br{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wu=1234567;const jr=Math.PI/180,ao=180/Math.PI;function Ms(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function kl(i,t){return(i%t+t)%t}function Gd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hd(i,t,e){return i!==t?(e-i)/(t-i):0}function Jr(i,t,e){return(1-e)*i+e*t}function Wd(i,t,e,n){return Jr(i,t,1-Math.exp(-e*n))}function Xd(i,t=1){return t-Math.abs(kl(i,t*2)-t)}function qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $d(i,t){return i+Math.random()*(t-i)}function jd(i){return i*(.5-Math.random())}function Jd(i){i!==void 0&&(wu=i);let t=wu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kd(i){return i*jr}function Qd(i){return i*ao}function tp(i){return(i&i-1)===0&&i!==0}function ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ip(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),g=r((t-n)/2),h=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*g,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*g,a*l);break;case"ZXZ":i.set(c*g,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*d,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*d,a*l);break;case"ZYZ":i.set(c*d,c*p,a*u,a*l);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const on={DEG2RAD:jr,RAD2DEG:ao,generateUUID:Ms,clamp:ne,euclideanModulo:kl,mapLinear:Gd,inverseLerp:Hd,lerp:Jr,damp:Wd,pingpong:Xd,smoothstep:qd,smootherstep:Yd,randInt:Zd,randFloat:$d,randFloatSpread:jd,seededRandom:Jd,degToRad:Kd,radToDeg:Qd,isPowerOfTwo:tp,ceilPowerOfTwo:ep,floorPowerOfTwo:np,setQuaternionFromProperEuler:ip,normalize:Qe,denormalize:Ys};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],g=n[s+3],h=r[o+0],p=r[o+1],d=r[o+2],x=r[o+3];if(g!==x||c!==h||l!==p||u!==d){let f=c*h+l*p+u*d+g*x;f<0&&(h=-h,p=-p,d=-d,x=-x,f=-f);let m=1-a;if(f<.9995){const v=Math.acos(f),y=Math.sin(v);m=Math.sin(m*v)/y,a=Math.sin(a*v)/y,c=c*m+h*a,l=l*m+p*a,u=u*m+d*a,g=g*m+x*a}else{c=c*m+h*a,l=l*m+p*a,u=u*m+d*a,g=g*m+x*a;const v=1/Math.sqrt(c*c+l*l+u*u+g*g);c*=v,l*=v,u*=v,g*=v}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],g=r[o],h=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+u*g+c*p-l*h,t[e+1]=c*d+u*h+l*g-a*p,t[e+2]=l*d+u*p+a*h-c*g,t[e+3]=u*d-a*g-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),g=a(r/2),h=c(n/2),p=c(s/2),d=c(r/2);switch(o){case"XYZ":this._x=h*u*g+l*p*d,this._y=l*p*g-h*u*d,this._z=l*u*d+h*p*g,this._w=l*u*g-h*p*d;break;case"YXZ":this._x=h*u*g+l*p*d,this._y=l*p*g-h*u*d,this._z=l*u*d-h*p*g,this._w=l*u*g+h*p*d;break;case"ZXY":this._x=h*u*g-l*p*d,this._y=l*p*g+h*u*d,this._z=l*u*d+h*p*g,this._w=l*u*g-h*p*d;break;case"ZYX":this._x=h*u*g-l*p*d,this._y=l*p*g+h*u*d,this._z=l*u*d-h*p*g,this._w=l*u*g+h*p*d;break;case"YZX":this._x=h*u*g+l*p*d,this._y=l*p*g+h*u*d,this._z=l*u*d-h*p*g,this._w=l*u*g-h*p*d;break;case"XZY":this._x=h*u*g-l*p*d,this._y=l*p*g-h*u*d,this._z=l*u*d+h*p*g,this._w=l*u*g+h*p*d;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],g=e[10],h=n+a+g;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>g){const p=2*Math.sqrt(1+n-a-g);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>g){const p=2*Math.sqrt(1+a-n-g);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+g-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),g=2*(r*n-o*e);return this.x=e+c*l+o*g-a*u,this.y=n+c*u+a*l-r*g,this.z=s+c*g+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ka=new H,Tu=new qi;class Jt{constructor(t,e,n,s,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],g=n[7],h=n[2],p=n[5],d=n[8],x=s[0],f=s[3],m=s[6],v=s[1],y=s[4],_=s[7],w=s[2],T=s[5],A=s[8];return r[0]=o*x+a*v+c*w,r[3]=o*f+a*y+c*T,r[6]=o*m+a*_+c*A,r[1]=l*x+u*v+g*w,r[4]=l*f+u*y+g*T,r[7]=l*m+u*_+g*A,r[2]=h*x+p*v+d*w,r[5]=h*f+p*y+d*T,r[8]=h*m+p*_+d*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],g=u*o-a*l,h=a*c-u*r,p=l*r-o*c,d=e*g+n*h+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/d;return t[0]=g*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=h*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ga=new Jt,Au=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){const i={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return da("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return da("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dr]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:Au,fromXYZ:Cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Au,fromXYZ:Cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const se=sp();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ws;class rp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=fa("canvas")),ws.width=t.width,ws.height=t.height;const s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let op=0;class Gl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let ap=0;const Wa=new H;class Ke extends br{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Mi,s=Mi,r=Fe,o=ds,a=zn,c=gn,l=Ke.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ms(),this.name="",this.source=new Gl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==of)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=of;Ke.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],g=c[8],h=c[1],p=c[5],d=c[9],x=c[2],f=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(g-x)<.01&&Math.abs(d-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(g+x)<.1&&Math.abs(d+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,_=(p+1)/2,w=(m+1)/2,T=(u+h)/4,A=(g+x)/4,M=(d+f)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((f-d)*(f-d)+(g-x)*(g-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(f-d)/v,this.y=(g-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cp extends br{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},r=new Ke(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gl(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends cp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pf extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lp extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class re{constructor(t,e,n,s,r,o,a,c,l,u,g,h,p,d,x,f){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,g,h,p,d,x,f)}set(t,e,n,s,r,o,a,c,l,u,g,h,p,d,x,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=g,m[14]=h,m[3]=p,m[7]=d,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){const h=o*u,p=o*g,d=a*u,x=a*g;e[0]=c*u,e[4]=-c*g,e[8]=l,e[1]=p+d*l,e[5]=h-x*l,e[9]=-a*c,e[2]=x-h*l,e[6]=d+p*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*u,p=c*g,d=l*u,x=l*g;e[0]=h+x*a,e[4]=d*a-p,e[8]=o*l,e[1]=o*g,e[5]=o*u,e[9]=-a,e[2]=p*a-d,e[6]=x+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*u,p=c*g,d=l*u,x=l*g;e[0]=h-x*a,e[4]=-o*g,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*u,p=o*g,d=a*u,x=a*g;e[0]=c*u,e[4]=d*l-p,e[8]=h*l+x,e[1]=c*g,e[5]=x*l+h,e[9]=p*l-d,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,p=o*l,d=a*c,x=a*l;e[0]=c*u,e[4]=x-h*g,e[8]=d*g+p,e[1]=g,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*g+d,e[10]=h-x*g}else if(t.order==="XZY"){const h=o*c,p=o*l,d=a*c,x=a*l;e[0]=c*u,e[4]=-g,e[8]=l*u,e[1]=h*g+x,e[5]=o*u,e[9]=p*g-d,e[2]=d*g-p,e[6]=a*u,e[10]=x*g+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,hp)}lookAt(t,e,n){const s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ri.crossVectors(n,hn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ri.crossVectors(n,hn)),Ri.normalize(),Mo.crossVectors(hn,Ri),s[0]=Ri.x,s[4]=Mo.x,s[8]=hn.x,s[1]=Ri.y,s[5]=Mo.y,s[9]=hn.y,s[2]=Ri.z,s[6]=Mo.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],g=n[5],h=n[9],p=n[13],d=n[2],x=n[6],f=n[10],m=n[14],v=n[3],y=n[7],_=n[11],w=n[15],T=s[0],A=s[4],M=s[8],S=s[12],B=s[1],D=s[5],z=s[9],C=s[13],F=s[2],L=s[6],R=s[10],I=s[14],G=s[3],U=s[7],k=s[11],X=s[15];return r[0]=o*T+a*B+c*F+l*G,r[4]=o*A+a*D+c*L+l*U,r[8]=o*M+a*z+c*R+l*k,r[12]=o*S+a*C+c*I+l*X,r[1]=u*T+g*B+h*F+p*G,r[5]=u*A+g*D+h*L+p*U,r[9]=u*M+g*z+h*R+p*k,r[13]=u*S+g*C+h*I+p*X,r[2]=d*T+x*B+f*F+m*G,r[6]=d*A+x*D+f*L+m*U,r[10]=d*M+x*z+f*R+m*k,r[14]=d*S+x*C+f*I+m*X,r[3]=v*T+y*B+_*F+w*G,r[7]=v*A+y*D+_*L+w*U,r[11]=v*M+y*z+_*R+w*k,r[15]=v*S+y*C+_*I+w*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],g=t[6],h=t[10],p=t[14],d=t[3],x=t[7],f=t[11],m=t[15],v=c*p-l*h,y=a*p-l*g,_=a*h-c*g,w=o*p-l*u,T=o*h-c*u,A=o*g-a*u;return e*(x*v-f*y+m*_)-n*(d*v-f*w+m*T)+s*(d*y-x*w+m*A)-r*(d*_-x*T+f*A)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],g=t[9],h=t[10],p=t[11],d=t[12],x=t[13],f=t[14],m=t[15],v=e*a-n*o,y=e*c-s*o,_=e*l-r*o,w=n*c-s*a,T=n*l-r*a,A=s*l-r*c,M=u*x-g*d,S=u*f-h*d,B=u*m-p*d,D=g*f-h*x,z=g*m-p*x,C=h*m-p*f,F=v*C-y*z+_*D+w*B-T*S+A*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/F;return t[0]=(a*C-c*z+l*D)*L,t[1]=(s*z-n*C-r*D)*L,t[2]=(x*A-f*T+m*w)*L,t[3]=(h*T-g*A-p*w)*L,t[4]=(c*B-o*C-l*S)*L,t[5]=(e*C-s*B+r*S)*L,t[6]=(f*_-d*A-m*y)*L,t[7]=(u*A-h*_+p*y)*L,t[8]=(o*z-a*B+l*M)*L,t[9]=(n*B-e*z-r*M)*L,t[10]=(d*T-x*_+m*v)*L,t[11]=(g*_-u*T-p*v)*L,t[12]=(a*S-o*D-c*M)*L,t[13]=(e*D-n*S+s*M)*L,t[14]=(x*y-d*w-f*v)*L,t[15]=(u*w-g*y+h*v)*L,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,g=a+a,h=r*l,p=r*u,d=r*g,x=o*u,f=o*g,m=a*g,v=c*l,y=c*u,_=c*g,w=n.x,T=n.y,A=n.z;return s[0]=(1-(x+m))*w,s[1]=(p+_)*w,s[2]=(d-y)*w,s[3]=0,s[4]=(p-_)*T,s[5]=(1-(h+m))*T,s[6]=(f+v)*T,s[7]=0,s[8]=(d+y)*A,s[9]=(f-v)*A,s[10]=(1-(h+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinant();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ts.set(s[0],s[1],s[2]).length();const a=Ts.set(s[4],s[5],s[6]).length(),c=Ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);const l=1/o,u=1/a,g=1/c;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=g,Pn.elements[9]*=g,Pn.elements[10]*=g,e.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Jn,c=!1){const l=this.elements,u=2*r/(e-t),g=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s);let d,x;if(c)d=r/(o-r),x=o*r/(o-r);else if(a===Jn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oo)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=g,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Jn,c=!1){const l=this.elements,u=2/(e-t),g=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s);let d,x;if(c)d=1/(o-r),x=o/(o-r);else if(a===Jn)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===oo)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=g,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ts=new H,Pn=new re,up=new H(0,0,0),hp=new H(1,1,1),Ri=new H,Mo=new H,hn=new H,Ru=new re,Pu=new qi;class Vn{constructor(t=0,e=0,n=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],g=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-g,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";let Hl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fp=0;const Lu=new H,As=new qi,ri=new re,yo=new H,Ar=new H,dp=new H,pp=new qi,Du=new H(1,0,0),Iu=new H(0,1,0),Uu=new H(0,0,1),Nu={type:"added"},mp={type:"removed"},Cs={type:"childadded",child:null},Xa={type:"childremoved",child:null};class ve extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new H,e=new Vn,n=new qi,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Ar,yo,this.up):ri.lookAt(yo,Ar,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),As.setFromRotationMatrix(ri),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,dp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const g=c[l];r(t.shapes,g)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),g=o(t.shapes),h=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ve.DEFAULT_UP=new H(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ye extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gp={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const f=e.getJointPose(x,n),m=this._getHandJoint(l,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=l.joints["index-finger-tip"],g=l.joints["thumb-tip"],h=u.position.distanceTo(g.position),p=.02,d=.005;l.inputState.pinching&&h>p+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},So={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=kl(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return se.workingToColorSpace($e.copy(this),t),Math.round(ne($e.r*255,0,255))*65536+Math.round(ne($e.g*255,0,255))*256+Math.round(ne($e.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace($e.copy(this),e);const n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const g=o-a;switch(l=u<=.5?g/(o+a):g/(2-o-a),o){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=mn){se.workingToColorSpace($e.copy(this),t);const e=$e.r,n=$e.g,s=$e.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(So);const n=Jr(Pi.h,So.h,e),s=Jr(Pi.s,So.s,e),r=Jr(Pi.l,So.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Lt;Lt.NAMES=mf;class wa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new wa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Wl extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ln=new H,oi=new H,Za=new H,ai=new H,Rs=new H,Ps=new H,Fu=new H,$a=new H,ja=new H,Ja=new H,Ka=new Ae,Qa=new Ae,tc=new Ae;class On{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),oi.subVectors(n,e),Za.subVectors(t,e);const o=Ln.dot(Ln),a=Ln.dot(oi),c=Ln.dot(Za),l=oi.dot(oi),u=oi.dot(Za),g=o*l-a*a;if(g===0)return r.set(0,0,0),null;const h=1/g,p=(l*c-a*u)*h,d=(o*u-a*c)*h;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ka.setScalar(0),Qa.setScalar(0),tc.setScalar(0),Ka.fromBufferAttribute(t,e),Qa.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(Qa,r.y),o.addScaledVector(tc,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),oi.subVectors(t,e),Ln.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Ln.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return On.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Rs.subVectors(s,n),Ps.subVectors(r,n),$a.subVectors(t,n);const c=Rs.dot($a),l=Ps.dot($a);if(c<=0&&l<=0)return e.copy(n);ja.subVectors(t,s);const u=Rs.dot(ja),g=Ps.dot(ja);if(u>=0&&g<=u)return e.copy(s);const h=c*g-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Rs,o);Ja.subVectors(t,r);const p=Rs.dot(Ja),d=Ps.dot(Ja);if(d>=0&&p<=d)return e.copy(r);const x=p*l-c*d;if(x<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(Ps,a);const f=u*d-p*g;if(f<=0&&g-u>=0&&p-d>=0)return Fu.subVectors(r,s),a=(g-u)/(g-u+(p-d)),e.copy(s).addScaledVector(Fu,a);const m=1/(f+x+h);return o=x*m,a=h*m,e.copy(n).addScaledVector(Rs,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Yi{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Eo.subVectors(this.max,Cr),Ls.subVectors(t.a,Cr),Ds.subVectors(t.b,Cr),Is.subVectors(t.c,Cr),Li.subVectors(Ds,Ls),Di.subVectors(Is,Ds),Ki.subVectors(Ls,Is);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Ki.z,Ki.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Ki.z,0,-Ki.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Ki.y,Ki.x,0];return!ec(e,Ls,Ds,Is,Eo)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,Ls,Ds,Is,Eo))?!1:(wo.crossVectors(Li,Di),e=[wo.x,wo.y,wo.z],ec(e,Ls,Ds,Is,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ci=[new H,new H,new H,new H,new H,new H,new H,new H],Dn=new H,bo=new Yi,Ls=new H,Ds=new H,Is=new H,Li=new H,Di=new H,Ki=new H,Cr=new H,Eo=new H,wo=new H,Qi=new H;function ec(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);const a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Ie=new H,To=new bt;let xp=0;class De{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yu&&(t.usage=this.usage),t}}class gf extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xf extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}}const _p=new Yi,Rr=new H,nc=new H;class ys{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_p.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);const e=Rr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(nc)),this.expandByPoint(Rr.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let vp=0;const vn=new re,ic=new ve,Us=new H,fn=new Yi,Pr=new Yi,Ve=new H;class ae extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bd(t)?xf:gf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(fn.min,Pr.min),fn.expandByPoint(Ve),Ve.addVectors(fn.max,Pr.max),fn.expandByPoint(Ve)):(fn.expandByPoint(Pr.min),fn.expandByPoint(Pr.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ve.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(t,l),Ve.add(Us)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let M=0;M<n.count;M++)a[M]=new H,c[M]=new H;const l=new H,u=new H,g=new H,h=new bt,p=new bt,d=new bt,x=new H,f=new H;function m(M,S,B){l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),g.fromBufferAttribute(n,B),h.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),d.fromBufferAttribute(r,B),u.sub(l),g.sub(l),p.sub(h),d.sub(h);const D=1/(p.x*d.y-d.x*p.y);isFinite(D)&&(x.copy(u).multiplyScalar(d.y).addScaledVector(g,-p.y).multiplyScalar(D),f.copy(g).multiplyScalar(p.x).addScaledVector(u,-d.x).multiplyScalar(D),a[M].add(x),a[S].add(x),a[B].add(x),c[M].add(f),c[S].add(f),c[B].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,S=v.length;M<S;++M){const B=v[M],D=B.start,z=B.count;for(let C=D,F=D+z;C<F;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const y=new H,_=new H,w=new H,T=new H;function A(M){w.fromBufferAttribute(s,M),T.copy(w);const S=a[M];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(T,S);const D=_.dot(c[M])<0?-1:1;o.setXYZW(M,y.x,y.y,y.z,D)}for(let M=0,S=v.length;M<S;++M){const B=v[M],D=B.start,z=B.count;for(let C=D,F=D+z;C<F;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,g=new H;if(t)for(let h=0,p=t.count;h<p;h+=3){const d=t.getX(h+0),x=t.getX(h+1),f=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),u.subVectors(o,r),g.subVectors(s,r),u.cross(g),a.fromBufferAttribute(n,d),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),g.subVectors(s,r),u.cross(g),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,g=a.normalized,h=new l.constructor(c.length*u);let p=0,d=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let m=0;m<u;m++)h[d++]=l[p++]}return new De(h,u,g)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,g=l.length;u<g;u++){const h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let g=0,h=l.length;g<h;g++){const p=l[g];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],g=r[l];for(let h=0,p=g.length;h<p;h++)u.push(g[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const g=o[l];this.addGroup(g.start,g.count,g.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Mp=0;class Zi extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=nr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==Xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Lc&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const li=new H,sc=new H,Ao=new H,Ii=new H,rc=new H,Co=new H,oc=new H;class Ta{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sc.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(sc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ao),a=Ii.dot(this.direction),c=-Ii.dot(Ao),l=Ii.lengthSq(),u=Math.abs(1-o*o);let g,h,p,d;if(u>0)if(g=o*c-a,h=o*a-c,d=r*u,g>=0)if(h>=-d)if(h<=d){const x=1/u;g*=x,h*=x,p=g*(g+o*h+2*a)+h*(o*g+h+2*c)+l}else h=r,g=Math.max(0,-(o*h+a)),p=-g*g+h*(h+2*c)+l;else h=-r,g=Math.max(0,-(o*h+a)),p=-g*g+h*(h+2*c)+l;else h<=-d?(g=Math.max(0,-(-o*r+a)),h=g>0?-r:Math.min(Math.max(-r,-c),r),p=-g*g+h*(h+2*c)+l):h<=d?(g=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(g=Math.max(0,-(o*r+a)),h=g>0?r:Math.min(Math.max(-r,-c),r),p=-g*g+h*(h+2*c)+l);else h=o>0?-r:r,g=Math.max(0,-(o*h+a)),p=-g*g+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(sc).addScaledVector(Ao,h),p}intersectSphere(t,e){li.subVectors(t.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(t.min.z-h.z)*g,c=(t.max.z-h.z)*g):(a=(t.max.z-h.z)*g,c=(t.min.z-h.z)*g),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){rc.subVectors(e,t),Co.subVectors(n,t),oc.crossVectors(rc,Co);let o=this.direction.dot(oc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);const c=a*this.direction.dot(Co.crossVectors(Ii,Co));if(c<0)return null;const l=a*this.direction.dot(rc.cross(Ii));if(l<0||c+l>o)return null;const u=-a*Ii.dot(oc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class an extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ou=new re,ts=new Ta,Ro=new ys,Bu=new H,Po=new H,Lo=new H,Do=new H,ac=new H,Io=new H,zu=new H,Uo=new H;class ee extends ve{constructor(t=new ae,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],g=r[c];u!==0&&(ac.fromBufferAttribute(g,t),o?Io.addScaledVector(ac,u):Io.addScaledVector(ac.sub(e),u))}e.add(Io)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Ro.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ro,Bu)===null||ts.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=h.length;d<x;d++){const f=h[d],m=o[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let _=v,w=y;_<w;_+=3){const T=a.getX(_),A=a.getX(_+1),M=a.getX(_+2);s=No(this,m,t,n,l,u,g,T,A,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const d=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=d,m=x;f<m;f+=3){const v=a.getX(f),y=a.getX(f+1),_=a.getX(f+2);s=No(this,o,t,n,l,u,g,v,y,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,x=h.length;d<x;d++){const f=h[d],m=o[f.materialIndex],v=Math.max(f.start,p.start),y=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let _=v,w=y;_<w;_+=3){const T=_,A=_+1,M=_+2;s=No(this,m,t,n,l,u,g,T,A,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const d=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let f=d,m=x;f<m;f+=3){const v=f,y=f+1,_=f+2;s=No(this,o,t,n,l,u,g,v,y,_),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function yp(i,t,e,n,s,r,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Xi,a),c===null)return null;Uo.copy(a),Uo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Uo);return l<e.near||l>e.far?null:{distance:l,point:Uo.clone(),object:i}}function No(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Lo),i.getVertexPosition(l,Do);const u=yp(i,t,e,n,Po,Lo,Do,zu);if(u){const g=new H;On.getBarycoord(zu,Po,Lo,Do,g),s&&(u.uv=On.getInterpolatedAttribute(s,a,c,l,g,new bt)),r&&(u.uv1=On.getInterpolatedAttribute(r,a,c,l,g,new bt)),o&&(u.normal=On.getInterpolatedAttribute(o,a,c,l,g,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new H,materialIndex:0};On.getNormal(Po,Lo,Do,h.normal),u.face=h,u.barycoord=g}return u}class Sp extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Er extends Ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qe,u=qe,g,h){super(null,o,a,c,l,u,s,r,g,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vu extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ns=new re,ku=new re,Fo=[],Gu=new Yi,bp=new re,Lr=new ee,Dr=new ys;class pr extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vu(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Gu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Gu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Dr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),t.ray.intersectsSphere(Dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),ku.multiplyMatrices(n,Ns),Lr.matrixWorld=ku,Lr.raycast(t,Fo);for(let o=0,a=Fo.length;o<a;o++){const c=Fo[o];c.instanceId=r,c.object=this,e.push(c)}Fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,vs,Bn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cc=new H,Ep=new H,wp=new Jt;class Oi{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=cc.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(cc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wp.getNormalMatrix(t),s=this.coplanarPoint(cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new ys,Tp=new bt(.5,.5),Oo=new H;class Aa{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],g=r[5],h=r[6],p=r[7],d=r[8],x=r[9],f=r[10],m=r[11],v=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-o,p-u,m-d,w-v).normalize(),s[1].setComponents(l+o,p+u,m+d,w+v).normalize(),s[2].setComponents(l+a,p+g,m+x,w+y).normalize(),s[3].setComponents(l-a,p-g,m-x,w-y).normalize(),n)s[4].setComponents(c,h,f,_).normalize(),s[5].setComponents(l-c,p-h,m-f,w-_).normalize();else if(s[4].setComponents(l-c,p-h,m-f,w-_).normalize(),e===Jn)s[5].setComponents(l+c,p+h,m+f,w+_).normalize();else if(e===oo)s[5].setComponents(c,h,f,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){es.center.set(0,0,0);const e=Tp.distanceTo(t.center);return es.radius=.7071067811865476+e,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ca extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const pa=new H,ma=new H,Hu=new re,Ir=new Ta,Bo=new ys,lc=new H,Wu=new H;class Xl extends ve{constructor(t=new ae,e=new Ca){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)pa.fromBufferAttribute(e,s-1),ma.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=pa.distanceTo(ma);t.setAttribute("lineDistance",new Yt(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;Hu.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(Hu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=p,f=d-1;x<f;x+=l){const m=u.getX(x),v=u.getX(x+1),y=zo(this,t,Ir,c,m,v,x);y&&e.push(y)}if(this.isLineLoop){const x=u.getX(d-1),f=u.getX(p),m=zo(this,t,Ir,c,x,f,d-1);m&&e.push(m)}}else{const p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=p,f=d-1;x<f;x+=l){const m=zo(this,t,Ir,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=zo(this,t,Ir,c,d-1,p,d-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(pa.fromBufferAttribute(a,s),ma.fromBufferAttribute(a,r),e.distanceSqToSegment(pa,ma,lc,Wu)>n)return;lc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(lc);if(!(l<t.near||l>t.far))return{distance:l,point:Wu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Xu=new H,qu=new H;class Ap extends Xl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xu.fromBufferAttribute(e,s),qu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xu.distanceTo(qu);t.setAttribute("lineDistance",new Yt(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ql extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yu=new re,_l=new Ta,Vo=new ys,ko=new H;class _f extends ve{constructor(t=new ae,e=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;Yu.copy(s).invert(),_l.copy(t.ray).applyMatrix4(Yu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,g=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let d=h,x=p;d<x;d++){const f=l.getX(d);ko.fromBufferAttribute(g,f),Zu(ko,f,c,s,t,e,this)}}else{const h=Math.max(0,o.start),p=Math.min(g.count,o.start+o.count);for(let d=h,x=p;d<x;d++)ko.fromBufferAttribute(g,d),Zu(ko,d,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zu(i,t,e,n,s,r,o){const a=_l.distanceSqToPoint(i);if(a<e){const c=new H;_l.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class vf extends Ke{constructor(t=[],e=gs,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cp extends Ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mr extends Ke{constructor(t,e,n=Qn,s,r,o,a=qe,c=qe,l,u=wi,g=1){if(u!==wi&&u!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:g};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Rp extends mr{constructor(t,e=Qn,n=gs,s,r,o=qe,a=qe,c,l=wi){const u={width:t,height:t,depth:1},g=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,c,l),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Mf extends Ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class cn extends ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],g=[];let h=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(g,2));function d(x,f,m,v,y,_,w,T,A,M,S){const B=_/A,D=w/M,z=_/2,C=w/2,F=T/2,L=A+1,R=M+1;let I=0,G=0;const U=new H;for(let k=0;k<R;k++){const X=k*D-C;for(let Z=0;Z<L;Z++){const st=Z*B-z;U[x]=st*v,U[f]=X*y,U[m]=F,l.push(U.x,U.y,U.z),U[x]=0,U[f]=0,U[m]=T>0?1:-1,u.push(U.x,U.y,U.z),g.push(Z/A),g.push(1-k/M),I+=1}}for(let k=0;k<M;k++)for(let X=0;X<A;X++){const Z=h+X+L*k,st=h+X+L*(k+1),dt=h+(X+1)+L*(k+1),J=h+(X+1)+L*k;c.push(Z,st,J),c.push(st,dt,J),G+=6}a.addGroup(p,G,S),p+=G,h+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Yl extends ae{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=e/2,g=Math.PI/2*t,h=e,p=2*g+h,d=n*2+r,x=s+1,f=new H,m=new H;for(let v=0;v<=d;v++){let y=0,_=0,w=0,T=0;if(v<=n){const S=v/n,B=S*Math.PI/2;_=-u-t*Math.cos(B),w=t*Math.sin(B),T=-t*Math.cos(B),y=S*g}else if(v<=n+r){const S=(v-n)/r;_=-u+S*e,w=t,T=0,y=g+S*h}else{const S=(v-n-r)/n,B=S*Math.PI/2;_=u+t*Math.sin(B),w=t*Math.cos(B),T=t*Math.sin(B),y=g+h+S*g}const A=Math.max(0,Math.min(1,y/p));let M=0;v===0?M=.5/s:v===d&&(M=-.5/s);for(let S=0;S<=s;S++){const B=S/s,D=B*Math.PI*2,z=Math.sin(D),C=Math.cos(D);m.x=-w*C,m.y=_,m.z=w*z,a.push(m.x,m.y,m.z),f.set(-w*C,T,w*z),f.normalize(),c.push(f.x,f.y,f.z),l.push(B+M,A)}if(v>0){const S=(v-1)*x;for(let B=0;B<s;B++){const D=S+B,z=S+B+1,C=v*x+B,F=v*x+B+1;o.push(D,z,C),o.push(z,F,C)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class xe extends ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],g=[],h=[],p=[];let d=0;const x=[],f=n/2;let m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(p,2));function v(){const _=new H,w=new H;let T=0;const A=(e-t)/n;for(let M=0;M<=r;M++){const S=[],B=M/r,D=B*(e-t)+t;for(let z=0;z<=s;z++){const C=z/s,F=C*c+a,L=Math.sin(F),R=Math.cos(F);w.x=D*L,w.y=-B*n+f,w.z=D*R,g.push(w.x,w.y,w.z),_.set(L,A,R).normalize(),h.push(_.x,_.y,_.z),p.push(C,1-B),S.push(d++)}x.push(S)}for(let M=0;M<s;M++)for(let S=0;S<r;S++){const B=x[S][M],D=x[S+1][M],z=x[S+1][M+1],C=x[S][M+1];(t>0||S!==0)&&(u.push(B,D,C),T+=3),(e>0||S!==r-1)&&(u.push(D,z,C),T+=3)}l.addGroup(m,T,0),m+=T}function y(_){const w=d,T=new bt,A=new H;let M=0;const S=_===!0?t:e,B=_===!0?1:-1;for(let z=1;z<=s;z++)g.push(0,f*B,0),h.push(0,B,0),p.push(.5,.5),d++;const D=d;for(let z=0;z<=s;z++){const F=z/s*c+a,L=Math.cos(F),R=Math.sin(F);A.x=S*R,A.y=f*B,A.z=S*L,g.push(A.x,A.y,A.z),h.push(0,B,0),T.x=L*.5+.5,T.y=R*.5*B+.5,p.push(T.x,T.y),d++}for(let z=0;z<s;z++){const C=w+z,F=D+z;_===!0?u.push(F,F+1,C):u.push(F+1,F,C),M+=3}l.addGroup(m,M,_===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ti extends xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ti(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mo extends ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new H,_=new H,w=new H;for(let T=0;T<e.length;T+=3)p(e[T+0],y),p(e[T+1],_),p(e[T+2],w),c(y,_,w,v)}function c(v,y,_,w){const T=w+1,A=[];for(let M=0;M<=T;M++){A[M]=[];const S=v.clone().lerp(_,M/T),B=y.clone().lerp(_,M/T),D=T-M;for(let z=0;z<=D;z++)z===0&&M===T?A[M][z]=S:A[M][z]=S.clone().lerp(B,z/D)}for(let M=0;M<T;M++)for(let S=0;S<2*(T-M)-1;S++){const B=Math.floor(S/2);S%2===0?(h(A[M][B+1]),h(A[M+1][B]),h(A[M][B])):(h(A[M][B+1]),h(A[M+1][B+1]),h(A[M+1][B]))}}function l(v){const y=new H;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){const v=new H;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const _=f(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;o.push(_,1-w)}d(),g()}function g(){for(let v=0;v<o.length;v+=6){const y=o[v+0],_=o[v+2],w=o[v+4],T=Math.max(y,_,w),A=Math.min(y,_,w);T>.9&&A<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function p(v,y){const _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function d(){const v=new H,y=new H,_=new H,w=new H,T=new bt,A=new bt,M=new bt;for(let S=0,B=0;S<r.length;S+=9,B+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[B+0],o[B+1]),A.set(o[B+2],o[B+3]),M.set(o[B+4],o[B+5]),w.copy(v).add(y).add(_).divideScalar(3);const D=f(w);x(T,B+0,v,D),x(A,B+2,y,D),x(M,B+4,_,D)}}function x(v,y,_,w){w<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=w/2/Math.PI+.5)}function f(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mo(t.vertices,t.indices,t.radius,t.detail)}}class Ra extends mo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ra(t.radius,t.detail)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],h=n[s+1]-u,p=(o-u)/h;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new bt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,s=[],r=[],o=[],a=new H,c=new re;for(let p=0;p<=t;p++){const d=p/t;s[p]=this.getTangentAt(d,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),g=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),g<=l&&(l=g,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const d=Math.acos(ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Zl extends ni{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),g=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*g+this.aX,l=h*g+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pp extends Zl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function $l(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,g){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+g)+(c-a)/g;h*=u,p*=u,s(o,a,h,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Go=new H,uc=new $l,hc=new $l,fc=new $l;class jl extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),l=Go);const g=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Go),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let d=Math.pow(l.distanceToSquared(g),p),x=Math.pow(g.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(u),p);x<1e-4&&(x=1),d<1e-4&&(d=x),f<1e-4&&(f=x),uc.initNonuniformCatmullRom(l.x,g.x,h.x,u.x,d,x,f),hc.initNonuniformCatmullRom(l.y,g.y,h.y,u.y,d,x,f),fc.initNonuniformCatmullRom(l.z,g.z,h.z,u.z,d,x,f)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(l.x,g.x,h.x,u.x,this.tension),hc.initCatmullRom(l.y,g.y,h.y,u.y,this.tension),fc.initCatmullRom(l.z,g.z,h.z,u.z,this.tension));return n.set(uc.calc(c),hc.calc(c),fc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $u(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Lp(i,t){const e=1-i;return e*e*t}function Dp(i,t){return 2*(1-i)*i*t}function Ip(i,t){return i*i*t}function Kr(i,t,e,n){return Lp(i,t)+Dp(i,e)+Ip(i,n)}function Up(i,t){const e=1-i;return e*e*e*t}function Np(i,t){const e=1-i;return 3*e*e*i*t}function Fp(i,t){return 3*(1-i)*i*i*t}function Op(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return Up(i,t)+Np(i,e)+Fp(i,n)+Op(i,s)}class yf extends ni{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bp extends ni{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,s.x,r.x,o.x,a.x),Qr(t,s.y,r.y,o.y,a.y),Qr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sf extends ni{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zp extends ni{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bf extends ni{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ef extends ni{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wf extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],g=s[o>s.length-3?s.length-1:o+2];return n.set($u(a,c.x,l.x,u.x,g.x),$u(a,c.y,l.y,u.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var ga=Object.freeze({__proto__:null,ArcCurve:Pp,CatmullRomCurve3:jl,CubicBezierCurve:yf,CubicBezierCurve3:Bp,EllipseCurve:Zl,LineCurve:Sf,LineCurve3:zp,QuadraticBezierCurve:bf,QuadraticBezierCurve3:Ef,SplineCurve:wf});class Vp extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ga[s.type]().fromJSON(s))}return this}}class ju extends Vp{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Sf(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new bf(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new yf(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Zl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const g=l.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Tf extends ju{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ju().fromJSON(s))}return this}}function kp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Af(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=qp(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let u=a,g=c;for(let h=e;h<s;h+=e){const p=i[h],d=i[h+1];p<a&&(a=p),d<c&&(c=d),p>u&&(u=p),d>g&&(g=d)}l=Math.max(u-a,g-c),l=l!==0?32767/l:0}return co(r,o,e,a,c,l,0),o}function Af(i,t,e,n,s){let r;if(s===im(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&gr(r,r.next)&&(uo(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||Ee(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Jp(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Hp(i,n,s,r):Gp(i)){t.push(c.i,i.i,l.i),uo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wp(xs(i),t),co(i,t,e,n,s,r,2)):o===2&&Xp(i,t,e,n,s,r):co(xs(i),t,e,n,s,r,1);break}}}function Gp(i){const t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),g=Math.min(a,c,l),h=Math.max(s,r,o),p=Math.max(a,c,l);let d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=h&&d.y>=g&&d.y<=p&&Hr(s,a,r,c,o,l,d.x,d.y)&&Ee(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Hp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,u=s.y,g=r.y,h=o.y,p=Math.min(a,c,l),d=Math.min(u,g,h),x=Math.max(a,c,l),f=Math.max(u,g,h),m=vl(p,d,t,e,n),v=vl(x,f,t,e,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=f&&y!==s&&y!==o&&Hr(a,u,c,g,l,h,y.x,y.y)&&Ee(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=d&&_.y<=f&&_!==s&&_!==o&&Hr(a,u,c,g,l,h,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=f&&y!==s&&y!==o&&Hr(a,u,c,g,l,h,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=d&&_.y<=f&&_!==s&&_!==o&&Hr(a,u,c,g,l,h,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Wp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!gr(n,s)&&Rf(n,e,e.next,s)&&lo(n,s)&&lo(s,n)&&(t.push(n.i,e.i,s.i),uo(e),uo(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function Xp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tm(o,a)){let c=Pf(o,a);o=xs(o,o.next),c=xs(c,c.next),co(o,t,e,n,s,r,0),co(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qp(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Af(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Qp(l))}s.sort(Yp);for(let r=0;r<s.length;r++)e=Zp(s[r],e);return e}function Yp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zp(i,t){const e=$p(i,t);if(!e)return t;const n=Pf(e,i);return xs(n,n.next),xs(e,e.next)}function $p(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Cf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const g=Math.abs(s-e.y)/(n-e.x);lo(e,i)&&(g<u||g===u&&(e.x>o.x||e.x===o.x&&jp(o,e)))&&(o=e,u=g)}e=e.next}while(e!==a);return o}function jp(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Jp(i,t,e,n){let s=i;do s.z===0&&(s.z=vl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kp(s)}function Kp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Qp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Hr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Cf(i,t,e,n,s,r,o,a)}function tm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!em(i,t)&&(lo(i,t)&&lo(t,i)&&nm(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||gr(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function Rf(i,t,e,n){const s=Wo(Ee(i,t,e)),r=Wo(Ee(i,t,n)),o=Wo(Ee(e,n,i)),a=Wo(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&Ho(i,e,t)||r===0&&Ho(i,n,t)||o===0&&Ho(e,i,n)||a===0&&Ho(e,t,n))}function Ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wo(i){return i>0?1:i<0?-1:0}function em(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function nm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pf(i,t){const e=Ml(i.i,i.x,i.y),n=Ml(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){const s=Ml(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ml(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class sm{static triangulate(t,e,n=2){return kp(t,e,n)}}class Js{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Js.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ku(t),Qu(n,t);let o=t.length;e.forEach(Ku);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Qu(n,e[c]);const a=sm.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ku(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Jl extends ae{constructor(t=new Tf([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:rm;let y,_=!1,w,T,A,M;if(m){y=m.getSpacedPoints(u),_=!0,h=!1;const j=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(u,j),T=new H,A=new H,M=new H}h||(f=0,p=0,d=0,x=0);const S=a.extractPoints(l);let B=S.shape;const D=S.holes;if(!Js.isClockWise(B)){B=B.reverse();for(let j=0,Q=D.length;j<Q;j++){const it=D[j];Js.isClockWise(it)&&(D[j]=it.reverse())}}function C(j){const it=10000000000000001e-36;let mt=j[0];for(let O=1;O<=j.length;O++){const Et=O%j.length,yt=j[Et],Ct=yt.x-mt.x,ft=yt.y-mt.y,N=Ct*Ct+ft*ft,b=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(mt.x),Math.abs(mt.y)),Y=it*b*b;if(N<=Y){j.splice(Et,1),O--;continue}mt=yt}}C(B),D.forEach(C);const F=D.length,L=B;for(let j=0;j<F;j++){const Q=D[j];B=B.concat(Q)}function R(j,Q,it){return Q||ie("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Q,it)}const I=B.length;function G(j,Q,it){let mt,O,Et;const yt=j.x-Q.x,Ct=j.y-Q.y,ft=it.x-j.x,N=it.y-j.y,b=yt*yt+Ct*Ct,Y=yt*N-Ct*ft;if(Math.abs(Y)>Number.EPSILON){const rt=Math.sqrt(b),ht=Math.sqrt(ft*ft+N*N),at=Q.x-Ct/rt,It=Q.y+yt/rt,Mt=it.x-N/ht,kt=it.y+ft/ht,Wt=((Mt-at)*N-(kt-It)*ft)/(yt*N-Ct*ft);mt=at+yt*Wt-j.x,O=It+Ct*Wt-j.y;const gt=mt*mt+O*O;if(gt<=2)return new bt(mt,O);Et=Math.sqrt(gt/2)}else{let rt=!1;yt>Number.EPSILON?ft>Number.EPSILON&&(rt=!0):yt<-Number.EPSILON?ft<-Number.EPSILON&&(rt=!0):Math.sign(Ct)===Math.sign(N)&&(rt=!0),rt?(mt=-Ct,O=yt,Et=Math.sqrt(b)):(mt=yt,O=Ct,Et=Math.sqrt(b/2))}return new bt(mt/Et,O/Et)}const U=[];for(let j=0,Q=L.length,it=Q-1,mt=j+1;j<Q;j++,it++,mt++)it===Q&&(it=0),mt===Q&&(mt=0),U[j]=G(L[j],L[it],L[mt]);const k=[];let X,Z=U.concat();for(let j=0,Q=F;j<Q;j++){const it=D[j];X=[];for(let mt=0,O=it.length,Et=O-1,yt=mt+1;mt<O;mt++,Et++,yt++)Et===O&&(Et=0),yt===O&&(yt=0),X[mt]=G(it[mt],it[Et],it[yt]);k.push(X),Z=Z.concat(X)}let st;if(f===0)st=Js.triangulateShape(L,D);else{const j=[],Q=[];for(let it=0;it<f;it++){const mt=it/f,O=p*Math.cos(mt*Math.PI/2),Et=d*Math.sin(mt*Math.PI/2)+x;for(let yt=0,Ct=L.length;yt<Ct;yt++){const ft=R(L[yt],U[yt],Et);et(ft.x,ft.y,-O),mt===0&&j.push(ft)}for(let yt=0,Ct=F;yt<Ct;yt++){const ft=D[yt];X=k[yt];const N=[];for(let b=0,Y=ft.length;b<Y;b++){const rt=R(ft[b],X[b],Et);et(rt.x,rt.y,-O),mt===0&&N.push(rt)}mt===0&&Q.push(N)}}st=Js.triangulateShape(j,Q)}const dt=st.length,J=d+x;for(let j=0;j<I;j++){const Q=h?R(B[j],Z[j],J):B[j];_?(A.copy(w.normals[0]).multiplyScalar(Q.x),T.copy(w.binormals[0]).multiplyScalar(Q.y),M.copy(y[0]).add(A).add(T),et(M.x,M.y,M.z)):et(Q.x,Q.y,0)}for(let j=1;j<=u;j++)for(let Q=0;Q<I;Q++){const it=h?R(B[Q],Z[Q],J):B[Q];_?(A.copy(w.normals[j]).multiplyScalar(it.x),T.copy(w.binormals[j]).multiplyScalar(it.y),M.copy(y[j]).add(A).add(T),et(M.x,M.y,M.z)):et(it.x,it.y,g/u*j)}for(let j=f-1;j>=0;j--){const Q=j/f,it=p*Math.cos(Q*Math.PI/2),mt=d*Math.sin(Q*Math.PI/2)+x;for(let O=0,Et=L.length;O<Et;O++){const yt=R(L[O],U[O],mt);et(yt.x,yt.y,g+it)}for(let O=0,Et=D.length;O<Et;O++){const yt=D[O];X=k[O];for(let Ct=0,ft=yt.length;Ct<ft;Ct++){const N=R(yt[Ct],X[Ct],mt);_?et(N.x,N.y+y[u-1].y,y[u-1].x+it):et(N.x,N.y,g+it)}}}E(),V();function E(){const j=s.length/3;if(h){let Q=0,it=I*Q;for(let mt=0;mt<dt;mt++){const O=st[mt];lt(O[2]+it,O[1]+it,O[0]+it)}Q=u+f*2,it=I*Q;for(let mt=0;mt<dt;mt++){const O=st[mt];lt(O[0]+it,O[1]+it,O[2]+it)}}else{for(let Q=0;Q<dt;Q++){const it=st[Q];lt(it[2],it[1],it[0])}for(let Q=0;Q<dt;Q++){const it=st[Q];lt(it[0]+I*u,it[1]+I*u,it[2]+I*u)}}n.addGroup(j,s.length/3-j,0)}function V(){const j=s.length/3;let Q=0;W(L,Q),Q+=L.length;for(let it=0,mt=D.length;it<mt;it++){const O=D[it];W(O,Q),Q+=O.length}n.addGroup(j,s.length/3-j,1)}function W(j,Q){let it=j.length;for(;--it>=0;){const mt=it;let O=it-1;O<0&&(O=j.length-1);for(let Et=0,yt=u+f*2;Et<yt;Et++){const Ct=I*Et,ft=I*(Et+1),N=Q+mt+Ct,b=Q+O+Ct,Y=Q+O+ft,rt=Q+mt+ft;pt(N,b,Y,rt)}}}function et(j,Q,it){c.push(j),c.push(Q),c.push(it)}function lt(j,Q,it){ot(j),ot(Q),ot(it);const mt=s.length/3,O=v.generateTopUV(n,s,mt-3,mt-2,mt-1);ut(O[0]),ut(O[1]),ut(O[2])}function pt(j,Q,it,mt){ot(j),ot(Q),ot(mt),ot(Q),ot(it),ot(mt);const O=s.length/3,Et=v.generateSideWallUV(n,s,O-6,O-3,O-2,O-1);ut(Et[0]),ut(Et[1]),ut(Et[3]),ut(Et[1]),ut(Et[2]),ut(Et[3])}function ot(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function ut(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return om(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ga[s.type]().fromJSON(s)),new Jl(n,t.options)}}const rm={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new bt(r,o),new bt(a,c),new bt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],g=t[n*3+2],h=t[s*3],p=t[s*3+1],d=t[s*3+2],x=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new bt(o,1-c),new bt(l,1-g),new bt(h,1-d),new bt(x,1-m)]:[new bt(a,1-c),new bt(u,1-g),new bt(p,1-d),new bt(f,1-m)]}};function om(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ti extends mo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ti(t.radius,t.detail)}}class kn extends mo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new kn(t.radius,t.detail)}}class ei extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,g=t/a,h=e/c,p=[],d=[],x=[],f=[];for(let m=0;m<u;m++){const v=m*h-o;for(let y=0;y<l;y++){const _=y*g-r;d.push(_,-v,0),x.push(0,0,1),f.push(y/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const y=v+l*m,_=v+l*(m+1),w=v+1+l*(m+1),T=v+1+l*m;p.push(y,_,T),p.push(_,w,T)}this.setIndex(p),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ue extends ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],g=new H,h=new H,p=[],d=[],x=[],f=[];for(let m=0;m<=n;m++){const v=[],y=m/n;let _=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const T=w/e;g.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),g.y=t*Math.cos(o+y*a),g.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),d.push(g.x,g.y,g.z),h.copy(g).normalize(),x.push(h.x,h.y,h.z),f.push(T+_,1-y),v.push(l++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const y=u[m][v+1],_=u[m][v],w=u[m+1][v],T=u[m+1][v+1];(m!==0||o>0)&&p.push(y,_,T),(m!==n-1||c<Math.PI)&&p.push(_,w,T)}this.setIndex(p),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pa extends ae{constructor(t=new Ef(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,c=new H,l=new bt;let u=new H;const g=[],h=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(p,2));function x(){for(let y=0;y<e;y++)f(y);f(r===!1?e:0),v(),m()}function f(y){u=t.getPointAt(y/e,u);const _=o.normals[y],w=o.binormals[y];for(let T=0;T<=s;T++){const A=T/s*Math.PI*2,M=Math.sin(A),S=-Math.cos(A);c.x=S*_.x+M*w.x,c.y=S*_.y+M*w.y,c.z=S*_.z+M*w.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,g.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){const w=(s+1)*(y-1)+(_-1),T=(s+1)*y+(_-1),A=(s+1)*y+_,M=(s+1)*(y-1)+_;d.push(w,T,M),d.push(T,A,M)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Pa(new ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function xr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=xr(i[e]);for(const s in n)t[s]=n[s]}return t}function am(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const cm={clone:xr,merge:en};var lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class hm extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ce extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fm extends Zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ll,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dm extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pm extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Kl extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Df extends Kl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const dc=new re,th=new H,eh=new H;class If{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;th.setFromMatrixPosition(t.matrixWorld),e.position.copy(th),eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eh),e.updateMatrixWorld(),dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dc,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===oo||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Xo=new H,qo=new qi,Hn=new H;class Uf extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xo,qo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Xo,qo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new H,nh=new bt,ih=new bt;class sn extends Uf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class mm extends If{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}}class sr extends Kl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class La extends Uf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gm extends If{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xm extends Kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new gm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Fs=-90,Os=1;class _m extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Fs,Os,t,e);s.layers=this.layers,this.add(s);const r=new sn(Fs,Os,t,e);r.layers=this.layers,this.add(r);const o=new sn(Fs,Os,t,e);o.layers=this.layers,this.add(o);const a=new sn(Fs,Os,t,e);a.layers=this.layers,this.add(a);const c=new sn(Fs,Os,t,e);c.layers=this.layers,this.add(c);const l=new sn(Fs,Os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,g=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(g,h,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class vm extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const sh=new re;class Mm{constructor(t,e,n=0,s=1/0){this.ray=new Ta(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sh),this}intersectObject(t,e=!0,n=[]){return yl(t,this,n,e),n.sort(rh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yl(t[s],this,n,e);return n.sort(rh),n}}function rh(i,t){return i.distance-t.distance}function yl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)yl(r[o],t,e,!0)}}function oh(i,t,e,n){const s=ym(n);switch(e){case hf:return i*t;case vs:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case fr:return i*t*2/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case ff:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:case Hc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Gc:return Math.max(i,8)*Math.max(t,8)/2;case Wc:case Xc:case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qc:case $c:case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hl:case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gl:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(i){switch(i){case gn:case af:return{byteLength:1,components:1};case so:case cf:case Ei:return{byteLength:2,components:1};case Il:case Ul:return{byteLength:2,components:4};case Qn:case Dl:case Bn:return{byteLength:4,components:1};case lf:case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);function Nf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sm(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,g=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:g}}function n(a,c,l){const u=c.array,g=c.updateRanges;if(i.bindBuffer(l,a),g.length===0)i.bufferSubData(l,0,u);else{g.sort((p,d)=>p.start-d.start);let h=0;for(let p=1;p<g.length;p++){const d=g[h],x=g[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++h,g[h]=x)}g.length=h+1;for(let p=0,d=g.length;p<d;p++){const x=g[p];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
}`,S0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,$g=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,tx=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:bm,alphahash_pars_fragment:Em,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Cm,aomap_fragment:Rm,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Im,beginnormal_vertex:Um,bsdfs:Nm,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:km,color_fragment:Gm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,cube_uv_reflection_fragment:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:$m,displacementmap_vertex:jm,emissivemap_fragment:Jm,emissivemap_pars_fragment:Km,colorspace_fragment:Qm,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:o0,fog_pars_vertex:a0,fog_fragment:c0,fog_pars_fragment:l0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:h0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:M0,lights_physical_pars_fragment:y0,lights_fragment_begin:S0,lights_fragment_maps:b0,lights_fragment_end:E0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:C0,map_fragment:R0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:U0,morphinstance_vertex:N0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:z0,normal_fragment_begin:V0,normal_fragment_maps:k0,normal_pars_fragment:G0,normal_pars_vertex:H0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:$0,opaque_fragment:j0,packing:J0,premultiplied_alpha_fragment:K0,project_vertex:Q0,dithering_fragment:tg,dithering_pars_fragment:eg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:cg,skinning_pars_vertex:lg,skinning_vertex:ug,skinnormal_vertex:hg,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:_g,uv_pars_vertex:vg,uv_vertex:Mg,worldpos_vertex:yg,background_vert:Sg,background_frag:bg,backgroundCube_vert:Eg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Ag,depth_vert:Cg,depth_frag:Rg,distance_vert:Pg,distance_frag:Lg,equirect_vert:Dg,equirect_frag:Ig,linedashed_vert:Ug,linedashed_frag:Ng,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:Vg,meshmatcap_frag:kg,meshnormal_vert:Gg,meshnormal_frag:Hg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Zg,meshtoon_frag:$g,points_vert:jg,points_frag:Jg,shadow_vert:Kg,shadow_frag:Qg,sprite_vert:tx,sprite_frag:ex},wt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},jn={basic:{uniforms:en([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:en([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:en([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:en([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:en([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:en([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:en([wt.points,wt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:en([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:en([wt.common,wt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:en([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:en([wt.sprite,wt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:en([wt.common,wt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:en([wt.lights,wt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};jn.physical={uniforms:en([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Yo={r:0,b:0,g:0},ns=new Vn,nx=new re;function ix(i,t,e,n,s,r){const o=new Lt(0);let a=s===!0?0:1,c,l,u=null,g=0,h=null;function p(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const _=v.backgroundBlurriness>0;y=t.get(y,_)}return y}function d(v){let y=!1;const _=p(v);_===null?f(o,a):_&&_.isColor&&(f(_,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){const _=p(y);_&&(_.isCubeTexture||_.mapping===Ea)?(l===void 0&&(l=new ee(new cn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:xr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),ns.copy(y.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(ns)),l.material.toneMapped=se.getTransfer(_.colorSpace)!==ue,(u!==_||g!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,g=_.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ee(new ei(2,2),new _n({name:"BackgroundMaterial",uniforms:xr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=se.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||g!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,g=_.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,y){v.getRGB(Yo,Lf(i)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,y,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,f(o,a)},render:d,addToRenderList:x,dispose:m}}function sx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(D,z,C,F,L){let R=!1;const I=g(D,F,C,z);r!==I&&(r=I,l(r.object)),R=p(D,F,C,L),R&&d(D,F,C,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,_(D,z,C,F),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function g(D,z,C,F){const L=F.wireframe===!0;let R=n[z.id];R===void 0&&(R={},n[z.id]=R);const I=D.isInstancedMesh===!0?D.id:0;let G=R[I];G===void 0&&(G={},R[I]=G);let U=G[C.id];U===void 0&&(U={},G[C.id]=U);let k=U[L];return k===void 0&&(k=h(c()),U[L]=k),k}function h(D){const z=[],C=[],F=[];for(let L=0;L<e;L++)z[L]=0,C[L]=0,F[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:C,attributeDivisors:F,object:D,attributes:{},index:null}}function p(D,z,C,F){const L=r.attributes,R=z.attributes;let I=0;const G=C.getAttributes();for(const U in G)if(G[U].location>=0){const X=L[U];let Z=R[U];if(Z===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),X===void 0||X.attribute!==Z||Z&&X.data!==Z.data)return!0;I++}return r.attributesNum!==I||r.index!==F}function d(D,z,C,F){const L={},R=z.attributes;let I=0;const G=C.getAttributes();for(const U in G)if(G[U].location>=0){let X=R[U];X===void 0&&(U==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),U==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));const Z={};Z.attribute=X,X&&X.data&&(Z.data=X.data),L[U]=Z,I++}r.attributes=L,r.attributesNum=I,r.index=F}function x(){const D=r.newAttributes;for(let z=0,C=D.length;z<C;z++)D[z]=0}function f(D){m(D,0)}function m(D,z){const C=r.newAttributes,F=r.enabledAttributes,L=r.attributeDivisors;C[D]=1,F[D]===0&&(i.enableVertexAttribArray(D),F[D]=1),L[D]!==z&&(i.vertexAttribDivisor(D,z),L[D]=z)}function v(){const D=r.newAttributes,z=r.enabledAttributes;for(let C=0,F=z.length;C<F;C++)z[C]!==D[C]&&(i.disableVertexAttribArray(C),z[C]=0)}function y(D,z,C,F,L,R,I){I===!0?i.vertexAttribIPointer(D,z,C,L,R):i.vertexAttribPointer(D,z,C,F,L,R)}function _(D,z,C,F){x();const L=F.attributes,R=C.getAttributes(),I=z.defaultAttributeValues;for(const G in R){const U=R[G];if(U.location>=0){let k=L[G];if(k===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){const X=k.normalized,Z=k.itemSize,st=t.get(k);if(st===void 0)continue;const dt=st.buffer,J=st.type,E=st.bytesPerElement,V=J===i.INT||J===i.UNSIGNED_INT||k.gpuType===Dl;if(k.isInterleavedBufferAttribute){const W=k.data,et=W.stride,lt=k.offset;if(W.isInstancedInterleavedBuffer){for(let pt=0;pt<U.locationSize;pt++)m(U.location+pt,W.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pt=0;pt<U.locationSize;pt++)f(U.location+pt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let pt=0;pt<U.locationSize;pt++)y(U.location+pt,Z/U.locationSize,J,X,et*E,(lt+Z/U.locationSize*pt)*E,V)}else{if(k.isInstancedBufferAttribute){for(let W=0;W<U.locationSize;W++)m(U.location+W,k.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let W=0;W<U.locationSize;W++)f(U.location+W);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let W=0;W<U.locationSize;W++)y(U.location+W,Z/U.locationSize,J,X,Z*E,Z/U.locationSize*W*E,V)}}else if(I!==void 0){const X=I[G];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}v()}function w(){S();for(const D in n){const z=n[D];for(const C in z){const F=z[C];for(const L in F){const R=F[L];for(const I in R)u(R[I].object),delete R[I];delete F[L]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;const z=n[D.id];for(const C in z){const F=z[C];for(const L in F){const R=F[L];for(const I in R)u(R[I].object),delete R[I];delete F[L]}}delete n[D.id]}function A(D){for(const z in n){const C=n[z];for(const F in C){const L=C[F];if(L[D.id]===void 0)continue;const R=L[D.id];for(const I in R)u(R[I].object),delete R[I];delete L[D.id]}}}function M(D){for(const z in n){const C=n[z],F=D.isInstancedMesh===!0?D.id:0,L=C[F];if(L!==void 0){for(const R in L){const I=L[R];for(const G in I)u(I[G].object),delete I[G];delete L[R]}delete C[F],Object.keys(C).length===0&&delete n[z]}}}function S(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:B,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function rx(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,g){g!==0&&(i.drawArraysInstanced(n,l,u,g),e.update(u,n,g))}function a(l,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,g);let p=0;for(let d=0;d<g;d++)p+=u[d];e.update(p,n,1)}function c(l,u,g,h){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<l.length;d++)o(l[d],u[d],h[d]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,g);let d=0;for(let x=0;x<g;x++)d+=u[x]*h[x];e.update(d,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ox(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const M=A===Ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!M)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(Xt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const g=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:g,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:w,samples:T}}function ax(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Oi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){const p=g.length!==0||h||n!==0||s;return s=h,n=g.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,h){e=u(g,h,0)},this.setState=function(g,h,p){const d=g.clippingPlanes,x=g.clipIntersection,f=g.clipShadows,m=i.get(g);if(!s||d===null||d.length===0||r&&!f)r?u(null):l();else{const v=r?0:n,y=v*4;let _=m.clippingState||null;c.value=_,_=u(d,h,y,p);for(let w=0;w!==y;++w)_[w]=e[w];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(g,h,p,d){const x=g!==null?g.length:0;let f=null;if(x!==0){if(f=c.value,d!==!0||f===null){const m=p+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(f===null||f.length<m)&&(f=new Float32Array(m));for(let y=0,_=p;y!==x;++y,_+=4)o.copy(g[y]).applyMatrix4(v,a),o.normal.toArray(f,_),f[_+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}const Hi=4,ah=[.125,.215,.35,.446,.526,.582],fs=20,cx=256,Ur=new La,ch=new Lt;let pc=null,mc=0,gc=0,xc=!1;const lx=new H;class lh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=lx}=r;pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=xc,t.scissorTest=!1,Bs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Ei,format:zn,colorSpace:dr,depthBuffer:!1},s=uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ux(r)),this._blurMaterial=fx(r,t,e),this._ggxMaterial=hx(r,t,e)}return s}_compileMaterial(t){const e=new ee(new ae,t);this._renderer.compile(e,Ur)}_sceneToCubeUV(t,e,n,s,r){const c=new sn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],g=this._renderer,h=g.autoClear,p=g.toneMapping;g.getClearColor(ch),g.toneMapping=Kn,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(s),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ee(new cn,new an({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,f=x.material;let m=!1;const v=t.background;v?v.isColor&&(f.color.copy(v),t.background=null,m=!0):(f.color.copy(ch),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const w=this._cubeSize;Bs(s,_*w,y>2?w:0,w,w),g.setRenderTarget(s),m&&g.render(x,c),g.render(t,c)}g.toneMapping=p,g.autoClear=h,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===gs||t.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Bs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ur)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),g=Math.sqrt(l*l-u*u),h=0+l*1.25,p=g*h,{_lodMax:d}=this,x=this._sizeLods[n],f=3*x*(n>d-Hi?n-d+Hi:0),m=4*(this._cubeSize-x);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=d-e,Bs(r,f,m,3*x,2*x),s.setRenderTarget(r),s.render(a,Ur),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=d-n,Bs(t,f,m,3*x,2*x),s.setRenderTarget(t),s.render(a,Ur)}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ie("blur direction must be either latitudinal or longitudinal!");const u=3,g=this._lodMeshes[s];g.material=l;const h=l.uniforms,p=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fs-1),x=r/d,f=isFinite(r)?1+Math.floor(u*x):fs;f>fs&&Xt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${fs}`);const m=[];let v=0;for(let A=0;A<fs;++A){const M=A/x,S=Math.exp(-M*M/2);m.push(S),A===0?v+=S:A<f&&(v+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/v;h.envMap.value=t.texture,h.samples.value=f,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=d,h.mipInt.value=y-n;const _=this._sizeLods[s],w=3*_*(s>y-Hi?s-y+Hi:0),T=4*(this._cubeSize-_);Bs(e,w,T,3*_,2*_),c.setRenderTarget(e),c.render(g,Ur)}}function ux(i){const t=[],e=[],n=[];let s=i;const r=i-Hi+1+ah.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Hi?c=ah[o-i+Hi-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),u=-l,g=1+l,h=[u,u,g,u,g,g,u,u,g,g,u,g],p=6,d=6,x=3,f=2,m=1,v=new Float32Array(x*d*p),y=new Float32Array(f*d*p),_=new Float32Array(m*d*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,M=T>2?0:-1,S=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];v.set(S,x*d*T),y.set(h,f*d*T);const B=[T,T,T,T,T,T];_.set(B,m*d*T)}const w=new ae;w.setAttribute("position",new De(v,x)),w.setAttribute("uv",new De(y,f)),w.setAttribute("faceIndex",new De(_,m)),n.push(new ee(w,null)),s>Hi&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function uh(i,t,e){const n=new Cn(i,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hx(i,t,e){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Da(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function fx(i,t,e){const n=new Float32Array(fs),s=new H(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Da(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function hh(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function fh(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}class Ff extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Si});r.uniforms.tEquirect.value=e;const o=new ee(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=Fe),new _m(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}function dx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===Ba||p===za)if(t.has(h)){const d=t.get(h).texture;return a(d,h.mapping)}else{const d=h.image;if(d&&d.height>0){const x=new Ff(d.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",l),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){const p=h.mapping,d=p===Ba||p===za,x=p===gs||p===hr;if(d||x){let f=e.get(h);const m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new lh(i)),f=d?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{const v=h.image;return d&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new lh(i)),f=d?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function a(h,p){return p===Ba?h.mapping=gs:p===za&&(h.mapping=hr),h}function c(h){let p=0;const d=6;for(let x=0;x<d;x++)h[x]!==void 0&&p++;return p===d}function l(h){const p=h.target;p.removeEventListener("dispose",l);const d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function px(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&da("WebGLRenderer: "+n+" extension not supported."),s}}}function mx(i,t,e,n){const s={},r=new WeakMap;function o(g){const h=g.target;h.index!==null&&t.remove(h.index);for(const d in h.attributes)t.remove(h.attributes[d]);h.removeEventListener("dispose",o),delete s[h.id];const p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(g,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(g){const h=g.attributes;for(const p in h)t.update(h[p],i.ARRAY_BUFFER)}function l(g){const h=[],p=g.index,d=g.attributes.position;let x=0;if(d===void 0)return;if(p!==null){const v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){const w=v[y+0],T=v[y+1],A=v[y+2];h.push(w,T,T,A,A,w)}}else{const v=d.array;x=d.version;for(let y=0,_=v.length/3-1;y<_;y+=3){const w=y+0,T=y+1,A=y+2;h.push(w,T,T,A,A,w)}}const f=new(d.count>=65535?xf:gf)(h,1);f.version=x;const m=r.get(g);m&&t.remove(m),r.set(g,f)}function u(g){const h=r.get(g);if(h){const p=g.index;p!==null&&h.version<p.version&&l(g)}else l(g);return r.get(g)}return{get:a,update:c,getWireframeAttribute:u}}function gx(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,p){i.drawElements(n,p,r,h*o),e.update(p,n,1)}function l(h,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,h*o,d),e.update(p,n,d))}function u(h,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,d);let f=0;for(let m=0;m<d;m++)f+=p[m];e.update(f,n,1)}function g(h,p,d,x){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)l(h[m]/o,p[m],x[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,x,0,d);let m=0;for(let v=0;v<d;v++)m+=p[v]*x[v];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=g}function xx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _x(i,t,e){const n=new WeakMap,s=new Ae;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==g){let B=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",B)};var p=B;h!==void 0&&h.texture.dispose();const d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),x===!0&&(_=2),f===!0&&(_=3);let w=a.attributes.position.count*_,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*T*4*g),M=new pf(A,w,T,g);M.type=Bn,M.needsUpdate=!0;const S=_*4;for(let D=0;D<g;D++){const z=m[D],C=v[D],F=y[D],L=w*T*4*D;for(let R=0;R<z.count;R++){const I=R*S;d===!0&&(s.fromBufferAttribute(z,R),A[L+I+0]=s.x,A[L+I+1]=s.y,A[L+I+2]=s.z,A[L+I+3]=0),x===!0&&(s.fromBufferAttribute(C,R),A[L+I+4]=s.x,A[L+I+5]=s.y,A[L+I+6]=s.z,A[L+I+7]=0),f===!0&&(s.fromBufferAttribute(F,R),A[L+I+8]=s.x,A[L+I+9]=s.y,A[L+I+10]=s.z,A[L+I+11]=F.itemSize===4?s.w:1)}}h={count:g,texture:M,size:new bt(w,T)},n.set(a,h),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];const x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function vx(i,t,e,n,s){let r=new WeakMap;function o(l){const u=s.render.frame,g=l.geometry,h=t.get(l,g);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const Mx={[Kh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tf]:"CINEON_TONE_MAPPING",[ef]:"ACES_FILMIC_TONE_MAPPING",[sf]:"AGX_TONE_MAPPING",[rf]:"NEUTRAL_TONE_MAPPING",[nf]:"CUSTOM_TONE_MAPPING"};function yx(i,t,e,n,s){const r=new Cn(t,e,{type:i,depthBuffer:n,stencilBuffer:s}),o=new Cn(t,e,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),a=new ae;a.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const c=new hm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new ee(a,c),u=new La(-1,1,1,-1,0,1);let g=null,h=null,p=!1,d,x=null,f=[],m=!1;this.setSize=function(v,y){r.setSize(v,y),o.setSize(v,y);for(let _=0;_<f.length;_++){const w=f[_];w.setSize&&w.setSize(v,y)}},this.setEffects=function(v){f=v,m=f.length>0&&f[0].isRenderPass===!0;const y=r.width,_=r.height;for(let w=0;w<f.length;w++){const T=f[w];T.setSize&&T.setSize(y,_)}},this.begin=function(v,y){if(p||v.toneMapping===Kn&&f.length===0)return!1;if(x=y,y!==null){const _=y.width,w=y.height;(r.width!==_||r.height!==w)&&this.setSize(_,w)}return m===!1&&v.setRenderTarget(r),d=v.toneMapping,v.toneMapping=Kn,!0},this.hasRenderPass=function(){return m},this.end=function(v,y){v.toneMapping=d,p=!0;let _=r,w=o;for(let T=0;T<f.length;T++){const A=f[T];if(A.enabled!==!1&&(A.render(v,w,_,y),A.needsSwap!==!1)){const M=_;_=w,w=M}}if(g!==v.outputColorSpace||h!==v.toneMapping){g=v.outputColorSpace,h=v.toneMapping,c.defines={},se.getTransfer(g)===ue&&(c.defines.SRGB_TRANSFER="");const T=Mx[h];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(x),v.render(l,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),c.dispose()}}const Of=new Ke,Sl=new mr(1,1),Bf=new pf,zf=new lp,Vf=new vf,dh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),xh=new Float32Array(4);function wr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function Ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function Tx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;xh.set(n),i.uniformMatrix2fv(this.addr,!1,xh),Be(e,n)}}function Ax(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),Be(e,n)}}function Cx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;mh.set(n),i.uniformMatrix4fv(this.addr,!1,mh),Be(e,n)}}function Rx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Px(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function Lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function Dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function Ix(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function Nx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function Fx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Ox(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sl.compareFunction=e.isReversedDepthBuffer()?Vl:zl,r=Sl):r=Of,e.setTexture2D(t||r,s)}function Bx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function zx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vf,s)}function Vx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bf,s)}function kx(i){switch(i){case 5126:return Sx;case 35664:return bx;case 35665:return Ex;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Cx;case 5124:case 35670:return Rx;case 35667:case 35671:return Px;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Ix;case 36294:return Ux;case 36295:return Nx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Gx(i,t){i.uniform1fv(this.addr,t)}function Hx(i,t){const e=wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Wx(i,t){const e=wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Xx(i,t){const e=wr(t,this.size,4);i.uniform4fv(this.addr,e)}function qx(i,t){const e=wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yx(i,t){const e=wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zx(i,t){const e=wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $x(i,t){i.uniform1iv(this.addr,t)}function jx(i,t){i.uniform2iv(this.addr,t)}function Jx(i,t){i.uniform3iv(this.addr,t)}function Kx(i,t){i.uniform4iv(this.addr,t)}function Qx(i,t){i.uniform1uiv(this.addr,t)}function t1(i,t){i.uniform2uiv(this.addr,t)}function e1(i,t){i.uniform3uiv(this.addr,t)}function n1(i,t){i.uniform4uiv(this.addr,t)}function i1(i,t,e){const n=this.cache,s=t.length,r=Ia(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sl:o=Of;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function s1(i,t,e){const n=this.cache,s=t.length,r=Ia(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function r1(i,t,e){const n=this.cache,s=t.length,r=Ia(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vf,r[o])}function o1(i,t,e){const n=this.cache,s=t.length,r=Ia(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bf,r[o])}function a1(i){switch(i){case 5126:return Gx;case 35664:return Hx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return $x;case 35667:case 35671:return jx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return Qx;case 36294:return t1;case 36295:return e1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return s1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return o1}}class c1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kx(e.type)}}class l1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a1(e.type)}}class u1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const _c=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function h1(i,t,e){const n=i.name,s=n.length;for(_c.lastIndex=0;;){const r=_c.exec(n),o=_c.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_h(e,l===void 0?new c1(a,i,t):new l1(a,i,t));break}else{let g=e.map[a];g===void 0&&(g=new u1(a),_h(e,g)),e=g}}}class ca{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);h1(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const f1=37297;let d1=0;function p1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Mh=new Jt;function m1(i){se._getMatrix(Mh,se.workingColorSpace,i);const t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p1(i.getShaderSource(t),a)}else return r}function g1(i,t){const e=m1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const x1={[Kh]:"Linear",[Qh]:"Reinhard",[tf]:"Cineon",[ef]:"ACESFilmic",[sf]:"AgX",[rf]:"Neutral",[nf]:"Custom"};function _1(i,t){const e=x1[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zo=new H;function v1(){se.getLuminanceCoefficients(Zo);const i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function y1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Wr(i){return i!==""}function Sh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(i){return i.replace(b1,w1)}const E1=new Map;function w1(i,t){let e=Kt[t];if(e===void 0){const n=E1.get(t);if(n!==void 0)e=Kt[n],Xt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bl(e)}const T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(i){return i.replace(T1,A1)}function A1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const C1={[$r]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function R1(i){return C1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const P1={[gs]:"ENVMAP_TYPE_CUBE",[hr]:"ENVMAP_TYPE_CUBE",[Ea]:"ENVMAP_TYPE_CUBE_UV"};function L1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":P1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const D1={[hr]:"ENVMAP_MODE_REFRACTION"};function I1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const U1={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};function N1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U1[i.combine]||"ENVMAP_BLENDING_NONE"}function F1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function O1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=R1(e),l=L1(e),u=I1(e),g=N1(e),h=F1(e),p=M1(e),d=y1(r),x=s.createProgram();let f,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wr).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(f=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+g:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?_1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,g1("linearToOutputTexel",e.outputColorSpace),v1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),o=bl(o),o=Sh(o,e),o=bh(o,e),a=bl(a),a=Sh(a,e),a=bh(a,e),o=Eh(o),a=Eh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+f+o,_=v+m+a,w=vh(s,s.VERTEX_SHADER,y),T=vh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(D){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(T)||"",L=z.trim(),R=C.trim(),I=F.trim();let G=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{const k=yh(s,w,"vertex"),X=yh(s,T,"fragment");ie("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+k+`
`+X)}else L!==""?Xt("WebGLProgram: Program Info Log:",L):(R===""||I==="")&&(U=!1);U&&(D.diagnostics={runnable:G,programLog:L,vertexShader:{log:R,prefix:f},fragmentShader:{log:I,prefix:m}})}s.deleteShader(w),s.deleteShader(T),M=new ca(s,x),S=S1(s,x)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(x,f1)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}let B1=0;class z1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new V1(t),e.set(t,n)),n}}class V1{constructor(t){this.id=B1++,this.code=t,this.usedTimes=0}}function k1(i,t,e,n,s,r){const o=new Hl,a=new z1,c=new Set,l=[],u=new Map,g=n.logarithmicDepthBuffer;let h=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,S,B,D,z){const C=D.fog,F=z.geometry,L=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,R=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,I=t.get(M.envMap||L,R),G=I&&I.mapping===Ea?I.image.height:null,U=p[M.type];M.precision!==null&&(h=n.getMaxPrecision(M.precision),h!==M.precision&&Xt("WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));const k=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=k!==void 0?k.length:0;let Z=0;F.morphAttributes.position!==void 0&&(Z=1),F.morphAttributes.normal!==void 0&&(Z=2),F.morphAttributes.color!==void 0&&(Z=3);let st,dt,J,E;if(U){const le=jn[U];st=le.vertexShader,dt=le.fragmentShader}else st=M.vertexShader,dt=M.fragmentShader,a.update(M),J=a.getVertexShaderID(M),E=a.getFragmentShaderID(M);const V=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),et=z.isInstancedMesh===!0,lt=z.isBatchedMesh===!0,pt=!!M.map,ot=!!M.matcap,ut=!!I,j=!!M.aoMap,Q=!!M.lightMap,it=!!M.bumpMap,mt=!!M.normalMap,O=!!M.displacementMap,Et=!!M.emissiveMap,yt=!!M.metalnessMap,Ct=!!M.roughnessMap,ft=M.anisotropy>0,N=M.clearcoat>0,b=M.dispersion>0,Y=M.iridescence>0,rt=M.sheen>0,ht=M.transmission>0,at=ft&&!!M.anisotropyMap,It=N&&!!M.clearcoatMap,Mt=N&&!!M.clearcoatNormalMap,kt=N&&!!M.clearcoatRoughnessMap,Wt=Y&&!!M.iridescenceMap,gt=Y&&!!M.iridescenceThicknessMap,_t=rt&&!!M.sheenColorMap,Ut=rt&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,Rt=!!M.specularColorMap,Qt=!!M.specularIntensityMap,q=ht&&!!M.transmissionMap,St=ht&&!!M.thicknessMap,vt=!!M.gradientMap,Dt=!!M.alphaMap,xt=M.alphaTest>0,ct=!!M.alphaHash,Nt=!!M.extensions;let Zt=Kn;M.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const pe={shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:st,fragmentShader:dt,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:E,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:lt,batchingColor:lt&&z._colorsTexture!==null,instancing:et,instancingColor:et&&z.instanceColor!==null,instancingMorph:et&&z.morphTexture!==null,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:dr,alphaToCoverage:!!M.alphaToCoverage,map:pt,matcap:ot,envMap:ut,envMapMode:ut&&I.mapping,envMapCubeUVHeight:G,aoMap:j,lightMap:Q,bumpMap:it,normalMap:mt,displacementMap:O,emissiveMap:Et,normalMapObjectSpace:mt&&M.normalMapType===Pd,normalMapTangentSpace:mt&&M.normalMapType===Bl,metalnessMap:yt,roughnessMap:Ct,anisotropy:ft,anisotropyMap:at,clearcoat:N,clearcoatMap:It,clearcoatNormalMap:Mt,clearcoatRoughnessMap:kt,dispersion:b,iridescence:Y,iridescenceMap:Wt,iridescenceThicknessMap:gt,sheen:rt,sheenColorMap:_t,sheenRoughnessMap:Ut,specularMap:Ft,specularColorMap:Rt,specularIntensityMap:Qt,transmission:ht,transmissionMap:q,thicknessMap:St,gradientMap:vt,opaque:M.transparent===!1&&M.blending===nr&&M.alphaToCoverage===!1,alphaMap:Dt,alphaTest:xt,alphaHash:ct,combine:M.combine,mapUv:pt&&d(M.map.channel),aoMapUv:j&&d(M.aoMap.channel),lightMapUv:Q&&d(M.lightMap.channel),bumpMapUv:it&&d(M.bumpMap.channel),normalMapUv:mt&&d(M.normalMap.channel),displacementMapUv:O&&d(M.displacementMap.channel),emissiveMapUv:Et&&d(M.emissiveMap.channel),metalnessMapUv:yt&&d(M.metalnessMap.channel),roughnessMapUv:Ct&&d(M.roughnessMap.channel),anisotropyMapUv:at&&d(M.anisotropyMap.channel),clearcoatMapUv:It&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:kt&&d(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&d(M.sheenRoughnessMap.channel),specularMapUv:Ft&&d(M.specularMap.channel),specularColorMapUv:Rt&&d(M.specularColorMap.channel),specularIntensityMapUv:Qt&&d(M.specularIntensityMap.channel),transmissionMapUv:q&&d(M.transmissionMap.channel),thicknessMapUv:St&&d(M.thicknessMap.channel),alphaMapUv:Dt&&d(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(mt||ft),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(pt||Dt),fog:!!C,useFog:M.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||F.attributes.normal===void 0&&mt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:W,skinning:z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:pt&&M.map.isVideoTexture===!0&&se.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:Et&&M.emissiveMap.isVideoTexture===!0&&se.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ne,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Nt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&M.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function f(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const B in M.defines)S.push(B),S.push(M.defines[B]);return M.isRawShaderMaterial===!1&&(m(S,M),v(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function m(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const S=p[M.type];let B;if(S){const D=jn[S];B=cm.clone(D.uniforms)}else B=M.uniforms;return B}function _(M,S){let B=u.get(S);return B!==void 0?++B.usedTimes:(B=new O1(i,S,M,s),l.push(B),u.set(S,B)),B}function w(M){if(--M.usedTimes===0){const S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),u.delete(M.cacheKey),M.destroy()}}function T(M){a.remove(M)}function A(){a.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:y,acquireProgram:_,releaseProgram:w,releaseShaderCache:T,programs:l,dispose:A}}function G1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ah(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,d,x,f,m){let v=i[t];return v===void 0?(v={id:h.id,object:h,geometry:p,material:d,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:m},i[t]=v):(v.id=h.id,v.object=h,v.geometry=p,v.material=d,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=f,v.group=m),t++,v}function c(h,p,d,x,f,m){const v=a(h,p,d,x,f,m);d.transmission>0?n.push(v):d.transparent===!0?s.push(v):e.push(v)}function l(h,p,d,x,f,m){const v=a(h,p,d,x,f,m);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function u(h,p){e.length>1&&e.sort(h||H1),n.length>1&&n.sort(p||Th),s.length>1&&s.sort(p||Th)}function g(){for(let h=t,p=i.length;h<p;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:g,sort:u}}function W1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ah,i.set(n,[o])):s>=r.length?(o=new Ah,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function X1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Lt};break;case"SpotLight":e={position:new H,direction:new H,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function q1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Y1=0;function Z1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $1(i){const t=new X1,e=q1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const s=new H,r=new re,o=new re;function a(l){let u=0,g=0,h=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,d=0,x=0,f=0,m=0,v=0,y=0,_=0,w=0,T=0,A=0;l.sort(Z1);for(let S=0,B=l.length;S<B;S++){const D=l[S],z=D.color,C=D.intensity,F=D.distance;let L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fr?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=z.r*C,g+=z.g*C,h+=z.b*C;else if(D.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(D.sh.coefficients[R],C);A++}else if(D.isDirectionalLight){const R=t.get(D);if(R.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const I=D.shadow,G=e.get(D);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=D.shadow.matrix,v++}n.directional[p]=R,p++}else if(D.isSpotLight){const R=t.get(D);R.position.setFromMatrixPosition(D.matrixWorld),R.color.copy(z).multiplyScalar(C),R.distance=F,R.coneCos=Math.cos(D.angle),R.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),R.decay=D.decay,n.spot[x]=R;const I=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,I.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=I.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=L,_++}x++}else if(D.isRectAreaLight){const R=t.get(D);R.color.copy(z).multiplyScalar(C),R.halfWidth.set(D.width*.5,0,0),R.halfHeight.set(0,D.height*.5,0),n.rectArea[f]=R,f++}else if(D.isPointLight){const R=t.get(D);if(R.color.copy(D.color).multiplyScalar(D.intensity),R.distance=D.distance,R.decay=D.decay,D.castShadow){const I=D.shadow,G=e.get(D);G.shadowIntensity=I.intensity,G.shadowBias=I.bias,G.shadowNormalBias=I.normalBias,G.shadowRadius=I.radius,G.shadowMapSize=I.mapSize,G.shadowCameraNear=I.camera.near,G.shadowCameraFar=I.camera.far,n.pointShadow[d]=G,n.pointShadowMap[d]=L,n.pointShadowMatrix[d]=D.shadow.matrix,y++}n.point[d]=R,d++}else if(D.isHemisphereLight){const R=t.get(D);R.skyColor.copy(D.color).multiplyScalar(C),R.groundColor.copy(D.groundColor).multiplyScalar(C),n.hemi[m]=R,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=h;const M=n.hash;(M.directionalLength!==p||M.pointLength!==d||M.spotLength!==x||M.rectAreaLength!==f||M.hemiLength!==m||M.numDirectionalShadows!==v||M.numPointShadows!==y||M.numSpotShadows!==_||M.numSpotMaps!==w||M.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=f,n.point.length=d,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,M.directionalLength=p,M.pointLength=d,M.spotLength=x,M.rectAreaLength=f,M.hemiLength=m,M.numDirectionalShadows=v,M.numPointShadows=y,M.numSpotShadows=_,M.numSpotMaps=w,M.numLightProbes=A,n.version=Y1++)}function c(l,u){let g=0,h=0,p=0,d=0,x=0;const f=u.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const y=l[m];if(y.isDirectionalLight){const _=n.directional[g];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),g++}else if(y.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(f),p++}else if(y.isRectAreaLight){const _=n.rectArea[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),d++}else if(y.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(f),x++}}}return{setup:a,setupView:c,state:n}}function Ch(i){const t=new $1(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function j1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ch(i),t.set(s,[a])):r>=o.length?(a=new Ch(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const J1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`,Q1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],t_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Rh=new re,Nr=new H,vc=new H;function e_(i,t,e){let n=new Aa;const s=new bt,r=new bt,o=new Ae,a=new dm,c=new pm,l={},u=e.maxTextureSize,g={[Xi]:rn,[rn]:Xi,[Ne]:Ne},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:J1,fragmentShader:K1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const d=new ae;d.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ee(d,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let m=this.type;this.render=function(T,A,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===od&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=$r);const S=i.getRenderTarget(),B=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Si),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const C=m!==this.type;C&&A.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(L=>L.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,L=T.length;F<L;F++){const R=T[F],I=R.shadow;if(I===void 0){Xt("WebGLShadowMap:",R,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const G=I.getFrameExtents();s.multiply(G),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,I.mapSize.y=r.y));const U=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=U,I.map===null||C===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Gr){if(R.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Cn(s.x,s.y,{format:fr,type:Ei,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),I.map.texture.name=R.name+".shadowMap",I.map.depthTexture=new mr(s.x,s.y,Bn),I.map.depthTexture.name=R.name+".shadowMapDepth",I.map.depthTexture.format=wi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=qe,I.map.depthTexture.magFilter=qe}else R.isPointLight?(I.map=new Ff(s.x),I.map.depthTexture=new Rp(s.x,Qn)):(I.map=new Cn(s.x,s.y),I.map.depthTexture=new mr(s.x,s.y,Qn)),I.map.depthTexture.name=R.name+".shadowMap",I.map.depthTexture.format=wi,this.type===$r?(I.map.depthTexture.compareFunction=U?Vl:zl,I.map.depthTexture.minFilter=Fe,I.map.depthTexture.magFilter=Fe):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=qe,I.map.depthTexture.magFilter=qe);I.camera.updateProjectionMatrix()}const k=I.map.isWebGLCubeRenderTarget?6:1;for(let X=0;X<k;X++){if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,X),i.clear();else{X===0&&(i.setRenderTarget(I.map),i.clear());const Z=I.getViewport(X);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(o)}if(R.isPointLight){const Z=I.camera,st=I.matrix,dt=R.distance||Z.far;dt!==Z.far&&(Z.far=dt,Z.updateProjectionMatrix()),Nr.setFromMatrixPosition(R.matrixWorld),Z.position.copy(Nr),vc.copy(Z.position),vc.add(Q1[X]),Z.up.copy(t_[X]),Z.lookAt(vc),Z.updateMatrixWorld(),st.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Rh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Rh,Z.coordinateSystem,Z.reversedDepth)}else I.updateMatrices(R);n=I.getFrustum(),_(A,M,I.camera,R,this.type)}I.isPointLightShadow!==!0&&this.type===Gr&&v(I,M),I.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(S,B,D)};function v(T,A){const M=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cn(s.x,s.y,{format:fr,type:Ei})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,M,h,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,M,p,x,null)}function y(T,A,M,S){let B=null;const D=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)B=D;else if(B=M.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=B.uuid,C=A.uuid;let F=l[z];F===void 0&&(F={},l[z]=F);let L=F[C];L===void 0&&(L=B.clone(),F[C]=L,A.addEventListener("dispose",w)),B=L}if(B.visible=A.visible,B.wireframe=A.wireframe,S===Gr?B.side=A.shadowSide!==null?A.shadowSide:A.side:B.side=A.shadowSide!==null?A.shadowSide:g[A.side],B.alphaMap=A.alphaMap,B.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,B.map=A.map,B.clipShadows=A.clipShadows,B.clippingPlanes=A.clippingPlanes,B.clipIntersection=A.clipIntersection,B.displacementMap=A.displacementMap,B.displacementScale=A.displacementScale,B.displacementBias=A.displacementBias,B.wireframeLinewidth=A.wireframeLinewidth,B.linewidth=A.linewidth,M.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const z=i.properties.get(B);z.light=M}return B}function _(T,A,M,S,B){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Gr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const C=t.update(T),F=T.material;if(Array.isArray(F)){const L=C.groups;for(let R=0,I=L.length;R<I;R++){const G=L[R],U=F[G.materialIndex];if(U&&U.visible){const k=y(T,U,S,B);T.onBeforeShadow(i,T,A,M,C,k,G),i.renderBufferDirect(M,null,C,k,T,G),T.onAfterShadow(i,T,A,M,C,k,G)}}}else if(F.visible){const L=y(T,F,S,B);T.onBeforeShadow(i,T,A,M,C,L,null),i.renderBufferDirect(M,null,C,L,T,null),T.onAfterShadow(i,T,A,M,C,L,null)}}const z=T.children;for(let C=0,F=z.length;C<F;C++)_(z[C],A,M,S,B)}function w(T){T.target.removeEventListener("dispose",w);for(const M in l){const S=l[M],B=T.target.uuid;B in S&&(S[B].dispose(),delete S[B])}}}function n_(i,t){function e(){let q=!1;const St=new Ae;let vt=null;const Dt=new Ae(0,0,0,0);return{setMask:function(xt){vt!==xt&&!q&&(i.colorMask(xt,xt,xt,xt),vt=xt)},setLocked:function(xt){q=xt},setClear:function(xt,ct,Nt,Zt,pe){pe===!0&&(xt*=Zt,ct*=Zt,Nt*=Zt),St.set(xt,ct,Nt,Zt),Dt.equals(St)===!1&&(i.clearColor(xt,ct,Nt,Zt),Dt.copy(St))},reset:function(){q=!1,vt=null,Dt.set(-1,0,0,0)}}}function n(){let q=!1,St=!1,vt=null,Dt=null,xt=null;return{setReversed:function(ct){if(St!==ct){const Nt=t.get("EXT_clip_control");ct?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),St=ct;const Zt=xt;xt=null,this.setClear(Zt)}},getReversed:function(){return St},setTest:function(ct){ct?V(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(ct){vt!==ct&&!q&&(i.depthMask(ct),vt=ct)},setFunc:function(ct){if(St&&(ct=kd[ct]),Dt!==ct){switch(ct){case Dc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case Bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=ct}},setLocked:function(ct){q=ct},setClear:function(ct){xt!==ct&&(xt=ct,St&&(ct=1-ct),i.clearDepth(ct))},reset:function(){q=!1,vt=null,Dt=null,xt=null,St=!1}}}function s(){let q=!1,St=null,vt=null,Dt=null,xt=null,ct=null,Nt=null,Zt=null,pe=null;return{setTest:function(le){q||(le?V(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(le){St!==le&&!q&&(i.stencilMask(le),St=le)},setFunc:function(le,ii,si){(vt!==le||Dt!==ii||xt!==si)&&(i.stencilFunc(le,ii,si),vt=le,Dt=ii,xt=si)},setOp:function(le,ii,si){(ct!==le||Nt!==ii||Zt!==si)&&(i.stencilOp(le,ii,si),ct=le,Nt=ii,Zt=si)},setLocked:function(le){q=le},setClear:function(le){pe!==le&&(i.clearStencil(le),pe=le)},reset:function(){q=!1,St=null,vt=null,Dt=null,xt=null,ct=null,Nt=null,Zt=null,pe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},g={},h=new WeakMap,p=[],d=null,x=!1,f=null,m=null,v=null,y=null,_=null,w=null,T=null,A=new Lt(0,0,0),M=0,S=!1,B=null,D=null,z=null,C=null,F=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let R=!1,I=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(G)[1]),R=I>=1):G.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),R=I>=2);let U=null,k={};const X=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),st=new Ae().fromArray(X),dt=new Ae().fromArray(Z);function J(q,St,vt,Dt){const xt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(q,ct),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<vt;Nt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(St+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return ct}const E={};E[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),E[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),E[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),E[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(ur),it(!1),mt(gu),V(i.CULL_FACE),j(Si);function V(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function W(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function et(q,St){return g[q]!==St?(i.bindFramebuffer(q,St),g[q]=St,q===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=St),q===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=St),!0):!1}function lt(q,St){let vt=p,Dt=!1;if(q){vt=h.get(St),vt===void 0&&(vt=[],h.set(St,vt));const xt=q.textures;if(vt.length!==xt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Nt=xt.length;ct<Nt;ct++)vt[ct]=i.COLOR_ATTACHMENT0+ct;vt.length=xt.length,Dt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(vt)}function pt(q){return d!==q?(i.useProgram(q),d=q,!0):!1}const ot={[hs]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};ot[ud]=i.MIN,ot[hd]=i.MAX;const ut={[fd]:i.ZERO,[dd]:i.ONE,[pd]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[_d]:i.DST_COLOR,[gd]:i.DST_ALPHA,[md]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[Sd]:i.ONE_MINUS_CONSTANT_COLOR,[bd]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function j(q,St,vt,Dt,xt,ct,Nt,Zt,pe,le){if(q===Si){x===!0&&(W(i.BLEND),x=!1);return}if(x===!1&&(V(i.BLEND),x=!0),q!==ad){if(q!==f||le!==S){if((m!==hs||_!==hs)&&(i.blendEquation(i.FUNC_ADD),m=hs,_=hs),le)switch(q){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xu:i.blendFunc(i.ONE,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",q);break}else switch(q){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _u:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vu:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",q);break}v=null,y=null,w=null,T=null,A.set(0,0,0),M=0,f=q,S=le}return}xt=xt||St,ct=ct||vt,Nt=Nt||Dt,(St!==m||xt!==_)&&(i.blendEquationSeparate(ot[St],ot[xt]),m=St,_=xt),(vt!==v||Dt!==y||ct!==w||Nt!==T)&&(i.blendFuncSeparate(ut[vt],ut[Dt],ut[ct],ut[Nt]),v=vt,y=Dt,w=ct,T=Nt),(Zt.equals(A)===!1||pe!==M)&&(i.blendColor(Zt.r,Zt.g,Zt.b,pe),A.copy(Zt),M=pe),f=q,S=!1}function Q(q,St){q.side===Ne?W(i.CULL_FACE):V(i.CULL_FACE);let vt=q.side===rn;St&&(vt=!vt),it(vt),q.blending===nr&&q.transparent===!1?j(Si):j(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);const Dt=q.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Et(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(q){B!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),B=q)}function mt(q){q!==sd?(V(i.CULL_FACE),q!==D&&(q===gu?i.cullFace(i.BACK):q===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),D=q}function O(q){q!==z&&(R&&i.lineWidth(q),z=q)}function Et(q,St,vt){q?(V(i.POLYGON_OFFSET_FILL),(C!==St||F!==vt)&&(C=St,F=vt,o.getReversed()&&(St=-St),i.polygonOffset(St,vt))):W(i.POLYGON_OFFSET_FILL)}function yt(q){q?V(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function Ct(q){q===void 0&&(q=i.TEXTURE0+L-1),U!==q&&(i.activeTexture(q),U=q)}function ft(q,St,vt){vt===void 0&&(U===null?vt=i.TEXTURE0+L-1:vt=U);let Dt=k[vt];Dt===void 0&&(Dt={type:void 0,texture:void 0},k[vt]=Dt),(Dt.type!==q||Dt.texture!==St)&&(U!==vt&&(i.activeTexture(vt),U=vt),i.bindTexture(q,St||E[q]),Dt.type=q,Dt.texture=St)}function N(){const q=k[U];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(q){ie("WebGLState:",q)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(q){ie("WebGLState:",q)}}function rt(){try{i.texSubImage2D(...arguments)}catch(q){ie("WebGLState:",q)}}function ht(){try{i.texSubImage3D(...arguments)}catch(q){ie("WebGLState:",q)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(q){ie("WebGLState:",q)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(q){ie("WebGLState:",q)}}function Mt(){try{i.texStorage2D(...arguments)}catch(q){ie("WebGLState:",q)}}function kt(){try{i.texStorage3D(...arguments)}catch(q){ie("WebGLState:",q)}}function Wt(){try{i.texImage2D(...arguments)}catch(q){ie("WebGLState:",q)}}function gt(){try{i.texImage3D(...arguments)}catch(q){ie("WebGLState:",q)}}function _t(q){st.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),st.copy(q))}function Ut(q){dt.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),dt.copy(q))}function Ft(q,St){let vt=l.get(St);vt===void 0&&(vt=new WeakMap,l.set(St,vt));let Dt=vt.get(q);Dt===void 0&&(Dt=i.getUniformBlockIndex(St,q.name),vt.set(q,Dt))}function Rt(q,St){const Dt=l.get(St).get(q);c.get(St)!==Dt&&(i.uniformBlockBinding(St,Dt,q.__bindingPointIndex),c.set(St,Dt))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},U=null,k={},g={},h=new WeakMap,p=[],d=null,x=!1,f=null,m=null,v=null,y=null,_=null,w=null,T=null,A=new Lt(0,0,0),M=0,S=!1,B=null,D=null,z=null,C=null,F=null,st.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:W,bindFramebuffer:et,drawBuffers:lt,useProgram:pt,setBlending:j,setMaterial:Q,setFlipSided:it,setCullFace:mt,setLineWidth:O,setPolygonOffset:Et,setScissorTest:yt,activeTexture:Ct,bindTexture:ft,unbindTexture:N,compressedTexImage2D:b,compressedTexImage3D:Y,texImage2D:Wt,texImage3D:gt,updateUBOMapping:Ft,uniformBlockBinding:Rt,texStorage2D:Mt,texStorage3D:kt,texSubImage2D:rt,texSubImage3D:ht,compressedTexSubImage2D:at,compressedTexSubImage3D:It,scissor:_t,viewport:Ut,reset:Qt}}function i_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,u=new WeakMap;let g;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,b){return p?new OffscreenCanvas(N,b):fa("canvas")}function x(N,b,Y){let rt=1;const ht=ft(N);if((ht.width>Y||ht.height>Y)&&(rt=Y/Math.max(ht.width,ht.height)),rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const at=Math.floor(rt*ht.width),It=Math.floor(rt*ht.height);g===void 0&&(g=d(at,It));const Mt=b?d(at,It):g;return Mt.width=at,Mt.height=It,Mt.getContext("2d").drawImage(N,0,0,at,It),Xt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+at+"x"+It+")."),Mt}else return"data"in N&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),N;return N}function f(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function v(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(N,b,Y,rt,ht=!1){if(N!==null){if(i[N]!==void 0)return i[N];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let at=b;if(b===i.RED&&(Y===i.FLOAT&&(at=i.R32F),Y===i.HALF_FLOAT&&(at=i.R16F),Y===i.UNSIGNED_BYTE&&(at=i.R8)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.R8UI),Y===i.UNSIGNED_SHORT&&(at=i.R16UI),Y===i.UNSIGNED_INT&&(at=i.R32UI),Y===i.BYTE&&(at=i.R8I),Y===i.SHORT&&(at=i.R16I),Y===i.INT&&(at=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(at=i.RG32F),Y===i.HALF_FLOAT&&(at=i.RG16F),Y===i.UNSIGNED_BYTE&&(at=i.RG8)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RG8UI),Y===i.UNSIGNED_SHORT&&(at=i.RG16UI),Y===i.UNSIGNED_INT&&(at=i.RG32UI),Y===i.BYTE&&(at=i.RG8I),Y===i.SHORT&&(at=i.RG16I),Y===i.INT&&(at=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Y===i.UNSIGNED_INT&&(at=i.RGB32UI),Y===i.BYTE&&(at=i.RGB8I),Y===i.SHORT&&(at=i.RGB16I),Y===i.INT&&(at=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Y===i.UNSIGNED_INT&&(at=i.RGBA32UI),Y===i.BYTE&&(at=i.RGBA8I),Y===i.SHORT&&(at=i.RGBA16I),Y===i.INT&&(at=i.RGBA32I)),b===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),b===i.RGBA){const It=ht?ha:se.getTransfer(rt);Y===i.FLOAT&&(at=i.RGBA32F),Y===i.HALF_FLOAT&&(at=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(at=It===ue?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(N,b){let Y;return N?b===null||b===Qn||b===ro?Y=i.DEPTH24_STENCIL8:b===Bn?Y=i.DEPTH32F_STENCIL8:b===so&&(Y=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qn||b===ro?Y=i.DEPTH_COMPONENT24:b===Bn?Y=i.DEPTH_COMPONENT32F:b===so&&(Y=i.DEPTH_COMPONENT16),Y}function w(N,b){return f(N)===!0||N.isFramebufferTexture&&N.minFilter!==qe&&N.minFilter!==Fe?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function T(N){const b=N.target;b.removeEventListener("dispose",T),M(b),b.isVideoTexture&&u.delete(b)}function A(N){const b=N.target;b.removeEventListener("dispose",A),B(b)}function M(N){const b=n.get(N);if(b.__webglInit===void 0)return;const Y=N.source,rt=h.get(Y);if(rt){const ht=rt[b.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(N),Object.keys(rt).length===0&&h.delete(Y)}n.remove(N)}function S(N){const b=n.get(N);i.deleteTexture(b.__webglTexture);const Y=N.source,rt=h.get(Y);delete rt[b.__cacheKey],o.memory.textures--}function B(N){const b=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let ht=0;ht<b.__webglFramebuffer[rt].length;ht++)i.deleteFramebuffer(b.__webglFramebuffer[rt][ht]);else i.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Y=N.textures;for(let rt=0,ht=Y.length;rt<ht;rt++){const at=n.get(Y[rt]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(Y[rt])}n.remove(N)}let D=0;function z(){D=0}function C(){const N=D;return N>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),D+=1,N}function F(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function L(N,b){const Y=n.get(N);if(N.isVideoTexture&&yt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Y.__version!==N.version){const rt=N.image;if(rt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{E(Y,N,b);return}}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function R(N,b){const Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){E(Y,N,b);return}else N.isExternalTexture&&(Y.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function I(N,b){const Y=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Y.__version!==N.version){E(Y,N,b);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function G(N,b){const Y=n.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Y.__version!==N.version){V(Y,N,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}const U={[ua]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[zc]:i.MIRRORED_REPEAT},k={[qe]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[vo]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},X={[Ld]:i.NEVER,[Fd]:i.ALWAYS,[Dd]:i.LESS,[zl]:i.LEQUAL,[Id]:i.EQUAL,[Vl]:i.GEQUAL,[Ud]:i.GREATER,[Nd]:i.NOTEQUAL};function Z(N,b){if(b.type===Bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Fe||b.magFilter===Va||b.magFilter===vo||b.magFilter===ds||b.minFilter===Fe||b.minFilter===Va||b.minFilter===vo||b.minFilter===ds)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,U[b.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,U[b.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,U[b.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,k[b.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,k[b.minFilter]),b.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,X[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qe||b.minFilter!==vo&&b.minFilter!==ds||b.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function st(N,b){let Y=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",T));const rt=b.source;let ht=h.get(rt);ht===void 0&&(ht={},h.set(rt,ht));const at=F(b);if(at!==N.__cacheKey){ht[at]===void 0&&(ht[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[at].usedTimes++;const It=ht[N.__cacheKey];It!==void 0&&(ht[N.__cacheKey].usedTimes--,It.usedTimes===0&&S(b)),N.__cacheKey=at,N.__webglTexture=ht[at].texture}return Y}function dt(N,b,Y){return Math.floor(Math.floor(N/Y)/b)}function J(N,b,Y,rt){const at=N.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Y,rt,b.data);else{at.sort((gt,_t)=>gt.start-_t.start);let It=0;for(let gt=1;gt<at.length;gt++){const _t=at[It],Ut=at[gt],Ft=_t.start+_t.count,Rt=dt(Ut.start,b.width,4),Qt=dt(_t.start,b.width,4);Ut.start<=Ft+1&&Rt===Qt&&dt(Ut.start+Ut.count-1,b.width,4)===Rt?_t.count=Math.max(_t.count,Ut.start+Ut.count-_t.start):(++It,at[It]=Ut)}at.length=It+1;const Mt=i.getParameter(i.UNPACK_ROW_LENGTH),kt=i.getParameter(i.UNPACK_SKIP_PIXELS),Wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let gt=0,_t=at.length;gt<_t;gt++){const Ut=at[gt],Ft=Math.floor(Ut.start/4),Rt=Math.ceil(Ut.count/4),Qt=Ft%b.width,q=Math.floor(Ft/b.width),St=Rt,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,Qt,q,St,vt,Y,rt,b.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Wt)}}function E(N,b,Y){let rt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=i.TEXTURE_3D);const ht=st(N,b),at=b.source;e.bindTexture(rt,N.__webglTexture,i.TEXTURE0+Y);const It=n.get(at);if(at.version!==It.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);const Mt=se.getPrimaries(se.workingColorSpace),kt=b.colorSpace===Vi?null:se.getPrimaries(b.colorSpace),Wt=b.colorSpace===Vi||Mt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let gt=x(b.image,!1,s.maxTextureSize);gt=Ct(b,gt);const _t=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type);let Ft=y(b.internalFormat,_t,Ut,b.colorSpace,b.isVideoTexture);Z(rt,b);let Rt;const Qt=b.mipmaps,q=b.isVideoTexture!==!0,St=It.__version===void 0||ht===!0,vt=at.dataReady,Dt=w(b,gt);if(b.isDepthTexture)Ft=_(b.format===ps,b.type),St&&(q?e.texStorage2D(i.TEXTURE_2D,1,Ft,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,gt.width,gt.height,0,_t,Ut,null));else if(b.isDataTexture)if(Qt.length>0){q&&St&&e.texStorage2D(i.TEXTURE_2D,Dt,Ft,Qt[0].width,Qt[0].height);for(let xt=0,ct=Qt.length;xt<ct;xt++)Rt=Qt[xt],q?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,_t,Ut,Rt.data):e.texImage2D(i.TEXTURE_2D,xt,Ft,Rt.width,Rt.height,0,_t,Ut,Rt.data);b.generateMipmaps=!1}else q?(St&&e.texStorage2D(i.TEXTURE_2D,Dt,Ft,gt.width,gt.height),vt&&J(b,gt,_t,Ut)):e.texImage2D(i.TEXTURE_2D,0,Ft,gt.width,gt.height,0,_t,Ut,gt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){q&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Ft,Qt[0].width,Qt[0].height,gt.depth);for(let xt=0,ct=Qt.length;xt<ct;xt++)if(Rt=Qt[xt],b.format!==zn)if(_t!==null)if(q){if(vt)if(b.layerUpdates.size>0){const Nt=oh(Rt.width,Rt.height,b.format,b.type);for(const Zt of b.layerUpdates){const pe=Rt.data.subarray(Zt*Nt/Rt.data.BYTES_PER_ELEMENT,(Zt+1)*Nt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Zt,Rt.width,Rt.height,1,_t,pe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Rt.width,Rt.height,gt.depth,_t,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Ft,Rt.width,Rt.height,gt.depth,0,Rt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Rt.width,Rt.height,gt.depth,_t,Ut,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Ft,Rt.width,Rt.height,gt.depth,0,_t,Ut,Rt.data)}else{q&&St&&e.texStorage2D(i.TEXTURE_2D,Dt,Ft,Qt[0].width,Qt[0].height);for(let xt=0,ct=Qt.length;xt<ct;xt++)Rt=Qt[xt],b.format!==zn?_t!==null?q?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,_t,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Ft,Rt.width,Rt.height,0,Rt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Rt.width,Rt.height,_t,Ut,Rt.data):e.texImage2D(i.TEXTURE_2D,xt,Ft,Rt.width,Rt.height,0,_t,Ut,Rt.data)}else if(b.isDataArrayTexture)if(q){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Ft,gt.width,gt.height,gt.depth),vt)if(b.layerUpdates.size>0){const xt=oh(gt.width,gt.height,b.format,b.type);for(const ct of b.layerUpdates){const Nt=gt.data.subarray(ct*xt/gt.data.BYTES_PER_ELEMENT,(ct+1)*xt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,gt.width,gt.height,1,_t,Ut,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,_t,Ut,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,gt.width,gt.height,gt.depth,0,_t,Ut,gt.data);else if(b.isData3DTexture)q?(St&&e.texStorage3D(i.TEXTURE_3D,Dt,Ft,gt.width,gt.height,gt.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,_t,Ut,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,gt.width,gt.height,gt.depth,0,_t,Ut,gt.data);else if(b.isFramebufferTexture){if(St)if(q)e.texStorage2D(i.TEXTURE_2D,Dt,Ft,gt.width,gt.height);else{let xt=gt.width,ct=gt.height;for(let Nt=0;Nt<Dt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Ft,xt,ct,0,_t,Ut,null),xt>>=1,ct>>=1}}else if(Qt.length>0){if(q&&St){const xt=ft(Qt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Ft,xt.width,xt.height)}for(let xt=0,ct=Qt.length;xt<ct;xt++)Rt=Qt[xt],q?vt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,_t,Ut,Rt):e.texImage2D(i.TEXTURE_2D,xt,Ft,_t,Ut,Rt);b.generateMipmaps=!1}else if(q){if(St){const xt=ft(gt);e.texStorage2D(i.TEXTURE_2D,Dt,Ft,xt.width,xt.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ut,gt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,_t,Ut,gt);f(b)&&m(rt),It.__version=at.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function V(N,b,Y){if(b.image.length!==6)return;const rt=st(N,b),ht=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Y);const at=n.get(ht);if(ht.version!==at.__version||rt===!0){e.activeTexture(i.TEXTURE0+Y);const It=se.getPrimaries(se.workingColorSpace),Mt=b.colorSpace===Vi?null:se.getPrimaries(b.colorSpace),kt=b.colorSpace===Vi||It===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);const Wt=b.isCompressedTexture||b.image[0].isCompressedTexture,gt=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let ct=0;ct<6;ct++)!Wt&&!gt?_t[ct]=x(b.image[ct],!0,s.maxCubemapSize):_t[ct]=gt?b.image[ct].image:b.image[ct],_t[ct]=Ct(b,_t[ct]);const Ut=_t[0],Ft=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),Qt=y(b.internalFormat,Ft,Rt,b.colorSpace),q=b.isVideoTexture!==!0,St=at.__version===void 0||rt===!0,vt=ht.dataReady;let Dt=w(b,Ut);Z(i.TEXTURE_CUBE_MAP,b);let xt;if(Wt){q&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Qt,Ut.width,Ut.height);for(let ct=0;ct<6;ct++){xt=_t[ct].mipmaps;for(let Nt=0;Nt<xt.length;Nt++){const Zt=xt[Nt];b.format!==zn?Ft!==null?q?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,0,0,Zt.width,Zt.height,Ft,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,Qt,Zt.width,Zt.height,0,Zt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,0,0,Zt.width,Zt.height,Ft,Rt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt,Qt,Zt.width,Zt.height,0,Ft,Rt,Zt.data)}}}else{if(xt=b.mipmaps,q&&St){xt.length>0&&Dt++;const ct=ft(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Qt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(gt){q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,_t[ct].width,_t[ct].height,Ft,Rt,_t[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Qt,_t[ct].width,_t[ct].height,0,Ft,Rt,_t[ct].data);for(let Nt=0;Nt<xt.length;Nt++){const pe=xt[Nt].image[ct].image;q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,0,0,pe.width,pe.height,Ft,Rt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,Qt,pe.width,pe.height,0,Ft,Rt,pe.data)}}else{q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ft,Rt,_t[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Qt,Ft,Rt,_t[ct]);for(let Nt=0;Nt<xt.length;Nt++){const Zt=xt[Nt];q?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,0,0,Ft,Rt,Zt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Nt+1,Qt,Ft,Rt,Zt.image[ct])}}}f(b)&&m(i.TEXTURE_CUBE_MAP),at.__version=ht.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function W(N,b,Y,rt,ht,at){const It=r.convert(Y.format,Y.colorSpace),Mt=r.convert(Y.type),kt=y(Y.internalFormat,It,Mt,Y.colorSpace),Wt=n.get(b),gt=n.get(Y);if(gt.__renderTarget=b,!Wt.__hasExternalTextures){const _t=Math.max(1,b.width>>at),Ut=Math.max(1,b.height>>at);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,at,kt,_t,Ut,b.depth,0,It,Mt,null):e.texImage2D(ht,at,kt,_t,Ut,0,It,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ht,gt.__webglTexture,0,O(b)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ht,gt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(N,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,N),b.depthBuffer){const rt=b.depthTexture,ht=rt&&rt.isDepthTexture?rt.type:null,at=_(b.stencilBuffer,ht),It=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(b),at,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,N)}else{const rt=b.textures;for(let ht=0;ht<rt.length;ht++){const at=rt[ht],It=r.convert(at.format,at.colorSpace),Mt=r.convert(at.type),kt=y(at.internalFormat,It,Mt,at.colorSpace);Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O(b),kt,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,O(b),kt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,kt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(N,b,Y){const rt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=n.get(b.depthTexture);if(ht.__renderTarget=b,(!ht.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),rt){if(ht.__webglInit===void 0&&(ht.__webglInit=!0,b.depthTexture.addEventListener("dispose",T)),ht.__webglTexture===void 0){ht.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Z(i.TEXTURE_CUBE_MAP,b.depthTexture);const Wt=r.convert(b.depthTexture.format),gt=r.convert(b.depthTexture.type);let _t;b.depthTexture.format===wi?_t=i.DEPTH_COMPONENT24:b.depthTexture.format===ps&&(_t=i.DEPTH24_STENCIL8);for(let Ut=0;Ut<6;Ut++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,_t,b.width,b.height,0,Wt,gt,null)}}else L(b.depthTexture,0);const at=ht.__webglTexture,It=O(b),Mt=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,kt=b.depthTexture.format===ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===wi)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Mt,at,0,It):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Mt,at,0);else if(b.depthTexture.format===ps)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Mt,at,0,It):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Mt,at,0);else throw new Error("Unknown depthTexture format")}function pt(N){const b=n.get(N),Y=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const rt=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){const ht=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",ht)};rt.addEventListener("dispose",ht),b.__depthDisposeCallback=ht}b.__boundDepthTexture=rt}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let rt=0;rt<6;rt++)lt(b.__webglFramebuffer[rt],N,rt);else{const rt=N.texture.mipmaps;rt&&rt.length>0?lt(b.__webglFramebuffer[0],N,0):lt(b.__webglFramebuffer,N,0)}else if(Y){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=i.createRenderbuffer(),et(b.__webglDepthbuffer[rt],N,!1);else{const ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,at)}}else{const rt=N.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),et(b.__webglDepthbuffer,N,!1);else{const ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,at)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(N,b,Y){const rt=n.get(N);b!==void 0&&W(rt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&pt(N)}function ut(N){const b=N.texture,Y=n.get(N),rt=n.get(b);N.addEventListener("dispose",A);const ht=N.textures,at=N.isWebGLCubeRenderTarget===!0,It=ht.length>1;if(It||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=b.version,o.memory.textures++),at){Y.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[Mt]=[];for(let kt=0;kt<b.mipmaps.length;kt++)Y.__webglFramebuffer[Mt][kt]=i.createFramebuffer()}else Y.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)Y.__webglFramebuffer[Mt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(It)for(let Mt=0,kt=ht.length;Mt<kt;Mt++){const Wt=n.get(ht[Mt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Et(N)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ht.length;Mt++){const kt=ht[Mt];Y.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt]);const Wt=r.convert(kt.format,kt.colorSpace),gt=r.convert(kt.type),_t=y(kt.internalFormat,Wt,gt,kt.colorSpace,N.isXRRenderTarget===!0),Ut=O(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,_t,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),et(Y.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Z(i.TEXTURE_CUBE_MAP,b);for(let Mt=0;Mt<6;Mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let kt=0;kt<b.mipmaps.length;kt++)W(Y.__webglFramebuffer[Mt][kt],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,kt);else W(Y.__webglFramebuffer[Mt],N,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);f(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Mt=0,kt=ht.length;Mt<kt;Mt++){const Wt=ht[Mt],gt=n.get(Wt);let _t=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_t=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,gt.__webglTexture),Z(_t,Wt),W(Y.__webglFramebuffer,N,Wt,i.COLOR_ATTACHMENT0+Mt,_t,0),f(Wt)&&m(_t)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Mt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,rt.__webglTexture),Z(Mt,b),b.mipmaps&&b.mipmaps.length>0)for(let kt=0;kt<b.mipmaps.length;kt++)W(Y.__webglFramebuffer[kt],N,b,i.COLOR_ATTACHMENT0,Mt,kt);else W(Y.__webglFramebuffer,N,b,i.COLOR_ATTACHMENT0,Mt,0);f(b)&&m(Mt),e.unbindTexture()}N.depthBuffer&&pt(N)}function j(N){const b=N.textures;for(let Y=0,rt=b.length;Y<rt;Y++){const ht=b[Y];if(f(ht)){const at=v(N),It=n.get(ht).__webglTexture;e.bindTexture(at,It),m(at),e.unbindTexture()}}}const Q=[],it=[];function mt(N){if(N.samples>0){if(Et(N)===!1){const b=N.textures,Y=N.width,rt=N.height;let ht=i.COLOR_BUFFER_BIT;const at=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(N),Mt=b.length>1;if(Mt)for(let Wt=0;Wt<b.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);const kt=N.texture.mipmaps;kt&&kt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Wt=0;Wt<b.length;Wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Wt]);const gt=n.get(b[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,Y,rt,0,0,Y,rt,ht,i.NEAREST),c===!0&&(Q.length=0,it.length=0,Q.push(i.COLOR_ATTACHMENT0+Wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Q.push(at),it.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,it)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Wt=0;Wt<b.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Wt]);const gt=n.get(b[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const b=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function O(N){return Math.min(s.maxSamples,N.samples)}function Et(N){const b=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(N){const b=o.render.frame;u.get(N)!==b&&(u.set(N,b),N.update())}function Ct(N,b){const Y=N.colorSpace,rt=N.format,ht=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Y!==dr&&Y!==Vi&&(se.getTransfer(Y)===ue?(rt!==zn||ht!==gn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Y)),b}function ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=z,this.setTexture2D=L,this.setTexture2DArray=R,this.setTexture3D=I,this.setTextureCube=G,this.rebindTextures=ot,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Et,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function s_(i,t){function e(n,s=Vi){let r;const o=se.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===af)return i.BYTE;if(n===cf)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===ff)return i.RGB;if(n===zn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===vs)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===fr)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===kc||n===Gc||n===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===Xc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yc)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$c)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jc||n===Kc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===fl||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`;class a_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Mf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _n({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c_ extends br{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,g=null,h=null,p=null,d=null;const x=typeof XRWebGLBinding<"u",f=new a_,m={},v=e.getContextAttributes();let y=null,_=null;const w=[],T=[],A=new bt;let M=null;const S=new sn;S.viewport=new Ae;const B=new sn;B.viewport=new Ae;const D=[S,B],z=new vm;let C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let V=w[E];return V===void 0&&(V=new qa,w[E]=V),V.getTargetRaySpace()},this.getControllerGrip=function(E){let V=w[E];return V===void 0&&(V=new qa,w[E]=V),V.getGripSpace()},this.getHand=function(E){let V=w[E];return V===void 0&&(V=new qa,w[E]=V),V.getHandSpace()};function L(E){const V=T.indexOf(E.inputSource);if(V===-1)return;const W=w[V];W!==void 0&&(W.update(E.inputSource,E.frame,l||o),W.dispatchEvent({type:E.type,data:E.inputSource}))}function R(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",I);for(let E=0;E<w.length;E++){const V=T[E];V!==null&&(T[E]=null,w[E].disconnect(V))}C=null,F=null,f.reset();for(const E in m)delete m[E];t.setRenderTarget(y),p=null,h=null,g=null,s=null,_=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return g===null&&x&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",R),s.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,et=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=v.stencil?ps:wi,et=v.stencil?ro:Qn);const pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};g=this.getBinding(),h=g.createProjectionLayer(pt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new Cn(h.textureWidth,h.textureHeight,{format:zn,type:gn,depthTexture:new mr(h.textureWidth,h.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const W={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Cn(p.framebufferWidth,p.framebufferHeight,{format:zn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function I(E){for(let V=0;V<E.removed.length;V++){const W=E.removed[V],et=T.indexOf(W);et>=0&&(T[et]=null,w[et].disconnect(W))}for(let V=0;V<E.added.length;V++){const W=E.added[V];let et=T.indexOf(W);if(et===-1){for(let pt=0;pt<w.length;pt++)if(pt>=T.length){T.push(W),et=pt;break}else if(T[pt]===null){T[pt]=W,et=pt;break}if(et===-1)break}const lt=w[et];lt&&lt.connect(W)}}const G=new H,U=new H;function k(E,V,W){G.setFromMatrixPosition(V.matrixWorld),U.setFromMatrixPosition(W.matrixWorld);const et=G.distanceTo(U),lt=V.projectionMatrix.elements,pt=W.projectionMatrix.elements,ot=lt[14]/(lt[10]-1),ut=lt[14]/(lt[10]+1),j=(lt[9]+1)/lt[5],Q=(lt[9]-1)/lt[5],it=(lt[8]-1)/lt[0],mt=(pt[8]+1)/pt[0],O=ot*it,Et=ot*mt,yt=et/(-it+mt),Ct=yt*-it;if(V.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Ct),E.translateZ(yt),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),lt[10]===-1)E.projectionMatrix.copy(V.projectionMatrix),E.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const ft=ot+yt,N=ut+yt,b=O-Ct,Y=Et+(et-Ct),rt=j*ut/N*ft,ht=Q*ut/N*ft;E.projectionMatrix.makePerspective(b,Y,rt,ht,ft,N),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function X(E,V){V===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(V.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let V=E.near,W=E.far;f.texture!==null&&(f.depthNear>0&&(V=f.depthNear),f.depthFar>0&&(W=f.depthFar)),z.near=B.near=S.near=V,z.far=B.far=S.far=W,(C!==z.near||F!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),C=z.near,F=z.far),z.layers.mask=E.layers.mask|6,S.layers.mask=z.layers.mask&-5,B.layers.mask=z.layers.mask&-3;const et=E.parent,lt=z.cameras;X(z,et);for(let pt=0;pt<lt.length;pt++)X(lt[pt],et);lt.length===2?k(z,S,B):z.projectionMatrix.copy(S.projectionMatrix),Z(E,z,et)};function Z(E,V,W){W===null?E.matrix.copy(V.matrixWorld):(E.matrix.copy(W.matrixWorld),E.matrix.invert(),E.matrix.multiply(V.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(V.projectionMatrix),E.projectionMatrixInverse.copy(V.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=ao*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(E){c=E,h!==null&&(h.fixedFoveation=E),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=E)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(z)},this.getCameraTexture=function(E){return m[E]};let st=null;function dt(E,V){if(u=V.getViewerPose(l||o),d=V,u!==null){const W=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let et=!1;W.length!==z.cameras.length&&(z.cameras.length=0,et=!0);for(let ut=0;ut<W.length;ut++){const j=W[ut];let Q=null;if(p!==null)Q=p.getViewport(j);else{const mt=g.getViewSubImage(h,j);Q=mt.viewport,ut===0&&(t.setRenderTargetTextures(_,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(_))}let it=D[ut];it===void 0&&(it=new sn,it.layers.enable(ut),it.viewport=new Ae,D[ut]=it),it.matrix.fromArray(j.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(j.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Q.x,Q.y,Q.width,Q.height),ut===0&&(z.matrix.copy(it.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),et===!0&&z.cameras.push(it)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){g=n.getBinding();const ut=g.getDepthInformation(W[0]);ut&&ut.isValid&&ut.texture&&f.init(ut,s.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),g=n.getBinding();for(let ut=0;ut<W.length;ut++){const j=W[ut].camera;if(j){let Q=m[j];Q||(Q=new Mf,m[j]=Q);const it=g.getCameraImage(j);Q.sourceTexture=it}}}}for(let W=0;W<w.length;W++){const et=T[W],lt=w[W];et!==null&&lt!==void 0&&lt.update(et,V,l||o)}st&&st(E,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),d=null}const J=new Nf;J.setAnimationLoop(dt),this.setAnimationLoop=function(E){st=E},this.dispose=function(){}}}const is=new Vn,l_=new re;function u_(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Lf(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,v,y,_){m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),g(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&p(f,m,_)):m.isMeshMatcapMaterial?(r(f,m),d(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),x(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,v,y):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===rn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===rn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const v=t.get(m),y=v.envMap,_=v.envMapRotation;y&&(f.envMap.value=y,is.copy(_),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),f.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(is)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,v,y){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=y*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function g(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,v){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function d(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){const v=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){const _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(d(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",f));const w=y.program;n.updateUBOMapping(v,w);const T=t.render.frame;r[v.id]!==T&&(h(v),r[v.id]=T)}function u(v){const y=g();v.__bindingPointIndex=y;const _=i.createBuffer(),w=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function g(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){const y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=_.length;T<A;T++){const M=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,B=M.length;S<B;S++){const D=M[S];if(p(D,T,S,w)===!0){const z=D.__offset,C=Array.isArray(D.value)?D.value:[D.value];let F=0;for(let L=0;L<C.length;L++){const R=C[L],I=x(R);typeof R=="number"||typeof R=="boolean"?(D.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,z+F,D.__data)):R.isMatrix3?(D.__data[0]=R.elements[0],D.__data[1]=R.elements[1],D.__data[2]=R.elements[2],D.__data[3]=0,D.__data[4]=R.elements[3],D.__data[5]=R.elements[4],D.__data[6]=R.elements[5],D.__data[7]=0,D.__data[8]=R.elements[6],D.__data[9]=R.elements[7],D.__data[10]=R.elements[8],D.__data[11]=0):(R.toArray(D.__data,F),F+=I.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,_,w){const T=v.value,A=y+"_"+_;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{const M=w[A];if(typeof T=="number"||typeof T=="boolean"){if(M!==T)return w[A]=T,!0}else if(M.equals(T)===!1)return M.copy(T),!0}return!1}function d(v){const y=v.uniforms;let _=0;const w=16;for(let A=0,M=y.length;A<M;A++){const S=Array.isArray(y[A])?y[A]:[y[A]];for(let B=0,D=S.length;B<D;B++){const z=S[B],C=Array.isArray(z.value)?z.value:[z.value];for(let F=0,L=C.length;F<L;F++){const R=C[F],I=x(R),G=_%w,U=G%I.boundary,k=G+U;_+=U,k!==0&&w-k<I.storage&&(_+=w-k),z.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=I.storage}}}const T=_%w;return T>0&&(_+=w-T),v.__size=_,v.__cache={},this}function x(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Xt("WebGLRenderer: Unsupported uniform value type.",v),y}function f(v){const y=v.target;y.removeEventListener("dispose",f);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}const f_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wn=null;function d_(){return Wn===null&&(Wn=new Er(f_,16,16,fr,Ei),Wn.name="DFG_LUT",Wn.minFilter=Fe,Wn.magFilter=Fe,Wn.wrapS=Mi,Wn.wrapT=Mi,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}class p_{constructor(t={}){const{canvas:e=zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:h=!1,outputBufferType:p=gn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const x=p,f=new Set([Ol,Fl,Nl]),m=new Set([gn,Qn,so,ro,Il,Ul]),v=new Uint32Array(4),y=new Int32Array(4);let _=null,w=null;const T=[],A=[];let M=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let B=!1;this._outputColorSpace=mn;let D=0,z=0,C=null,F=-1,L=null;const R=new Ae,I=new Ae;let G=null;const U=new Lt(0);let k=0,X=e.width,Z=e.height,st=1,dt=null,J=null;const E=new Ae(0,0,X,Z),V=new Ae(0,0,X,Z);let W=!1;const et=new Aa;let lt=!1,pt=!1;const ot=new re,ut=new H,j=new Ae,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function mt(){return C===null?st:1}let O=n;function Et(P,$){return e.getContext(P,$)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pl}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",pe,!1),O===null){const $="webgl2";if(O=Et($,P),O===null)throw Et($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw ie("WebGLRenderer: "+P.message),P}let yt,Ct,ft,N,b,Y,rt,ht,at,It,Mt,kt,Wt,gt,_t,Ut,Ft,Rt,Qt,q,St,vt,Dt;function xt(){yt=new px(O),yt.init(),St=new s_(O,yt),Ct=new ox(O,yt,t,St),ft=new n_(O,yt),Ct.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),N=new xx(O),b=new G1,Y=new i_(O,yt,ft,b,Ct,St,N),rt=new dx(S),ht=new Sm(O),vt=new sx(O,ht),at=new mx(O,ht,N,vt),It=new vx(O,at,ht,vt,N),Rt=new _x(O,Ct,Y),_t=new ax(b),Mt=new k1(S,rt,yt,Ct,vt,_t),kt=new u_(S,b),Wt=new W1,gt=new j1(yt),Ft=new ix(S,rt,ft,It,d,c),Ut=new e_(S,It,Ct),Dt=new h_(O,N,Ct,ft),Qt=new rx(O,yt,N),q=new gx(O,yt,N),N.programs=Mt.programs,S.capabilities=Ct,S.extensions=yt,S.properties=b,S.renderLists=Wt,S.shadowMap=Ut,S.state=ft,S.info=N}xt(),x!==gn&&(M=new yx(x,e.width,e.height,s,r));const ct=new c_(S,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const P=yt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=yt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(P){P!==void 0&&(st=P,this.setSize(X,Z,!1))},this.getSize=function(P){return P.set(X,Z)},this.setSize=function(P,$,nt=!0){if(ct.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,Z=$,e.width=Math.floor(P*st),e.height=Math.floor($*st),nt===!0&&(e.style.width=P+"px",e.style.height=$+"px"),M!==null&&M.setSize(e.width,e.height),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(X*st,Z*st).floor()},this.setDrawingBufferSize=function(P,$,nt){X=P,Z=$,st=nt,e.width=Math.floor(P*nt),e.height=Math.floor($*nt),this.setViewport(0,0,P,$)},this.setEffects=function(P){if(x===gn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let $=0;$<P.length;$++)if(P[$].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(E)},this.setViewport=function(P,$,nt,tt){P.isVector4?E.set(P.x,P.y,P.z,P.w):E.set(P,$,nt,tt),ft.viewport(R.copy(E).multiplyScalar(st).round())},this.getScissor=function(P){return P.copy(V)},this.setScissor=function(P,$,nt,tt){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,$,nt,tt),ft.scissor(I.copy(V).multiplyScalar(st).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(P){ft.setScissorTest(W=P)},this.setOpaqueSort=function(P){dt=P},this.setTransparentSort=function(P){J=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,nt=!0){let tt=0;if(P){let K=!1;if(C!==null){const Tt=C.texture.format;K=f.has(Tt)}if(K){const Tt=C.texture.type,Pt=m.has(Tt),At=Ft.getClearColor(),Ot=Ft.getClearAlpha(),Vt=At.r,$t=At.g,te=At.b;Pt?(v[0]=Vt,v[1]=$t,v[2]=te,v[3]=Ot,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=Vt,y[1]=$t,y[2]=te,y[3]=Ot,O.clearBufferiv(O.COLOR,0,y))}else tt|=O.COLOR_BUFFER_BIT}$&&(tt|=O.DEPTH_BUFFER_BIT),nt&&(tt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&O.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",pe,!1),Ft.dispose(),Wt.dispose(),gt.dispose(),b.dispose(),rt.dispose(),It.dispose(),vt.dispose(),Dt.dispose(),Mt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",cu),ct.removeEventListener("sessionend",lu),ji.stop()};function Nt(P){P.preventDefault(),Eu("WebGLRenderer: Context Lost."),B=!0}function Zt(){Eu("WebGLRenderer: Context Restored."),B=!1;const P=N.autoReset,$=Ut.enabled,nt=Ut.autoUpdate,tt=Ut.needsUpdate,K=Ut.type;xt(),N.autoReset=P,Ut.enabled=$,Ut.autoUpdate=nt,Ut.needsUpdate=tt,Ut.type=K}function pe(P){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function le(P){const $=P.target;$.removeEventListener("dispose",le),ii($)}function ii(P){si(P),b.remove(P)}function si(P){const $=b.get(P).programs;$!==void 0&&($.forEach(function(nt){Mt.releaseProgram(nt)}),P.isShaderMaterial&&Mt.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,nt,tt,K,Tt){$===null&&($=Q);const Pt=K.isMesh&&K.matrixWorld.determinant()<0,At=Kf(P,$,nt,tt,K);ft.setMaterial(tt,Pt);let Ot=nt.index,Vt=1;if(tt.wireframe===!0){if(Ot=at.getWireframeAttribute(nt),Ot===void 0)return;Vt=2}const $t=nt.drawRange,te=nt.attributes.position;let Gt=$t.start*Vt,he=($t.start+$t.count)*Vt;Tt!==null&&(Gt=Math.max(Gt,Tt.start*Vt),he=Math.min(he,(Tt.start+Tt.count)*Vt)),Ot!==null?(Gt=Math.max(Gt,0),he=Math.min(he,Ot.count)):te!=null&&(Gt=Math.max(Gt,0),he=Math.min(he,te.count));const Re=he-Gt;if(Re<0||Re===1/0)return;vt.setup(K,tt,At,nt,Ot);let we,fe=Qt;if(Ot!==null&&(we=ht.get(Ot),fe=q,fe.setIndex(we)),K.isMesh)tt.wireframe===!0?(ft.setLineWidth(tt.wireframeLinewidth*mt()),fe.setMode(O.LINES)):fe.setMode(O.TRIANGLES);else if(K.isLine){let Ye=tt.linewidth;Ye===void 0&&(Ye=1),ft.setLineWidth(Ye*mt()),K.isLineSegments?fe.setMode(O.LINES):K.isLineLoop?fe.setMode(O.LINE_LOOP):fe.setMode(O.LINE_STRIP)}else K.isPoints?fe.setMode(O.POINTS):K.isSprite&&fe.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)da("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))fe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ye=K._multiDrawStarts,zt=K._multiDrawCounts,un=K._multiDrawCount,oe=Ot?ht.get(Ot).bytesPerElement:1,Rn=b.get(tt).currentProgram.getUniforms();for(let Gn=0;Gn<un;Gn++)Rn.setValue(O,"_gl_DrawID",Gn),fe.render(Ye[Gn]/oe,zt[Gn])}else if(K.isInstancedMesh)fe.renderInstances(Gt,Re,K.count);else if(nt.isInstancedBufferGeometry){const Ye=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,zt=Math.min(nt.instanceCount,Ye);fe.renderInstances(Gt,Re,zt)}else fe.render(Gt,Re)};function au(P,$,nt){P.transparent===!0&&P.side===Ne&&P.forceSinglePass===!1?(P.side=rn,P.needsUpdate=!0,_o(P,$,nt),P.side=Xi,P.needsUpdate=!0,_o(P,$,nt),P.side=Ne):_o(P,$,nt)}this.compile=function(P,$,nt=null){nt===null&&(nt=P),w=gt.get(nt),w.init($),A.push(w),nt.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),P!==nt&&P.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights();const tt=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let Pt=0;Pt<Tt.length;Pt++){const At=Tt[Pt];au(At,nt,K),tt.add(At)}else au(Tt,nt,K),tt.add(Tt)}),w=A.pop(),tt},this.compileAsync=function(P,$,nt=null){const tt=this.compile(P,$,nt);return new Promise(K=>{function Tt(){if(tt.forEach(function(Pt){b.get(Pt).currentProgram.isReady()&&tt.delete(Pt)}),tt.size===0){K(P);return}setTimeout(Tt,10)}yt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Fa=null;function Jf(P){Fa&&Fa(P)}function cu(){ji.stop()}function lu(){ji.start()}const ji=new Nf;ji.setAnimationLoop(Jf),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(P){Fa=P,ct.setAnimationLoop(P),P===null?ji.stop():ji.start()},ct.addEventListener("sessionstart",cu),ct.addEventListener("sessionend",lu),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;const nt=ct.enabled===!0&&ct.isPresenting===!0,tt=M!==null&&(C===null||nt)&&M.begin(S,C);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera($),$=ct.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,$,C),w=gt.get(P,A.length),w.init($),A.push(w),ot.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),et.setFromProjectionMatrix(ot,Jn,$.reversedDepth),pt=this.localClippingEnabled,lt=_t.init(this.clippingPlanes,pt),_=Wt.get(P,T.length),_.init(),T.push(_),ct.enabled===!0&&ct.isPresenting===!0){const Pt=S.xr.getDepthSensingMesh();Pt!==null&&Oa(Pt,$,-1/0,S.sortObjects)}Oa(P,$,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(dt,J),it=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,it&&Ft.addToRenderList(_,P),this.info.render.frame++,lt===!0&&_t.beginShadows();const K=w.state.shadowsArray;if(Ut.render(K,P,$),lt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset(),(tt&&M.hasRenderPass())===!1){const Pt=_.opaque,At=_.transmissive;if(w.setupLights(),$.isArrayCamera){const Ot=$.cameras;if(At.length>0)for(let Vt=0,$t=Ot.length;Vt<$t;Vt++){const te=Ot[Vt];hu(Pt,At,P,te)}it&&Ft.render(P);for(let Vt=0,$t=Ot.length;Vt<$t;Vt++){const te=Ot[Vt];uu(_,P,te,te.viewport)}}else At.length>0&&hu(Pt,At,P,$),it&&Ft.render(P),uu(_,P,$)}C!==null&&z===0&&(Y.updateMultisampleRenderTarget(C),Y.updateRenderTargetMipmap(C)),tt&&M.end(S),P.isScene===!0&&P.onAfterRender(S,P,$),vt.resetDefaultState(),F=-1,L=null,A.pop(),A.length>0?(w=A[A.length-1],lt===!0&&_t.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,T.pop(),T.length>0?_=T[T.length-1]:_=null};function Oa(P,$,nt,tt){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||et.intersectsSprite(P)){tt&&j.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ot);const Pt=It.update(P),At=P.material;At.visible&&_.push(P,Pt,At,nt,j.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||et.intersectsObject(P))){const Pt=It.update(P),At=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),j.copy(P.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),j.copy(Pt.boundingSphere.center)),j.applyMatrix4(P.matrixWorld).applyMatrix4(ot)),Array.isArray(At)){const Ot=Pt.groups;for(let Vt=0,$t=Ot.length;Vt<$t;Vt++){const te=Ot[Vt],Gt=At[te.materialIndex];Gt&&Gt.visible&&_.push(P,Pt,Gt,nt,j.z,te)}}else At.visible&&_.push(P,Pt,At,nt,j.z,null)}}const Tt=P.children;for(let Pt=0,At=Tt.length;Pt<At;Pt++)Oa(Tt[Pt],$,nt,tt)}function uu(P,$,nt,tt){const{opaque:K,transmissive:Tt,transparent:Pt}=P;w.setupLightsView(nt),lt===!0&&_t.setGlobalState(S.clippingPlanes,nt),tt&&ft.viewport(R.copy(tt)),K.length>0&&xo(K,$,nt),Tt.length>0&&xo(Tt,$,nt),Pt.length>0&&xo(Pt,$,nt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function hu(P,$,nt,tt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[tt.id]===void 0){const Gt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[tt.id]=new Cn(1,1,{generateMipmaps:!0,type:Gt?Ei:gn,minFilter:ds,samples:Ct.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace})}const Tt=w.state.transmissionRenderTarget[tt.id],Pt=tt.viewport||R;Tt.setSize(Pt.z*S.transmissionResolutionScale,Pt.w*S.transmissionResolutionScale);const At=S.getRenderTarget(),Ot=S.getActiveCubeFace(),Vt=S.getActiveMipmapLevel();S.setRenderTarget(Tt),S.getClearColor(U),k=S.getClearAlpha(),k<1&&S.setClearColor(16777215,.5),S.clear(),it&&Ft.render(nt);const $t=S.toneMapping;S.toneMapping=Kn;const te=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),w.setupLightsView(tt),lt===!0&&_t.setGlobalState(S.clippingPlanes,tt),xo(P,nt,tt),Y.updateMultisampleRenderTarget(Tt),Y.updateRenderTargetMipmap(Tt),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let he=0,Re=$.length;he<Re;he++){const we=$[he],{object:fe,geometry:Ye,material:zt,group:un}=we;if(zt.side===Ne&&fe.layers.test(tt.layers)){const oe=zt.side;zt.side=rn,zt.needsUpdate=!0,fu(fe,nt,tt,Ye,zt,un),zt.side=oe,zt.needsUpdate=!0,Gt=!0}}Gt===!0&&(Y.updateMultisampleRenderTarget(Tt),Y.updateRenderTargetMipmap(Tt))}S.setRenderTarget(At,Ot,Vt),S.setClearColor(U,k),te!==void 0&&(tt.viewport=te),S.toneMapping=$t}function xo(P,$,nt){const tt=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Tt=P.length;K<Tt;K++){const Pt=P[K],{object:At,geometry:Ot,group:Vt}=Pt;let $t=Pt.material;$t.allowOverride===!0&&tt!==null&&($t=tt),At.layers.test(nt.layers)&&fu(At,$,nt,Ot,$t,Vt)}}function fu(P,$,nt,tt,K,Tt){P.onBeforeRender(S,$,nt,tt,K,Tt),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(S,$,nt,tt,P,Tt),K.transparent===!0&&K.side===Ne&&K.forceSinglePass===!1?(K.side=rn,K.needsUpdate=!0,S.renderBufferDirect(nt,$,tt,K,P,Tt),K.side=Xi,K.needsUpdate=!0,S.renderBufferDirect(nt,$,tt,K,P,Tt),K.side=Ne):S.renderBufferDirect(nt,$,tt,K,P,Tt),P.onAfterRender(S,$,nt,tt,K,Tt)}function _o(P,$,nt){$.isScene!==!0&&($=Q);const tt=b.get(P),K=w.state.lights,Tt=w.state.shadowsArray,Pt=K.state.version,At=Mt.getParameters(P,K.state,Tt,$,nt),Ot=Mt.getProgramCacheKey(At);let Vt=tt.programs;tt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?$.environment:null,tt.fog=$.fog;const $t=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;tt.envMap=rt.get(P.envMap||tt.environment,$t),tt.envMapRotation=tt.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",le),Vt=new Map,tt.programs=Vt);let te=Vt.get(Ot);if(te!==void 0){if(tt.currentProgram===te&&tt.lightsStateVersion===Pt)return pu(P,At),te}else At.uniforms=Mt.getUniforms(P),P.onBeforeCompile(At,S),te=Mt.acquireProgram(At,Ot),Vt.set(Ot,te),tt.uniforms=At.uniforms;const Gt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Gt.clippingPlanes=_t.uniform),pu(P,At),tt.needsLights=td(P),tt.lightsStateVersion=Pt,tt.needsLights&&(Gt.ambientLightColor.value=K.state.ambient,Gt.lightProbe.value=K.state.probe,Gt.directionalLights.value=K.state.directional,Gt.directionalLightShadows.value=K.state.directionalShadow,Gt.spotLights.value=K.state.spot,Gt.spotLightShadows.value=K.state.spotShadow,Gt.rectAreaLights.value=K.state.rectArea,Gt.ltc_1.value=K.state.rectAreaLTC1,Gt.ltc_2.value=K.state.rectAreaLTC2,Gt.pointLights.value=K.state.point,Gt.pointLightShadows.value=K.state.pointShadow,Gt.hemisphereLights.value=K.state.hemi,Gt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Gt.spotLightMatrix.value=K.state.spotLightMatrix,Gt.spotLightMap.value=K.state.spotLightMap,Gt.pointShadowMatrix.value=K.state.pointShadowMatrix),tt.currentProgram=te,tt.uniformsList=null,te}function du(P){if(P.uniformsList===null){const $=P.currentProgram.getUniforms();P.uniformsList=ca.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function pu(P,$){const nt=b.get(P);nt.outputColorSpace=$.outputColorSpace,nt.batching=$.batching,nt.batchingColor=$.batchingColor,nt.instancing=$.instancing,nt.instancingColor=$.instancingColor,nt.instancingMorph=$.instancingMorph,nt.skinning=$.skinning,nt.morphTargets=$.morphTargets,nt.morphNormals=$.morphNormals,nt.morphColors=$.morphColors,nt.morphTargetsCount=$.morphTargetsCount,nt.numClippingPlanes=$.numClippingPlanes,nt.numIntersection=$.numClipIntersection,nt.vertexAlphas=$.vertexAlphas,nt.vertexTangents=$.vertexTangents,nt.toneMapping=$.toneMapping}function Kf(P,$,nt,tt,K){$.isScene!==!0&&($=Q),Y.resetTextureUnits();const Tt=$.fog,Pt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?$.environment:null,At=C===null?S.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:dr,Ot=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Vt=rt.get(tt.envMap||Pt,Ot),$t=tt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,te=!!nt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Gt=!!nt.morphAttributes.position,he=!!nt.morphAttributes.normal,Re=!!nt.morphAttributes.color;let we=Kn;tt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=S.toneMapping);const fe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ye=fe!==void 0?fe.length:0,zt=b.get(tt),un=w.state.lights;if(lt===!0&&(pt===!0||P!==L)){const ze=P===L&&tt.id===F;_t.setState(tt,P,ze)}let oe=!1;tt.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==un.state.version||zt.outputColorSpace!==At||K.isBatchedMesh&&zt.batching===!1||!K.isBatchedMesh&&zt.batching===!0||K.isBatchedMesh&&zt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&zt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&zt.instancing===!1||!K.isInstancedMesh&&zt.instancing===!0||K.isSkinnedMesh&&zt.skinning===!1||!K.isSkinnedMesh&&zt.skinning===!0||K.isInstancedMesh&&zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&zt.instancingMorph===!1&&K.morphTexture!==null||zt.envMap!==Vt||tt.fog===!0&&zt.fog!==Tt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==_t.numPlanes||zt.numIntersection!==_t.numIntersection)||zt.vertexAlphas!==$t||zt.vertexTangents!==te||zt.morphTargets!==Gt||zt.morphNormals!==he||zt.morphColors!==Re||zt.toneMapping!==we||zt.morphTargetsCount!==Ye)&&(oe=!0):(oe=!0,zt.__version=tt.version);let Rn=zt.currentProgram;oe===!0&&(Rn=_o(tt,$,K));let Gn=!1,Ji=!1,Ss=!1;const de=Rn.getUniforms(),He=zt.uniforms;if(ft.useProgram(Rn.program)&&(Gn=!0,Ji=!0,Ss=!0),tt.id!==F&&(F=tt.id,Ji=!0),Gn||L!==P){ft.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),de.setValue(O,"projectionMatrix",P.projectionMatrix),de.setValue(O,"viewMatrix",P.matrixWorldInverse);const Ci=de.map.cameraPosition;Ci!==void 0&&Ci.setValue(O,ut.setFromMatrixPosition(P.matrixWorld)),Ct.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&de.setValue(O,"isOrthographic",P.isOrthographicCamera===!0),L!==P&&(L=P,Ji=!0,Ss=!0)}if(zt.needsLights&&(un.state.directionalShadowMap.length>0&&de.setValue(O,"directionalShadowMap",un.state.directionalShadowMap,Y),un.state.spotShadowMap.length>0&&de.setValue(O,"spotShadowMap",un.state.spotShadowMap,Y),un.state.pointShadowMap.length>0&&de.setValue(O,"pointShadowMap",un.state.pointShadowMap,Y)),K.isSkinnedMesh){de.setOptional(O,K,"bindMatrix"),de.setOptional(O,K,"bindMatrixInverse");const ze=K.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),de.setValue(O,"boneTexture",ze.boneTexture,Y))}K.isBatchedMesh&&(de.setOptional(O,K,"batchingTexture"),de.setValue(O,"batchingTexture",K._matricesTexture,Y),de.setOptional(O,K,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",K._indirectTexture,Y),de.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",K._colorsTexture,Y));const Ai=nt.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&Rt.update(K,nt,Rn),(Ji||zt.receiveShadow!==K.receiveShadow)&&(zt.receiveShadow=K.receiveShadow,de.setValue(O,"receiveShadow",K.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&$.environment!==null&&(He.envMapIntensity.value=$.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=d_()),Ji&&(de.setValue(O,"toneMappingExposure",S.toneMappingExposure),zt.needsLights&&Qf(He,Ss),Tt&&tt.fog===!0&&kt.refreshFogUniforms(He,Tt),kt.refreshMaterialUniforms(He,tt,st,Z,w.state.transmissionRenderTarget[P.id]),ca.upload(O,du(zt),He,Y)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ca.upload(O,du(zt),He,Y),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&de.setValue(O,"center",K.center),de.setValue(O,"modelViewMatrix",K.modelViewMatrix),de.setValue(O,"normalMatrix",K.normalMatrix),de.setValue(O,"modelMatrix",K.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const ze=tt.uniformsGroups;for(let Ci=0,bs=ze.length;Ci<bs;Ci++){const mu=ze[Ci];Dt.update(mu,Rn),Dt.bind(mu,Rn)}}return Rn}function Qf(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function td(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,$,nt){const tt=b.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),b.get(P.texture).__webglTexture=$,b.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:nt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){const nt=b.get(P);nt.__webglFramebuffer=$,nt.__useDefaultFramebuffer=$===void 0};const ed=O.createFramebuffer();this.setRenderTarget=function(P,$=0,nt=0){C=P,D=$,z=nt;let tt=null,K=!1,Tt=!1;if(P){const At=b.get(P);if(At.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(O.FRAMEBUFFER,At.__webglFramebuffer),R.copy(P.viewport),I.copy(P.scissor),G=P.scissorTest,ft.viewport(R),ft.scissor(I),ft.setScissorTest(G),F=-1;return}else if(At.__webglFramebuffer===void 0)Y.setupRenderTarget(P);else if(At.__hasExternalTextures)Y.rebindTextures(P,b.get(P.texture).__webglTexture,b.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const $t=P.depthTexture;if(At.__boundDepthTexture!==$t){if($t!==null&&b.has($t)&&(P.width!==$t.image.width||P.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(P)}}const Ot=P.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Tt=!0);const Vt=b.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[$])?tt=Vt[$][nt]:tt=Vt[$],K=!0):P.samples>0&&Y.useMultisampledRTT(P)===!1?tt=b.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?tt=Vt[nt]:tt=Vt,R.copy(P.viewport),I.copy(P.scissor),G=P.scissorTest}else R.copy(E).multiplyScalar(st).floor(),I.copy(V).multiplyScalar(st).floor(),G=W;if(nt!==0&&(tt=ed),ft.bindFramebuffer(O.FRAMEBUFFER,tt)&&ft.drawBuffers(P,tt),ft.viewport(R),ft.scissor(I),ft.setScissorTest(G),K){const At=b.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,At.__webglTexture,nt)}else if(Tt){const At=$;for(let Ot=0;Ot<P.textures.length;Ot++){const Vt=b.get(P.textures[Ot]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ot,Vt.__webglTexture,nt,At)}}else if(P!==null&&nt!==0){const At=b.get(P.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,At.__webglTexture,nt)}F=-1},this.readRenderTargetPixels=function(P,$,nt,tt,K,Tt,Pt,At=0){if(!(P&&P.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=b.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot){ft.bindFramebuffer(O.FRAMEBUFFER,Ot);try{const Vt=P.textures[At],$t=Vt.format,te=Vt.type;if(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+At),!Ct.textureFormatReadable($t)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(te)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-tt&&nt>=0&&nt<=P.height-K&&O.readPixels($,nt,tt,K,St.convert($t),St.convert(te),Tt)}finally{const Vt=C!==null?b.get(C).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(P,$,nt,tt,K,Tt,Pt,At=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=b.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot)if($>=0&&$<=P.width-tt&&nt>=0&&nt<=P.height-K){ft.bindFramebuffer(O.FRAMEBUFFER,Ot);const Vt=P.textures[At],$t=Vt.format,te=Vt.type;if(P.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+At),!Ct.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Gt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Gt),O.bufferData(O.PIXEL_PACK_BUFFER,Tt.byteLength,O.STREAM_READ),O.readPixels($,nt,tt,K,St.convert($t),St.convert(te),0);const he=C!==null?b.get(C).__webglFramebuffer:null;ft.bindFramebuffer(O.FRAMEBUFFER,he);const Re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Vd(O,Re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Gt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Tt),O.deleteBuffer(Gt),O.deleteSync(Re),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,nt=0){const tt=Math.pow(2,-nt),K=Math.floor(P.image.width*tt),Tt=Math.floor(P.image.height*tt),Pt=$!==null?$.x:0,At=$!==null?$.y:0;Y.setTexture2D(P,0),O.copyTexSubImage2D(O.TEXTURE_2D,nt,0,0,Pt,At,K,Tt),ft.unbindTexture()};const nd=O.createFramebuffer(),id=O.createFramebuffer();this.copyTextureToTexture=function(P,$,nt=null,tt=null,K=0,Tt=0){let Pt,At,Ot,Vt,$t,te,Gt,he,Re;const we=P.isCompressedTexture?P.mipmaps[Tt]:P.image;if(nt!==null)Pt=nt.max.x-nt.min.x,At=nt.max.y-nt.min.y,Ot=nt.isBox3?nt.max.z-nt.min.z:1,Vt=nt.min.x,$t=nt.min.y,te=nt.isBox3?nt.min.z:0;else{const He=Math.pow(2,-K);Pt=Math.floor(we.width*He),At=Math.floor(we.height*He),P.isDataArrayTexture?Ot=we.depth:P.isData3DTexture?Ot=Math.floor(we.depth*He):Ot=1,Vt=0,$t=0,te=0}tt!==null?(Gt=tt.x,he=tt.y,Re=tt.z):(Gt=0,he=0,Re=0);const fe=St.convert($.format),Ye=St.convert($.type);let zt;$.isData3DTexture?(Y.setTexture3D($,0),zt=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Y.setTexture2DArray($,0),zt=O.TEXTURE_2D_ARRAY):(Y.setTexture2D($,0),zt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);const un=O.getParameter(O.UNPACK_ROW_LENGTH),oe=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Rn=O.getParameter(O.UNPACK_SKIP_PIXELS),Gn=O.getParameter(O.UNPACK_SKIP_ROWS),Ji=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,we.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Vt),O.pixelStorei(O.UNPACK_SKIP_ROWS,$t),O.pixelStorei(O.UNPACK_SKIP_IMAGES,te);const Ss=P.isDataArrayTexture||P.isData3DTexture,de=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){const He=b.get(P),Ai=b.get($),ze=b.get(He.__renderTarget),Ci=b.get(Ai.__renderTarget);ft.bindFramebuffer(O.READ_FRAMEBUFFER,ze.__webglFramebuffer),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let bs=0;bs<Ot;bs++)Ss&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,b.get(P).__webglTexture,K,te+bs),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,b.get($).__webglTexture,Tt,Re+bs)),O.blitFramebuffer(Vt,$t,Pt,At,Gt,he,Pt,At,O.DEPTH_BUFFER_BIT,O.NEAREST);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||b.has(P)){const He=b.get(P),Ai=b.get($);ft.bindFramebuffer(O.READ_FRAMEBUFFER,nd),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,id);for(let ze=0;ze<Ot;ze++)Ss?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,He.__webglTexture,K,te+ze):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,He.__webglTexture,K),de?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ai.__webglTexture,Tt,Re+ze):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ai.__webglTexture,Tt),K!==0?O.blitFramebuffer(Vt,$t,Pt,At,Gt,he,Pt,At,O.COLOR_BUFFER_BIT,O.NEAREST):de?O.copyTexSubImage3D(zt,Tt,Gt,he,Re+ze,Vt,$t,Pt,At):O.copyTexSubImage2D(zt,Tt,Gt,he,Vt,$t,Pt,At);ft.bindFramebuffer(O.READ_FRAMEBUFFER,null),ft.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else de?P.isDataTexture||P.isData3DTexture?O.texSubImage3D(zt,Tt,Gt,he,Re,Pt,At,Ot,fe,Ye,we.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,Tt,Gt,he,Re,Pt,At,Ot,fe,we.data):O.texSubImage3D(zt,Tt,Gt,he,Re,Pt,At,Ot,fe,Ye,we):P.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Tt,Gt,he,Pt,At,fe,Ye,we.data):P.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Tt,Gt,he,we.width,we.height,fe,we.data):O.texSubImage2D(O.TEXTURE_2D,Tt,Gt,he,Pt,At,fe,Ye,we);O.pixelStorei(O.UNPACK_ROW_LENGTH,un),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,oe),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Rn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Gn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ji),Tt===0&&$.generateMipmaps&&O.generateMipmap(zt),ft.unbindTexture()},this.initRenderTarget=function(P){b.get(P).__webglFramebuffer===void 0&&Y.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Y.setTextureCube(P,0):P.isData3DTexture?Y.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Y.setTexture2DArray(P,0):Y.setTexture2D(P,0),ft.unbindTexture()},this.resetState=function(){D=0,z=0,C=null,ft.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const wn=265,xa=2/3,Fn=new Float32Array(wn*wn),_r=new Er(new Uint8Array(wn*wn),wn,wn,vs);_r.minFilter=_r.magFilter=Fe;_r.needsUpdate=!0;let to,kf;function m_(i){to=i,kf=i.attributes.position.array.slice(),to.setAttribute("cut",new De(Fn,1))}function g_(i,t){return Math.round((t+88)/xa)*wn+Math.round((i+88)/xa)}function Se(i,t){if(Math.abs(i)>75||Math.abs(t)>75)return 0;const e=(i+88)/xa,n=(t+88)/xa,s=e%1,r=n%1,o=Math.floor(e)+wn*Math.floor(n);return s+r<=1?Fn[o]*(1-s-r)+Fn[o+1]*s+Fn[o+wn]*r:Fn[o+wn+1]*(s+r-1)+Fn[o+1]*(1-r)+Fn[o+wn]*(1-s)}function x_(i,t,e){const n=t.edits,s=t.found,r=to.attributes.position;function o(l,u){Fn[l]=u,_r.image.data[l]=Math.min(255,u*1100),r.setY(l,kf[l*3+1]-u)}function a(){r.needsUpdate=to.attributes.cut.needsUpdate=_r.needsUpdate=!0,to.computeVertexNormals()}for(const[l,u]of Object.entries(n))o(+l,u);a();function c(l,u,g){const h=g_(l,u);let p=!1;for(let m=-5;m<=5;m++)for(let v=-5;v<=5;v++){const y=h+m*wn+v,_=r.getX(y),w=r.getZ(y),T=Math.hypot(l-_,u-w);if(T>=2.92||!g&&e(_,w))continue;const A=1-on.smoothstep(T,1.22,2.92),M=g?Math.max(0,Fn[y]-1.2):Math.min(6,Fn[y]+.75*A),S=Math.round(M*100)/100;Math.abs(S-Fn[y])<.005||(S?n[y]=S:delete n[y],o(y,S),p=!0)}p&&a();const d=Math.round(Se(l,u)/.75),x=Math.round(l/3)+","+Math.round(u/3),f=p&&!g&&d>(s[x]||0);return f&&(s[x]=d),{changed:p,fresh:f,level:d}}return c}const _a=new Er(new Uint8Array(512*512),512,512,vs);_a.needsUpdate=!0;function Ph(i){const t=_a.image.data;t.fill(0);for(const e of i){const n=256+e.x*3.5,s=256+e.z*3.5,r=e.kind==="fire"?3.65:2.46;for(let o=Math.floor(n-r);o<=n+r;o++)for(let a=Math.floor(s-r);a<=s+r;a++)Math.hypot(o+.5-n,a+.5-s)<r&&(t[a*512+o]=255)}_a.needsUpdate=!0}function __(i,t,e){const n=Ql();return i.customProgramCacheKey=()=>t,i.onBeforeCompile=s=>{s.uniforms.landTime=e,s.uniforms.grain={value:n},s.vertexShader=`varying vec3 land;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
land=position;`),t==="terrain"&&(s.vertexShader=`attribute float cut; varying float dug;
`+s.vertexShader.replace("land=position;","land=position;dug=cut;")),s.uniforms.excavationMap={value:_r},t==="props"&&(s.uniforms.footprints={value:_a},s.vertexShader=`uniform sampler2D footprints;
`+s.vertexShader.replace("land=position;","land=position; transformed.y-=.95*texture2D(footprints,position.xz*(3.5/512.)+.5).r;")),s.fragmentShader=`
   ${t==="terrain"?"varying float dug;":""}
   uniform sampler2D excavationMap;
   varying vec3 land;
   uniform float landTime;
   uniform sampler2D grain;
   float n(vec2 p){return texture2D(grain,p/256.).r-.5;}
   `+s.fragmentShader.replace("#include <color_fragment>",`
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
   `)},i}let Xn;function Ql(){if(Xn)return Xn;let i=92;const t=Uint8Array.from({length:65536},()=>(i=i*16807%2147483647)%256);return Xn=new Er(t,256,256,vs),Xn.wrapS=Xn.wrapT=ua,Xn.generateMipmaps=!0,Xn.minFilter=Cd,Xn.magFilter=Fe,Xn.needsUpdate=!0,Xn}function v_(i,t){const e=new bt,n=new Cn(1,1,{samples:t?0:2});n.texture.colorSpace=mn,n.depthTexture=new mr(1,1);const s=new Wl,r=new La(-1,1,1,-1,0,1),o={paint:{value:n.texture},depthMap:{value:n.depthTexture},paper:{value:Ql()},size:{value:e}},a=new _n({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;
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
 }`});return s.add(new ee(new ei(2,2),a)),{begin(){i.getDrawingBufferSize(e),(n.width!==e.x||n.height!==e.y)&&n.setSize(e.x,e.y),i.setRenderTarget(n)},finish(){i.setRenderTarget(null),i.render(s,r)}}}function ho(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ae;let l=0;for(let u=0;u<i.length;++u){const g=i[u];let h=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in g.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(g.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in g.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(g.morphAttributes[p])}if(t){let p;if(e)p=g.index.count;else if(g.attributes.position!==void 0)p=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(e){let u=0;const g=[];for(let h=0;h<i.length;++h){const p=i[h].index;for(let d=0;d<p.count;++d)g.push(p.getX(d)+u);u+=i[h].attributes.position.count}c.setIndex(g)}for(const u in r){const g=Lh(r[u]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,g)}for(const u in o){const g=o[u][0].length;if(g===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<g;++h){const p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][h]);const d=Lh(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(d)}}return c}function Lh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new De(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const g=c/e;for(let h=0,p=u.count;h<p;h++)for(let d=0;d<e;d++){const x=u.getComponent(h,d);a.setComponent(h+g,d,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function M_(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let o=0;const a=Object.keys(i.attributes),c={},l={},u=[],g=["getX","getY","getZ","getW"],h=["setX","setY","setZ","setW"];for(let v=0,y=a.length;v<y;v++){const _=a[v],w=i.attributes[_];c[_]=new w.constructor(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);const T=i.morphAttributes[_];T&&(l[_]||(l[_]=[]),T.forEach((A,M)=>{const S=new A.array.constructor(A.count*A.itemSize);l[_][M]=new A.constructor(S,A.itemSize,A.normalized)}))}const p=t*.5,d=Math.log10(1/t),x=Math.pow(10,d),f=p*x;for(let v=0;v<r;v++){const y=n?n.getX(v):v;let _="";for(let w=0,T=a.length;w<T;w++){const A=a[w],M=i.getAttribute(A),S=M.itemSize;for(let B=0;B<S;B++)_+=`${~~(M[g[B]](y)*x+f)},`}if(_ in e)u.push(e[_]);else{for(let w=0,T=a.length;w<T;w++){const A=a[w],M=i.getAttribute(A),S=i.morphAttributes[A],B=M.itemSize,D=c[A],z=l[A];for(let C=0;C<B;C++){const F=g[C],L=h[C];if(D[L](o,M[F](y)),S)for(let R=0,I=S.length;R<I;R++)z[R][L](o,S[R][F](y))}}e[_]=o,u.push(o),o++}}const m=i.clone();for(const v in i.attributes){const y=c[v];if(m.setAttribute(v,new y.constructor(y.array.slice(0,o*y.itemSize),y.itemSize,y.normalized)),v in l)for(let _=0;_<l[v].length;_++){const w=l[v][_];m.morphAttributes[v][_]=new w.constructor(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)}}return m.setIndex(u),m}const Ni=new Ce({color:16499555,metalness:.42,roughness:.34,emissive:7418624}),$o=new Ce({color:9520675}),Dh=new Ce({color:4006171}),y_=new an({color:16767844}),S_=new cn,b_=new xe(.093,.093,.03,14);function Gf(){const i=new ye,t=new ye,e=new ye;i.add(t,e),t.position.set(0,.59,-.364);function n(l,u,g,h,p,d,x,f){const m=new ee(S_,f);return m.position.set(u,g,h),m.scale.set(p,d,x),l.add(m),m}n(i,0,.083,0,1.16,.08,.72,Dh);for(let l=-2;l<=2;l++)n(i,l*.21,.127,0,.201,.022,.66,$o);for(const l of[-1,1]){n(i,l*.572,.29,0,.07,.58,.76,$o);for(let u=0;u<3;u++)n(i,0,.104+u*.192,l*.36,1.223,.182,.065,$o);for(const u of[-1,1])n(i,l*.44,.305,u*.377,.082,.61,.055,Ni);n(t,l*.44,.129,.364,.092,.263,.827,Ni)}n(i,0,.041,0,1.247,.067,.803,Ni);for(const l of[-1,1])n(i,0,.563,l*.36,1.247,.067,.083,Ni),n(i,l*.575,.563,0,.097,.067,.72,Ni);n(t,0,.126,.364,1.224,.242,.786,$o),n(t,0,.235,.364,1.27,.059,.82,Ni),n(t,0,0,.773,.19,.238,.061,Ni),n(t,0,-.014,.811,.046,.088,.015,Dh);for(let l=0;l<12;l++){const u=new ee(b_,l%3?Ni:y_);u.position.set(.46*Math.sin(l*13),.56+.102*Math.cos(l*7)**2,.241*Math.cos(l*31)),u.rotation.x=Math.sin(l*5)*.61,e.add(u)}let s=0,r=1/0,o,a;function c(l,u,g="vault"){if(o!==g?(o=g,r=1/0,s=u?-1.91:0):u&&!a&&(r=0),a=u,s=on.damp(s,u?-1.91:0,6,l),t.rotation.x=s,r+=l,e.visible=u&&r<.72,e.visible){const h=on.clamp((r-.15)/.57,0,1);e.position.y=h*.98,e.rotation.y=h*2;for(const p of e.children)p.scale.setScalar(1-h*h)}}return e.visible=!1,{group:i,update:c}}const{PI:zs,sin:yi,cos:ms,hypot:Mc,exp:E_}=Math,yc=(i,t,e)=>E_(-(((i-t)/e)**2)),Xr=i=>2.21+4.5*yc(i,6,5.2)+5.75*yc(i,21,4.35)+4.88*yc(i,36,4.74),bn=i=>1.24*yi(i*.247),Zs=(i,t)=>.083*ms(i*2.36+t)+.176*yi(t*.84)+.07*ms(i*4-t*.5)-.045*t,Fi=i=>document.getElementById(i);function w_(){let i=18713;const t=()=>(i=i*16807%2147483647)/2147483647,e=new Wl,n=new Map;e.background=new Lt(463905),e.fog=new wa(1057849,.047);const s=new Ce({vertexColors:!0,roughness:.69,side:Ne,flatShading:!0}),r=new an({vertexColors:!0,side:Ne});function o(C,F){const L=new Float32Array(C.attributes.position.count*3);for(let R=0;R<L.length;R+=3)F.toArray(L,R);C.setAttribute("color",new De(L,3))}function a(C,F,L,R,I,G,U,k,X=0,Z=s){const st=C.index?C.toNonIndexed():C.clone();st.deleteAttribute("uv"),st.deleteAttribute("normal"),st.scale(G,U,k).rotateY(C===m?t()*zs:0).rotateZ(X).translate(L,R,I),o(st,new Lt(F).multiplyScalar(.74+t()*.41)),n.has(Z)||n.set(Z,[]),n.get(Z).push(st)}const c=[],l=[],u=32;function g(C,F,L){c.push(...C,...F,...L);const R=new Lt(5466492).lerp(new Lt(5849949),t()*.66).multiplyScalar(.68+t()*.43);for(let I=0;I<3;I++)l.push(...R.toArray())}let h;for(let C=0;C<=92;C++){const F=C*.5-4,L=bn(F),R=Xr(F),I=[];for(let G=0;G<u;G++){const U=G*zs*2/u,k=1+.079*yi(5*U+F*.6)+.092*t(),X=L+R*ms(U)*k;I.push([X,1.28+F*-.045+(R*.91+1)*yi(U)*k,-F])}if(h)for(let G=0;G<u;G++){const U=(G+1)%u;g(h[G],I[G],h[U]),g(I[G],I[U],h[U])}if(C===0||C===92)for(let G=0;G<u;G++)g(I[G],I[(G+1)%u],[L,1.4-F*.045,-F]);h=I}const p=new ae;p.setAttribute("position",new Yt(c,3)),p.setAttribute("color",new Yt(l,3)),p.computeVertexNormals(),e.add(new ee(p,s));const d=new ei(23,46,72,154).rotateX(-zs/2).translate(0,0,-19),x=d.attributes.position;for(let C=0;C<x.count;C++)x.setY(C,Zs(x.getX(C),-x.getZ(C)));d.computeVertexNormals();const f=new Ce({color:4608098,roughness:.48});f.onBeforeCompile=C=>{C.vertexShader=`varying vec3 groundPos;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
groundPos=position;`),C.fragmentShader=`varying vec3 groundPos;
`+C.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=groundPos.xz;
   float stripe=sin(p.y*5.+p.x*2.+2.*sin(3.*p.x+p.y)+.55*sin(p.x*14.));
   diffuseColor.rgb*=.91+.15*stripe+.07*sin(p.x*27.+stripe)*sin(p.y*41.);
  `)},e.add(new ee(d,f));const m=new Ra,v=new ti(1,1,8),y=new xe(.86,1,1,6),_=new Ue(1,10,5,0,zs*2,0,zs/2);for(let C=0;C<640;C++){const F=t()*44-3,L=Xr(F),R=bn(F)+(C%2?1:-1)*(L-.04-t()*.86),I=Zs(R,F),G=.14+t()**2*1.08;if(a(m,4741481,R,I,-F,G,G*1.21,G*.79,t()),C%2===0){const U=(t()-.5)*1.6,k=(.31+t()**3*2.36)*Math.min(1,L*.19);a(v,7235448,bn(F)+L*U,1.3-.045*F+(L*.91+1)*Math.sqrt(1-U*U)-k*.26,-F,k*.19,k,k*.19,zs)}}const w=[];for(let C=0;C<23;C++){const F=.7+C*1.82,L=bn(F),R=Xr(F),I=C%2?1:-1,G=L+I*(R-1.06),U=Zs(G,F),k=F<14?3597823:F<29?12680959:16758349;for(let X=0;X<8;X++){const Z=G+t()-.5,st=-F+t()-.5,dt=(.25+t()**2*1.7)*Math.min(1,R*.23),J=dt*.159+.042,E=I*(.17+t()*.41);a(y,k,Z,U+dt*.34,st,J,dt*.84,J,E),a(v,k,Z-.546*dt*yi(E),U+dt*.34+.546*dt*ms(E),st,J*.94,dt*.274,J*.94,E,r)}if(C%3===0){const X=new sr(k,23,9,1.62);X.position.set(G-I*.84,U+1.38,-F),e.add(X),w.push(X)}for(let X=0;X<11;X++){const Z=L+I*(R-1.28-t()*.94),st=F+t()*1.47,dt=.11+t()*.27,J=Zs(Z,st);a(y,15517335,Z,J+dt*.48,-st,.031,dt,.031),a(_,C%3?6352860:16750937,Z,J+dt,-st,dt*.57,dt*.36,dt*.57,0,r)}}for(const[C,F]of n){const L=ho(F);L.computeVertexNormals(),e.add(new ee(L,C))}const T=new sr(16762234,8,8,1.58);e.add(T,new Df(12241404,7954552,.77));const A=new ae,M=[];for(let C=0;C<310;C++){const F=t()*42;M.push(bn(F)+Xr(F)*(t()-.5)*1.64,t()*4-F*.045,-F)}A.setAttribute("position",new Yt(M,3));const S=new _f(A,new ql({color:16772249,size:.038,transparent:!0,opacity:.85}));e.add(S);const B=Gf();B.group.position.set(bn(37),Zs(bn(37),37),-37),B.group.scale.setScalar(1.39),e.add(B.group);const D=new sr(16755249,9,8);D.position.copy(B.group.position),D.position.y+=1.4,D.position.z+=.8,e.add(D);const z=[6,21].map((C,F)=>{const L=new ee(new kn(.322),new Ce({color:F?16742634:7929855,emissive:F?10103954:34961,metalness:.35,roughness:.26}));return L.position.set(bn(C),1,-C),L.scale.y=1.66,e.add(L),L});return{scene:e,torch:T,nodes:z,relic:B,lights:w,specks:S}}function T_(i,t,e,n){let s,r=null,o=-1;const a=i.position;function c(h,p){s??=w_(),r={pos:a.clone(),yaw:h,pitch:p},a.set(0,1.66,0),n(0,-.082),document.body.classList.add("below"),Fi("underground").hidden=!1,e("Follow the crystals into the mountain")}function l(){r&&(a.copy(r.pos),n(r.yaw,r.pitch),r=null,document.body.classList.remove("below"),Fi("underground").hidden=!0)}Fi("returnPit").onclick=l,Fi("claim").onclick=()=>{o<0||(o===2?(t.loot("vault",[[14,30],[17,1]]),e("30 gold coins · Crown of the deep")):(t.loot("gem"+o,[[15+o,1]]),e(o?"Violet geode found":"Glowstone found")),Fi("claim").hidden=!0,o=-1)};function u(h,p,d,x,f){const m=x*f/Math.max(1,Mc(h,p)),v=on.clamp(-a.z+(h*ms(d)-p*yi(d))*m,-2.7,40.6),y=Xr(v)-1.22,_=on.clamp(a.x+(h*yi(d)+p*ms(d))*m,bn(v)-y,bn(v)+y);Mc(_-bn(37),v-37)>1.34&&(a.x=_,a.z=-v),a.y=Zs(a.x,-a.z)+1.64}function g(h,p,d){const{scene:x,lights:f,torch:m,nodes:v,relic:y,specks:_}=s;m.position.copy(a),m.position.y-=.24,f.forEach((A,M)=>A.intensity=22+3*yi(p*1.7+M)),_.position.y=.25*yi(.67*p);const w=-a.z;Fi("region").textContent=w<14?"Glowstone Hollow":w<29?"Violet Grotto":"Amber Vault",o=-1,v.forEach((A,M)=>{A.visible=!t.opened["gem"+M],A.rotation.y=p,A.position.y=1.24+.16*ms(p*2)+A.position.z*.045,A.visible&&a.distanceTo(A.position)<2.89&&(o=M)});const T=!!t.opened.vault;!T&&Mc(a.x-bn(37),w-37)<3.3&&(o=2),y.update(d,T),Fi("claim").hidden=o<0,Fi("claim").lastChild.textContent=o===2?"Open chest":"Collect gem",h.render(x,i)}return{enter:c,leave:l,move:u,render:g,active:()=>!!r}}const Hf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const Wf=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(s=>{n.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=Wf(s);n.appendChild(r)}),n},A_=(i,t={})=>{const n={...Hf,...t};return Wf(["svg",n,i])};const C_=(...i)=>{const t=new Set;for(const e of i)if(typeof e=="string")for(const n of e.split(/\s+/))n&&t.add(n);return[...t].join(" ")};const Ih=i=>{if(i==null||typeof i!="object")return!1;for(const t in i)if(Object.prototype.hasOwnProperty.call(i,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&i[t]!=null)return!0;return!1};const R_=i=>{let t="",e=!1;for(const n of i){if(n==="-"||n==="_"||n<=" "){e=t.length>0;continue}t.length===0?t+=n.toLowerCase():t+=e?n.toUpperCase():n,e=!1}return t};const P_=i=>{const t=R_(i);return t.charAt(0).toUpperCase()+t.slice(1)};const L_=i=>Array.from(i.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Uh=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Nh=(i,{nameAttr:t,icons:e,attrs:n})=>{const s=i.getAttribute(t);if(s==null)return;const r=P_(s),o=e[r];if(!o)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const a=L_(i),c=Ih(a)||Ih(n)?{}:{"aria-hidden":"true"},l={...Hf,"data-lucide":s,...c,...n,...a},u=Uh(a),g=Uh(n),h=C_("lucide",`lucide-${s}`,...u,...g);h&&Object.assign(l,{class:h});const p=A_(o,l);return i.parentNode?.replaceChild(p,i)};const D_=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];const I_=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const U_=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const N_=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];const F_=[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]];const O_=[["path",{d:"M20 6 9 17l-5-5"}]];const B_=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const z_=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const V_=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];const k_=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];const G_=[["path",{d:"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z"}],["path",{d:"M16 8 2 22"}],["path",{d:"M17.488 15H9"}]];const H_=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6"}],["path",{d:"M18 12v.5"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"}]];const W_=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const X_=[["path",{d:"M10.5 3 8 9l4 13 4-13-2.5-6"}],["path",{d:"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"}],["path",{d:"M2 9h20"}]];const q_=[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]];const Y_=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor"}]];const Z_=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const $_=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];const j_=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const J_=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const K_=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Q_=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];const tv=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const ev=[["path",{d:"M10 2v15"}],["path",{d:"M7 22a4 4 0 0 1-4-4 1 1 0 0 1 1-1h16a1 1 0 0 1 1 1 4 4 0 0 1-4 4z"}],["path",{d:"M9.159 2.46a1 1 0 0 1 1.521-.193l9.977 8.98A1 1 0 0 1 20 13H4a1 1 0 0 1-.824-1.567z"}]];const nv=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}],["path",{d:"M20.7 3.3 9.34 14.66"}]];const iv=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const sv=[["path",{d:"M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z"}],["path",{d:"M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z"}],["path",{d:"m9 15 7.879-7.878"}]];const rv=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const ov=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const av=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const cv=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const lv=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];const tu=({icons:i={},nameAttr:t="data-lucide",attrs:e={},root:n=document,inTemplates:s}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${t}]`)).forEach(o=>Nh(o,{nameAttr:t,icons:i,attrs:e})),s&&Array.from(n.querySelectorAll("template")).forEach(a=>tu({icons:i,nameAttr:t,attrs:e,root:a.content,inTemplates:s})),t==="data-lucide"){const o=n.querySelectorAll("[icon-name]");o.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(o).forEach(a=>Nh(a,{nameAttr:"icon-name",icons:i,attrs:e})))}};function uv(i,t){function a(d,x,f,m,v,y,_,w=0,T=0){i(d-8,x+1.95,f+25,m,v,y,_,T,0,w)}const c=new xe(1,1,.1,32).rotateX(Math.PI/2);function l(d,x,f,m,v){t(c,d-8,x+1.95,f+25,m,m,1,v)}const u=new Ti(1,0);function g(d,x,f,m){for(let v=0;v<m;v++){const y=d+.68*Math.sin(v*4.62),_=x+.124*Math.cos(v*16),w=f+.128*Math.cos(v*8);t(u,y-8,_+1.95,w+25,.183,.164,.16,v%2?4748073:2840366),t(u,y-8,_+2.048,w+25.1,.084,.085,.089,[16733512,16746389,16766826,16775132][v%4])}}a(0,1.58,-2.31,5.9,3.26,.2,16770483),a(-2.435,1.58,2.31,1.03,3.26,.2,16770483),a(-.21,1.58,2.31,.74,3.26,.2,16770483),a(2.51,1.58,2.31,.88,3.26,.2,16770483),a(-1.25,2.873,2.31,1.36,.68,.2,16770483),a(1.12,.5,2.31,1.94,1.03,.2,16770483),a(1.12,2.89,2.31,1.94,.63,.2,16770483);for(const d of[-1,1]){const x=d*2.85;a(x,.445,0,.2,.98,4.62,16770483),a(x,2.85,0,.2,.73,4.62,16770483),a(x,1.71,0,.2,1.56,1.05,16770483);for(const f of[-1,1])a(x,1.71,f*1.99,.2,1.56,.5,16770483)}for(let d=0;d<3;d++)for(let x=0;x<11;x++)x>=2&&x<=4||a(-2.78+x*.552,.083+d*.215,2.427,.539,.205,.164,[8681832,11508604,7957341][(x+d*2)%3]);for(let d=0;d<22;d++)a(0,3.21+.116*d,0,5.95-d*.266,.13,4.77,16770483);function h(d,x,f,m,v,y,_,w){const T=Math.atan2(m,v),A=Math.hypot(m,v);for(const M of[-1,1]){a(d+M*v*.5,x-m*.5,f,A+.08,.195,y,5844512,-M*T);for(let S=0;S<_;S++){const B=(S+.5)/_;for(let D=0;D<w;D++){const z=new Lt(2967638).multiplyScalar(1.04+.26*Math.sin(S*73+D*53));a(d+M*(B*v+.087),x-m*B+.136,f+((D+.5)/w-.5)*y,A/_+.067,.092,y/w-.009,z,-M*(T-.095))}}a(d+M*v*.5,x-m*.5,f+y*.5+.052,A+.19,.201,.158,8605746,-M*T),a(d+M*v*.5,x-m*.5-.074,f+y*.5+.146,A+.13,.032,.048,16107398,-M*T)}a(d,x+.169,f,.294,.176,y+.16,2967638)}h(0,5.86,0,3.07,3.61,6.18,16,19);for(const d of[-1,1]){a(2.82*d,1.76,2.444,.17,3.08,.15,5844512),a(d*1.94,3.53,2.431,1.43,.147,.156,5844512,d*.68),a(2.97*d,1.55,-2.3,.14,3.1,.17,5844512);for(let x=0;x<2;x++){const f=-1.13+x*2.26;for(const m of[-1,1])a(2.87*d,1.71,f+m*.582,.35,1.6,.114,5844512),a(2.87*d,1.71+m*.733,f,.41,.128,1.29,5844512);a(2.87*d,1.71,f,.18,1.44,.054,8605746),a(2.87*d,1.71,f,.18,.057,1.1,8605746)}}a(0,3.08,2.45,5.9,.166,.205,5844512),l(0,4.17,2.448,.678,5844512),l(0,4.17,2.509,.567,16761171),a(0,4.17,2.576,.071,1.18,.082,5844512),a(0,4.17,2.576,1.18,.071,.082,5844512);const p=-1.25;for(let d=0;d<3;d++)a(p,.058+d*.098,3.49-d*.254,2.26,.144+d*.092,.514,10918017);for(const d of[-1,1])a(p+d*.932,1.425,3.193,.146,2.43,.149,5844512),a(p+d*.693,2.396,3.197,.756,.112,.126,8605746,-d*.72);a(p,2.632,3.17,2.32,.172,.172,5844512),a(p,2.92,2.95,2.61,.134,1.48,2967638,0,.348);for(const d of[-1,1])a(p+.69*d,1.436,2.37,.13,2.3,.45,5844512),a(1.12+d*.905,1.8,2.38,.14,1.64,.43,5844512),a(1.12,1.8+d*.75,2.38,1.942,.136,.51,5844512),a(1.12+d*.288,1.8,2.39,.054,1.42,.145,8605746),a(1.12,1.8+d*.222,2.39,1.822,.056,.145,8605746);a(p,2.534,2.37,1.49,.146,.43,5844512),a(p,.17,2.53,1.46,.33,.53,8605746);for(const d of[-.065,2.318])for(let x=0;x<8;x++)a(d,1.177+.18*x,2.543,.375,.169,.11,1400927,-.029);a(1.115,.924,2.667,2.25,.305,.494,8605746),g(1.12,1.158,2.822,31);for(const d of[-2.534,2.54]){g(d,.344,2.924,17);for(let x=0;x<14;x++){const f=d+.167*Math.sin(x*4.71);t(u,f-8,2.37+x*.184,27.575,.19,.169,.114,x%2?5731364:2774566),x%3===0&&t(u,f-8,2.42+x*.184,27.703,.097,.079,.093,15960461)}}for(let d=0;d<14;d++)a(1.74,3.436+d*.212,-.71,.784,.207,.832,d%2?10254180:8873559);a(1.74,6.405,-.71,.954,.226,.996,4799288)}function hv(){const i=document.createElement("canvas");i.width=384,i.height=512;const t=i.getContext("2d");t.lineCap="round";let e=942;const n=()=>(e=e*16807%2147483647)/2147483647;function s(r,o,a,c,l){const u=Math.sin(a)*c,g=-Math.cos(a)*c;if(t.strokeStyle=l===0?"#ecffee":l===1?"#b6d5bf":"#789784",t.lineWidth=[2.4,5,8,12][l],t.beginPath(),t.moveTo(r,o),t.lineTo(r+u,o+g),t.stroke(),!l)return;const h=l===3?34:l===2?19:11;for(let p=0;p<h;p++){const d=(p+n())/h,x=a+(p%2?1:-1)*(.38+.75*n())*(1-.32*d);s(r+u*d,o+g*d,x,c*(.34+n()*.18)*(1-.74*d),l-1)}}return s(192,506,0,488,3),new Cp(i)}function fv(i,t){const e=hv(),n=new fm({map:e,alphaTest:.3,side:Ne,alphaToCoverage:!0,vertexColors:!0}),r=matchMedia("(pointer:coarse)").matches?54:84,o=new ae,a=[],c=[],l=[],u=[];for(let d=0;d<=3;d++){const x=d/3;for(let f=-1;f<=1;f++){a.push(f*.53,.14*Math.sin(x*Math.PI)-.135*Math.abs(f)-.19*x,x);const m=.49+.51*x-.1*Math.abs(f);c.push(m,m,m),l.push(f*.5+.5,x);const v=d*3+f+1;d&&f>-1&&u.push(v-4,v-1,v,v-4,v,v-3)}}o.setAttribute("position",new Yt(a,3)),o.setAttribute("uv",new Yt(l,2)),o.setAttribute("color",new Yt(c,3)),o.setIndex(u),o.computeVertexNormals();const g=new Map;for(const d of t){const x=Math.floor(d.x/32)+","+Math.floor(d.z/32);g.has(x)||g.set(x,[]),g.get(x).push(d)}const h=new ve,p=new Lt;for(const d of g.values()){const x=new pr(o,n,d.length*r);let f=0;for(const{x:m,y:v,z:y,h:_,snow:w,phase:T}of d){const A=.205+.083*T;for(let M=0;M<r;M++){const S=M/r,B=M*2.4+T*21,D=A*_*(1-.89*S)*(.9+.17*Math.sin(B*7));h.position.set(m,v+_*(.22+.77*S),y),h.rotation.set(.22-.88*S+.24*Math.sin(B*2),B,.16*Math.cos(B),"YXZ"),h.scale.set(D*1.21,D*1.35,D),h.updateMatrix(),x.setMatrixAt(f,h.matrix),p.set(w&&Math.sin(B*12)>-.44?15135999:1323827),w||p.lerp(new Lt(4551781),S*S*.73),x.setColorAt(f++,p.multiplyScalar(.84+T*.42+.18*Math.cos(B)))}}x.castShadow=x.receiveShadow=!0,i.add(x)}}const{sin:be,cos:$n,abs:qr,hypot:ki,max:rr,min:El,PI:Fr}=Math,ce=(i,t=0,e=1)=>El(e,rr(t,i));let Fh=2133;const Ht=()=>(Fh=Fh*16807%2147483647)/2147483647,wl=i=>-5+3*be((i-33)*.24),dv=(i,t)=>ki((i-12)/24,t/32)-1+.044*be(.41*i+.22*t)+.037*be(.65*t);function qt(i,t){const e=dv(i,t),n=ki(i,t),s=be(i*.19+t*.09)+.65*$n(t*.27)+.32*be(.56*i-.33*t),r=ce((t-27)/16)*ce((i+23)/16)*ce((19-i)/17);let o=El(2.2+s*.7,e*10)+r*3.2+rr(0,-t-33)*.36+rr(0,n-57)*.23;o+=ce((i-39)/10)*1.4*be(.32*t+.09*i),o+=ce((-i-24)/16)*1.8*$n(.28*i+.17*t);const a=ce((ki(i+8,t-25)-5)/4);return rr(o*a+1.95*(1-a),El(.85,e*8))}const or=(i,t)=>t<-33+4*be(i*.17)?3:i>39+3*be(t*.21)?2:i<-25+3*$n(t*.19)?1:0,vr=[["Amber Fields",0,42,0],["Emerald Jungle",-44,16,.5],["Sunstone Desert",54,21,-.18],["Frostpeak",5,-42,3.03],["Glasswater Lake",12,10,0],["Cottage porch",-9.25,29.72,0]];function pv(i,t,e){if(e<.43)return e<-.9?1608597:14929812;const n=or(i,t);return n?[0,5608263,15314016,14939647][n]:t>21&&qr(i-wl(t))<1.22+.25*be(2*t)?14394460:be(.38*i+.3*t)+be(t*.8-i*.16)>.5?11713860:9549369}const Wi=[];function mv(i,t){const e=[],n=R=>__(new Ce({vertexColors:!0,roughness:1,side:Ne}),R,t),s=n("props"),r=new Map,o=new cn,a=new Ti(1,2),c=new kn(1),l=new xe(.58,1,1,12).toNonIndexed(),u=a.attributes.position;for(let R=0;R<u.count;R++){const I=u.getX(R),G=u.getY(R),U=u.getZ(R),k=1+.105*be(4*I+G)*$n(3*U-G)+.05*$n(G*7+U);u.setXYZ(R,I*k,G*k,U*k)}function g(R,I,G,U,k,X,Z,st,dt=0,J=0,E=0){const V=R.index?R.toNonIndexed():R.clone();V.deleteAttribute("uv"),V.scale(k,X,Z).rotateX(dt).rotateZ(E).rotateY(J).translate(I,G,U);const W=new Lt(st),et=new Float32Array(V.attributes.position.count*3);for(let pt=0;pt<et.length;pt+=3)W.toArray(et,pt);V.setAttribute("color",new De(et,3));const lt=Math.floor(I/24)+","+Math.floor(U/24);r.has(lt)||r.set(lt,[]),r.get(lt).push(V)}const h=(...R)=>g(o,...R),p=(...R)=>g(a,...R),d=[],x=[],f=new Lt;function m(R,I,G,U,k=1){d.push(...R,...I,...G),f.set(U).multiplyScalar(k);for(let X=0;X<3;X++)x.push(f.r,f.g,f.b)}const v=new ei(176,176,264,264).rotateX(-Fr/2),y=v.attributes.position;for(let R=0;R<y.count;R++)y.setY(R,qt(y.getX(R),y.getZ(R)));m_(v),v.computeVertexNormals(),v.setAttribute("color",new De(new Float32Array(y.count*3).fill(1),3)),F(v,n("terrain"));for(let R=0;R<30976*2;R++)Ht();for(let R=0;R<51;R++){const I=R*2.4,G=84+Ht()*38,U=be(I)*G,k=$n(I)*G,X=15+Ht()*26+(k<-55?9:0),Z=20+Ht()*24;let st;const dt=Array.from({length:17},()=>.64+Ht()*.52);for(let J=0;J<6;J++){const E=dt.map((V,W)=>{const et=W*2*Fr/17,lt=J/5,pt=Z*V*(1-lt)**1.37,ot=U+$n(et)*pt+13*lt*be(I*8),ut=k+be(et)*pt,j=rr(1,73/ki(ot,ut));return[ot*j,X*lt+(J&&J<5?Ht()*11-6:2*be(I*7)*lt),ut*j]});if(st)for(let V=0;V<17;V++){const W=(V+1)%17;for(const et of[[st[V],E[V],st[W]],[st[W],E[V],E[W]]]){let pt=function(O,Et){const yt=(O[0]+Et[0])*.5,Ct=(O[1]+Et[1])*.5,ft=(O[2]+Et[2])*.5;return[yt,Ct+2.14*be(yt*4.3+ft*.81+Ct)*$n(ft*1.35),ft]};var L=pt;const lt=U>50&&k>-45?11689790:5728121;Ht();const[ot,ut,j]=et,Q=pt(ot,ut),it=pt(ut,j),mt=pt(j,ot);for(const O of[[ot,Q,mt],[ut,it,Q],[j,mt,it],[Q,it,mt]])m(...O,lt)}}st=E}}const _=new ae;_.setAttribute("position",new Yt(d,3)),_.setAttribute("color",new Yt(x,3)),d.length=x.length=0;const w=M_(_);w.computeVertexNormals(),F(w,n("cliff"));const T=new xe(.055,1,1,10).toNonIndexed();function A(R,I,G,U,k){if(k&&qr(R-6)<3.6&&G>-42&&G<-30){for(let X=0;X<8;X++)Ht();return}g(T,R,I+.446*U,G,U*.024,U*1.07,U*.024,5453349),e.push({x:R,y:I,z:G,h:U,snow:k,phase:Ht()});for(let X=1;X<(k?8:4);X++)Ht();Wi.push([R,G,U*.04])}const M=new ae,S=[];for(let R=0;R<12;R++){const I=R/12,G=(R+1)/12,U=(k,X)=>[X*.34*rr(0,be(Fr*(.09+.86*k)))**.64,.53*be(k*Fr)-k*.45-qr(X)*.21,k*2];for(const k of[-1,1]){const X=U(I,0),Z=U(G,0),st=U(I+.077,k),dt=U(G+.046,k);S.push(...X,...st,...Z,...Z,...st,...dt)}}M.setAttribute("position",new Yt(S,3)),M.computeVertexNormals();const B=new Yl(.5,1,4,12).toNonIndexed();function D(R,I,G,U){g(l,R,I+U*.46,G,.25,U*1.11,.25,6636594,0,0,.09);for(let k=0;k<10;k++){const X=k*2.4;g(M,R-U*.09,I+U,G,2.14,1.74,1.92,k%2?1344330:6991673,Ht()-.54,X)}Wi.push([R,G,.22])}for(let R=0;R<1100;R++){const I=Ht()*144-72,G=Ht()*144-72,U=qt(I,G),k=or(I,G);if(!(U<.55||!k&&G>17&&I>-15&&I<17&&G<48||vr.some(([,X,Z])=>ki(I-X,G-Z)<3)))if(k===2){if(Ht()<.72)continue;const X=1+Ht()*3;g(B,I,U+X*.43,G,.47,X*.59,.47,4228178);for(const Z of[-1,1]){const st=U+X*(.32+Ht()*.25);g(B,I+Z*.26,st,G,.24,.35,.23,3568964,0,0,Z*1.42),g(B,I+Z*.51,st+.29,G,.255,.42,.255,5345360)}}else k===1?D(I,U,G,4+Ht()*7):Ht()<.72&&A(I,U-.22,G,3+Ht()*9,k===3)}for(const[R,I,G]of[[-9,34,12],[-12,33,9],[-13,27,13],[-3,21,8],[-5,19,11],[10,35,11],[13,36,8],[6,33,6]])A(R,qt(R,I)-.3,I,G);for(let R=0;R<680;R++){const I=Ht()*6.28,G=.89+Ht()*.24,U=R<210?12+24*G*$n(I):Ht()*136-68,k=R<210?32*G*be(I):Ht()*136-68,X=qt(U,k);if(X<-1.1||k>21&&qr(U-wl(k))<2||ki(U+8,k-25)<6)continue;const Z=or(U,k),st=.15+Ht()**3*(Z===2?4:1.55),dt=Z===2?12149814:Z===3?12243933:Ht()<.5?6780025:8950154,J=Ht()*.4,E=Ht();vr.some(([,V,W])=>ki(U-V,k-W)<st+3)||(p(U,X,k,st,st*(Z===2?2:.78),st*.83,dt,J,E),st>1&&Wi.push([U,k,st*(Z===2?1.04:.84)]))}uv(h,g);for(let R=0;R<8;R++){const I=-1.65+.24*R,G=29+R*.99,U=qt(I,G);if(h(I,U+.47,G,.15,1.23,.15,7356710,0,0,.07*be(R)),R<7)for(const k of[.39,.81])h(I+.12,(U+qt(I+.24,G+.99))/2+k,G+.49,.12,.12,1.12,9851948,Math.atan(U-qt(I+.24,G+.99)),.24)}const z=ho(Array.from({length:7},(R,I)=>new kn(1).scale(.395,.22,.58).rotateX(-.34).translate(0,.18,.55).rotateY(I*Fr*2/7)));for(let R=0;R<22500;R++){const I=R<7800,G=I?Ht()*22-11:Ht()*124-62,U=I?28+Ht()*18:Ht()*116-58,k=qt(G,U),X=or(G,U);if(k<.42||X>=2||ki(G+8,U-25)<4)continue;if(U>21&&qr(G-wl(U))<1.25){Ht()<.09&&p(G,k,U,.09,.048,.075,11237702);continue}const Z=.12+Ht()*.38,st=[6447929,10262590,12225852,3428934][R%4];for(let dt=-1;dt<=1;dt++){const J=G+dt*.086;m([J-.025,k-.08,U],[J+dt*.16,k+Z*Ht()+.09,U-.06],[J+.025,k-.08,U],st)}if(Ht()<.055){const dt=[14979360,16772034,14235425,8936341][Math.floor(Ht()*4)];for(let J=0;J<3;J++){const E=G+Ht()*.45,V=Z+Ht()*.24;m([E-.018,k,U],[E,k+V,U+.12],[E+.018,k,U],4747299),g(z,E,k+V,U+.12,.083,.083,.083,dt,.4,J),g(c,E,k+V+.014,U+.12,.034,.032,.034,16758831)}}}for(let R=0;R<540;R++){const I=Ht()*44-10,G=Ht()*58-29,U=qt(I,G);if(U>-1.5)continue;const k=.18+Ht()**3*1.25;p(I,U,G,k,k*.82,k*.7,4614249,.1,Ht());for(let X=0;X<6;X++){const Z=I+Ht()*1.6-.8,st=.4+Ht()*1.6;m([Z-.09,U-.18,G],[Z+be(X)*.34,U+st,G+.1],[Z+.09,U-.18,G],X%2?3839828:8698434)}}for(let R=0;R<480;R++){const I=-30-Ht()*34,G=Ht()*87-32,U=qt(I,G);for(let k=0;k<7;k++){const X=k*2.4,Z=.35+Ht()*.76;g(c,I+be(X)*Z*.61,U+Z*.43,G+$n(X)*Z*.61,.27,.1,Z,k%2?1275460:6338606,-.64,X)}}const C=new ae;C.setAttribute("position",new Yt(d,3)),C.setAttribute("color",new Yt(x,3));function F(R,I=s){R.attributes.normal||R.computeVertexNormals();const G=new ee(R,I);G.castShadow=G.receiveShadow=!0,i.add(G)}F(C),fv(i,e);for(const R of r.values())F(ho(R))}const{sin:Mn,cos:ss,hypot:Vs,abs:Or,PI:ks}=Math,qn=i=>document.getElementById(i),gv={0:"Stone",8:"Earthworm",9:"Copper ore",10:"Iron ore",11:"Ammonite fossil",12:"Quartz crystal",13:"Fossil tooth"},xv=["Topsoil","Clay","Sandstone","Shale","Bedrock"];function _v(i,t,e,n,s,r,o){const a=t.position,c=new H;let l=[],u=!1,g=0,h=0,p=0,d=-10,x=null,f=!1;function m(ot,ut){return Vs(ot,ut)>68.7||qt(ot,ut)<.78||Or(ot+8)<4.05&&Or(ut-25)<4.79||ut>27&&ut<38&&Or(ot+1.65-.24*(ut-29))<.88||l.some(j=>Vs(j.x-ot,j.z-ut)<1.86)?!0:Wi.some(([j,Q,it])=>Or(ot-j)<it+.62&&Vs(ot-j,ut-Q)<it+.62)}const v=x_(qt,e.soil,m),y=(ot,ut)=>qt(ot,ut)-Se(ot,ut),_=!e.soil.caches,w=e.soil.caches??=[];if(_)for(const[ot,ut]of Object.entries(e.soil.edits).sort((j,Q)=>Q[1]-j[1])){if(ut<3.6)break;const j=ot%265*2/3-88,Q=Math.floor(ot/265)*2/3-88;w.some(it=>Vs(it.x-j,it.z-Q)<4.5)||w.push({x:j,z:Q})}const T=Gf();i.add(T.group);let A=null,M=0;function S(){w.some(ot=>Vs(ot.x-h,ot.z-p)<4.5)||w.push({x:h,z:p})}qn("treasure").onclick=()=>{!A||e.opened[A]||(e.loot(A,[[14,8],[18,1]]),n("8 gold coins · Trilobite fossil"),qn("treasure").hidden=!0)};function B(ot){A=null;let ut=6.4;for(let j=0;j<w.length;j++){const Q=w[j],it=Vs(a.x-Q.x,a.z-Q.z);it>=ut||Se(Q.x,Q.z)<3.57||(ut=it,A="cache"+j,T.group.position.set(Q.x,y(Q.x,Q.z)+.05,Q.z))}T.group.visible=!!A,T.update(Math.max(0,g-M),!!e.opened[A],A),M=g,qn("treasure").hidden=!ot||!A||!!e.opened[A]||!!x,qn("descend").hidden=!ot||!!x||Math.max(Se(a.x,a.z),Se(h,p))<5.7}const D=new ae().setAttribute("position",new De(new Float32Array(291),3)),z=new Xl(D,new Ca({color:16765047,transparent:!0,opacity:.89}));z.frustumCulled=!1,i.add(z);const C=new ye;i.add(C);function F(ot,ut,j,Q,it=0){const mt=new ee(ut,new Ce({color:j,side:Ne,roughness:.66}));return mt.position.set(0,Q,it),ot.add(mt),mt}F(C,new xe(.025,.023,.86,9),10643001,0),F(C,new xe(.042,.032,.137,10),4476506,-.385);const L=new Tf;L.moveTo(-.142,0),L.lineTo(-.129,-.188),L.quadraticCurveTo(-.104,-.271,0,-.319),L.quadraticCurveTo(.104,-.271,.129,-.188),L.lineTo(.142,0),L.closePath(),F(C,new Jl(L,{depth:.009,bevelSize:.005,bevelThickness:.006,bevelSegments:2}),10464690,-.433),F(C,new cn(.278,.027,.039),3688785,-.441);const R=new pr(new Ti(1,0),new Ce({color:9981996}),29);R.frustumCulled=!1,i.add(R);const I=new ve,G=new H,U=new Map;for(const ot of[0,8,9,10,11,12,13]){const ut=new ye;if(ot===11||ot===8){const j=[];for(let Q=0;Q<=48;Q++){const it=Q*.29,mt=.016+Q*.0041;j.push(ot===11?new H(ss(it)*mt,Mn(it)*mt,0):new H(Q*.009-.21,Mn(it*.64)*.052,0))}F(ut,new Pa(new jl(j),64,ot===11?.042:.026,9,!1),ot===11?16768150:16291201,0),ot===11&&F(ut,new xe(.223,.214,.063,28).rotateX(ks/2),8608055,0,-.041)}else if(ot===13)F(ut,new ti(.117,.338,10).rotateZ(ks),16772027,0),F(ut,new cn(.27,.081,.165),7754300,.161);else if(ot===12)for(let j=-1;j<=1;j++){const Q=F(ut,new kn(.116),10415871,0);Q.scale.y=2.13,Q.position.x=j*.09,Q.rotation.z=-j*.46}else if(F(ut,new Ra(.174),7431771,0),ot)for(let j=0;j<9;j++){const Q=F(ut,new Ti(.061),ot===9?16090934:10134717,.119*Mn(j*2),.128*ss(j*2));Q.position.x=.104*Mn(j*5)}i.add(ut),ut.visible=!1,U.set(ot,ut)}let k=null,X=3.05,Z=null;function st(ot=!1){if(!f||x)return;u||(u=!0);const ut=y(h,p);Se(h,p)>=3.6&&S();const{changed:j,fresh:Q,level:it}=v(h,p,ot);if(!j){et=null,n(ot?"Already filled":"Bedrock · move to widen the pit");return}if(Z=-ce(Math.atan2(a.y-y(h,p),X),.46,1.42),o(Z),G.set(h,ut,p),d=g,r.shadowMap.needsUpdate=!0,k=null,Q){const mt=Math.abs(Math.floor(h/3)*17+Math.floor(p/3)*5);if(it===2&&mt%3===0){k=0;for(let O=0;O<12;O++){const Et=O*2.4,yt=h+2.94*Mn(Et),Ct=p+2.94*ss(Et);if(!m(yt,Ct)&&Se(yt,Ct)<.16){s.burrow(yt,Ct),k=null,n("A rabbit bolted from its burrow!");break}}}else k=[0,8,mt%2?0:8,9,11,10,12,mt%2?9:11,13][Math.min(8,it)],n("+1 · "+gv[k])}Se(h,p)>=3.6&&S(),e.dug(k)}let dt=null;function J(){if(Se(a.x,a.z)<.32||x)return;if(dt&&Se(dt.x,dt.z)<.05&&dt.distanceTo(a)<13&&!m(dt.x,dt.z)){x={start:a.clone(),end:dt.clone(),at:g},o(-.48),W();return}const ot=Math.atan2(c.x,c.z);for(let ut=1;ut<=20;ut+=.45)for(let j=0;j<24;j++){const Q=ot+j*(j%2?1:-1)*ks/24,it=a.x+Mn(Q)*ut,mt=a.z+ss(Q)*ut;if(!m(it,mt)&&Se(it,mt)<.05){x={start:a.clone(),end:new H(it,y(it,mt)+1.72,mt),at:g},o(-.31),W();return}}n("Fill beneath your feet to climb up")}function E(){if(!x)return!1;const ot=ce((g-x.at)/1.3);return a.lerpVectors(x.start,x.end,on.smoothstep(ot,.45,1)),a.y=V(x.start.y,x.end.y,ot),ot>=1&&(x=null),!0}function V(ot,ut,j){const Q=Math.max(ot,ut)+.86;return ot+(Q-ot)*on.smoothstep(j,0,.55)-(Q-ut)*on.smoothstep(j,.78,1)}function W(){u=!1,et=null,Z=null}let et=null;const lt=qn("dig");lt.onpointerdown=ot=>{ot.button===0&&(lt.setPointerCapture(ot.pointerId),et=g+.58,st())},lt.onlostpointercapture=()=>et=null,lt.onclick=ot=>{ot.detail===0&&st()},qn("fill").onclick=()=>st(!0),qn("finish").onclick=W,qn("climb").onclick=J,addEventListener("keydown",ot=>{ot.repeat||(ot.code==="KeyF"&&!lt.hidden&&!document.body.classList.contains("below")&&(et=g+.58,st()),ot.code==="Escape"&&W())}),addEventListener("keyup",ot=>{ot.code==="KeyF"&&(et=null)}),addEventListener("blur",()=>et=null);function pt(ot,ut,j,Q){g=ot,l=j,t.getWorldDirection(c);const it=Math.atan2(c.x,-c.z);Z!==null&&Or(Z-t.rotation.x)>.015&&(Z=null),Z===null&&(X=ce(3.05+Math.min(0,t.rotation.x+.68)*3.88,.03,3.05)),h=a.x+Mn(it)*X,p=a.z-ss(it)*X,f=ut&&!x&&!m(h,p);const mt=Se(h,p),O=Se(a.x,a.z);if(!x&&ut&&O<.01&&!m(a.x,a.z)&&(dt=a.clone(),dt.y=qt(a.x,a.z)+1.72),!ut&&!x&&O<.08&&W(),et!==null&&g>=et&&(et=g+.36,f&&st()),B(ut),Q("dig",f,u?"Scoop":"Dig"),Q("fill",f&&mt>.02,"Fill in"),Q("climb",O>.32&&!x,"Climb out"),Q("finish",u,"Done"),qn("soil").hidden=!u,qn("soil").textContent=f?xv[mt<.61?0:mt<1.9?1:mt<3.3?2:mt<4.85?3:4]+" · "+mt.toFixed(1)+" m  /  6 m":"Aim at open ground",z.visible=u&&f,z.visible){const Ct=D.attributes.position;for(let ft=0;ft<=96;ft++){const N=h+.98*ss(ft*ks/48),b=p+.98*Mn(ft*ks/48);Ct.setXYZ(ft,N,y(N,b)+.065,b)}Ct.needsUpdate=!0}const Et=g-d,yt=Mn(ks*ce(Et/.42));if(C.visible=u,C.position.set(Math.min(.52,.341*t.aspect),-.445+yt*.08,-.608-yt*.142).applyQuaternion(t.quaternion).add(a),C.quaternion.copy(t.quaternion),C.rotateX(2.24-yt*.35),C.rotateZ(-.31),C.rotateY(.27),R.visible=Et<.83,R.visible){for(let Ct=0;Ct<R.count;Ct++){const ft=Ct*2.4,N=.418+Et*(.71+Ct%5*.41);I.position.copy(G),I.position.x+=N*Mn(ft),I.position.z+=N*ss(ft),I.position.y+=Et*(1.6+Ct%6*.45)-5.2*Et*Et,I.rotation.set(ft,Et*8,ft+Et*4),I.scale.setScalar((.032+.019*(Ct%4))*(1-Et/.83)),I.updateMatrix(),R.setMatrixAt(Ct,I.matrix)}R.instanceMatrix.needsUpdate=!0}for(const[Ct,ft]of U)ft.visible=Ct===k&&Et<1.55,ft.visible&&(ft.position.set(-.135,.092+.036*Mn(Et*4),-1.27).applyQuaternion(t.quaternion).add(a),ft.quaternion.copy(t.quaternion),ft.rotateY(.73*Mn(Et*5)),ft.scale.setScalar(Math.min(1,Et*7,(1.55-Et)*4)*.68));return u||!!x||f&&mt>.02}return{update:pt,move:E,reset(){W(),dt=null,x=null,d=-10},active:()=>u}}const rs=i=>document.getElementById(i),Sc=["Stones","Twigs","Acorns","Wildflowers","Rainbow trout","Yellow perch","Lake char","Moon carp","Earthworms","Copper ore","Iron ore","Ammonites","Quartz crystals","Fossil teeth","Gold coins","Glowstone","Violet geodes","Crown of the deep","Trilobites"],jo=[12172480,12878913,11494962,16741522],Oh="wildreach.pack.1";function vv(i,t,e){let n;try{n=JSON.parse(localStorage.getItem(Oh))}catch{}for(n?.items||(n={items:[10,5,0,0,0,0,0,0],taken:{},best:[0,0,0,0],sites:[]});n.items.length<Sc.length;)n.items.push(0);n.dig??={edits:{},found:{}},n.opened??={};function s(C,F){if(!n.opened[C]){for(const[L,R]of F)n.items[L]+=R;n.opened[C]=!0,o()}}let r=!0;function o(){try{localStorage.setItem(Oh,JSON.stringify(n))}catch{r=!1}a()}function a(){rs("packItems").innerHTML=Sc.map((C,F)=>(F===4?"<h3>Fish · personal best</h3>":F===8?"<h3>Excavation finds</h3>":F===14?"<h3>Treasure</h3>":"")+'<div class="packRow"><span>'+C+"</span><small>"+(n.best[F-4]?n.best[F-4]+" cm":"")+"</small><b>"+n.items[F]+"</b></div>").join(""),rs("saveStatus").textContent=r?"Saved in this browser":"Session only · storage unavailable",rs("total").textContent=n.items.reduce((C,F)=>C+F,0)}function c(C,F){n.items[C+4]++,n.best[C]=Math.max(F,n.best[C]),o(),e(Sc[C+4]+" · "+F+" cm")}function l(C,F){return n.items[0]<C||n.items[1]<F?(e("Need "+C+(C===1?" stone":" stones")+(F?" and "+F+" twigs":"")),!1):(n.items[0]-=C,n.items[1]-=F,!0)}function u(C){n.items[0]+=C.kind==="cairn"?C.stack:2}function g(C){n.sites=C.map(({x:F,y:L,z:R,kind:I,stack:G,lit:U})=>({x:F,y:L,z:R,kind:I,stack:G,lit:U})),o()}const h=[],p=new ve,d=new pr(new Ti(1,1),new Ce,5500);d.frustumCulled=!1,i.add(d);const x=new ee(new kn(.086),new an({color:16768121}));i.add(x);const f=new re().makeScale(0,0,0);let m=91245,v=0,y;const _=()=>(m=m*16807%2147483647)/2147483647;function w(C,F,L){const R=qt(C,F);if(R<.42||Math.abs(C+8)<4.1&&Math.abs(F-25)<5||Wi.some(([U,k,X])=>Math.hypot(C-U,F-k)<X+.44))return;const I={x:C,y:R,z:F,type:L,index:h.length,parts:[]};h.push(I);function G(U,k,X,Z,st,dt,J,E=0,V=0){p.position.set(C+U,R+k,F+X),p.scale.set(Z,st,dt),p.rotation.set(0,V,E,"YXZ"),p.updateMatrix(),d.setColorAt(v,new Lt(J)),I.parts.push([v++,p.matrix.clone()])}if(L===0)G(0,.107,0,.287,.162,.192,jo[0],.13),G(.162,.062,.133,.155,.103,.147,8616566);else if(L===1)for(let U=0;U<3;U++)G(0,.081+U*.028,U*.064,.487,.035,.035,U===1?8999989:jo[1],.08,U*.42);else if(L===2)for(let U=0;U<2;U++)G(U*.18,.12,0,.096,.143,.103,jo[2],.37),G(U*.18-.034,.203,0,.109,.068,.113,5519651,.37);else{G(0,.306,0,.024,.36,.024,4227368);for(let U=0;U<6;U++)G(.091*Math.cos(U*1.047),.624,.091*Math.sin(U*1.047),.093,.054,.083,jo[3]);G(0,.658,0,.074,.067,.079,16764466)}}for(const C of[[-2.6,39.4,0],[-3.66,37,1],[-5.2,34.1,2],[-1.75,35.7,3],[3,42,1]])w(...C);for(let C=0;C<1030;C++){const F=_()*6.283,L=Math.sqrt(_())*68,R=Math.sin(F)*L,I=Math.cos(F)*L,G=or(R,I),U=_();w(R,I,G===2?0:G===3?U<.62?0:1:Math.floor(U*4))}d.count=v;function T(C){const F=n.taken[C.index]>Date.now()||Se(C.x,C.z)>.05;if(C.missing!==F){C.missing=F;for(const[L,R]of C.parts)d.setMatrixAt(L,F?f:R);d.instanceMatrix.needsUpdate=!0}}h.forEach(T);let A=0;const M=["stones","twigs","acorn","wildflower"];function S(C){const F=[0,0,0,0];for(const L of C){if(L.missing)continue;const R=L.type<2?3:1;n.items[L.type]+=R,F[L.type]+=R,n.taken[L.index]=Date.now()+18e4,T(L)}F.some(Boolean)&&(e(F.map((L,R)=>L?"+"+L+" "+M[R]+(R===2&&L>1?"s":""):"").filter(Boolean).join(" · ")),o())}function B(C,F,L=!1){y=null;const R=[],I=t.position,G=Date.now();let U=3.65;const k=new H;t.getWorldDirection(k);for(const X of h){if(G>A&&X.missing&&T(X),X.missing||Math.abs(X.x-I.x)>Math.max(U,1.05))continue;const Z=X.x-I.x,st=X.z-I.z,dt=Math.hypot(Z,st);if(L&&X.type!==3&&dt<1.05&&Math.abs(I.y-1.72-X.y)<.65){R.push(X);continue}F&&dt<U&&(dt<1.3||Z*k.x+st*k.z>.49*dt)&&(y=X,U=dt)}if(R.length&&S(R),G>A&&(A=G+2e3),x.visible=!!y,y){const{x:X,y:Z,z:st,type:dt}=y;x.position.set(X,Z+(dt===3?.94:.64)+.061*Math.sin(C*3),st),x.rotation.y=C*2,x.scale.set(.69,1.34,.69),rs("gather").lastChild.textContent=dt===3?"Pick flower":"Pick up "+M[dt]}rs("gather").hidden=!y}rs("gather").onclick=()=>{y&&(S([y]),y=null,x.visible=!1,rs("gather").hidden=!0)},a();function D(C){C!==null&&n.items[C]++,h.forEach(T),o()}function z(){return n.items[8]?(n.items[8]--,o(),!0):!1}return{opened:n.opened,loot:s,dug:D,bait:z,soil:n.dig,items:n.items,update:B,catchFish:c,spend:l,reclaim:u,commit:g,initial:n.sites}}const{sin:Gi,cos:Jo,atan2:Bh,hypot:Mv}=Math;function Mr(i,t,e,n){return(.028+.045*n)*(Gi(i*2+e)+Gi(t*2.6+e*1.4)+.3*Gi(t*5+i*3-e))}const Tl=Array.from({length:8},()=>new H(0,0,-50));let yv=0;function ar(i,t,e){Tl[yv++%Tl.length].set(i,t,e)}function Sv(){const i=[],t=[];function e(s,r,o,a){i.push(...s,...r,...o);for(let c=0;c<3;c++)t.push(a,a,a)}for(const s of[-1,1]){const r=[s*.67,.36,0],o=[s*.36,-.048,0],a=[0,.55,0];for(const c of[-1,1]){const l=[0,.195,.235*c],u=[0,-.046,.135*c],g=[s*.32,.115,0];e(r,l,o,s===c?.95:.78),e(l,o,u,.66),e(a,g,[0,.11,.106*c],s>0?1:.72),e(g,o,r,.46)}}const n=new ae;return n.setAttribute("position",new Yt(i,3)),n.setAttribute("color",new Yt(t,3)),n.computeVertexNormals(),n}function bv(i,t){const e=document.querySelector("#toast"),n=[],s=[],r=Sv(),o=new Ti(.105,1),a=new Ce({color:5852231}),c=[16774874,16742750,16766049,8774399,16172529].map(M=>new Ce({color:M,vertexColors:!0,side:Ne}));let l=0,u=0,g=0,h;const p=t.position;function d(M){if(p.y<.12||M.y>.36)return null;const S=Bh(M.x,M.z),B=Gi(S),D=Jo(S),z=C=>qt(p.x+B*C,p.z+D*C)<-.55;for(let C=Math.max(2.4,p.y*1.45);C<=10;C+=.4){if(!z(C)||!z(C+.7))continue;const F=C+.7;if(Math.abs(Math.atan2(p.y,F)+Math.asin(M.y))>t.fov*.0085)return null;for(let L=.4;L<F;L+=.4)if(qt(p.x+B*L,p.z+D*L)>p.y*(1-L/F)-.09)return null;return F}return null}const x=new H;function f(){return d(t.getWorldDirection(x))!==null}function m(M){clearTimeout(h),e.textContent=M,h=setTimeout(()=>e.textContent="",2400)}function v(M,S,B=.49){if(p.y<.12||document.querySelector("#boat").hidden)return;t.updateMatrixWorld();const D=new Mm;D.setFromCamera(S||new bt,t);const z=D.ray.direction,C=Bh(z.x,z.z),F=Gi(C),L=Jo(C);let R=S&&z.y<0?-p.y/z.y*Mv(z.x,z.z):Math.max(2.4,p.y*1.45);if(S&&(z.y>=0||R>12)||S&&!(k=>qt(p.x+F*k,p.z+L*k)<-.55)(R)||!S&&(R=d(z),R===null))return;const G=p.x+F*R,U=p.z+L*R;if(M==="boat"){const k=new ee(r,c[g++%c.length]);k.position.set(G,0,U),k.rotation.order="YXZ",k.rotation.y=C,i.add(k),n.push({boat:k,dx:F,dz:L,born:l}),n.length>16&&i.remove(n.shift().boat),ar(G,U,l),m("Paper boat launched")}else{const k=new ee(o,a);k.scale.y=.39,k.position.copy(p),k.position.y-=.15;const X=10+B*9,Z=R/X;s.push({stone:k,dx:F,dz:L,speed:X,vy:4.9*Z-k.position.y/Z,count:0}),i.add(k),s.length>5&&i.remove(s.shift().stone)}}document.querySelector("#boat").onclick=()=>v("boat");const y=document.querySelector("#skip");let _=null;function w(M){_||y.hidden||!f()||(_={id:M,at:performance.now()})}function T(M,S=!1){if(_?.id!==M)return;const B=performance.now()-_.at;_=null,y.style.background="",S||v("stone",null,B<210?.49:ce(B/1200))}y.onpointerdown=M=>{y.setPointerCapture(M.pointerId),w(M.pointerId)},y.onpointerup=M=>T(M.pointerId),y.onlostpointercapture=M=>T(M.pointerId,!0),y.onclick=M=>{M.detail===0&&v("stone")},addEventListener("blur",()=>{_&&T(_.id,!0)}),addEventListener("keyup",M=>{M.code==="KeyK"&&T("keyboard")}),addEventListener("keydown",M=>{M.repeat||(M.code==="KeyB"&&v("boat"),M.code==="KeyK"&&w("keyboard"))});function A(M,S,B){if(l=M,u=B,_){const D=ce((performance.now()-_.at)/1200)*100;y.style.background="linear-gradient(90deg,#99702b "+D+"%,#102433ee "+D+"%)"}for(const{boat:D,dx:z,dz:C,born:F}of n){const L=D.position,R=l-F,I=.82*Math.exp(-R*.51)+.12,G=L.x+S*(z*I+u*.24+.08*Gi(l*.51+L.z)),U=L.z+S*(C*I-u*.21+.07*Jo(l*.72+L.x));qt(G,U)<-.34&&(L.x=G,L.z=U),L.y=Mr(L.x,L.z,l,u)+.022,D.rotation.y+=S*(.08*Gi(l*.79+F)+.032),D.rotation.x=.095*Gi(l*1.7+L.z),D.rotation.z=.11*Jo(l*1.8+L.x)}for(let D=s.length-1;D>=0;D--){const z=s[D],C=z.stone.position;let F=!1;const L=Math.ceil(S/.012);for(let R=0;R<L&&!F;R++){const I=S/L;C.x+=z.dx*z.speed*I,C.z+=z.dz*z.speed*I,C.y+=z.vy*I-4.9*I*I,z.vy-=9.8*I,z.stone.rotation.z+=I*13;const G=Mr(C.x,C.z,l,u);if(qt(C.x,C.z)>C.y){F=!0;break}C.y<=G&&z.vy<0&&(ar(C.x,C.z,l),z.count++,C.y=G+.036,z.speed*=.855,z.vy=2.95*Math.pow(.8,z.count-1),F=z.speed<5.3,m(z.count+(z.count===1?" skip":" skips")+(F?" · sunk":"")))}F&&(i.remove(z.stone),s.splice(D,1))}}return{update:A,available:f,message:m,tap:(M,S)=>v("boat",new bt(M/innerWidth*2-1,1-S/innerHeight*2))}}const{sin:ui,cos:os,PI:Ko,hypot:bc}=Math,Gs=i=>document.getElementById(i);function Ev(i,t,e,n,s){const r=t.position,o=new ye;i.add(o),o.position.set(12,0,24);const a=11892031,c=7157277,l=1532772;function u(U,k,X,Z,st,dt,J,E=0,V=o){const W=new ee(new cn(Z,st,dt),new Ce({color:J}));return W.position.set(U,k,X),W.rotation.y=E,V.add(W),W}const g=[.568,.718,.771,.664,.385,.026];for(let U=0;U<5;U++){const k=1.4-U*.7,X=g[U],Z=g[U+1],st=new ae;st.setAttribute("position",new Yt([-X,.094,k+.35,X,.094,k+.35,-Z,.094,k-.35,Z,.094,k-.35],3)),st.setIndex([0,1,2,2,1,3]),st.computeVertexNormals(),o.add(new ee(st,new Ce({color:U%2?a:c,side:Ne})));for(const dt of[-1,1]){const J=dt*Math.atan2(X-Z,.7),E=bc(X-Z,.7)+.052;u(dt*(X+Z)/2,.115,k,.083,.526,E,l,J),u(dt*(X+Z)/2,.396,k,.115,.076,E,a,J)}}u(0,.127,1.75,1.21,.51,.098,l);for(const U of[-.89,.466,1.26])u(0,.342,U,U<0?1.18:1.382,.078,.299,a);const h=[-1,1].map(U=>{const k=new ye;return o.add(k),k.position.set(.74*U,.428,-.22),u(.276*U,0,0,1.97,.062,.061,c,0,k),u(1.135*U,0,0,.603,.063,.202,a,0,k),k}),p=new ye;i.add(p);for(const U of[1,-1]){const k=new ee(new Ue(.122,14,10,0,Ko*2,U>0?0:Ko/2,Ko/2),new an({color:U>0?16729125:16774076}));p.add(k)}const d=new ee(new xe(.01,.03,1,9),new Ce({color:9459499})),x=new Xl(new ae().setFromPoints([new H,new H,new H]),new Ca({color:16776669,transparent:!0,opacity:.75}));x.frustumCulled=!1,i.add(d,x);let f=!1,m=null,v=0,y=0,_=0,w=0,T=0,A=0,M=null;const S=new H,B=new H,D=new H(0,1,0);function z(U,k){return qt(U,k)<-.94&&qt(U+1.34,k)<-.38&&qt(U-1.34,k)<-.38&&qt(U,k+1.52)<-.38&&qt(U,k-1.52)<-.38}function C(U){t.getWorldDirection(S),S.y=0,S.normalize();for(let k=U;k<14;k+=.45){const X=r.x+S.x*k,Z=r.z+S.z*k;if(z(X,Z))return new H(X,0,Z)}}function F(){m=null,p.visible=x.visible=d.visible=!1,Gs("bite").hidden=!0}F();function L(){F(),f=!1}Gs("row").onclick=()=>{if(F(),f){const U=o.position;let k=null;for(let X=0;X<28;X++){const Z=T+X*Ko/14,st=U.x+2.45*ui(Z),dt=U.z-2.45*os(Z);(!k||qt(st,dt)>qt(k.x,k.z))&&(k={x:st,z:dt})}qt(k.x,k.z)<-.6&&(k.x=U.x+os(T)*1.43,k.z=U.z+ui(T)*1.43),r.set(k.x,Math.max(.49,qt(k.x,k.z)+1.72),k.z),f=!1,s(-.15);return}M&&(T=Math.atan2(S.x,-S.z),z(r.x,r.z)?o.position.set(r.x,0,r.z):o.position.copy(M),f=!0,s(-.265),n("Move to row · Drag to steer"))};function R(U,k,X,Z){const st=o.position;T=X;const dt=Z*(m?0:3.62)/Math.max(1,bc(U,k)),J=st.x+(ui(X)*U+os(X)*k)*dt,E=st.z+(ui(X)*k-os(X)*U)*dt;if(z(J,E)?(st.x=J,st.z=E):z(J,st.z)?st.x=J:z(st.x,E)&&(st.z=E),(U||k)&&!m){const V=A;A+=Z*4.55,Math.floor(V/6.28)!==Math.floor(A/6.28)&&ar(st.x,st.z,v)}r.set(st.x-ui(X)*.45,1.238+o.position.y,st.z+os(X)*.45)}function I(){if(m){if(v>=m.bite&&v<m.bite+2.55){const Z=(_<6||_>18)&&Math.random()<.72?3:w===2||w===3?2:Math.random()<.48?0:1;e.catchFish(Z,Math.round([26,13,32,38][Z]+Math.random()*32))}else n("Line reeled in");F();return}const U=C(f?5:3.6);if(!U)return;const k=e.bait();m={p:U,bait:k,bite:v+(k?1:2.1)+Math.random()*(k?1:2.8),origin:r.clone()},ar(U.x,U.z,v),s(-Math.atan2(r.y,bc(U.x-r.x,U.z-r.z))+.068)}Gs("fish").onclick=I;function G(U,k,X,Z,st,dt){v=U,y=k,_=X,w=Z;const J=o.position;if(J.y=Mr(J.x,J.z,U,y),o.rotation.set(.031*ui(U*1.8),-T,.05*os(U*1.77),"YXZ"),h.forEach((E,V)=>{const W=V?1:-1;E.rotation.set(0,W*.59*ui(A),W*(-.31+.221*os(A)),"YXZ")}),M=st?C(2.4):null,m&&(m.origin.distanceTo(r)>1.7||r.y<.12)&&F(),m){const E=U>=m.bite,V=p.position.copy(m.p);V.y=Mr(V.x,V.z,U,y)+(E?.09*ui(U*21):.057),x.visible=p.visible=d.visible=!0,t.getWorldDirection(S),B.crossVectors(S,D).normalize();const W=r.clone().addScaledVector(B,.241).addScaledVector(S,.33);W.y-=.24;const et=r.clone().addScaledVector(S,1.42).addScaledVector(B,.456);et.y+=.236+.08*ui(U*(E?16:3));const lt=et.clone().sub(W);d.position.lerpVectors(W,et,.5),d.scale.y=lt.length(),d.quaternion.setFromUnitVectors(D,lt.normalize());const pt=x.geometry.attributes.position;pt.setXYZ(0,et.x,et.y,et.z),pt.setXYZ(1,(et.x+V.x)*.5,(et.y+V.y)*.5-.16,(et.z+V.z)*.5),pt.setXYZ(2,V.x,V.y,V.z),pt.needsUpdate=!0,Gs("bite").hidden=!1,Gs("bite").textContent=E?"Bite! Reel in now":"Watching the float…",E&&!m.splash&&(m.splash=!0,ar(V.x,V.z,U)),U>m.bite+2.55&&(F(),n("It got away"))}dt("row",!m&&(f||M),f?"Get out":"Rowboat"),dt("fish",m||f&&C(5)||st&&C(3.6),m?"Reel in":"Fish"),Gs("fish").classList.toggle("strike",!!m&&U>=m.bite)}return{move:R,update:G,reset:L,aboard:()=>f,hull:()=>f?o.position:null,fishing:()=>!!m}}function wv(i,t){const e=new ye;e.position.set(.071,2.363,-1.97),i.add(e);const n=7356452,s=14789450,r=[],o=(f,m,v,y,_,w)=>{const T=new Ce({color:v,roughness:.49,metalness:v===s?.41:.032,emissive:new Lt(v).multiplyScalar(.21)}),A=new ee(m,T);return A.position.set(y,_,w),f.add(A),A};function a(f,m,v,y,_,w,T){o(e,new cn(y,_,w),T,f,m,v)}a(0,0,-.159,1.173,1.132,.05,1060664);for(const f of[-1,0,1])a(0,.54*f,0,1.246,.048,.37,n),a(0,.54*f,.19,1.232,.012,.009,s);for(const f of[-1,1])a(f*.578,0,0,.061,1.13,.372,n),a(f*.578,0,.188,.015,1.12,.016,s),a(f*.18,0,-.044,.016,1.073,.229,4335899);const c=[[11,"Ammonite","A coiled shell from the sandstone layer."],[13,"Fossil tooth","A sharp tooth unearthed at bedrock."],[18,"Trilobite","An armoured fossil from a buried chest."],[15,"Glowstone","A luminous crystal from the first chamber."],[16,"Violet geode","Found deep in the violet grotto."],[17,"Crown of the deep","Recovered from the Amber Vault."]];for(let f=0;f<6;f++){const m=(f%3-1)*.364,v=f<3?.26:-.28,y=new ye;if(y.position.set(m,v,.025),e.add(y),r.push(y),a(m,v-.17,.02,.291,.064,.253,4532507),a(m,v-.172,.155,.159,.04,.008,s),f===0){const _=[];for(let w=0;w<=63;w++){const T=w*.247,A=.01+w*.0019;_.push(new H(A*Math.cos(T),A*Math.sin(T),.039))}o(y,new xe(.144,.138,.045,30),10844238,0,0,0).rotation.x=Math.PI/2,o(y,new Pa(new jl(_),90,.019,8,!1),16770476,0,0,0)}else if(f===1){o(y,new ti(.095,.236,12),16771516,0,-.007,0).rotation.z=3.33;for(const _ of[-1,1])o(y,new Ue(.07,12,8),11958867,_*.061,.121,0).scale.y=.69}else if(f===2){for(let _=0;_<11;_++)o(y,new Ue(1,12,7),_%2?13142087:14923127,0,.132-.025*_,0).scale.set(.12-.0023*(_-4)**2,.022,.054);o(y,new Ue(1,14,8),9000242,0,.014,.05).scale.set(.033,.143,.026)}else if(f===5){o(y,new xe(.128,.115,.082,18),s,0,-.076,0);for(let _=0;_<8;_++){const w=.111*Math.sin(_*Math.PI/4),T=.111*Math.cos(_*Math.PI/4);o(y,new ti(.053,.15,6),s,w,.034,T),o(y,new kn(.024),_%2?16731430:2485497,w,.113,T)}}else for(let _=-1;_<=1;_++){const w=o(y,new kn(.067),f===3?4915194:12276735,_*.065,_?-.018:.032,0);w.scale.y=_?1.86:2.51,w.rotation.z=-_*.31}}const l=o(e,new cn(1.1,1.06,.009),11529727,0,0,.176);l.material.transparent=!0,l.material.opacity=.088,l.material.depthWrite=!1;const u=f=>document.getElementById(f),g=new sn(49,1,.02,3);let h=!1;function p(f){h=f,document.body.classList.toggle("inspecting",f),u("exhibit").hidden=!f,f&&(u("catalogue").innerHTML=c.map(([m,v,y])=>'<div class="'+(t.items[m]?"owned":"")+'"><b>'+v+"</b><span>"+y+"</span></div>").join(""),u("tally").textContent=r.filter((m,v)=>t.items[c[v][0]]).length+" / 6")}u("cabinet").onclick=()=>p(!0),u("backRoom").onclick=()=>p(!1),addEventListener("keydown",f=>{f.code==="Escape"&&p(!1)});function d(){r.forEach((f,m)=>f.visible=t.items[c[m][0]]>0)}function x(f,m){const v=innerWidth/innerHeight,y=innerWidth<740&&innerHeight>innerWidth,_=y?Math.max(2.62,1.62/v):Math.max(1.79,2.69/v);g.aspect=v,g.updateProjectionMatrix();const w=e.getWorldPosition(new H);g.position.copy(w),g.position.z+=1.51,g.fov=2*Math.atan(_/3.02)*180/Math.PI,g.updateProjectionMatrix();const T=g.projectionMatrix.elements;T[8]=y?0:.302,T[9]=y?-.352:0,f.render(m,g)}return{update:d,render:x,active:()=>h}}const Br=new H;function yn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Br.copy(t),Br[n]=0,Br.normalize();const l=.5*o/(o+a),u=1-Br.angleTo(i)/c;return Math.sign(Br[e])===1?u*l:a/(o+a)+l+l*(1-u)}class eu extends cn{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new H,l=new H,u=new H(t,e,n).divideScalar(2).subScalar(r),g=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,d=g.length/6,x=new H,f=.5/o;for(let m=0,v=0;m<g.length;m+=3,v+=2)switch(c.fromArray(g,m),l.copy(c),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),g[m+0]=u.x*Math.sign(c.x)+l.x*r,g[m+1]=u.y*Math.sign(c.y)+l.y*r,g[m+2]=u.z*Math.sign(c.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/d)){case 0:x.set(1,0,0),p[v+0]=yn(x,l,"z","y",r,n),p[v+1]=1-yn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-yn(x,l,"z","y",r,n),p[v+1]=1-yn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-yn(x,l,"x","z",r,t),p[v+1]=yn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[v+0]=1-yn(x,l,"x","z",r,t),p[v+1]=1-yn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[v+0]=1-yn(x,l,"x","y",r,t),p[v+1]=1-yn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=yn(x,l,"x","y",r,t),p[v+1]=1-yn(x,l,"y","x",r,e);break}}static fromJSON(t){return new eu(t.width,t.height,t.depth,t.segments,t.radius)}}const{abs:ln,sin:In,cos:Hs,PI:hi,hypot:zh}=Math;function Tv(i,t,e,n,s){const r=new ye,o=t.position;r.position.set(-8,1.95,25),i.add(r);const a=8866860,c=4991262,l=16771257,u=1532776,g=11814693,h=12683577,p=new Ce({vertexColors:!0,roughness:.85}),d=[];function x(E,V,W,et,lt,pt=0,ot=0,ut=0){E.index&&(E=E.toNonIndexed()),E.deleteAttribute("uv"),E.rotateX(pt).rotateY(ot).rotateZ(ut).translate(W,et,lt);const j=new Float32Array(E.attributes.position.count*3),Q=new Lt(V);for(let it=0;it<j.length;it+=3)Q.toArray(j,it);E.setAttribute("color",new De(j,3)),d.push(E)}function f(E,V,W,et,lt,pt,ot,ut=0){x(ut?new eu(et,lt,pt,2,ut):new cn(et,lt,pt),ot,E,V,W)}function m(E){const V=new ee(ho(d),p);d.length=0,V.receiveShadow=V.castShadow=!0,E.add(V)}function v(E,V,W,et,lt,pt=r){const ot=new ee(E,V);return ot.position.set(W,et,lt),pt.add(ot),ot}f(0,.115,0,5.8,.26,4.74,c);for(let E=0;E<21;E++)f(0,.283,(E-10)*.219,5.59,.099,.215,new Lt(11825475).multiplyScalar(.81+.19*In(E*2.1))),f(0,3.119,(E-10)*.219,5.59,.14,.214,a);for(let E=-2;E<=2;E++)f(E*1.25,2.99,0,.154,.194,4.62,c);for(const E of[-1,1]){f(0,.49,2.18*E,5.58,.31,.07,a),f(E*2.72,.49,0,.085,.31,4.48,a),f(E*2.7,1.65,-2.12,.164,2.85,.174,c);for(const V of[-1.13,1.13])f(E*2.701,.949,V,.28,.113,1.49,a),f(E*2.701,2.504,V,.24,.111,1.49,c)}f(.02,.345,.19,2.41,.025,2.32,g),f(.02,.36,.19,2.23,.008,2.15,l),f(.02,.369,.19,2.14,.012,2.05,u);for(let E=-1;E<=1;E++)for(let V=-1;V<=1;V++)for(const[W,et]of[[.403,l],[.317,g],[.164,h]])x(new cn(W,.005,W),et,V*.675,.381-W*.014,E*.64+.19,0,hi/4);f(-1.92,.604,-1.021,1.42,.27,2.15,c,.039),f(-1.92,1.033,-2.03,1.48,1.04,.128,a,.043),f(-1.92,.805,-1.02,1.41,.245,2.03,l,.09);for(const E of[-1,1])f(-1.92+.327*E,1.016,-1.663,.616,.207,.472,16773069,.092),f(-1.92+.606*E,.474,-.055,.119,.32,.12,c);f(-1.92,.895,-.663,1.47,.246,1.461,u,.089);for(let E=0;E<3;E++)f(-1.92,1.022,-.18-E*.083,1.33,.011,.044,E===1?g:l);f(-.858,.643,-1.868,.58,.63,.583,a,.03),f(-.858,.959,-1.868,.65,.064,.642,c);for(const E of[.52,.796])f(-.858,E,-1.562,.5,.224,.054,11495738),f(-.858,E,-1.512,.074,.057,.065,h);for(const E of[-.455,.598])f(E,1.05,-1.98,.07,1.46,.401,c);for(let E=0;E<4;E++)if(f(.07,.38+.452*E,-1.98,1.09,.072,.438,a),E<3)for(let V=0;V<8;V++){const W=.254+.116*Math.abs(In(V*7+E));f(-.345+.117*V,.416+E*.452+W*.5,-1.965,.103,W,.293,[g,c,u,4746565,h][(V+E*3)%5]),f(-.345+.117*V,.476+E*.452,-1.813,.095,.012,.013,h)}f(-1.43,2.169,-2.157,1.892,.911,.083,c),f(-1.43,2.169,-2.106,1.748,.796,.022,6920612),x(new xe(.15,.15,.03,24),16760393,-1.88,2.367,-2.078,hi/2);for(let E=0;E<3;E++)x(new ti(.44,.51+.18*In(E*2),4),[3630179,2377547,4289908][E],-1.92+E*.49,1.995,-2.054+E*.019,0,hi/4);f(-1.43,1.835,-2.008,1.77,.126,.07,2638403),f(1.32,1.097,1.797,2.065,.126,.735,a,.037);for(const E of[.438,2.204])for(const V of[1.54,2.041])f(E,.71,V,.091,.766,.096,c);f(1.26,.797,.979,.55,.123,.53,u,.047);for(const E of[1.042,1.478])f(E,.92,.762,.068,1.15,.071,c),f(E,.557,1.17,.064,.459,.06,a);f(1.26,1.379,.769,.549,.227,.092,a,.018);for(const E of[1.095,1.396])f(E,1.19,1.715,.293,.048,.337,l);x(new xe(.139,.091,.229,12),g,2.001,1.274,1.842);for(let E=0;E<9;E++)x(new Ue(1,8,6).scale(.071,.21,.039),E%2?4882751:7509826,2.001+.1*In(E*2.4),1.499,1.842+.1*Hs(E*2.4),.75,E*2.4);f(1.699,.429,-1.728,1.884,.182,.947,5851206,.031),f(1.699,1.04,-2.128,1.73,1.165,.136,2693656);for(let E=0;E<6;E++)for(const V of[-1,1])f(1.7+V*.714,.613+E*.183,-1.871,.365,.179,.612,E%2?9730153:8482142,.024);f(1.699,1.505,-1.873,1.213,.249,.613,11835e3,.03),f(1.699,1.671,-1.864,1.912,.138,.757,c,.026),f(1.699,2.397,-1.97,1.366,1.29,.432,12227191);for(let E=0;E<3;E++)x(new xe(.09,.09,.816,9),c,1.7,.614+E*.052,-1.641,0,0,hi/2+E*.131);for(const E of[-.858,1.137,2.199])x(new xe(.079,.082,.213,12),l,E,E<0?1.101:1.851,-1.613);x(new xe(.018,.018,.335,8),c,0,2.834,.014),x(new xe(.097,.326,.188,28),h,0,2.673,.014),m(r);const y=new an({color:12380927,transparent:!0,opacity:.09,depthWrite:!1,side:Ne});for(const E of[-2.862,2.862])for(const V of[-1.13,1.13])v(new ei(1.17,1.47),y,E,1.71,V).rotation.y=hi/2;v(new ei(1.814,1.49),y,1.12,1.8,2.376);const _=new ye;_.position.set(-1.882,0,2.354),r.add(_);for(let E=0;E<8;E++)f(.079+E*.158,1.39,0,.157,2.154,.103,E%2?u:2120027);for(const E of[-1,1]){for(const[V,W,et]of[[.275,c,.063],[.211,h,.083]])x(new xe(V,V,.034,32),W,.632,1.895,et*E,hi/2);x(new Ue(.067,12,9),h,1.067,1.284,.113*E),f(.634,.642,E*.056,1.25,.099,.052,c)}m(_);const w=new sr(16760680,0,5.1,1.56),T=new sr(16738852,0,3.4,1.43);w.position.set(.06,2.38,.05),T.position.set(1.71,.939,-1.351),r.add(w,T);const A=new an({color:16768896});v(new Ue(.12,18,12),A,0,2.54,.014);for(const E of[-.858,1.137,2.199])v(new Ue(.042,8,6),A,E,E<0?1.245:1.993,-1.613).scale.y=1.7;const M=Array.from({length:9},(E,V)=>v(new ti(.122,1,10),new an({color:[16736801,16756272,16768102][V%3]}),1.34+V*.091,.859,-1.68+.061*In(V))),S=new ye;r.add(S),x(new xe(.069,.11,.222,16),3171973,.584,1.274,1.82),x(new xe(.184,.091,.096,18),11758642,1.69,1.207,1.835),m(S);const B=[],D=[];for(let E=0;E<7;E++){const V=E*2.4,W=.236+.056*In(E*3.42),et=.185+.333*Hs(V),lt=new ye;S.add(lt),x(new xe(.006,.007,W,5),3695406,0,W/2,0);for(let ot=0;ot<6;ot++)x(new Ue(.032,6,5),[16737140,l,15896614][E%3],.035*Hs(ot*hi/3),W,.035*In(ot*hi/3));x(new Ue(.028,6,5),h,0,W+.02,0),m(lt),lt.position.set(.584,1.359,1.82),lt.rotation.set(et,V,0,"YXZ"),B.push(lt);const pt=new ye;S.add(pt),x(new Ue(1,9,6).scale(.039,.054,.038),12679489,0,0,0),x(new Ue(1,9,6).scale(.042,.027,.042),c,0,.034,0),m(pt),pt.position.set(1.69+.102*In(V),1.283+.009*E,1.835+.085*Hs(V)),pt.rotation.z=E,D.push(pt)}const z=wv(r,s);let C=!1,F=!0,L=!0;const R=E=>document.getElementById(E),I=()=>Math.abs(o.x+8)<2.95&&Math.abs(o.z-25)<2.41,G=()=>zh(o.x+9.25,o.z-27.35)<2.71&&o.x>-11.04,U=()=>o.z>25.91&&o.z<27.75&&ln(o.x+9.25)<.89;function k(){!G()||C&&U()||(C=!C)}R("door").onclick=k,R("lamp").onclick=()=>F=!F,R("hearth").onclick=()=>L=!L,R("sleep").onclick=()=>{n(),e("Morning · 07:00")},addEventListener("keydown",E=>{!z.active()&&!E.repeat&&E.code==="KeyE"&&k()});function X(E){const V=I(),W=G();return E("door",W&&(!C||!U()),C?"Close door":"Open door"),E("cabinet",V,"Cabinet"),E("lamp",V,F?"Lights off":"Lights on"),E("hearth",V&&o.x>-7.85&&o.z<25.67,L?"Put out":"Light hearth"),E("sleep",V&&o.x<-8.57&&o.z<26.03&&!G(),"Sleep"),V||W}function Z(E,V){z.update();for(let W=0;W<7;W++)B[W].visible=W<s.items[3],D[W].visible=W<s.items[2];_.rotation.y=on.damp(_.rotation.y,C?hi/2:0,12,V),w.intensity=F?5.7:0,A.color.set(F?16768902:6443072),T.intensity=L?2+.39*In(E*13)+.21*Hs(18*E):0;for(const[W,et]of M.entries())et.visible=L,et.scale.y=.351+.119*In(13*E+W)+.087*Hs(17*E+W*4),et.position.y=.676+et.scale.y/2,et.rotation.z=.2*In(E*9+W)}function st(E,V){return ln(E)>3.42||ln(V)>3.68?!1:ln(E)<3.19&&ln(V)<2.633&&(ln(E)>2.51||V<-1.98||V>1.966&&(ln(E+1.25)>.423||_.rotation.y<1.275)||V<.274&&E<-.99||V<-1.341&&E<.65||V<-1.047&&E>.539||E>.036&&V>1.181||E>.765&&E<1.765&&V>.48||_.rotation.y>.25&&V>.943&&ln(E+1.88)<.217)?!0:ln(ln(E+1.25)-.932)<.25&&ln(V-3.193)<.25}function dt(E,V){let W=o.x+8,et=o.z-25;const lt=Math.max(1,Math.ceil(zh(E-o.x,V-o.z)/.09)),pt=(E-o.x)/lt,ot=(V-o.z)/lt;for(let ut=0;ut<lt;ut++)st(W+pt,et)||(W+=pt),st(W,et+ot)||(et+=ot);return[W-8,et+25]}function J(E,V,W){return ln(E+8)<2.95&&ln(V-25)<2.41?2.29:ln(E+9.25)<1.14&&V>=27.41&&V<28.76?1.95+(V<28.22?.33:V<28.49?.25:.128):W}return{exhibit:z,inside:I,near:G,context:X,update:Z,resolve:dt,floor:J,burning:()=>L}}const{sin:dn,cos:Yn,hypot:Qo,abs:Ws,atan2:ta}=Math,as=i=>document.getElementById(i);function Av(i,t,e,n,s,r,o,a){const c=t.position,l=new H,u=[],g=[],h=new Ti(1,2),p=new xe(.074,.085,.91,9),d=new Ue(1,12,12),x=d.attributes.position;for(let J=0;J<x.count;J++){const E=x.getY(J),V=(1-E)*.71;x.setXYZ(J,x.getX(J)*V+.25*E*E,E,x.getZ(J)*V)}const f=new Map;function m(J,E,V,W,et,lt,pt=1,ot=1,ut=1,j=!1){f.has(V)||f.set(V,j?new an({color:V}):new Ce({color:V}));const Q=new ee(E,f.get(V));return Q.position.set(W,et,lt),Q.scale.set(pt,ot,ut),J.add(Q),Q}const v=new sr(16751164,0,10,1.65);i.add(v);let y=!1,_=null,w=null,T=0,A=0,M=0;function S(J,E,V){return Qo(J,E)>68||Ws(J+8)<3.35+V&&Ws(E-25)<3.97+V||E>28&&E<37&&Ws(J+1.65-.24*(E-29))<.29+V?!1:!Wi.some(([W,et,lt])=>Ws(W-J)<lt+V&&Qo(W-J,et-E)<lt+V)}function B(){const J=ta(l.x,l.z);for(const E of[3.6,3.1,4.2,2.6,4.8]){const V=c.x+dn(J)*E,W=c.z+Yn(J)*E,et=qt(V,W);if(Se(V,W)>.01||et<.52||Ws(ta(et-c.y+.35,E)-Math.asin(l.y))>.56||!S(V,W,.88)||u.some(pt=>Qo(V-pt.x,W-pt.z)<1.82))continue;let lt=0;for(let pt=0;pt<8;pt++)lt=Math.max(lt,Ws(qt(V+.67*Yn(pt*.785),W+.67*dn(pt*.785))-et));if(lt<.216)return{x:V,y:et,z:W}}}function D(J){if(!w)return;const E={...w,kind:J,group:new ye,stack:0,top:-.063,lit:!1};return E.group.position.set(E.x,E.y,E.z),i.add(E.group),u.push(E),y||n(),u.length>20&&z(u[0]),Ph(u),E}function z(J){r.reclaim(J),i.remove(J.group),u.splice(u.indexOf(J),1),Ph(u)}function C(){if(_&&(_.kind==="fire"||_.stack===8)){z(_);return}if(!y&&!r.spend(1,0))return;const J=_||D("cairn");if(!J)return;const E=J.stack++,V=.55-.052*E,W=.149-.009*E,et=[6643803,11441795,7108983,11510931,8873816,12500658,5662580,14396534][E];m(J.group,h,et,.03*dn(E*4),J.top+W,0,V,W,V*.76).rotation.set(.045*dn(E),E*1.26,.05*Yn(E)),J.top+=W*1.93,y||e.message(J.stack===8?"Cairn complete":J.stack+" / 8 stones")}function F(){if(!y&&!_&&!r.spend(2,3))return;const J=_||D("fire");if(J){if(!J.flames){for(let E=0;E<12;E++){const V=E*Math.PI/6,W=.612*dn(V),et=.612*Yn(V);m(J.group,h,E%2?6445908:9668987,W,qt(J.x+W,J.z+et)-J.y+.06,et,.21,.158,.19).rotation.y=V}for(let E=0;E<6;E++)m(J.group,p,E%2?4662554:6634276,0,.134+E*.046,0).rotation.set(Math.PI*.5,E*1.96,.14,"YXZ");J.flames=new ye,J.group.add(J.flames);for(let E=0;E<17;E++){const V=m(J.flames,d,[16731664,16755738,16771963][E%3],0,0,0,1,1,1,!0);V.material.transparent=!0,V.material.depthWrite=!1,V.material.opacity=.79,V.renderOrder=3+E%3}}J.lit=!J.lit,y||e.message(J.lit?"Campfire lit":"Fire out")}}function L(){let J=1/0;v.intensity=0;for(const E of u){if(!E.flames||(E.lit&&(A===2||A===3)&&(E.lit=!1,r.commit(u),e.message("Rain put out the fire")),E.flames.visible=E.lit,!E.lit))continue;const V=c.distanceTo(E.group.position);V<J&&(v.position.set(E.x,E.y+.93,E.z),J=V,v.intensity=7+.85*dn(T*15)+.67*Yn(T*23)),E.flames.children.forEach((W,et)=>{const lt=(T*(.7+.14*Yn(et))+et*.392)%1;if(et>=10)W.scale.setScalar(.019*(1-lt)),W.position.set(.27*Yn(et)+lt*M,.55+lt*1.64,.24*dn(et+T));else{const pt=.32+.113*dn(13*T+et)+.064*Yn(T*17+et*4)-.05*(et%3);W.scale.set(.163,pt,.174),W.position.set(.227*Yn(et*2.4)+pt*M,.26+pt,.214*dn(et*2.4)),W.rotation.z=-M*.43+.27*dn(T*9+et)}})}}const R=new ae,I=[],G=[];for(const J of[-1,1])for(const[E,V]of[[[J*.54,.11,.428],J>0?16776168:16770477],[[0,-.14,.43],15035191]]){I.push(0,0,-.72,J*.044,0,.49,...E);for(let W=0;W<3;W++)G.push(...new Lt(V).toArray())}R.setAttribute("position",new Yt(I,3)),R.setAttribute("color",new Yt(G,3)),R.computeVertexNormals();const U=new Ce({side:Ne,vertexColors:!0});function k(){const J=new ee(R,U);J.position.copy(c).addScaledVector(l,.85),J.position.y-=.18,i.add(J),g.push({m:J,born:T,angle:ta(l.x,-l.z),vy:l.y*7+1.7,turn:g.length%2?1:-1}),g.length>8&&i.remove(g.shift().m)}function X(J){for(const E of g){const V=E.m,W=V.position,et=T-E.born;if(E.landed){E.wet&&(W.y=Mr(W.x,W.z,T,M)+.025);continue}const lt=8.9*Math.exp(-.21*et)+2,pt=E.turn*(.2+.14*dn(et*2.6));E.angle+=J*pt*(.65+M),E.vy=on.damp(E.vy,-.71-.082*et+.26*dn(et*3),2.2,J),W.x+=J*(dn(E.angle)*lt+M*1.4),W.z-=J*Yn(E.angle)*lt,W.y+=J*E.vy,V.rotation.set(ta(E.vy,lt),-E.angle,-pt,"YXZ");const ot=qt(W.x,W.z);(W.y<Math.max(.03,ot+.12)||!S(W.x,W.z,.08)&&W.y<ot+4.6)&&(E.landed=!0,E.wet=ot<0,W.y=Math.max(.04,ot+.104),V.rotation.x=V.rotation.z=0,E.wet&&ar(W.x,W.z,T))}}function Z(J,E,V){const W=as(J);W.hidden=!E,V&&W.lastChild.textContent!==V&&(W.lastChild.textContent=V)}y=!0;for(const J of r.initial)if(w={x:J.x,y:J.y,z:J.z},_=D(J.kind),J.kind==="cairn")for(let E=0;E<J.stack;E++)C();else F(),_.lit=J.lit;y=!1,w=_=null;let st=16;function dt(J=!1){t.getWorldDirection(l);const E=s.context(Z),V=!a.active()&&Se(c.x,c.z)<.1&&!E&&!o.aboard()&&e.available();o.update(T,M,st,A,V,Z);const W=V&&!o.fishing(),et=!E&&!o.aboard()&&!o.fishing()&&qt(c.x,c.z)>.18&&c.y-qt(c.x,c.z)<2.12;if(a.update(T,et&&!V,u,Z)||Se(c.x,c.z)>.25){r.update(T,!1);for(const ot of["boat","skip","cairn","fire","plane"])Z(ot,!1);as("play").hidden=!Array.from(as("play").children).some(ot=>!ot.hidden);return}const pt=A===2||A===3;_=et&&u.find(ot=>{const ut=ot.x-c.x,j=ot.z-c.z,Q=Qo(ut,j);return Q<5.45&&(Q<1.4||ut*l.x+j*l.z>Q*.72)}),w=et&&!_&&!W&&B(),r.update(T,et&&!V&&!_,J&&et),Z("boat",W),Z("skip",W),Z("cairn",_?_.kind==="fire"||_.stack===8||r.items[0]>0:w&&r.items[0]>0,_?_.kind==="fire"?"Pack up":_.stack===8?"Take down":"Add stone":"Build cairn"),Z("fire",_?_.kind==="fire"&&!pt:w&&!pt&&r.items[0]>=2&&r.items[1]>=3,_?_.lit?"Put out":"Relight":"Campfire"),Z("plane",et&&!W&&!pt&&l.y>-.72&&S(c.x+l.x,c.z+l.z,.06),"Fly plane"),as("play").hidden=!Array.from(as("play").children).some(ot=>!ot.hidden)}for(const[J,E]of[["cairn",C],["fire",F],["plane",k]])as(J).onclick=()=>{dt(),as(J).hidden||(E(),J!=="plane"&&r.commit(u)),dt()};return(J,E,V,W,et,lt)=>{st=et,T=J,A=W,M=V,L(),X(E),dt(lt>.01)}}const{sin:Xs,cos:ea,hypot:Ec,PI:Vh}=Math,xi=(i,t)=>qt(i,t)-Se(i,t),wc=()=>new H;function Cv(){const i=[];for(const r of[-1,1])for(const o of[-1,1])i.push({end:r,side:o,at:wc(),from:wc(),to:wc(),swing:!1,offset:(o===1?.5:0)+(r===1?.75:0)});let t=null,e=0,n=0;function s(r,o,a){const c=t?r.x-t.x:0,l=t?r.z-t.z:0,u=t?Math.atan2(Xs(r.dir-t.dir),ea(r.dir-t.dir)):0,g=Ec(c,l),h=Ec(g/o,.52*u),p=a?g/a:0;n=on.damp(n,ce((p-1)/3),10,a);const d=.94+n*1.18;e+=h/d;for(const x of i){const{end:f,side:m}=x,v=(e+x.offset+n*(m*.144+f*.085)+2)%1,y=.61-.32*n,_=f*.44,w=m*.146,T=r.x+o*(_*ea(r.dir)+w*Xs(r.dir)),A=r.z+o*(w*ea(r.dir)-_*Xs(r.dir)),M=Ec(x.at.x-T,x.at.z-A)/o;if(!t)x.at.set(T,xi(T,A),A);else if(x.recover||!x.swing&&M>.65&&v<y){x.recover||(x.from.copy(x.at),x.recover=0,x.swing=!0);const S=x.recover=Math.min(1,x.recover+a/.115);x.to.set(T,xi(T,A),A),x.at.lerpVectors(x.from,x.to,S*S*(3-2*S)),x.at.y+=.12*o*Xs(Vh*S),S===1&&(x.recover=0,x.swing=!1)}else if(h>2e-4&&v>=y){x.swing||(x.from.copy(x.at),x.swing=!0);const S=(v-y)/(1-y),B=ce((1-S)*(1-y)+y*.5,0,.66)*d*o,D=r.dir+ce(u*.42/Math.max(h,.001),-.49,.49);x.to.set(T+ea(D)*B*g/(h*o),0,A-Xs(D)*B*g/(h*o)),x.to.y=xi(x.to.x,x.to.z),x.at.lerpVectors(x.from,x.to,S*S*(3-2*S)),x.at.y=Math.max(x.at.y,xi(x.at.x,x.at.z))+o*(.119+.165*n)*Xs(Vh*S)}else x.swing&&(h>2e-4&&x.at.copy(x.to),x.swing=!1),x.at.y=xi(x.at.x,x.at.z)}return t={x:r.x,z:r.z,dir:r.dir},{cycle:e,feet:i,speed:p,run:n}}return s}const{sin:me,cos:xn,hypot:Al,PI:va}=Math,_e=(...i)=>new H(...i),Rv=_e(0,-1,0),Pv=_e(0,1,0),Lv=new Ce({vertexColors:!0,roughness:1,flatShading:!0,side:Ne}),yr=2169381,cr=15059351;function Dv(i){const t=-.44999999999999996,e=29+.99*5,n=qt(t,e)+1.085,s=Te(i,"Raven"),r=Te(s,"Breast",0,.25),o=Te(r,"Head",.14,.095),a=[],c=2565688;Le(r,c,[[-.49,-.042,.009,.07],[-.19,0,.061,.067],[0,0,.14,.125],[.14,0,.113,.091],[.207,.041,0,0]]),Le(o,c,[[-.115,0,0,0],[-.022,.014,.107,.099],[.071,.019,.076,.073],[.097,0,0,0]]),Le(o,4801873,[[.055,.009,.047,.053],[.175,.002,.024,.025],[.219,-.03,0,0]]);const l=iu(o,.04,.036,.088,.019);for(const h of[-1,1]){En(s,_e(-.045,.2,.053*h),_e(0,.015,.053*h),.022,.011,yr),En(s,_e(-.04,.015,.053*h),_e(.082,.01,.053*h),.015,.005,yr);const p=Te(r,"Wing",.084,.034,.081*h);Le(p,3486535,[[-.43,.013,0,0],[-.18,0,.076,.063],[-.056,0,.09,.052],[.026,0,0,0]]);const d=Te(p,"Primaries",-.225,0);for(let x=0;x<5;x++){const f=(x-2)*.026;Le(d,x%2?2565429:1645096,[[-.36+.023*x,f*2.35,0,0],[0,f,.029,.02],[.094,f,0,0]],4)}a.push({wing:p,tips:d,side:h})}nu(s);let u=0,g=0;return(h,p,d,x)=>{const f=Al(x.x-t,x.z-e);!u&&f<2.6&&h>g&&(u=.001),u&&(u+=p,u>=9&&(u=0,g=h+3));const m=u*2*va/9,v=ce(Math.min(u,9-u)*4);s.position.set(t+7*me(m),n+6*me(m*.5)+v*.09*me(h*14),e-10*(1-xn(m))),s.rotation.y=Math.atan2(10*me(m),7*xn(m)),r.rotation.z=.48*(1-v)+.018*me(h*4)+v*.26*xn(m*.5),o.rotation.y=(1-v)*ce(Math.atan2(e-x.z,x.x-t),-1.25,1.25),o.rotation.z=-.42*(1-v)+.34*Math.max(0,me(1.8*h))**8;for(const{wing:y,tips:_,side:w}of a)y.rotation.set(w*v*(.85*me(h*14)+.17),w*v*1.52,0,"XYZ"),_.rotation.y=w*v*(-.34+.27*xn(h*14)),_.scale.x=.55+.45*v;l(h,d,f<4)}}function Te(i,t,e=0,n=0,s=0){const r=new Sp;return r.name=t,r.position.set(e,n,s),i.add(r),r}function Le(i,t,e,n=8){const s=[],r=[];let o;for(const[c,l,u,g,h=0]of e){const p=Array.from({length:n},(d,x)=>{const f=x*va*2/n;return[c,l+xn(f)*u,h+me(f)*g]});if(o)for(let d=0;d<n;d++){const x=(d+1)%n,f=new Lt(t).multiplyScalar(.84+.22*xn((d+.5)*va*2/n));s.push(...o[d],...o[x],...p[d],...p[d],...o[x],...p[x]);for(let m=0;m<6;m++)r.push(...f.toArray())}o=p}const a=new ae;a.setAttribute("position",new Yt(s,3)),a.setAttribute("color",new Yt(r,3)),a.computeVertexNormals(),i.userData.parts??=[],i.userData.parts.push(a)}function En(i,t,e,n,s,r){const o=e.clone().sub(t),a=new xe(s,n,o.length(),6).toNonIndexed();a.deleteAttribute("uv");const c=t.clone().lerp(e,.5);a.applyQuaternion(new qi().setFromUnitVectors(Pv,o.normalize())).translate(...c.toArray());const l=new Lt(r),u=new Float32Array(a.attributes.position.count*3);for(let g=0;g<u.length;g+=3)l.toArray(u,g);a.setAttribute("color",new De(u,3)),i.userData.parts??=[],i.userData.parts.push(a)}function nu(i){i.traverse(t=>{if(!t.userData.parts)return;const e=new ee(ho(t.userData.parts),Lv);e.receiveShadow=!0,t.add(e),delete t.userData.parts})}function iu(i,t,e,n,s){const r=new an({color:yr}),o=new ye;i.add(o),o.position.set(t,e,0);for(const a of[-1,1]){const c=new ee(new kn(s),r);c.position.z=n*a,c.scale.set(1.24,.74,.77),o.add(c)}return(a,c,l)=>{o.scale.y=1-.95*Math.pow(Math.max(0,xn(a*1.59)),220),r.color.set(yr).lerp(new Lt(l?16730642:16758342),1-c)}}function Iv(i,t,e){const n=e.clone().sub(t);i.scale.y=n.length(),i.quaternion.setFromUnitVectors(Rv,n.normalize()),i.position.copy(t)}function Uv(i,t,e,n){const s=Te(i,t===1?"Shoulder":"Hip"),r=Te(s,t===1?"Carpus":"Hock"),o=Te(r,"Hoof"),a=Te(o,"Fetlock"),c=_e(0,-1,0);En(s,_e(0,.058,0),c,t===1?.11:.15,.048,n),En(r,_e(0,.06,0),c,.053,.027,6502444),En(o,_e(0,.075,0),c,.034,.026,3678758),Le(a,yr,[[-.049,.04,0,0],[-.027,.044,.044,.04],[.072,.033,.034,.043],[.103,.01,0,0]],6);const l=[s,r,o];function u(g,h,p){const d=h.clone().add(_e(-.038,.158+p*.028,0)),x=d.clone().sub(g),f=x.length(),m=_e(-x.y,x.x,0).normalize(),v=Math.sqrt(Math.max(.003,.488**2-f**2*.25)),y=g.clone().lerp(d,.52).addScaledVector(m,v*(t===1?.42:-.85)),_=[g,y,d,h.clone().add(_e(0,.055,0))],w=new qi;for(let T=0;T<3;T++){const A=l[T];Iv(A,_[T],_[T+1]);const M=A.quaternion.clone();if(T){const S=w.clone().invert();A.position.sub(_[T-1]).applyQuaternion(S),A.quaternion.premultiply(S)}w.copy(M),A.children.find(S=>S.isMesh).scale.y=A.scale.y,A.scale.y=1}a.position.copy(h).sub(d).applyQuaternion(w.clone().invert()),a.quaternion.copy(w).invert()}return u}function Nv(i,t,e){const n=Te(i,"Stag"),s=Te(n,"Spine"),r=Te(s,"Neck",.377,.054),o=Te(r,"Skull",.567,.025),a=t?8601639:11231805;n.scale.setScalar(e),Le(s,a,[[-.712,.052,0,0],[-.625,.021,.189,.17],[-.448,.008,.268,.212],[-.256,.02,.207,.157],[.058,-.021,.232,.194],[.32,-.01,.307,.206],[.49,.027,.267,.177],[.602,.03,.112,.132],[.614,.053,0,0]]),Le(s,14402203,[[-.4,-.132,0,0],[.236,-.206,.082,.135],[.48,-.15,0,0]]);const c=Te(s,"Tail",-.636,.127);Le(c,cr,[[-.206,-.128,0,0],[-.07,-.046,.072,.064],[.032,0,0,0]]),Le(r,a,[[-.09,0,.132,.143],[.094,-.008,.224,.168],[.348,.002,.142,.119],[.594,.023,.093,.095]]),Le(r,cr,[[.132,-.157,0,0],[.32,-.116,.044,.069],[.54,-.071,0,0]]),Le(o,a,[[-.124,.036,0,0],[-.064,.028,.151,.104],[.062,.033,.158,.123],[.168,.019,.098,.086],[.31,-.027,.057,.057]]),Le(o,yr,[[.281,-.015,.054,.062],[.33,-.021,.044,.059],[.353,-.025,0,0]]),Le(o,cr,[[.026,-.067,0,0],[.121,-.084,.032,.072],[.3,-.071,0,0]]);const l=[],u=iu(o,.117,.057,.104,.027);for(const d of[-1,1]){const x=Te(o,"Pinna",-.029,.127,d*.068);if(l.push(x),Le(x,a,[[0,0,.023,.026],[.116,0,.057,.039],[.251,.032,0,0]],6),Le(x,13797992,[[.037,0,0,0,d*.02],[.115,.005,.04,.016,d*.033],[.222,.031,0,0,d*.016]],5),t){let f=_e(.031,.129,.062*d);for(const[m,[v,y,_]]of[[.045,.244,.111],[-.136,.396,.166],[-.219,.539,.214],[-.186,.71,.286]].entries()){const w=_e(v,y,_*d);En(o,f,w,.033-.006*m,m===3?.001:.027-.006*m,4664617),m<3&&En(o,w,_e(v+.145,y+.104+m*.055,d*(_+.069)),.019,.001,6504242),f=w}}}const g=Cv(),h=[-1,1].flatMap(d=>[-1,1].map(x=>Uv(n,d,x,a)));nu(n);let p=.65;return(d,x,f,m,v)=>{const{feet:y,cycle:_,speed:w,run:T}=g(d,e,f);n.position.set(d.x,xi(d.x,d.z),d.z),n.rotation.y=d.dir,n.visible=Al(v.x-d.x,v.z-d.z)<53;const A=_*2*va,M=ce(w*2),S=(xi(d.x+.44*xn(d.dir),d.z-.44*me(d.dir))-xi(d.x-.44*xn(d.dir),d.z+.44*me(d.dir)))/.88;s.rotation.z=ce(Math.atan(S),-.39,.39)+.095*T*me(A),s.position.y=.98+.012*me(x*2.1)+M*(.022*xn(2*A)+.074*T*me(A)),s.scale.z=1+.026*me(x*2.1);const B=d.fear>0||Al(v.x-d.x,v.z-d.z)<6,D=!B&&w<.07&&me(x*.65)<-.06;p=on.damp(p,(D?-1.19:B?1.19:.82)-T*.64,5,f),r.rotation.z=p+.052*me(A)*M+.024*xn(x*2.1),D&&(s.position.y-=.087*ce(-p));const z=Math.atan2(d.z-v.z,v.x-d.x)-d.dir;o.rotation.set(0,B&&!d.fear?ce(Math.atan2(me(z),xn(z)),-.72,.72):.147*me(x*1.4),-p-(D?1.08:.41)+.055*me(x*2),"YXZ"),l.forEach((F,L)=>F.rotation.set(0,(L?1:-1)*(.64+.22*me(x*3+L)**13),1.59+.12*me(x+L)+.48*T,"YXZ")),c.rotation.z=T*-.9+.21*me(x*3)**11,u(x,m,B),n.updateMatrix(),s.updateMatrix();const C=n.matrix.clone().invert();y.forEach((F,L)=>{const R=_e(F.end*.44,.012,F.side*.138).applyMatrix4(s.matrix),I=F.at.clone().applyMatrix4(C);h[L](R,I,T)})}}function Fv(i,t){const e=Te(i,"Hare"),n=Te(e,"Back"),s=Te(n,"Skull",.173,.146);e.visible=!1,Le(n,t,[[-.254,.032,0,0],[-.195,.022,.138,.129],[-.046,.018,.176,.14],[.137,.027,.103,.083],[.2,.092,0,0]]),Le(n,cr,[[-.305,.068,0,0],[-.233,.061,.064,.052],[-.16,.058,0,0]]),Le(s,t,[[-.122,0,0,0],[0,.014,.126,.113],[.089,0,.074,.076],[.154,-.037,0,0]]);const r=iu(s,.052,.043,.103,.022),o=[];for(const a of[-1,1]){const c=Te(s,"Ear",-.044,.092,a*.043);Le(c,t,[[0,0,.018,.02],[.149,0,.043,.034],[.32,.01,0,0]]),Le(c,14129276,[[.027,0,0,0,a*.022],[.132,.006,.031,.017,a*.023],[.277,0,0,0,a*.012]]);const l=Te(n,"Haunch",-.156,.038,.083*a),u=Te(l,"Ankle",.06,-.122),g=Te(n,"Foreleg",.12,.011,.067*a);En(l,_e(),u.position,.085,.043,t),En(u,_e(),_e(-.113,-.074,0),.046,.023,t),En(u,_e(-.113,-.074,0),_e(.047,-.08,0),.028,.023,cr),En(g,_e(),_e(.045,-.168,0),.035,.02,t),En(g,_e(.045,-.168,0),_e(.125,-.174,0),.02,.022,cr),o.push({ear:c,thigh:l,ankle:u,fore:g})}return nu(e),(a,c,l)=>{e.visible=!0;const u=Math.pow((1+xn(a.phase))*.5,1.35)*ce(a.speed*1.6),g=me(a.phase)*ce(a.speed);e.position.set(a.x,xi(a.x,a.z),a.z),e.rotation.y=a.dir,n.position.y=.178+u*(.219+.032*a.speed)+.006*me(c*5),n.rotation.z=-g*.25,s.rotation.z=.11+.051*me(c*7)+g*.153,o.forEach(({ear:h,thigh:p,ankle:d,fore:x},f)=>{h.rotation.set(0,f?.28:-.28,1.75+u*.87+.32*me(c*3+f)**11,"YXZ"),p.rotation.z=-u*.79,d.rotation.z=u*.59,x.rotation.z=u*.89-g*.239}),r(c,l,!!a.fear)}}const{sin:na,cos:zr,hypot:Ma,abs:Ks,atan2:Tc}=Math;function fi(i,t,e,n=!1){return{x:i,z:t,homeX:i,homeZ:t,dir:e,goal:e,rabbit:n,speed:0,fear:0,next:0,phase:0,rest:0}}function kh(i,t){return Se(i,t)>.52||Ma(i,t)>66||qt(i,t)<.54||Ks(i+8)<4.15&&Ks(t-25)<4.8||t>28&&t<38&&Ks(i+1.65-.24*(t-29))<.94?!1:!Wi.some(([e,n,s])=>Ks(i-e)<s+.52&&Ma(i-e,t-n)<s+.52)}function Gh(i,t,e,n,s,r,o){const a=i.x-t.x,c=i.z-t.z,l=Ma(a,c),u=e>6?14:e>2?8.5:e>.2?3.15:2.1,g=Tc(-c,a),h=Tc(i.z-i.homeZ,i.homeX-i.x),p=o===3||o===2||r<5||r>21,d=Ks(r-6)<2||Ks(r-18)<2;if(i.fear=Math.max(0,i.fear-n),l<u*(i.rabbit?.8:1)&&(i.fear=i.rabbit?1.85:2.9),i.fear>0)i.goal=g+.25*na(s*3),i.next=s+1.6,i.rest=s+.45;else if(s>=i.next){const S=Ma(i.x-i.homeX,i.z-i.homeZ);i.goal=S>(p?3:13)?h:i.dir+Math.random()*3.6-1.8,i.rest=s+(p?7:d?.7:2)+Math.random()*4,i.next=i.rest+2+Math.random()*5}const x=i.fear?i.rabbit?4.8:6.35:s<i.rest?0:i.rabbit?1.1:.68,f=.6+i.speed*.17;let m=null;for(const S of[0,.42,-.42,.85,-.85,1.36,-1.36,2,-2,Math.PI]){const B=i.goal+S;if(kh(i.x+zr(B)*f,i.z-na(B)*f)){m=B;break}}const v=(m??h)-i.dir,y=Tc(na(v),zr(v)),_=n*(i.fear?5.6:1.68);x>0&&(i.dir+=Math.max(-_,Math.min(_,y)));const w=m===null?0:x*Math.max(0,zr(y));if(i.speed+=(w-i.speed)*(1-Math.exp(-9*n)),i.speed<.025){i.speed=0;return}const T=i.speed*n*(i.rabbit?1+.94*zr(i.phase):1),A=i.x+zr(i.dir)*T,M=i.z-na(i.dir)*T;if(!kh(A,M)){i.speed=0,i.goal=m??h;return}i.x=A,i.z=M,i.phase+=i.speed*n*(i.rabbit?6:3.2)}const{sin:cs,cos:Vr,hypot:ls,atan2:ia,exp:Ov}=Math;function Bv(){const i=[];let t,e;return(n,s,r,o,a)=>{const c=r&&s?(r.x-t)/s:0,l=r&&s?(r.z-e)/s:0;t=r?.x,e=r?.z;const u=ls(c,l),g=u>.1&&u<5,h=g?c/u:0,p=g?l/u:0;for(let d=0;d<2;d++)for(let x=0;x<4;x++){const f=n*.151+d*2.4-x*.205,m=5+.18*cs(x*2),v=(d?17:11)+m*cs(f),y=(d?-10:14)+3.2*Vr(f)+.21*cs(x*4),_=d*4+x,w=i[_]??={x:v,z:y,yaw:ia(3.2*cs(f),m*Vr(f))};let T=(v-w.x)*1.45+m*.151*Vr(f),A=(y-w.z)*1.45-3.2*.151*cs(f);const M=Math.max(1,ls(T,A)/1.85);if(T/=M,A/=M,r){const z=w.x-r.x,C=w.z-r.z,F=ls(z,C)||.001,L=z*h+C*p,R=C*h-z*p,I=ce((8-L)/3)*ce(L/1.6)*ce((4-Math.abs(R))/1.8),G=Math.sign(R)||1,U=ce((5-F)/2);T=T*(1-U)+4.6*U*z/F-4*I*p*G,A=A*(1-U)+4.6*U*C/F+4*I*h*G}for(let z=d*4;z<_;z++){const C=i[z],F=w.x-C.x,L=w.z-C.z,R=ls(F,L)||.001,I=Math.max(0,(z===d*4?.94:.66)-R)*6/R;T+=F*I,A+=L*I}const S=s/Math.max(1,ls(T,A)/5);let B=w.x+T*S,D=w.z+A*S;if(r){const z=B-r.x,C=D-r.z;if(ls(z,C)<2.45){const L=ia(C,z);B=r.x+2.45*Vr(L),D=r.z+2.45*cs(L)}}if(qt(B,D)>-.22){const z=B<12?1:-1;B=w.x+z*s*3,D=w.z-Math.sign(w.z)*s*3}if(ls(B-w.x,D-w.z)>.001){const z=ia(w.z-D,B-w.x)-w.yaw;w.yaw+=ia(cs(z),Vr(z))*(1-Ov(-s*12))}w.x=B,w.z=D,(!d||o)&&a(B,D,w.yaw,x?.52:1,x!==0)}}}const{sin:Pe,cos:Zn,hypot:Hh}=Math,kr=1448225,Wh=16774357,Xh=16358705;function zv(i,t){const e=Dv(i),n=new pr(new Ue(1,10,7),new Ce({roughness:.89}),1250);n.frustumCulled=!1,n.instanceMatrix.setUsage(Od),i.add(n);const s=new ve,r=new ve,o=new re,a=new Lt;let c=0;function l(y,_,w,T=0,A=1){s.position.set(y,_,w),s.scale.setScalar(A),s.rotation.set(0,T,0),s.updateMatrix()}function u(y,_,w,T,A,M,S,B=0,D=0,z=0){r.position.set(y,_,w),r.scale.set(T,A,M),r.rotation.set(D,z,B,"YXZ"),r.updateMatrix(),n.setMatrixAt(c,o.multiplyMatrices(s.matrix,r.matrix)),n.setColorAt(c++,a.set(S))}function g(y,_,w,T,A,M,S){l(y,Mr(y,_,M,S)+.07*T,_,w,T),u(0,.03,0,.414,.192,.201,A?14856013:8867894),u(-.11,.09,0,.33,.136,.218,A?12093252:11905696);const D=.039*Pe(M*3.4+w*4);u(.256,.177+D*.5,0,.109,.14,.109,Wh),u(.277,.304+D,0,.146,.149,.142,A?16042856:1270353),u(.445,.278+D,0,.122,.048,.073,Xh);for(const z of[-1,1])u(.35,.34+D,z*.117,.019,.022,.018,kr)}const h=new pr(new Ue(.023,5,4),new an({color:16772453}),76);h.frustumCulled=!1,i.add(h);const p=[fi(8,38,.24),fi(19,-40,2.6),fi(-31,12,.71),fi(-18,-21,1.3)],d=[fi(-13,34,.72,!0),fi(6,-45,.1,!0),fi(51,13,1.6,!0),fi(29,37,-.6,!0)],x=p.map((y,_)=>Nv(i,_%2===0,_%2?.86:1)),f=Array.from({length:9},(y,_)=>Fv(i,[9988422,Wh,10318151,8414025][_%4])),m=Bv();function v(y,_,w,T,A,M,S,B,D){e(y,A,w,t.position),c=0;for(const[L,R]of p.entries())Gh(R,t.position,M,A,y,S,B),x[L](R,y+L*3,A,w,t.position);for(const[L,R]of d.entries())Gh(R,t.position,M,A,y,S,B),f[L](R,y+L,w);const z=Math.abs(S-18)<1.8||Math.abs(S-6)<1.8;m(y,A,D,B===2,(L,R,I,G,U)=>g(L,R,I,G,U,y,_));const C=w<.35,F=B===3?0:B===2||B===4?2:C?3:z?9:4;for(let L=0;L<F;L++){const R=L*1.91+y*(C?.44:.185),I=10+L*1.9,G=12+Pe(R)*I,U=Zn(R)*I,k=Math.max(qt(G,U)+2.8,(C?3:4+L*.91)+1.74*Pe(R*3+L));l(G,k,U,R,.61+.16*Pe(L));const X=C?2564917:16051420,Z=.85*Pe(y*(C?17:9)+L)*Math.max(.08,Pe(y*.9+L));u(0,0,0,.27,.069,.073,X),u(.2,.046,0,.088,.077,.08,X),u(.29,.037,0,.069,.023,.023,C?kr:Xh),u(-.249,.047,0,.124,.019,.091,kr,-.23);for(const st of[-1,1])u(0,.19*Pe(Z),st*.19*Zn(Z),.117,.032,.23,C?3747397:14082027,0,-st*Z),u(-.08,.38*Pe(Z)+.15*Pe(Z-.31),st*(.38*Zn(Z)+.14*Zn(Z-.31)),.067,.022,.21,2701127,0,-st*(Z-.31),-st*.45)}h.visible=w<.55&&B<2,h.count=0;for(let L=0;L<76;L++){const R=y*(.61+.14*Pe(L))+L*5.41,I=(L<36?-2:L<56?-43:14)+Pe(L*22)*12+3.1*Pe(R),G=(L<36?35:L<56?14:-2)+Zn(L*7)*10+2.7*Zn(R*.86),U=Math.max(.1,qt(I,G))+.95+.44*Pe(R*2)+.2*Pe(R*4);if(h.visible&&L%3===0)r.position.set(I,U,G),r.scale.setScalar(.68+.55*Pe(L+3*y)),r.updateMatrix(),h.setMatrixAt(h.count++,r.matrix);else if(w>.65&&B<2&&L%6===0&&Pe(.27*y+L)>.04&&Hh(I-t.position.x,G-t.position.z)>1.8&&Hh(I-t.position.x,G-t.position.z)<19){l(I,U,G,R,(.47+.13*Zn(L))*Math.min(1,4*Pe(.27*y+L)));const k=.47+Pe(y*17+L)*.87;u(0,0,0,.069,.012,.013,kr);for(const X of[-1,1]){const Z=[16748053,16767538,5098239,16772832][L%4];u(.026,.074*Pe(k),X*.074*Zn(k),.066,.009,.099,kr,0,-X*k),u(.026,.074*Pe(k),X*.074*Zn(k),.056,.013,.084,Z,0,-X*k),u(-.045,.051*Pe(k),X*.051*Zn(k),.041,.009,.063,Z,0,-X*k)}}}h.instanceMatrix.needsUpdate=!0,n.visible=c>0,n.count=c,n.instanceMatrix.needsUpdate=!0,c&&(n.instanceColor.needsUpdate=!0)}return v.burrow=(y,_)=>{const w=fi(y,_,Math.random()*6.28,!0);w.fear=3,d.length>=9&&d.splice(4,1),d.push(w)},v}function Vv(i,t,e,n){const s=new Cn(n?384:768,n?256:512),r=new sn,o=new Uint8Array(256*256);for(let f=0;f<o.length;f++)o[f]=on.clamp((qt(12+(f%256-128)*.32,((f>>8)-128)*.32)+10)*16,0,255);const a=new Er(o,256,256,vs);a.magFilter=a.minFilter=Fe,a.needsUpdate=!0;const c={clock:{value:0},wind:{value:0},ground:{value:a},reflection:{value:s.texture},vp:{value:new re},light:{value:1},sun:{value:new H}};c.rings={value:Tl};const l=new _n({transparent:!0,side:Ne,uniforms:c,vertexShader:`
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
 }`}),u=new ee(new ei(60,76,128,160).rotateX(-Math.PI/2).translate(12,0,0),l);u.renderOrder=1,i.add(u);const g=[new Oi(new H(0,1,0),0)],h=new Aa,p=new re,d=new Yi(new H(-15,-.2,-35),new H(39,.2,35));let x=0;return(f,m,v,y)=>{c.clock.value=f,c.wind.value=m,c.light.value=v,c.sun.value.copy(y).normalize(),!(e.position.y<0||n&&x++%2)&&(e.updateMatrixWorld(),h.setFromProjectionMatrix(p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),h.intersectsBox(d)&&(r.copy(e),r.position.y*=-1,r.rotation.order="YXZ",r.rotation.x=-e.rotation.x,r.updateMatrixWorld(),c.vp.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),u.visible=!1,t.clippingPlanes=g,t.setRenderTarget(s),t.render(i,r),t.setRenderTarget(null),t.clippingPlanes=[],u.visible=!0))}}const Bt=i=>document.querySelector(i),{sin:Xe,cos:_i,PI:ya,hypot:Bi}=Math,Tr=matchMedia("(pointer:coarse)").matches||innerWidth<760,Tn=new p_({canvas:Bt("#view"),antialias:!Tr,powerPreference:"high-performance"}),qs=v_(Tn,Tr),Ge=new sn(65,1,.055,340),Me=new Wl,jt=Ge.position;Ge.rotation.order="YXZ";function Xf(){Tn.setPixelRatio(Math.min(devicePixelRatio,Tr?1.2:1.5)),Tn.setSize(innerWidth,innerHeight),Ge.aspect=innerWidth/innerHeight,Ge.updateProjectionMatrix()}Xf();addEventListener("resize",Xf);const eo=new Lt,Sa=new Lt,Cl=new Df(15004671,16768173,1.55),An=new xm(16772038,2.1);Me.fog=new wa(Sa,.009);Me.background=eo;Me.add(Cl,An,An.target);Tn.shadowMap.enabled=!0;Tn.shadowMap.autoUpdate=!1;Tn.shadowMap.type=$r;An.castShadow=!0;Object.assign(An.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:205});An.shadow.mapSize.setScalar(Tr?1024:2048);An.shadow.normalBias=.035;An.shadow.bias=-2e-4;An.shadow.camera.updateProjectionMatrix();const qf={value:0};mv(Me,qf);const kv=Vv(Me,Tn,Ge,Tr),$i=bv(Me,Ge),Yf=zv(Me,Ge),go=vv(Me,Ge,$i.message),je=Tv(Me,Ge,$i.message,()=>{ke=7},go),_s=Ev(Me,Ge,go,$i.message,i=>{Je=i,mi=Nn=0}),Ua=_v(Me,Ge,go,$i.message,Yf,Tn,i=>Je=i),Zf=Av(Me,Ge,$i,()=>{Je=Math.min(Je,-.39)},je,go,_s,Ua),lr=new pr(new kn,new Ce({flatShading:!0}),96);lr.frustumCulled=!1;for(let i=0;i<96;i++)lr.setColorAt(i,new Lt(i%2?16152097:i%6?16757042:6614239));Me.add(lr);function Gv(){for(let i=0;i<48;i++){const t=i*2.39+nn*.19,e=4+8*Xe(i*9)**2,n=12+e*Xe(t),s=1+e*_i(t),r=-1.6-3.4*Xe(i*6.68)**2+.22*Xe(nn*2+i);di.position.set(n,r,s),di.rotation.set(0,t,0),di.scale.set(.43,.17,.11),di.updateMatrix(),lr.setMatrixAt(i*2,di.matrix),di.position.set(n-.43*_i(t),r,s+.43*Xe(t)+.07*Xe(12*nn+i)),di.scale.set(.13,.19,.045),di.updateMatrix(),lr.setMatrixAt(i*2+1,di.matrix)}lr.instanceMatrix.needsUpdate=!0}const zi=new ee(new Ue(260,40,32),new _n({side:rn,depthWrite:!1,uniforms:{cloudNoise:{value:Ql()},cloudOffset:{value:0},cover:{value:0},sky:{value:eo},foggy:{value:Sa},sun:{value:new H},night:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform vec3 sky,foggy,sun;uniform float night,cloudOffset,cover;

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

 }`}));zi.renderOrder=-10;Me.add(zi);const Hv=new Ue(1,12,8),di=new ve,Wv=Array.from({length:9},()=>{const i=new ee(Hv,new an({color:16774887,transparent:!0,depthWrite:!1}));return Me.add(i),i}),Qs=new ye;for(let i=0;i<12;i++){const t=new ye;t.position.set(Ht()*18,Ht()*4,Ht()*8);for(const e of[-1,1]){const n=new ee(new ti(.13,.69,3).rotateZ(-e*ya/2).translate(e*.32,0,0),new an({color:1649980}));t.add(n)}Qs.add(t)}Me.add(Qs);const We=new Float32Array((Tr?850:1900)*3);for(let i=0;i<We.length;i++)We[i]=Ht()*32-16;const su=new ae;su.setAttribute("position",new De(We,3));const tr=new _f(su,new ql({size:.06,color:15531263,transparent:!0,opacity:.82}));tr.frustumCulled=!1;Me.add(tr);const ru=new ae,us=new Float32Array(We.length*2);ru.setAttribute("position",new De(us,3));const no=new Ap(ru,new Ca({color:14547711,transparent:!0,opacity:.37}));no.frustumCulled=!1;Me.add(no);const Xv=Array.from({length:14},()=>{const i=new ee(new ti(.27,15,6),new an({color:16768921}));return Me.add(i),i});let ke=16,Sn=.35,Un=0,tn=0,$s=0,Yr=100,Rl=100,nn=0,vi=!1,ge=0,Je=-.135,Nn=0,mi=0,gi=!1,pn={},fo=0,po=0;const Sr=T_(Ge,go,$i.message,(i,t)=>{ge=i,Je=t,gi=!1,mi=Nn=0});Bt("#descend").onclick=()=>{Ua.reset(),Sr.enter(ge,Je)};const $f={Gem:X_,KeyRound:Y_,ArrowDown:I_,Archive:D_,Shovel:sv,Mountain:Q_,Check:O_,Undo2:cv,Backpack:N_,Ship:iv,Fish:H_,Hand:q_,DoorOpen:k_,Lightbulb:$_,Bed:F_,Flame:W_,Layers:Z_,Send:nv,Feather:G_,Sailboat:ev,Waves:lv,MapPin:j_,Sun:av,Cloud:V_,CloudRain:z_,CloudLightning:B_,Snowflake:ov,Maximize:J_,Mouse:tv,SlidersHorizontal:rv,ArrowUp:U_,Moon:K_},qv=["Clear","Cloudy","Rain","Storm","Snow"];qv.forEach((i,t)=>{const e=document.createElement("button");e.innerHTML='<i data-lucide="'+["sun","cloud","cloud-rain","cloud-lightning","snowflake"][t]+'"></i>'+i,e.onclick=()=>{Un=t,Zf(nn,0,Sn+tn*.5,Un,ke),document.querySelectorAll("nav button").forEach((n,s)=>{n.classList.toggle("active",s===t),n.setAttribute("aria-pressed",s===t)}),t===3&&($s=1)},Bt("nav").append(e)});Bt("nav button").click();tu({icons:$f});const Yv=["N","NE","E","SE","S","SW","W","NW"];for(let i=-12;i<=84;i++){const t=document.createElement("span");t.style.left=i*14+"px",i%9===0&&(t.className="major",t.textContent=Yv[(i/9+8)%8]),Bt("#ticks").append(t)}function jf(i){_s.reset(),Ua.reset();const[,t,e,n]=vr[i];jt.set(t,Math.max(.49,qt(t,e)+1.75)-Se(t,e),e),ge=!i&&innerWidth<innerHeight?-.31:n,Je=-.085,mi=Nn=0,Bt("#travel").hidden=!0}vr.forEach(([i],t)=>{const e=document.createElement("button");e.textContent=i,e.onclick=()=>jf(t),Bt("#travel").append(e)});jf(0);const ba=Bt("#map canvas").getContext("2d");for(let i=0;i<360;i+=2)for(let t=0;t<360;t+=2){const e=(i-180)/2.45,n=(t-180)/2.45,s=qt(e,n),r=new Lt(s<0?2526625:pv(e,n,s));r.multiplyScalar(.68+.27*Ht()+.31*(s-qt(e+1,n))),ba.fillStyle="#"+r.getHexString(),ba.fillRect(i,t,2,2)}ba.fillStyle="#6b2c13";ba.fillRect(154,235,13,11);function Na(i){const t=Bt(i).hidden;Bt("#pack").hidden=Bt("#panel").hidden=Bt("#travel").hidden=!0,Bt(i).hidden=!t}Bt("#settings").onclick=Bt("#time").onclick=()=>Na("#panel");Bt("#bag").onclick=()=>Na("#pack");Bt("#map").onclick=()=>Na("#travel");Bt("#help").onclick=()=>Bt("#panel p").hidden=!Bt("#panel p").hidden;Bt("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Bt("#flock").onclick=()=>{Yr=0,Bt("#panel").hidden=!0};Bt("#meteor").onclick=()=>{ke=22,Rl=0,Je=.29,Bt("#panel").hidden=!0};const qh=()=>[Math.floor(ke),Math.floor(ke%1*60)].map(i=>String(i).padStart(2,"0")).join(":");Bt("#hour").oninput=i=>ke=+i.target.value;Bt("#wind").oninput=i=>Sn=i.target.value/100;let pi,Ac,er;Bt("#sound").oninput=()=>{if(!pi){pi=new AudioContext;const i=pi.createBuffer(1,pi.sampleRate*3,pi.sampleRate),t=i.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Ht()*2-1;const e=pi.createBufferSource();e.buffer=i,e.loop=!0,er=pi.createBiquadFilter(),Ac=pi.createGain(),e.connect(er).connect(Ac).connect(pi.destination),e.start()}Ac.gain.value=Bt("#sound").value*.003};addEventListener("keydown",i=>{je.exhibit.active()||(pn[i.code]=!0,i.code==="Space"&&!i.repeat&&(gi=!0,i.preventDefault()),i.code==="KeyI"&&!i.repeat&&Na("#pack"),i.code==="KeyH"&&!i.repeat&&document.body.classList.toggle("hidden"),i.code==="Escape"&&(Bt("#pack").hidden=Bt("#panel").hidden=Bt("#travel").hidden=!0))});addEventListener("keyup",i=>pn[i.code]=!1);addEventListener("blur",()=>{pn={},fo=po=0});function ou(i,t,e,n){let s;i.onpointerdown=r=>{s==null&&(s=r.pointerId,i.setPointerCapture(s),t(r))},i.onpointermove=r=>{s===r.pointerId&&e(r)},i.onlostpointercapture=r=>{s===r.pointerId&&(s=null,n())}}let Cc,Rc,js;Bt("#view").addEventListener("pointerup",i=>{!Sr.active()&&!_s.aboard()&&!_s.fishing()&&!je.inside()&&js&&js.id===i.pointerId&&Bi(i.clientX-js.x,i.clientY-js.y)<6&&$i.tap(i.clientX,i.clientY),js=null});ou(Bt("#view"),i=>{js=Bt("#pack").hidden&&Bt("#travel").hidden&&Bt("#panel").hidden?{x:i.clientX,y:i.clientY,id:i.pointerId}:null,Cc=i.clientX,Rc=i.clientY,Bt("#pack").hidden=Bt("#travel").hidden=Bt("#panel").hidden=!0},i=>{ge+=(i.clientX-Cc)*.005,Je=ce(Je-(i.clientY-Rc)*.005,-1.47,1.47),Cc=i.clientX,Rc=i.clientY},()=>{});function Yh(i){const t=Bt("#stick").getBoundingClientRect(),e=i.clientX-t.left-48,n=i.clientY-t.top-48,s=Math.max(36,Bi(e,n));fo=e/s,po=-n/s,Bt("#stick b").style.transform="translate("+36*fo+"px,"+-36*po+"px)"}ou(Bt("#stick"),Yh,Yh,()=>{fo=po=0,Bt("#stick b").style.transform=""});ou(Bt("#jump"),()=>{gi=pn.Space=!0},()=>{},()=>pn.Space=!1);let io=0,Zr=!1;Bt("#quiet").onclick=()=>{Zr=!Zr,Bt("#quiet").classList.toggle("active",Zr),Bt("#quiet").setAttribute("aria-pressed",Zr)};function Zh(i){const t=(s,r)=>+!!(pn[s]||pn[r]),e=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")+po,n=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+fo;if(Sr.active())Sr.move(e,n,ge,i,pn.ShiftLeft?8:4.5),Ge.rotation.set(Je,-ge,0,"YXZ"),gi=!1,Nn=0;else if(Ua.move())gi=!1,mi=Nn=io=0,vi=!1,Ge.rotation.set(Je,-ge,0,"YXZ");else if(_s.aboard())_s.move(e,n,ge,i),gi=!1,mi=Nn=io=0,vi=!1,Ge.rotation.set(Je,-ge,0,"YXZ"),Bt("#region").textContent="Glasswater Lake";else{const s=(Zr||pn.KeyZ?1.2:pn.ShiftLeft||pn.ShiftRight?9:4.4)*i/Math.max(1,Bi(e,n));let r=jt.x+(Xe(ge)*e+_i(ge)*n)*s,o=jt.z+(Xe(ge)*n-_i(ge)*e)*s;if(Bi(r,o)>69){const u=69/Bi(r,o);r*=u,o*=u}for(const[u,g,h]of Wi){const p=Bi(r-u,o-g);p<h+.23&&p>0&&(r=u+(r-u)*(h+.23)/p,o=g+(o-g)*(h+.23)/p)}[r,o]=je.resolve(r,o);const a=Se(jt.x,jt.z);a>.04&&a-Se(r,o)>Bi(r-jt.x,o-jt.z)*1.15+.008&&jt.y<=qt(jt.x,jt.z)-a+1.82&&!gi&&(r=jt.x,o=jt.z),io=i>0?Bi(jt.x-r,jt.z-o)/i:0,jt.x=r,jt.z=o;const c=Se(r,o),l=je.floor(r,o,qt(r,o)-c)+1.72;!c&&l<.49&&jt.y<.75?(mi=ce(mi+i*(pn.Space?-5:pn.KeyC?4:e&&Math.abs(Je)>.23?-e*Xe(Je)*5:0),0,.49-l),jt.y=on.damp(jt.y,.49-mi,9,i),Nn=0):(mi=0,gi&&!je.inside()&&!je.near()&&jt.y<=l+.12&&(Nn=6.7),Nn-=19*i,jt.y+=Nn*i,jt.y<l&&(jt.y=l,Nn=0)),(je.inside()||je.near())&&(jt.y=Math.min(jt.y,l+.14)),gi=!1,vi=!c&&jt.y<0,Ge.rotation.set(Je,-ge,0,"YXZ"),Bt("#region").textContent=je.inside()?"Lake Cottage":vi?"Underwater":c>.32?"Pit · "+Math.max(0,qt(r,o)+1.72-jt.y).toFixed(1)+" m":l<1.4?vr[4][0]:vr[or(r,o)][0]}Bt("#ticks").style.transform="translateX("+-((ge/(2*ya)%1+1)%1)*1008+"px)",Bt("#map span").style.transform="translate(-50%,-50%) rotate("+ge+"rad)",Bt("#map span").style.left=50+jt.x*.61+"%",Bt("#map span").style.top=50+jt.z*.61+"%"}let $h=performance.now(),jh=new H(100,0,0),Jh=-1;function la(i){const t=ce((i-$h)/1e3,0,.06);if($h=i,nn+=t,Yr+=t,Rl+=t,je.exhibit.active()){qs.begin(),je.exhibit.render(Tn,Me),qs.finish(),requestAnimationFrame(la);return}if(Sr.active()){Zh(t),qs.begin(),Sr.render(Tn,nn,t),qs.finish(),er&&(er.frequency.value=180),requestAnimationFrame(la);return}je.update(nn,t),Zh(t),qf.value=nn,Gv(),Bt("#cycle").checked&&(ke=(ke+t*.12)%24),Bt("#hour").value=ke,Bt("#time span").textContent=qh();const e=ke>=6&&ke<18?"sun":"moon";Bt("#time svg").getAttribute("data-lucide")!==e&&(Bt("#time svg").setAttribute("data-lucide",e),tu({icons:$f})),document.querySelectorAll("output").forEach((c,l)=>c.value=[qh(),Math.round(Sn*100)+"%",Bt("#sound").value+"%"][l]),tn=on.damp(tn,[0,.46,.65,.9,.38][Un],3,t),Un===3&&Ht()<t*.27&&($s=1),$s=Math.max(0,$s-t*4);const n=ce((Xe((ke-6)*ya/12)+.14)*2.4),s=Math.exp(-(((Math.abs(ke-12)-5.8)*1.25)**2)),r=n*(1-tn*.73),o=(ke-12)*ya/12,a=zi.material.uniforms.sun.value;if(a.set(Xe(o),Math.abs(_i(o))+.18,.38).normalize(),An.position.copy(jt).addScaledVector(a,104),An.target.position.copy(jt),An.color.set(16766109).lerp(new Lt(16742195),s),An.intensity=.18+n*2.65*(1-tn)+$s*2,Cl.intensity=.38+r*.94+$s*2,Cl.color.set(8625657).lerp(new Lt(11979245),n),eo.set(1055810).lerp(new Lt(4547707),n).lerp(new Lt(3684684),tn),Sa.set(2504025).lerp(new Lt(16767922),n).lerp(new Lt(16750183),s).lerp(new Lt(7436423),tn),Me.fog.color.copy(Sa),Me.fog.density=.009+tn*.021,vi&&(eo.set(554634),Me.fog.color.copy(eo),Me.fog.density=.087),zi.visible=!vi,zi.position.copy(jt),zi.material.uniforms.night.value=1-n,zi.material.uniforms.cloudOffset.value+=t*(7e-5+Sn*51e-5),zi.material.uniforms.cover.value=tn,Wv.forEach((c,l)=>{c.visible=je.burning();const u=(nn*.18+l/9)%1;c.position.set(-6.26+u*u*Sn*9,8.4+4*u,24.29),c.scale.setScalar(.25+u*.69),c.material.opacity=(.13+.19*n)*(1-u)}),Qs.position.set(jt.x+Xe(ge)*37+_i(ge)*(Yr*3-18),jt.y+9,jt.z-_i(ge)*37+Xe(ge)*(Yr*3-18)),Qs.rotation.y=-ge,Qs.visible=Yr<20,Qs.children.forEach((c,l)=>c.children.forEach((u,g)=>u.rotation.z=(g?1:-1)*(.25+.6*Xe(nn*5+l)))),Xv.forEach((c,l)=>{const u=Rl-l*.39;c.visible=u>0&&u<1.9,c.position.set(jt.x+Xe(ge)*58+_i(ge)*(u*24-35+l%4*12),jt.y+51-25*u,jt.z-_i(ge)*58+Xe(ge)*(u*24-35+l%4*12)),c.rotation.set(0,-ge,.76,"YXZ")}),tr.visible=Un===4&&!vi&&!je.inside(),no.visible=(Un===2||Un===3)&&!vi&&!je.inside(),tr.visible||no.visible){no.position.copy(jt),tr.position.copy(jt),tr.material.size=Un===4?.095:.045;for(let c=0;c<We.length;c+=3)We[c]+=t*Sn*6,We[c]>16&&(We[c]-=32),We[c+1]-=t*(Un===4?2:22),We[c+1]<-16&&(We[c+1]+=32),us[c*2]=We[c],us[c*2+1]=We[c+1],us[c*2+2]=We[c+2],us[c*2+3]=We[c]-.13*Sn,us[c*2+4]=We[c+1]+.4,us[c*2+5]=We[c+2];su.attributes.position.needsUpdate=!0,ru.attributes.position.needsUpdate=!0}er&&(er.frequency.value=vi?150:420+Sn*300+tn*1800+100*Xe(nn)),(jh.distanceTo(jt)>8||Math.abs(Jh-ke)>.12)&&(jh.copy(jt),Jh=ke,Tn.shadowMap.needsUpdate=!0),$i.update(nn,t,Sn+tn*.5),Zf(nn,t,Sn+tn*.5,Un,ke,io),Yf(nn,Sn+tn*.5,n,tn,t,io,ke,Un,_s.hull()),kv(nn,Sn+tn*.5,r+.13,a),qs.begin(),Tn.render(Me,Ge),qs.finish(),requestAnimationFrame(la)}requestAnimationFrame(la);
