(()=>{var uf=0,tc=1,ff=2;var oa=1,df=2,gr=3,is=0,ri=1,xi=2,Cs=0,xr=1,la=2,ec=3,ic=4,pf=5;var Is=100,mf=101,gf=102,xf=103,_f=104,yf=200,vf=201,bf=202,Mf=203,nc=204,sc=205,wf=206,Sf=207,Tf=208,Ef=209,Af=210,Rf=211,Cf=212,If=213,Pf=214,go=0,xo=1,_o=2,ar=3,yo=4,vo=5,bo=6,Mo=7,rc=0,Lf=1,kf=2,Sn=0,ac=1,oc=2,lc=3,hc=4,cc=5,uc=6,fc=7;var dc=300,zn=301,ns=302,ha=303,ca=304,or=1e3,_n=1001,wo=1002,Me=1003,Jo=1004;var ua=1005;var gi=1006,Df=1007;var Ps=1008;var Di=1009,pc=1010,mc=1011,_r=1012,Ko=1013,cn=1014,Ni=1015,un=1016,jo=1017,Qo=1018,Ls=1020,gc=35902,xc=35899,_c=1021,yc=1022,Ui=1023,vn=1026,Tn=1027,tl=1028,el=1029,ss=1030,il=1031;var nl=1033,fa=33776,da=33777,pa=33778,ma=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,hl=37492,cl=37496,ul=37488,fl=37489,ga=37490,dl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,yl=37813,vl=37814,bl=37815,Ml=37816,wl=37817,Sl=37818,Tl=37819,El=37820,Al=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,xa=36285,kl=36286;var Gr=2300,So=2301,fo=2302,Yh=2303,Zh=2400,Jh=2401,Kh=2402;var Nf=3200;var vc=0,Uf=1,On="",Ci="srgb",ws="srgb-linear",Hr="linear",le="srgb";var po=7680;var Ff=519,zf=512,Of=513,Bf=514,bc=515,Gf=516,Hf=517,Mc=518,wc=519,Vf=35044,Sc=35048;var rs="300 es",Wi=2e3,Vr=2001;function Rp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cp.Float16Array=Float16Array);function Ip(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Wr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Wf(){let r=Wr("canvas");return r.style.display="block",r}var Du={},lr=null;function Tc(...r){let t="THREE."+r.shift();lr?lr("log",t,...r):console.log(t,...r)}function Xf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Dt(...r){r=Xf(r);let t="THREE."+r.shift();if(lr)lr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function zt(...r){r=Xf(r);let t="THREE."+r.shift();if(lr)lr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function yn(...r){let t=r.join(" ");t in Du||(Du[t]=!0,Dt(...r))}function qf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var $f={[go]:go,[_o]:bo,[yo]:yo,[ar]:vo,[xo]:xo,[bo]:_o,[Mo]:Mo,[vo]:ar},bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mo=Math.PI/180,To=180/Math.PI;function _a(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ci[r&255]+ci[r>>8&255]+ci[r>>16&255]+ci[r>>24&255]+"-"+ci[t&255]+ci[t>>8&255]+"-"+ci[t>>16&15|64]+ci[t>>24&255]+"-"+ci[e&63|128]+ci[e>>8&255]+"-"+ci[e>>16&255]+ci[e>>24&255]+ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]).toLowerCase()}function ee(r,t,e){return Math.max(t,Math.min(e,r))}function Pp(r,t){return(r%t+t)%t}function Sh(r,t,e){return(1-e)*r+e*t}function Dl(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Ec(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function kp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Pc=class Pc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pc.prototype.isVector2=!0;var Vt=Pc,Mn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(u!==x||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(s/2),f=c(i/2),d=c(n/2),p=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(s-l)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-s*c,this._y=n*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lc=class Lc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-s*u,this.z=n+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-s*o,this.y=s*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Th.copy(this).projectOnVector(t),this.sub(Th)}reflect(t){return this.sub(Th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lc.prototype.isVector3=!0;var F=Lc,Th=new F,Nu=new Mn,kc=class kc{constructor(t,e,i,n,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,c,l)}set(t,e,i,n,s,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=n[0],m=n[3],g=n[6],_=n[1],b=n[4],v=n[7],M=n[2],w=n[5],y=n[8];return s[0]=a*x+o*_+c*M,s[3]=a*m+o*b+c*w,s[6]=a*g+o*v+c*y,s[1]=l*x+h*_+u*M,s[4]=l*m+h*b+u*w,s[7]=l*g+h*v+u*y,s[2]=f*x+d*_+p*M,s[5]=f*m+d*b+p*w,s[8]=f*g+d*v+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*s*h+i*o*c+n*s*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*c)*x,t[5]=(n*s-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;var Gt=kc,Eh=new Gt,Uu=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let r={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===le&&(n.r=Nn(n.r),n.g=Nn(n.g),n.b=Nn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(n.r=rr(n.r),n.g=rr(n.g),n.b=rr(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===On?Hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[ws]:{primaries:t,whitePoint:i,transfer:Hr,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:t,whitePoint:i,transfer:le,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),r}var Kt=Dp();function Nn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function rr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Xs,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=Wr("canvas")),Xs.width=t.width,Xs.height=t.height;let n=Xs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Nn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Nn(e[i]/255)*255):e[i]=Nn(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=_a(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Ah(n[a].image)):s.push(Ah(n[a]))}else s=Ah(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Ah(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Eo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Up=0,Rh=new F,bi=class r extends bn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=_n,n=_n,s=gi,a=Ps,o=Ui,c=Di,l=r.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=_a(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=dc;bi.DEFAULT_ANISOTROPY=1;var Dc=class Dc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(d+1)/2,M=(g+1)/2,w=(h+f)/4,y=(u+x)/4,S=(p+m)/4;return b>v&&b>M?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=w/i,s=y/i):v>M?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=w/n,s=S/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=y/s,n=S/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dc.prototype.isVector4=!0;var we=Dc,Ao=class extends bn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new bi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Ao{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ss=class extends bi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Me,this.minFilter=Me,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends bi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Me,this.minFilter=Me,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zo=class Zo{constructor(t,e,i,n,s,a,o,c,l,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,c,l,h,u,f,d,p,x,m)}set(t,e,i,n,s,a,o,c,l,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/qs.setFromMatrixColumn(t,0).length(),s=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,zp)}lookAt(t,e,i){let n=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),$n.crossVectors(i,Ai),$n.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),$n.crossVectors(i,Ai)),$n.normalize(),Na.crossVectors(Ai,$n),n[0]=$n.x,n[4]=Na.x,n[8]=Ai.x,n[1]=$n.y,n[5]=Na.y,n[9]=Ai.y,n[2]=$n.z,n[6]=Na.z,n[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],b=i[7],v=i[11],M=i[15],w=n[0],y=n[4],S=n[8],R=n[12],A=n[1],D=n[5],k=n[9],I=n[13],L=n[2],z=n[6],X=n[10],H=n[14],$=n[3],W=n[7],j=n[11],ct=n[15];return s[0]=a*w+o*A+c*L+l*$,s[4]=a*y+o*D+c*z+l*W,s[8]=a*S+o*k+c*X+l*j,s[12]=a*R+o*I+c*H+l*ct,s[1]=h*w+u*A+f*L+d*$,s[5]=h*y+u*D+f*z+d*W,s[9]=h*S+u*k+f*X+d*j,s[13]=h*R+u*I+f*H+d*ct,s[2]=p*w+x*A+m*L+g*$,s[6]=p*y+x*D+m*z+g*W,s[10]=p*S+x*k+m*X+g*j,s[14]=p*R+x*I+m*H+g*ct,s[3]=_*w+b*A+v*L+M*$,s[7]=_*y+b*D+v*z+M*W,s[11]=_*S+b*k+v*X+M*j,s[15]=_*R+b*I+v*H+M*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=c*d-l*f,b=o*d-l*u,v=o*f-c*u,M=a*d-l*h,w=a*f-c*h,y=a*u-o*h;return e*(x*_-m*b+g*v)-i*(p*_-m*M+g*w)+n*(p*b-x*M+g*y)-s*(p*v-x*w+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(s*h-o*c)+n*(s*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,b=e*c-n*a,v=e*l-s*a,M=i*c-n*o,w=i*l-s*o,y=n*l-s*c,S=h*x-u*p,R=h*m-f*p,A=h*g-d*p,D=u*m-f*x,k=u*g-d*x,I=f*g-d*m,L=_*I-b*k+v*D+M*A-w*R+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return t[0]=(o*I-c*k+l*D)*z,t[1]=(n*k-i*I-s*D)*z,t[2]=(x*y-m*w+g*M)*z,t[3]=(f*w-u*y-d*M)*z,t[4]=(c*A-a*I-l*R)*z,t[5]=(e*I-n*A+s*R)*z,t[6]=(m*v-p*y-g*b)*z,t[7]=(h*y-f*v+d*b)*z,t[8]=(a*k-o*A+l*S)*z,t[9]=(i*A-e*k-s*S)*z,t[10]=(p*w-x*v+g*_)*z,t[11]=(u*v-h*w-d*_)*z,t[12]=(o*R-a*D-c*S)*z,t[13]=(e*D-i*R+n*S)*z,t[14]=(x*b-p*M-m*_)*z,t[15]=(h*M-u*b+f*_)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,p=s*u,x=a*h,m=a*u,g=o*u,_=c*l,b=c*h,v=c*u,M=i.x,w=i.y,y=i.z;return n[0]=(1-(x+g))*M,n[1]=(d+v)*M,n[2]=(p-b)*M,n[3]=0,n[4]=(d-v)*w,n[5]=(1-(f+g))*w,n[6]=(m+_)*w,n[7]=0,n[8]=(p+b)*y,n[9]=(m-_)*y,n[10]=(1-(f+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=qs.set(n[0],n[1],n[2]).length(),o=qs.set(n[4],n[5],n[6]).length(),c=qs.set(n[8],n[9],n[10]).length();s<0&&(a=-a),nn.copy(this);let l=1/a,h=1/o,u=1/c;return nn.elements[0]*=l,nn.elements[1]*=l,nn.elements[2]*=l,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,e.setFromRotationMatrix(nn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,s,a,o=Wi,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(c)p=s/(a-s),x=a*s/(a-s);else if(o===Wi)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Vr)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Wi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(c)p=1/(a-s),x=a/(a-s);else if(o===Wi)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Vr)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Zo.prototype.isMatrix4=!0;var ie=Zo,qs=new F,nn=new ie,Fp=new F(0,0,0),zp=new F(1,1,1),$n=new F,Na=new F,Ai=new F,zu=new ie,Ou=new Mn,Xi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,Bu=new F,$s=new Mn,In=new ie,Ua=new F,Dr=new F,Bp=new F,Gp=new Mn,Gu=new F(1,0,0),Hu=new F(0,1,0),Vu=new F(0,0,1),Wu={type:"added"},Hp={type:"removed"},Ys={type:"childadded",child:null},Ch={type:"childremoved",child:null},Ih=!0,Ph=!0,ln=class r extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=_a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new Xi,i=new Mn,n=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ie},normalMatrix:{value:new Gt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Ih,this.matrixWorldAutoUpdate=Ph,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Vu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ua.copy(t):Ua.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Dr,Ua,this.up):In.lookAt(Ua,Dr,this.up),this.quaternion.setFromRotationMatrix(In),n&&(In.extractRotation(n.matrixWorld),$s.setFromRotationMatrix(In),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),Ch.child=t,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ih=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ph=t}};ln.DEFAULT_UP=new F(0,1,0);var Ii=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Lh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Pp(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Lh(a,s,t+1/3),this.g=Lh(a,s,t),this.b=Lh(a,s,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ci){function i(s){s!==void 0&&parseFloat(s)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ci){let i=Yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ci){return Kt.workingToColorSpace(ui.copy(this),t),Math.round(ee(ui.r*255,0,255))*65536+Math.round(ee(ui.g*255,0,255))*256+Math.round(ee(ui.b*255,0,255))}getHexString(t=Ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(ui.copy(this),e);let i=ui.r,n=ui.g,s=ui.b,a=Math.max(i,n,s),o=Math.min(i,n,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(ui.copy(this),e),t.r=ui.r,t.g=ui.g,t.b=ui.b,t}getStyle(t=Ci){Kt.workingToColorSpace(ui.copy(this),t);let e=ui.r,i=ui.g,n=ui.b;return t!==Ci?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(sn),this.setHSL(sn.h+t,sn.s+e,sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(sn),t.getHSL(_s),sn.s===0&&(sn.h=_s.h),_s.s===0&&(_s.h=sn.h);let i=Sh(sn.h,_s.h,e),n=Sh(sn.s,_s.s,e),s=Sh(sn.l,_s.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ui=new qt;qt.NAMES=Yf;var qr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},rn=new F,Pn=new F,kh=new F,Ln=new F,Zs=new F,Js=new F,Xu=new F,Dh=new F,Nh=new F,Uh=new F,Fh=new we,zh=new we,Oh=new we,ur=class r{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),rn.subVectors(t,e),n.cross(rn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){rn.subVectors(n,e),Pn.subVectors(i,e),kh.subVectors(t,e);let a=rn.dot(rn),o=rn.dot(Pn),c=rn.dot(kh),l=Pn.dot(Pn),h=Pn.dot(kh),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,i,n,s,a,o,c){return this.getBarycoord(t,e,i,n,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(o,Ln.z),c)}static getInterpolatedAttribute(t,e,i,n,s,a){return Fh.setScalar(0),zh.setScalar(0),Oh.setScalar(0),Fh.fromBufferAttribute(t,e),zh.fromBufferAttribute(t,i),Oh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Fh,s.x),a.addScaledVector(zh,s.y),a.addScaledVector(Oh,s.z),a}static isFrontFacing(t,e,i,n){return rn.subVectors(i,e),Pn.subVectors(t,e),rn.cross(Pn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),rn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Zs.subVectors(n,i),Js.subVectors(s,i),Dh.subVectors(t,i);let c=Zs.dot(Dh),l=Js.dot(Dh);if(c<=0&&l<=0)return e.copy(i);Nh.subVectors(t,n);let h=Zs.dot(Nh),u=Js.dot(Nh);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(Zs,a);Uh.subVectors(t,s);let d=Zs.dot(Uh),p=Js.dot(Uh);if(p>=0&&d<=p)return e.copy(s);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Js,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Xu.subVectors(s,n),o=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(Xu,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(i).addScaledVector(Zs,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(s,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nr),za.subVectors(this.max,Nr),Ks.subVectors(t.a,Nr),js.subVectors(t.b,Nr),Qs.subVectors(t.c,Nr),!Bh(Wp,Ks,js,Qs,za)))return!1;Yn.subVectors(js,Ks),Zn.subVectors(Qs,js),ys.subVectors(Ks,Qs);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-ys.z,ys.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,ys.z,0,-ys.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-ys.y,ys.x,0];return Bh(e,Ks,js,Qs,za)?(Oa.crossVectors(Yn,Zn),e=[Oa.x,Oa.y,Oa.z],Bh(e,Ks,js,Qs,za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},kn=[new F,new F,new F,new F,new F,new F,new F,new F],an=new F,Fa=new wn,Ks=new F,js=new F,Qs=new F,Yn=new F,Zn=new F,ys=new F,Nr=new F,za=new F,Oa=new F,vs=new F,Wp=[1,0,0,0,1,0,0,0,1];function Bh(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){vs.fromArray(r,s);let o=n.x*Math.abs(vs.x)+n.y*Math.abs(vs.y)+n.z*Math.abs(vs.z),c=t.dot(vs),l=e.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Be=new F,Ba=new Vt,Xp=0,si=class extends bn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Vf,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=t!==void 0?Ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kp(t,this.array)}};var $r=class extends si{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Yr=class extends si{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends si{constructor(t,e,i){super(new Float32Array(t),e,i)}},qp=new wn,Ur=new F,Gh=new F,Li=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ur,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Gh)),this.expandByPoint(Ur.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$p=0,Vi=new ie,Hh=new ln,tr=new F,Ri=new wn,Fr=new wn,gn=new F,Ga=new F,Ha=new F,qe=class r extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=_a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?Yr:$r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Gt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,i){return Vi.makeTranslation(t,e,i),this.applyMatrix4(Vi),this}scale(t,e,i){return Vi.makeScale(t,e,i),this.applyMatrix4(Vi),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,Ri.min),Ha.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ga.addVectors(Ri.min,Fr.min),Ha.addVectors(Ri.max,Fr.max),Ri.expandByPoint(Ga),Ri.expandByPoint(Ha)):(Ri.expandByPoint(Fr.min),Ri.expandByPoint(Fr.max))}Ri.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)gn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(gn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)gn.fromBufferAttribute(o,l),c&&(tr.fromBufferAttribute(t,l),gn.add(tr)),n=Math.max(n,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new F,c[R]=new F;let h=new F,u=new F,f=new F,d=new Vt,p=new Vt,x=new Vt,m=new F,g=new F;function _(R,A,D){l[R]=l[A]=l[D]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,D),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,D),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(k),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),o[R].add(m),o[A].add(m),o[D].add(m),c[R].add(g),c[A].add(g),c[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,A=b.length;R<A;++R){let D=b[R],k=D.start,I=D.count;for(let L=k,z=Math.min(t.count,k+I);L<z;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new F,M=new F,w=new F,y=new F;function S(R){w.fromBufferAttribute(n,R),y.copy(w);let A=o[R];v.copy(A),v.sub(w.multiplyScalar(w.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(y.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(y,v).normalize()),M.crossVectors(y,A);let k=M.dot(c[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,k)}for(let R=0,A=i.count;R<A;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new F,s=new F,a=new F,o=new F,c=new F,l=new F,h=new F,u=new F;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new si(f,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vh=new F,Yp=new F,Zp=new Gt,on=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Vh.subVectors(i,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Vh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zp.getNormalMatrix(t),n=this.coplanarPoint(Vh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Jp=0,Kn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=_a(),this.name="",this.type="Material",this.blending=xr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=sc,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new on().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Dn=new F,Wh=new F,Va=new F,Wa=new F,Zr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Wh.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(Wh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Va),o=Wa.dot(this.direction),c=-Wa.dot(Va),l=Wa.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=s*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Wh).addScaledVector(Va,f),d}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let i=Dn.dot(this.direction),n=Dn.dot(Dn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,b=i.z-a.z,v=Math.abs(c),M=Math.abs(l),w=Math.abs(h),y,S,R,A,D,k,I,L,z,X,H,$;if(v>=M&&v>=w?(R=c,k=u,z=p,$=g,c>=0?(y=l,S=h,A=f,D=d,I=x,L=m,X=_,H=b):(y=h,S=l,A=d,D=f,I=m,L=x,X=b,H=_)):M>=w?(R=l,k=f,z=x,$=_,l>=0?(y=h,S=c,A=d,D=u,I=m,L=p,X=b,H=g):(y=c,S=h,A=u,D=d,I=p,L=m,X=g,H=b)):(R=h,k=d,z=m,$=b,h>=0?(y=c,S=l,A=u,D=f,I=p,L=x,X=g,H=_):(y=l,S=c,A=f,D=u,I=x,L=p,X=_,H=g)),R===0)return null;let W=y/R,j=S/R,ct=1/R,_t=A-W*k,jt=D-j*k,J=I-W*z,pt=L-j*z,wt=X-W*$,kt=H-j*$,mt=wt*pt-kt*J,Wt=_t*kt-jt*wt,ze=J*jt-pt*_t;if(n){if(mt<0||Wt<0||ze<0)return null}else if((mt<0||Wt<0||ze<0)&&(mt>0||Wt>0||ze>0))return null;let Nt=mt+Wt+ze;if(Nt===0)return null;let de=ct*(mt*k+Wt*z+ze*$);return(Nt>0?de<0:de>0)?null:this.at(de/Nt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qu=new ie,bs=new Zr,Xa=new Li,$u=new F,qa=new F,$a=new F,Ya=new F,Yu=new F,Zu=new F,Ju=new F,Za=new Vt,Ja=new Vt,Ka=new Vt,Xh=new we,ja=new we,Ku=new F,Qa=new F,Ne=class extends ln{constructor(t=new qe,e=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(a&&c){ja.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Xh.fromBufferAttribute(a[l],e),o?ja.addScaledVector(Xh,u):ja.addScaledVector(Xh.sub(i),u))}i.add(ja)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(s),bs.copy(t.ray).recast(t.near),!(Xa.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Xa,$u)===null||bs.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(qu.copy(s).invert(),bs.copy(t.ray).applyMatrix4(qu),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,M=b;v<M;v+=3){let w=o.getX(v),y=o.getX(v+1),S=o.getX(v+2);n=to(this,g,t,i,l,h,u,w,y,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);n=to(this,a,t,i,l,h,u,_,b,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,M=b;v<M;v+=3){let w=v,y=v+1,S=v+2;n=to(this,g,t,i,l,h,u,w,y,S),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,b=m+1,v=m+2;n=to(this,a,t,i,l,h,u,_,b,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Kp(r,t,e,i,n,s,a,o){let c;if(t.side===ri?c=i.intersectTriangle(a,s,n,!0,o):c=i.intersectTriangle(n,s,a,t.side===is,o),c===null)return null;Qa.copy(o),Qa.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Qa);return l<e.near||l>e.far?null:{distance:l,point:Qa.clone(),object:r}}function to(r,t,e,i,n,s,a,o,c,l){r.getVertexAttribute("position",o,qa),r.getVertexAttribute("position",c,$a),r.getVertexAttribute("position",l,Ya);let h=Kp(r,t,e,i,qa,$a,Ya,Ku);if(h){let u=new F;ur.getBarycoord(Ku,qa,$a,Ya,u),n&&(r.getVertexAttribute("uv",o,Za),r.getVertexAttribute("uv",c,Ja),r.getVertexAttribute("uv",l,Ka),h.uv=new Vt().addScaledVector(Za,u.x).addScaledVector(Ja,u.y).addScaledVector(Ka,u.z)),s&&(r.getVertexAttribute("uv1",o,Za),r.getVertexAttribute("uv1",c,Ja),r.getVertexAttribute("uv1",l,Ka),h.uv1=new Vt().addScaledVector(Za,u.x).addScaledVector(Ja,u.y).addScaledVector(Ka,u.z)),a&&(r.getVertexAttribute("normal",o,Yu),r.getVertexAttribute("normal",c,Zu),r.getVertexAttribute("normal",l,Ju),h.normal=new F().addScaledVector(Yu,u.x).addScaledVector(Zu,u.y).addScaledVector(Ju,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};ur.getNormal(qa,$a,Ya,f.normal),h.face=f,h.barycoord=u}return h}var Jr=class extends bi{constructor(t=null,e=1,i=1,n,s,a,o,c,l=Me,h=Me,u,f){super(null,a,o,c,l,h,n,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=class extends si{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new ie,ju=new ie,eo=[],Qu=new wn,jp=new ie,zr=new Ne,Or=new Li,Kr=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Qu.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Or.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,er),ju.multiplyMatrices(i,er),zr.matrixWorld=ju,zr.raycast(t,eo);for(let a=0,o=eo.length;a<o;a++){let c=eo[a];c.instanceId=s,c.object=this,e.push(c)}eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(n*this.count),n,this.count,tl,Ni));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new Li,Qp=new Vt(.5,.5),io=new F,Un=class{constructor(t=new on,e=new on,i=new on,n=new on,s=new on,a=new on){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],_=s[12],b=s[13],v=s[14],M=s[15];if(n[0].setComponents(l-a,d-h,g-p,M-_).normalize(),n[1].setComponents(l+a,d+h,g+p,M+_).normalize(),n[2].setComponents(l+o,d+u,g+x,M+b).normalize(),n[3].setComponents(l-o,d-u,g-x,M-b).normalize(),i)n[4].setComponents(c,f,m,v).normalize(),n[5].setComponents(l-c,d-f,g-m,M-v).normalize();else if(n[4].setComponents(l-c,d-f,g-m,M-v).normalize(),e===Wi)n[5].setComponents(l+c,d+f,g+m,M+v).normalize();else if(e===Vr)n[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=Qp.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(io.x=n.normal.x>0?t.max.x:t.min.x,io.y=n.normal.y>0?t.max.y:t.min.y,io.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new ie,Co=class r{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];tf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Un),i[n].setFromProjectionMatrix(tf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Un),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var As=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Io=new F,Po=new F,ef=new ie,Br=new Zr,no=new Li,qh=new F,nf=new F,Lo=class extends ln{constructor(t=new qe,e=new As){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Io.fromBufferAttribute(e,n-1),Po.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Io.distanceTo(Po);t.setAttribute("lineDistance",new ge(i,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),no.copy(i.boundingSphere),no.applyMatrix4(n),no.radius+=s,t.ray.intersectsSphere(no)===!1)return;ef.copy(n).invert(),Br.copy(t.ray).applyMatrix4(ef);let o=s/n.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=h.getX(x),_=h.getX(x+1),b=so(this,t,Br,c,g,_,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=so(this,t,Br,c,x,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=so(this,t,Br,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=so(this,t,Br,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function so(r,t,e,i,n,s,a){let o=r.geometry.attributes.position;if(Io.fromBufferAttribute(o,n),Po.fromBufferAttribute(o,s),e.distanceSqToSegment(Io,Po,qh,nf)>i)return;qh.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(qh);if(!(l<t.near||l>t.far))return{distance:l,point:nf.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var sf=new F,rf=new F,jn=class extends Lo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)sf.fromBufferAttribute(e,n),rf.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+sf.distanceTo(rf);t.setAttribute("lineDistance",new ge(i,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var jr=class extends bi{constructor(t=[],e=zn,i,n,s,a,o,c,l,h){super(t,e,i,n,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Fn=class extends bi{constructor(t,e,i=cn,n,s,a,o=Me,c=Me,l,h=vn,u=1){if(h!==vn&&h!==Tn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Fn{constructor(t,e=cn,i=zn,n,s,a=Me,o=Me,c,l=vn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ta=class extends bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hn=class r extends qe{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function p(x,m,g,_,b,v,M,w,y,S,R){let A=v/y,D=M/S,k=v/2,I=M/2,L=w/2,z=y+1,X=S+1,H=0,$=0,W=new F;for(let j=0;j<X;j++){let ct=j*D-I;for(let _t=0;_t<z;_t++){let jt=_t*A-k;W[x]=jt*_,W[m]=ct*b,W[g]=L,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/y),u.push(1-j/S),H+=1}}for(let j=0;j<S;j++)for(let ct=0;ct<y;ct++){let _t=f+ct+z*j,jt=f+ct+z*(j+1),J=f+(ct+1)+z*(j+1),pt=f+(ct+1)+z*j;c.push(_t,jt,pt),c.push(jt,J,pt),$+=6}o.addGroup(d,$,R),d+=$,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ea=class r extends qe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],c=[],l=new F,h=new Vt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fr=class r extends qe{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function _(){let v=new F,M=new F,w=0,y=(e-t)/i;for(let S=0;S<=s;S++){let R=[],A=S/s,D=A*(e-t)+t;for(let k=0;k<=n;k++){let I=k/n,L=I*c+o,z=Math.sin(L),X=Math.cos(L);M.x=D*z,M.y=-A*i+m,M.z=D*X,u.push(M.x,M.y,M.z),v.set(z,y,X).normalize(),f.push(v.x,v.y,v.z),d.push(I,1-A),R.push(p++)}x.push(R)}for(let S=0;S<n;S++)for(let R=0;R<s;R++){let A=x[R][S],D=x[R+1][S],k=x[R+1][S+1],I=x[R][S+1];(t>0||R!==0)&&(h.push(A,D,I),w+=3),(e>0||R!==s-1)&&(h.push(D,k,I),w+=3)}l.addGroup(g,w,0),g+=w}function b(v){let M=p,w=new Vt,y=new F,S=0,R=v===!0?t:e,A=v===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let D=p;for(let k=0;k<=n;k++){let L=k/n*c+o,z=Math.cos(L),X=Math.sin(L);y.x=R*X,y.y=m*A,y.z=R*z,u.push(y.x,y.y,y.z),f.push(0,A,0),w.x=z*.5+.5,w.y=X*.5*A+.5,d.push(w.x,w.y),p++}for(let k=0;k<n;k++){let I=M+k,L=D+k;v===!0?h.push(L,L+1,I):h.push(L+1,L,I),S+=3}l.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dr=class r extends fr{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ko=class r extends qe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),l(i),h(),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(s.slice(),3)),this.setAttribute("uv",new ge(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new F,v=new F,M=new F;for(let w=0;w<e.length;w+=3)d(e[w+0],b),d(e[w+1],v),d(e[w+2],M),c(b,v,M,_)}function c(_,b,v,M){let w=M+1,y=[];for(let S=0;S<=w;S++){y[S]=[];let R=_.clone().lerp(v,S/w),A=b.clone().lerp(v,S/w),D=w-S;for(let k=0;k<=D;k++)k===0&&S===w?y[S][k]=R:y[S][k]=R.clone().lerp(A,k/D)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){let A=Math.floor(R/2);R%2===0?(f(y[S][A+1]),f(y[S+1][A]),f(y[S][A])):(f(y[S][A+1]),f(y[S+1][A+1]),f(y[S+1][A]))}}function l(_){let b=new F;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(_),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function h(){let _=new F;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];let v=m(_)/2/Math.PI+.5,M=g(_)/Math.PI+.5;a.push(v,1-M)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],v=a[_+2],M=a[_+4],w=Math.max(b,v,M),y=Math.min(b,v,M);w>.9&&y<.1&&(b<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),M<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,b){let v=_*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function p(){let _=new F,b=new F,v=new F,M=new F,w=new Vt,y=new Vt,S=new Vt;for(let R=0,A=0;R<s.length;R+=9,A+=6){_.set(s[R+0],s[R+1],s[R+2]),b.set(s[R+3],s[R+4],s[R+5]),v.set(s[R+6],s[R+7],s[R+8]),w.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),M.copy(_).add(b).add(v).divideScalar(3);let D=m(M);x(w,A+0,_,D),x(y,A+2,b,D),x(S,A+4,v,D)}}function x(_,b,v,M){M<0&&_.x===1&&(a[b]=_.x-1),v.x===0&&v.z===0&&(a[b]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var ro=new F,ao=new F,$h=new F,oo=new ur,ia=class extends qe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),s=Math.cos(mo*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<c;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:m,c:g}=oo;if(x.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),oo.getNormal($h),u[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let b=(_+1)%3,v=u[_],M=u[b],w=oo[h[_]],y=oo[h[b]],S=`${v}_${M}`,R=`${M}_${v}`,A=f.get(R);A?($h.dot(A.normal)<=s&&(d.push(w.x,w.y,w.z),d.push(y.x,y.y,y.z)),f.set(R,null)):f.has(S)||f.set(S,{index0:l[_],index1:l[b],normal:$h.clone()})}}for(let p of f.values())if(p){let{index0:x,index1:m}=p;ro.fromBufferAttribute(o,x),ao.fromBufferAttribute(o,m),d.push(ro.x,ro.y,ro.z),d.push(ao.x,ao.y,ao.z)}this.setAttribute("position",new ge(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Rs=class r extends ko{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var na=class r extends qe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let b=0;b<l;b++){let v=b*u-s;p.push(v,-_,0),x.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){let b=_+l*g,v=_+l*(g+1),M=_+1+l*(g+1),w=_+1+l*g;d.push(b,v,w),d.push(v,M,w)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},pr=class r extends qe{constructor(t=.5,e=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],c=[],l=[],h=[],u=t,f=(e-t)/n,d=new F,p=new Vt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=s+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let _=g+m,b=_,v=_+i+1,M=_+i+2,w=_+1;o.push(b,v,w),o.push(v,M,w)}}this.setIndex(o),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function ks(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(af(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(af(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function fi(r){let t={};for(let e=0;e<r.length;e++){let i=ks(r[e]);for(let n in i)t[n]=i[n]}return t}function af(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function tm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Ac(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Zf={clone:ks,merge:fi},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new we().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ie().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var No=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function lo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Qn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Qn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jh:s=t,o=2*e-i;break;case Kh:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:a=t,c=2*i-e;break;case Kh:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,v=d*m-d*x;for(let M=0;M!==o;++M)s[M]=g*a[h+M]+_*a[l+M]+b*a[c+M]+v*a[u+M];return s}},zo=class extends Qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[l+f]*u+a[c+f]*h;return s}},Oo=class extends Qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Bo=class extends Qn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)s[m]=a[l+m]*x+a[c+m]*p;return s}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*f+p*2,_=u[g],b=u[g+1],v=t*f+p*2,M=h[v],w=h[v+1],y=sm(i,e,_,M,n);s[p]=Jf(y,x,b,w,m)}return s}};function Jf(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function nm(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function sm(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=Jf(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let c=nm(s,t,e,i,n);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var ki=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),lo(t.settings)&&(i.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case So:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case Yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;lo(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;lo(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&Ip(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){zt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===fo,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,lo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function of(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function lf(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=So;var ts=class extends ki{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Gr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends ki{constructor(t,e,i,n){super(t,e,i,n)}};Go.prototype.ValueTypeName="color";var Ho=class extends ki{constructor(t,e,i,n){super(t,e,i,n)}};Ho.prototype.ValueTypeName="number";var Vo=class extends Qn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)Mn.slerpFlat(s,0,a,l-o,a,l,c);return s}},sa=class extends ki{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends ki{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Gr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends ki{constructor(t,e,i,n){super(t,e,i,n)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kf=new Xo,qo=class{constructor(t){this.manager=t!==void 0?t:Kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=new F,co=new Mn,xn=new F,ra=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,co,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,co,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ho,co,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,co,xn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Jn=new F,hf=new Vt,cf=new Vt,mi=class extends ra{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,hf,cf),e.subVectors(cf,hf)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $o=class extends ra{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var aa=class extends qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var nr=-90,sr=1,mr=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new mi(nr,sr,t,e);n.layers=this.layers,this.add(n);let s=new mi(nr,sr,t,e);s.layers=this.layers,this.add(s);let a=new mi(nr,sr,t,e);a.layers=this.layers,this.add(a);let o=new mi(nr,sr,t,e);o.layers=this.layers,this.add(o);let c=new mi(nr,sr,t,e);c.layers=this.layers,this.add(c);let l=new mi(nr,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yo=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rc="\\[\\]\\.:\\/",rm=new RegExp("["+Rc+"]","g"),Cc="[^"+Rc+"]",am="[^"+Rc.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",Cc),lm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),um=new RegExp("^"+om+lm+hm+cm+"$"),fm=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],jh=class{constructor(t,e,i){let n=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);fm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(i)||uo.includes(e.objectIndex)||uo.includes(n)||uo.includes(s)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=jh;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var Nc=class Nc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};Nc.prototype.isMatrix2=!0;var Qh=Nc;function Ic(r,t,e,i){let n=dm(i);switch(e){case _c:return r*t;case tl:return r*t/n.components*n.byteLength;case el:return r*t/n.components*n.byteLength;case ss:return r*t*2/n.components*n.byteLength;case il:return r*t*2/n.components*n.byteLength;case yc:return r*t*3/n.components*n.byteLength;case Ui:return r*t*4/n.components*n.byteLength;case nl:return r*t*4/n.components*n.byteLength;case fa:case da:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(r,16)*Math.max(t,8)/4;case sl:case al:return Math.max(r,8)*Math.max(t,8)/2;case ll:case hl:case ul:case fl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case cl:case ga:case dl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Pl:case Ll:return Math.ceil(r/4)*Math.ceil(t/4)*8;case xa:case kl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(r){switch(r){case Di:case pc:return{byteLength:1,components:1};case _r:case mc:case un:return{byteLength:2,components:1};case jo:case Qo:return{byteLength:2,components:4};case cn:case Ko:case Ni:return{byteLength:4,components:1};case gc:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yd(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function mm(r){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,h){let u=l.array,f=l.updateRanges;if(r.bindBuffer(h,c),f.length===0)r.bufferSubData(h,0,u);else{f.sort(n);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];r.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(r.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:s,remove:a,update:o}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,d0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,p0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,tg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Mg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
void main() {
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,Gg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:_m,alphamap_pars_fragment:ym,alphatest_fragment:vm,alphatest_pars_fragment:bm,aomap_fragment:Mm,aomap_pars_fragment:wm,batching_pars_vertex:Sm,batching_vertex:Tm,begin_vertex:Em,beginnormal_vertex:Am,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Dm,color_fragment:Nm,color_pars_fragment:Um,color_pars_vertex:Fm,color_vertex:zm,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Hm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Wm,colorspace_fragment:Xm,colorspace_pars_fragment:qm,envmap_fragment:$m,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:o0,envmap_vertex:Km,fog_vertex:jm,fog_pars_vertex:Qm,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:n0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:h0,lights_phong_fragment:c0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:b0,map_fragment:M0,map_pars_fragment:w0,map_particle_fragment:S0,map_particle_pars_fragment:T0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:A0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:I0,morphtarget_pars_vertex:P0,morphtarget_vertex:L0,normal_fragment_begin:k0,normal_fragment_maps:D0,normal_pars_fragment:N0,normal_pars_vertex:U0,normal_vertex:F0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:H0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:X0,project_vertex:q0,dithering_fragment:$0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ig,skinning_vertex:ng,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:ag,tonemapping_fragment:og,tonemapping_pars_fragment:lg,transmission_fragment:hg,transmission_pars_fragment:cg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:dg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:_g,cube_vert:yg,cube_frag:vg,depth_vert:bg,depth_frag:Mg,distance_vert:wg,distance_frag:Sg,equirect_vert:Tg,equirect_frag:Eg,linedashed_vert:Ag,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Ig,meshlambert_vert:Pg,meshlambert_frag:Lg,meshmatcap_vert:kg,meshmatcap_frag:Dg,meshnormal_vert:Ng,meshnormal_frag:Ug,meshphong_vert:Fg,meshphong_frag:zg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:Gg,meshtoon_frag:Hg,points_vert:Vg,points_frag:Wg,shadow_vert:Xg,shadow_frag:qg,sprite_vert:$g,sprite_frag:Yg},ba=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new jr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new hn(5,5,5),s=new Ge({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ri,blending:Cs});s.uniforms.tEquirect.value=e;let a=new Ne(n,s),o=e.minFilter;return e.minFilter===Ps&&(e.minFilter=gi),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Ne(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===zn||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(r,t,e){return new ba(r,{minFilter:Ps,generateMipmaps:t,type:un,colorSpace:ws,depthBuffer:e})}function vr(r,t,e){return new Ge({name:r,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:ri,blending:Cs,depthTest:!1,depthWrite:!1})}function jf(r){return vr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qf(r){return vr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zg=256,td=256,Jg=512,zc=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Dl(6/s),16),Zg),o=Math.min(2*a,td),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=zl(a,!1,!1),i.texture.minFilter=gi);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===zn||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Dl(n),td),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kg(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var dt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},An={basic:{uniforms:fi([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:fi([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:fi([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:fi([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:fi([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:fi([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:fi([dt.points,dt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:fi([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:fi([dt.common,dt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:fi([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:fi([dt.sprite,dt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:fi([dt.common,dt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:fi([dt.lights,dt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};An.physical={uniforms:fi([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Nl={r:0,b:0,g:0},jg=new ie,vd=new Gt;vd.set(-1,0,0,0,1,0,0,0,1);function Qg(r,t,e,i,n,s){let a=new qt(0),o=n===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function x(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let y=w.mapping;(y===zn||y===ns||y===ha||y===ca)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(M):w=t.get(w)}return w}function m(M){let w=M.background,y=d.get(M);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(M,y));let S=M.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==S){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new zc(r)),y.renderTarget=p.fromTexture(w,S,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(M){let w=!1,y=x(M);y===null?b(a,o):y&&y.isColor&&(b(y,1),w=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(M,w){let y=x(w);y&&y.isCubeTexture?(l===void 0&&(l=new Ne(new hn(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:ks(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vd),l.material.toneMapped=Kt.getTransfer(y.colorSpace)!==le,(h!==y||u!==y.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ne(new na(2,2),new Ge({name:"BackgroundMaterial",uniforms:ks(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function b(M,w){M.getRGB(Nl,Ac(r)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,w,s)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:g,addToRenderList:_,dispose:v}}function tx(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,a=!1;function o(D,k,I,L,z){let X=!1,H=u(D,L,I,k);s!==H&&(s=H,l(s.object)),X=d(D,L,I,z),X&&p(D,L,I,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(D,k,I,L),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return r.createVertexArray()}function l(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function u(D,k,I,L){let z=L.wireframe===!0,X=i[k.id];X===void 0&&(X={},i[k.id]=X);let H=D.isInstancedMesh===!0?D.id:0,$=X[H];$===void 0&&($={},X[H]=$);let W=$[I.id];W===void 0&&(W={},$[I.id]=W);let j=W[z];return j===void 0&&(j=f(c()),W[z]=j),j}function f(D){let k=[],I=[],L=[];for(let z=0;z<e;z++)k[z]=0,I[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:L,object:D,attributes:{},index:null}}function d(D,k,I,L){let z=s.attributes,X=k.attributes,H=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let ct=z[W],_t=X[W];if(_t===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor)),ct===void 0||ct.attribute!==_t||_t&&ct.data!==_t.data)return!0;H++}return s.attributesNum!==H||s.index!==L}function p(D,k,I,L){let z={},X=k.attributes,H=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let ct=X[W];ct===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(ct=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(ct=D.instanceColor));let _t={};_t.attribute=ct,ct&&ct.data&&(_t.data=ct.data),z[W]=_t,H++}s.attributes=z,s.attributesNum=H,s.index=L}function x(){let D=s.newAttributes;for(let k=0,I=D.length;k<I;k++)D[k]=0}function m(D){g(D,0)}function g(D,k){let I=s.newAttributes,L=s.enabledAttributes,z=s.attributeDivisors;I[D]=1,L[D]===0&&(r.enableVertexAttribArray(D),L[D]=1),z[D]!==k&&(r.vertexAttribDivisor(D,k),z[D]=k)}function _(){let D=s.newAttributes,k=s.enabledAttributes;for(let I=0,L=k.length;I<L;I++)k[I]!==D[I]&&(r.disableVertexAttribArray(I),k[I]=0)}function b(D,k,I,L,z,X,H){H===!0?r.vertexAttribIPointer(D,k,I,z,X):r.vertexAttribPointer(D,k,I,L,z,X)}function v(D,k,I,L){x();let z=L.attributes,X=I.getAttributes(),H=k.defaultAttributeValues;for(let $ in X){let W=X[$];if(W.location>=0){let j=z[$];if(j===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let ct=j.normalized,_t=j.itemSize,jt=t.get(j);if(jt===void 0)continue;let J=jt.buffer,pt=jt.type,wt=jt.bytesPerElement,kt=pt===r.INT||pt===r.UNSIGNED_INT||j.gpuType===Ko;if(j.isInterleavedBufferAttribute){let mt=j.data,Wt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ze=j.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)g(W.location+Nt,mt.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Nt=0;Nt<W.locationSize;Nt++)b(W.location+Nt,_t/W.locationSize,pt,ct,Wt*wt,(ze+_t/W.locationSize*Nt)*wt,kt)}else{if(j.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt,j.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let mt=0;mt<W.locationSize;mt++)b(W.location+mt,_t/W.locationSize,pt,ct,_t*wt,_t/W.locationSize*mt*wt,kt)}}else if(H!==void 0){let ct=H[$];if(ct!==void 0)switch(ct.length){case 2:r.vertexAttrib2fv(W.location,ct);break;case 3:r.vertexAttrib3fv(W.location,ct);break;case 4:r.vertexAttrib4fv(W.location,ct);break;default:r.vertexAttrib1fv(W.location,ct)}}}}_()}function M(){R();for(let D in i){let k=i[D];for(let I in k){let L=k[I];for(let z in L){let X=L[z];for(let H in X)h(X[H].object),delete X[H];delete L[z]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;let k=i[D.id];for(let I in k){let L=k[I];for(let z in L){let X=L[z];for(let H in X)h(X[H].object),delete X[H];delete L[z]}}delete i[D.id]}function y(D){for(let k in i){let I=i[k];for(let L in I){let z=I[L];if(z[D.id]===void 0)continue;let X=z[D.id];for(let H in X)h(X[H].object),delete X[H];delete z[D.id]}}}function S(D){for(let k in i){let I=i[k],L=D.isInstancedMesh===!0?D.id:0,z=I[L];if(z!==void 0){for(let X in z){let H=z[X];for(let $ in H)h(H[$].object),delete H[$];delete z[X]}delete I[L],Object.keys(I).length===0&&delete i[k]}}}function R(){A(),a=!0,s!==n&&(s=n,l(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function ex(r,t,e){let i;function n(c){i=c}function s(c,l){r.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function ix(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Ui&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Di&&y!==Ni&&!S&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Dt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:w}}function nx(r){let t=this,e=null,i=0,n=!1,s=!1,a=new on,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!n||p===null||p.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,b=_*4,v=g.clippingState||null;c.value=v,v=h(p,f,b,d);for(let M=0;M!==b;++M)v[M]=e[M];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,v=d;b!==x;++b,v+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ed=256,sx=3,rx=20,bd=256,Md=16,ax=3,ox=new F,lx=new qt,Ol=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=ox}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(lx));let m=new mr(i,n,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,Dl(t))}_fromTexture(t,e){t.mapping===zn||t.mapping===ns?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zl(t,!1,!1),i=Math.log2(t)-sx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=cx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Md);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-ax)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(bd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ux());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function hx(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cx(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ux(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fx(r){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===ha||d===ca)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new ba(p.height);return x.fromEquirectangularTexture(r,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ha||d===ca,x=d===zn||d===ns;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Ol(r)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Ol(r)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===ha?f.mapping=zn:d===ca&&(f.mapping=ns),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function dx(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&yn("WebGLRenderer: "+i+" extension not supported."),n}}}function px(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,b=m.count>=65535?Yr:$r,v=new b(Math.ceil(_/3)*6,1),M=v.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,R=0;S<_;S+=3){let A=y[S+0],D=y[S+1],k=y[S+2];M[R++]=A,M[R++]=D,M[R++]=D,M[R++]=k,M[R++]=k,M[R++]=A}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let R=y+0,A=y+1,D=y+2;M[S++]=R,M[S++]=A,M[S++]=A,M[S++]=D,M[S++]=D,M[S++]=R}}v.version=g;let w=s.get(p);w&&t.remove(w),s.set(p,v)}function f(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return s.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function mx(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,f){r.drawElements(i,f,s,u*a),e.update(f,i,1)}function l(u,f,d){d!==0&&(r.drawElementsInstanced(i,f,s,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function gx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function xx(r,t,e){let i=new WeakMap,n=new we;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let R=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let v=o.attributes.position.count*b,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*M*4*u),y=new Ss(w,v,M,u);y.type=Ni,y.needsUpdate=!0;let S=b*4;for(let A=0;A<u;A++){let D=m[A],k=g[A],I=_[A],L=v*M*4*A;for(let z=0;z<D.count;z++){let X=z*S;d===!0&&(n.fromBufferAttribute(D,z),w[L+X+0]=n.x,w[L+X+1]=n.y,w[L+X+2]=n.z,w[L+X+3]=0),p===!0&&(n.fromBufferAttribute(k,z),w[L+X+4]=n.x,w[L+X+5]=n.y,w[L+X+6]=n.z,w[L+X+7]=0),x===!0&&(n.fromBufferAttribute(I,z),w[L+X+8]=n.x,w[L+X+9]=n.y,w[L+X+10]=n.z,w[L+X+11]=I.itemSize===4?n.w:1)}}f={count:u,texture:y,size:new Vt(v,M)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",p),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function _x(r,t,e,i,n){let s=new WeakMap;function a(l){let h=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var yx={[ac]:"LINEAR_TONE_MAPPING",[oc]:"REINHARD_TONE_MAPPING",[lc]:"CINEON_TONE_MAPPING",[hc]:"ACES_FILMIC_TONE_MAPPING",[uc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[cc]:"CUSTOM_TONE_MAPPING"};function vx(r,t,e,i,n,s){let a=new Pi(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new qe;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ne(h,u),d=new $o(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,b=[],v=!1,M=performance.now();this.setSize=function(w,y){a.setSize(w,y),o!==null&&o.setSize(w,y),c!==null&&c.setSize(w,y);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(w,y)}},this.setEffects=function(w){b=w,v=b.length>0&&b[0].isRenderPass===!0;let y=a.width,S=a.height;b.length>0&&o===null&&(o=new Pi(y,S,{type:un,depthBuffer:!1,stencilBuffer:!1}),c=new Pi(y,S,{type:un,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&b.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new Fn(y,S),s===!0&&(l.format=Tn,l.type=Ls)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<b.length;A++){let D=b[A];D.setSize&&D.setSize(y,S),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(w,y){if(m||w.toneMapping===Sn&&b.length===0)return!1;if(_=y,y!==null){let S=y.width,R=y.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Sn,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,m=!0;let y=performance.now(),S=(y-M)/1e3;M=y;let R=a,A=o;for(let D=0;D<b.length;D++){let k=b[D];k.enabled!==!1&&(k.render(w,A,R,S),k.needsSwap!==!1&&(R=A,A=A===o?c:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},Kt.getTransfer(p)===le&&(u.defines.SRGB_TRANSFER="");let D=yx[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(_),w.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var wd=new bi,Sd=new Fn(1,1),Td=new Qr(1),Ed=new Ss,Ad=new Ro,Rd=new jr,id=[],nd=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function br(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=id[n];if(s===void 0&&(s=new Float32Array(n),id[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function $e(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ye(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Gl(r,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function bx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Mx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2fv(this.addr,t),Ye(e,t)}}function wx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;r.uniform3fv(this.addr,t),Ye(e,t)}}function Sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4fv(this.addr,t),Ye(e,t)}}function Tx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;ad.set(i),r.uniformMatrix2fv(this.addr,!1,ad),Ye(e,i)}}function Ex(r,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;rd.set(i),r.uniformMatrix3fv(this.addr,!1,rd),Ye(e,i)}}function Ax(r,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;sd.set(i),r.uniformMatrix4fv(this.addr,!1,sd),Ye(e,i)}}function Rx(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Cx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2iv(this.addr,t),Ye(e,t)}}function Ix(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;r.uniform3iv(this.addr,t),Ye(e,t)}}function Px(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4iv(this.addr,t),Ye(e,t)}}function Lx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function kx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;r.uniform2uiv(this.addr,t),Ye(e,t)}}function Dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;r.uniform3uiv(this.addr,t),Ye(e,t)}}function Nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;r.uniform4uiv(this.addr,t),Ye(e,t)}}function Hl(r){return r.version===0&&(r.compareFunction=wc,r.needsUpdate=!0),r}function Ux(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Hl(Sd):s=wd,e.setTexture2D(t||s,n)}function Fx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ad,n)}function zx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Hl(Td):s=Rd,e.setTextureCube(t||s,n)}function Ox(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ed,n)}function Bx(r){switch(r){case 5126:return bx;case 35664:return Mx;case 35665:return wx;case 35666:return Sx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return kx;case 36295:return Dx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Ox}}function Gx(r,t){r.uniform1fv(this.addr,t)}function Hx(r,t){let e=br(t,this.size,2);r.uniform2fv(this.addr,e)}function Vx(r,t){let e=br(t,this.size,3);r.uniform3fv(this.addr,e)}function Wx(r,t){let e=br(t,this.size,4);r.uniform4fv(this.addr,e)}function Xx(r,t){let e=br(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function qx(r,t){let e=br(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function $x(r,t){let e=br(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Yx(r,t){r.uniform1iv(this.addr,t)}function Zx(r,t){r.uniform2iv(this.addr,t)}function Jx(r,t){r.uniform3iv(this.addr,t)}function Kx(r,t){r.uniform4iv(this.addr,t)}function jx(r,t){r.uniform1uiv(this.addr,t)}function Qx(r,t){r.uniform2uiv(this.addr,t)}function t1(r,t){r.uniform3uiv(this.addr,t)}function e1(r,t){r.uniform4uiv(this.addr,t)}function i1(r,t,e){let i=this.cache,n=t.length,s=Gl(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Hl(Sd):a=wd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function n1(r,t,e){let i=this.cache,n=t.length,s=Gl(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ad,s[a])}function s1(r,t,e){let i=this.cache,n=t.length,s=Gl(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Hl(Td):a=Rd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function r1(r,t,e){let i=this.cache,n=t.length,s=Gl(e,n);$e(i,s)||(r.uniform1iv(this.addr,s),Ye(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Ed,s[a])}function a1(r){switch(r){case 5126:return Gx;case 35664:return Hx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return $x;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Qx;case 36295:return t1;case 36296:return e1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}var Oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},Bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a1(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Uc=/(\w+)(\])?(\[|\.)?/g;function od(r,t){r.seq.push(t),r.map[t.id]=t}function o1(r,t,e){let i=r.name,n=i.length;for(Uc.lastIndex=0;;){let s=Uc.exec(i),a=Uc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){od(e,l===void 0?new Oc(o,r,t):new Bc(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Gc(o),od(e,u)),e=u}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);o1(o,c,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ld(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var l1=37297,h1=0;function c1(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var hd=new Gt;function u1(r){Kt._getMatrix(hd,Kt.workingColorSpace,r);let t=`mat3( ${hd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case Hr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function cd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+c1(r.getShaderSource(t),o)}else return s}function f1(r,t){let e=u1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d1={[ac]:"Linear",[oc]:"Reinhard",[lc]:"Cineon",[hc]:"ACESFilmic",[uc]:"AgX",[fc]:"Neutral",[cc]:"Custom"};function p1(r,t){let e=d1[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new F;function m1(){Kt.getLuminanceCoefficients(Ul);let r=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function x1(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _1(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function va(r){return r!==""}function ud(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(r){return r.replace(y1,v1)}function v1(r,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hc(e)}var b1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(r){return r.replace(b1,M1)}function M1(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function pd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var w1={[oa]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function S1(r){return w1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var T1={[ns]:"ENVMAP_MODE_REFRACTION"};function E1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":T1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A1={[rc]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function R1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":A1[r.combine]||"ENVMAP_BLENDING_NONE"}function C1(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=S1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E1(e),u=R1(e),f=g1(e),d=x1(s),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(va).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(va).join(`
`),m.length>0&&(m+=`
`)):(x=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?p1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,f1("linearToOutputTexel",e.outputColorSpace),m1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=Hc(a),a=ud(a,e),a=fd(a,e),o=Hc(o),o=ud(o,e),o=fd(o,e),a=dd(a),o=dd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===rs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,b=g+m+o,v=ld(n,n.VERTEX_SHADER,_),M=ld(n,n.FRAGMENT_SHADER,b);n.attachShader(p,v),n.attachShader(p,M),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(A){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",k=n.getShaderInfoLog(v)||"",I=n.getShaderInfoLog(M)||"",L=D.trim(),z=k.trim(),X=I.trim(),H=!0,$=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,v,M);else{let W=cd(n,v,"vertex"),j=cd(n,M,"fragment");zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+W+`
`+j)}else L!==""?Dt("WebGLProgram: Program Info Log:",L):(z===""||X==="")&&($=!1);$&&(A.diagnostics={runnable:H,programLog:L,vertexShader:{log:z,prefix:x},fragmentShader:{log:X,prefix:m}})}n.deleteShader(v),n.deleteShader(M),y=new yr(n,p),S=_1(n,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,l1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=M,this}var I1=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wc(t),e.set(t,i)),i}},Wc=class{constructor(t){this.id=I1++,this.code=t,this.usedTimes=0}};function P1(r){return r===ss||r===ga||r===xa}function L1(r,t,e,i,n,s){let a=new Xr,o=new Vc,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,S,R,A,D,k){let I=A.fog,L=D.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||z,X),$=f[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&Dt("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let j=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ct=j!==void 0?j.length:0,_t=0;L.morphAttributes.position!==void 0&&(_t=1),L.morphAttributes.normal!==void 0&&(_t=2),L.morphAttributes.color!==void 0&&(_t=3);let jt,J,pt,wt;if($){let ft=An[$];jt=ft.vertexShader,J=ft.fragmentShader}else{jt=y.vertexShader,J=y.fragmentShader;let ft=o.getVertexShaderStage(y),$t=o.getFragmentShaderStage(y);o.update(y,ft,$t),pt=ft.id,wt=$t.id}let kt=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Wt=D.isInstancedMesh===!0,ze=D.isBatchedMesh===!0,Nt=!!y.map,de=!!y.matcap,Te=!!H,Qt=Te&&H.isPMREMTexture===!0,ii=!!y.aoMap,ke=!!y.lightMap,Oi=!!y.bumpMap&&y.wireframe===!1,Ee=!!y.normalMap,Qi=!!y.displacementMap,ni=!!y.emissiveMap,Ei=!!y.metalnessMap,Bi=!!y.roughnessMap,Gi=y.anisotropy>0,U=y.clearcoat>0,Hi=y.diffuseRoughness>0,Ae=y.dispersion>0,Re=y.retroreflectivity>0,rt=y.iridescence>0,We=y.sheen>0,Ut=y.transmission>0,Ht=Gi&&!!y.anisotropyMap,C=U&&!!y.clearcoatMap,T=U&&!!y.clearcoatNormalMap,O=U&&!!y.clearcoatRoughnessMap,Q=Hi&&!!y.diffuseRoughnessMap,K=rt&&!!y.iridescenceMap,nt=rt&&!!y.iridescenceThicknessMap,at=We&&!!y.sheenColorMap,Y=We&&!!y.sheenRoughnessMap,Z=!!y.specularMap,st=!!y.specularColorMap,bt=!!y.specularIntensityMap,P=Ut&&!!y.transmissionMap,q=Ut&&!!y.thicknessMap,tt=!!y.gradientMap,it=!!y.alphaMap,ht=y.alphaTest>0,ut=!!y.alphaHash,Ft=!!y.extensions,et=Sn;y.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(et=r.toneMapping);let Xt=Qt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Rt={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:jt,fragmentShader:J,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:ze,batchingColor:ze&&D._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&D.instanceColor!==null,instancingMorph:Wt&&D.morphTexture!==null,outputColorSpace:kt===null?r.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Nt,matcap:de,envMap:Te,envMapMode:Te&&H.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Xt.length-1:null,envMapSize:Qt?Xt[0].width:null,aoMap:ii,lightMap:ke,bumpMap:Oi,normalMap:Ee,displacementMap:Qi,emissiveMap:ni,normalMapObjectSpace:Ee&&y.normalMapType===Uf,normalMapTangentSpace:Ee&&y.normalMapType===vc,packedNormalMap:Ee&&y.normalMapType===vc&&P1(y.normalMap.format),metalnessMap:Ei,roughnessMap:Bi,anisotropy:Gi,anisotropyMap:Ht,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:O,diffuseRoughness:Hi,diffuseRoughnessMap:Q,dispersion:Ae,retroreflection:Re,iridescence:rt,iridescenceMap:K,iridescenceThicknessMap:nt,sheen:We,sheenColorMap:at,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:st,specularIntensityMap:bt,transmission:Ut,transmissionMap:P,thicknessMap:q,gradientMap:tt,opaque:y.transparent===!1&&y.blending===xr&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:ut,combine:y.combine,mapUv:Nt&&d(y.map.channel),aoMapUv:ii&&d(y.aoMap.channel),lightMapUv:ke&&d(y.lightMap.channel),bumpMapUv:Oi&&d(y.bumpMap.channel),normalMapUv:Ee&&d(y.normalMap.channel),displacementMapUv:Qi&&d(y.displacementMap.channel),emissiveMapUv:ni&&d(y.emissiveMap.channel),metalnessMapUv:Ei&&d(y.metalnessMap.channel),roughnessMapUv:Bi&&d(y.roughnessMap.channel),anisotropyMapUv:Ht&&d(y.anisotropyMap.channel),clearcoatMapUv:C&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:at&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(y.sheenRoughnessMap.channel),specularMapUv:Z&&d(y.specularMap.channel),specularColorMapUv:st&&d(y.specularColorMap.channel),specularIntensityMapUv:bt&&d(y.specularIntensityMap.channel),transmissionMapUv:P&&d(y.transmissionMap.channel),thicknessMapUv:q&&d(y.thicknessMap.channel),alphaMapUv:it&&d(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ee||Gi),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Nt||it),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&Ee===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(ft=>ft.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:et,decodeVideoTexture:Nt&&y.map.isVideoTexture===!0&&Kt.getTransfer(y.map.colorSpace)===le,decodeVideoTextureEmissive:ni&&y.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(y.emissiveMap.colorSpace)===le,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xi,flipSided:y.side===ri,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ft&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&y.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let S=f[y.type],R;if(S){let A=An[S];R=Zf.clone(A.uniforms)}else R=y.uniforms;return R}function b(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new C1(r,S,y,n),l.push(R),h.set(S,R)),R}function v(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:l,dispose:w}}function k1(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function D1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function md(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function gd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let _=r[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},r[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function c(f,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let b=o(f,d,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function l(f,d,p,x,m,g){let _=o(f,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||D1),i.length>1&&i.sort(d||md),n.length>1&&n.sort(d||md)}function u(){for(let f=t,d=r.length;f<d;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:c,unshift:l,finish:u,sort:h}}function N1(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new gd,r.set(i,[a])):n>=s.length?(a=new gd,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function U1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new qt};break;case"SpotLight":e={position:new F,direction:new F,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new F,halfWidth:new F,halfHeight:new F};break}return r[t.id]=e,e}}}function F1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var z1=0;function O1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function B1(r){let t=new U1,e=F1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,s=new ie,a=new ie;function o(l){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,_=0,b=0,v=0,M=0,w=0,y=0,S=0,R=0;l.sort(O1);for(let D=0,k=l.length;D<k;D++){let I=l[D],L=I.color,z=I.intensity,X=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ss?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=L.r*z,u+=L.g*z,f+=L.b*z;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=H;let ct=W.getViewportCount();for(let _t=0;_t<ct;_t++)i.sunShadowMatrix[x+_t]=W.getMatrix(_t),i.sunShadowCascade[x+_t]=W._cascadeData[_t];x+=ct,p++}i.sun[d]=$,d++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=I.shadow.matrix,M++}i.directional[m]=$,m++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(L).multiplyScalar(z),$.distance=X,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[_]=$;let W=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[_]=W.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=H,y++}_++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(L).multiplyScalar(z),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=$,b++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=$,g++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(z),$.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[v]=$,v++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==b||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==M||A.numPointShadows!==w||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=b,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=M,A.numPointShadows=w,A.numSpotShadows=y,A.numSpotMaps=S,i.version=z1++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let v=l[_];if(v.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),f++}else if(v.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),a.identity(),s.copy(v.matrixWorld),s.premultiply(g),a.extractRotation(s),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function xd(r){let t=new B1(r),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function G1(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new xd(r),t.set(n,[o])):s>=a.length?(o=new xd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,W1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],X1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],_d=new ie,ya=new F,Fc=new F;function q1(r,t,e){let i=new Un,n=new Vt,s=new Vt,a=new we,o=new No,c=new Uo,l={},h=e.maxTextureSize,u={[is]:ri,[ri]:is,[xi]:xi},f=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:H1,fragmentShader:V1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new qe;p.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let g=this.type;this.render=function(w,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===df&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let R=r.getRenderTarget(),A=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Cs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=g!==this.type;I&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=w.length;L<z;L++){let X=w[L],H=X.shadow;if(H===void 0){Dt("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let $=H.getFrameExtents();n.multiply($),s.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/$.x),n.x=s.x*$.x,H.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/$.y),n.y=s.y*$.y,H.mapSize.y=s.y));let W=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===gr){if(X.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Pi(n.x,n.y,{format:ss,type:un,minFilter:gi,magFilter:gi,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new Fn(n.x,n.y,Ni),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=vn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Me,H.map.depthTexture.magFilter=Me}else X.isPointLight?(H.map=new ba(n.x),H.map.depthTexture=new Qr(n.x,cn)):(H.map=new Pi(n.x,n.y),H.map.depthTexture=new Fn(n.x,n.y,cn)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=vn,this.type===oa?(H.map.depthTexture.compareFunction=W?Mc:bc,H.map.depthTexture.minFilter=gi,H.map.depthTexture.magFilter=gi):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Me,H.map.depthTexture.magFilter=Me);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,S);let ct=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let _t=0;_t<j;_t++){let jt=H.getCamera(_t);if(X.isPointLight){let J=H.camera,pt=H.matrix,wt=X.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),ya.setFromMatrixPosition(X.matrixWorld),J.position.copy(ya),Fc.copy(J.position),Fc.add(W1[_t]),J.up.copy(X1[_t]),J.lookAt(Fc),J.updateMatrixWorld(),pt.makeTranslation(-ya.x,-ya.y,-ya.z),_d.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(_d,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,_t),r.clear();else{_t===0&&(r.setRenderTarget(H.map),r.clear());let J=H.getViewport(_t);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),k.viewport(a)}i=H.getFrustum(_t),v(y,S,jt,X,ct,this.type)}H.isPointLightShadow!==!0&&this.type===gr&&_(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(R,A,D)};function _(w,y){let S=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pi(n.x,n.y,{format:ss,type:un}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(y,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(y,null,S,d,x,null)}function b(w,y,S,R){let A=null,D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?c:o,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=A.uuid,I=y.uuid,L=l[k];L===void 0&&(L={},l[k]=L);let z=L[I];z===void 0&&(z=A.clone(),L[I]=z,y.addEventListener("dispose",M)),A=z}if(A.visible=y.visible,A.wireframe=y.wireframe,R===gr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=r.properties.get(A);k.light=S}return A}function v(w,y,S,R,A,D){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===gr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let L=t.update(w),z=w.material;if(Array.isArray(z)){let X=L.groups;for(let H=0,$=X.length;H<$;H++){let W=X[H],j=z[W.materialIndex];if(j&&j.visible){let ct=b(w,j,R,D);w.onBeforeShadow(r,w,y,S,L,ct,W),r.renderBufferDirect(S,null,L,ct,w,W),w.onAfterShadow(r,w,y,S,L,ct,W)}}}else if(z.visible){let X=b(w,z,R,D);w.onBeforeShadow(r,w,y,S,L,X,null),r.renderBufferDirect(S,null,L,X,w,null),w.onAfterShadow(r,w,y,S,L,X,null)}}let I=w.children;for(let L=0,z=I.length;L<z;L++)v(I[L],y,S,R,A,D)}function M(w){w.target.removeEventListener("dispose",M);for(let S in l){let R=l[S],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function $1(r,t){function e(){let P=!1,q=new we,tt=null,it=new we(0,0,0,0);return{setMask:function(ht){tt!==ht&&!P&&(r.colorMask(ht,ht,ht,ht),tt=ht)},setLocked:function(ht){P=ht},setClear:function(ht,ut,Ft,et,Xt){Xt===!0&&(ht*=et,ut*=et,Ft*=et),q.set(ht,ut,Ft,et),it.equals(q)===!1&&(r.clearColor(ht,ut,Ft,et),it.copy(q))},reset:function(){P=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let P=!1,q=!1,tt=null,it=null,ht=null;return{setReversed:function(ut){if(q!==ut){let Ft=t.get("EXT_clip_control");ut?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),q=ut;let et=ht;ht=null,this.setClear(et)}},getReversed:function(){return q},setTest:function(ut){ut?mt(r.DEPTH_TEST):Wt(r.DEPTH_TEST)},setMask:function(ut){tt!==ut&&!P&&(r.depthMask(ut),tt=ut)},setFunc:function(ut){if(q&&(ut=$f[ut]),it!==ut){switch(ut){case go:r.depthFunc(r.NEVER);break;case xo:r.depthFunc(r.ALWAYS);break;case _o:r.depthFunc(r.LESS);break;case ar:r.depthFunc(r.LEQUAL);break;case yo:r.depthFunc(r.EQUAL);break;case vo:r.depthFunc(r.GEQUAL);break;case bo:r.depthFunc(r.GREATER);break;case Mo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}it=ut}},setLocked:function(ut){P=ut},setClear:function(ut){ht!==ut&&(ht=ut,q&&(ut=1-ut),r.clearDepth(ut))},reset:function(){P=!1,tt=null,it=null,ht=null,q=!1}}}function n(){let P=!1,q=null,tt=null,it=null,ht=null,ut=null,Ft=null,et=null,Xt=null;return{setTest:function(Rt){P||(Rt?mt(r.STENCIL_TEST):Wt(r.STENCIL_TEST))},setMask:function(Rt){q!==Rt&&!P&&(r.stencilMask(Rt),q=Rt)},setFunc:function(Rt,ft,$t){(tt!==Rt||it!==ft||ht!==$t)&&(r.stencilFunc(Rt,ft,$t),tt=Rt,it=ft,ht=$t)},setOp:function(Rt,ft,$t){(ut!==Rt||Ft!==ft||et!==$t)&&(r.stencilOp(Rt,ft,$t),ut=Rt,Ft=ft,et=$t)},setLocked:function(Rt){P=Rt},setClear:function(Rt){Xt!==Rt&&(r.clearStencil(Rt),Xt=Rt)},reset:function(){P=!1,q=null,tt=null,it=null,ht=null,ut=null,Ft=null,et=null,Xt=null}}}let s=new e,a=new i,o=new n,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,v=null,M=null,w=null,y=null,S=new qt(0,0,0),R=0,A=!1,D=null,k=null,I=null,L=null,z=null,X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=$>=2);let j=null,ct={},_t=r.getParameter(r.SCISSOR_BOX),jt=r.getParameter(r.VIEWPORT),J=new we().fromArray(_t),pt=new we().fromArray(jt);function wt(P,q,tt,it){let ht=new Uint8Array(4),ut=r.createTexture();r.bindTexture(P,ut),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ft=0;Ft<tt;Ft++)P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?r.texImage3D(q,0,r.RGBA,1,1,it,0,r.RGBA,r.UNSIGNED_BYTE,ht):r.texImage2D(q+Ft,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ht);return ut}let kt={};kt[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),kt[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),kt[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(r.DEPTH_TEST),a.setFunc(ar),Ee(!1),Qi(tc),mt(r.CULL_FACE),ke(Cs);function mt(P){h[P]!==!0&&(r.enable(P),h[P]=!0)}function Wt(P){h[P]!==!1&&(r.disable(P),h[P]=!1)}function ze(P,q){return P===r.FRAMEBUFFER?f[r.DRAW_FRAMEBUFFER]===q&&f[r.READ_FRAMEBUFFER]===q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,q),f[r.DRAW_FRAMEBUFFER]=q,f[r.READ_FRAMEBUFFER]=q,!0):f[P]===q?!1:(r.bindFramebuffer(P,q),f[P]=q,!0)}function Nt(P){return P===r.FRAMEBUFFER&&(P=r.DRAW_FRAMEBUFFER),f[P]||null}function de(P,q){let tt=p,it=!1;if(P){tt=d.get(q),tt===void 0&&(tt=[],d.set(q,tt));let ht=P.textures;if(tt.length!==ht.length||tt[0]!==r.COLOR_ATTACHMENT0){for(let ut=0,Ft=ht.length;ut<Ft;ut++)tt[ut]=r.COLOR_ATTACHMENT0+ut;tt.length=ht.length,it=!0}}else tt[0]!==r.BACK&&(tt[0]=r.BACK,it=!0);it&&r.drawBuffers(tt)}function Te(P){return x!==P?(r.useProgram(P),x=P,!0):!1}let Qt={[Is]:r.FUNC_ADD,[mf]:r.FUNC_SUBTRACT,[gf]:r.FUNC_REVERSE_SUBTRACT};Qt[xf]=r.MIN,Qt[_f]=r.MAX;let ii={[yf]:r.ZERO,[vf]:r.ONE,[bf]:r.SRC_COLOR,[nc]:r.SRC_ALPHA,[Af]:r.SRC_ALPHA_SATURATE,[Tf]:r.DST_COLOR,[wf]:r.DST_ALPHA,[Mf]:r.ONE_MINUS_SRC_COLOR,[sc]:r.ONE_MINUS_SRC_ALPHA,[Ef]:r.ONE_MINUS_DST_COLOR,[Sf]:r.ONE_MINUS_DST_ALPHA,[Rf]:r.CONSTANT_COLOR,[Cf]:r.ONE_MINUS_CONSTANT_COLOR,[If]:r.CONSTANT_ALPHA,[Pf]:r.ONE_MINUS_CONSTANT_ALPHA};function ke(P,q,tt,it,ht,ut,Ft,et,Xt,Rt){if(P===Cs){m===!0&&(Wt(r.BLEND),m=!1);return}if(m===!1&&(mt(r.BLEND),m=!0),P!==pf){if(P!==g||Rt!==A){if((_!==Is||M!==Is)&&(r.blendEquation(r.FUNC_ADD),_=Is,M=Is),Rt)switch(P){case xr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case la:r.blendFunc(r.ONE,r.ONE);break;case ec:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ic:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:zt("WebGLState: Invalid blending: ",P);break}else switch(P){case xr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case la:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ec:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",P);break}b=null,v=null,w=null,y=null,S.set(0,0,0),R=0,g=P,A=Rt}return}ht=ht||q,ut=ut||tt,Ft=Ft||it,(q!==_||ht!==M)&&(r.blendEquationSeparate(Qt[q],Qt[ht]),_=q,M=ht),(tt!==b||it!==v||ut!==w||Ft!==y)&&(r.blendFuncSeparate(ii[tt],ii[it],ii[ut],ii[Ft]),b=tt,v=it,w=ut,y=Ft),(et.equals(S)===!1||Xt!==R)&&(r.blendColor(et.r,et.g,et.b,Xt),S.copy(et),R=Xt),g=P,A=!1}function Oi(P,q){P.side===xi?Wt(r.CULL_FACE):mt(r.CULL_FACE);let tt=P.side===ri;q&&(tt=!tt),Ee(tt),P.blending===xr&&P.transparent===!1?ke(Cs):ke(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);let it=P.stencilWrite;o.setTest(it),it&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ei(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(r.SAMPLE_ALPHA_TO_COVERAGE):Wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(P){D!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),D=P)}function Qi(P){P!==uf?(mt(r.CULL_FACE),P!==k&&(P===tc?r.cullFace(r.BACK):P===ff?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Wt(r.CULL_FACE),k=P}function ni(P){P!==I&&(H&&r.lineWidth(P),I=P)}function Ei(P,q,tt){P?(mt(r.POLYGON_OFFSET_FILL),(L!==q||z!==tt)&&(L=q,z=tt,a.getReversed()&&(q=-q,tt=-tt),r.polygonOffset(q,tt))):Wt(r.POLYGON_OFFSET_FILL)}function Bi(P){P?mt(r.SCISSOR_TEST):Wt(r.SCISSOR_TEST)}function Gi(P){P===void 0&&(P=r.TEXTURE0+X-1),j!==P&&(r.activeTexture(P),j=P)}function U(P,q,tt){tt===void 0&&(j===null?tt=r.TEXTURE0+X-1:tt=j);let it=ct[tt];it===void 0&&(it={type:void 0,texture:void 0},ct[tt]=it),(it.type!==P||it.texture!==q)&&(j!==tt&&(r.activeTexture(tt),j=tt),r.bindTexture(P,q||kt[P]),it.type=P,it.texture=q)}function Hi(){let P=ct[j];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ae(){try{r.compressedTexImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Re(){try{r.compressedTexImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function rt(){try{r.texSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function We(){try{r.texSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function Ut(){try{r.compressedTexSubImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Ht(){try{r.compressedTexSubImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function C(){try{r.texStorage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function T(){try{r.texStorage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function O(){try{r.texImage2D(...arguments)}catch(P){zt("WebGLState:",P)}}function Q(){try{r.texImage3D(...arguments)}catch(P){zt("WebGLState:",P)}}function K(P){return u[P]!==void 0?u[P]:r.getParameter(P)}function nt(P,q){u[P]!==q&&(r.pixelStorei(P,q),u[P]=q)}function at(P){J.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function Y(P){pt.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),pt.copy(P))}function Z(P,q){let tt=l.get(q);tt===void 0&&(tt=new WeakMap,l.set(q,tt));let it=tt.get(P);it===void 0&&(it=r.getUniformBlockIndex(q,P.name),r.uniformBlockBinding(q,it,it),tt.set(P,it))}function st(P,q,tt){let ht=l.get(q).get(P);c[ht]!==tt&&(r.bindBufferBase(r.UNIFORM_BUFFER,ht,tt),c[ht]=tt)}function bt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ct={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,b=null,v=null,M=null,w=null,y=null,S=new qt(0,0,0),R=0,A=!1,D=null,k=null,I=null,L=null,z=null,J.set(0,0,r.canvas.width,r.canvas.height),pt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:mt,disable:Wt,bindFramebuffer:ze,getBoundFramebuffer:Nt,drawBuffers:de,useProgram:Te,setBlending:ke,setMaterial:Oi,setFlipSided:Ee,setCullFace:Qi,setLineWidth:ni,setPolygonOffset:Ei,setScissorTest:Bi,activeTexture:Gi,bindTexture:U,unbindTexture:Hi,compressedTexImage2D:Ae,compressedTexImage3D:Re,texImage2D:O,texImage3D:Q,pixelStorei:nt,getParameter:K,updateUBOMapping:Z,uniformBlockBinding:st,texStorage2D:C,texStorage3D:T,texSubImage2D:rt,texSubImage3D:We,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ht,scissor:at,viewport:Y,reset:bt}}function Y1(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):Wr("canvas")}function _(C,T,O){let Q=1,K=Ht(C);if((K.width>O||K.height>O)&&(Q=O/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let nt=Math.floor(Q*K.width),at=Math.floor(Q*K.height);f===void 0&&(f=g(nt,at));let Y=T?g(nt,at):f;return Y.width=nt,Y.height=at,Y.getContext("2d").drawImage(C,0,0,nt,at),Dt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+nt+"x"+at+")."),Y}else return"data"in C&&Dt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function b(C){return C.type===Ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){r.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(C,T,O,Q,K,nt=!1){if(C!==null){if(r[C]!==void 0)return r[C];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let at;Q&&(at=t.get("EXT_texture_norm16"),at||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===r.RED&&(O===r.FLOAT&&(Y=r.R32F),O===r.HALF_FLOAT&&(Y=r.R16F),O===r.UNSIGNED_BYTE&&(Y=r.R8),O===r.UNSIGNED_SHORT&&at&&(Y=at.R16_EXT),O===r.SHORT&&at&&(Y=at.R16_SNORM_EXT)),T===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.R8UI),O===r.UNSIGNED_SHORT&&(Y=r.R16UI),O===r.UNSIGNED_INT&&(Y=r.R32UI),O===r.BYTE&&(Y=r.R8I),O===r.SHORT&&(Y=r.R16I),O===r.INT&&(Y=r.R32I)),T===r.RG&&(O===r.FLOAT&&(Y=r.RG32F),O===r.HALF_FLOAT&&(Y=r.RG16F),O===r.UNSIGNED_BYTE&&(Y=r.RG8),O===r.UNSIGNED_SHORT&&at&&(Y=at.RG16_EXT),O===r.SHORT&&at&&(Y=at.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RG8UI),O===r.UNSIGNED_SHORT&&(Y=r.RG16UI),O===r.UNSIGNED_INT&&(Y=r.RG32UI),O===r.BYTE&&(Y=r.RG8I),O===r.SHORT&&(Y=r.RG16I),O===r.INT&&(Y=r.RG32I)),T===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),O===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),O===r.UNSIGNED_INT&&(Y=r.RGB32UI),O===r.BYTE&&(Y=r.RGB8I),O===r.SHORT&&(Y=r.RGB16I),O===r.INT&&(Y=r.RGB32I)),T===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),O===r.UNSIGNED_INT&&(Y=r.RGBA32UI),O===r.BYTE&&(Y=r.RGBA8I),O===r.SHORT&&(Y=r.RGBA16I),O===r.INT&&(Y=r.RGBA32I)),T===r.RGB&&(O===r.UNSIGNED_SHORT&&at&&(Y=at.RGB16_EXT),O===r.SHORT&&at&&(Y=at.RGB16_SNORM_EXT),O===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),T===r.RGBA){let Z=nt?Hr:Kt.getTransfer(K);O===r.FLOAT&&(Y=r.RGBA32F),O===r.HALF_FLOAT&&(Y=r.RGBA16F),O===r.UNSIGNED_BYTE&&(Y=Z===le?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT&&at&&(Y=at.RGBA16_EXT),O===r.SHORT&&at&&(Y=at.RGBA16_SNORM_EXT),O===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(C,T){let O;return C?T===null||T===cn||T===Ls?O=r.DEPTH24_STENCIL8:T===Ni?O=r.DEPTH32F_STENCIL8:T===_r&&(O=r.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cn||T===Ls?O=r.DEPTH_COMPONENT24:T===Ni?O=r.DEPTH_COMPONENT32F:T===_r&&(O=r.DEPTH_COMPONENT16),O}function S(C,T){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Me&&C.minFilter!==gi?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);i.get(C).__ref=T,p.add(T),x.register(C,T,T)}function A(C){let T=i.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function D(C){I(C.target)}function k(C){L(C.target)}function I(C){C.removeEventListener("dispose",D),A(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",k),A(C),$(C)}function z(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):I(T))}p.clear(),u.clear()}function X(C){let T=i.get(C);if(T.__webglInit===void 0)return;let O=C.source,Q=d.get(O);if(Q){let K=Q[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(C),Object.keys(Q).length===0&&d.delete(O)}i.remove(C)}function H(C){let T=i.get(C);r.deleteTexture(T.__webglTexture);let O=C.source,Q=d.get(O);delete Q[T.__cacheKey],a.memory.textures--}function $(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&I(O),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let nt=0;nt<T.__webglFramebuffer[K].length;nt++)r.deleteFramebuffer(T.__webglFramebuffer[K][nt]);else r.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)r.deleteFramebuffer(T.__webglFramebuffer[K]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=C.textures;for(let K=0,nt=Q.length;K<nt;K++){let at=i.get(Q[K]);at.__webglTexture&&(r.deleteTexture(at.__webglTexture),a.memory.textures--),i.remove(Q[K])}i.remove(C)}let W=0;function j(){W=0}function ct(){return W}function _t(C){W=C}function jt(){let C=W;return C>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,C}function J(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function pt(C,T){let O=i.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let Q=C.image;if(Q===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(O,C,T);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+T)}function wt(C,T){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){ke(O,C,T);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+T)}function kt(C,T){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){ke(O,C,T);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+T)}function mt(C,T){let O=i.get(C);if(C.version>0&&O.__version!==C.version){Oi(O,C,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+T)}let Wt={[or]:r.REPEAT,[_n]:r.CLAMP_TO_EDGE,[wo]:r.MIRRORED_REPEAT},ze={[Me]:r.NEAREST,[Jo]:r.NEAREST_MIPMAP_NEAREST,[ua]:r.NEAREST_MIPMAP_LINEAR,[gi]:r.LINEAR,[Df]:r.LINEAR_MIPMAP_NEAREST,[Ps]:r.LINEAR_MIPMAP_LINEAR},Nt={[zf]:r.NEVER,[wc]:r.ALWAYS,[Of]:r.LESS,[bc]:r.LEQUAL,[Bf]:r.EQUAL,[Mc]:r.GEQUAL,[Gf]:r.GREATER,[Hf]:r.NOTEQUAL};function de(C,T){let O=T.magFilter,Q=T.minFilter;if(T.type===Ni&&T.format!==vn&&T.format!==Tn&&t.has("OES_texture_float_linear")===!1&&((O!==Me||Q!==Me&&Q!==Jo)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Me,Q=Q!==Me&&Q!==gi&&T.mipmaps.length>0?Jo:Me),r.texParameteri(C,r.TEXTURE_WRAP_S,Wt[T.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Wt[T.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Wt[T.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,ze[O]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,ze[Q]),T.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Me||T.minFilter!==ua&&T.minFilter!==Ps||T.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Te(C,T){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",D),R(T));let Q=T.source,K=d.get(Q);K===void 0&&(K={},d.set(Q,K));let nt=J(T);if(nt!==C.__cacheKey){K[nt]===void 0&&(K[nt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[nt].usedTimes++;let at=K[C.__cacheKey];at!==void 0&&(K[C.__cacheKey].usedTimes--,at.usedTimes===0&&H(T)),C.__cacheKey=nt,C.__webglTexture=K[nt].texture}return O}function Qt(C,T,O){return Math.floor(Math.floor(C/O)/T)}function ii(C,T,O,Q){let nt=C.updateRanges;if(nt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,O,Q,T.data);else{nt.sort((bt,P)=>bt.start-P.start);let at=0;for(let bt=1;bt<nt.length;bt++){let P=nt[at],q=nt[bt],tt=P.start+P.count,it=Qt(q.start,T.width,4),ht=Qt(P.start,T.width,4);q.start<=tt+1&&it===ht&&Qt(q.start+q.count-1,T.width,4)===it?P.count=Math.max(P.count,q.start+q.count-P.start):(++at,nt[at]=q)}nt.length=at+1;let Y=e.getParameter(r.UNPACK_ROW_LENGTH),Z=e.getParameter(r.UNPACK_SKIP_PIXELS),st=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let bt=0,P=nt.length;bt<P;bt++){let q=nt[bt],tt=Math.floor(q.start/4),it=Math.ceil(q.count/4),ht=tt%T.width,ut=Math.floor(tt/T.width),Ft=it,et=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(r.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(r.TEXTURE_2D,0,ht,ut,Ft,et,O,Q,T.data)}C.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Y),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(r.UNPACK_SKIP_ROWS,st)}}function ke(C,T,O){let Q=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=r.TEXTURE_3D);let K=Te(C,T),nt=T.source;e.bindTexture(Q,C.__webglTexture,r.TEXTURE0+O);let at=i.get(nt);if(nt.version!==at.__version||K===!0){if(e.activeTexture(r.TEXTURE0+O),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let et=Kt.getPrimaries(Kt.workingColorSpace),Xt=T.colorSpace===On?null:Kt.getPrimaries(T.colorSpace),Rt=T.colorSpace===On||et===Xt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let Z=_(T.image,!1,n.maxTextureSize);Z=Ut(T,Z);let st=s.convert(T.format,T.colorSpace),bt=s.convert(T.type),P=w(T.internalFormat,st,bt,T.normalized,T.colorSpace,T.isVideoTexture);de(Q,T);let q,tt=T.mipmaps,it=T.isVideoTexture!==!0,ht=at.__version===void 0||K===!0,ut=nt.dataReady,Ft=S(T,Z);if(T.isDepthTexture)P=y(T.format===Tn,T.type),ht&&(it?e.texStorage2D(r.TEXTURE_2D,1,P,Z.width,Z.height):e.texImage2D(r.TEXTURE_2D,0,P,Z.width,Z.height,0,st,bt,null));else if(T.isDataTexture)if(tt.length>0){it&&ht&&e.texStorage2D(r.TEXTURE_2D,Ft,P,tt[0].width,tt[0].height);for(let et=0,Xt=tt.length;et<Xt;et++)q=tt[et],it?ut&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,q.width,q.height,st,bt,q.data):e.texImage2D(r.TEXTURE_2D,et,P,q.width,q.height,0,st,bt,q.data);T.generateMipmaps=!1}else it?(ht&&e.texStorage2D(r.TEXTURE_2D,Ft,P,Z.width,Z.height),ut&&ii(T,Z,st,bt)):e.texImage2D(r.TEXTURE_2D,0,P,Z.width,Z.height,0,st,bt,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ft,P,tt[0].width,tt[0].height,Z.depth);for(let et=0,Xt=tt.length;et<Xt;et++)if(q=tt[et],T.format!==Ui)if(st!==null)if(it){if(ut)if(T.layerUpdates.size>0){let Rt=Ic(q.width,q.height,T.format,T.type);for(let ft of T.layerUpdates){let $t=q.data.subarray(ft*Rt/q.data.BYTES_PER_ELEMENT,(ft+1)*Rt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,ft,q.width,q.height,1,st,$t)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,Z.depth,st,q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,et,P,q.width,q.height,Z.depth,0,q.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ut&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,Z.depth,st,bt,q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,et,P,q.width,q.height,Z.depth,0,st,bt,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(r.TEXTURE_2D,Ft,P,tt[0].width,tt[0].height);for(let et=0,Xt=tt.length;et<Xt;et++)q=tt[et],T.format!==Ui?st!==null?it?ut&&e.compressedTexSubImage2D(r.TEXTURE_2D,et,0,0,q.width,q.height,st,q.data):e.compressedTexImage2D(r.TEXTURE_2D,et,P,q.width,q.height,0,q.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ut&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,q.width,q.height,st,bt,q.data):e.texImage2D(r.TEXTURE_2D,et,P,q.width,q.height,0,st,bt,q.data)}else if(T.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ft,P,Z.width,Z.height,Z.depth),ut)if(T.layerUpdates.size>0){let et=Ic(Z.width,Z.height,T.format,T.type);for(let Xt of T.layerUpdates){let Rt=Z.data.subarray(Xt*et/Z.data.BYTES_PER_ELEMENT,(Xt+1)*et/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Xt,Z.width,Z.height,1,st,bt,Rt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,st,bt,Z.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,st,bt,Z.data);else if(T.isData3DTexture)it?(ht&&e.texStorage3D(r.TEXTURE_3D,Ft,P,Z.width,Z.height,Z.depth),ut&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,st,bt,Z.data)):e.texImage3D(r.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,st,bt,Z.data);else if(T.isFramebufferTexture){if(ht)if(it)e.texStorage2D(r.TEXTURE_2D,Ft,P,Z.width,Z.height);else{let et=Z.width,Xt=Z.height;for(let Rt=0;Rt<Ft;Rt++)e.texImage2D(r.TEXTURE_2D,Rt,P,et,Xt,0,st,bt,null),et>>=1,Xt>>=1}}else if(T.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let et=r.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==et){et.appendChild(Z),u.add(T),et.onpaint=$t=>{let Oe=$t.changedElements;for(let tn of u)Oe.includes(tn.image)&&(tn.needsUpdate=!0)},et.requestPaint();return}let Xt;try{Xt=et.getElementImageDefaultSize(Z)}catch($t){if($t.name!=="InvalidStateError")throw $t;et.requestPaint();return}let Rt=Math.ceil(Xt.width),ft=Math.ceil(Xt.height);if(Rt===0||ft===0)return;(ht||C.__width!==Rt||C.__height!==ft)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Rt,ft,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=Rt,C.__height=ft),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Z,{width:Rt,height:ft}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ht){let et=Ht(tt[0]);e.texStorage2D(r.TEXTURE_2D,Ft,P,et.width,et.height)}for(let et=0,Xt=tt.length;et<Xt;et++)q=tt[et],it?ut&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,st,bt,q):e.texImage2D(r.TEXTURE_2D,et,P,st,bt,q);T.generateMipmaps=!1}else if(it){if(ht){let et=Ht(Z);e.texStorage2D(r.TEXTURE_2D,Ft,P,et.width,et.height)}ut&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st,bt,Z)}else e.texImage2D(r.TEXTURE_2D,0,P,st,bt,Z);b(T)&&T.mipmapsAutoUpdate===!0&&v(Q),at.__version=nt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Oi(C,T,O){if(T.image.length!==6)return;let Q=Te(C,T),K=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+O);let nt=i.get(K);if(K.version!==nt.__version||Q===!0){e.activeTexture(r.TEXTURE0+O);let at=Kt.getPrimaries(Kt.workingColorSpace),Y=T.colorSpace===On?null:Kt.getPrimaries(T.colorSpace),Z=T.colorSpace===On||at===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let st=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,P=[];for(let ft=0;ft<6;ft++)!st&&!bt?P[ft]=_(T.image[ft],!0,n.maxCubemapSize):P[ft]=bt?T.image[ft].image:T.image[ft],P[ft]=Ut(T,P[ft]);let q=P[0],tt=s.convert(T.format,T.colorSpace),it=s.convert(T.type),ht=w(T.internalFormat,tt,it,T.normalized,T.colorSpace),ut=T.isVideoTexture!==!0,Ft=nt.__version===void 0||Q===!0,et=K.dataReady,Xt=S(T,q);de(r.TEXTURE_CUBE_MAP,T);let Rt;if(T.isDepthTexture){if(ht=y(T.format===Tn,T.type),Ft)if(ut)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let ft=0;ft<6;ft++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,q.width,q.height,0,tt,it,null)}else if(st){ut&&Ft&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Xt,ht,q.width,q.height);for(let ft=0;ft<6;ft++){Rt=P[ft].mipmaps;for(let $t=0;$t<Rt.length;$t++){let Oe=Rt[$t];T.format!==Ui?tt!==null?ut?et&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,$t,0,0,Oe.width,Oe.height,tt,Oe.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,$t,ht,Oe.width,Oe.height,0,Oe.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,$t,0,0,Oe.width,Oe.height,tt,it,Oe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,$t,ht,Oe.width,Oe.height,0,tt,it,Oe.data)}}}else{if(Rt=T.mipmaps,ut&&Ft){Rt.length>0&&Xt++;let ft=Ht(P[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Xt,ht,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(bt){ut?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,P[ft].width,P[ft].height,tt,it,P[ft].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,P[ft].width,P[ft].height,0,tt,it,P[ft].data);for(let $t=0;$t<Rt.length;$t++){let tn=Rt[$t].image[ft].image;ut?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,$t+1,0,0,tn.width,tn.height,tt,it,tn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,$t+1,ht,tn.width,tn.height,0,tt,it,tn.data)}}else{ut?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,tt,it,P[ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,tt,it,P[ft]);for(let $t=0;$t<Rt.length;$t++){let Oe=Rt[$t];ut?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,$t+1,0,0,tt,it,Oe.image[ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,$t+1,ht,tt,it,Oe.image[ft])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(r.TEXTURE_CUBE_MAP),nt.__version=K.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ee(C,T,O,Q,K,nt){let at=s.convert(O.format,O.colorSpace),Y=s.convert(O.type),Z=w(O.internalFormat,at,Y,O.normalized,O.colorSpace),st=i.get(T),bt=i.get(O);if(bt.__renderTarget=T,!st.__hasExternalTextures){let P=Math.max(1,T.width>>nt),q=Math.max(1,T.height>>nt);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?e.texImage3D(K,nt,Z,P,q,T.depth,0,at,Y,null):e.texImage2D(K,nt,Z,P,q,0,at,Y,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),rt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,K,bt.__webglTexture,0,Re(T)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,K,bt.__webglTexture,nt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Qi(C,T,O){if(r.bindRenderbuffer(r.RENDERBUFFER,C),T.depthBuffer){let Q=T.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,nt=y(T.stencilBuffer,K),at=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;rt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re(T),nt,T.width,T.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re(T),nt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,nt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,at,r.RENDERBUFFER,C)}else{let Q=T.textures;for(let K=0;K<Q.length;K++){let nt=Q[K],at=s.convert(nt.format,nt.colorSpace),Y=s.convert(nt.type),Z=w(nt.internalFormat,at,Y,nt.normalized,nt.colorSpace);rt(T)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Re(T),Z,T.width,T.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,Re(T),Z,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Z,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ni(C,T,O){let Q=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(T.depthTexture);K.__renderTarget=T;let nt=Q?T.depthTexture.image[0]:T.depthTexture.image;(!K.__webglTexture||nt.width!==T.width||nt.height!==T.height)&&(nt.width=T.width,nt.height=T.height,T.depthTexture.needsUpdate=!0),Q?mt(T.depthTexture,0):pt(T.depthTexture,0);let at=K.__webglTexture,Y=Re(T),Z=Q?r.TEXTURE_CUBE_MAP_POSITIVE_X+O:r.TEXTURE_2D,st=T.depthTexture.format===Tn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===vn)rt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,Z,at,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,st,Z,at,0);else if(T.depthTexture.format===Tn)rt(T)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,Z,at,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,st,Z,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ei(C){let T=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=Q}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(O)for(let Q=0;Q<6;Q++)ni(T.__webglFramebuffer[Q],C,Q);else C.texture.mipmaps.length>0?ni(T.__webglFramebuffer[0],C,0):ni(T.__webglFramebuffer,C,0);else if(O){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=r.createRenderbuffer(),Qi(T.__webglDepthbuffer[Q],C,!1);else{let K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,nt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Qi(T.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,nt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Bi(C,T,O){let Q=i.get(C);T!==void 0&&Ee(Q.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&Ei(C)}function Gi(C){let T=C.texture,O=i.get(C),Q=i.get(T);C.addEventListener("dispose",k),R(C);let K=C.textures,nt=C.isWebGLCubeRenderTarget===!0,at=K.length>1;if(at||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=T.version,a.memory.textures++),nt){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let Z=0;Z<T.mipmaps.length;Z++)O.__webglFramebuffer[Y][Z]=r.createFramebuffer()}else O.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(T.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)O.__webglFramebuffer[Y]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(at)for(let Y=0,Z=K.length;Y<Z;Y++){let st=i.get(K[Y]);st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&rt(C)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let Z=K[Y];O.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let st=s.convert(Z.format,Z.colorSpace),bt=s.convert(Z.type),P=w(Z.internalFormat,st,bt,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),q=Re(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,P,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Qi(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(nt){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),de(r.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Ee(O.__webglFramebuffer[Y][Z],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else Ee(O.__webglFramebuffer[Y],C,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(T)?v(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(at){for(let Y=0,Z=K.length;Y<Z;Y++){let st=K[Y],bt=i.get(st),P=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(P,bt.__webglTexture),de(P,st),Ee(O.__webglFramebuffer,C,st,r.COLOR_ATTACHMENT0+Y,P,0),b(st)&&v(P)}e.unbindTexture()}else{let Y=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Y,Q.__webglTexture),de(Y,T),T.mipmaps.length>0)for(let Z=0;Z<T.mipmaps.length;Z++)Ee(O.__webglFramebuffer[Z],C,T,r.COLOR_ATTACHMENT0,Y,Z);else Ee(O.__webglFramebuffer,C,T,r.COLOR_ATTACHMENT0,Y,0);b(T)?v(Y):T.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ei(C)}function U(C){let T=C.textures;for(let O=0,Q=T.length;O<Q;O++){let K=T[O];if(b(K)&&K.mipmapsAutoUpdate===!0){let nt=M(C),at=i.get(K).__webglTexture;e.bindTexture(nt,at),v(nt),e.unbindTexture()}}}let Hi=[];function Ae(C){if(C.samples>0){if(rt(C)===!1){let T=C.textures,O=C.width,Q=C.height,K=r.COLOR_BUFFER_BIT,nt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=i.get(C),Y=T.length>1;if(Y)for(let st=0;st<T.length;st++)e.bindFramebuffer(r.FRAMEBUFFER,at.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,at.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<T.length;st++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let bt=i.get(T[st]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,bt,0)}r.blitFramebuffer(0,0,O,Q,0,0,O,Q,K,r.NEAREST),c===!0&&(Hi.length=0,Hi.push(r.COLOR_ATTACHMENT0+st),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Hi.push(nt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Hi))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let st=0;st<T.length;st++){e.bindFramebuffer(r.FRAMEBUFFER,at.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let bt=i.get(T[st]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,at.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.TEXTURE_2D,bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function Re(C){return Math.min(n.maxSamples,C.samples)}function rt(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ut(C,T){let O=C.colorSpace,Q=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==ws&&O!==On&&(Kt.getTransfer(O)===le?(Q!==Ui||K!==Di)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",O)),T}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=jt,this.resetTextureUnits=j,this.getTextureUnits=ct,this.setTextureUnits=_t,this.setTexture2D=pt,this.setTexture2DArray=wt,this.setTexture3D=kt,this.setTextureCube=mt,this.rebindTextures=Bi,this.setupRenderTarget=Gi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ei,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=rt,this.dispose=z}function Z1(r,t){function e(i,n=On){let s,a=Kt.getTransfer(n);if(i===Di)return r.UNSIGNED_BYTE;if(i===jo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===gc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===xc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===pc)return r.BYTE;if(i===mc)return r.SHORT;if(i===_r)return r.UNSIGNED_SHORT;if(i===Ko)return r.INT;if(i===cn)return r.UNSIGNED_INT;if(i===Ni)return r.FLOAT;if(i===un)return r.HALF_FLOAT;if(i===_c)return r.ALPHA;if(i===yc)return r.RGB;if(i===Ui)return r.RGBA;if(i===vn)return r.DEPTH_COMPONENT;if(i===Tn)return r.DEPTH_STENCIL;if(i===tl)return r.RED;if(i===el)return r.RED_INTEGER;if(i===ss)return r.RG;if(i===il)return r.RG_INTEGER;if(i===nl)return r.RGBA_INTEGER;if(i===fa||i===da||i===pa||i===ma)if(a===le)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===hl||i===cl||i===ul||i===fl||i===ga||i===dl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ll||i===hl)return a===le?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return s.COMPRESSED_R11_EAC;if(i===fl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ga)return s.COMPRESSED_RG11_EAC;if(i===dl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===bl||i===Ml||i===wl||i===Sl||i===Tl||i===El||i===Al)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===pl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return a===le?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Il)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Rl)return a===le?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pl||i===Ll||i===xa||i===kl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Pl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ls?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var J1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ge({vertexShader:J1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new na(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends bn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Xc,g={},_=e.getContextAttributes(),b=null,v=null,M=[],w=[],y=new Vt,S=null,R=null,A=new mi;A.viewport=new we;let D=new mi;D.viewport=new we;let k=[A,D],I=new Yo,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=M[J];return pt===void 0&&(pt=new cr,M[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=M[J];return pt===void 0&&(pt=new cr,M[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=M[J];return pt===void 0&&(pt=new cr,M[J]=pt),pt.getHandSpace()};function X(J){let pt=w.indexOf(J.inputSource);if(pt===-1)return;let wt=M[pt];wt!==void 0&&(wt.update(J.inputSource,J.frame,l||a),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",$);for(let J=0;J<M.length;J++){let pt=w[J];pt!==null&&(w[J]=null,M[J].disconnect(pt))}L=null,z=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(b),d=null,f=null,u=null,n=null,v=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",H),n.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,kt=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Tn:vn,kt=_.stencil?Ls:cn);let Wt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Wt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Pi(f.textureWidth,f.textureHeight,{format:Ui,type:Di,depthTexture:new Fn(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Pi(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),jt.setContext(n),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(J){for(let pt=0;pt<J.removed.length;pt++){let wt=J.removed[pt],kt=w.indexOf(wt);kt>=0&&(w[kt]=null,M[kt].disconnect(wt))}for(let pt=0;pt<J.added.length;pt++){let wt=J.added[pt],kt=w.indexOf(wt);if(kt===-1){for(let Wt=0;Wt<M.length;Wt++)if(Wt>=w.length){w.push(wt),kt=Wt;break}else if(w[Wt]===null){w[Wt]=wt,kt=Wt;break}if(kt===-1)break}let mt=M[kt];mt&&mt.connect(wt)}}function W(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let pt=J.near,wt=J.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),I.near=D.near=A.near=pt,I.far=D.far=A.far=wt,(L!==I.near||z!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,z=I.far),I.layers.mask=J.layers.mask|6,A.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let kt=J.parent,mt=I.cameras;W(I,kt);for(let Wt=0;Wt<mt.length;Wt++)W(mt[Wt],kt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),j(J,I,kt)};function j(J,pt,wt){wt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=To*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(J){return g[J]};let ct=null;function _t(J,pt){if(h=pt.getViewerPose(l||a),p=pt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let kt=!1;wt.length!==I.cameras.length&&(I.cameras.length=0,kt=!0);for(let Nt=0;Nt<wt.length;Nt++){let de=wt[Nt],Te=null;if(d!==null)Te=d.getViewport(de);else{let ii=u.getViewSubImage(f,de);Te=ii.viewport,Nt===0&&(t.setRenderTargetTextures(v,ii.colorTexture,ii.depthStencilTexture),t.setRenderTarget(v))}let Qt=k[Nt];Qt===void 0&&(Qt=new mi,Qt.layers.enable(Nt),Qt.viewport=new we,k[Nt]=Qt),Qt.matrix.fromArray(de.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(de.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Te.x,Te.y,Te.width,Te.height),Nt===0&&(I.matrix.copy(Qt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),kt===!0&&I.cameras.push(Qt)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Nt=u.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,n.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Nt=0;Nt<wt.length;Nt++){let de=wt[Nt].camera;if(de){let Te=g[de];Te||(Te=new ta,g[de]=Te);let Qt=u.getCameraImage(de);Te.sourceTexture=Qt}}}}for(let wt=0;wt<M.length;wt++){let kt=w[wt],mt=M[wt];kt!==null&&mt!==void 0&&mt.update(kt,pt,l||a)}ct&&ct(J,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),p=null}let jt=new yd;jt.setAnimationLoop(_t),this.setAnimationLoop=function(J){ct=J},this.dispose=function(){}}},j1=new ie,Cd=new Gt;Cd.set(-1,0,0,0,1,0,0,0,1);function Q1(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Ac(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,b,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,v)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,_,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ri&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ri&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,v=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ri&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function t_(r,t,e,i){let n={},s={};function a(_,b){let v=b.program;i.uniformBlockBinding(_,v,n[_.id])}function o(_,b){let v=n[_.id];v===void 0&&(p(_),v=c(_),n[_.id]=v,_.addEventListener("dispose",m));let M=b.program;i.updateUBOMapping(_,M);let w=t.render.frame;s[_.id]!==w&&(l(_),s[_.id]=w)}function c(_){let b=r.createBuffer(),v=_.__size,M=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,v,M),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function l(_){let b=n[_.id],v=_.uniforms,M=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let w=0,y=v.length;w<y;w++){let S=v[w];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],w,R,M);else h(S,w,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,b,v,M){if(f(_,b,v,M)===!0){let w=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let R=0;R<y.length;R++){let A=y[R],D=x(A,!0);u(A,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,_.__data)}}function u(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function f(_,b,v,M){let w=_.value,y=b+"_"+v;if(Array.isArray(w)){M[y]===void 0&&(M[y]=[]);let S=M[y],R=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(R=!0);return R}return d(w,M,y)}function d(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let M=b[v];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function p(_){let b=_.uniforms,v=0,M=16;for(let y=0,S=b.length;y<S;y++){let R=Array.isArray(b[y])?b[y]:[b[y]];for(let A=0,D=R.length;A<D;A++){let k=R[A],I=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(b[y])||Array.isArray(k.value),z=v;for(let H=0,$=I.length;H<$;H++){let W=I[H],j=x(W,L),ct=v%M,_t=ct%j.boundary,jt=ct+_t;v+=_t,jt!==0&&M-jt<j.storage&&(v+=M-jt),H===0&&(z=v),v+=j.storage}let X=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new X((v-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let w=v%M;return w>0&&(v+=M-w),_.__size=v,_.__cache={},this}function x(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let b=_.target;b.removeEventListener("dispose",m),r.deleteBuffer(n[b.id]),delete n[b.id],delete s[b.id]}function g(){for(let _ in n)r.deleteBuffer(n[_]);n={},s={}}return{bind:a,update:o,dispose:g}}var e_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function i_(){return En===null&&(En=new Jr(e_,16,16,ss,un),En.name="DFG_LUT",En.minFilter=gi,En.magFilter=gi,En.wrapS=_n,En.wrapT=_n,En.generateMipmaps=!1,En.needsUpdate=!0),En}var Bl=class{constructor(t={}){let{canvas:e=Wf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Di}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([nl,il,el]),g=new Set([Di,cn,_r,Ls,jo,Qo]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,y=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,k=null,I=null,L=null,z=null;this._outputColorSpace=Ci;let X=0,H=0,$=null,W=-1,j=null,ct=new we,_t=new we,jt=null,J=new qt(0),pt=0,wt=e.width,kt=e.height,mt=1,Wt=null,ze=null,Nt=new we(0,0,wt,kt),de=new we(0,0,wt,kt),Te=!1,Qt=new Un,ii=new Co,ke=!1,Oi=!1,Ee=new ie,Qi=new F,ni=new we,Ei={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bi=!1;function Gi(){return $===null?mt:1}let U=i;function Hi(E,N){return e.getContext(E,N)}let Ae,Re,rt,We,Ut,Ht,C,T,O,Q,K,nt,at,Y,Z,st,bt,P,q,tt,it,ht,ut;try{let E={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),U===null){let N="webgl2";if(U=Hi(N,E),U===null)throw Hi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(E){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),zt("WebGLRenderer: "+E.message),E}function Ft(){Ae=new dx(U),Ae.init(),it=new Z1(U,Ae),Re=new ix(U,Ae,t,it),rt=new $1(U,Ae),Re.reversedDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),I=U.createFramebuffer(),L=U.createFramebuffer(),z=U.createFramebuffer(),We=new gx(U),Ut=new k1,Ht=new Y1(U,Ae,rt,Ut,Re,it,We),C=new fx(A),T=new mm(U),ht=new tx(U,T),O=new px(U,T,We,ht),Q=new _x(U,O,T,ht,We),P=new xx(U,Re,Ht),Z=new nx(Ut),K=new L1(A,C,Ae,Re,ht,Z),nt=new Q1(A,Ut),at=new N1,Y=new G1(Ae),bt=new Qg(A,C,rt,Q,p,c),st=new q1(A,Q,Re),ut=new t_(U,We,Re,rt),q=new ex(U,Ae,We),tt=new mx(U,Ae,We),We.programs=K.programs,A.capabilities=Re,A.extensions=Ae,A.properties=Ut,A.renderLists=at,A.shadowMap=st,A.state=rt,A.info=We}x!==Di&&(R=new vx(x,e.width,e.height,o,n,s));let et=new qc(A,U);this.xr=et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Ae.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ae.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(E){E===void 0||E===mt||(mt=E,this.setSize(wt,kt,!1))},this.getSize=function(E){return E.set(wt,kt)},this.setSize=function(E,N,V=!0){if(et.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,kt=N,e.width=Math.floor(E*mt),e.height=Math.floor(N*mt),V===!0&&(e.style.width=E+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(wt*mt,kt*mt).floor()},this.setDrawingBufferSize=function(E,N,V){wt=E,kt=N,mt=V,e.width=Math.floor(E*V),e.height=Math.floor(N*V),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(x===Di){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ct)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,N,V,B){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,N,V,B),rt.viewport(ct.copy(Nt).multiplyScalar(Gi()).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,N,V,B){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,N,V,B),rt.scissor(_t.copy(de).multiplyScalar(Gi()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){rt.setScissorTest(Te=E)},this.setOpaqueSort=function(E){Wt=E},this.setTransparentSort=function(E){ze=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,V=!0){let B=0;if(E){let G=!1;if($!==null){let ot=$.texture.format;G=m.has(ot)}if(G){let ot=$.texture.type,St=g.has(ot),lt=bt.getClearColor(),xt=bt.getClearAlpha(),Pt=lt.r,Bt=lt.g,te=lt.b;St?(_[0]=Pt,_[1]=Bt,_[2]=te,_[3]=xt,U.clearBufferuiv(U.COLOR,0,_)):(b[0]=Pt,b[1]=Bt,b[2]=te,b[3]=xt,U.clearBufferiv(U.COLOR,0,b))}else B|=U.COLOR_BUFFER_BIT}N&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),R!==null&&R.dispose(),bt.dispose(),at.dispose(),Y.dispose(),Ht.dispose(),Ut.dispose(),C.dispose(),Q.dispose(),O.dispose(),ht.dispose(),ut.dispose(),K.dispose(),et.dispose(),et.removeEventListener("sessionstart",Su),et.removeEventListener("sessionend",Tu),ms.stop()};function Xt(E){E.preventDefault(),Tc("WebGLRenderer: Context Lost."),D=!0}function Rt(){Tc("WebGLRenderer: Context Restored."),D=!1;let E=We.autoReset,N=st.enabled,V=st.autoUpdate,B=st.needsUpdate,G=st.type;Ft(),We.autoReset=E,st.enabled=N,st.autoUpdate=V,st.needsUpdate=B,st.type=G}function ft(E){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){let N=E.target;N.removeEventListener("dispose",$t),Oe(N)}function Oe(E){tn(E),Ut.remove(E)}function tn(E){let N=Ut.get(E).programs;N!==void 0&&(N.forEach(function(V){K.releaseProgram(V)}),(E.isShaderMaterial||E.isNodeMaterial)&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,V,B,G,ot){N===null&&(N=Ei);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,lt=Tp(E,N,V,B,G);rt.setMaterial(B,St);let xt=V.index,Pt=1;if(B.wireframe===!0){if(xt=O.getWireframeAttribute(V),xt===void 0)return;Pt=2}let Bt=V.drawRange,te=V.attributes.position,Et=Bt.start*Pt,Jt=(Bt.start+Bt.count)*Pt;ot!==null&&(Et=Math.max(Et,ot.start*Pt),Jt=Math.min(Jt,(ot.start+ot.count)*Pt)),xt!==null?(Et=Math.max(Et,0),Jt=Math.min(Jt,xt.count)):te!=null&&(Et=Math.max(Et,0),Jt=Math.min(Jt,te.count));let De=Jt-Et;if(De<0||De===1/0)return;ht.setup(G,B,lt,V,xt);let _e,me=q;if(xt!==null&&(_e=T.get(xt),me=tt,me.setIndex(_e)),G.isMesh)B.wireframe===!0?(rt.setLineWidth(B.wireframeLinewidth*Gi()),me.setMode(U.LINES)):me.setMode(U.TRIANGLES);else if(G.isLine){let li=B.linewidth;li===void 0&&(li=1),rt.setLineWidth(li*Gi()),G.isLineSegments?me.setMode(U.LINES):G.isLineLoop?me.setMode(U.LINE_LOOP):me.setMode(U.LINE_STRIP)}else G.isPoints?me.setMode(U.POINTS):G.isSprite&&me.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let li=G._multiDrawStarts,Tt=G._multiDrawCounts,pi=G._multiDrawCount,ae=xt?T.get(xt).bytesPerElement:1,gs=Ut.get(B).currentProgram.getUniforms();for(let hi=0;hi<pi;hi++)gs.setValue(U,"_gl_DrawID",hi),me.render(li[hi]/ae,Tt[hi])}else if(G.isInstancedMesh)me.renderInstances(Et,De,G.count);else if(V.isInstancedBufferGeometry){let li=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tt=Math.min(V.instanceCount,li);me.renderInstances(Et,De,Tt)}else me.render(Et,De)};function wu(E,N,V,B){k!==null&&E.isNodeMaterial&&k.setObject(B,E),ke===!0&&Z.setState(E,V,!1),E.transparent===!0&&E.side===xi&&E.forceSinglePass===!1?(E.side=ri,E.needsUpdate=!0,kr(E,N,B),E.side=is,E.needsUpdate=!0,kr(E,N,B),E.side=xi):kr(E,N,B)}this.compile=function(E,N,V=null){V===null&&(V=E),k!==null&&k.renderStart(E,N,V),w=Y.get(V),w.init(N),S.push(w),V.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),E!==V&&E.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Oi=this.localClippingEnabled,ke=Z.init(this.clippingPlanes,Oi),ke===!0&&Z.setGlobalState(this.clippingPlanes,N),k!==null&&st.render(w.state.shadowsArray,V,N);let B=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ot=G.material;if(ot)if(Array.isArray(ot))for(let St=0;St<ot.length;St++){let lt=ot[St];wu(lt,V,N,G),B.add(lt)}else wu(ot,V,N,G),B.add(ot)}),w=S.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(E,N,V=null){let B=this.compile(E,N,V);return new Promise(G=>{function ot(){if(B.forEach(function(St){let xt=Ut.get(St).currentProgram;(xt===void 0||xt.isReady())&&B.delete(St)}),B.size===0){G(E);return}setTimeout(ot,10)}Ae.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Mh=null;function wp(E){Mh&&Mh(E)}function Su(){ms.stop()}function Tu(){ms.start()}let ms=new yd;ms.setAnimationLoop(wp),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(E){Mh=E,et.setAnimationLoop(E),E===null?ms.stop():ms.start()},et.addEventListener("sessionstart",Su),et.addEventListener("sessionend",Tu),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(E,N);let V=et.enabled===!0&&et.isPresenting===!0,B=R!==null&&($===null||V)&&R.begin(A,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,N,$),w=Y.get(E,S.length),w.init(N),w.state.textureUnits=Ht.getTextureUnits(),S.push(w),Ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ii.setFromArrayCamera(N):Qt.setFromProjectionMatrix(Ee,Wi,N.reversedDepth),Oi=this.localClippingEnabled,ke=Z.init(this.clippingPlanes,Oi),M=at.get(E,y.length),M.init(),y.push(M),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let St=A.xr.getDepthSensingMesh();St!==null&&wh(St,N,-1/0,A.sortObjects)}wh(E,N,0,A.sortObjects),M.finish(),k!==null&&k.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(Wt,ze),Bi=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Bi&&bt.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Z.beginShadows();let G=w.state.shadowsArray;if(st.render(G,E,N),ke===!0&&Z.endShadows(),(B&&R.hasRenderPass())===!1){let St=M.opaque,lt=M.transmissive;if(w.setupLights(),N.isArrayCamera){let xt=N.cameras;if(lt.length>0)for(let Pt=0,Bt=xt.length;Pt<Bt;Pt++){let te=xt[Pt];Au(St,lt,E,te)}Bi&&bt.render(E);for(let Pt=0,Bt=xt.length;Pt<Bt;Pt++){let te=xt[Pt];Eu(M,E,te,te.viewport)}}else lt.length>0&&Au(St,lt,E,N),Bi&&bt.render(E),Eu(M,E,N)}$!==null&&H===0&&(Ht.updateMultisampleRenderTarget($),Ht.updateRenderTargetMipmap($)),B&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,N),ht.resetDefaultState(),W=-1,j=null,S.pop(),S.length>0?(w=S[S.length-1],Ht.setTextureUnits(w.state.textureUnits),ke===!0&&Z.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,k!==null&&k.renderEnd()};function wh(E,N,V,B){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let St=N.isArrayCamera?ii:Qt;if(!E.frustumCulled||E.intersectsFrustum(St)){B&&ni.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);let lt=Q.update(E),xt=E.material;xt.visible&&M.push(E,lt,xt,V,ni.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let St=N.isArrayCamera?ii:Qt;if(!E.frustumCulled||E.intersectsFrustum(St)){let lt=Q.update(E),xt=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ni.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ni.copy(lt.boundingSphere.center)),ni.applyMatrix4(E.matrixWorld).applyMatrix4(Ee)),Array.isArray(xt)){let Pt=lt.groups;for(let Bt=0,te=Pt.length;Bt<te;Bt++){let Et=Pt[Bt],Jt=xt[Et.materialIndex];Jt&&Jt.visible&&M.push(E,lt,Jt,V,ni.z,Et,N)}}else xt.visible&&M.push(E,lt,xt,V,ni.z,null,N)}}}let ot=E.children;for(let St=0,lt=ot.length;St<lt;St++)wh(ot[St],N,V,B)}function Eu(E,N,V,B){let{opaque:G,transmissive:ot,transparent:St}=E;w.setupLightsView(V),ke===!0&&Z.setGlobalState(A.clippingPlanes,V),B&&rt.viewport(ct.copy(B)),G.length>0&&ka(G,N,V),ot.length>0&&ka(ot,N,V),St.length>0&&ka(St,N,V),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Au(E,N,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Et=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Pi(1,1,{generateMipmaps:!0,type:Et?un:Di,minFilter:Ps,samples:Math.max(4,Re.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ot=w.state.transmissionRenderTarget[B.id],St=B.viewport||ct;ot.setSize(St.z*A.transmissionResolutionScale,St.w*A.transmissionResolutionScale);let lt=A.getRenderTarget(),xt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(ot),A.getClearColor(J),pt=A.getClearAlpha(),pt<1&&A.setClearColor(16777215,.5),A.clear(),Bi&&bt.render(V);let Bt=A.toneMapping;A.toneMapping=Sn;let te=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),ke===!0&&Z.setGlobalState(A.clippingPlanes,B),ka(E,V,B),Ht.updateMultisampleRenderTarget(ot),Ht.updateRenderTargetMipmap(ot),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Jt=0,De=N.length;Jt<De;Jt++){let _e=N[Jt],{object:me,geometry:li,material:Tt,group:pi}=_e;if(Tt.side===xi&&me.layers.test(B.layers)){let ae=Tt.side;Tt.side=ri,Tt.needsUpdate=!0,Ru(me,V,B,li,Tt,pi),Tt.side=ae,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Ht.updateMultisampleRenderTarget(ot),Ht.updateRenderTargetMipmap(ot))}A.setRenderTarget(lt,xt,Pt),A.setClearColor(J,pt),te!==void 0&&(B.viewport=te),A.toneMapping=Bt}function ka(E,N,V){let B=N.isScene===!0?N.overrideMaterial:null;for(let G=0,ot=E.length;G<ot;G++){let St=E[G],{object:lt,geometry:xt,group:Pt}=St,Bt=St.material;Bt.allowOverride===!0&&B!==null&&(Bt=B),lt.layers.test(V.layers)&&Ru(lt,N,V,xt,Bt,Pt)}}function Ru(E,N,V,B,G,ot){k!==null&&G.isNodeMaterial&&k.setObject(E,G),E.onBeforeRender(A,N,V,B,G,ot),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(A,N,V,B,E,ot),G.transparent===!0&&G.side===xi&&G.forceSinglePass===!1?(G.side=ri,G.needsUpdate=!0,A.renderBufferDirect(V,N,B,G,E,ot),G.side=is,G.needsUpdate=!0,A.renderBufferDirect(V,N,B,G,E,ot),G.side=xi):A.renderBufferDirect(V,N,B,G,E,ot),E.onAfterRender(A,N,V,B,G,ot)}function Cu(E){let N=0;for(let V of E)V.texture!==null&&N++;return N}function kr(E,N,V){N.isScene!==!0&&(N=Ei);let B=Ut.get(E),G=w.state.lights,ot=w.state.shadowsArray,St=G.state.version,lt=K.getParameters(E,G.state,ot,N,V,w.state.lightProbeGridArray),xt=K.getProgramCacheKey(lt),Pt=B.programs;B.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let Bt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;B.envMap=C.get(E.envMap||B.environment,Bt),B.envMapRotation=B.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",$t),Pt=new Map,B.programs=Pt,B.programVariants=new Map);let te=Pt.get(xt);if(te!==void 0){if(B.currentProgram===te&&B.lightsStateVersion===St)return Pu(E,lt),te}else lt.uniforms=K.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,V,lt),E.onBeforeCompile(lt,A),te=K.acquireProgram(lt,xt),Pt.set(xt,te),B.uniforms=lt.uniforms;let Et=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=Z.uniform),Pu(E,lt),B.needsLights=Ap(E),B.lightsStateVersion=St,B.needsLights&&(Et.ambientLightColor.value=G.state.ambient,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Cu(w.state.lightProbeGridArray),B.currentProgram=te,B.uniformsList=null,te}function Sp(E,N,V,B,G){let ot=Ut.get(E),St=ot.currentProgram.id+","+B+","+G,lt=ot.programVariants.get(St);return lt===void 0?(lt=kr(E,N,V),ot.programVariants.set(St,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=B,ot.toneMapping=G),lt}function Iu(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=yr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Pu(E,N){let V=Ut.get(E);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Tp(E,N,V,B,G){N.isScene!==!0&&(N=Ei),Ht.resetTextureUnits();let ot=N.fog,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,lt=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Kt.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pt=C.get(B.envMap||St,xt),Bt=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,te=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,De=!!V.morphAttributes.color,_e=Sn;B.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(_e=A.toneMapping);let me=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,li=me!==void 0?me.length:0,Tt=Ut.get(B),pi=w.state.lights;if(ke===!0&&(Oi===!0||E!==j)){let ve=E===j&&B.id===W;Z.setState(B,E,ve)}let ae=!1,gs=!1;B.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==pi.state.version||G.isBatchedMesh&&Tt.batching===!1||!G.isBatchedMesh&&Tt.batching===!0||G.isBatchedMesh&&Tt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Tt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Tt.instancing===!1||!G.isInstancedMesh&&Tt.instancing===!0||G.isSkinnedMesh&&Tt.skinning===!1||!G.isSkinnedMesh&&Tt.skinning===!0||G.isInstancedMesh&&Tt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Tt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Tt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Tt.instancingMorph===!1&&G.morphTexture!==null||Tt.envMap!==Pt||B.fog===!0&&Tt.fog!==ot||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Z.numPlanes||Tt.numIntersection!==Z.numIntersection)||Tt.vertexAlphas!==Bt||Tt.vertexTangents!==te||Tt.morphTargets!==Et||Tt.morphNormals!==Jt||Tt.morphColors!==De||Tt.morphTargetsCount!==li||Tt.numLightProbeGrids!==Cu(w.state.lightProbeGridArray)?ae=!0:(Tt.outputColorSpace!==lt||Tt.toneMapping!==_e)&&(gs=!0):(ae=!0,Tt.__version=B.version);let hi=Tt.currentProgram;(ae===!0||gs===!0)&&(hi=gs===!0?Sp(B,N,G,lt,_e):kr(B,N,G),k&&B.isNodeMaterial&&k.onUpdateProgram(B,hi,Tt));let Da=!1,qn=!1,xs=!1,se=hi.getUniforms(),je=Tt.uniforms;if(rt.useProgram(hi.program)&&(Da=!0,qn=!0,xs=!0),B.id!==W&&(W=B.id,qn=!0),Da||j!==E){rt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),se.setValue(U,"projectionMatrix",E.projectionMatrix),se.setValue(U,"viewMatrix",E.matrixWorldInverse);let Xe=se.map.cameraPosition;Xe!==void 0&&Xe.setValue(U,Qi.setFromMatrixPosition(E.matrixWorld)),Re.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&se.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,qn=!0,xs=!0)}if(Tt.needsLights&&(pi.state.sunShadowMap.length>0&&se.setValue(U,"sunShadowMap",pi.state.sunShadowMap,Ht),pi.state.directionalShadowMap.length>0&&se.setValue(U,"directionalShadowMap",pi.state.directionalShadowMap,Ht),pi.state.spotShadowMap.length>0&&se.setValue(U,"spotShadowMap",pi.state.spotShadowMap,Ht),pi.state.pointShadowMap.length>0&&se.setValue(U,"pointShadowMap",pi.state.pointShadowMap,Ht)),G.isSkinnedMesh){se.setOptional(U,G,"bindMatrix"),se.setOptional(U,G,"bindMatrixInverse");let ve=G.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),se.setValue(U,"boneTexture",ve.boneTexture,Ht))}G.isBatchedMesh&&(se.setOptional(U,G,"batchingTexture"),se.setValue(U,"batchingTexture",G._matricesTexture,Ht),se.setOptional(U,G,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",G._indirectTexture,Ht),se.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",G._colorsTexture,Ht));let en=V.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&P.update(G,V,hi),(qn||Tt.receiveShadow!==G.receiveShadow)&&(Tt.receiveShadow=G.receiveShadow,se.setValue(U,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(je.envMapIntensity.value=N.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=i_()),qn){if(se.setValue(U,"toneMappingExposure",A.toneMappingExposure),Tt.needsLights&&Ep(je,xs),ot&&B.fog===!0&&nt.refreshFogUniforms(je,ot),nt.refreshMaterialUniforms(je,B,mt,kt,w.state.transmissionRenderTarget[E.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ve=v,Xe=0;for(let mn of w.state.lightProbeGridArray)mn.texture!==null&&(ve.textures[Xe]=mn.texture,ve.min[Xe]=mn.boundingBox.min,ve.max[Xe]=mn.boundingBox.max,ve.resolution[Xe]=mn.resolution,ve.intensity[Xe]=mn.intensity,Xe++);for(let mn in ve)ve[mn].length=Xe;je.probesSH.value=ve.textures,je.probesMin.value=ve.min,je.probesMax.value=ve.max,je.probesResolution.value=ve.resolution,je.probesIntensity.value=ve.intensity}yr.upload(U,Iu(Tt),je,Ht)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(yr.upload(U,Iu(Tt),je,Ht),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&se.setValue(U,"center",G.center),se.setValue(U,"modelViewMatrix",G.modelViewMatrix),se.setValue(U,"normalMatrix",G.normalMatrix),se.setValue(U,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let ve=B.uniformsGroups;for(let Xe=0,mn=ve.length;Xe<mn;Xe++){let ku=ve[Xe];ut.update(ku,hi),ut.bind(ku,hi)}}return hi}function Ep(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Ap(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,N,V){let B=Ut.get(E);B.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ut.get(E.texture).__webglTexture=N,Ut.get(E.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let V=Ut.get(E);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,V=0){$=E,X=N,H=V;let B=null,G=!1,ot=!1;if(E){let lt=Ut.get(E);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(U.FRAMEBUFFER,lt.__webglFramebuffer),ct.copy(E.viewport),_t.copy(E.scissor),jt=E.scissorTest,rt.viewport(ct),rt.scissor(_t),rt.setScissorTest(jt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Ht.setupRenderTarget(E);else if(lt.__hasExternalTextures)Ht.rebindTextures(E,Ut.get(E.texture).__webglTexture,Ut.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(lt.__boundDepthTexture!==Bt){if(Bt!==null&&Ut.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(E)}}let xt=E.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ot=!0);let Pt=Ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?B=Pt[N][V]:B=Pt[N],G=!0):E.samples>0&&Ht.useMultisampledRTT(E)===!1?B=Ut.get(E).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[V]:B=Pt,ct.copy(E.viewport),_t.copy(E.scissor),jt=E.scissorTest}else ct.copy(Nt).multiplyScalar(mt).round(),_t.copy(de).multiplyScalar(mt).round(),jt=Te;if(V!==0&&(B=I),rt.bindFramebuffer(U.FRAMEBUFFER,B)&&rt.drawBuffers(E,B),rt.viewport(ct),rt.scissor(_t),rt.setScissorTest(jt),G){let lt=Ut.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt.__webglTexture,V)}else if(ot){let lt=N;for(let xt=0;xt<E.textures.length;xt++){let Pt=Ut.get(E.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Pt.__webglTexture,V,lt)}}else if(E!==null&&V!==0){let lt=Ut.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,lt.__webglTexture,V)}W=-1};function Lu(E){let N=Ut.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=Re.textureFormatReadable(E.format),N.__typeReadable=Re.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,V,B,G,ot,St,lt=0){if(!(E&&E.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt){let Pt=rt.getBoundFramebuffer(U.READ_FRAMEBUFFER);rt.bindFramebuffer(U.READ_FRAMEBUFFER,xt);try{let Bt=E.textures[lt],te=Bt.format,Et=Bt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+lt);let Jt=Lu(Bt);if(Jt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-B&&V>=0&&V<=E.height-G&&U.readPixels(N,V,B,G,it.convert(te),it.convert(Et),ot)}finally{rt.bindFramebuffer(U.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,N,V,B,G,ot,St,lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt)if(N>=0&&N<=E.width-B&&V>=0&&V<=E.height-G){let Pt=rt.getBoundFramebuffer(U.READ_FRAMEBUFFER);rt.bindFramebuffer(U.READ_FRAMEBUFFER,xt);let Bt=E.textures[lt],te=Bt.format,Et=Bt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+lt);let Jt=Lu(Bt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),U.readPixels(N,V,B,G,it.convert(te),it.convert(Et),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(U.READ_FRAMEBUFFER,Pt);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qf(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,De),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(De),U.deleteSync(_e),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,V=0){let B=Math.pow(2,-V),G=Math.floor(E.image.width*B),ot=Math.floor(E.image.height*B),St=N!==null?N.x:0,lt=N!==null?N.y:0;Ht.setTexture2D(E,0),rt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,St,lt,G,ot),rt.unbindTexture()},this.copyTextureToTexture=function(E,N,V=null,B=null,G=0,ot=0){let St,lt,xt,Pt,Bt,te,Et,Jt,De,_e=E.isCompressedTexture?E.mipmaps[ot]:E.image;if(V!==null)St=V.max.x-V.min.x,lt=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,Pt=V.min.x,Bt=V.min.y,te=V.isBox3?V.min.z:0;else{let se=Math.pow(2,-G);St=Math.floor(E.width*se),lt=Math.floor(E.height*se),E.isDataArrayTexture?xt=_e.depth:E.isData3DTexture?xt=Math.floor(_e.depth*se):xt=1,Pt=0,Bt=0,te=0}B!==null?(Et=B.x,Jt=B.y,De=B.z):(Et=0,Jt=0,De=0);let me=it.convert(N.format),li=it.convert(N.type),Tt;N.isData3DTexture?(Ht.setTexture3D(N,0),Tt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),Tt=U.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),Tt=U.TEXTURE_2D),rt.activeTexture(U.TEXTURE0),rt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),rt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),rt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let pi=rt.getParameter(U.UNPACK_ROW_LENGTH),ae=rt.getParameter(U.UNPACK_IMAGE_HEIGHT),gs=rt.getParameter(U.UNPACK_SKIP_PIXELS),hi=rt.getParameter(U.UNPACK_SKIP_ROWS),Da=rt.getParameter(U.UNPACK_SKIP_IMAGES);rt.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),rt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),rt.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),rt.pixelStorei(U.UNPACK_SKIP_ROWS,Bt),rt.pixelStorei(U.UNPACK_SKIP_IMAGES,te);let qn=E.isDataArrayTexture||E.isData3DTexture,xs=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let se=Ut.get(E),je=Ut.get(N),en=Ut.get(se.__renderTarget),ve=Ut.get(je.__renderTarget);rt.bindFramebuffer(U.READ_FRAMEBUFFER,en.__webglFramebuffer),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Xe=0;Xe<xt;Xe++)qn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(E).__webglTexture,G,te+Xe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,ot,De+Xe)),U.blitFramebuffer(Pt,Bt,Pt+St,Bt+lt,Et,Jt,Et+St,Jt+lt,U.DEPTH_BUFFER_BIT,U.NEAREST);rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Ut.has(E)){let se=Ut.get(E),je=Ut.get(N);rt.bindFramebuffer(U.READ_FRAMEBUFFER,L),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let en=0;en<xt;en++)qn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,G,te+en):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,G),xs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,ot,De+en):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,je.__webglTexture,ot),G!==0?U.blitFramebuffer(Pt,Bt,Pt+St,Bt+lt,Et,Jt,Et+St,Jt+lt,U.COLOR_BUFFER_BIT,U.NEAREST):xs?U.copyTexSubImage3D(Tt,ot,Et,Jt,De+en,Pt,Bt,St,lt):U.copyTexSubImage2D(Tt,ot,Et,Jt,Pt,Bt,St,lt);rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xs?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Tt,ot,Et,Jt,De,St,lt,xt,me,li,_e.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,ot,Et,Jt,De,_e.width,_e.height,xt,me,_e.data):U.texSubImage3D(Tt,ot,Et,Jt,De,St,lt,xt,me,li,_e):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ot,Et,Jt,St,lt,me,li,_e.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ot,Et,Jt,_e.width,_e.height,me,_e.data):U.texSubImage2D(U.TEXTURE_2D,ot,Et,Jt,St,lt,me,li,_e);rt.pixelStorei(U.UNPACK_ROW_LENGTH,pi),rt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),rt.pixelStorei(U.UNPACK_SKIP_PIXELS,gs),rt.pixelStorei(U.UNPACK_SKIP_ROWS,hi),rt.pixelStorei(U.UNPACK_SKIP_IMAGES,Da),ot===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),rt.unbindTexture()},this.initRenderTarget=function(E){Ut.get(E).__webglFramebuffer===void 0&&Ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ht.setTextureCube(E,0):E.isData3DTexture?Ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ht.setTexture2DArray(E,0):Ht.setTexture2D(E,0),rt.unbindTexture()},this.resetState=function(){X=0,H=0,$=null,rt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var qi=[[0,1],[1,0],[0,-1],[-1,0]],he=(r,t,e)=>r<t?t:r>e?e:r,Lt=(r,t,e)=>r+(t-r)*e,$i=(r,t,e)=>{let i=he((e-r)/(t-r),0,1);return i*i*(3-2*i)},He=(r,t)=>{let e=(t-r)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},ce=(r,t)=>t[Math.floor(r()*t.length)%t.length],fn=(r,t)=>(r%t+t)%t;function dn(r,t,e=0){let i=Math.imul(r|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1274126177);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,i=Math.imul(i,2246822519),i^=i>>>13,i>>>0}var Ma=(r,t,e)=>dn(r,t,e)/4294967296;function _i(r){let t=r>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function wa(r){let t=2166136261;for(let e of String(r))t^=e.codePointAt(0),t=Math.imul(t,16777619);return t>>>0}var Wl=class{constructor(t){let e=_i(t),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let s=Math.floor(e()*(n+1)),a=i[n];i[n]=i[s],i[s]=a}this.p=new Uint8Array(512);for(let n=0;n<512;n++)this.p[n]=i[n&255]}n2(t,e){let i=this.p,n=Math.floor(t),s=Math.floor(e),a=n&255,o=s&255;t-=n,e-=s;let c=t*t*t*(t*(t*6-15)+10),l=e*e*e*(e*(e*6-15)+10),h=(g,_,b)=>{switch(g&7){case 0:return _+b;case 1:return _-b;case 2:return-_+b;case 3:return-_-b;case 4:return 1.4*_;case 5:return-1.4*_;case 6:return 1.4*b;default:return-1.4*b}},u=i[a]+o,f=i[a+1]+o,d=h(i[u],t,e),p=h(i[f],t-1,e),x=h(i[u+1],t,e-1),m=h(i[f+1],t-1,e-1);return d+c*(p-d)+l*(x+c*(m-x)-(d+c*(p-d)))}n3(t,e,i){let n=this.p,s=Math.floor(t),a=Math.floor(e),o=Math.floor(i),c=s&255,l=a&255,h=o&255;t-=s,e-=a,i-=o;let u=w=>w*w*w*(w*(w*6-15)+10),f=u(t),d=u(e),p=u(i),x=(w,y,S,R)=>{w&=15;let A=w<8?y:S,D=w<4?S:w===12||w===14?y:R;return(w&1?-A:A)+(w&2?-D:D)},m=n[c]+l,g=n[m]+h,_=n[m+1]+h,b=n[c+1]+l,v=n[b]+h,M=n[b+1]+h;return Lt(Lt(Lt(x(n[g],t,e,i),x(n[v],t-1,e,i),f),Lt(x(n[_],t,e-1,i),x(n[M],t-1,e-1,i),f),d),Lt(Lt(x(n[g+1],t,e,i-1),x(n[v+1],t-1,e,i-1),f),Lt(x(n[_+1],t,e-1,i-1),x(n[M+1],t-1,e-1,i-1),f),d),p)}};var oe=16,Bn=[],$c={},Id=r=>[r>>16&255,r>>8&255,r&255];function Mt(r,t){let e=new Uint8ClampedArray(oe*oe*4),i=_i(wa("tile"+r)),n=(h,u,f,d=255)=>{if(h<0||u<0||h>=oe||u>=oe)return;typeof f=="number"&&(f=Id(f));let p=(u*oe+h)*4;e[p]=f[0],e[p+1]=f[1],e[p+2]=f[2],e[p+3]=d},s=(h,u)=>(typeof h=="number"&&(h=Id(h)),[h[0]*u,h[1]*u,h[2]*u]);t({px:n,fill:(h,u=.08)=>{for(let f=0;f<oe;f++)for(let d=0;d<oe;d++)n(d,f,s(h,1-u+i()*u*2))},rect:(h,u,f,d,p,x=0)=>{for(let m=0;m<d;m++)for(let g=0;g<f;g++)n(h+g,u+m,x?s(p,1-x+i()*x*2):p)},patches:(h,u,f=.1)=>{for(let d=0;d<u;d++){let p=Math.floor(i()*oe),x=Math.floor(i()*oe),m=1-f+i()*f*2,g=2+Math.floor(i()*3);for(let _=0;_<g;_++)for(let b=0;b<2;b++)n((p+_)%oe,(x+b)%oe,s(h,m))}},bevel:(h=1.18,u=.78)=>{for(let f=0;f<oe;f++)for(let[d,p,x]of[[f,0,h],[0,f,h],[f,oe-1,u],[oe-1,f,u]]){let m=(p*oe+d)*4;for(let g=0;g<3;g++)e[m+g]*=x}},shade:s,r:i,d:e}),$c[r]=Bn.length,Bn.push({name:r,data:e})}var kd={red:14172988,orange:15764018,yellow:16239934,lime:8834111,green:4034377,cyan:3519416,blue:3829712,purple:8736964,pink:15766197,white:15855592,gray:9146521,black:3355965,tan:14268810,brown:9067066},Sa={oak:12159570,birch:14468756,pine:9068091};Mt("grass_top",r=>{r.fill(7190084,.05),r.patches(7190084,26,.12)});Mt("dirt",r=>{r.fill(9725503,.06),r.patches(9725503,20,.15)});Mt("grass_side",r=>{r.fill(9725503,.06),r.patches(9725503,14,.15);for(let t=0;t<oe;t++){let e=3+Math.floor(r.r()*3);for(let i=0;i<e;i++)r.px(t,i,r.shade(7190084,.92+r.r()*.16-(i===e-1?.16:0)))}});Mt("stone",r=>{r.fill(9278104,.04),r.patches(9278104,22,.1)});Mt("cobble",r=>{r.fill(6251627,.05);for(let[t,e,i,n]of[[0,0,5,4],[6,0,6,3],[13,0,3,5],[0,5,3,5],[4,5,7,5],[12,6,4,4],[0,11,6,5],[7,11,4,5],[12,11,4,5],[6,3,6,1]])r.rect(t,e,i,n,9870242,.06),r.rect(t,e,i,1,11251894,.03)});Mt("sand",r=>{r.fill(15391136,.04),r.patches(15391136,14,.06)});Mt("sandstone",r=>{r.fill(14468229,.04);for(let t of[4,9,14])r.rect(0,t,16,1,12164962,.05)});Mt("gravel",r=>{r.fill(9078144,.1),r.patches(10196368,26,.22)});Mt("snow",r=>{r.fill(16054524,.015),r.patches(15134454,10,.02)});Mt("snow_side",r=>{r.fill(9725503,.06),r.patches(9725503,14,.15);for(let t=0;t<oe;t++){let e=4+Math.floor(r.r()*3);for(let i=0;i<e;i++)r.px(t,i,i===e-1?13951212:16054524)}});Mt("ice",r=>{r.fill(10933490,.03);for(let t=0;t<9;t++)r.px(3+t,4+(t>>1),14676735);for(let t=0;t<6;t++)r.px(8+t,12-(t>>1),14676735)});Mt("clay",r=>{r.fill(12023898,.04),r.patches(12023898,12,.08)});Mt("bedrock",r=>{r.fill(3882308,.2),r.patches(5659235,14,.3)});for(let[r,t,e]of[["oak",8017715,6242854],["birch",15328730,4078134],["pine",5979947,4467997]])Mt(r+"_log",i=>{i.fill(t,.06);for(let n=0;n<oe;n+=3)for(let s=0;s<oe;s++)(r==="birch"?i.r()<.1:i.r()<.75)&&(i.px(n,s,e),r==="birch"&&(i.px(n+1,s,e),i.px(n+2,s,e)))}),Mt(r+"_top",i=>{i.fill(t,.05);for(let[n,s]of[[1,1],[2,.85],[4,1.05],[5,.85],[7,.8]])for(let a=n;a<oe-n;a++)for(let[o,c]of[[a,n],[a,oe-1-n],[n,a],[oe-1-n,a]])i.px(o,c,i.shade(Sa[r],s))}),Mt(r+"_planks",i=>{i.fill(Sa[r],.05);for(let n=0;n<4;n++){i.rect(0,n*4+3,16,1,i.shade(Sa[r],.72));let s=(n*7+3)%16;i.rect(s,n*4,1,3,i.shade(Sa[r],.72)),i.rect(0,n*4,16,1,i.shade(Sa[r],1.1))}});var Ds=(r,t)=>Mt(r,e=>{e.fill(t,.12),e.patches(t,24,.24);for(let i=0;i<20;i++)e.px(Math.floor(e.r()*16),Math.floor(e.r()*16),t,0)});Ds("oak_leaves",5216826);Ds("birch_leaves",9222468);Ds("pine_leaves",3108430);Ds("autumn_leaves",14715443);Ds("blossom_leaves",16034244);Ds("palm_leaves",6270526);Ds("hedge",4162868);var Ta=(r,t,e)=>Mt(r,i=>{i.fill(9278104,.04),i.patches(9278104,14,.1);for(let[n,s]of[[3,3],[10,2],[6,8],[12,9],[3,12],[9,13]])i.rect(n,s,3,2,t,.06),i.px(n,s,e),i.px(n+1,s-1,t)});Ta("coal_ore",3026998,5988201);Ta("iron_ore",14262391,16176054);Ta("gold_ore",16106545,16773536);Ta("gem_ore",3658704,13041659);Ta("ruby_ore",14693723,16754877);var Xl=(r,t)=>Mt(r,e=>{e.fill(t,.02),e.bevel(1.16,.75);for(let i=3;i<9;i++)e.px(i,12-i,e.shade(t,1.2))});Xl("iron_block",14278114);Xl("gold_block",16240198);Xl("gem_block",5430486);Xl("steel",8226966);var ql=(r,t,e)=>Mt(r,i=>{i.fill(e,.03);for(let n=0;n<4;n++)for(let s=-1;s<2;s++){let a=s*8+(n&1)*4;i.rect(a,n*4,7,3,t,.09)}});ql("bricks",11883327,14206901);ql("stone_bricks",9409691,6119784);ql("dark_bricks",4935260,3092795);ql("sand_bricks",14731402,11836258);Mt("glass",r=>{for(let t=0;t<oe;t++)for(let[e,i]of[[t,0],[t,15],[0,t],[15,t]])r.px(e,i,14478578);for(let[t,e]of[[3,5],[4,4],[5,3],[3,6],[4,5],[5,4],[6,3],[10,12],[11,11],[12,10]])r.px(t,e,16777215)});Mt("glass_blue",r=>{r.fill(6266822,.02);for(let t=0;t<oe;t++)r.px(t,0,13226972),r.px(0,t,13226972),r.px(t,15,8358808),r.px(15,t,8358808);for(let t=0;t<7;t++)r.px(3+t,10-t,10473708),r.px(4+t,10-t,10473708)});for(let[r,t]of Object.entries(kd))Mt("paint_"+r,e=>{e.fill(t,.025),e.patches(t,8,.04)});Mt("glow",r=>{r.fill(16766826,.06),r.patches(16774072,16,.08),r.bevel(.9,.8)});Mt("road",r=>{r.fill(5067355,.05),r.patches(5067355,10,.12)});Mt("road_line",r=>{r.fill(5067355,.05),r.rect(7,2,2,12,16109644,.04)});Mt("road_white",r=>{r.fill(5067355,.05),r.rect(1,0,14,16,15658730,.04)});Mt("sidewalk",r=>{r.fill(12829629,.03),r.rect(0,0,16,1,10987426),r.rect(0,0,1,16,10987426)});Mt("path",r=>{r.fill(12887406,.06),r.patches(12887406,14,.12)});Mt("farmland",r=>{r.fill(7030056,.06);for(let t=1;t<oe;t+=4)r.rect(0,t,16,2,5715481,.06)});Mt("water",r=>{r.fill(4165596,.02);for(let[t,e,i]of[[1,3,6],[9,6,5],[3,10,7],[11,13,4]])r.rect(t,e,i,1,8175088)});Mt("hay",r=>{r.fill(14727493,.08);for(let t=0;t<oe;t+=2)r.rect(t,0,1,16,13081647,.1);r.rect(0,4,16,1,10700847),r.rect(0,11,16,1,10700847)});Mt("table_top",r=>{r.fill(13014362,.04),r.bevel(1.1,.75),r.rect(3,3,10,10,11040322,.04),r.rect(4,4,8,8,13014362,.04),r.rect(7,4,2,8,11040322),r.rect(4,7,8,2,11040322)});Mt("workbench",r=>{r.fill(11040322,.05),r.rect(0,0,16,3,13014362,.04),r.rect(3,5,2,7,7029797),r.rect(2,5,4,2,12173511),r.rect(9,6,5,4,12173511),r.rect(13,5,1,6,7029797)});Mt("furnace",r=>{r.fill(8357260,.05),r.bevel(),r.rect(3,7,10,7,2829619),r.rect(4,11,8,3,15895338,.1),r.rect(6,9,4,2,16765775,.06),r.rect(3,3,10,2,6120040)});Mt("chest",r=>{r.fill(11958837,.05),r.bevel(1.1,.6),r.rect(0,6,16,1,7160858),r.rect(6,5,4,4,16044630),r.rect(7,6,2,2,8018450)});Mt("books",r=>{r.fill(8016432,.04);let t=1,e=[14172988,3829712,4034377,16239934,8736964,15855592];for(let i of[1,9]){t=1;let n=i;for(;t<14;){let s=1+Math.floor(r.r()*2),a=5+Math.floor(r.r()*2);r.rect(t,i+6-a,s+1,a,e[n++%6],.04),t+=s+1}r.rect(0,i+6,16,1,5978655)}});Mt("stove",r=>{r.fill(15330286,.01),r.bevel(1.02,.75),r.rect(3,6,10,7,3224635),r.rect(4,7,8,1,7041664);for(let t of[3,6,9,12])r.rect(t,2,2,2,5593958)});Mt("stove_top",r=>{r.fill(14277856,.01);for(let[t,e]of[[2,2],[9,2],[2,9],[9,9]])r.rect(t,e,5,5,3093049),r.rect(t+1,e+1,3,3,5857131)});Mt("fridge",r=>{r.fill(15002094,.01),r.bevel(1.03,.8),r.rect(0,6,16,1,11187133),r.rect(12,2,1,3,8029327),r.rect(12,8,1,5,8029327),r.rect(3,9,3,3,14172988),r.rect(6,11,2,2,16239934)});Mt("tv",r=>{r.fill(2369069,.02),r.rect(1,2,14,10,5223658),r.rect(1,8,14,4,7190084),r.rect(4,5,4,4,15764018),r.rect(11,3,2,2,16244858)});Mt("board",r=>{r.fill(3108430,.03),r.bevel(1.7,1.6),r.rect(3,4,6,1,15855592),r.rect(3,7,9,1,15855592),r.rect(3,10,5,1,16239934)});Mt("cactus",r=>{r.fill(5216841,.05);for(let t=1;t<oe;t+=4)r.rect(t,0,1,16,3898680);for(let t=0;t<12;t++)r.px(3+4*(t%4),Math.floor(r.r()*16),16052692)});Mt("pumpkin",r=>{r.fill(15632935,.04);for(let t=0;t<oe;t+=4)r.rect(t,0,1,16,13200407)});Mt("pumpkin_face",r=>{r.fill(15632935,.04),r.rect(3,4,3,3,16769643),r.rect(10,4,3,3,16769643),r.rect(3,9,10,3,16769643),r.rect(5,9,2,1,15632935),r.rect(9,11,2,1,15632935)});Mt("melon",r=>{r.fill(7319612,.05);for(let t=1;t<oe;t+=4)r.rect(t,0,2,16,4161326,.06)});Mt("crystal",r=>{r.fill(10181887,.06);for(let t=0;t<16;t++)r.px(t,(t*5+3)%16,14862847),r.px((t*3+5)%16,t,7288278);r.bevel(1.3,.8)});Mt("mossy",r=>{r.fill(6251627,.05);for(let[t,e,i,n]of[[0,0,5,4],[6,0,6,3],[13,0,3,5],[0,5,3,5],[4,5,7,5],[12,6,4,4],[0,11,6,5],[7,11,4,5],[12,11,4,5]])r.rect(t,e,i,n,r.r()<.5?9409691:7314005,.08)});var n_=(r,t=5018168,e=9)=>r.rect(7,16-e,2,e,t);Mt("tall_grass",r=>{for(let t=0;t<8;t++){let e=1+t*2,i=5+Math.floor(r.r()*8);for(let n=0;n<i;n++)r.px(he(e+Math.floor((t-4)*n*n/160),0,15),15-n,r.shade(6729024,.8+n*.035))}});for(let[r,t,e]of[["flower_red",14829373,16239934],["flower_yellow",16372546,15764018],["flower_blue",5932780,16774072],["flower_pink",16027579,16777215]])Mt(r,i=>{n_(i),i.rect(5,11,2,2,6137157),i.rect(5,3,6,5,t,.05),i.rect(6,2,4,7,t,.05),i.rect(7,4,2,2,e)});Mt("mushroom",r=>{r.rect(7,9,3,7,15918802,.04),r.rect(4,6,9,4,14172988,.05),r.rect(5,5,7,1,14172988),r.rect(6,7,2,1,16777215),r.rect(10,6,2,1,16777215)});Mt("wheat",r=>{for(let t=1;t<oe;t+=3)r.rect(t,6,1,10,12163130,.08),r.rect(t-(t>1?1:0),2,2,6,15648594,.1)});Mt("carrots",r=>{for(let t=1;t<oe;t+=5)r.rect(t,7,3,6,5219644,.15),r.rect(t+1,5,1,3,7127631),r.rect(t,13,3,3,15764018,.05)});Mt("berry_bush",r=>{r.rect(2,5,12,11,4164154,.16),r.rect(4,3,8,3,5020740,.14);for(let[t,e]of[[4,7],[9,5],[11,10],[6,11],[3,13],[9,13]])r.rect(t,e,2,2,14693723)});Mt("reeds",r=>{for(let t of[2,6,11,14])r.rect(t,2,1,14,8038474,.1),r.rect(t,2,1,4,8213808)});Mt("ladder",r=>{r.rect(2,0,2,16,10120508,.05),r.rect(12,0,2,16,10120508,.05);for(let t of[1,5,9,13])r.rect(2,t,12,2,12159570,.05)});Mt("torch",r=>{r.fill(9067066,.05),r.rect(0,0,16,4,16765775,.06)});for(let[r,t]of[["oak",12159570],["red",13190460],["blue",4158404],["white",15657696],["iron",12173512]])Mt("door_"+r+"_top",e=>{e.fill(t,.03),e.bevel(1.1,.75),e.rect(3,3,10,9,12575730),e.rect(7,3,2,9,e.shade(t,.85)),e.rect(3,7,10,1,e.shade(t,.85))}),Mt("door_"+r+"_bot",e=>{e.fill(t,.03),e.bevel(1.1,.7),e.rect(3,6,10,7,e.shade(t,.84)),e.rect(4,7,8,5,e.shade(t,.94)),e.rect(12,2,2,2,16044630)});var Ns=(r,t,e)=>Mt("sign_"+r,i=>{i.fill(t,.02),i.bevel(1.15,.75),e(i)});Ns("food",14172988,r=>{r.rect(4,5,8,2,15774298),r.rect(4,7,8,1,7190084),r.rect(4,8,8,2,8013094),r.rect(4,10,8,2,15774298)});Ns("toys",3829712,r=>{r.rect(5,4,6,6,16239934),r.rect(6,6,1,1,2236962),r.rect(9,6,1,1,2236962),r.rect(6,8,4,1,14172988),r.rect(7,10,2,3,16239934)});Ns("tools",15764018,r=>{r.rect(4,4,8,2,15002094),r.rect(7,5,2,8,7029797)});Ns("school",4034377,r=>{r.rect(3,5,5,7,15855592),r.rect(9,5,5,7,15855592),r.rect(4,7,3,1,9146521),r.rect(10,7,3,1,9146521),r.rect(8,5,1,7,14172988)});Ns("fire",12988203,r=>{r.rect(6,4,4,8,16239934),r.rect(5,7,6,4,15764018),r.rect(7,8,2,3,16777215)});Ns("star",3821480,r=>{r.rect(7,3,2,10,16239934),r.rect(3,6,10,3,16239934),r.rect(5,9,6,2,16239934)});Ns("plain",13014362,r=>{r.rect(3,5,10,1,7029797),r.rect(3,8,7,1,7029797),r.rect(3,11,9,1,7029797)});Mt("white",r=>r.fill(16119282,.01));Mt("wood_dark",r=>r.fill(8213808,.06));Mt("blanket",r=>{r.fill(4949720,.03),r.rect(0,0,16,2,16119282),r.rect(0,7,16,1,16239934)});Mt("cushion",r=>{r.fill(13721677,.04),r.bevel(1.1,.85)});var Yc=r=>{if(!(r in $c))throw new Error("no tile "+r);return $c[r]},Ct=[null],ue={air:0};function It(r,t){let e=Ct.length;if(e>255)throw new Error("too many blocks");let i=t.t??r,n=typeof i=="string"?{all:i}:i,s=n.side??n.all,a=[s,s,n.top??n.all??s,n.bottom??n.top??n.all??s,n.front??s,s].map(Yc),o={id:e,name:r,label:t.label??r.replace(/_/g," ").replace(/^./,c=>c.toUpperCase()),faces:a,shape:"cube",solid:!0,light:0,hard:1,tool:"pick",cat:"Blocks",...t};return o.opaque=t.opaque??o.shape==="cube",o.cube=o.shape==="cube",Ct.push(o),ue[r]=e,o}var Qe="Nature";var s_="Colors",Ze="Furniture",as="Lights and signs";It("grass",{t:{top:"grass_top",side:"grass_side",bottom:"dirt"},hard:.5,tool:"shovel",drop:"dirt",cat:Qe});It("dirt",{hard:.5,tool:"shovel",cat:Qe});It("stone",{hard:1.6,drop:"cobble"});It("cobble",{label:"Cobblestone",hard:1.6});It("sand",{hard:.5,tool:"shovel",cat:Qe});It("sandstone",{hard:1.2});It("gravel",{hard:.5,tool:"shovel",cat:Qe});It("snow",{t:"snow",label:"Snow",hard:.4,tool:"shovel",cat:Qe});It("snowy_grass",{t:{top:"snow",side:"snow_side",bottom:"dirt"},hard:.5,tool:"shovel",drop:"dirt",cat:Qe});It("ice",{hard:.6,cat:Qe,slip:!0});It("clay",{hard:.6,tool:"shovel",cat:Qe});It("bedrock",{label:"Bottom stone",hard:1/0,hidden:!0});It("water",{solid:!1,opaque:!1,shape:"water",hard:1/0,cat:Qe});for(let r of["oak","birch","pine"])It(r+"_log",{t:{side:r+"_log",top:r+"_top"},hard:1,tool:"axe",cat:Qe}),It(r+"_planks",{hard:.9,tool:"axe"});for(let r of["oak","birch","pine","autumn","blossom","palm"])It(r+"_leaves",{opaque:!1,leaves:!0,hard:.25,tool:"axe",cat:Qe});It("hedge",{opaque:!1,leaves:!0,hard:.3,tool:"axe",cat:Qe});It("coal_ore",{hard:1.8,drop:"coal"});It("iron_ore",{hard:2.2});It("gold_ore",{hard:2.4});It("gem_ore",{label:"Sky gem ore",hard:2.6,drop:"gem"});It("ruby_ore",{hard:2.6,drop:"ruby"});It("iron_block",{hard:2.2});It("gold_block",{hard:2.2});It("gem_block",{label:"Sky gem block",hard:2.4});It("steel",{hard:2.2});It("bricks",{hard:1.6});It("stone_bricks",{hard:1.6});It("dark_bricks",{hard:1.6});It("sand_bricks",{hard:1.6});It("mossy",{label:"Mossy stone",hard:1.6});It("glass",{opaque:!1,clear:!0,hard:.3});It("glass_blue",{label:"Tower glass",hard:.4});for(let r in kd)It("paint_"+r,{label:r[0].toUpperCase()+r.slice(1)+" block",hard:.9,cat:s_});It("road",{hard:1.2});It("road_line",{t:{top:"road_line",side:"road"},hard:1.2,turn:!0});It("road_white",{t:{top:"road_white",side:"road"},label:"Crosswalk",hard:1.2});It("sidewalk",{hard:1.2});It("path",{hard:.5,tool:"shovel"});It("farmland",{t:{top:"farmland",side:"dirt"},hard:.5,tool:"shovel",cat:Qe});It("hay",{label:"Hay bale",hard:.5,tool:"axe",cat:Qe});It("crystal",{label:"Crystal block",light:11,hard:1.8,cat:as});It("glow",{label:"Glow block",light:14,hard:.6,cat:as});It("cactus",{t:"cactus",opaque:!1,shape:"boxes",boxes:[[.08,0,.08,.92,1,.92]],hard:.5,tool:"axe",cat:Qe});It("pumpkin",{t:"pumpkin",hard:.6,tool:"axe",cat:Qe});It("pumpkin_lamp",{t:{side:"pumpkin",front:"pumpkin_face"},label:"Pumpkin lamp",light:12,hard:.6,turn:!0,cat:as});It("melon",{hard:.6,tool:"axe",cat:Qe});It("crafting_table",{t:{top:"table_top",side:"workbench"},label:"Crafting table",tool:"axe",use:"craft",cat:Ze});It("furnace",{t:{side:"stone",front:"furnace"},turn:!0,light:6,use:"craft",cat:Ze});It("chest",{t:{side:"chest"},label:"Treasure chest",tool:"axe",use:"chest",cat:Ze});It("bookshelf",{t:{side:"books",top:"oak_planks"},tool:"axe",cat:Ze});It("stove",{t:{side:"white",top:"stove_top",front:"stove"},turn:!0,use:"craft",cat:Ze});It("fridge",{t:{side:"white",front:"fridge"},turn:!0,use:"snack",cat:Ze});It("board",{t:{side:"wood_dark",front:"board"},label:"Chalkboard",turn:!0,cat:Ze});for(let r of["tall_grass","flower_red","flower_yellow","flower_blue","flower_pink","mushroom","wheat","carrots","berry_bush","reeds"])It(r,{shape:"cross",opaque:!1,solid:!1,hard:.05,tool:null,cat:Qe,plant:!0,...r.startsWith("flower_")?{label:r[7].toUpperCase()+r.slice(8)+" flower"}:{},...r==="berry_bush"?{use:"berries"}:{},...r==="carrots"?{drop:"carrot"}:{}});var ti=(r,t)=>It(r,{shape:"boxes",opaque:!1,...t}),r_=[[0,0,0,1,.5,1],[0,.5,0,1,1,.5]];for(let[r,t]of[["oak","oak_planks"],["pine","pine_planks"],["stone","stone_bricks"],["brick","bricks"],["red","paint_red"],["blue","paint_blue"],["gray","paint_black"],["green","paint_green"],["white","paint_white"],["sand","sand_bricks"]])ti(r+"_stairs",{t,label:r[0].toUpperCase()+r.slice(1)+" stairs",boxes:r_,turn:!0,stair:!0});for(let[r,t]of[["oak","oak_planks"],["stone","stone_bricks"],["white","paint_white"]])ti(r+"_slab",{t,label:r[0].toUpperCase()+r.slice(1)+" half block",boxes:[[0,0,0,1,.5,1]]});for(let[r,t]of[["oak","oak_planks"],["white","paint_white"],["iron","steel"],["stone","stone_bricks"]])It(r+"_fence",{t,label:r[0].toUpperCase()+r.slice(1)+" fence",shape:"fence",opaque:!1,tool:"axe"});for(let r of["oak","red","blue","white","iron"])It("door_"+r,{t:"door_"+r+"_bot",tTop:Yc("door_"+r+"_top"),label:r[0].toUpperCase()+r.slice(1)+" door",shape:"door",opaque:!1,turn:!0,use:"door",tool:"axe",cat:Ze});ti("ladder",{boxes:[[0,0,0,1,1,.06]],turn:!0,solid:!1,climb:!0,tool:"axe",cat:Ze});var Pe=(r,...t)=>(t.t=Yc(r),t);ti("bed",{t:"blanket",use:"bed",turn:!0,tool:"axe",cat:Ze,boxesFn:r=>r&4?[Pe("wood_dark",0,0,0,1,.3,1),Pe("white",.04,.3,0,.96,.55,1),Pe("blanket",.1,.55,.1,.9,.68,.55),Pe("wood_dark",0,.3,0,1,.95,.08)]:[Pe("wood_dark",0,0,0,1,.3,1),Pe("blanket",.02,.3,0,.98,.57,.98)]});ti("chair",{t:"oak_planks",turn:!0,use:"sit",tool:"axe",cat:Ze,boxes:[[.15,.42,.15,.85,.52,.85],[.15,.52,.15,.85,1,.25],[.15,0,.15,.27,.42,.27],[.73,0,.15,.85,.42,.27],[.15,0,.73,.27,.42,.85],[.73,0,.73,.85,.42,.85]]});ti("table",{t:"oak_planks",tool:"axe",cat:Ze,boxes:[[0,.82,0,1,.95,1],[.4,0,.4,.6,.82,.6]]});ti("sofa",{t:"cushion",turn:!0,use:"sit",tool:"axe",cat:Ze,boxes:[[0,.08,0,1,.48,1],[0,.48,0,1,.98,.28]]});ti("tv",{t:{side:"paint_black",front:"tv"},turn:!0,light:5,tool:"axe",cat:Ze,boxes:[[.04,.2,.35,.96,.95,.5],[.3,0,.3,.7,.2,.55]]});ti("sink",{t:"white",turn:!0,cat:Ze,boxesFn:()=>[Pe("paint_tan",0,0,0,1,.82,.95),Pe("white",0,.82,0,1,.95,1),Pe("steel",.44,.95,.1,.56,1,.5)]});ti("toilet",{t:"white",turn:!0,cat:Ze,use:"sit",boxes:[[.2,0,.2,.8,.45,.9],[.1,.45,0,.9,1,.28]]});ti("bathtub",{t:"white",turn:!0,cat:Ze,boxesFn:()=>[Pe("white",0,0,0,1,.2,1),Pe("white",0,.2,0,.1,.6,1),Pe("white",.9,.2,0,1,.6,1),Pe("white",.1,.2,0,.9,.6,.1),Pe("white",.1,.2,.9,.9,.6,1),Pe("ice",.1,.2,.1,.9,.42,.9)]});ti("plant_pot",{t:"clay",label:"Potted plant",cat:Ze,boxesFn:()=>[Pe("clay",.3,0,.3,.7,.35,.7),Pe("oak_leaves",.2,.35,.2,.8,.95,.8)]});ti("torch",{t:"torch",light:13,solid:!1,hard:.05,tool:null,cat:as,boxes:[[.43,0,.43,.57,.62,.57]]});ti("lantern",{t:"glow",light:14,hard:.3,cat:as,boxesFn:()=>[Pe("glow",.2,.08,.2,.8,.8,.8),Pe("paint_black",.12,0,.12,.88,.08,.88),Pe("paint_black",.12,.8,.12,.88,.92,.88)]});ti("floor_lamp",{t:"glow",label:"Lamp",light:13,hard:.3,cat:as,boxesFn:()=>[Pe("paint_black",.3,0,.3,.7,.08,.7),Pe("paint_black",.46,.08,.46,.54,.55,.54),Pe("glow",.24,.55,.24,.76,.98,.76)]});for(let r of["food","toys","tools","school","fire","star"])ti("sign_"+r,{t:{side:"wood_dark",front:"sign_"+r},turn:!0,cat:as,label:r[0].toUpperCase()+r.slice(1)+" sign",boxes:[[0,0,0,1,1,.14]]});ti("sign",{t:{side:"wood_dark",front:"sign_plain"},turn:!0,use:"sign",label:"Sign you can write on",cat:as,boxes:[[.02,.4,.42,.98,.98,.56],[.44,0,.45,.56,.4,.55]]});ti("carpet",{t:"paint_red",solid:!1,hard:.2,cat:Ze,boxes:[[0,0,0,1,.06,1]]});var AM=Uint8Array.from(Ct,r=>r&&r.turn?1:0),Yi=Uint8Array.from(Ct,r=>r&&r.opaque?1:0),RM=Uint8Array.from(Ct,r=>r&&r.solid?1:0),Us=Uint8Array.from(Ct,r=>r?r.light:0),Zi=(r,t=0)=>{if(!(r in ue))throw new Error("no block "+r);return ue[r]|t<<8};function a_(r,t){let[e,i,n,s,a,o]=r;for(let l=0;l<t;l++){let h=n,u=1-s,f=o,d=1-e;e=h,n=u,s=f,o=d}let c=[e,i,n,s,a,o];return c.t=r.t,c}var Pd=new Map,Dd=[[0,0,0,1,1,1]],Ld=[];function Ea(r,t){let e=Ct[r&255],i=r>>8;if(e.shape==="fence"){let s=[[.36,0,.36,.64,1,.64]];for(let a=0;a<4;a++){let o=t?t(o_[a],l_[a]):0,c=Ct[o&255];if(c&&(c.shape==="fence"||c.opaque))for(let l of[.3,.7])s.push(a===0?[.43,l,.64,.57,l+.17,1]:a===1?[.64,l,.43,1,l+.17,.57]:a===2?[.43,l,0,.57,l+.17,.36]:[0,l,.43,.36,l+.17,.57])}return s}let n=Pd.get(r);return n||(e.shape==="door"?n=[i&4?[0,0,0,.14,1,1]:[0,0,.43,1,1,.57]]:e.boxesFn?n=e.boxesFn(i):n=e.boxes||Dd,n=n.map(s=>a_(s,i&3)),Pd.set(r,n),n)}var o_=[0,1,0,-1],l_=[1,0,-1,0];function Nd(r,t){let e=Ct[r&255];return!e||!e.solid?Ld:e.cube?Dd:e.shape==="door"&&r>>8&4?Ld:Ea(r,t)}var yi=65535,Ce=class r{constructor(t,e,i,n=0){this.w=t,this.h=e+n,this.d=i,this.base=n,this.data=new Uint16Array(t*this.h*i).fill(yi),this.doors=[],this.park=[],this.spots=[]}i(t,e,i){return(e+this.base)*this.w*this.d+i*this.w+t}set(t,e,i,n,s=0){t<0||i<0||t>=this.w||i>=this.d||e+this.base<0||e+this.base>=this.h||(this.data[this.i(t,e,i)]=n===null?0:typeof n=="number"?n:Zi(n,s))}get(t,e,i){return t<0||i<0||t>=this.w||i>=this.d||e+this.base<0||e+this.base>=this.h?yi:this.data[this.i(t,e,i)]}fill(t,e,i,n,s,a,o,c=0){for(let l=e;l<=s;l++)for(let h=i;h<=a;h++)for(let u=t;u<=n;u++)this.set(u,l,h,o,c)}walls(t,e,i,n,s,a,o){for(let c=e;c<=s;c++){for(let l=t;l<=n;l++)this.set(l,c,i,o),this.set(l,c,a,o);for(let l=i;l<=a;l++)this.set(t,c,l,o),this.set(n,c,l,o)}}door(t,e,i,n,s){this.set(t,e,i,n,s),this.set(t,e+1,i,n,s|8)}bed(t,e,i,n){let s=[[0,1],[1,0],[0,-1],[-1,0]][n];this.set(t,e,i,"bed",n|4),this.set(t+s[0],e,i+s[1],"bed",n)}rot(t){let e=this;for(let i=0;i<fn(t,4);i++){let n=new r(e.d,e.h-e.base,e.w,e.base);for(let a=-e.base;a<e.h-e.base;a++)for(let o=0;o<e.d;o++)for(let c=0;c<e.w;c++){let l=e.get(c,a,o);if(l!==yi&&l&&Ct[l&255].turn){let h=l>>8;l=l&255|(h&-4|h+1&3)<<8}n.data[n.i(o,a,e.w-1-c)]=l}let s=a=>({...a,x:a.z,z:e.w-1-a.x});n.doors=e.doors.map(a=>({...s(a),f:a.f+1&3})),n.park=e.park.map(a=>({...s(a),f:(a.f||0)+1&3})),n.spots=e.spots.map(s),n.kind=e.kind,e=n}return e}},Rn=[{wall:"paint_white",trim:"oak_log",roof:"red",rb:"paint_red",door:"door_blue",floor:"oak_planks",tree:"oak",fence:"white_fence"},{wall:"bricks",trim:"stone_bricks",roof:"gray",rb:"paint_black",door:"door_white",floor:"birch_planks",tree:"autumn",fence:"iron_fence"},{wall:"paint_yellow",trim:"paint_white",roof:"blue",rb:"paint_blue",door:"door_red",floor:"oak_planks",tree:"blossom",fence:"white_fence"},{wall:"oak_planks",trim:"oak_log",roof:"green",rb:"paint_green",door:"door_oak",floor:"pine_planks",tree:"birch",fence:"oak_fence"},{wall:"paint_cyan",trim:"paint_white",roof:"gray",rb:"paint_black",door:"door_white",floor:"birch_planks",tree:"oak",fence:"white_fence"},{wall:"paint_pink",trim:"paint_white",roof:"pine",rb:"pine_planks",door:"door_white",floor:"birch_planks",tree:"blossom",fence:"white_fence"}],Fd={wall:"sand_bricks",trim:"sandstone",roof:"sand",rb:"sand_bricks",door:"door_blue",floor:"oak_planks",tree:"palm",fence:"oak_fence",flat:!0},zd={wall:"pine_planks",trim:"pine_log",roof:"blue",rb:"paint_blue",door:"door_red",floor:"oak_planks",tree:"pine",fence:"oak_fence"};function Aa(r,t,e,i,n,s,a){let o=0;for(;;o++){let c=n+1-o,l=i-1+o;if(c<l)break;if(c===l){for(let h=t-1;h<=e+1;h++)r.set(h,s+o,c,a.rb);break}for(let h=t-1;h<=e+1;h++)r.set(h,s+o,c,a.roof+"_stairs",0),r.set(h,s+o,l,a.roof+"_stairs",2);for(let h=l+1;h<c;h++){r.set(t,s+o,h,a.wall),r.set(e,s+o,h,a.wall);for(let u=t+1;u<e;u++)r.set(u,s+o,h,null)}}}function Zc(r,t,e,i,n,s,a){r.fill(t,s,i,e,s,n,a.trim),r.walls(t,s+1,i,e,s+1,n,a.rb)}function Ji(r,t,e,i,n,s,a,o){r.fill(t,s,i,e,s,n,o.floor),r.walls(t,s+1,i,e,a,n,o.wall),r.fill(t+1,s+1,i+1,e-1,a,n-1,null);for(let c of[t,e])for(let l of[i,n])r.fill(c,s+1,l,c,a,l,o.trim)}var ei=(r,t,e,i,n=1,s=1)=>r.fill(t,e,i,t+n-1,e+s-1,i,"glass");function Jc(r,t,e,i,n="oak_stairs"){for(let s=0;s<4;s++){r.set(t-2-s,i+s,e+1,n,1);for(let a=1;a<4;a++)i+s+a<=i+5&&(s>0||a<3)&&r.set(t-2-s,i+s+a,e+1,null)}}function h_(r,t,e=r()<.5){let i=new Ce(12,18,12),n=1,s=10,a=1,o=7,c=e?7:3;Ji(i,n,s,a,o,0,c,t);let l=4+Math.floor(r()*3);return i.door(l,1,o,t.door,0),i.doors.push({x:l,z:o,f:0}),i.fill(l,0,o+1,l,0,11,"path"),ei(i,n+1,2,o,2),ei(i,s-2,2,o,2),ei(i,3,2,a,2),i.fill(n,2,3,n,2,4,"glass"),i.fill(s,2,4,s,2,5,"glass"),i.set(n+1,1,a+1,"fridge",0),i.set(n+2,1,a+1,"stove",0),i.set(n+3,1,a+1,"sink",0),i.set(n+1,1,4,"table"),i.set(n+1,1,5,"chair",2),i.set(n+2,1,4,"chair",3),i.set(s-1,1,o-1,"sofa",3),i.set(s-1,1,o-2,"sofa",3),i.set(5,1,2,"floor_lamp"),e?(i.fill(n,4,a,s,4,o,t.floor),i.walls(n,4,a,s,4,o,t.trim),Jc(i,s,a,1),i.set(7,1,o-1,"tv",2),ei(i,n+2,6,o,2),ei(i,s-3,6,o,2),i.fill(n,6,3,n,6,4,"glass"),i.fill(s,6,3,s,6,4,"glass"),i.bed(n+1,5,o-2,0),i.bed(n+3,5,o-2,0),i.set(n+2,5,o-1,"floor_lamp"),i.set(s-1,5,o-1,"bookshelf"),i.set(s-2,5,o-1,"bookshelf"),i.set(n+1,5,a+1,"bathtub"),i.set(n+2,5,a+1,"toilet",0),i.set(6,5,4,"carpet"),i.set(5,5,4,"carpet")):(i.bed(s-1,1,a+1,0),i.set(s-2,1,a+1,"bookshelf")),t.flat?Zc(i,n,s,a,o,c+1,t):Aa(i,n,s,a,o,c+1,t),!t.flat&&r()<.6&&i.fill(s-1,c+2,3,s-1,c+6,3,"bricks"),Od(i,r,t,l),i.kind="house",i}function Od(r,t,e,i){for(let n=0;n<12;n++)Math.abs(n-i)>1&&(t()<.55&&r.set(n,1,8,ce(t,["flower_red","flower_yellow","flower_pink","flower_blue","hedge"])),r.get(n,0,11)===yi&&r.set(n,1,11,e.fence))}function c_(r,t){let e=new Ce(12,14,12);Ji(e,0,6,1,7,0,3,t),Ji(e,7,11,1,7,0,3,{...t,floor:"sidewalk"}),e.door(3,1,7,t.door,0),e.doors.push({x:3,z:7,f:0}),e.fill(3,0,8,3,0,11,"path"),ei(e,1,2,7),ei(e,5,2,7),ei(e,2,2,1,2),e.fill(0,2,3,0,2,5,"glass"),e.fill(8,1,7,10,3,7,null),e.fill(8,0,8,10,0,11,"road"),e.park.push({x:9,z:4,f:0}),e.set(6,1,3,null),e.door(6,1,3,"door_white",1),e.set(7,1,3,null),e.set(7,2,3,null),e.set(1,1,2,"fridge",0),e.set(2,1,2,"stove",0),e.set(3,1,2,"sink",0),e.bed(5,1,5,2),e.set(1,1,6,"sofa",1),e.set(1,1,5,"sofa",1),e.set(4,1,2,"floor_lamp"),e.set(3,1,4,"carpet"),e.set(10,1,2,"crafting_table"),e.set(8,1,2,"chest"),e.set(9,3,2,"lantern"),t.flat?Zc(e,0,11,1,7,4,t):(Aa(e,0,6,1,7,4,t),e.fill(7,4,0,11,4,8,t.rb)),Od(e,r,t,3);for(let i=7;i<12;i++)e.set(i,1,8,null),e.set(i,1,11,null);return e.kind="house",e}function u_(r,t){let e=new Ce(25,20,25),i=3,n=21,s=2,a=14;Ji(e,i,n,s,a,0,8,t),e.fill(i,4,s,n,4,a,t.floor),e.walls(i,4,s,n,4,a,t.trim),Jc(e,n,s,1),e.door(12,1,a,t.door,0),e.door(11,1,a,t.door,0),e.doors.push({x:12,z:a,f:0});for(let o of[5,8,15,18])ei(e,o,2,a,2,2),ei(e,o,6,a,2,2);ei(e,11,6,a,2,2);for(let o of[5,9])for(let c of[i,n])e.fill(c,2,o,c,2,o+2,"glass"),e.fill(c,6,o,c,6,o+2,"glass");e.fill(9,1,s+2,9,3,9,t.wall),e.fill(9,1,6,9,2,6,null),e.fill(10,0,5,14,0,12,"paint_red");for(let o=4;o<9;o++)e.set(o,1,3,["fridge","stove","sink","stove","crafting_table"][o-4],0);for(let o=5;o<8;o++)e.set(o,1,8,"table"),e.set(o,1,9,"chair",2),e.set(o,1,7,"chair",0);for(let o=16;o<20;o++)e.set(o,1,12,"sofa",2);e.set(18,1,8,"tv",0),e.set(20,1,13,"floor_lamp"),e.set(4,1,13,"floor_lamp"),e.set(15,1,13,"plant_pot"),e.set(8,1,13,"plant_pot"),e.set(12,3,8,"lantern"),e.set(6,3,6,"lantern");for(let o of[5,8,15,18])e.bed(o,5,11,0);for(let o of[6,9,16])e.set(o,5,13,"floor_lamp");for(let o=6;o<11;o++)e.set(20,5,o,"bookshelf");e.set(4,5,3,"bathtub"),e.set(5,5,3,"toilet",0),e.set(6,5,3,"sink",0),e.set(12,7,8,"lantern"),t.flat?Zc(e,i,n,s,a,9,t):Aa(e,i,n,s,a,9,t);for(let o of[10,13])e.fill(o,1,16,o,4,16,"paint_white");e.fill(9,5,15,14,5,16,t.rb),e.fill(11,0,15,12,0,24,"sidewalk"),Bd(e,18,20);for(let o=0;o<25;o++)o!==11&&o!==12&&e.set(o,1,24,"hedge");for(let o=0;o<24;o++)e.set(0,1,o,"hedge"),e.set(24,1,o,"hedge");return e.fill(4,0,17,7,0,24,"road"),e.fill(4,1,24,7,1,24,null),e.park.push({x:5,z:20,f:0,kind:"sport"}),$l(e,22,1,17,t.tree,r),e.kind="house",e}function Bd(r,t,e){r.fill(t-2,0,e-2,t+2,0,e+2,"stone_bricks"),r.walls(t-2,1,e-2,t+2,1,e+2,"stone_slab"),r.fill(t-1,0,e-1,t+1,0,e+1,"water"),r.fill(t,0,e,t,2,e,"stone_bricks"),r.set(t,3,e,"water")}function $l(r,t,e,i,n,s=Math.random){Kc((a,o,c,l)=>{(r.get(a,o,c)===yi||r.get(a,o,c)===0)&&r.set(a,o,c,l)},t,e,i,n,s)}function Kc(r,t,e,i,n,s){let a=Zi(n==="birch"?"birch_log":n==="pine"?"pine_log":"oak_log"),o=Zi(n+"_leaves");if(n==="pine"){let l=7+Math.floor(s()*4);for(let h=0;h<l;h++)r(t,e+h,i,a);for(let h=2;h<=l+1;h++){let u=h>l?0:(l-h)%3+(h<l-3?1:0);for(let f=-u;f<=u;f++)for(let d=-u;d<=u;d++)(f||d||h>=l)&&Math.abs(f)+Math.abs(d)<=u+(u>1?1:0)&&r(t+f,e+h,i+d,o)}return}if(n==="palm"){let l=6+Math.floor(s()*3);for(let h=0;h<l;h++)r(t,e+h,i,a);r(t,e+l,i,o);for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]])r(t+h,e+l,i+u,o),r(t+h*2,e+l,i+u*2,o),r(t+h*3,e+l-1,i+u*3,o),r(t+h+u,e+l,i+u+h,o);return}let c=4+Math.floor(s()*3);for(let l=0;l<c;l++)r(t,e+l,i,a);for(let l=c-2;l<=c+1;l++){let h=l>=c?1:2;for(let u=-h;u<=h;u++)for(let f=-h;f<=h;f++)!u&&!f&&l<c||Math.abs(u)===h&&Math.abs(f)===h&&(l===c+1||s()<.5)||r(t+u,e+l,i+f,o)}}function Ud(r,t,e,i){let n=new Ce(25,e*4+6,25),s=4,a=20,o=3,c=i?17:15,l=i?"glass_blue":t.wall;for(let u=0;u<e;u++){let f=u*4;n.fill(s,f,o,a,f,c,u?t.floor:"stone_bricks"),n.walls(s,f+1,o,a,f+3,c,l),n.walls(s,f,o,a,f,c,t.trim==="oak_log"?"paint_white":t.trim),n.fill(s+1,f+1,o+1,a-1,f+3,c-1,null);for(let d of[s,a])for(let p of[o,c])n.fill(d,f,p,d,f+3,p,i?"steel":"stone_bricks");for(let d=s+2;d<a-1;d+=3)ei(n,d,f+2,c,2,i?2:1),ei(n,d,f+2,o,2,i?2:1);for(let d=o+2;d<c-1;d+=3)for(let p of[s,a])n.fill(p,f+2,d,p,f+2,d+1,"glass")}for(let u=0;u<e;u++){let f=u*4+1;if(Jc(n,a,o,f,"stone_stairs"),n.set(12,f+2,9,"lantern"),n.set(6,f+2,12,"lantern"),n.set(17,f+2,12,"lantern"),u&&!i){n.fill(12,f,8,12,f+2,c-1,t.wall),n.fill(s+1,f,8,a-1,f+2,8,t.wall),n.fill(s+1,f+2,8,a-1,f+2,8,t.wall),n.door(9,f,8,"door_white",0),n.door(15,f,8,"door_white",0);for(let d of[0,8])n.bed(5+d,f,c-2,0),n.set(7+d,f,c-1,"sofa",2),n.set(5+d,f,9,"stove",0),n.set(6+d,f,9,"fridge",0),n.set(8+d,f,11,"table"),n.set(8+d,f,12,"chair",2)}else if(u){for(let d=6;d<19;d+=4)for(let p of[8,12])n.set(d,f,p,"table"),n.set(d+1,f,p,"table"),n.set(d,f,p+1,"chair",2),n.set(d+1,f+0,p-1,"bookshelf");n.set(5,f,5,"plant_pot")}else{for(let d=7;d<11;d++)n.set(d,1,8,"table");n.set(6,1,c-1,"plant_pot"),n.set(18,1,c-1,"plant_pot"),n.set(16,1,c-1,"sofa",2),n.set(15,1,c-1,"sofa",2)}}let h=e*4;n.fill(s,h,o,a,h,c,t.trim==="oak_log"?"paint_white":t.trim),n.walls(s,h+1,o,a,h+1,c,i?"steel":t.rb);for(let u=1;u<4;u++)n.set(a-2-u,h,o+1,u===3?Zi("stone_stairs",1):null);i&&(n.fill(12,h+1,10,12,h+4,10,"steel"),n.set(12,h+5,10,"glow")),n.door(12,1,c,"door_iron",0),n.door(11,1,c,"door_iron",0),n.doors.push({x:12,z:c,f:0}),n.fill(11,0,c+1,12,0,24,"sidewalk"),n.fill(1,0,19,9,0,24,"road");for(let u of[2,5,8])n.set(u+1,0,20,"road_white"),n.park.push({x:u,z:21,f:0});return $l(n,16,1,21,t.tree,r),$l(n,21,1,21,t.tree,r),n.kind="home",n}function f_(r,t){let e=new Ce(25,9,25),i=["food","toys","tools"];for(let n=0;n<3;n++){let s=n*8,a=s+8,o=["paint_red","paint_blue","paint_orange"][n],c={...t,wall:n&1?t.wall:"bricks",floor:"birch_planks"};Ji(e,s,a,2,12,0,4,c),e.fill(s+1,1,12,s+2,3,12,"glass"),e.fill(a-2,1,12,a-1,3,12,"glass"),e.door(s+4,1,12,"door_white",0),e.doors.push({x:s+4,z:12,f:0}),e.fill(s,5,2,a,5,12,"paint_white"),e.walls(s,6,2,a,6,12,o);for(let l=s+1;l<a;l++)e.set(l,4,13,l&1?o.replace("paint_","")==="orange"?"paint_orange":o:"paint_white");e.set(s+4,5,13,"sign_"+i[n],0),e.set(s+4,4,13,"sign_"+i[n],0);for(let l=s+2;l<a-1;l++)e.set(l,1,5,"table");e.set(s+4,1,3,"chair",0),e.set(s+4,4,8,"lantern"),e.spots.push({x:s+4,z:4,shop:i[n]});for(let l of[7,8,9,10])e.set(s+1,1,l,n===0?ce(r,["melon","pumpkin","hay"]):n===1?ce(r,["paint_red","paint_yellow","paint_lime","paint_pink"]):"chest"),e.set(a-1,1,l,n===0?"fridge":"bookshelf",3)}e.fill(0,0,13,24,0,15,"sidewalk"),e.fill(0,0,16,24,0,24,"road");for(let n=0;n<25;n+=4)e.fill(n,0,16,n,0,20,"road_white");for(let n of[2,10,14,22])e.park.push({x:n,z:18,f:0});return e.kind="shop",e}function d_(r,t){let e=new Ce(25,12,25),i={...t,wall:"bricks",trim:"paint_white",floor:"birch_planks"};Ji(e,1,23,1,12,0,4,i),e.fill(1,5,1,23,5,12,"paint_white"),e.walls(1,6,1,23,6,12,"paint_red");for(let n of[9,15])e.fill(n,1,2,n,4,11,"paint_white"),e.door(n,1,9,"door_oak",1);for(let n of[2,16]){for(let s=n+1;s<n+6;s+=2)for(let a of[5,8])e.set(s,1,a,"table"),e.set(s,1,a+1,"chair",2);for(let s=n+1;s<n+5;s++)e.set(s,2,2,"board",0);e.set(n+3,4,6,"lantern"),e.set(n,1,11,"bookshelf")}for(let n of[3,6,18,21])ei(e,n,2,12,2,2);for(let n of[3,6,18,21])ei(e,n,3,1,2,1);return e.door(12,1,12,"door_red",0),e.door(11,1,12,"door_red",0),e.doors.push({x:12,z:12,f:0}),e.set(12,4,7,"lantern"),e.set(12,1,3,"chest"),e.set(10,1,3,"plant_pot"),e.set(14,1,3,"plant_pot"),e.set(12,4,13,"sign_school",0),e.fill(11,5,12,13,8,12,"bricks"),e.set(12,7,12,"glow"),e.fill(11,9,12,13,9,12,"red_stairs"),e.fill(11,0,13,12,0,24,"sidewalk"),e.fill(1,0,19,9,0,24,"road"),e.park.push({x:5,z:21,f:1,kind:"bus"}),Gd(e,15,15),e.kind="school",e.spots.push({x:18,z:20,park:!0}),e}function Gd(r,t,e){r.fill(t,0,e,t+8,0,e+7,"sand"),r.fill(t+1,1,e+1,t+1,3,e+1,"paint_blue"),r.fill(t+3,1,e+1,t+3,3,e+1,"paint_blue"),r.fill(t+1,1,e+3,t+1,3,e+3,"paint_blue"),r.fill(t+3,1,e+3,t+3,3,e+3,"paint_blue"),r.fill(t+1,3,e+1,t+3,3,e+3,"paint_yellow");for(let i=0;i<3;i++)r.set(t+4+i,3-i,e+2,"red_stairs",1);for(let i=1;i<4;i++)r.set(t,i,e+2,"ladder",3);r.fill(t+6,1,e+5,t+6,3,e+5,"iron_fence"),r.fill(t+2,1,e+5,t+2,3,e+5,"iron_fence"),r.fill(t+2,4,e+5,t+6,4,e+5,"paint_red"),r.set(t+4,1,e+5,"oak_slab"),r.set(t+4,2,e+5,"iron_fence"),r.set(t+4,3,e+5,"iron_fence"),r.set(t+7,1,e+7,"chair",2)}function p_(r,t){let e=new Ce(25,14,25);e.fill(11,0,0,13,0,24,"path"),e.fill(0,0,11,24,0,13,"path"),Bd(e,12,12),Gd(e,14,15);for(let i=15;i<22;i++)for(let n=2;n<10;n++)(n-5.5)**2/15+(i-18)**2/11<1&&e.set(n,0,i,"water");e.set(1,1,16,"reeds"),e.set(1,1,19,"reeds");for(let[i,n]of[[4,4],[8,7],[3,9],[17,3],[21,6],[17,9],[22,11]])n!==11&&$l(e,i,1,n,t.tree,r);for(let[i,n,s]of[[10,6,1],[14,6,3],[10,17,1],[6,10,0]])e.set(i,1,n,"sofa",s);for(let i=0;i<26;i++){let n=Math.floor(r()*25),s=Math.floor(r()*25);e.get(n,0,s)===yi&&e.get(n,1,s)===yi&&e.set(n,1,s,ce(r,["flower_red","flower_yellow","flower_pink","flower_blue"]))}for(let[i,n]of[[10,10],[14,14],[10,14],[14,10]])e.set(i,1,n,"iron_fence"),e.set(i,2,n,"lantern");for(let i=0;i<5;i++)e.spots.push({x:[11,13,12,11,13][i],z:[5,20,8,3,22][i],park:!0});return e.kind="park",e}function m_(r,t){let e=new Ce(25,14,25),i={...t,wall:"paint_red",trim:"paint_white",floor:"sidewalk"};Ji(e,1,16,2,12,0,5,i),e.fill(1,6,2,16,6,12,"paint_white"),e.walls(1,7,2,16,7,12,"paint_red"),Ji(e,17,23,2,12,0,5,{...i,wall:"paint_blue"}),e.fill(17,6,2,23,6,12,"paint_white");for(let n of[3,8,13])e.fill(n-1,1,12,n+1,4,12,null);e.park.push({x:3,z:8,f:0,kind:"fire"},{x:8,z:8,f:0,kind:"ambulance"},{x:13,z:8,f:0,kind:"police"});for(let n of[3,8,13])e.set(n,5,6,"lantern");return e.set(8,5,13,"sign_fire",0),e.set(20,5,13,"sign_star",0),e.door(20,1,12,"door_white",0),e.doors.push({x:20,z:12,f:0}),ei(e,18,2,12,1,2),ei(e,22,2,12,1,2),e.set(18,1,3,"table"),e.set(18,1,4,"chair",2),e.set(20,5,6,"lantern"),e.bed(22,1,3,0),e.set(20,1,3,"board",0),e.fill(16,7,2,18,11,4,"bricks"),e.set(17,12,3,"glow"),e.fill(0,0,13,24,0,24,"road"),e.fill(17,0,13,23,0,24,"sidewalk"),e.kind="shop",e}function Hd(r,t){let e=new Ce(25,14,25),i={wall:"paint_red",trim:"paint_white",roof:"gray",rb:"paint_black",floor:"path"};Ji(e,1,9,2,10,0,4,i),e.fill(4,1,10,6,3,10,null),Aa(e,1,9,2,10,5,i),e.fill(2,1,3,3,2,4,"hay"),e.set(8,1,3,"hay"),e.set(5,4,6,"lantern"),e.set(8,1,5,"hay"),e.set(8,1,6,"crafting_table");let n=["wheat","carrots","berry_bush"];for(let s=0;s<3;s++)e.fill(12+s*4,0,2,14+s*4,0,11,"farmland"),e.fill(12+s*4,1,2,14+s*4,1,11,n[s]),s<2&&e.fill(15+s*4,0,2,15+s*4,0,11,"water");e.walls(1,1,14,14,1,23,"oak_fence"),e.fill(7,1,14,8,1,14,null),e.fill(17,0,14,23,0,23,"farmland");for(let s=17;s<24;s+=2)for(let a=14;a<24;a+=2)e.set(s,1,a,s+a&2?"pumpkin":"melon");return e.park.push({x:16,z:13,f:1,kind:"pickup"}),e.spots.push({x:7,z:18,animals:!0}),e.kind="farm",e}function g_(r){let t=new Ce(25,24,25),e="stone_bricks";t.fill(0,0,0,24,0,24,"cobble"),t.walls(1,1,1,23,6,23,e);for(let i=1;i<24;i+=2)for(let[n,s]of[[i,1],[i,23],[1,i],[23,i]])t.set(n,7,s,e);for(let[i,n]of[[0,0],[20,0],[0,20],[20,20]]){t.walls(i,1,n,i+4,11,n+4,e),t.fill(i+1,1,n+1,i+3,11,n+3,null),t.fill(i,12,n,i+4,12,n+4,e);for(let[o,c]of[[0,0],[2,0],[4,0],[0,2],[4,2],[0,4],[2,4],[4,4]])t.set(i+o,13,n+c,e);t.fill(i+2,13,n+2,i+2,16,n+2,"oak_fence"),t.fill(i+3,15,n+2,i+4,16,n+2,ce(r,["paint_blue","paint_red","paint_yellow"]));let s=i||i+4,a=n||n+4;t.fill(i+2,1,a,i+2,2,a,null);for(let o=1;o<=12;o++)t.set(i+1,o,n+2,"ladder",1);t.set(i+3,3,n+1,"torch")}t.fill(10,1,23,14,5,23,"dark_bricks"),t.fill(11,1,23,13,4,23,null),t.fill(11,0,20,13,0,24,"path"),Ji(t,6,18,5,16,0,9,{wall:e,trim:"dark_bricks",floor:"dark_bricks"}),t.fill(6,10,5,18,10,16,e);for(let i=6;i<19;i+=2)t.set(i,11,5,e),t.set(i,11,16,e);for(let i=5;i<17;i+=2)t.set(6,11,i,e),t.set(18,11,i,e);t.door(12,1,16,"door_oak",0),t.door(11,1,16,"door_oak",0),t.doors.push({x:12,z:16,f:0}),t.fill(11,0,7,12,0,15,"paint_red"),t.fill(10,1,6,13,1,7,"gold_block"),t.set(11,2,6,"chair",0),t.set(12,2,6,"chair",0),t.fill(11,3,6,12,5,6,"paint_purple");for(let i of[8,16])for(let n of[8,13])t.fill(i,1,n,i,9,n,"dark_bricks"),t.set(i,5,n+1,"lantern");for(let i of[8,10,14,16])t.fill(i,4,16,i,6,16,"glass");for(let i of[8,12])t.fill(6,4,i,6,6,i,"glass"),t.fill(18,4,i,18,6,i,"glass");return t.set(16,1,6,"chest"),t.set(17,1,6,"chest"),t.set(7,1,6,"bookshelf"),t.set(7,1,7,"bookshelf"),t.kind="castle",t}function x_(r){let t=new Ce(13,5,13,9);t.fill(0,-8,0,12,-3,12,"steel"),t.fill(1,-7,1,11,-4,11,null),t.fill(1,-8,1,11,-8,11,"dark_bricks"),t.fill(2,-6,0,10,-5,0,"glass_blue"),t.fill(2,-2,2,4,0,4,"stone");for(let e=-7;e<=0;e++)t.set(3,e,3,"ladder",0);t.fill(3,-7,2,3,0,2,"steel"),t.set(3,1,3,null),t.fill(1,1,1,5,1,2,"mossy"),t.fill(1,2,1,4,2,2,"mossy"),t.set(5,1,3,"mossy"),t.set(1,1,3,"mossy"),t.set(2,1,4,"torch");for(let e=6;e<11;e++)t.set(e,-7,1,e&1?"tv":"crafting_table",0);t.set(8,-7,3,"chair",2),t.set(1,-7,11,"chest"),t.set(2,-7,11,"chest"),t.bed(11,-7,9,0),t.set(11,-7,4,"fridge",3),t.set(11,-7,5,"furnace",3);for(let[e,i]of[[2,6],[10,6],[6,10],[6,2]])t.set(e,-4,i,"glow");return t.fill(5,-7,6,7,-7,8,"paint_blue"),t.set(6,-6,7,"crystal"),t.kind="base",t}function __(r){let t=new Ce(11,16,11),e=5;t.fill(e,1,e,e+1,11,e+1,"oak_log"),t.fill(1,6,1,10,6,10,"oak_planks"),t.walls(1,7,1,10,7,10,"oak_fence"),t.walls(3,7,2,9,9,8,"birch_planks"),t.fill(4,7,3,8,9,7,null),t.fill(e,7,e,e+1,9,e+1,"oak_log"),t.door(4,7,8,"door_oak",0),ei(t,6,8,8,2),t.fill(3,8,4,3,8,5,"glass"),t.fill(1,10,1,10,10,10,"oak_leaves"),t.fill(2,11,2,9,12,9,"oak_leaves"),t.fill(4,13,4,7,13,7,"oak_leaves"),t.fill(e,10,e,e+1,11,e+1,"oak_log"),t.bed(8,7,3,0),t.set(4,7,3,"chest"),t.set(4,7,5,"floor_lamp");for(let i=1;i<8;i++)t.set(2,i,10,i<7?"oak_log":null);t.fill(3,1,10,3,6,10,"oak_log");for(let i=1;i<=6;i++)t.set(4,i,10,"ladder",1);return t.set(4,7,10,null),t.fill(2,7,9,2,7,9,null),t.set(3,7,10,null),t.kind="fun",t}function y_(){let r=new Ce(9,22,9),t=4,e=(i,n,s)=>{for(let a=-4;a<=4;a++)for(let o=-4;o<=4;o++){let c=Math.sqrt(a*a+o*o);c<=n+.3&&r.set(t+a,i,t+o,c>n-.8?s:null)}};for(let i=3;i<15;i++)e(i,3,i%5===0?"paint_red":"paint_white");e(3,3,"steel"),r.fill(2,3,2,6,3,6,"steel");for(let i=0;i<4;i++)e(15+i,3-i*.8,"paint_red");r.set(t,19,t,"glow");for(let[i,n]of[[0,4],[8,4],[4,0],[4,8]])r.fill(i,1,n,i,6,n,"paint_blue");r.fill(3,1,3,5,2,5,"dark_bricks"),r.set(t,1,7,"stone_stairs",0),r.set(t,2,7,null),r.set(t,4,7,null),r.set(t,5,7,null);for(let i=1;i<5;i++)r.set(t+1,i,8,"ladder",0);return r.set(t,9,7,"glass"),r.set(t,10,7,"glass"),r.set(t,4,2,"tv",0),r.set(t,4,3,"chair",2),r.set(3,7,2,"glow"),r.kind="fun",r}function v_(r,t){let e=Hd(r,t),i=new Ce(11,14,11);for(let n=0;n<14;n++)for(let s=0;s<11;s++)for(let a=0;a<11;a++)i.data[i.i(a,n,s)]=e.get(a,n,s);return i}function b_(r,t){let e=new Ce(7,7,9);return Ji(e,0,6,0,7,0,4,{...t,floor:"sidewalk"}),e.fill(1,1,7,5,3,7,null),e.fill(0,5,0,6,5,8,t.rb),e.set(1,1,1,"crafting_table"),e.set(5,1,1,"chest"),e.set(3,4,1,"lantern"),e.fill(1,0,8,5,0,8,"road"),e}function M_(r){let t={wall:"mossy",trim:"pine_log",floor:"pine_planks",roof:"pine",rb:"pine_planks"},e=new Ce(10,12,9);Ji(e,1,8,1,6,0,3,t),Aa(e,1,8,1,6,4,t),e.door(4,1,6,"door_oak",0),e.set(7,1,2,"chest"),e.bed(2,1,2,0),e.set(5,1,2,"crafting_table"),e.set(6,2,6,"glass"),e.set(2,2,6,null);for(let i=0;i<9;i++)e.set(1+Math.floor(r()*8),4+Math.floor(r()*3),1+Math.floor(r()*6),null);return e.kind="abandoned",e}function w_(r){let t=new Ce(11,15,11);for(let e=0;e<13;e++)for(let i=0;i<11;i++)for(let n=0;n<11;n++){let s=Math.hypot(i-5,n-5);e&&s<3.6&&t.set(i,e,n,null),s<4.8&&s>=3.6&&r()>(e-5)/9&&t.set(i,e,n,r()<.5?"mossy":"stone_bricks"),!e&&s<4.8&&t.set(i,e,n,"cobble")}return t.fill(5,1,9,5,2,10,null),t.set(5,1,5,"chest"),t.set(3,1,5,"torch"),t.set(7,1,5,"torch"),t.kind="abandoned",t}function S_(r){let t=new Ce(17,16,17,2),e=8;for(let i=-1;i<13;i++)for(let n=0;n<17;n++)for(let s=0;s<17;s++){let a=Math.hypot((n-e)*.9,s-5)+Math.sin(n*2+s+i*.7)*.45;a<6.2-i*.26&&t.set(n,i,s,i===12||a>6.2-(i+1)*.26?"grass":i>9?"dirt":"stone")}for(let i=e-1;i<=e+1;i++){for(let s=4;s<13;s++)t.set(i,11,s,s<9?"water":null);let n=8;for(let s=11;s>=0;s--){for(;n<15&&t.get(i,s,n)!==yi&&t.get(i,s,n)!==0;)t.set(i,s,n,"water"),n++;t.set(i,s,n,"water")}}for(let i=3;i<14;i++)for(let n=9;n<17;n++)Math.hypot(i-e,(n-12.5)*1.2)<5&&(t.set(i,0,n,"water"),t.set(i,-1,n,"sand"));return t.kind="waterfall",t}function T_(r){let t=new Ce(11,5,11),e=ce(r,["paint_red","paint_blue","paint_orange"]);for(let i=1;i<5;i++)for(let n=0;n<3;n++)t.set(1+n,1+n,i,e),t.set(6-n,1+n,i,e);t.bed(3,1,2,0),t.set(7,0,7,"gravel"),t.set(7,1,7,"torch");for(let[i,n,s]of[[5,7,1],[9,7,3],[7,9,2]])t.set(i,1,n,"chair",s);return t.set(8,1,3,"chest"),t.kind="camp",t}function E_(r){let t=new Ce(9,6,30,16);t.walls(1,1,24,7,3,28,"oak_log"),t.fill(2,1,25,6,3,28,null),t.fill(1,4,24,7,4,28,"oak_planks");for(let e=0;e<15;e++){let i=25-e,n=-e;t.fill(3,n+1,i,5,n+3,i,null),t.fill(3,n,i,5,n,i,"stone_stairs",0),t.fill(3,n-1,i,5,n-1,i,"cobble"),e%4===2&&t.set(3,n+2,i,"lantern")}t.fill(1,-15,1,7,-15,11,"cobble"),t.fill(1,-14,1,7,-11,11,null);for(let e of[2,6,10])t.fill(1,-14,e,1,-11,e,"oak_log"),t.fill(7,-14,e,7,-11,e,"oak_log"),t.fill(1,-11,e,7,-11,e,"oak_planks"),t.set(4,-12,e,"lantern");for(let[e,i,n]of[[2,-13,"gold_ore"],[4,-13,"gem_ore"],[5,-12,"ruby_ore"],[6,-13,"iron_ore"],[3,-14,"coal_ore"]])t.set(e,i,0,n);return t.set(6,-14,1,"chest"),t.set(2,-14,1,"crafting_table"),t.kind="mine",t}var Ra={house:h_,garageHouse:c_,mansion:u_,apartments:(r,t)=>Ud(r,t,4+Math.floor(r()*2),!1),skyscraper:(r,t)=>Ud(r,t,8+Math.floor(r()*3),!0),shops:f_,school:d_,park:p_,station:m_,farm:Hd,castle:g_,base:x_,treehouse:__,rocket:y_,barn:v_,garage:b_,cabin:M_,ruin:w_,waterfall:S_,camp:T_,mine:E_},Vd=[["house","Family house"],["garageHouse","House with garage"],["mansion","Mansion"],["castle","Castle"],["apartments","Apartments"],["skyscraper","Skyscraper"],["shops","Shops"],["school","School"],["station","Fire and police"],["farm","Farm"],["barn","Barn"],["garage","Garage"],["park","Park"],["base","Secret base"],["treehouse","Tree house"],["rocket","Rocket ship"],["waterfall","Waterfall"]];var pn=288,Se=36,Wd=["Maple","Sunny","River","Golden","Pebble","Willow","Copper","Bright","Honey","Clover","Silver","Apple","Windy","Coral","Rocket","Lucky","Thunder","Moon"],Xd=["ville","ton"," Falls"," Springs"," Harbor","field"," Hills"," Crossing","wood"," Landing"," City"," Bay"],gt=ue,A_={ocean:3109828,beach:15391136,plains:7979088,forest:5018688,desert:15125894,snow:15726074,mountain:9278104,peak:16777215,road:5067355,walk:12829629,town:9424998,roof:12999237,river:4165596},Yl=class{constructor(t){this.seed=t>>>0;let e=i=>new Wl((t^Math.imul(i,2654435761))>>>0);[this.a,this.b,this.c,this.d,this.e,this.f,this.g,this.k]=[1,2,3,4,5,6,7,8].map(e),this.towns=new Map,this.segs=new Map,this.bps=new Map,this.feats=new Map,this.o={},this.ox=dn(t,1)%5e3,this.oz=dn(t,2)%5e3}low(t,e){return t+=this.ox+.37,e+=this.oz+.71,36+21*this.a.n2(t/460,e/460)+5*this.b.n2(t/140,e/140)}climate(t,e){return[this.e.n2((t+this.ox)/620+7,(e+this.oz)/620)*$i(130,430,Math.hypot(t-144,e-144)),this.f.n2((t+this.oz)/400,(e+this.ox)/400+3)]}town(t,e){let i=t+","+e,n=this.towns.get(i);if(n)return n;let s=_i(dn(t,e,this.seed^77)),a=t===0&&e===0,o=pn/2,c=Math.round(t*pn+o+(a?0:(s()-.5)*48)),l=Math.round(e*pn+o+(a?0:(s()-.5)*48)),h=s(),u=a?"town":h<.4?"village":h<.72?"town":"city",f=u==="village"?2:4,[d]=this.climate(c,l),p=d>.24,x=d<-.2;n={key:i,rx:t,rz:e,cx:c,cz:l,type:u,n:f,half:f/2*Se+5,level:he(Math.round(this.low(c,l)),33,43),hot:p,cold:x,name:a?"Jaceville":Wd[Math.floor(s()*Wd.length)]+Xd[Math.floor(s()*Xd.length)],lots:[],homes:[],shops:[],parks:[],cars:[],walk:p?"sandstone":x?"stone_bricks":u==="village"?"path":"sidewalk"};let m=[];for(let M=0;M<f;M++)for(let w=0;w<f;w++)m.push([M,w]);for(let M=m.length-1;M>0;M--){let w=Math.floor(s()*(M+1));[m[M],m[w]]=[m[w],m[M]]}let g=a?["park","shops","school","mansion","station","apartments","castle","homes","homes","homes","homes","homes","homes","homes","homes","homes"]:u==="city"?["skyscraper","skyscraper","skyscraper","skyscraper","apartments","apartments","apartments","shops","shops","park","station","school","homes","homes","homes","mansion"]:u==="town"?["park","shops","shops","school","station","apartments","mansion",s()<.5?"castle":"farm","homes","homes","homes","homes","homes","homes","homes","homes"]:["homes","homes",s()<.4?"castle":"farm",s()<.5?"park":"shops"];a&&m.sort((M,w)=>Math.hypot(M[0]-1.5,M[1]-1.5)-Math.hypot(w[0]-1.5,w[1]-1.5));let _=p?Fd:x?zd:null,b=Math.floor(s()*Rn.length),v=(M,w,y,S,R)=>{let A=_?{..._,door:Rn[Math.floor(s()*6)].door,wall:s()<.3?p?"paint_white":"paint_tan":_.wall}:Rn[(b+Math.floor(s()*3))%Rn.length],D={type:M,x:w,z:y,w:S,d:S,y:n.level,rot:R,pal:A,seed:dn(w,y,this.seed),id:n.lots.length};n.lots.push(D);let k=this.bp(D);for(let I of k.doors){let L=[[0,1],[1,0],[0,-1],[-1,0]][I.f],z={x:w+I.x+.5,z:y+I.z+.5,dx:L[0],dz:L[1],lot:D};(k.kind==="shop"||k.kind==="school"?n.shops:n.homes).push(z)}for(let I of k.spots)I.park?n.parks.push({x:w+I.x+.5,z:y+I.z+.5}):I.animals?n.barnyard={x:w+I.x,z:y+I.z}:I.shop&&(n.keepers??=[]).push({x:w+I.x+.5,z:y+I.z+.5,shop:I.shop,yaw:R===0?0:Math.PI});for(let I of k.park)n.cars.push({x:w+I.x+.5,z:y+I.z+.5,yaw:I.f*Math.PI/2,kind:I.kind})};return m.forEach(([M,w],y)=>{let S=c+(M-f/2)*Se+6,R=l+(w-f/2)*Se+6,A=g[y];if(A!=="homes")return v(A,S,R,25,s()<.5?0:2);for(let[D,k]of[[0,0],[13,0],[0,13],[13,13]])v(s()<.35?"garageHouse":"house",S+D,R+k,12,k?0:2)}),this.towns.set(i,n),n}bp(t){let e=t.x+","+t.z,i=this.bps.get(e);return i||(i=Ra[t.type](_i(t.seed),t.pal||Rn[0]).rot(t.rot),this.bps.set(e,i),this.bps.size>160&&this.bps.delete(this.bps.keys().next().value),i)}townAt(t,e,i=0){let n=Math.floor(t/pn),s=Math.floor(e/pn);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let c=this.town(n+a,s+o);if(Math.max(Math.abs(t-c.cx),Math.abs(e-c.cz))<=c.half+i)return c}return null}region(t,e){let i=Math.floor(t/pn),n=Math.floor(e/pn),s=i+","+n,a=this.segs.get(s);if(a)return a;a={towns:[],roads:[]};let o=i*pn-20,c=o+pn+40,l=n*pn-20,h=l+pn+40,u=(d,p,x)=>{p>x&&([p,x]=[x,p]),d>l&&d<h&&x>o&&p<c&&a.roads.push([0,d,p,x])},f=(d,p,x)=>{p>x&&([p,x]=[x,p]),d>o&&d<c&&x>l&&p<h&&a.roads.push([1,d,p,x])};for(let d=-1;d<=1;d++)for(let p=-1;p<=1;p++){let x=this.town(i+d,n+p),m=this.town(i+d+1,n+p),g=this.town(i+d,n+p+1);a.towns.push(x),u(x.cz,x.cx,m.cx),f(m.cx,x.cz,m.cz),f(x.cx,x.cz,g.cz),u(g.cz,x.cx,g.cx)}return this.segs.set(s,a),this.segs.size>60&&this.segs.delete(this.segs.keys().next().value),a}col(t,e,i=this.o){let n=this.region(t,e),s=this.low(t,e),a=null,o=1e9;for(let v of n.towns){let M=Math.max(Math.abs(t-v.cx),Math.abs(e-v.cz))-v.half;M<o&&(o=M,a=v)}if(i.town=o<=0?a:null,i.t=0,i.near=a,i.td=o,i.road=0,i.bridge=!1,i.river=!1,o<=0){let v=t-a.cx,M=e-a.cz,w=Math.round(v/Se),y=Math.round(M/Se),S=v-w*Se,R=M-y*Se,A=Math.abs(S),D=Math.abs(R);if(i.h=a.level,i.biome="town",i.ax=A,i.az=D,i.lamp=!1,A<=3||D<=3){i.road=A<=3&&D<=3?3:A<=3?1:2;let k=A<=3?R:S,I=A<=3?S:R,L=Math.abs(k);i.top=i.road===3?gt.road:L===4||L===5?I&1?gt.road:gt.road_white:I===0&&fn(k,4)<2?i.road===1?gt.road_line:gt.road_line|256:gt.road}else if(A<=5||D<=5){i.top=gt[a.walk],i.walk=!0;let k=A<=5?Math.abs(R):Math.abs(S);i.lamp=(A===4||D===4)&&k>6&&fn(A<=5?R:S,12)===6}else i.top=a.hot?gt.sand:a.cold?gt.snowy_grass:gt.grass;return i.walk=!i.road&&(A<=5||D<=5),i}i.walk=!1,i.lamp=!1;let c=t+this.ox,l=e+this.oz,h=$i(.08,.42,this.c.n2(c/370,l/370)),[u,f]=this.climate(t,e),d=this.k.n2(t*.11,e*.11),p=s+3.5*this.d.n2(c/47,l/47)+(h>0?h*(13+30*(1-Math.abs(this.g.n2(c/92,l/92))*2)+2.5*d):0);s<30&&(p=Math.min(p,Lt(s,p,$i(24,30,s))));let x=Math.abs(this.k.n2(c/310,l/310));if(x<.085){let v=$i(.028,.085,x);s>27&&(p=Lt(30-3.5,p,v),i.river=v<.25)}o<40&&(p=Lt(a.level,p,$i(0,40,o)));let m=99,g=0;for(let[v,M,w,y]of n.roads){let S=v?e:t,R=Math.max(Math.abs((v?t:e)-M),w-S,S-y);if(R<m){m=R;let A=v?M:he(t,w,y),D=v?he(e,w,y):M;i._v=v,i._a=S,i._c=M,g=this.roadH(A,D,n),i.rc=(v?t:e)-M}}if(m<=15){let v=p<31;if(m<=4)return i.bridge=p<g-3,i.bed=p,i.h=g,m<=3?(i.road=i._v?1:2,i.top=i.rc===0&&fn(i._a,4)<2?i._v?gt.road_line:gt.road_line|256:gt.road):i.top=i.bridge?gt.stone_bricks:gt.gravel,i.biome="road",i;v&&g>p||(p=Lt(g,p,$i(4,15,m)))}p=Math.round(he(p,6,82)),i.h=p;let _=u+d*.02<-.2,b=u+d*.02>.24;return p<29?(i.biome=i.river?"river":"ocean",i.top=p<23?gt.gravel:gt.sand):p<=31?(i.biome=i.river?"river":"beach",i.top=_?gt.snowy_grass:gt.sand):p>58+d*4?(i.biome=p>66?"peak":"mountain",i.top=p>65+d*4||_?gt.snow:gt.stone):b?(i.biome="desert",i.top=gt.sand):_?(i.biome="snow",i.top=gt.snowy_grass):(i.biome=f>.06?"forest":"plains",i.top=gt.grass),i}roadH(t,e,i){let n=this.low(t,e);for(let s of i.towns){let a=Math.max(Math.abs(t-s.cx),Math.abs(e-s.cz))-s.half;a<40&&(n=Lt(s.level,n,$i(0,40,a)))}return Math.max(33,Math.round(n))}feature(t,e){let i=t+","+e;if(this.feats.has(i))return this.feats.get(i);let n=null,s=_i(dn(t,e,this.seed^991)),a=Math.floor(t*112+20+s()*72),o=Math.floor(e*112+20+s()*72),c=s(),l=this.col(a,o,{}),h=l.h;if(h>31&&h<60&&l.td>45&&!l.road){let u=c<.2?"cabin":c<.36?"ruin":c<.52?"waterfall":c<.66?"camp":c<.8?"mine":c<.92?"base":"treehouse",f={type:u,seed:dn(a,o,this.seed),rot:Math.floor(s()*4),x:a,z:o,wild:!0},d=this.bp({...f});f.x=a-(d.w>>1),f.z=o-(d.d>>1),f.w=d.w,f.d=d.d,f.y=h;let p=!0;this.bps.delete(a+","+o);for(let[x,m]of[[0,0],[d.w,0],[0,d.d],[d.w,d.d]]){let g=this.col(f.x+x,f.z+m,{});(g.road||Math.abs(g.h-h)>(u==="waterfall"?9:4)||g.h<=30)&&(p=!1)}p&&(n=f)}return this.feats.set(i,n),this.feats.size>500&&this.feats.delete(this.feats.keys().next().value),n}featuresNear(t,e,i,n){let s=[];for(let a=Math.floor((t-32)/112);a<=Math.floor((i+32)/112);a++)for(let o=Math.floor((e-32)/112);o<=Math.floor((n+32)/112);o++){let c=this.feature(a,o);c&&s.push(c)}return s}stamp(t,e,i,n,s){let a=this.bp(n),o=Math.max(n.x,e),c=Math.min(n.x+a.w,e+16),l=Math.max(n.z,i),h=Math.min(n.z+a.d,i+16);if(!(o>=c||l>=h))for(let u=l;u<h;u++)for(let f=o;f<c;f++)for(let d=-a.base;d<a.h-a.base;d++){let p=n.y+d;if(p<1||p>=96)continue;let x=a.get(f-n.x,d,u-n.z),m=p*256+(u-i)*16+f-e;if(x!==yi){if(t[m]=x,s&&d===0&&x&&x!==gt.water)for(let g=1;g<6&&p-g>1;g++){let _=m-g*256;if(Yi[t[_]&255])break;t[_]=gt.cobble}}else s&&d>0&&d<5&&(t[m]=0)}}generate(t,e){let i=new Uint16Array(256*96),n=t*16,s=e*16,a=this.o,o=new Int16Array(256),c=new Uint8Array(256),l=this.seed;for(let p=0;p<16;p++)for(let x=0;x<16;x++){let m=n+x,g=s+p,_=this.col(m,g,a),b=p*16+x,v=_.h;if(o[b]=v,c[b]=_.town||_.road||_.biome==="road"?1:0,_.bridge){let y=Math.round(he(_.bed,6,v-3)),S=fn(_._a,14)<2&&Math.abs(_.rc)>=2&&Math.abs(_.rc)<=3;for(let R=0;R<=v;R++)i[R*256+b]=R<=y?R?R>y-3?gt.sand:gt.stone:gt.bedrock:S||R>=v-1?gt.stone_bricks:R<=30?gt.water:0;i[v*256+b]=_.top,Math.abs(_.rc)===4&&(i[(v+1)*256+b]=gt.stone_fence),o[b]=y;continue}let M=_.top,w=M===gt.grass||M===gt.snowy_grass||_.town?gt.dirt:M===gt.sand?v>32?gt.sandstone:gt.sand:M===gt.snow&&v>62?gt.stone:(M&255)===gt.road||(M&255)===gt.gravel?gt.dirt:gt.stone;for(let y=0;y<=v;y++)i[y*256+b]=y===0?gt.bedrock:y===v?M:y>v-4?w:gt.stone;for(let y=v+1;y<=30;y++)i[y*256+b]=gt.water;if(v<30&&_.near.cold&&this.climate(m,g)[0]<-.26&&(i[30*256+b]=gt.ice),_.lamp){for(let y=1;y<4;y++)i[(v+y)*256+b]=gt.iron_fence;i[(v+4)*256+b]=gt.lantern}if(!_.town&&!_.road&&v>30&&v<60){let y=Ma(m,g,l^5),S=this.b.n2(m/19,g/19),R=0;if(M===gt.grass)R=y<.1+S*.12?gt.tall_grass:y>.982-Math.max(0,S)*.04?[gt.flower_red,gt.flower_yellow,gt.flower_blue,gt.flower_pink][dn(m>>3,g>>3,l)&3]:y>.978&&_.biome==="forest"?gt.mushroom:y>.975?gt.berry_bush:0;else if(M===gt.sand&&_.biome==="desert"&&y>.994){let A=2+dn(m,g,3)%3;for(let D=1;D<=A;D++)i[(v+D)*256+b]=gt.cactus}else v===31&&y<.07&&(R=gt.reeds);R&&(i[(v+1)*256+b]=R)}else _.town&&M===gt.grass&&Ma(m,g,l^6)<.05&&(i[(v+1)*256+b]=gt.tall_grass)}this.caves(i,n,s,o,c);let h=new Set,u=this.region(n+8,s+8);for(let p of u.towns)if(Math.abs(n+8-p.cx)<p.half+16&&Math.abs(s+8-p.cz)<p.half+16)for(let x of p.lots)x.x<n+16&&x.x+x.w>n&&x.z<s+16&&x.z+x.d>s&&this.stamp(i,n,s,x,!1);let f=this.featuresNear(n,s,n+16,s+16);for(let p of f)this.stamp(i,n,s,p,!0);let d=(p,x,m,g)=>{if(p-=n,m-=s,p<0||m<0||p>=16||m>=16||x>=96)return;let _=x*256+m*16+p,b=i[_]&255;(b===0||b===gt.tall_grass||b>=gt.flower_red&&b<=gt.berry_bush)&&(i[_]=g)};for(let p=(n>>2)-1;p<=(n+15>>2)+1;p++)for(let x=(s>>2)-1;x<=(s+15>>2)+1;x++){let m=dn(p,x,l^1234),g=_i(m),_=p*4+Math.floor(g()*4),b=x*4+Math.floor(g()*4),v=g();if(v>.62)continue;let M=this.col(_,b,a);if(M.town||M.road||M.h<=31||M.h>62||M.biome==="road")continue;let w={forest:.55,plains:.035,snow:.22,mountain:.08,desert:.008}[M.biome]??0;if(v>w)continue;let y=M.h;if(f.some(A=>{let D=A.type==="waterfall"?9:3;return _>A.x-D&&_<A.x+A.w+D&&b>A.z-D&&b<A.z+A.d+D}))continue;let S=this.b.n2(_/85,b/85),R=M.biome==="snow"||M.biome==="mountain"?"pine":M.biome==="desert"?"palm":S>.22?"birch":S<-.32?"autumn":S<-.24?"blossom":"oak";Kc(d,_,y+1,b,R,g)}return i}caves(t,e,i,n,s){let o=96/4+1,c=new Float32Array(25*o),l=new Float32Array(25*o);for(let u=0;u<5;u++)for(let f=0;f<5;f++)for(let d=0;d<17;d++){let p=e+u*4+this.ox,x=i+f*4+this.oz,m=d*4,g=(d*5+f)*5+u;c[g]=this.c.n3(p/34,m/22,x/34),l[g]=this.d.n3(p/34+50,m/22,x/34)}let h=this.seed;for(let u=0;u<16;u++)for(let f=0;f<16;f++){let d=u*16+f,p=n[d],x=p<=32,m=Math.min(63,s[d]?p-13:x?p-7:p),g=f>>2,_=u>>2,b=(f&3)/4,v=(u&3)/4;for(let M=3;M<=m;M++){let w=M>>2,y=(M&3)/4,S=k=>{let I=(w*5+_)*5+g,L=25;return Lt(Lt(Lt(k[I],k[I+1],b),Lt(k[I+5],k[I+5+1],b),v),Lt(Lt(k[I+L],k[I+L+1],b),Lt(k[I+L+5],k[I+L+5+1],b),v),y)},R=S(c),A=M*256+d,D=M>p-6?.055:.085;if(R<D&&R>-D){let k=S(l);if(k<D&&k>-D){t[A]=0,M===p&&t[A+256]&&(t[A+256]=0);continue}}if(t[A]===gt.stone&&M<p-4){let k=e+f,I=i+u,L=Ma(k>>1,(I>>1)+(M>>1)*7919,h);L<.034&&Ma(k,I+M*101,h)<.7?t[A]=L<.013?gt.coal_ore:L<.023?gt.iron_ore:M<34&&L<.028?gt.gold_ore:M<24&&L<.031?gt.gem_ore:M<24?gt.ruby_ore:gt.coal_ore:L>.9995&&(t[A]=gt.crystal)}}}}mapColor(t,e){let i=this.col(t,e),n=A_;if(i.town){if(i.road)return n.road;if(i.walk)return n.walk;for(let s of i.town.lots)if(t>=s.x&&t<s.x+s.w&&e>=s.z&&e<s.z+s.d)return s.type==="park"||s.type==="farm"?n.forest:t-s.x>2&&e-s.z>2&&t<s.x+s.w-2&&e<s.z+s.d-2?{mansion:10117056,castle:7173248,school:14172988,skyscraper:6266822,shops:15764018,station:12988203}[s.type]??n.roof:n.town;return n.town}return i.road?n.road:n[i.biome]??n.plains}};var wr=18,Sr=wr*wr,Fi=new Uint16Array(Sr*98),ls=28,jl=new Uint8Array(ls*ls),iu=new Uint8Array(ls*ls),Fs=new Uint8Array(Sr*98),Tr=65e3,Je=new Float32Array(Tr*3),Le=new Float32Array(Tr*3),Mi=new Uint8Array(Tr*4),Ue=0,Zl=new Float32Array(24e3*3),Ca=new Uint8Array(24e3*4),os=0,th=[[1,0,1,1,0,0,1,1,0,1,1,1],[0,0,0,0,0,1,0,1,1,0,1,0],[0,1,1,1,1,1,1,1,0,0,1,0],[0,0,0,1,0,0,1,0,1,0,0,1],[0,0,1,1,0,1,1,1,1,0,1,1],[1,0,0,0,0,0,0,1,0,1,1,0]],Ql=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Mr=Ql.map(([r,t,e])=>r+e*wr+t*Sr),jd=[0,1,1,0],Qd=[1,1,0,0],nu=[.82,.82,1,.55,.7,.7],R_=[.52,.7,.86,1],qd=[4,0,5,1],C_=th.map((r,t)=>[0,1,2,3].map(e=>{let i=Ql[t],n=[r[e*3]*2-1,r[e*3+1]*2-1,r[e*3+2]*2-1],s=[0,1,2].filter(h=>!i[h]),a=h=>h[0]+h[2]*wr+h[1]*Sr,o=[...i],c=[...i],l=[...i];return o[s[0]]=n[s[0]],c[s[1]]=n[s[1]],l[s[0]]=n[s[0]],l[s[1]]=n[s[1]],[a(o),a(c),a(l)]})),$d=new Int32Array(6),Jl=new Int32Array(6),jc=new Int32Array(6),Yd=new Int32Array(6),Zd=new Int32Array(64),Kl=new Int32Array(64),Qc=new Int32Array(64),eu=new Int32Array(64),Jd=[[1,0],[-1,0],[0,1],[0,-1]];function tu(r,t,e){let i=(e+6)*ls+r+6;if(t>=jl[i])return t>=iu[i]?255:205;let n=0;for(let s=1;s<6&&!n;s++)for(let a=0;a<4;a++){let o=r+Jd[a][0]*s,c=e+Jd[a][1]*s;if(!(o<-6||c<-6||o>=22||c>=22)&&t>=jl[(c+6)*ls+o+6]){n=225-s*30;break}}return n}function Kd(r,t,e,i,n,s,a,o,c,l,h,u){if(Ue+4>Tr)return;let f=th[r],d=nu[r]*255,p=Ue*3,x=Ue*4;for(let m=0;m<4;m++){Je[p]=t+f[m*3],Je[p+1]=e+f[m*3+1],Je[p+2]=i+f[m*3+2],Le[p]=jd[m],Le[p+1]=Qd[m],Le[p+2]=n;let g=m===0?o:m===1?c:m===2?l:h;Mi[x]=R_[g]*d,Mi[x+1]=s,Mi[x+2]=a,Mi[x+3]=u,p+=3,x+=4}Ue+=4}function I_(r,t,e,i,n,s,a,o){if(Ue+4>Tr)return;let c=th[r],l=Ue*3,h=Ue*4;for(let u=0;u<4;u++){let f=c[u*3]?n[3]:n[0],d=c[u*3+1]?n[4]:n[1],p=c[u*3+2]?n[5]:n[2];Je[l]=t+f,Je[l+1]=e+d,Je[l+2]=i+p,Le[l]=r===0?1-p:r===1?p:r===5?1-f:f,Le[l+1]=r===2?p:r===3?1-p:1-d,Le[l+2]=s,Mi[h]=nu[r]*255,Mi[h+1]=a,Mi[h+2]=o,Mi[h+3]=0,l+=3,h+=4}Ue+=4}function tp(r){Ue=0,os=0,Jl.fill(-1),Kl.fill(-1);let t=0,e=0,i=(n,s)=>Fi[e+n+s*wr];for(let n=0;n<=r;n++)for(let s=0;s<16;s++)for(let a=0;a<16;a++){let o=(n+1)*Sr+(s+1)*wr+a+1,c=Fi[o];if(!c)continue;let l=c&255,h=Ct[l];if(h.cube){let u=n*16+s,f=h.clear||h.leaves;for(let d=0;d<6;d++){let p=o+Mr[d],x=Fi[p]&255;if(Yi[x]||f&&x===l||d===3&&n===0)continue;let m=Ql[d],g=tu(a+m[0],n+m[1],s+m[2]),_=Fs[p],b=C_[d],v=3,M=3,w=3,y=3;if(!h.light)for(let L=0;L<4;L++){let z=b[L],X=Yi[Fi[p-Mr[d]+z[0]]&255],H=Yi[Fi[p-Mr[d]+z[1]]&255],$=X&&H?0:3-X-H-Yi[Fi[p-Mr[d]+z[2]]&255];L===0?v=$:L===1?M=$:L===2?w=$:y=$}let S=c>>8,R=h.turn?d===qd[S&3]?h.faces[4]:d===2?h.faces[2]:d===3?h.faces[3]:h.faces[0]:h.faces[d],A=v===M&&M===w&&w===y,D=h.leaves?120:0,k=h.light?255:_;if(h.turn&&d===2&&S&1){Kd(d,a,n,s,R,g,k,v,M,w,y,0);let L=(Ue-4)*3;for(let z=0;z<4;z++){let X=Le[L+z*3];Le[L+z*3]=Le[L+z*3+1],Le[L+z*3+1]=X}continue}let I=A?R|g>>3<<9|k>>3<<15|v<<21:-1;if(d>1){if(A&&Jl[d]===u&&jc[d]===a-1&&$d[d]===I){let L=Yd[d]*3;jc[d]=a,d===5?(Je[L]=Je[L+9]=a+1,Le[L]-=1,Le[L+9]-=1):(Je[L+3]=Je[L+6]=a+1,Le[L+3]+=1,Le[L+6]+=1);continue}A&&(Jl[d]=u,jc[d]=a,$d[d]=I,Yd[d]=Ue)}else{let L=d*32+a;if(A&&Kl[L]===n&&Qc[L]===s-1&&Zd[L]===I){let z=eu[L]*3;Qc[L]=s,d===0?(Je[z+2]=Je[z+11]=s+1,Le[z]-=1,Le[z+9]-=1):(Je[z+5]=Je[z+8]=s+1,Le[z+3]+=1,Le[z+6]+=1);continue}A&&(Kl[L]=n,Qc[L]=s,Zd[L]=I,eu[L]=Ue)}Kd(d,a,n,s,R,g,k,v,M,w,y,D),v+w<M+y&&P_(Ue-4)}}else if(h.shape==="water"){let u=Fi[o+Sr]&255,f=u!==l;for(let d=0;d<6;d++){let p=Fi[o+Mr[d]]&255;if(p===l||Yi[p]||d===3||os+4>24e3)continue;let x=Ql[d],m=tu(a+x[0],n+x[1],s+x[2]),g=Fs[o],_=th[d];for(let b=0;b<4;b++){let v=os*3,M=os*4;Zl[v]=a+_[b*3],Zl[v+1]=n+(_[b*3+1]&&f?.87:_[b*3+1]),Zl[v+2]=s+_[b*3+2],Ca[M]=nu[d]*255,Ca[M+1]=m,Ca[M+2]=g,Ca[M+3]=d===2?255:0,os++}}}else{let u=tu(a,n,s),f=h.light?255:Fs[o];if(h.shape==="cross"){let d=h.faces[0];for(let[p,x,m,g]of[[.12,.12,.88,.88],[.88,.88,.12,.12],[.12,.88,.88,.12],[.88,.12,.12,.88]]){if(Ue+4>Tr)break;let _=Ue*3,b=Ue*4,v=[p,m,m,p],M=[x,g,g,x];for(let w=0;w<4;w++)Je[_+w*3]=a+v[w],Je[_+w*3+1]=n+(w>1?1:0),Je[_+w*3+2]=s+M[w],Le[_+w*3]=jd[w],Le[_+w*3+1]=Qd[w],Le[_+w*3+2]=d,Mi[b+w*4]=235,Mi[b+w*4+1]=u,Mi[b+w*4+2]=f,Mi[b+w*4+3]=w>1?255:0;Ue+=4}}else{e=o;let d=c>>8,p=Ea(c,i),x=qd[d&3];for(let m of p)for(let g=0;g<6;g++){if((g===0?m[3]===1:g===1?m[0]===0:g===2?m[4]===1:g===3?m[1]===0:g===4?m[5]===1:m[2]===0)&&Yi[Fi[o+Mr[g]]&255])continue;let b=m.t!==void 0?m.t:h.shape==="door"?d&8?h.tTop:h.faces[0]:h.turn&&g===x?h.faces[4]:g===2?h.faces[2]:h.faces[0];I_(g,a,n,s,m,b,u,f)}}}}return{nv:Ue,pos:Je.slice(0,Ue*3),uvl:Le.slice(0,Ue*3),lit:Mi.slice(0,Ue*4),wn:os,wpos:Zl.slice(0,os*3),wl:Ca.slice(0,os*4)}}var VM=new Float32Array(3);function P_(r){for(let[t,e]of[[Je,3],[Le,3],[Mi,4]]){let i=r*e,n=Array.prototype.slice.call(t,i,i+e);t.copyWithin(i,i+e,i+4*e);for(let s=0;s<e;s++)t[i+3*e+s]=n[s]}Jl.fill(-1);for(let t=0;t<64;t++)eu[t]===r&&(Kl[t]=-1)}var ai=(r,t)=>(r+32768)*65536+(t+32768),Ke={uDay:{value:1},uTint:{value:new qt(1,1,1)},uFog:{value:new qt(.7,.85,1)},uFogR:{value:new Vt(60,100)},uTime:{value:0},uTex:{value:null},uAmb:{value:.1}},eh=`uniform float uDay,uAmb;uniform vec3 uTint,uFog;uniform vec2 uFogR;
vec3 lightUp(vec3 c,float shade,float sky,float blk){float s=sky*sky*.55+sky*.45;vec3 l=max(uTint*(s*uDay),vec3(1.,.86,.66)*blk*(.62+.45*blk));return c*shade*(l*(1.-uAmb)+uAmb);}
vec3 fogged(vec3 c,float d){return mix(c,uFog,smoothstep(uFogR.x,uFogR.y,d));}`;function ep(){let r=Bn.length,t=new Uint8Array(r*1024);Bn.forEach((s,a)=>{let o=s.data,c=0,l=0,h=0,u=0;for(let f=0;f<1024;f+=4)o[f+3]&&(c+=o[f],l+=o[f+1],h+=o[f+2],u++);for(let f=0;f<1024;f+=4){let d=a*1024+f,p=o[f+3];t[d]=p?o[f]:c/u,t[d+1]=p?o[f+1]:l/u,t[d+2]=p?o[f+2]:h/u,t[d+3]=p}});let e=new Ss(t,16,16,r);e.format=Ui,e.magFilter=Me,e.minFilter=ua,e.wrapS=e.wrapT=or,e.generateMipmaps=!0,e.needsUpdate=!0,Ke.uTex.value=e;let i=new Ge({uniforms:Ke,glslVersion:rs,vertexShader:`in vec3 uvl;in vec4 lit;out vec3 vU;out vec4 vL;out float vD;uniform float uTime;
void main(){vec3 p=position;vec4 w=modelMatrix*vec4(p,1.);if(lit.w>.1){float a=lit.w*.09;w.x+=sin(uTime*1.6+w.x*.7+w.z*.5)*a;w.z+=cos(uTime*1.3+w.z*.8)*a;}vec4 m=viewMatrix*w;vD=length(m.xyz);vU=uvl;vL=lit;gl_Position=projectionMatrix*m;}`,fragmentShader:`precision highp sampler2DArray;uniform sampler2DArray uTex;in vec3 vU;in vec4 vL;in float vD;out vec4 o;${eh}
void main(){vec4 t=texture(uTex,vec3(vU.xy,floor(vU.z+.5)));if(t.a<.45)discard;o=vec4(fogged(lightUp(t.rgb,vL.x,vL.y,vL.z),vD),1.);}`}),n=new Ge({uniforms:Ke,glslVersion:rs,transparent:!0,side:xi,depthWrite:!1,vertexShader:`in vec4 lit;out vec4 vL;out vec3 vW;out float vD;uniform float uTime;
void main(){vec4 w=modelMatrix*vec4(position,1.);if(lit.w>.5)w.y+=sin(uTime*1.4+w.x*.8+w.z*.6)*.05;vec4 m=viewMatrix*w;vD=length(m.xyz);vW=w.xyz;vL=lit;gl_Position=projectionMatrix*m;}`,fragmentShader:`in vec4 vL;in vec3 vW;in float vD;out vec4 o;uniform float uTime;${eh}
void main(){vec2 p=floor((vL.w>.5?vW.xz:vec2(vW.x+vW.z,vW.y+uTime*3.))*8.)/8.;float w=sin(p.x*1.7+uTime*1.1)+sin(p.y*2.1-uTime*.9)+sin((p.x+p.y)*1.3+uTime*.7);vec3 c=mix(vec3(.16,.46,.8),vec3(.36,.7,.95),smoothstep(.2,2.4,w));if(w>2.25)c=vec3(.85,.96,1.);o=vec4(fogged(lightUp(c,1.,vL.y,vL.z),vD),.76);}`});return{solid:i,water:n}}var su=null;function L_(){if(!su){let r=new Uint16Array(97500);for(let t=0;t<16250;t++)r.set([t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3],t*6);su=new si(r,1)}return su}var Er=class{constructor(t,e,i){this.scene=t,this.gen=new Yl(e),this.mats=i,this.chunks=new Map,this.edits=new Map,this.dirtyEdits=new Set,this.explored=new Set,this.radius=6,this.last=null,this.queue=[],this.dirty=new Set,this.pcx=null,this.group=new Ii,t.add(this.group),this.onChange=null}dispose(){for(let t of this.chunks.values())this.dropMesh(t);this.chunks.clear(),this.scene.remove(this.group)}chunk(t,e){let i=this.last;if(i&&i.cx===t&&i.cz===e)return i;let n=this.chunks.get(ai(t,e));return n&&(this.last=n),n}loaded(t,e){return!!this.chunk(Math.floor(t)>>4,Math.floor(e)>>4)}get(t,e,i){if(e<0)return ue.bedrock;if(e>=96)return 0;let n=this.chunk(t>>4,i>>4);return n?n.d[e*256+(i&15)*16+(t&15)]:0}id(t,e,i){return this.get(t,e,i)&255}makeChunk(t,e){let i={cx:t,cz:e,d:this.gen.generate(t,e),h:new Uint8Array(256),l:new Uint8Array(256),em:[],mesh:null,water:null,max:0,ready:!1},n=this.edits.get(ai(t,e));if(n)for(let[a,o]of n)i.d[a]=o;let s=i.d;for(let a=0;a<256;a++){let o=95;for(;o>0&&!s[o*256+a];)o--;o>i.max&&(i.max=o);let c=o;for(;o>0&&!Yi[s[o*256+a]&255];)o--;for(;c>o&&!Ct[s[c*256+a]&255]?.leaves;)c--;i.h[a]=o+1,i.l[a]=c>o?c+1:0}for(let a=256;a<s.length;a++)Us[s[a]&255]&&i.em.push(a);return this.chunks.set(ai(t,e),i),this.explored.add(ai(t,e)),i}set(t,e,i,n,s=!0){if(e<0||e>=96)return!1;let a=this.chunk(t>>4,i>>4);if(!a)return!1;let o=t&15,c=i&15,l=c*16+o,h=e*256+l,u=a.d[h];if(u===n)return!1;if(a.d[h]=n,s){let m=ai(a.cx,a.cz),g=this.edits.get(m);g||this.edits.set(m,g=new Map),g.set(h,n),this.dirtyEdits.add(m)}let f=Us[u&255]!==Us[n&255];Us[u&255]&&(a.em=a.em.filter(m=>m!==h)),Us[n&255]&&a.em.push(h),e>a.max&&(a.max=e);let d=95;for(;d>0&&!Yi[a.d[d*256+l]&255];)d--;let p=d+1!==a.h[l];if(a.h[l]=d+1,Ct[u&255]?.leaves||Ct[n&255]?.leaves){let m=95;for(;m>d&&!Ct[a.d[m*256+l]&255]?.leaves;)m--;a.l[l]=m>d?m+1:0}let x=f?15:p?5:0;a.urgent=!0,this.dirty.add(a);for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++)if((m||g)&&(m<0?o<=x:!(m>0)||o>=15-x)&&(g<0?c<=x:!(g>0)||c>=15-x)){let _=this.chunks.get(ai(a.cx+m,a.cz+g));_&&(f||(_.urgent=!0),this.dirty.add(_))}return!0}dropMesh(t){for(let e of["mesh","water"])t[e]&&(this.group.remove(t[e]),t[e].geometry.dispose(),t[e]=null);t.ready=!1}mesh(t){let e=18,i=e*e,n=[];for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=this.chunks.get(ai(t.cx+u,t.cz+h));if(!f)return!1;n.push(f)}let s=0;for(let h of n)h.max>s&&(s=h.max);s=Math.min(95,s);for(let h=0;h<e*e;h++)Fi[h]=ue.bedrock;Fi.fill(0,(s+2)*i);for(let h=-1;h<=16;h++)for(let u=-1;u<=16;u++){let f=n[((h>>4)+1)*3+(u>>4)+1].d,d=(h&15)*16+(u&15),p=(h+1)*e+u+1;for(let x=0;x<=s;x++)Fi[(x+1)*i+p]=f[x*256+d]}for(let h=-6;h<22;h++)for(let u=-6;u<22;u++){let f=n[((h>>4)+1)*3+(u>>4)+1],d=(h&15)*16+(u&15),p=(h+6)*ls+u+6;jl[p]=f.h[d],iu[p]=f.l[d]}Fs.fill(0,0,(s+3)*i),n.forEach((h,u)=>{let f=(u%3-1)*16,d=(Math.floor(u/3)-1)*16;for(let p of h.em){let x=(p&15)+f,m=(p>>4&15)+d,g=p>>8,_=Math.min(9,Us[h.d[p]&255]*.7|0);if(!(x<-_||m<-_||x>15+_||m>15+_))for(let b=Math.max(0,g-_);b<=Math.min(s+1,g+_);b++)for(let v=Math.max(-1,m-_);v<=Math.min(16,m+_);v++){let M=_-Math.abs(b-g)-Math.abs(v-m);if(!(M<0))for(let w=Math.max(-1,x-M);w<=Math.min(16,x+M);w++){let y=Math.sqrt((w-x)**2+(b-g)**2+(v-m)**2),S=250*(1-y/(_+1.5)),R=(b+1)*i+(v+1)*e+w+1;S>Fs[R]&&(Fs[R]=S)}}}});let a=tp(t.max);this.dropMesh(t);let o=t.cx*16,c=t.cz*16,l=(h,u,f,d)=>{let p=new qe;for(let[m,g,_,b]of u)p.setAttribute(m,new si(g,_,b));p.setIndex(L_()),p.setDrawRange(0,h/4*6),p.boundingSphere=new Li(new F(8,t.max/2+4,8),Math.hypot(12,t.max/2+5));let x=new Ne(p,f);return x.position.set(o,0,c),x.matrixAutoUpdate=!1,x.updateMatrix(),x.renderOrder=d,this.group.add(x),x};return a.nv&&(t.mesh=l(a.nv,[["position",a.pos,3],["uvl",a.uvl,3],["lit",a.lit,4,!0]],this.mats.solid,0)),a.wn&&(t.water=l(a.wn,[["position",a.wpos,3],["lit",a.wl,4,!0]],this.mats.water,2)),t.ready=!0,t.urgent=!1,!0}update(t,e,i=6){let n=Math.floor(t)>>4,s=Math.floor(e)>>4,a=this.radius,o=performance.now(),c=0;for(let l of this.dirty)l.urgent&&(this.dirty.delete(l),l.ready&&this.mesh(l));if(this.pcx!==n||this.pcz!==s||this.pr!==a){this.pcx=n,this.pcz=s,this.pr=a,this.queue.length=0;for(let l=-a;l<=a;l++)for(let h=-a;h<=a;h++)l*l+h*h<=a*a+1&&this.queue.push([l*l+h*h,n+l,s+h]);this.queue.sort((l,h)=>h[0]-l[0]);for(let[l,h]of this.chunks)Math.max(Math.abs(h.cx-n),Math.abs(h.cz-s))>a+2&&(this.dropMesh(h),this.chunks.delete(l),this.dirty.delete(h),this.last===h&&(this.last=null))}for(;this.queue.length&&performance.now()-o<i;){let[,l,h]=this.queue[this.queue.length-1],u=this.chunks.get(ai(l,h)),f=!1;if(u&&u.ready){this.queue.pop();continue}for(let d=-1;d<=1&&!f;d++)for(let p=-1;p<=1;p++)if(!this.chunks.has(ai(l+p,h+d))){this.makeChunk(l+p,h+d),f=!0;break}if(f){c++;continue}this.mesh(this.chunks.get(ai(l,h))),this.queue.pop(),c++}for(let l of this.dirty){if(performance.now()-o>i)break;this.dirty.delete(l),l.ready&&this.mesh(l)}return c}ready(t,e,i=2){let n=Math.floor(t)>>4,s=Math.floor(e)>>4;for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++)if(!this.chunks.get(ai(n+a,s+o))?.ready)return!1;return!0}top(t,e,i=95){t=Math.floor(t),e=Math.floor(e);let n=Math.min(95,Math.floor(i));for(;n>0;n--){let s=Ct[this.id(t,n,e)];if(s&&s.solid&&!s.leaves)return n+1}return 1}ground(t,e,i,n=1.1,s=12){let a=Math.floor(t),o=Math.floor(i),c=t-a,l=i-o;for(let h=Math.floor(e+n);h>e-s&&h>=0;h--){let u=-1;for(let f of this.boxes(a,h,o))c>=f[0]&&c<=f[3]&&l>=f[2]&&l<=f[5]&&f[4]>u&&(u=f[4]);if(u>=0&&h+u<=e+n)return h+u}return null}boxes(t,e,i){let n=this.get(t,e,i);return n?Nd(n,(s,a)=>this.get(t+s,e,i+a)):[]}hits(t,e,i,n,s,a){for(let o=Math.floor(e);o<s;o++)for(let c=Math.floor(i);c<a;c++)for(let l=Math.floor(t);l<n;l++)for(let h of this.boxes(l,o,c))if(l+h[0]<n&&l+h[3]>t&&o+h[1]<s&&o+h[4]>e&&c+h[2]<a&&c+h[5]>i)return!0;return!1}move(t,e,i,n,s=.6){let a=t.w/2,o=t.h,c=1e-4,l={x:!1,z:!1,ground:!1,head:!1},h=a>1,u=(d,p,x)=>this.hits(d-a+c,p+c,x-a+c,d+a-c,p+o-c,x+a-c),f=Math.max(1,Math.ceil(Math.max(Math.abs(e),Math.abs(i),Math.abs(n))/.45));e/=f,i/=f,n/=f;for(let d=0;d<f;d++){if(i)if(!u(t.x,t.y+i,t.z))t.y+=i;else{let p=0,x=1;for(let m=0;m<9;m++){let g=(p+x)/2;u(t.x,t.y+i*g,t.z)?x=g:p=g}t.y+=i*p,i<0?l.ground=!0:l.head=!0,i=0}for(let p of["x","z"]){let x=p==="x"?e:n;if(!x)continue;let m=p==="x"?t.x+x:t.x,g=p==="z"?t.z+x:t.z;if(!u(m,t.y,g)){t.x=m,t.z=g;continue}let _=!1;if(s){for(let b of h?[s*.34,s*.67,s]:[.26,.51,.6].filter(v=>v<=s))if(!u(m,t.y+b,g)&&!u(t.x,t.y+b,t.z)){t.x=m,t.z=g,t.y+=b,_=!0;break}}_||(l[p]=!0)}}return l}ray(t,e,i,n,s,a,o,c=!1){let l=Math.floor(t),h=Math.floor(e),u=Math.floor(i),f=Math.sign(n),d=Math.sign(s),p=Math.sign(a),x=Math.abs(1/n),m=Math.abs(1/s),g=Math.abs(1/a),_=f>0?(l+1-t)*x:(t-l)*x,b=d>0?(h+1-e)*m:(e-h)*m,v=p>0?(u+1-i)*g:(i-u)*g,M=0,w=0,y=0,S=0;for(f||(_=1/0),d||(b=1/0),p||(v=1/0);M<=o;){let R=this.get(l,h,u);if(R){let A=Ct[R&255];if(A.shape==="water"){if(c)return{x:l,y:h,z:u,v:R,t:M,nx:w,ny:y,nz:S}}else{if(A.cube)return{x:l,y:h,z:u,v:R,t:M,nx:w,ny:y,nz:S};{let D=A.shape==="cross"?[[.2,0,.2,.8,.8,.8]]:Ea(R,(I,L)=>this.get(l+I,h,u+L)),k=null;for(let I of D){let L=0,z=o,X=-1,H=0;for(let $=0;$<3;$++){let W=$===0?t-l:$===1?e-h:i-u,j=$===0?n:$===1?s:a;if(Math.abs(j)<1e-9){if(W<I[$]||W>I[$+3]){L=1e9;break}continue}let ct=(I[$]-W)/j,_t=(I[$+3]-W)/j;ct>_t&&([ct,_t]=[_t,ct]),ct>L&&(L=ct,X=$,H=-Math.sign(j)),_t<z&&(z=_t)}L<=z&&(!k||L<k.t)&&(k={t:L,ax:X,sg:H})}if(k)return{x:l,y:h,z:u,v:R,t:k.t,nx:k.ax===0?k.sg:0,ny:k.ax===1?k.sg:0,nz:k.ax===2?k.sg:0}}}}_<b&&_<v?(l+=f,M=_,_+=x,w=-f,y=S=0):b<v?(h+=d,M=b,b+=m,y=-d,w=S=0):(u+=p,M=v,v+=g,S=-p,w=y=0)}return null}light(t,e,i){let n=Math.floor(t),s=Math.floor(e+.5),a=Math.floor(i),o=this.chunk(n>>4,a>>4);if(!o)return[1,0];let c=(a&15)*16+(n&15),l=s>=o.h[c]?s>=o.l[c]?1:.8:0;if(!l)for(let u=1;u<6&&!l;u++)for(let[f,d]of[[u,0],[-u,0],[0,u],[0,-u]]){let p=this.chunk(n+f>>4,a+d>>4);if(p&&s>=p.h[(a+d&15)*16+(n+f&15)]){l=.88-u*.12;break}}let h=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){let d=this.chunks.get(ai((n>>4)+u,(a>>4)+f));if(d)for(let p of d.em){let x=Math.hypot((p&15)+d.cx*16+.5-t,(p>>8)+.5-e,(p>>4&15)+d.cz*16+.5-i);x<9&&(h=Math.max(h,1-x/10))}}return[l,h]}};var rh=class{constructor(t,e=7e3){this.max=e,this.n=0;let i=new aa,n=new hn(1,1,1);i.index=n.index,i.setAttribute("position",n.attributes.position),i.setAttribute("normal",n.attributes.normal),this.arr={};for(let[a,o]of[["r0",4],["r1",4],["r2",4],["col",4],["li",2]]){let c=new Es(new Float32Array(e*o),o);c.setUsage(Sc),i.setAttribute(a,c),this.arr[a]=c}let s=new Ge({uniforms:Ke,glslVersion:rs,vertexShader:`in vec4 r0,r1,r2,col;in vec2 li;out vec4 vC;out vec2 vLi;out float vD,vS;out vec3 vP;out vec3 vN;
void main(){vec4 p=vec4(position,1.);vec3 w=vec3(dot(r0,p),dot(r1,p),dot(r2,p));vec3 n=normalize(vec3(dot(r0.xyz,normal),dot(r1.xyz,normal),dot(r2.xyz,normal)));vS=.74+.26*n.y+.1*abs(n.x);vec4 m=viewMatrix*vec4(w,1.);vD=length(m.xyz);vC=col;vLi=li;vP=position;vN=abs(normal);gl_Position=projectionMatrix*m;}`,fragmentShader:`in vec4 vC;in vec2 vLi;in float vD,vS;in vec3 vP,vN;out vec4 o;${eh}
void main(){vec3 q=abs(vP)*(1.-vN);float e=max(q.x,max(q.y,q.z));float k=vS*mix(1.03,.86,smoothstep(.4,.5,e));vec3 c=mix(lightUp(vC.rgb,k,vLi.x,vLi.y),vC.rgb*1.08,vC.a);o=vec4(fogged(c,vD*(1.-vC.a*.35)),1.);}`});this.mesh=new Ne(i,s),this.mesh.frustumCulled=!1,this.geo=i,t.add(this.mesh),this.sky=1,this.blk=0,this.flash=0}begin(){this.n=0}light(t,e=0){this.sky=t[0],this.blk=t[1],this.flash=e}box(t,e,i,n,s,a,o,c,l=0){let h=this.n;if(h>=this.max)return;this.n++;let u=this.arr.r0.array,f=this.arr.r1.array,d=this.arr.r2.array,p=this.arr.col.array,x=this.arr.li.array,m=h*4;u[m]=t[0]*s,u[m+1]=t[4]*a,u[m+2]=t[8]*o,u[m+3]=t[0]*e+t[4]*i+t[8]*n+t[12],f[m]=t[1]*s,f[m+1]=t[5]*a,f[m+2]=t[9]*o,f[m+3]=t[1]*e+t[5]*i+t[9]*n+t[13],d[m]=t[2]*s,d[m+1]=t[6]*a,d[m+2]=t[10]*o,d[m+3]=t[2]*e+t[6]*i+t[10]*n+t[14];let g=this.flash;p[m]=(c>>16&255)/255*(1-g)+g,p[m+1]=(c>>8&255)/255*(1-g)+g*.5,p[m+2]=(c&255)/255*(1-g)+g*.4,p[m+3]=Math.max(l,g*.6),x[h*2]=this.sky,x[h*2+1]=this.blk}cube(t,e,i,n,s,a=0){ih[12]=t,ih[13]=e,ih[14]=i,this.box(ih,0,0,0,n,n,n,s,a)}end(){this.geo.instanceCount=this.n;for(let t in this.arr){let e=this.arr[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}model(t,e,i,n,s,a,o={},c={},l=0,h=0){nh.makeRotationFromEuler(ip.set(l,s,h,"YXZ")),nh.scale(k_.set(a,a,a)),nh.setPosition(e,i,n);for(let u=0;u<t.length;u++){let f=t[u],d=np[u],p=o[f.n];if(p===null){d.elements[15]=0;continue}ru.makeRotationFromEuler(ip.set(p&&p[0]||0,p&&p[1]||0,p&&p[2]||0,"YXZ")),ru.setPosition(f.p[0],f.p[1]+(p&&p[3]||0),f.p[2]+(p&&p[4]||0)),d.multiplyMatrices(f.up===void 0?nh:np[f.up],ru);for(let x of f.b){let m=x[6];typeof m=="string"&&(m=c[m],m==null)||this.box(d.elements,x[0],x[1],x[2],x[3],x[4],x[5],m,x[7]||0)}}}},ih=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),nh=new ie,ru=new ie,ip=new Xi,k_=new F,np=Array.from({length:40},()=>new ie),Zt=(r,t,e,i)=>({n:r,p:t,b:e,up:i}),Ar=[Zt("body",[0,.72,0],[[0,.32,0,.5,.64,.28,"shirt"],[0,.03,0,.51,.1,.29,"belt"],[0,.5,.145,.12,.12,.01,"badge"]]),Zt("head",[0,.66,0],[[0,.24,0,.46,.46,.44,"skin"],[-.11,.26,.225,.08,.1,.02,2500142],[.11,.26,.225,.08,.1,.02,2500142],[-.09,.285,.235,.03,.04,.01,16777215],[.13,.285,.235,.03,.04,.01,16777215],[0,.11,.225,.14,.04,.02,"mouth"],[0,.46,-.01,.5,.12,.48,"hair"],[0,.3,-.2,.5,.3,.1,"hair"],[0,.16,-.2,.5,.36,.1,"long"],[0,.53,0,.52,.14,.5,"hat"],[0,.48,.3,.46,.05,.2,"brim"],[0,.62,0,.16,.12,.16,"pom"]],0),Zt("armL",[.33,.6,0],[[0,-.12,0,.17,.3,.2,"shirt"],[0,-.4,0,.15,.28,.18,"skin"]],0),Zt("armR",[-.33,.6,0],[[0,-.12,0,.17,.3,.2,"shirt"],[0,-.4,0,.15,.28,.18,"skin"]],0),Zt("legL",[.13,.72,0],[[0,-.3,0,.22,.6,.24,"pants"],[0,-.66,.03,.23,.13,.32,"shoes"]]),Zt("legR",[-.13,.72,0],[[0,-.3,0,.22,.6,.24,"pants"],[0,-.66,.03,.23,.13,.32,"shoes"]]),Zt("umb",[.3,0,.1],[[0,1.5,0,.05,1.1,.05,"umb2"],[0,2.02,0,1.3,.08,1.3,"umb"],[0,2.1,0,.8,.1,.8,"umb"]]),Zt("tool",[0,-.5,.02],[[0,0,.3,.06,.06,.7,"handle"],[0,0,.75,.1,.16,.5,"blade"],[0,0,.5,.08,.3,.1,"guard"]],3)],D_=[16175022,15250570,13208926,10118208,7291689,16768192],sp=[2825492,5912608,11891247,15254106,9386784,1842210,13224399],sh=[14172988,15764018,16239934,5746762,3519416,3829712,8736964,15766197,15855592,5528425];function ah(r){let t=n=>n[Math.floor(r()*n.length)],e=r(),i=t(sh);return{skin:t(D_),hair:t(sp),long:r()<.4?t(sp):null,shirt:t(sh),pants:t([3885682,5521455,3355965,7045012,9067066,4155979]),shoes:t([2829619,15855592,14172988,8014632]),belt:2829619,badge:r()<.3?t(sh):null,mouth:10242620,hat:e<.3?i:null,brim:e<.22?i:null,pom:e>.22&&e<.3?16777215:null,umb:t(sh),umb2:5592405,scale:r()<.25?.72:.95+r()*.12}}var zs={skin:16175022,hair:8014370,shirt:3112416,pants:3489886,shoes:15855592,belt:16239934,badge:16239934,mouth:10242620,hat:14172988,brim:14172988};function hs({w:r=.7,h:t=.7,l:e=1.2,leg:i=.55,body:n,head:s=n,snout:a,hs:o=.5,patch:c,ear:l=s,tail:h=n,horn:u,neck:f=0,spots:d,hoof:p=3813932,lw:x=.18,fluff:m}){let g=i+t/2,_=[[0,0,0,r,t,e,n]];if(c&&_.push([r/2-.1,.1,.1,.22,t*.55,e*.4,c],[-r/2+.1,.05,-e*.25,.22,t*.5,e*.3,c],[0,t/2-.08,-e*.1,r*.6,.18,e*.35,c]),m&&_.push([0,.08,0,r+.16,t+.1,e+.08,m]),d)for(let[S,R]of[[.2,.3],[-.2,0],[.1,-.35]])_.push([S*r*1.4,t/2-.02,R*e,.14,.07,.14,d]);let b=[[0,0,o*.2,o,o,o,s],[-o*.3,o*.12,o*.71,.08,.1,.03,1908002],[o*.3,o*.12,o*.71,.08,.1,.03,1908002],[-o*.42,o*.55,0,.14,.2,.08,l],[o*.42,o*.55,0,.14,.2,.08,l]];a&&b.push([0,-o*.2,o*.78,o*.6,o*.4,.2,a],[0,-o*.1,o*.9,.1,.06,.04,3811878]),u&&b.push([-o*.3,o*.8,0,.07,.5,.07,u],[o*.3,o*.8,0,.07,.5,.07,u],[-o*.5,o*1.1,0,.3,.07,.07,u],[o*.5,o*1.1,0,.3,.07,.07,u]);let v=[[0,-i/2,0,x,i,x,n===16777215?4868688:n],[0,-i+.05,.01,x+.02,.1,x+.03,p]],M=r/2-x/2,w=e/2-x*.7,y=f?[[0,f/2,0,o*.55,f+.2,o*.55,n]]:[];return[Zt("body",[0,g,0],_),Zt("neck",[0,t*.25,e/2-.05],y,0),Zt("head",[0,f+.1,.12],b,1),Zt("l1",[M,i,w],v),Zt("l2",[-M,i,w],v),Zt("l3",[M,i,-w],v),Zt("l4",[-M,i,-w],v),Zt("tail",[0,t*.3,-e/2],[[0,-.12,-.06,.1,.4,.1,h]],0)]}var rp=(r,t,e,i)=>[Zt("body",[0,i,0],[[0,0,0,.42,.42,.55,r],[0,.1,-.32,.26,.24,.16,t]]),Zt("neck",[0,.2,.2],[],0),Zt("head",[0,.18,.06],[[0,0,0,.28,.32,.28,r],[0,-.02,.19,.12,.1,.14,e],[-.1,.06,.145,.05,.06,.01,1908002],[.1,.06,.145,.05,.06,.01,1908002],[0,.2,0,.06,.1,.2,t]],1),Zt("l1",[.1,i-.2,0],[[0,-(i-.2)/2,0,.06,i-.2,.06,e],[0,-(i-.2)+.02,.06,.14,.04,.18,e]]),Zt("l2",[-.1,i-.2,0],[[0,-(i-.2)/2,0,.06,i-.2,.06,e],[0,-(i-.2)+.02,.06,.14,.04,.18,e]]),Zt("wL",[.23,.1,0],[[0,-.1,0,.06,.3,.4,t]],0),Zt("wR",[-.23,.1,0],[[0,-.1,0,.06,.3,.4,t]],0)],Gn={cow:{m:hs({w:.85,h:.8,l:1.4,body:15986404,patch:3877924,snout:15775918,ear:3877924}),gift:"milk",biomes:["plains"],snd:110},sheep:{m:hs({w:.6,h:.6,l:1,body:15986662,head:4932156,ear:4932156,fluff:16513264,hs:.42,leg:.5}),gift:"paint_white",biomes:["plains","snow"],snd:260},pig:{m:hs({w:.7,h:.6,l:1.1,leg:.35,body:15967918,snout:14712716,spots:14256275}),gift:"mushroom",biomes:["plains","forest"],snd:170},chicken:{m:rp(16777215,15327956,15967535,.5),gift:"egg",biomes:["plains"],snd:620},dog:{m:hs({w:.4,h:.4,l:.85,leg:.4,body:13208394,snout:15983304,ear:9067051,hs:.42,lw:.13,hoof:15983304}),pet:!0,biomes:[],snd:330},cat:{m:hs({w:.3,h:.32,l:.7,leg:.32,body:7369854,snout:15855592,ear:5527391,hs:.36,lw:.1,hoof:15855592}),pet:!0,biomes:[],snd:700},fox:{m:hs({w:.38,h:.38,l:.85,leg:.36,body:15038764,snout:16777215,ear:3811878,hs:.4,tail:16777215,lw:.12}),pet:!0,biomes:["forest","snow"],snd:520},deer:{m:hs({w:.5,h:.55,l:1.1,leg:.8,body:11565637,snout:15257518,horn:15260864,neck:.4,hs:.38,spots:15983304,lw:.13}),biomes:["forest","mountain"],snd:230},penguin:{m:rp(2962242,16185074,15967535,.5),biomes:["snow"],snd:420},camel:{m:hs({w:.7,h:.7,l:1.4,leg:1,body:14266481,snout:15322266,neck:.8,hs:.42,patch:13081176}),biomes:["desert"],snd:95}},pe=(r,t,e=.42,i=.3)=>Zt("w"+(r>0?"L":"R")+(t>0?"F":"B")+t,[r,e,t],[[0,0,0,i,e*2,e*1.5,2500654],[0,0,0,i,e*1.5,e*2,2500654],[r>0?i/2:-i/2,0,0,.04,e*.9,e*.9,13620699]]),cs=(r,t,e,i)=>[[r,t,e,.34,.2,.06,16774860,.9],[-r,t,e,.34,.2,.06,16774860,.9],[r,t,i,.34,.18,.06,16730942,.7],[-r,t,i,.34,.18,.06,16730942,.7]],Cn=2901344,us=(r,t=[],e=[],i={})=>[Zt("body",[0,0,0],[...r,...t]),...e.length?e:[pe(.92,1.25),pe(-.92,1.25),pe(.92,-1.25),pe(-.92,-1.25)]],au=r=>us([[0,.72,0,1.9,.5,4,"c"],[0,.45,0,1.96,.14,4.1,3816773],[0,1.2,-.25,1.66,.55,2,Cn],[0,1.5,-.25,1.7,.12,1.9,"c"],[.84,1.2,-.25,.06,.56,.16,"c"],[-.84,1.2,-.25,.06,.56,.16,"c"],[0,.6,2.04,1,.18,.05,2434861],...cs(.68,.78,2.02,-2.02)],r),Hn={car:{label:"Car",m:au([]),seat:[.4,.5,-.1],len:4.1,max:17,acc:10},taxi:{label:"Taxi",m:au([[0,1.68,-.25,.7,.22,.3,16773808,.9],[0,.74,0,1.94,.12,3.4,2369069]]),seat:[.4,.5,-.1],len:4.1,max:17,acc:10,col:16239934},sport:{label:"Race car",m:us([[0,.55,0,1.96,.36,4.3,"c"],[0,.78,.9,.5,.12,2.2,16777215],[0,.92,-.4,1.5,.4,1.6,Cn],[0,1.14,-.45,1.4,.08,1.3,"c"],[0,1.18,-1.95,1.9,.08,.5,2369069],[.7,.95,-1.95,.1,.4,.3,2369069],[-.7,.95,-1.95,.1,.4,.3,2369069],...cs(.72,.62,2.16,-2.16)]),seat:[.35,.2,-.3],len:4.4,max:26,acc:17},pickup:{label:"Pickup truck",m:us([[0,.8,0,2,.5,4.6,"c"],[0,.5,0,2.04,.16,4.7,3816773],[0,1.35,.45,1.8,.65,1.6,Cn],[0,1.7,.45,1.84,.12,1.6,"c"],[.92,1.2,-1.4,.14,.4,1.8,"c"],[-.92,1.2,-1.4,.14,.4,1.8,"c"],[0,1.2,-2.24,2,.4,.14,"c"],[0,1.07,-1.4,1.7,.06,1.7,4869461],...cs(.75,.9,2.32,-2.34)],[],[pe(.98,1.45,.5),pe(-.98,1.45,.5),pe(.98,-1.45,.5),pe(-.98,-1.45,.5)]),seat:[.42,.65,.5],len:4.8,max:16,acc:9},jeep:{label:"Off-roader",m:us([[0,1,0,1.9,.5,3.6,"c"],[0,.7,0,1.6,.2,3.6,3816773],[0,1.6,.55,1.7,.6,.08,Cn],[.85,1.75,-.5,.1,1,.1,2369069],[-.85,1.75,-.5,.1,1,.1,2369069],[.85,1.75,-1.6,.1,1,.1,2369069],[-.85,1.75,-1.6,.1,1,.1,2369069],[0,2.26,-.55,1.84,.1,2.4,2369069],[0,1.2,-1.95,.9,.9,.25,2500654],[.5,2.4,.5,.22,.2,.15,16774860,1],[-.5,2.4,.5,.22,.2,.15,16774860,1],...cs(.68,1.08,1.83,-1.83)],[],[pe(.98,1.2,.62,.42),pe(-.98,1.2,.62,.42),pe(.98,-1.2,.62,.42),pe(-.98,-1.2,.62,.42)]),seat:[.4,.85,-.1],len:3.9,max:15,acc:11,climb:2.1},monster:{label:"Monster truck",m:us([[0,2.1,0,2,.6,4.2,"c"],[0,1.7,0,1.2,.3,3.6,3816773],[0,2.7,.1,1.8,.7,1.7,Cn],[0,3.08,.1,1.84,.12,1.7,"c"],[.98,2.1,.6,.06,.4,1.6,16239934,.3],[-.98,2.1,.6,.06,.4,1.6,16239934,.3],[.3,3.6,-1,.16,1.2,.16,13620699],[-.3,3.6,-1,.16,1.2,.16,13620699],...cs(.75,2.15,2.12,-2.12)],[],[pe(1.15,1.5,1.05,.8),pe(-1.15,1.5,1.05,.8),pe(1.15,-1.5,1.05,.8),pe(-1.15,-1.5,1.05,.8)]),seat:[.4,1.95,0],len:4.6,max:15,acc:12,climb:3.1,h:3},bus:{label:"Bus",m:us([[0,1.2,0,2.3,1.1,7.4,"c"],[0,2.1,-.1,2.24,.75,7,Cn],[0,2.6,0,2.3,.3,7.4,"c"],...[-3,-1.8,-.6,.6,1.8,3.2].flatMap(r=>[[1.13,2.1,r,.06,.8,.16,"c"],[-1.13,2.1,r,.06,.8,.16,"c"]]),[0,.62,0,2.34,.12,7.5,2369069],[0,1.1,0,2.36,.12,7.3,2369069],[-1.16,1.5,2.6,.05,1.7,.9,Cn],...cs(.85,1,3.72,-3.72)],[],[pe(1.02,2.4,.5),pe(-1.02,2.4,.5),pe(1.02,-2.4,.5),pe(-1.02,-2.4,.5)]),seat:[.55,.9,2.4],len:7.5,max:13,acc:6,col:16234289,h:2.8},police:{label:"Police car",m:au([[0,.76,0,1.94,.3,1.7,16777215],[.35,1.66,-.25,.5,.18,.3,"s1",1],[-.35,1.66,-.25,.5,.18,.3,"s2",1]]),seat:[.4,.5,-.1],len:4.1,max:20,acc:13,col:2572410,siren:!0},ambulance:{label:"Ambulance",m:us([[0,1.5,-.7,2.1,1.9,3.6,16777215],[0,1,1.7,2,.9,1.3,16777215],[0,1.75,1.45,1.9,.7,.9,Cn],[0,.55,0,2.12,.14,5,3816773],[0,1.2,-.7,2.14,.3,3.6,14172988],[1.06,1.9,-.7,.05,.7,.24,14172988],[1.06,1.9,-.7,.05,.24,.7,14172988],[-1.06,1.9,-.7,.05,.7,.24,14172988],[-1.06,1.9,-.7,.05,.24,.7,14172988],[.5,2.55,.8,.5,.2,.3,"s1",1],[-.5,2.55,.8,.5,.2,.3,"s2",1],...cs(.78,.85,2.38,-2.5)],[],[pe(.98,1.5),pe(-.98,1.5),pe(.98,-1.5),pe(-.98,-1.5)]),seat:[.45,.75,1.4],len:5,max:18,acc:10,siren:!0,h:2.6},fire:{label:"Fire truck",m:us([[0,1.4,-1,2.3,1.4,4.8,13774634],[0,1.4,2.3,2.3,1.6,1.8,13774634],[0,1.9,2.5,2.34,.7,1.45,Cn],[0,.62,0,2.34,.16,6.7,15263972],[0,1.2,-1,2.36,.14,4.8,16777215],...[-3,-2.4,-1.8,-1.2,-.6,0,.6].map(r=>[0,2.45,r,.7,.08,.12,15263972]),[.38,2.45,-1,.1,.14,4.6,15263972],[-.38,2.45,-1,.1,.14,4.6,15263972],[.7,2.35,2.3,.5,.24,.3,"s1",1],[-.7,2.35,2.3,.5,.24,.3,"s2",1],...cs(.85,1,3.22,-3.42)],[],[pe(1.02,2.2,.52),pe(-1.02,2.2,.52),pe(1.02,-2,.52),pe(-1.02,-2,.52)]),seat:[.5,1,2.2],len:6.8,max:16,acc:8,siren:!0,h:2.5},boat:{label:"Boat",boat:!0,m:[Zt("body",[0,0,0],[[0,.3,-.2,1.7,.5,3.4,"c"],[0,.36,1.75,1.1,.4,.7,"c"],[0,.5,2.2,.5,.3,.4,"c"],[0,.58,-.2,1.4,.06,3,12159570],[.8,.68,-.2,.12,.22,3.4,16777215],[-.8,.68,-.2,.12,.22,3.4,16777215],[0,.95,.8,1.4,.5,.08,Cn],[0,.8,-1.9,.5,.7,.4,3816773],[0,.75,-.5,1.2,.2,.4,16777215]])],seat:[0,.95,-.5],len:4,max:15,acc:8}},ap=[14172988,3829712,15855592,5746762,15764018,8736964,3519416,5528425,15766197],N_=(r,t,e)=>[Zt("hip"+e,[r,2.6,t],[[Math.sign(r)*.7,.25,Math.sign(t)*.5,1.7,.7,1,7173248],[Math.sign(r)*1.5,.3,Math.sign(t)*.9,.8,.9,.8,5857388]]),Zt("knee"+e,[Math.sign(r)*1.6,.2,Math.sign(t)*1],[[Math.sign(r)*.15,-1.2,Math.sign(t)*.1,.6,2.4,.6,8226192],[Math.sign(r)*.2,-2.5,Math.sign(t)*.2,.95,.5,.95,5857388]])],U_=[[.9,.7,"a"],[-.9,.7,"b"],[.9,-.7,"c"],[-.9,-.7,"d"]].map(([r,t,e])=>N_(r,t,e)),fs=[Zt("body",[0,0,0],[[0,2.7,0,3.3,1.1,3.3,8226192],[0,3.4,0,2.9,.5,2.9,7314005],[0,4,0,2.6,.9,2.6,15855592],[0,4.9,0,2.4,.9,2.4,14172988],[0,5.8,0,2.2,.9,2.2,15855592],[0,6.7,0,2,.9,2,14172988],[0,7.3,0,2.9,.3,2.9,3816773],[0,5.1,1.22,.7,1,.1,5849386],[1.05,4.2,1.3,.4,.5,.1,7314005],[-1,5.7,1.1,.4,.4,.1,7314005],[1.4,3.5,-.4,.3,.7,.8,5018168]])];fs.push(Zt("head",[0,7.45,0],[[0,.8,0,1.5,1.5,1.5,"eye",1],[.85,.8,.85,.16,1.6,.16,3816773],[-.85,.8,.85,.16,1.6,.16,3816773],[.85,.8,-.85,.16,1.6,.16,3816773],[-.85,.8,-.85,.16,1.6,.16,3816773],[0,.85,.8,.34,.7,.1,2369069],[0,1.75,0,2.3,.3,2.3,14172988],[0,2.05,0,1.6,.35,1.6,14172988],[0,2.4,0,.8,.4,.8,14172988],[0,2.9,0,.14,.7,.14,16239934]],0),Zt("lid",[0,1.3,.84],[[0,0,0,1.4,.3,.16,3816773]],1));for(let[r,t]of U_)fs.push(r),t.up=fs.length-1,fs.push(t);for(let r of[1,-1]){let t=Zt(r>0?"armL":"armR",[r*1.15,5.6,.3],[[r*.5,-.3,.3,1.1,.6,.6,14710330],[r*1,-1,.7,.6,1.5,.6,14710330]]);fs.push(t),fs.push(Zt(r>0?"clawL":"clawR",[r*1,-1.7,.9],[[0,-.2,.5,1.1,.9,1.2,15764018],[.35,-.2,1.5,.4,.7,1.1,14181167],[-.35,-.2,1.4,.35,.6,.9,14181167]],fs.length-1))}var oh=fs,ou=[Zt("body",[0,4.6,0],[[0,0,0,5,3,8,4865899],[0,1.6,-.4,5.6,1.4,7.4,6115210],[0,2.7,-.8,4.4,1.2,6,7167139],[0,3.6,-1,2.8,.9,4,8285117],[0,-1.3,.2,4,.7,6.6,13218954],...[[0,5.2,-.6,1.1,2.8,1.1],[1.3,4.3,.8,.8,2,.8],[-1.4,4.2,.3,.8,1.8,.8],[1.1,4.3,-2.4,.9,1.9,.9],[-1.1,4.4,-2.7,.8,2.1,.8],[2.3,2.6,-1,.6,1.4,.6],[-2.3,2.6,-1.6,.6,1.4,.6]].map(r=>[...r,"cry",.75]),[2.55,.4,1.5,.1,.6,.6,"cry",.6],[-2.55,.4,1.5,.1,.6,.6,"cry",.6],[2.55,.4,-1,.1,.6,.6,"cry",.6],[-2.55,.4,-1,.1,.6,.6,"cry",.6]])];ou.push(Zt("head",[0,.4,4],[[0,0,1,3.2,2.4,2.6,6115210],[0,-.7,2.4,2.4,1.1,.8,13218954],[1.1,.5,2.33,.7,.5,.1,"eye",1],[-1.1,.5,2.33,.7,.5,.1,"eye",1],[1.1,.9,2.4,.9,.2,.2,3352911],[-1.1,.9,2.4,.9,.2,.2,3352911],[0,.9,2.6,1.1,1.2,1.1,"cry",.7],[0,1.9,3,.9,1.4,.9,"cry",.8],[0,3.1,3.2,.65,1.4,.65,"cry",.85],[0,4.2,3.2,.35,1.1,.35,"cry",.95],[1.7,.6,.6,.5,.5,1.6,13218954],[-1.7,.6,.6,.5,.5,1.6,13218954]],0),Zt("jaw",[0,-1,1.2],[[0,-.3,.9,2,.5,1.8,4865899],[.7,.1,1.7,.2,.4,.2,16777215],[-.7,.1,1.7,.2,.4,.2,16777215]],1),Zt("tail",[0,.4,-4],[[0,0,-1,1.6,1.2,2.2,4865899],[0,.1,-2.5,1,.8,1.2,6115210],[0,.2,-3.4,1.8,1.5,1.2,"cry",.6]],0));for(let[r,t,e]of[[2.4,2.8,"a"],[-2.4,2.8,"b"],[2.7,0,"c"],[-2.7,0,"d"],[2.4,-2.8,"e"],[-2.4,-2.8,"f"]])ou.push(Zt("leg"+e,[r,4,t],[[Math.sign(r)*.3,-.8,0,1.3,2,1.4,4865899],[Math.sign(r)*.4,-2.4,0,1,1.8,1.1,6115210],[Math.sign(r)*.4,-3.6,.1,1.5,.8,1.7,3352911],[Math.sign(r)*.4,-3.8,.95,1.2,.4,.3,13218954]]));var lh=ou,hh=[Zt("body",[0,0,0],[[0,.5,0,1,1,1,"c",.15],[0,.5,0,.6,.6,1.02,"c2",.2],[-.22,.62,.52,.16,.22,.04,1908002],[.22,.62,.52,.16,.22,.04,1908002],[-.18,.68,.54,.06,.08,.02,16777215],[.26,.68,.54,.06,.08,.02,16777215],[0,.32,.52,.3,.06,.04,1908002],[0,1.12,0,.1,.3,.1,"c2",.5]])];var vt=Math.random,wi=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),F_=1,Vn=class{constructor(t,e,i,n){this.g=t,this.id=F_++,this.x=e,this.y=i,this.z=n,this.yaw=vt()*6.28,this.vy=0,this.w=.5,this.h=1.7,this.t=vt()*9,this.size=1,this.li=[1,0],this.lt=0,this.flash=0,this.anim=0,this.kx=0,this.kz=0,this.air=!1}lightUp(t){return(this.lt-=t)<0&&(this.lt=.3+vt()*.2,this.li=this.g.world.light(this.x,this.y+this.h*this.size*.6,this.z)),this.flash=Math.max(0,this.flash-t*4),this.li}walk(t,e,i,n){let s=this.g.world,a=this.box??={};a.x=this.x,a.y=this.y,a.z=this.z,a.w=this.w*Math.min(this.size,2),a.h=this.h*Math.min(this.size,2);let o=s.id(Math.floor(this.x),Math.floor(this.y+.4),Math.floor(this.z))===ue.water;o?(this.vy=Lt(this.vy,2.2,t*5),n*=.6):this.vy=Math.max(-28,this.vy-24*t);let c=e*n+this.kx,l=i*n+this.kz;this.kx*=1-Math.min(1,t*5),this.kz*=1-Math.min(1,t*5);let h=s.move(a,c*t,this.vy*t,l*t);h.ground&&this.vy<=0?(this.vy=0,this.air=!1):o||(this.air=!0),this.blocked=h.x||h.z,this.blocked&&h.ground&&n>.1&&(this.vy=8.2),this.x=a.x,this.y=a.y,this.z=a.z,this.y<1&&(this.y=s.top(this.x,this.z)),n>.1&&(e||i)&&(this.yaw+=He(this.yaw,Math.atan2(e,i))*Math.min(1,t*9),this.anim+=t*n*2.6/Math.max(.6,this.size))}knock(t,e,i){let n=i/Math.max(1,this.size);this.kx+=t*n,this.kz+=e*n,this.vy=Math.min(9,3+i*.35),this.flash=1}},op=["Welcome to {t}!","I love the roof on that house.","Have you met a giant yet? Look for its light at night!","You can drive any parked car. Hop in!","The mountains have shiny gems inside.","My favorite color is orange. What is yours?","I am going to the park. See you there!","If a giant stomps, jump over the ring!","Did you build that? Wow!","There is a secret base hidden somewhere outside town.","Try the Big button. You get HUGE!","Caves are dark. Bring torches!","You can tame a dog with a treat.","The road goes all the way to the next town."],lp=[["flower_red",3,"I want to make a bouquet. Can you find 3 red flowers?"],["oak_log",5,"I am building a tree fort. Can you bring me 5 oak logs?"],["sand",6,"I need 6 sand for the sandbox. Can you help?"],["pumpkin",1,"Can you find me a pumpkin?"],["mushroom",2,"Soup time! Can you bring me 2 mushrooms?"],["cobble",8,"Can you bring me 8 cobblestone for my wall?"],["egg",1,"I am baking a cake. Can you get an egg from a chicken?"]],Os=class extends Vn{constructor(t,e,i,n,s,a){super(t,i,n,s),this.kind="npc",this.town=e;let o=_i(vt()*1e9|0);this.look=a||ah(o),this.size=this.look.scale||1,this.base=this.size,this.name=ce(vt,["Mia","Leo","Zoe","Max","Ruby","Sam","Ivy","Finn","Ella","Gus","Nora","Otis","Luna","Theo","Hazel","Milo","Pearl","Hugo","Daisy","Omar","Priya","Kenji","Rosa","Amara"]),this.runner=vt()<.45,this.path=[],this.state="idle",this.wait=vt()*2,this.stuck=0,this.home=e?.homes.length?ce(vt,e.homes):null}street(t,e){let i=this.town,n=(t-i.cz)/Se;return e>0?i.cz+Math.ceil(n)*Se-4:i.cz+Math.floor(n)*Se+5.2}route(t,e){let i=this.town,n=c=>{let l=0,h=1e9;for(let u=-i.n/2;u<=i.n/2;u++)for(let f of[-4,5.2]){let d=i.cz+u*Se+f;Math.abs(d-c)<h&&(h=Math.abs(d-c),l=d)}return l},s=[],a=this.at?.dz?this.street(this.at.z,this.at.dz):n(this.z),o=t.dz?this.street(t.z,t.dz):n(t.z);if(this.at&&s.push({x:this.at.x+0,z:this.at.z+this.at.dz*1.2}),s.push({x:this.x,z:a}),this.at&&(s[s.length-1].x=this.at.x),Math.abs(a-o)>1){let c=0,l=1e9;for(let h=-i.n/2;h<=i.n/2;h++)for(let u of[-4,5.2]){let f=i.cx+h*Se+u,d=Math.abs(f-t.x)+Math.abs(f-this.x)+vt()*14;d<l&&(l=d,c=f)}s.push({x:c,z:a},{x:c,z:o})}s.push({x:t.x,z:o}),t.dz?s.push({x:t.x,z:t.z+t.dz*1.2},{x:t.x,z:t.z-t.dz*2.2}):s.push({x:t.x,z:t.z}),this.path=s,this.end=e,this.goal=t,this.at=null,this.state="walk",this.stuck=0}choose(){let t=this.town,e=this.g;if(!t){this.state="idle",this.wait=2+vt()*3,this.path=[{x:this.x+(vt()-.5)*12,z:this.z+(vt()-.5)*12}],this.state="walk",this.end="idle";return}if(e.night&&this.home)return this.route(this.home,"sleep");let i=vt();if(i<.28&&t.shops.length)this.route(ce(vt,t.shops),"shop");else if(i<.5&&t.parks.length&&!e.rain)this.route(ce(vt,t.parks),"park");else if(i<.6&&this.home)this.route(this.home,"home");else{let n=Math.floor(vt()*(t.n+1))-t.n/2;this.route({x:t.cx+(vt()*2-1)*t.n/2*Se,z:t.cz+n*Se+(vt()<.5?-4:5.2),dz:0},"idle")}}update(t){let e=this.g,i=e.player;if(this.t+=t,this.keeper){let h=wi(this,i);this.yaw+=He(this.yaw,h<7?Math.atan2(i.x-this.x,i.z-this.z):this.keeper.yaw)*t*5;return}if(this.talk>0){this.talk-=t;let h=this.friend||i;this.yaw+=He(this.yaw,Math.atan2(h.x-this.x,h.z-this.z))*Math.min(1,t*8);return}this.friend=null;let n=e.nearestGiant(this.x,this.z,34);if(n&&this.state!=="sleep"?this.state!=="flee"&&(this.state="flee",this.fleeT=0,vt()<.35&&e.snd.tone(500+vt()*300,.25,{to:900,type:"triangle",v:.05*e.snd.near(wi(this,i)),bus:"creatures"})):this.state==="flee"&&(this.state="idle",this.wait=1+vt()*3,this.at=null),this.state==="flee"){let h=Math.atan2(this.x-n.x,this.z-n.z)+Math.sin(this.t*.7+this.id)*.7;this.walk(t,Math.sin(h),Math.cos(h),5.4);return}if(this.state==="sleep"){this.walk(t,0,0,0),e.night||(this.at=this.home,this.state="idle",this.wait=vt()*12);return}if(this.state==="idle"){this.walk(t,0,0,0),(this.wait-=t)<0&&this.choose();return}if(this.chatCool>0)this.chatCool-=t;else if(this.chatCool=3+vt()*5,!e.night&&!e.rain){for(let h of e.npcs)if(h!==this&&!h.keeper&&!h.talk&&h.state==="walk"&&wi(h,this)<2.4){this.friend=h,h.friend=this,this.talk=h.talk=3+vt()*3,h.chatCool=this.chatCool=25;return}}let s=this.path[0];if(!s){this.arrive();return}let a=s.x-this.x,o=s.z-this.z,c=Math.hypot(a,o);if(c<.45){this.path.shift(),this.stuck=0,this.path.length||this.arrive();return}this.doors();let l=this.runner?3.9:1.9;e.rain&&(l*=1.35);for(let h of e.vehicles)Math.abs(h.speed)>1.5&&wi(h,this)<5&&(l=4.5);if(this.walk(t,a/c,o/c,l*(this.size<.85?1.05:1)),this.stuck+=this.lastD!==void 0&&this.lastD-c<l*t*.25?t:-t*.5,this.stuck<0&&(this.stuck=0),this.lastD=c,this.stuck>2.2)if(this.stuck=0,wi(this,i)>16||vt()<.5){this.x=s.x,this.z=s.z;let h=e.world.ground(s.x,this.y+2,s.z,3,10);h!==null&&(this.y=h)}else this.at=null,this.choose()}doors(){let t=this.g.world;if(wi(this,this.g.player)>60)return;let e=[Math.sin(this.yaw),Math.cos(this.yaw)];for(let i of[.2,.9]){let n=Math.floor(this.x+e[0]*i),s=Math.floor(this.z+e[1]*i),a=Math.floor(this.y+.2),o=t.get(n,a,s);Ct[o&255]?.shape==="door"&&!(o>>8&4)&&this.g.openDoor(n,a,s,1.6)}}arrive(){this.at=this.goal?.dz?this.goal:null;let t=this.end;this.state=t==="sleep"?"sleep":"idle",this.wait=t==="park"?5+vt()*10:t==="home"||t==="shop"?4+vt()*8:1+vt()*3}draw(t){let e=this.g,i=this.state==="walk"&&!this.talk||this.state==="flee",n=i&&!this.keeper?Math.sin(this.anim*1.7)*(this.runner||this.state==="flee"?.95:.6):0,s=Math.sin(this.t*2)*.05,a=this.talk>0&&!this.friend,o={legL:[n],legR:[-n],armL:[-n,0,.06+s],armR:[n,0,-.06-s],head:[this.friend?Math.sin(this.t*6+this.id)*.1:0,0,0],umb:null,tool:null};if(this.state==="flee"&&(o.armL=[-2.8+n*.3,0,.3],o.armR=[-2.8-n*.3,0,-.3]),a&&(o.armR=[-2.6,0,-.3+Math.sin(this.t*9)*.4]),e.rain&&!this.keeper&&this.li[0]>.85&&this.state!=="flee"&&(o.umb=[0],o.armL=[-1.1,0,0]),t.model(Ar,this.x,this.y,this.z,this.yaw,this.size,o,this.look,this.state==="flee"?.15:0),this.friend&&Math.sin(this.t*1.3+this.id)>0){let c=this.y+2.25*this.size;t.cube(this.x-.16,c,this.z,.09,16777215,.5),t.cube(this.x,c,this.z,.09,16777215,.5),t.cube(this.x+.16,c,this.z,.09,16777215,.5)}if(this.quest){let c=this.y+2.35*this.size+Math.sin(this.t*3)*.08;t.cube(this.x,c+.2,this.z,.15,16239934,1),t.cube(this.x,c+.36,this.z,.15,16239934,1),t.cube(this.x,c-.04,this.z,.14,16239934,1)}}},ds=class extends Vn{constructor(t,e,i,n,s){super(t,i,n,s),this.kind="animal",this.type=e,this.def=Gn[e],this.w=.7,this.h=1.1,this.wait=vt()*4,this.a=vt()*6,this.gift=0}update(t){let e=this.g,i=e.player;this.t+=t,this.gift-=t;let n=wi(this,i);vt()<t*.025&&e.snd.animal(this.def.snd*(.9+vt()*.2),e.snd.near(n,26));let s=e.nearestGiant(this.x,this.z,26),a=0;if(this.owned&&!this.stay){if(n>34){let o=e.world.ground(i.x-1.5,i.y+1,i.z-1.5,3,8);o!==null&&(this.x=i.x-1.5,this.z=i.z-1.5,this.y=o)}n>3&&(this.a=Math.atan2(i.x-this.x,i.z-this.z),a=n>9?7.5:4.2)}else s?(this.a=Math.atan2(this.x-s.x,this.z-s.z),a=5):(this.wait-=t)<0&&(this.go=!this.go,this.wait=this.go?1.5+vt()*4:2+vt()*6,this.a+=(vt()-.5)*3);if(!a&&this.go&&!this.owned&&(a=1.3),a&&!this.owned&&!s){let o=this.x+Math.sin(this.a)*1.4,c=this.z+Math.cos(this.a)*1.4,l=e.world.ground(o,this.y,c,1.2,4);(l===null||e.world.id(Math.floor(o),Math.floor(l),Math.floor(c))===ue.water||e.world.gen.col(Math.floor(o),Math.floor(c)).road)&&(this.a+=1.8)}this.moving=a>0,this.walk(t,Math.sin(this.a),Math.cos(this.a),a),this.blocked&&(this.a+=t*4)}draw(t){let e=this.moving?Math.sin(this.anim*2.4)*.7:0,i=!this.moving&&Math.sin(this.t*.5+this.id)>.4?.6:0;t.model(this.def.m,this.x,this.y,this.z,this.yaw,this.size,{l1:[e],l2:[-e],l3:[-e],l4:[e],neck:[i],head:[i*.4,Math.sin(this.t*.8)*.25],tail:[-.4,0,Math.sin(this.t*(this.owned?12:3))*.5],wL:[0,0,this.air?1.2+Math.sin(this.t*30)*.6:0],wR:[0,0,this.air?-1.2-Math.sin(this.t*30)*.6:0]}),this.love>0&&(this.love-=.016,t.cube(this.x+Math.sin(this.t*4)*.2,this.y+1.5+(1-this.love)*.5,this.z,.16,16735631,1))}},Bs=class extends Vn{constructor(t,e,i,n,s,a=0,o){super(t,i,n,s),this.kind="vehicle",this.type=e,this.def=Hn[e],this.yaw=a,this.color=o??this.def.col??ce(vt,ap),this.speed=0,this.steer=0,this.roll=0,this.pitch=0,this.spin=0,this.w=2,this.h=this.def.h||1.8}probe(t,e,i){let n=this.g.world,s=(this.def.climb||1.15)*Math.max(1,this.size),a=n.ground(t,e,i,s,5),o=Math.floor(t),c=Math.floor(i);if((a===null||a<30+.9)&&(n.id(o,30,c)===ue.water||n.id(o,Math.floor(e),c)===ue.water)){let l=Math.floor(e)+1;for(;l>0&&n.id(o,l,c)!==ue.water;)l--;a=l+.55,this.wet++}return a}drive(t,e,i){let n=this.g.world,s=this.def,a=this.size,o=this.floating&&!s.boat,c=s.boat&&!this.floating,l=s.max*(o?.4:c?.12:1)*Math.sqrt(a);if(e){let _=Math.sign(e)===Math.sign(this.speed)||Math.abs(this.speed)<.5?s.acc:s.acc*2.4;this.speed+=e*_*t}else this.speed-=this.speed*Math.min(1,t*(s.boat?.7:1.3));this.speed=he(this.speed,-l*.4,l),Math.abs(this.speed)<.05&&!e&&(this.speed=0),this.steer=Lt(this.steer,i,Math.min(1,t*7)),this.yaw+=this.steer*t*he(this.speed/5,-1,1)*(2.1-Math.min(1,Math.abs(this.speed)/s.max)*.8)/Math.sqrt(a);let h=Math.sin(this.yaw),u=Math.cos(this.yaw),f=s.len/2*a,d=.95*a,p=this.x+h*this.speed*t,x=this.z+u*this.speed*t,m=Math.sign(this.speed)||1,g=!1;if(this.speed)for(let _ of[-d,0,d]){let b=p+h*f*m+u*_,v=x+u*f*m-h*_,M=n.ground(b,this.y,v,(s.climb||1.15)*Math.max(1,a),3),w=(s.climb||1.15)*Math.max(1,a);(n.hits(b-.1,this.y+w+.05,v-.1,b+.1,this.y+this.h*a,v+.1)||M===null&&n.hits(b-.1,this.y+.2,v-.1,b+.1,this.y+1,v+.1))&&(g=!0)}n.loaded(p+h*6*m,x+u*6*m)||(g=!0);for(let _ of this.g.vehicles)_!==this&&Math.abs(_.y-this.y)<3&&Math.hypot(_.x-p,_.z-x)<2.6*(a+_.size)/2&&Math.hypot(_.x-p,_.z-x)<wi(_,this)&&(g=!0,_.kx+=h*this.speed*.5,_.kz+=u*this.speed*.5,_.ai=null,_.halt=3);g&&(Math.abs(this.speed)>4&&(this.g.snd.play("crash",Math.min(1,Math.abs(this.speed)/14)),this.g.burst(this.x+h*f*m,this.y+1,this.z+u*f*m,16769162,8),this.g.shake(.15)),this.speed*=-.32,p=this.x,x=this.z),this.x=p,this.z=x,this.settle(t)}settle(t){let e=this.size,i=Math.sin(this.yaw),n=Math.cos(this.yaw),s=this.def.len*.32*e,a=.8*e;if(this.wet=0,this.kx||this.kz){let d=this.x+this.kx*t,p=this.z+this.kz*t;this.g.world.hits(d-.8,this.y+1.2,p-.8,d+.8,this.y+1.7,p+.8)||(this.x=d,this.z=p),this.kx*=1-Math.min(1,t*3),this.kz*=1-Math.min(1,t*3),Math.abs(this.kx)+Math.abs(this.kz)<.05&&(this.kx=this.kz=0)}let o=[[s,a],[s,-a],[-s,a],[-s,-a]].map(([d,p])=>this.probe(this.x+i*d+n*p,this.y,this.z+n*d-i*p)),c=o.filter(d=>d!==null);this.floating=this.wet>=2;let l=c.length?Math.max(c.reduce((d,p)=>d+p,0)/c.length,Math.max(...c)-.6):this.y-9;this.y>l+.3&&!this.floating?(this.vy-=24*t,this.y=Math.max(l,this.y+this.vy*t)):(this.vy=0,this.y=Lt(this.y,l,Math.min(1,t*13))),this.y<1&&(this.y=this.g.world.top(this.x,this.z));let h=o.map(d=>d===null?l:d),u=Math.atan2((h[2]+h[3]-h[0]-h[1])/2,s*2),f=Math.atan2((h[0]+h[2]-h[1]-h[3])/2,a*2);this.pitch=Lt(this.pitch,he(u,-.5,.5),Math.min(1,t*8)),this.roll=Lt(this.roll,he(f,-.4,.4)+(this.floating?Math.sin(this.t*1.6)*.04:0),Math.min(1,t*8))}update(t){if(this.t+=t,this.spin+=this.speed*t*2.2,!this.driver){if(this.halt>0){this.halt-=t,this.speed*=.9,this.settle(t);return}this.ai?this.traffic(t):(this.speed||this.kx||this.kz||this.vy||this.t<60||this.def.boat)&&this.drive(t,0,0)}}traffic(t){let e=this.g,i=this.ai,n=qi[i.d],s=e.world.gen,a=i.d===0||i.d===2,o=i.v,c=a?this.z:this.x,l=a?n[1]:n[0],h=(g,_)=>{let b=g.x-this.x,v=g.z-this.z,M=b*n[0]+v*n[1],w=Math.abs(b*n[1]-v*n[0]);return M>0&&M<_+this.def.len/2&&w<1.7};for(let g of e.vehicles)g!==this&&h(g,5+g.def.len/2)&&(o=Math.min(o,0));for(let g of e.npcs)h(g,4)&&(o=0);let u=e.player;!u.vehicle&&h(u,4.5)&&Math.abs(u.y-this.y)<3&&(o=0);let f=e.nearestGiant(this.x,this.z,24);if(f&&(o=h(f,16)?0:13),!i.node){let g=s.townAt(this.x+n[0]*6,this.z+n[1]*6,2);if(g){let _=a?g.cz:g.cx,b=l>0?Math.floor((c+2.6-_)/Se)+1:Math.ceil((c-3.6-_)/Se)-1;Math.abs(b)<=g.n/2&&(i.node=_+b*Se+.5,i.town=g)}if(!i.node){i.town=null;let _=this.x+n[0]*14,b=this.z+n[1]*14;if(!s.col(Math.floor(_),Math.floor(b),ch).road){let v=0;for(;v<14&&s.col(Math.floor(this.x+n[0]*(v+1)),Math.floor(this.z+n[1]*(v+1)),ch).road;)v++;i.node=Math.floor(c+l*v)+.5-l*3}}}if(i.node){let g=(i.node-c)*l;if(i.town&&g>5.5&&g<10&&e.redLight(a)&&(o=0),i.next===void 0&&g<10){let _=a?i.lane:i.node,b=a?i.node:i.lane,v=[];for(let M=0;M<4;M++)M!==(i.d+2&3)&&s.col(Math.floor(_+qi[M][0]*9),Math.floor(b+qi[M][1]*9),ch).road&&(v.push(M),M===i.d&&v.push(M,M));i.next=v.length?ce(vt,v):i.d+2&3}if(i.next!==void 0){let _=i.next,b=qi[_],v=a?b[0]*1.8:-b[1]*1.8;_!==i.d&&(o=Math.min(o,4.5));let M=_===i.d?3*l:_===(i.d+2&3)?0:v;(i.node+M-c)*l<=.1&&(_!==i.d&&((_^i.d)&1&&(i.lane=i.node),i.d=_),i.node=null,i.next=void 0)}}this.speed=Lt(this.speed,o,Math.min(1,t*(o<this.speed?5:1.4))),this.speed<.08&&(this.speed=0);let d=qi[i.d],p=i.d===0||i.d===2;this.x+=d[0]*this.speed*t,this.z+=d[1]*this.speed*t;let x=p?i.lane-d[1]*1.8:i.lane+d[0]*1.8;p?this.x+=(x-this.x)*Math.min(1,t*3):this.z+=(x-this.z)*Math.min(1,t*3);let m=Math.atan2(d[0],d[1]);this.yaw+=He(this.yaw,m)*Math.min(1,t*(1.5+this.speed*.55)),this.settle(t),s.col(Math.floor(this.x),Math.floor(this.z),ch).road?i.off=0:(i.off=(i.off||0)+t,i.off>1.2&&(this.dead=!0)),o===0&&!this.speed?(i.wait=(i.wait||0)+t,i.wait>9&&vt()<t*.3&&h(u,6)&&(e.snd.play("honk",.5),i.wait=3)):i.wait=0}draw(t){let e=this.spin,i=this.steer*.45,n={};for(let o of this.def.m)o.n[0]==="w"&&(n[o.n]=[e,o.p[2]>.5?i:0]);let s=this.def.siren&&(this.sirenOn||this.ai)&&Math.sin(this.t*14)>0,a=this.cols??={};a.c=this.color,a.s1=s?16726832:9055016,a.s2=s?2506890:this.def.siren&&(this.sirenOn||this.ai)?5213695:2506890,t.model(this.def.m,this.x,this.y,this.z,this.yaw,this.size,n,a,this.pitch,this.roll)}},ch={},Rr=class extends Vn{constructor(t,e,i,n){super(t,e,i,n),this.kind="gloop",this.hostile=!0,this.w=.9,this.h=.95,this.hp=this.max=6,this.size=.7+vt()*.6,this.col=ce(vt,[[7327850,4892746],[6272746,3901119],[12946160,9787593]]),this.hop=vt(),this.cool=0}update(t){let e=this.g,i=e.player,n=wi(this,i);this.t+=t,this.cool-=t;let s=e.mode!=="peaceful"&&n<(this.battle?60:18)&&e.set.monsters>0&&!i.dead;(this.hop-=t)<0&&!this.air&&(this.hop=s?.5:1.4+vt(),this.vy=7.5,this.a=s?Math.atan2(i.x-this.x,i.z-this.z):vt()*6.28,this.air=!0,e.snd.play("boing",.5*e.snd.near(n,16))),this.walk(t,Math.sin(this.a||0),Math.cos(this.a||0),this.air?s?4:2:0),s&&n<.9+i.w/2&&Math.abs(this.y-i.y)<1.6&&this.cool<0&&(this.cool=1.2,e.hurt(2,this)),!e.night&&!this.battle&&!this.keep&&this.li[0]>.9&&vt()<t*.02&&(this.dead=!0,e.burst(this.x,this.y+.5,this.z,this.col[0],10))}hurt(t){if(this.hp-=t,this.flash=1,this.hp<=0){this.dead=!0;let e=this.g;e.burst(this.x,this.y+.5,this.z,this.col[0],18),e.snd.play("pop"),e.drop("goo",1+(vt()*2|0),this.x,this.y+.5,this.z),vt()<.5&&e.drop("coin",1,this.x,this.y+.5,this.z),e.killed(this)}}draw(t){let e=this.air?1+he(this.vy*.02,-.12,.15):1-Math.max(0,.15-this.hop)*1.2;t.model(hh,this.x,this.y,this.z,this.yaw,this.size*e,{},{c:this.col[0],c2:this.col[1]})}},Gs=class extends Vn{constructor(t,e,i,n,s){super(t,i,n,s),this.kind="giant",this.type=e,this.boss=e==="quakehorn",this.name=this.boss?"Quakehorn":"Big Beacon",this.w=this.boss?6:3.4,this.h=this.boss?9:10,this.max=this.hp=this.boss?160:70,this.state="rise",this.st=0,this.a=this.yaw,this.cool=3,this.stride=0,this.mood=0,this.noise=null,this.big=this.boss?4:5}get passive(){let t=this.g;return t.mode!=="survival"&&!(this.battle&&t.mode==="creative")||t.set.monsters===0||t.player.dead}go(t){this.state=t,this.st=0}stride_(t,e,i){let n=this.g,s=n.world;this.yaw+=He(this.yaw,e)*Math.min(1,t*1.7);let a=[Math.sin(this.yaw),Math.cos(this.yaw)],o=this.w/2*this.size+1.5,c=this.x+a[0]*i*t,l=this.z+a[1]*i*t;if(!s.loaded(c+a[0]*o,l+a[1]*o)){this.a+=2.6;return}this.tall(this.x+a[0]*o,this.z+a[1]*o)-this.y>3.4*this.size?this.smash(this.x+a[0]*o,this.z+a[1]*o)||(this.a=this.yaw+(this.turn??=vt()<.5?1:-1)*1.2,this.blockT=(this.blockT||0)+t,this.blockT>2&&(this.turn=-this.turn,this.blockT=0),this.x+=Math.cos(this.yaw)*i*t*.4*this.turn,this.z-=Math.sin(this.yaw)*i*t*.4*this.turn):(this.x=c,this.z=l,this.blockT=0);let f=Math.max(s.top(this.x,this.z,this.y+5),30-1.5);this.y=Lt(this.y,f,Math.min(1,t*4));let d=this.stride;if(this.stride+=i*t/(this.boss?2.6:2.2)/this.size,Math.floor(d)!==Math.floor(this.stride)){let p=wi(this,n.player),x=n.snd.near(p,70);n.snd.play("thud",x*.9),p<34&&n.shake((this.boss?.22:.12)*(1-p/34)),n.burst(this.x+a[1]*(Math.floor(this.stride)&1?1.6:-1.6),this.y+.2,this.z,12101770,5)}n.set.smash!=="off"&&this.trample(a,o)}tall(t,e){let i=this.g.world,n=Math.floor(t),s=Math.floor(e),a=Math.min(95,Math.floor(this.y+12));for(;a>0;a--){let o=Ct[i.id(n,a,s)];if(o&&o.solid&&!o.leaves&&!/_log/.test(o.name)&&o.shape!=="fence")return a+1}return 0}mayBreak(t,e,i){let n=this.g.world;if(this.g.set.smash==="off"||n.edits.get(((t>>4)+32768)*65536+(i>>4)+32768)?.has(e*256+(i&15)*16+(t&15))&&!this.g.set.smashMine)return!1;let a=Ct[n.id(t,e,i)];return!a||a.shape==="water"||a.name==="bedrock"?!1:a.leaves||/_log/.test(a.name)||a.plant||this.g.set.smash==="all"}trample(t,e){if(vt()>.4)return;let i=this.g.world,n=this.w/2*this.size;for(let s=0;s<5;s++){let a=Math.floor(this.x+t[0]*e+(vt()-.5)*2*n),o=Math.floor(this.z+t[1]*e+(vt()-.5)*2*n),c=Math.floor(this.y+1+vt()*this.h*this.size*.8),l=Ct[i.id(a,c,o)];l&&(l.leaves||/_log/.test(l.name))&&this.mayBreak(a,c,o)&&(i.set(a,c,o,0),this.g.burst(a+.5,c+.5,o+.5,6137157,3))}}smash(t,e){if(this.g.set.smash!=="all")return!1;let i=0;for(let n=0;n<10;n++){let s=Math.floor(t+(vt()-.5)*5),a=Math.floor(e+(vt()-.5)*5),o=Math.floor(this.y+1+vt()*9);this.mayBreak(s,o,a)&&(this.g.world.set(s,o,a,0),i++)}return i&&this.g.burst(t,this.y+4,e,10133672,6),i>0}update(t){let e=this.g,i=e.player,n=wi(this,i),s=this.size;this.t+=t,this.st+=t,this.cool-=t;let a=[0,.7,1,1.4][e.set.monsters]||1,o=e.snd.near(n,80);if(this.state==="dying"){if(this.st>2.4){this.dead=!0;for(let f=0;f<6;f++)e.burst(this.x+(vt()-.5)*5,this.y+vt()*7,this.z+(vt()-.5)*5,this.boss?12159743:16769162,14);e.beaten(this)}return}if(this.state==="rise"){this.st>.2&&!this.said&&(this.said=!0,e.snd.play(this.boss?"roar":"bell",Math.max(.35,o))),this.st>1.6&&this.go("wander");return}(this.voice=(this.voice??8)-t)<0&&(this.voice=11+vt()*14,e.snd.play(this.boss?"roar":"bell",o*.8),this.boss||e.snd.play("creak",o),this.jaw=1.2),this.jaw=Math.max(0,(this.jaw||0)-t);let c=this.w/2*s+i.w/2-.4;n<c&&i.y<this.y+this.h*s*.8&&i.y>this.y-3&&!i.vehicle&&n>.01&&i.scale<3&&(i.px=(i.x-this.x)/n*5,i.pz=(i.z-this.z)/n*5);let l=!this.passive&&n<(this.boss?60:46),h=Math.atan2(i.x-this.x,i.z-this.z),u=(this.boss?3.6:4.4)*a*Math.sqrt(s);if(this.state==="wander"){if(e.sound&&e.sound.t>e.clock-2&&Math.hypot(e.sound.x-this.x,e.sound.z-this.z)<45)this.a=Math.atan2(e.sound.x-this.x,e.sound.z-this.z);else if(this.st>5){this.st=0,this.a=this.yaw+(vt()-.5)*2;let f=this.homeAt??={x:this.x,z:this.z};Math.hypot(f.x-this.x,f.z-this.z)>50&&(this.a=Math.atan2(f.x-this.x,f.z-this.z)),this.passive&&n<60&&vt()<.35&&(this.a=h),vt()<.3&&this.go("look")}this.passive&&n<9*s?this.go("look"):this.stride_(t,this.a,2.2*Math.sqrt(s)),l&&(this.beam(i)||n<28)&&(this.go("chase"),e.snd.play(this.boss?"roar":"bell",o),e.toast(this.boss?"Quakehorn has spotted you!":"Big Beacon has spotted you!"))}else if(this.state==="look")n<40&&(this.yaw+=He(this.yaw,h)*t*1.2),this.st>4&&this.go("wander"),l&&n<28&&this.go("chase");else if(this.state==="chase"){if(!l||n>75)return this.go("wander");Math.abs(He(this.yaw,h))<.9||n>8?this.stride_(t,h,n>5*s?u:.5):this.yaw+=He(this.yaw,h)*t*2,this.cool<0&&n<(this.boss?15:9.5)*s?(this.tx=i.x,this.tz=i.z,this.ty=e.world.ground(i.x,i.y+1,i.z,2,14)??i.y,this.go("wind"),this.hitDone=!1,e.snd.play("creak",o),this.boss?e.marker(this.x,this.y,this.z,4*s,1.35/a,12159743):e.marker(this.tx,this.ty,this.tz,4*s,1.15/a,16730942)):this.boss&&this.cool<0&&n>17&&n<40&&vt()<t&&(this.go("paw"),this.ca=h,e.snd.play("roar",o),e.marker(this.x+Math.sin(h)*10,this.y,this.z+Math.cos(h)*10,3.5,1.4,16730942))}else this.state==="wind"?(this.boss||(this.yaw+=He(this.yaw,Math.atan2(this.tx-this.x,this.tz-this.z))*t*3),this.st>(this.boss?1.35:1.15)/a&&(this.go("slam"),this.slam(a))):this.state==="slam"?this.st>1.1&&(this.cool=2/a+vt(),this.go("chase")):this.state==="paw"?(this.ca=this.st<.9?h:this.ca,this.yaw+=He(this.yaw,this.ca)*t*4,this.st>1.4&&this.go("charge")):this.state==="charge"?(this.stride_(t,this.ca,12),n<4.4*s&&!this.hitDone&&(this.hitDone=!0,e.hurt(5*a,this,14)),this.st>1.8&&(this.hitDone=!1,this.cool=3,this.go("chase"))):this.state==="stun"&&this.st>2.5&&this.go(this.passive?"wander":"chase")}slam(t){let e=this.g,i=e.snd.near(wi(this,e.player),80);if(this.boss)e.snd.play("quake",i),e.shake(.6*i),e.wave(this.x,this.y+.3,this.z,20*this.size,11,12159743,4*t),e.burst(this.x,this.y+.5,this.z,12159743,26,9);else{e.snd.play("quake",i*.7),e.shake(.35*i),e.burst(this.tx,this.ty+.3,this.tz,12101770,24,7);let n=e.player;Math.hypot(n.x-this.tx,n.z-this.tz)<3.8*this.size&&Math.abs(n.y-this.ty)<5&&e.hurt(4*t,this,11)}if(e.set.smash==="all")for(let n=0;n<40;n++){let s=Math.floor((this.boss?this.x:this.tx)+(vt()-.5)*7),a=Math.floor((this.boss?this.z:this.tz)+(vt()-.5)*7),o=Math.floor(this.y+vt()*4);this.mayBreak(s,o,a)&&e.world.set(s,o,a,0)}}roar(){this.jaw=1.6,this.voice=14,this.g.snd.play(this.boss?"roar":"bell",.8),(this.state==="wander"||this.state==="look")&&this.go("look")}hurt(t){this.state==="dying"||this.state==="rise"||(this.hp-=t,this.flash=.8,this.woke=!0,this.hp<=0?(this.go("dying"),this.g.snd.play(this.boss?"roar":"bell",.8)):t>14&&this.state!=="charge"&&this.state!=="stun"&&vt()<.5?this.go("stun"):(this.state==="wander"||this.state==="look")&&this.go(this.passive?"look":"chase"))}beam(t){if(this.boss)return wi(this,t)<34;let e=this.lampYaw(),i=Math.atan2(t.x-this.x,t.z-this.z);return Math.abs(He(e,i))<.28&&wi(this,t)<36}lampYaw(){return this.yaw+(this.state==="chase"||this.state==="wind"?0:Math.sin(this.t*.55)*1.5)}draw(t){let e=this.t,i=this.stride*Math.PI,n=Math.sin(i),s={},a=this.state,o=this.y,c=this.size,l=0,h=0;if(a==="rise"&&(c*=.25+.75*Math.min(1,this.st/1.1)),a==="dying"){let d=Math.min(1,this.st/2.2);h=d*.5,c*=1-d*.85,o+=d*2,s.flash=0}let u=a==="wind"?Math.min(1,this.st/1):0,f=a==="slam"?Math.max(0,1-this.st*1.4):0;if(t.flash=Math.max(t.flash,this.flash*.5),this.boss){let d=u*.42-f*.1;l=-d,s.body=[0,0,n*.03,Math.abs(Math.sin(i))*.12+d*2.4],s.head=[(a==="charge"?.45:0)+Math.sin(e*.8)*.06-d*.4,Math.sin(e*.5)*.2,0],s.jaw=[(this.jaw>0?.5:.06)+u*.3],s.tail=[Math.sin(e)*.08,Math.sin(e*1.2)*.4,0],"abcdef".split("").forEach((x,m)=>{let g=i+(m%4===0||m===3?0:Math.PI),_=Math.sin(g),b=Math.max(0,Math.cos(g));s["leg"+x]=[_*.38-(m<2?u*.9:0),0,0,b*.35+(m<2?u*1.6:0)]});let p=.5+.5*Math.sin(e*3);t.model(lh,this.x,o,this.z,this.yaw,c,s,{cry:a==="chase"||a==="charge"||u?p>.5?16743129:13917439:p>.5?11037695:9067765,eye:a==="wander"||a==="look"?16769643:16735581},l,h)}else{let d=a==="chase"||a==="wind"||a==="slam";s.body=[0,0,n*.035,Math.abs(n)*.16],s.head=[0,this.lampYaw()-this.yaw,0],s.lid=[0,0,d?.16:0,d?-.32:Math.sin(e*.9)>.97?-.6:0],["a","b","c","d"].forEach((x,m)=>{let g=i+(m===1||m===2?Math.PI:0),_=Math.sin(g),b=Math.max(0,Math.cos(g));s["hip"+x]=[_*.28,0,(m&1?1:-1)*-b*.18],s["knee"+x]=[-_*.2-b*.3]});let p=Math.sin(e*1.4)*.12;s.armL=[-u*2.2+f*.7+p,0,u*.3],s.armR=[-u*2.2+f*.7-p,0,-u*.3],s.clawL=[Math.sin(e*2)*.15],s.clawR=[-Math.sin(e*2)*.15],t.model(oh,this.x,o,this.z,this.yaw,c,s,{eye:d?16747082:16773288},0,h)}}};var oi=Math.random,Ie=(r,t,e,i)=>({n:r,p:t,b:e,up:i}),vi=16777215,uh=1908002;function Hs({leg:r=.5,w:t=.7,bh:e=.8,d:i=.5,hs:n=.6,arm:s=.8,aw:a=.22,lw:o=.24,c,c2:l=c,hand:h=l,eye:u=16769643,head:f=[],body:d=[],armR:p=[],armL:x=[],jaw:m=1,neck:g=0}){let _=n*.17,b=n/2+.01;return[Ie("body",[0,r,0],[[0,e/2,0,t,e,i,c],[0,e*.28,i/2,t*.66,e*.46,.06,l],...d]),Ie("head",[0,e+g,i*.12],[[0,n/2,0,n,n,n,c],[-n*.23,n*.6,b,_,_,.04,u,.9],[n*.23,n*.6,b,_,_,.04,u,.9],[-n*.23,n*.75,b+.02,_*1.6,_*.5,.05,l],[n*.23,n*.75,b+.02,_*1.6,_*.5,.05,l],...m?[[0,n*.24,b,n*.62,n*.17,.04,uh],[-n*.16,n*.28,b+.02,n*.1,n*.13,.04,vi],[n*.16,n*.28,b+.02,n*.1,n*.13,.04,vi]]:[],...f],0),Ie("armL",[t/2+a/2,e*.88,0],[[0,-s/2,0,a,s,a*1.05,c],[0,-s,0,a*1.35,a*1.2,a*1.35,h],...x],0),Ie("armR",[-t/2-a/2,e*.88,0],[[0,-s/2,0,a,s,a*1.05,c],[0,-s,0,a*1.35,a*1.2,a*1.35,h],...p],0),...[1,-1].map(v=>Ie(v>0?"legL":"legR",[v*t*.27,r,0],[[0,-r/2,0,o,r,o,l],[0,-r+o*.22,o*.2,o*1.25,o*.45,o*1.6,h]]))]}function lu({n:r=3,w:t=.8,h:e=.4,l:i=.8,y:n=.35,c:s,c2:a,eye:o=16769643,body:c=[],head:l=[],hs:h=.35,claws:u=0,tail:f}){let d=[Ie("body",[0,n,0],[[0,e/2,0,t,e,i,s],[0,e,-i*.08,t*.72,e*.4,i*.7,a],...c]),Ie("head",[0,e*.35,i/2],[[0,0,h*.3,h*1.3,h,h*.7,a],[-h*.4,h*.2,h*.67,h*.24,h*.24,.04,o,.9],[h*.4,h*.2,h*.67,h*.24,h*.24,.04,o,.9],[-h*.3,-h*.42,h*.66,.07*h*3,h*.3,.07,vi],[h*.3,-h*.42,h*.66,.07*h*3,h*.3,.07,vi],...l],0)];for(let p=0;p<r;p++)for(let x of[1,-1])d.push(Ie("k"+p+(x>0?"L":"R"),[x*t/2,n+e*.3,(p/Math.max(1,r-1)-.5)*i*.8],[[x*t*.22,.02,0,t*.5,e*.28,e*.28,a],[x*t*.46,-n*.55,0,e*.24,n*1.1+e*.1,e*.24,s]]));if(u)for(let p of[1,-1])d.push(Ie(p>0?"armL":"armR",[p*t*.42,n+e*.5,i/2],[[p*.1*u,0,.22*u,.14*u,.14*u,.45*u,a],[p*.14*u,.02,.58*u,.34*u,.24*u,.34*u,s],[p*.24*u,.02,.86*u,.1*u,.16*u,.3*u,s],[p*.04*u,.02,.84*u,.09*u,.14*u,.24*u,s]]));return f&&d.push(Ie("tail",[0,e*.7,-i/2],[[0,.2,-.16,.2,.5,.22,a],[0,.62,-.12,.22,.5,.24,s],[0,.98,.1,.22,.24,.5,a],[0,.92,.42,.16,.3,.16,f,.8]],0)),d}var z_=(r,t,e,i,n,s)=>[1,-1].flatMap(a=>[Ie(a>0?"wL":"wR",[a*r,t,0],[[a*e*.25,0,0,e*.5,e*.05,i,n],[a*e*.25,.02,i*.45,e*.5,e*.07,i*.12,s]],0)]).concat([]);function hp({w:r=.4,h:t=.4,l:e=.45,c:i,c2:n,eye:s=16735581,span:a=1,dep:o=.45,ears:c=1,hs:l=.36,body:h=[],head:u=[],tail:f=[]}){let d=[Ie("body",[0,0,0],[[0,0,0,r,t,e,i],[0,-t*.2,e*.1,r*.7,t*.7,e*.9,n],...h]),Ie("head",[0,t*.25,e/2],[[0,.02,l*.35,l,l*.9,l*.8,i],[-l*.24,l*.15,l*.77,l*.22,l*.22,.04,s,.9],[l*.24,l*.15,l*.77,l*.22,l*.22,.04,s,.9],[-l*.16,-l*.34,l*.74,l*.1,l*.2,.05,vi],[l*.16,-l*.34,l*.74,l*.1,l*.2,.05,vi],...c?[[-l*.34,l*.62,l*.3,l*.26,l*.5,.08,i],[l*.34,l*.62,l*.3,l*.26,l*.5,.08,i]]:[],...u],0),Ie("tail",[0,0,-e/2],f,0)],p=d.length;d.push(...z_(r/2,t*.2,a,o,n,i));for(let x of[1,-1])d.push(Ie(x>0?"xL":"xR",[x*a*.5,0,0],[[x*a*.25,0,-o*.06,a*.5,a*.04,o*.8,n],[x*a*.25,.02,o*.34,a*.5,a*.06,o*.1,i]],x>0?p:p+1));return d}var cp=(r,t,e,i,n,s=0)=>Array.from({length:r},(a,o)=>[0,e,s+(o/(r-1)-.5)*t,.1*i*2,i,.14*i*2,n,.2]),zi={scuttle:{label:"Scuttle",tier:1,m:lu({c:14705468,c2:15966287,w:.62,h:.3,l:.5,y:.22,hs:.26,claws:.6,eye:vi}),w:.8,h:.7,hp:5,sp:4.6,atk:[["bite",1,.35,1]],loot:[["coin",.5]],biomes:["beach","desert","plains"],pitch:520,col:14705468},buzzbat:{label:"Buzzbat",tier:1,fly:2,m:hp({c:5917322,c2:9402831,span:.85}),w:.8,h:.7,hp:4,sp:5.4,atk:[["swoop",6,.45,1]],loot:[["coin",.4],["coal",.3]],biomes:["forest","snow","mountain","peak","cave"],pitch:900,col:9402831},sporeling:{label:"Sporeling",tier:1,m:Hs({leg:.16,w:.4,bh:.34,d:.36,hs:.4,arm:.26,aw:.1,lw:.14,c:15918802,c2:14206112,eye:uh,head:[[0,.46,0,.92,.24,.92,11553488],[0,.62,0,.62,.14,.62,13134052],[.26,.6,.24,.16,.08,.16,vi],[-.24,.6,-.1,.18,.08,.18,vi]]}),w:.7,h:1.1,hp:6,sp:3,atk:[["shoot",11,.7,1]],shot:13929471,loot:[["mushroom",.7]],biomes:["forest","plains","cave"],pitch:640,col:13134052},emberling:{label:"Emberling",tier:1,m:Hs({leg:.22,w:.36,bh:.36,d:.3,hs:.42,arm:.34,aw:.12,lw:.12,c:16747050,c2:16761404,eye:vi,head:[[0,.5,0,.3,.26,.3,16761404,.8],[.06,.68,0,.16,.2,.16,16773280,1],[-.16,.46,0,.12,.2,.14,16734750,.7]],body:[[0,.2,0,.42,.2,.36,16734750,.6]]}),w:.6,h:1.1,hp:6,sp:4.2,atk:[["shoot",10,.55,1],["bite",1,.3,1]],shot:16747050,loot:[["coal",.7]],biomes:["desert","cave","mountain"],pitch:720,col:16747050,glow:1},frostfang:{label:"Frostfang",tier:2,m:[Ie("body",[0,.62,0],[[0,.28,0,.62,.56,1.25,12575735],[0,.5,.3,.76,.5,.6,15333375],...cp(4,1,.74,.3,6277106,-.05)]),Ie("head",[0,.55,.62],[[0,.1,.2,.5,.46,.5,15333375],[0,0,.54,.28,.24,.3,12575735],[0,.08,.7,.12,.08,.04,uh],[-.14,.2,.46,.1,.09,.04,3120624,1],[.14,.2,.46,.1,.09,.04,3120624,1],[-.17,.44,.1,.13,.26,.1,12575735],[.17,.44,.1,.13,.26,.1,12575735],[-.09,-.16,.62,.05,.14,.05,vi],[.09,-.16,.62,.05,.14,.05,vi]],0),Ie("tail",[0,.45,-.6],[[0,.1,-.25,.2,.2,.55,15333375]],0),...[[.22,.42,"legL"],[-.22,.42,"legR"],[.22,-.42,"legR2"],[-.22,-.42,"legL2"]].map(([r,t,e])=>Ie(e,[r,.66,t],[[0,-.3,0,.18,.66,.2,12575735],[0,-.6,.05,.22,.12,.28,6277106]]))],w:.9,h:1.4,hp:16,sp:6.2,atk:[["charge",7,.5,3],["bite",1.3,.4,2]],loot:[["ice",.8],["coin",.8]],biomes:["snow","peak","mountain"],pitch:210,col:12575735,pack:2},stumper:{label:"Stumper",tier:2,m:Hs({leg:.5,w:.9,bh:1.1,d:.8,hs:.7,arm:1.1,aw:.3,lw:.34,c:8017715,c2:6242854,hand:5216826,eye:10288986,head:[[0,.78,0,1,.24,.9,5216826],[.2,.95,.1,.5,.2,.5,7190084],[-.38,.66,0,.14,.5,.14,8017715]],body:[[.3,1.05,0,.4,.2,.6,5216826]]}),w:1.1,h:2.3,hp:26,sp:2.7,atk:[["slam",3,.8,3]],loot:[["oak_log",1],["apple",.6]],biomes:["forest","plains"],pitch:120,col:8017715},stinger:{label:"Stinger",tier:2,m:lu({n:4,c:4142432,c2:6968736,w:.95,h:.42,l:1.2,y:.38,hs:.36,claws:1,tail:8257370,eye:8257370}),w:1.3,h:1.3,hp:20,sp:4,atk:[["shoot",12,.7,2],["bite",1.5,.45,2]],shot:8257370,loot:[["goo",.8],["coin",.8]],biomes:["desert","cave"],pitch:300,col:6968736},jackknight:{label:"Pumpkin Knight",tier:2,m:Hs({leg:.7,w:.62,bh:.8,d:.36,hs:.62,arm:.75,aw:.19,lw:.2,c:3882828,c2:5988981,hand:2369069,eye:16769643,jaw:0,head:[[0,.31,0,.7,.6,.68,15632935],[0,.66,0,.12,.16,.12,5018168],[-.17,.4,.35,.14,.14,.04,16769643,1],[.17,.4,.35,.14,.14,.04,16769643,1],[0,.17,.35,.42,.12,.04,16769643,1],[-.08,.22,.36,.08,.05,.04,15632935],[.1,.14,.36,.08,.05,.04,15632935]],body:[[0,.3,-.24,.7,1.1,.06,8007584]],armR:[[0,-.78,.2,.07,.07,.5,9067059],[0,-.78,.78,.05,.16,.8,15002094],[0,-.78,.42,.08,.32,.07,16240198]]}),w:.8,h:2.1,hp:22,sp:4,atk:[["charge",6,.6,3],["bite",2.1,.5,3]],loot:[["pumpkin",.6],["coin",1]],biomes:["plains","forest"],pitch:170,col:15632935},bonker:{label:"Bonker",tier:2,m:Hs({leg:.5,w:1,bh:.95,d:.7,hs:.6,arm:1,aw:.34,lw:.34,c:7319130,c2:5014080,hand:7319130,eye:16735581,head:[[-.36,.3,0,.2,.16,.1,7319130],[.36,.3,0,.2,.16,.1,7319130],[0,.64,0,.2,.16,.4,14700607]],body:[[0,.1,0,1.06,.34,.76,9067059]],armR:[[0,-1.02,.45,.16,.16,1,8017715],[0,-1.02,1.1,.44,.44,.7,6242854],[0,-.76,1.1,.1,.12,.1,vi],[.24,-1.02,1.2,.1,.1,.1,vi],[-.24,-1.02,1,.1,.1,.1,vi]]}),w:1.2,h:2.1,hp:30,sp:3.2,atk:[["slam",3,.75,4]],loot:[["bread",.7],["coin",1]],biomes:["plains","mountain","cave","snow"],pitch:105,col:7319130},ghostlight:{label:"Wisp Witch",tier:2,fly:2.6,m:[Ie("body",[0,.1,0],[[0,0,0,.62,.8,.5,4161434],[0,-.5,0,.5,.3,.4,6272207,.3],[0,-.75,0,.34,.26,.28,9430007,.6]]),Ie("head",[0,.42,0],[[0,.25,0,.5,.5,.46,11069120],[-.12,.3,.24,.11,.14,.04,16743129,1],[.12,.3,.24,.11,.14,.04,16743129,1],[0,.12,.24,.22,.06,.04,uh],[0,.54,0,.95,.08,.95,4861803],[0,.74,0,.5,.36,.5,6109830],[.05,1,-.05,.28,.3,.28,4861803],[0,.62,0,.54,.1,.54,16240198]],0),Ie("armL",[.38,.3,0],[[0,-.2,.1,.16,.5,.18,4161434],[0,-.46,.14,.13,.13,.13,11069120]],0),Ie("armR",[-.38,.3,0],[[0,-.2,.1,.16,.5,.18,4161434],[0,-.46,.14,.13,.13,.13,11069120],[0,-.42,.4,.06,.06,.7,8017715],[0,-.42,.8,.2,.2,.2,16743129,1]],0)],w:.9,h:1.8,hp:18,sp:3.6,atk:[["shoot",14,.7,2]],volley:3,shot:16743129,loot:[["torch",.7],["ruby",.25],["coin",1]],biomes:["forest","cave","snow"],pitch:480,col:6272207},rockjaw:{label:"Rockjaw",tier:3,m:Hs({leg:1.2,w:2.4,bh:2.2,d:1.6,hs:1.3,arm:2.5,aw:.8,lw:.85,c:9278104,c2:6975608,hand:5659750,eye:5235711,neck:-.35,head:[[0,.1,.5,1.1,.4,.6,6975608],[0,1.35,0,1.4,.2,1.4,7314005]],body:[[.8,2.3,0,.9,.4,1.2,7314005],[-.8,2.2,0,.8,.4,1,9278104],[0,1.2,.82,.5,.5,.1,5235711,.9]]}),w:2.6,h:4.6,hp:80,sp:2.6,atk:[["slam",6,1,5],["shoot",20,1,4]],shot:9278104,shotSize:.8,wave:9,loot:[["iron",1,4],["gem",1,2],["coin",1,6]],biomes:["mountain","plains","cave","peak","forest"],pitch:62,col:9278104},magmaw:{label:"Magmaw",tier:3,m:Hs({leg:1,w:2.6,bh:2.3,d:2,hs:1.7,arm:2.1,aw:.85,lw:.9,c:3813173,c2:16738846,hand:5517370,eye:16769643,neck:-.5,head:[[-.7,1.7,0,.3,.9,.3,16761404,.5],[.7,1.7,0,.3,.9,.3,16761404,.5],[0,.36,.9,1.2,.5,.2,16747050,1]],body:[[0,1,1.02,1.5,.24,.08,16761404,1],[.5,1.6,1.02,.24,.9,.08,16738846,1],[-.6,1.5,1.02,.2,.7,.08,16738846,1],[0,2.35,-.3,1.6,.3,1,16738846,.8]]}),w:2.8,h:4.6,hp:95,sp:2.4,atk:[["shoot",22,.9,4],["slam",6,1,5]],volley:5,shot:16742942,shotSize:.55,loot:[["coal",1,6],["ruby",1,2],["gold",1,3]],biomes:["desert","mountain","cave"],pitch:54,col:16738846},stormwing:{label:"Stormwing Dragon",tier:3,fly:5,m:hp({w:1.3,h:1.1,l:3,c:3105720,c2:9425919,eye:16769643,span:5,dep:2.1,ears:0,hs:1,body:[...cp(6,2.8,.7,.5,16769643),[0,.35,0,1,.4,2.6,3105720],[.5,-.75,.7,.3,.6,.3,3105720],[-.5,-.75,.7,.3,.6,.3,3105720]],head:[[0,.1,1,.7,.5,.9,3105720],[0,-.22,.95,.6,.2,.8,9425919],[-.35,.7,-.1,.16,.8,.2,16769643,.3],[.35,.7,-.1,.16,.8,.2,16769643,.3]],tail:[[0,0,-.8,.7,.6,1.7,3105720],[0,0,-2.1,.42,.36,1.3,3105720],[0,.1,-3,1,.16,.8,16769643,.3]]}),w:3.2,h:2.4,hp:85,sp:7,atk:[["shoot",26,.8,3],["swoop",22,.9,5]],volley:4,shot:9425919,shotSize:.4,loot:[["gem",1,4],["gold",1,3],["coin",1,8]],biomes:["mountain","peak","snow","plains"],pitch:90,col:3105720},widowmaw:{label:"Crystal Crusher",tier:3,m:lu({n:4,c:2911850,c2:4168852,w:3,h:1.4,l:3.2,y:1.2,hs:1.1,claws:2.4,eye:16735631,body:[[0,2,-.4,.8,1.5,.8,8257520,.7],[.8,1.8,.3,.5,1,.5,8257520,.7],[-.8,1.8,-.2,.6,1.1,.6,8257520,.7],[.4,1.8,-1.2,.5,.9,.5,8257520,.7]]}),w:3.4,h:3.4,hp:90,sp:3.4,atk:[["charge",12,.9,5],["bite",4,.7,4]],loot:[["gem",1,4],["coin",1,8]],biomes:["beach","cave","desert","forest"],pitch:75,col:4168852},kinggloop:{label:"King Gloop",tier:3,gloop:4.2,m:hh.concat([Ie("body",[0,0,0],[[0,1.04,0,.62,.1,.62,16240198,.3],...[[.26,.26],[-.26,.26],[.26,-.26],[-.26,-.26],[0,.28],[0,-.28]].map(([r,t])=>[r,1.16,t,.1,.18,.1,16240198,.4]),[0,1.08,.32,.12,.1,.03,14693723,.9]])]),w:4,h:4.6,hp:75,sp:5,atk:[["slam",6,.8,4]],wave:8,split:7,loot:[["goo",1,8],["cake",1,1],["coin",1,8]],biomes:["plains","forest","cave"],pitch:70,col:7327850}},up={1:"Small",2:"Medium",3:"Big"},fh=r=>Object.keys(zi).filter(t=>zi[t].tier===r),Ia=class extends Vn{constructor(t,e,i,n,s){super(t,i,n,s);let a=this.def=zi[e];this.kind="mob",this.type=e,this.hostile=!0,this.w=a.w,this.h=a.h,this.hp=this.max=a.hp,this.state="roam",this.st=oi()*2,this.cool=1+oi(),this.a=this.yaw,this.vis=a.tier===3?5:1.6,this.birth=0,this.stuck=0}go(t){this.state=t,this.st=0}get mad(){let t=this.g;return t.mode!=="peaceful"&&t.set.monsters>0&&!t.player.dead}move(t,e,i){let n=this.def,s=this.g;if(this.cold>0&&(i*=.35),n.fly){let a=this.x+Math.sin(e)*i*t+this.kx*t,o=this.z+Math.cos(e)*i*t+this.kz*t;this.kx*=1-Math.min(1,t*4),this.kz*=1-Math.min(1,t*4),s.world.loaded(a,o)&&(this.x=a,this.z=o),i&&(this.yaw+=He(this.yaw,e)*Math.min(1,t*6));let c=s.world.top(this.x,this.z,this.y+3),l=this.dive!==void 0?this.dive:Math.max(c,Math.min(s.player.y,c+14))+n.fly*this.size+Math.sin(this.t*2+this.id)*.4;this.under&&(l=s.player.y+1.4),this.y=Math.max(this.under?this.y-9:c+.5,Lt(this.y,l,Math.min(1,t*(this.dive!==void 0?5:2)))),this.air=!0;return}if(n.gloop){!this.air&&i&&(this.hop=(this.hop??.4)-t)<0&&(this.vy=11,this.hop=.55,this.air=!0,s.snd.play("boing",s.snd.near(this.pd,40)),this.jumped=!0),this.walk(t,Math.sin(e),Math.cos(e),this.air?i*1.3:0),!this.air&&this.jumped&&(this.jumped=!1,s.snd.play("thud",s.snd.near(this.pd,40)*.7),this.pd<18&&s.shake(.08));return}if(this.walk(t,Math.sin(e),Math.cos(e),i),this.blocked&&i){if(this.stuck+=t,n.tier===3&&(this.vy>0&&(this.vy=10.5),s.set.smash!=="off"&&oi()<.5))for(let a=0;a<8;a++)s.cut(Math.floor(this.x+Math.sin(e)*(n.w/2+.6)+(oi()-.5)*n.w),Math.floor(this.y+oi()*n.h),Math.floor(this.z+Math.cos(e)*(n.w/2+.6)+(oi()-.5)*n.w),!0)}else this.stuck=Math.max(0,this.stuck-t*.5);if(n.tier===3&&i&&!this.air){let a=this.foot||0;this.foot=a+i*t/2.2,Math.floor(a)!==Math.floor(this.foot)&&(s.snd.play("thud",s.snd.near(this.pd,40)*.6),this.pd<16&&s.shake(.05))}}update(t){let e=this.g,i=e.player,n=this.def,s=this.size,a=[1,.7,1,1.35][e.set.monsters],o=i.x-this.x,c=i.z-this.z,l=this.pd=Math.max(.01,Math.hypot(o,c)),h=Math.atan2(o,c),u=l-this.w*s/2-i.w/2;if(this.t+=t,this.st+=t,this.birth+=t,this.cold=Math.max(0,(this.cold||0)-t),this.cold&&oi()<t*5&&e.burst(this.x,this.y+this.h*.6,this.z,14219007,1,1),this.cool-=t*(this.cold?.5:1),this.seen=Math.max(0,(this.seen||0)-t),this.state==="dying"){this.st>(n.tier===3?.9:.35)&&this.gone();return}oi()<t*.05&&this.voice();for(let m of e.gloops)if(m!==this&&m.w){let g=this.x-m.x,_=this.z-m.z,b=Math.hypot(g,_),v=(this.w*s+m.w*m.size)*.45;b<v&&b>.01&&(this.x+=g/b*t*2,this.z+=_/b*t*2)}(this.battle&&l>44||this.stuck>4&&l>7)&&(this.stuck=0,(this.battle||this.seen)&&e.replace(this));let f=this.mad&&(this.battle||this.seen>0||l<(n.tier===3?34:20))&&Math.abs(i.y-this.y)<26;if(this.state==="roam"){if(f){this.go("hunt"),this.voice(),n.tier===3&&!this.battle&&e.toast(n.label+" wants to fight!");return}this.st>3&&(this.st=oi(),this.a+=(oi()-.5)*3,this.idle=oi()<.4);let m=this.x+Math.sin(this.a)*(this.w/2+1),g=this.z+Math.cos(this.a)*(this.w/2+1),_=e.world.gen.col(Math.floor(m),Math.floor(g));(_.town||_.h<30)&&(this.a+=2),this.move(t,this.a,this.idle?0:n.sp*.35);return}if(this.state==="hunt"){if(!f)return this.go("roam");let m=n.atk.find(v=>v[0]==="shoot"),g=m&&!n.atk.some(v=>v[0]==="bite"||v[0]==="slam"||v[0]==="swoop")?6:0,_=n.sp*a*Math.sqrt(s),b=h+Math.sin(this.t*1.3+this.id)*(l>6?.35:0);if(g&&l<g?(b=h+Math.PI,_*=.7):g&&l<g+4&&(b=h+Math.PI/2,_*=.6),u<.5&&!n.fly&&(_=0),this.move(t,b,_),(_===0||g)&&(this.yaw+=He(this.yaw,h)*Math.min(1,t*7)),this.cool<0&&this.birth>.8){let v=n.atk.filter(M=>u<M[1]*(M[0]==="shoot"||M[0]==="swoop"?1:Math.sqrt(s))&&(M[0]!=="shoot"||u>2||n.atk.length===1||n.fly)&&(M[0]!=="charge"||u>2));v.length&&(this.act=v[Math.floor(oi()*v.length)],this.go("wind"),this.did=!1,this.ta=h,n.tier===3&&this.voice(1),this.act[0]==="slam"&&e.marker(this.x+Math.sin(h)*this.reach(),this.y,this.z+Math.cos(h)*this.reach(),this.rad(),this.act[2]/a,16730942))}return}let[d,,p,x]=this.act;if(this.state==="wind"){d!=="slam"&&(this.yaw+=He(this.yaw,h)*Math.min(1,t*8),this.ta=h),this.move(t,this.ta,0),this.st>p/a&&(this.go("hit"),this.strike(d,x,u));return}if(this.state==="hit"){let m=.4;d==="charge"?(m=.75,this.move(t,this.ta,n.sp*2.3*a)):d==="swoop"?(m=n.tier===3?1.5:.8,this.dive=i.y+.4*s,this.move(t,this.ta,n.sp*2*a)):this.move(t,this.ta,0),(d==="charge"||d==="swoop")&&!this.did&&u<.7&&this.high(1)&&(this.did=!0,e.hurt(x,this,6+n.tier*2)),this.st>m&&(this.dive=void 0,this.cool=(n.tier===1?1.1:n.tier===2?1.4:1.7)/a+oi()*.8,this.go("hunt"))}}reach(){return this.def.gloop?0:this.w*this.size*.5+this.rad()*.45}rad(){return(this.def.tier===3?4.2:1.9)*this.size}high(t=0){let e=this.g.player;return e.y<this.y+this.h*this.size+t&&e.y+e.h>this.y-t-.4}strike(t,e,i){let n=this.g,s=n.player,a=this.def,o=n.snd.near(this.pd,45);if(t==="bite")n.snd.play("slash",o*.6),i<this.act[1]*Math.sqrt(this.size)+.5&&this.high(.6)&&n.hurt(e,this,5+a.tier);else if(t==="slam"){let c=this.x+Math.sin(this.ta)*this.reach(),l=this.z+Math.cos(this.ta)*this.reach();n.snd.play(a.tier===3?"quake":"thud",o*.8),n.burst(c,this.y+.3,l,12101770,a.tier*7,4+a.tier),this.pd<20&&n.shake(.1*a.tier),Math.hypot(s.x-c,s.z-l)<this.rad()+s.w/2&&Math.abs(s.y-this.y)<2&&n.hurt(e,this,5+a.tier*2),a.wave&&n.wave(c,this.y+.3,l,a.wave*this.size,9,a.col,Math.max(2,e-2))}else if(t==="shoot"){let c=a.volley||1,l=this.y+this.h*this.size*(a.fly?.4:.75),h=Math.max(.3,this.pd/12);for(let u=0;u<c;u++){let f=(u-(c-1)/2)*.16,d=this.ta+f,p=he((s.y+s.h*.5-l)/h,-9,9);n.shots.push({x:this.x+Math.sin(d)*this.w*.6*this.size,y:l,z:this.z+Math.cos(d)*this.w*.6*this.size,vx:Math.sin(d)*12,vy:p,vz:Math.cos(d)*12,s:(a.shotSize||.24)*this.size,c:a.shot,dmg:e,t:3,from:this})}n.snd.tone(a.pitch*2,.18,{to:a.pitch,type:"triangle",v:.12*o,bus:"creatures"})}}voice(t=.7){let e=this.def,i=this.g.snd.near(this.pd||20,36)*t;e.tier===3?this.g.snd.tone(e.pitch*1.5,.7,{to:e.pitch*.7,type:"sawtooth",v:.2*i,bus:"creatures",a:.08}):this.g.snd.tone(e.pitch*(.9+oi()*.3),.2,{to:e.pitch*.7,type:e.tier===1?"square":"sawtooth",v:.07*i,bus:"creatures",a:.02})}hurt(t){if(this.state!=="dying"){if(this.hp-=t,this.flash=1,this.seen=20,this.hp<=0){this.go("dying");return}this.state==="wind"&&t>this.max*(this.def.tier===3?.35:.2)&&(this.go("hunt"),this.cool=.7)}}knock(t,e,i){let n=i/[1,1,1.7,5][this.def.tier];this.kx+=t*n,this.kz+=e*n,this.def.tier<3&&(this.vy=Math.min(7,2+n*.4)),this.flash=1}gone(){this.dead=!0;let t=this.g,e=this.def,i=this.y+this.h*this.size*.5;t.burst(this.x,i,this.z,e.col,14*e.tier,3+e.tier*2),t.burst(this.x,i,this.z,16769643,6*e.tier,4+e.tier*2),t.snd.play("pop"),e.tier===3&&t.snd.play("win",.5);for(let[n,s,a=1]of e.loot)oi()<s&&t.drop(n,a,this.x,i,this.z);if(e.split)for(let n=0;n<e.split;n++){let s=new Rr(t,this.x+(oi()-.5)*3,this.y+1,this.z+(oi()-.5)*3);s.vy=8,s.battle=this.battle,s.keep=this.keep,t.gloops.push(s)}t.killed(this)}draw(t){let e=this.def,i=this.t,n=Math.sin(this.anim*(e.tier===3?1:1.7)),s=this.state==="wind"?Math.min(1,this.st/this.act[2]):0,a=this.state==="hit"?Math.max(0,1-this.st*3):0,o=this.act?.[0],c=o==="shoot"?s*1.4:s*2.6,l={},h=this.size*Math.min(1,.3+this.birth*2),u=this.y;if(this.state==="dying"){let f=Math.min(1,this.st/(e.tier===3?.9:.35));h*=1-f*.8,this.yaw+=.25,u+=f}l.legL=l.legL2=[n*.7],l.legR=l.legR2=[-n*.7],l.armL=[-n*.5-c*(o==="slam"?1:.5)+a*.9,0,.12],l.armR=[n*.5-c+a*1.1,0,-.12],l.head=[s*-.3+a*.3,Math.sin(i*.9+this.id)*.15,0],l.tail=[-s*.5+a*.6,Math.sin(i*3)*.25,0];for(let f=0;f<4;f++){let d=Math.sin(this.anim*2.4+f*1.7);l["k"+f+"L"]=[0,d*.4,Math.max(0,d)*.2],l["k"+f+"R"]=[0,-d*.4,-Math.max(0,d)*.2]}if(e.fly){let f=Math.sin(i*(e.tier===3?4.5:17));l.wL=[0,0,f*.55+.1],l.wR=[0,0,-f*.55-.1],l.xL=[0,0,f*.5],l.xR=[0,0,-f*.5],l.tail=[Math.sin(i*2)*.15,Math.sin(i*1.5)*.2]}if(e.gloop){let f=this.air?1+he(this.vy*.015,-.1,.14):1-s*.3;t.model(e.m,this.x,u,this.z,this.yaw,e.gloop*h*f,{},{c:7327850,c2:4892746})}else t.model(e.m,this.x,u,this.z,this.yaw,h,l,{},this.state==="hit"&&o==="swoop"?.25:o==="charge"&&this.state!=="hunt"?.12:0);this.hp<this.max&&this.state!=="dying"&&this.g.bar(this.x,this.y+this.h*this.size+(e.gloop?1.4:.5),this.z,this.hp/this.max,e.tier)}};var Ot={},O_={pick:["............","..aaaaaa....",".aaaaaaaab..",".......aab..","......s.aab.",".....ss.aab.","....ss..aab.","...ss...aab.","..ss.....a..",".ss.........","ss..........","s..........."],axe:["............","....aaa.....","...aaaaa....","..aaaaass...","..aaaaass...","...aaass....","....ass.....","....ss......","...ss.......","..ss........",".ss.........",".s.........."],shovel:[".........aa.","........aaaa",".......aaaab","........aab.",".......sab..","......ss....",".....ss.....","....ss......","...ss.......","..ss........",".ss.........",".s.........."],sword:["..........aa",".........aab","........aab.",".......aab..","......aab...",".....aab....",".s..aab.....",".ss.ab......","..ssb.......","...ss.......",".ss.ss......","ss.........."],hammer:["...aaaaaaa..","..aaaaaaaab.","..aaaaaaaab.","..aaaaaaaab.","...aaaaaab..",".....ss.....",".....ss.....",".....ss.....",".....ss.....",".....ss.....",".....ss.....",".....ss....."],gem:["............","....aaaa....","..aawwaaaa..",".aawwaaaaab.",".awwaaaaabb.",".aaaaaaaabb.","..aaaaaabb..","...aaaabb...","....aabb....",".....ab.....","............","............"],lump:["............","............","....aaaa....","..aaawaaab..",".aawwaaaabb.",".aawaaaaaab.",".aaaaaaaabb.",".baaaaaabbb.","..bbaaabbb..","....bbbb....","............","............"],bar:["............","............","............","...aaaaaaa..","..awwaaaab..",".aaaaaaabb..",".aaaaaaabb..",".bbbbbbbb...","............","............","............","............"],food:[".....s......",".....s.gg...","...aas.ga...","..aaaaaaaa..",".aawaaaaaab.",".awwaaaaaab.",".awaaaaaaab.",".aaaaaaaaab.","..aaaaaaab..","..aaaaaabb..","...bb.bb....","............"],stick:[".........ss.","........ss..",".......ss...","......ss....",".....ss.....","....ss......","...ss.......","..ss........",".ss.........","............","............","............"],bottle:["............","....ssss....","....wwww....","...waaaaw...","..waaaaaaw..","..waaaaaaw..","..waaaaaaw..","..waaaaaaw..","..waaaaaaw..","..wwwwwwww..","............","............"],boot:["............","...aaaa.....","...awaa.....","...awaa.....","...awaa.....","...aaaa.....","...aaaaaaa..","...aaaaaaaa.","..aaaaaaaaa.","..bbbbbbbbb.","..b..b..b...","............"],shield:["............",".aaaaaaaaaa.",".awwaaaaaab.",".awaasaaaab.",".aaasssaaab.",".aasssssaab.",".aaasssaaab.","..aaasaaab..","..aaaaaabb..","...aaaabb...","....abb.....","............"],drum:["............","..wwwwwwww..",".wwwwwwwwww.",".awwwwwwwwa.",".aawwwwwwaa.",".asaasaasaa.",".aasaasaasa.",".asaasaasaa.",".aasaasaasa.","..aaaaaaaa..","...bbbbbb...","............"],bread:["............","............","...aaaaaa...","..awaawaaa..",".aaaaaaaaab.",".aawaawaaab.",".aaaaaaaaab.","..bbbbbbbb..","............","............","............","............"],gun:["............","............","..........w.",".aaaaaaaaaw.",".awwaaaaaaww",".aaaaaaaaaw.",".abbbbabb.w.","..ss.ss.....","..ss..s.....","..ss........",".sss........","............"],egg:["............",".....aa.....","....aaaa....","...awaaaa...","...waaaab...","..aaaaaaab..","..aaaaaaab..","..aaaaaabb..","...aaaabb...","....bbbb....","............","............"],carrot:[".........g..","........ggg.","......aag...",".....aaaa...","....aawaa...","...aaaaa....","...awaa.....","..aaaa......","..aaa.......",".aaa........",".aa.........","............"]},Ve=(r,t,e,i,n,s={})=>{Ot[r]={id:r,label:t,pix:e,a:i,b:n,stack:64,cat:"Items",...s}};for(let r of Ct)r&&!r.hidden&&(Ot[r.name]={id:r.name,label:r.label,block:r.id,stack:64,cat:r.cat});var Wn={wood:{c:12159570,d:9069111,speed:2.2,dmg:4,dur:60,mat:"oak_planks"},stone:{c:10133672,d:7304573,speed:3.6,dmg:5,dur:130,mat:"cobble"},iron:{c:15002094,d:11121340,speed:6,dmg:7,dur:280,mat:"iron"},gem:{c:6284253,d:3123364,speed:9,dmg:9,dur:700,mat:"gem"},quake:{c:13081599,d:9067765,speed:14,dmg:16,dur:2500,mat:"quake_crystal"}},B_={wood:"Wooden",stone:"Stone",iron:"Iron",gem:"Sky gem",quake:"Quake"};for(let r in Wn)for(let t of["pick","axe","shovel","sword"])Ve(r+"_"+t,B_[r]+" "+{pick:"pickaxe",axe:"axe",shovel:"shovel",sword:"sword"}[t],t,Wn[r].c,Wn[r].d,{stack:1,tool:t,tier:r,dur:Wn[r].dur,dmg:t==="sword"?Wn[r].dmg:Wn[r].dmg*.6,cat:"Tools",desc:{pick:"Best for stone and ore.",axe:"Best for wood.",shovel:"Best for dirt and sand.",sword:"Slash! Hold the Slash button for a mega slash."}[t]});Ve("quake_hammer","Quake hammer","hammer",13081599,9067765,{stack:1,tool:"pick",tier:"quake",dur:3e3,dmg:18,cat:"Tools",wide:!0,desc:"Breaks a 3 by 3 hole in one hit."});var Cr=(r,t,e,i,n,s)=>Ve(r,t,"gun",e,i,{stack:1,cat:"Blasters",desc:n,gun:s});Cr("zap_blaster","Zap blaster",3519464,2060200,"Quick blue zaps. Hold to keep firing.",{rate:5,dmg:4,clip:24,speed:48,c:7332863,s:.13,pitch:900});Cr("scatter_blaster","Scatter blaster",15764018,11031578,"Seven sparks at once. Great up close.",{rate:1.6,dmg:3.2,clip:8,speed:40,n:7,spread:.11,range:20,c:16761404,s:.12,kick:9,pitch:420});Cr("freeze_blaster","Freeze blaster",12577279,6272220,"Turns monsters slow and icy.",{rate:6,dmg:2,clip:40,speed:34,c:14219007,s:.18,slow:3,pitch:1300});Cr("turbo_blaster","Turbo blaster",5753162,3111464,"A stream of tiny green stars.",{rate:13,dmg:2.6,clip:70,speed:52,spread:.025,c:10289018,s:.1,pitch:1050});Cr("rocket_blaster","Rocket blaster",14172988,9382438,"Big BOOM. Never breaks buildings.",{rate:1.1,dmg:20,clip:4,speed:26,boom:5,c:16742972,s:.32,kick:12,pitch:160});Cr("star_blaster","Star blaster",13081599,8013272,"A giant star that goes through everything.",{rate:1.4,dmg:26,clip:6,speed:40,pierce:1,c:14860543,s:.6,kick:8,pitch:300});var fp=["zap_blaster","scatter_blaster","freeze_blaster","turbo_blaster","rocket_blaster","star_blaster"];Ve("stick","Stick","stick",0,0);Ve("coal","Coal","lump",3816773,2237482);Ve("iron","Iron bar","bar",15002094,11121340);Ve("gold","Gold bar","bar",16240198,13081122);Ve("gem","Sky gem","gem",6284253,3123364);Ve("ruby","Ruby","gem",15745387,11018051);Ve("goo","Goo","lump",8379514,4892746);Ve("coin","Coin","lump",16239934,13081122,{desc:"Spend coins at shops."});Ve("quake_crystal","Quakehorn crystal","gem",13081599,9067765,{desc:"Rare! Craft the strongest gear with it."});Ve("beacon_lens","Beacon lens","gem",16771466,15771962,{desc:"A glowing lens from Big Beacon."});var Xn=(r,t,e,i,n,s)=>Ve(r,t,e,i,n,{food:s,cat:"Food",desc:"Fills "+s+" hunger."});Xn("apple","Apple","food",14829373,11021350,4);Xn("berries","Berries","lump",14693723,10231613,2);Xn("bread","Bread","bread",14459221,11038767,6);Xn("carrot","Carrot","carrot",15764018,12608795,3);Xn("egg","Egg","egg",16181970,14075036,1);Xn("milk","Milk","bottle",16777215,14540253,3);Xn("cake","Cake","bread",16233932,13208926,12);Xn("soup","Mushroom soup","bottle",13208926,10118208,8);Xn("pie","Pumpkin pie","bread",15632935,12084250,9);Ve("treat","Pet treat","stick",0,0,{desc:"Give it to a dog, cat or fox to make a friend."});Ve("quake_boots","Quake boots","boot",13081599,9067765,{stack:1,cat:"Tools",wear:!0,desc:"Keep in your bag: jump high, run fast, no fall damage."});Ve("quake_shield","Quake shield","shield",13081599,9067765,{stack:1,cat:"Tools",wear:!0,desc:"Keep in your bag: blocks half of all damage."});Ve("thunder_drum","Thunder drum","drum",14172988,9382438,{stack:1,summon:!0,cat:"Tools",desc:"Use it outside to call Quakehorn!"});Ve("car_kit","Car kit","bar",14172988,9382438,{stack:1,vehicle:"car",cat:"Tools",desc:"Use it on the ground to build a car."});Ve("boat_kit","Boat kit","bar",12159570,9069111,{stack:1,vehicle:"boat",cat:"Tools",desc:"Use it near water to build a boat."});var Ir=[],At=(r,t,e,i=0)=>Ir.push({r,n:t,need:e,st:i});for(let r of["oak","birch","pine"])At(r+"_planks",4,{[r+"_log"]:1});At("stick",4,{oak_planks:2});At("crafting_table",1,{oak_planks:4});At("torch",4,{stick:1,coal:1});At("furnace",1,{cobble:8},1);At("chest",1,{oak_planks:8},1);for(let r of["wood","stone","iron","gem","quake"]){let t=Wn[r].mat;At(r+"_pick",1,{[t]:3,stick:2},1),At(r+"_axe",1,{[t]:3,stick:2},1),At(r+"_shovel",1,{[t]:1,stick:2},1),At(r+"_sword",1,{[t]:2,stick:1},1)}At("zap_blaster",1,{iron:3,coal:2},1);At("scatter_blaster",1,{iron:5,coal:4},1);At("freeze_blaster",1,{iron:4,gem:1},1);At("turbo_blaster",1,{iron:6,gold:2},1);At("rocket_blaster",1,{iron:8,ruby:2},1);At("star_blaster",1,{quake_crystal:2,gem:2},1);At("quake_hammer",1,{quake_crystal:3,iron:4},1);At("quake_boots",1,{quake_crystal:2,gem:2},1);At("quake_shield",1,{quake_crystal:2,iron:4},1);At("thunder_drum",1,{gold:2,oak_planks:6,beacon_lens:1},1);At("iron",1,{iron_ore:1,coal:1},2);At("gold",1,{gold_ore:1,coal:1},2);At("glass",2,{sand:2},2);At("stone",1,{cobble:1},2);At("bricks",2,{clay:1,sand:1},2);At("bread",1,{wheat:3});At("pie",1,{pumpkin:1,egg:1},2);At("cake",1,{wheat:3,egg:1,milk:1},2);At("soup",1,{mushroom:2,carrot:1},2);At("treat",3,{wheat:1,carrot:1});At("stone_bricks",4,{stone:4},1);At("door_oak",1,{oak_planks:4},1);At("door_red",1,{oak_planks:4,paint_red:1},1);At("door_iron",1,{iron:3},1);At("oak_stairs",4,{oak_planks:5},1);At("stone_stairs",4,{stone_bricks:5},1);At("oak_slab",4,{oak_planks:2},1);At("stone_slab",4,{stone_bricks:2},1);At("oak_fence",4,{oak_planks:3},1);At("ladder",4,{stick:5},1);At("bed",1,{oak_planks:3,paint_white:2},1);At("chair",2,{oak_planks:3},1);At("table",1,{oak_planks:4},1);At("sofa",1,{oak_planks:3,paint_red:2},1);At("bookshelf",1,{oak_planks:6},1);At("lantern",2,{torch:1,iron:1},1);At("floor_lamp",1,{torch:1,stick:2},1);At("glow",1,{torch:4,gem:1},1);At("sign",2,{oak_planks:2,stick:1},1);At("pumpkin_lamp",1,{pumpkin:1,torch:1},1);At("hay",1,{wheat:6},1);At("iron_block",1,{iron:6},1);At("gold_block",1,{gold:6},1);At("gem_block",1,{gem:6},1);At("steel",2,{iron:2},1);At("road",8,{cobble:4,coal:1},1);for(let[r,t]of[["red","flower_red"],["yellow","flower_yellow"],["blue","flower_blue"],["pink","flower_pink"]])At("paint_"+r,4,{[t]:1,clay:1});At("paint_white",4,{clay:2});At("car_kit",1,{iron:8,glass:4,coal:4},1);At("boat_kit",1,{oak_planks:12},1);var fu={food:{title:"Food shop",sell:[["bread",1,2],["apple",2,1],["cake",1,5],["treat",2,2],["pie",1,4]]},toys:{title:"Toy shop",sell:[["paint_yellow",16,2],["paint_red",16,2],["paint_blue",16,2],["glow",4,3],["car_kit",1,12],["boat_kit",1,6]]},tools:{title:"Tool shop",sell:[["zap_blaster",1,6],["scatter_blaster",1,14],["rocket_blaster",1,30],["stone_pick",1,3],["stone_sword",1,3],["iron_pick",1,9],["iron_sword",1,9],["torch",8,2],["iron",2,5]]}},du=[["wheat",6,1],["pumpkin",2,1],["oak_log",8,1],["cobble",16,1],["coal",6,1],["gem",1,6],["ruby",1,6],["goo",3,1],["gold",1,4]],dp=["Blocks","Colors","Nature","Furniture","Lights and signs","Tools","Blasters","Food","Items"],hu=(r,t=1)=>`rgb(${Math.min(255,(r>>16&255)*t)|0},${Math.min(255,(r>>8&255)*t)|0},${Math.min(255,(r&255)*t)|0})`,cu={},uu={};function Pa(r){if(uu[r])return uu[r];let t=document.createElement("canvas");return t.width=t.height=16,t.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(Bn[r].data),16,16),0,0),uu[r]=t}function Ki(r){if(cu[r])return cu[r];let t=Ot[r],e=document.createElement("canvas"),i=72;e.width=e.height=i;let n=e.getContext("2d");if(n.imageSmoothingEnabled=!1,!t)return"";if(t.block){let s=Ct[t.block],a=(o,c,l)=>{n.save(),n.setTransform(...c),n.drawImage(Pa(o),0,0),l&&(n.globalCompositeOperation="source-atop",n.fillStyle=`rgba(0,0,0,${l})`,n.fillRect(0,0,16,16)),n.restore()};if(s.shape==="cross"||s.name==="ladder"||/^sign_/.test(s.name))n.drawImage(Pa(s.faces[4]),6,6,60,60);else if(s.shape==="door")n.drawImage(Pa(s.tTop),20,4,32,32),n.drawImage(Pa(s.faces[0]),20,36,32,32);else if(s.shape==="water")n.fillStyle="#3f8fdc",n.fillRect(8,14,56,48),n.fillStyle="#8fd0ff",n.fillRect(14,22,20,4),n.fillRect(34,38,22,4);else{let o=s.name==="bed"?4:0,c=s.name==="torch"?[[.36,0,.36,.64,1.1,.64]]:s.cube?[[0,0,0,1,1,1]]:s.shape==="fence"?[[.1,0,.36,.3,1,.64],[.3,.55,.43,.7,.75,.57],[.3,.2,.43,.7,.4,.57],[.7,0,.36,.9,1,.64]]:s.boxesFn?s.boxesFn(o):s.boxes,l=(u,f,d)=>[36+(u-d)*30,38+(u+d)*15-f*33+2],h=c.map(u=>({o:u,k:u[0]+u[2]+u[1]*1.3})).sort((u,f)=>u.k-f.k);for(let{o:u}of h){let[f,d,p,x,m,g]=u,_=u.t,b=_??s.faces[2],v=_??s.faces[4],M=_??s.faces[0],w=(S,R,A,D,k,I,L,z,X)=>{n.save(),n.setTransform((A[0]-R[0])/L,(A[1]-R[1])/L,(D[0]-R[0])/z,(D[1]-R[1])/z,R[0],R[1]),n.drawImage(Pa(S),k,I,L,z,0,0,L,z),X&&(n.globalCompositeOperation="source-atop",n.fillStyle=`rgba(10,12,40,${X})`,n.fillRect(0,0,L,z)),n.restore()},y=S=>Math.max(1,Math.round(S*16));w(b,l(f,m,p),l(x,m,p),l(f,m,g),f*16|0,p*16|0,y(x-f),y(g-p),0),w(v,l(f,m,g),l(x,m,g),l(f,d,g),f*16|0,(1-m)*16|0,y(x-f),y(m-d),.12),w(M,l(x,m,g),l(x,m,p),l(x,d,g),0,(1-m)*16|0,y(g-p),y(m-d),.3)}}}else{let s={a:hu(t.a),b:hu(t.b),s:"#8a5a33",w:hu(t.a,1.35),g:"#57b04a"};O_[t.pix].forEach((a,o)=>[...a].forEach((c,l)=>{c!=="."&&(n.fillStyle=s[c],n.fillRect(l*6,o*6,6,6))}))}return cu[r]=e.toDataURL()}for(let r of Ir){if(!Ot[r.r])throw new Error("recipe "+r.r);for(let t in r.need)if(!Ot[t])throw new Error("need "+t)}var La={jump:0,back:1,use:2,inv:3,prev:4,next:5,place:6,mine:7,map:8,pause:9,sprint:10,slash:11,up:12,down:13,cam:14,power:15,gas:7,brake:6,horn:11},pu={jump:"Jump, fly up",use:"Use, talk, get in or out",inv:"Bag",prev:"Previous item",next:"Next item",place:"Place",mine:"Mine, hit or fire",map:"Map",pause:"Pause",sprint:"Run",slash:"Slash (hold for mega)",up:"Fly up",down:"Fly down",cam:"Change view",power:"Big or normal size",gas:"Drive",brake:"Brake and reverse",horn:"Horn"},pp={Space:"jump",KeyE:"inv",KeyF:"use",KeyM:"map",Escape:"pause",KeyR:"slash",KeyC:"cam",KeyG:"power",ShiftLeft:"sprint",KeyQ:"down",KeyV:"fly",KeyB:"build",KeyX:"fight",KeyH:"horn",Slash:"command"},mu=["A","B","X","Y","LB","RB","LT","RT","View","Menu","L3","R3","D-up","D-down","D-left","D-right","Home"],G_=["Cross","Circle","Square","Triangle","L1","R1","L2","R2","Share","Options","L3","R3","D-up","D-down","D-left","D-right","PS"],dh=class{constructor(t,e){this.s=t,this.mx=0,this.my=0,this.lx=0,this.ly=0,this.kb=new Set,this.tb=new Map,this.pb=new Set,this.hits=new Set,this.rel=new Set,this.stick=null,this.mode="touch",this.pad=null,this.root=e,this.wheel=0,this.active=!1,this.navRepeat=0,this.pull=0,this.touchy=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0,this.mode=this.touchy?"touch":"keys",addEventListener("keydown",n=>{if(n.target.matches?.("input[type=text],textarea")||((n.code==="Tab"||this.active&&(n.code==="Space"||n.code.startsWith("Arrow")))&&n.preventDefault(),n.repeat))return;this.set("keys");let s=pp[n.code];s&&(this.kb.add(s),this.hits.add(s)),this.kb.add(n.code),/^Digit[1-9]$/.test(n.code)&&(this.slot=+n.code[5]-1),this.menuKey?.(n.code)&&n.preventDefault()}),addEventListener("keyup",n=>{let s=pp[n.code];s&&(this.kb.delete(s),this.rel.add(s)),this.kb.delete(n.code)});let i=this.cv=e.querySelector("#view");i.addEventListener("mousedown",n=>{if(!this.active||this.mode==="touch"&&this.touchId!==void 0||n.pointerType==="touch")return;if(document.pointerLockElement!==i){try{i.requestPointerLock()?.catch?.(()=>{})}catch{}this.dragM=!0}let s=n.button===0?"mine":n.button===2?"place":"use";(document.pointerLockElement===i||!i.requestPointerLock||this.noLock)&&(this.kb.add(s),this.hits.add(s))}),addEventListener("mouseup",n=>{this.dragM=!1;for(let s of["mine","place"])this.kb.delete(s)&&this.rel.add(s)}),document.addEventListener("pointerlockerror",()=>{this.noLock=!0}),addEventListener("mousemove",n=>{this.active&&(document.pointerLockElement===i||this.dragM&&this.noLock)&&(this.lx-=n.movementX*.0024*this.s.sens,this.ly-=n.movementY*.0024*this.s.sens,n.movementX&&this.set("keys"))}),addEventListener("wheel",n=>{this.active&&(this.wheel+=Math.sign(n.deltaY))},{passive:!0}),addEventListener("contextmenu",n=>n.preventDefault());for(let n of["gesturestart","gesturechange","dblclick"])document.addEventListener(n,s=>s.preventDefault(),{passive:!1});document.addEventListener("touchmove",n=>{n.target.closest?.(".scroll,.tabs,input")||n.preventDefault()},{passive:!1}),addEventListener("gamepadconnected",n=>{this.pad=n.gamepad.index,this.set("pad"),this.onPad?.(!0,n.gamepad)}),addEventListener("gamepaddisconnected",n=>{this.pad===n.gamepad.index&&(this.pad=null,this.pb.clear(),this.axes=null,this.set(this.touchy?"touch":"keys"),this.onPad?.(!1,n.gamepad))}),addEventListener("blur",()=>this.reset()),this.bindTouch()}set(t){this.mode!==t&&(this.mode=t,this.onMode?.(t))}reset(){this.kb.clear(),this.pb.clear(),this.tb.clear(),this.hits.clear(),this.rel.clear(),this.stick=null,this.looks?.clear(),this.lx=this.ly=this.mx=this.my=0,this.dragM=!1,this.knob?.(null),this.root.querySelectorAll(".tb.on").forEach(t=>t.classList.remove("on"))}bindTouch(){let t=this.looks=new Map,e=this.root.querySelector("#stick"),i=e.firstElementChild,n=this.root.querySelector("#touchzone");this.knob=o=>{o?(i.style.transform=`translate(${o.dx}px,${o.dy}px)`,e.classList.add("on")):(e.style.transform="",i.style.transform="",e.classList.remove("on"))},n.addEventListener("pointerdown",o=>{if(o.pointerType==="mouse"){this.cv.dispatchEvent(new MouseEvent("mousedown",{button:o.button}));return}o.preventDefault(),this.set("touch");let c=this.s.left?o.clientX>innerWidth*.58:o.clientX<innerWidth*.42;if(n.setPointerCapture?.(o.pointerId),c&&!this.stick){this.stick={id:o.pointerId,x:o.clientX,y:o.clientY,dx:0,dy:0};let l=e.getBoundingClientRect();e.style.transform=`translate(${o.clientX-l.left-l.width/2}px,${o.clientY-l.top-l.height/2}px)`,this.knob(this.stick)}else t.set(o.pointerId,{x:o.clientX,y:o.clientY,t:performance.now(),m:0})});let s=o=>{if(this.stick?.id===o.pointerId){let u=this.stick,f=58,d=o.clientX-u.x,p=o.clientY-u.y,x=Math.hypot(d,p);x>f&&(d*=f/x,p*=f/x),u.dx=d,u.dy=p,this.knob(u);return}let c=t.get(o.pointerId);if(!c)return;let l=o.clientX-c.x,h=o.clientY-c.y;c.x=o.clientX,c.y=o.clientY,c.m+=Math.abs(l)+Math.abs(h),!(c.btn&&c.m<14)&&(this.lx-=l*.0062*this.s.sens,this.ly-=h*.0062*this.s.sens)},a=o=>{this.stick?.id===o.pointerId&&(this.stick=null,this.knob(null));let c=t.get(o.pointerId);c&&(t.delete(o.pointerId),!c.btn&&c.m<9&&performance.now()-c.t<260&&o.type==="pointerup"&&this.hits.add("tap"));let l=this.tb.get(o.pointerId);l&&(this.tb.delete(o.pointerId),this.rel.add(l.a),l.el.classList.remove("on"))};addEventListener("pointermove",s);for(let o of["pointerup","pointercancel"])addEventListener(o,a);this.root.querySelectorAll(".tb").forEach(o=>{o.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),c.pointerType!=="mouse"&&this.set("touch");try{o.setPointerCapture(c.pointerId)}catch{}let l=o.dataset.a;this.tb.set(c.pointerId,{a:l,el:o}),this.hits.add(l),o.classList.add("on"),t.set(c.pointerId,{x:c.clientX,y:c.clientY,m:0,btn:!0})})})}down(t){if(this.kb.has(t)||this.pb.has(t))return!0;for(let e of this.tb.values())if(e.a===t)return!0;return!1}hit(t){return this.hits.delete(t)}released(t){return this.rel.delete(t)}poll(t,e,i){this.driving=i;let n=0,s=0,a=this.kb;(a.has("KeyW")||a.has("ArrowUp"))&&(s+=1),(a.has("KeyS")||a.has("ArrowDown"))&&(s-=1),(a.has("KeyA")||a.has("ArrowLeft"))&&(n-=1),(a.has("KeyD")||a.has("ArrowRight"))&&(n+=1);let o=Math.hypot(n,s);o>1&&(n/=o,s/=o),this.stick&&(n=this.stick.dx/58,s=-this.stick.dy/58),this.pull=0;let c=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[],l=c.find(h=>h.index===this.pad)||c[0];if(l){this.pad!==l.index&&(this.pad=l.index,this.onPad?.(!0,l));let h=(_,b)=>{let v=Math.hypot(_,b),M=this.s.dead;if(v<M)return[0,0];let w=Math.min(1,(v-M)/(1-M))/v;return[_*w,b*w]},[u,f]=h(l.axes[0]||0,l.axes[1]||0),[d,p]=h(l.axes[2]||0,l.axes[3]||0),x=_=>{let b=l.buttons[_];return!!b&&(b.pressed||b.value>.35)},m=new Set;if(l.buttons.forEach((_,b)=>{x(b)&&m.add(b)}),(m.size||u||f||d||p)&&this.set("pad"),this.capture&&m.size){let _=this.capture;this.capture=null,_([...m][0]),this.rawPrev=m,this.pb.clear();return}let g=this.rawPrev||new Set;if(this.rawPrev=m,e){if(this.pb.clear(),this.mode==="pad"){let _=m.has(12)||f<-.6?"up":m.has(13)||f>.6?"down":m.has(14)||u<-.6?"left":m.has(15)||u>.6?"right":null;this.navRepeat-=t,(_!==this.navDir||this.navRepeat<0)&&(_&&e.nav(_),this.navRepeat=_!==this.navDir?.38:.11,this.navDir=_),p&&e.scroll(p*t*900);let b=this.s.pad;for(let v of m)g.has(v)||(v===0?e.ok():v===1||v===b.inv||v===b.pause?e.back():v===4?e.tab(-1):v===5&&e.tab(1))}}else{let _=this.s.pad,b=new Set;for(let M in _)(i?["mine","place","slash"].includes(M):["gas","brake","horn"].includes(M))||(m.has(_[M])?(b.add(M),g.has(_[M])||this.hits.add(M)):this.pb.has(M)&&this.rel.add(M));this.pb=b,Math.hypot(u,f)>Math.hypot(n,s)&&(n=u,s=-f);let v=M=>M*(.45+.55*Math.abs(M));this.lx-=v(d)*t*3.1*this.s.padSens,this.ly-=v(p)*t*2.3*this.s.padSens}}this.mx=he(n,-1,1),this.my=he(s,-1,1)}label(t){if(this.mode==="pad"){let e=[...navigator.getGamepads?.()||[]].find(Boolean)?.id||"";return(/054c|dual|playstation|wireless controller/i.test(e)?G_:mu)[this.s.pad[t]]||""}return this.mode==="keys"&&{mine:"Click",place:"Right click",jump:"Space",use:"F",inv:"E",map:"M",slash:"R",power:"G",cam:"C",down:"Q",fight:"X"}[t]||""}};var Vs=class{constructor(t){this.g=t,this.x=0,this.y=60,this.z=0,this.vx=this.vy=this.vz=0,this.yaw=Math.PI,this.pitch=-.08,this.scale=1,this.want=1,this.w=.6,this.h=1.8,this.hp=20,this.food=20,this.air=10,this.fly=!1,this.ground=!1,this.fallFrom=null,this.vehicle=null,this.swing=0,this.anim=0,this.px=this.pz=0,this.inv=Array(36).fill(null),this.slot=0,this.dead=!1,this.hurtT=0,this.lastJump=-9,this.regen=0,this.hungerT=0,this.bob=0}get held(){return this.inv[this.slot]}get eye(){return this.h*.9}grow(t){this.want=t,this.g.snd.play(t>this.scale?"grow":"shrink")}resize(t){if(this.scale===this.want)return;let e=Math.abs(this.want-this.scale)<.03?this.want:Lt(this.scale,this.want,Math.min(1,t*4)),i=this.g.world;this.scale=e,this.w=.6*e,this.h=1.8*e;let n=0;for(;this.box()&&n++<96;)this.y+=.5}box(){let t=this.w/2-.01;return this.g.world.hits(this.x-t,this.y+.01,this.z-t,this.x+t,this.y+this.h-.01,this.z+t)}has(t){return this.inv.some(e=>e&&e.id===t)}count(t){let e=0;for(let i of this.inv)i&&i.id===t&&(e+=i.n);return e}take(t,e){for(let i=35;i>=0&&e>0;i--){let n=this.inv[i];if(n&&n.id===t){let s=Math.min(e,n.n);n.n-=s,e-=s,n.n||(this.inv[i]=null)}}}update(t,e){let i=this.g,n=i.world,s=this.scale;if(this.resize(t),this.yaw+=e.lx,this.pitch=he(this.pitch+e.ly*(i.set.invert?-1:1),-1.5,1.5),e.lx=e.ly=0,this.swing=Math.max(0,this.swing-t*3.6),this.hurtT=Math.max(0,this.hurtT-t),this.vehicle||this.dead)return;let a=n.id(Math.floor(this.x),Math.floor(this.y+.1),Math.floor(this.z)),o=n.id(Math.floor(this.x),Math.floor(this.y+this.h*.5),Math.floor(this.z)),c=o===ue.water||a===ue.water&&s<2,l=Ct[a]?.climb||Ct[n.id(Math.floor(this.x),Math.floor(this.y+1),Math.floor(this.z))]?.climb;this.under=n.id(Math.floor(this.x),Math.floor(this.y+this.eye),Math.floor(this.z))===ue.water;let h=Math.sin(this.yaw),u=Math.cos(this.yaw),f=Math.hypot(e.mx,e.my),d=this.has("quake_boots")?1.3:1,p=e.down("sprint")||e.stick&&f>.93,x=(this.fly?p?22:12:c?3.4:p?6.8:4.6)*s**.75*d;i.mode==="survival"&&this.food<=3&&p&&(x*=.7);let m=(h*e.my-u*e.mx)*x,g=(u*e.my+h*e.mx)*x,_=Math.min(1,t*(this.fly?7:this.ground?13:5));if(this.vx=Lt(this.vx,m,_),this.vz=Lt(this.vz,g,_),e.hit("jump")){let k=i.clock;i.mode==="creative"&&k-this.lastJump<.32?(this.fly=!this.fly,this.vy=0,this.lastJump=-9,i.stat("fly")):this.lastJump=k}e.hit("fly")&&i.mode==="creative"&&(this.fly=!this.fly,i.stat("fly"));let b=e.down("jump"),v=e.down("up"),M=e.down("down");this.fly&&i.mode!=="creative"&&(this.fly=!1),v&&!this.fly&&i.mode==="creative"&&(this.fly=!0,i.stat("fly")),this.fly?this.vy=Lt(this.vy,(b||v?10:M?-10:0)*s**.6,Math.min(1,t*8)):c?(this.vy=Lt(this.vy,b?4.2:-1.6,Math.min(1,t*5)),this.fallFrom=null):l?(this.vy=b||e.my>.3?3.6:M||e.my<-.3?-3:-.4,this.fallFrom=null):(this.vy=Math.max(-42,this.vy-26*s**.4*t),b&&this.ground&&(this.vy=8.6*s**.62*(d>1?1.32:1),this.ground=!1,i.snd.play("jump",.8)));let w=this.y,y=this.x,S=this.z,R=n.move(this,(this.vx+this.px)*t,this.vy*t,(this.vz+this.pz)*t,this.fly?0:.6*s);this.px*=1-Math.min(1,t*6),this.pz*=1-Math.min(1,t*6),R.head&&this.vy>0&&(this.vy=0);let A=this.ground;if(this.ground=R.ground,R.ground){if(!A&&this.fallFrom!==null){let k=this.fallFrom-this.y;k>2&&i.snd.play("land",Math.min(1,k/8)),s>3&&(i.snd.play("thud",.5),i.shake(.1)),k>4.5&&i.mode==="survival"&&s<2&&d===1&&i.hurt(Math.floor(k-3.5),null)}this.fallFrom=null,this.vy=0,this.fly&&M&&(this.fly=!1)}else!this.fly&&!c&&!l?this.fallFrom=Math.max(this.fallFrom??this.y,this.y):this.fallFrom=null;if((R.x||R.z)&&(this.ground||c)&&f>.35&&!this.fly&&(i.set.autoJump||c)){let k=Math.sign(m)*(R.x?.35:0)*s,I=Math.sign(g)*(R.z?.35:0)*s,L=this.w/2-.02;n.hits(this.x+k-L,this.y+1.05*s,this.z+I-L,this.x+k+L,this.y+1.05*s+this.h,this.z+I+L)||(this.vy=7.9*s**.62,this.ground=!1)}let D=Math.hypot(this.x-y,this.z-S);if(this.moving=D/t>.5,this.ground&&this.moving){let k=this.anim;this.anim+=D*2.3/s,Math.floor(k/Math.PI)!==Math.floor(this.anim/Math.PI)&&(i.snd.play(s>3?"thud":"step",s>3?.45:1),s>3&&i.shake(.05))}this.bob=Lt(this.bob,this.ground&&this.moving?1:0,Math.min(1,t*8)),i.stat("walk",D),c&&!this.wasWet&&w-this.y>.02&&i.snd.play("splash"),this.wasWet=c,this.y<-5&&(this.y=n.top(this.x,this.z)+1,this.vy=0),i.mode==="survival"?(this.hungerT+=t*(p&&f>.5?1.7:1),this.hungerT>26&&(this.hungerT=0,this.food=Math.max(0,this.food-1)),this.regen+=t,this.regen>3.2&&(this.regen=0,this.food>12&&this.hp<20?this.hp++:this.food===0&&this.hp>4&&i.hurt(1,null)),this.under?(this.air-=t,this.air<0&&(this.air=1.4,i.hurt(1,null))):this.air=Math.min(10,this.air+t*5)):(this.hp=20,this.food=Math.max(this.food,12),this.air=10)}};var ph=class{constructor(t){this.s=t,this.ctx=null,this.next=0,this.bar=0}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let e=this.ctx;this.lim=e.createDynamicsCompressor(),this.lim.threshold.value=-16,this.lim.ratio.value=14,this.lim.attack.value=.004,this.lim.release.value=.2;let i=e.createGain();i.gain.value=.75,this.lim.connect(i),i.connect(e.destination),this.bus={};for(let u of["music","creatures","world"])this.bus[u]=e.createGain(),this.bus[u].connect(this.lim);let n=e.createBuffer(1,e.sampleRate,e.sampleRate),s=n.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;this.noise=n;let a=e.createDelay(1);a.delayTime.value=.33;let o=e.createGain();o.gain.value=.3,a.connect(o),o.connect(a),a.connect(this.bus.music),this.echo=a,this.volumes(),this.eng=e.createOscillator(),this.eng.type="sawtooth",this.eng.frequency.value=50;let c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=420,this.engG=e.createGain(),this.engG.gain.value=0,this.eng.connect(c),c.connect(this.engG),this.engG.connect(this.bus.world),this.eng.start(),this.rainG=e.createGain(),this.rainG.gain.value=0;let l=e.createBufferSource();l.buffer=n,l.loop=!0;let h=e.createBiquadFilter();h.type="highpass",h.frequency.value=2400,l.connect(h),h.connect(this.rainG),this.rainG.connect(this.bus.world),l.start()}volumes(){if(!this.ctx)return;let t=this.s;this.bus.music.gain.value=t.volMusic*.55,this.bus.creatures.gain.value=t.volCreatures,this.bus.world.gain.value=t.volWorld}suspend(){this.ctx?.suspend?.().catch(()=>{})}tone(t,e,{type:i="sine",to:n=t,v:s=.2,bus:a="world",at:o=0,a:c=.005,echo:l=!1}={}){let h=this.ctx;if(!h||h.state!=="running"||s<.003)return;let u=h.currentTime+o,f=h.createOscillator(),d=h.createGain();f.type=i,f.frequency.setValueAtTime(t,u),f.frequency.exponentialRampToValueAtTime(Math.max(20,n),u+e),d.gain.setValueAtTime(0,u),d.gain.linearRampToValueAtTime(s,u+c),d.gain.exponentialRampToValueAtTime(8e-4,u+e),f.connect(d),d.connect(this.bus[a]),l&&d.connect(this.echo),f.start(u),f.stop(u+e+.05)}hiss(t,{f:e=1e3,to:i=e,q:n=1,v:s=.2,bus:a="world",type:o="bandpass",at:c=0,a:l=.004}={}){let h=this.ctx;if(!h||h.state!=="running"||s<.003)return;let u=h.currentTime+c,f=h.createBufferSource(),d=h.createBiquadFilter(),p=h.createGain();f.buffer=this.noise,f.loop=!0,d.type=o,d.Q.value=n,d.frequency.setValueAtTime(e,u),d.frequency.exponentialRampToValueAtTime(Math.max(30,i),u+t),p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(s,u+l),p.gain.exponentialRampToValueAtTime(8e-4,u+t),f.connect(d),d.connect(p),p.connect(this.bus[a]),f.start(u,Math.random()),f.stop(u+t+.05)}near(t,e=40){return Math.max(0,1-t/e)**1.5}play(t,e=1){let i=.92+Math.random()*.16;switch(t){case"step":this.hiss(.07,{f:500*i,v:.06*e});break;case"dig":this.hiss(.08,{f:900*i,v:.12*e});break;case"break":this.hiss(.16,{f:1100*i,to:300,v:.3*e}),this.tone(190*i,.1,{to:70,v:.2*e});break;case"place":this.tone(260*i,.09,{to:150,type:"triangle",v:.3*e}),this.hiss(.05,{f:700,v:.15*e});break;case"jump":this.tone(280,.13,{to:460,v:.08*e});break;case"land":this.hiss(.12,{f:260,v:.2*e});break;case"splash":this.hiss(.4,{f:1600,to:400,v:.22*e});break;case"pop":this.tone(560*i,.09,{to:1020,v:.16*e});break;case"click":this.tone(700,.05,{type:"triangle",v:.1*e});break;case"door":this.tone(150,.12,{to:210,type:"triangle",v:.22*e}),this.hiss(.09,{f:700,v:.12*e});break;case"slash":this.hiss(.22,{f:700,to:3600,q:1.4,v:.28*e});break;case"boom":this.tone(110,.7,{to:30,v:.7*e}),this.hiss(.6,{f:700,to:80,v:.5*e,type:"lowpass"});break;case"reload":this.tone(420,.06,{type:"triangle",v:.12*e}),this.tone(630,.08,{type:"triangle",v:.12*e,at:.09});break;case"mega":this.hiss(.6,{f:300,to:4200,q:1.2,v:.4*e}),this.tone(220,.5,{to:880,type:"triangle",v:.2*e});break;case"hit":this.tone(170,.13,{to:60,type:"square",v:.14*e});break;case"hurt":this.tone(330,.2,{to:160,type:"triangle",v:.28*e});break;case"eat":for(let n=0;n<3;n++)this.hiss(.07,{f:1300,v:.16*e,at:n*.12});break;case"honk":this.tone(392,.35,{type:"square",v:.09*e,a:.02}),this.tone(494,.35,{type:"square",v:.08*e,a:.02});break;case"crash":this.hiss(.3,{f:800,to:150,v:.3*e}),this.tone(90,.25,{to:45,v:.3*e});break;case"grow":[262,330,392,523,659].forEach((n,s)=>this.tone(n,.3,{type:"triangle",v:.15*e,at:s*.08}));break;case"shrink":[659,523,392,330,262].forEach((n,s)=>this.tone(n,.22,{type:"triangle",v:.13*e,at:s*.06}));break;case"win":[523,659,784,1047].forEach((n,s)=>{this.tone(n,.42,{type:"triangle",v:.17*e,at:s*.11,echo:!0})});break;case"craft":[392,523,659].forEach((n,s)=>this.tone(n,.16,{type:"triangle",v:.15*e,at:s*.06}));break;case"no":this.tone(200,.16,{to:150,type:"triangle",v:.16*e});break;case"thud":this.tone(70*i,.38,{to:30,v:.75*e,bus:"creatures"}),this.hiss(.22,{f:160,v:.3*e,bus:"creatures",type:"lowpass"});break;case"bell":for(let[n,s]of[[1,1],[2.02,.5],[2.76,.35],[5.4,.12]])this.tone(110*n,2.6/n**.4,{v:.42*s*e,bus:"creatures",a:.02});break;case"creak":this.tone(95,.6,{to:150,type:"sawtooth",v:.07*e,bus:"creatures",a:.1});break;case"roar":this.tone(120,1.3,{to:52,type:"sawtooth",v:.24*e,bus:"creatures",a:.16}),this.tone(183,1.2,{to:70,type:"triangle",v:.3*e,bus:"creatures",a:.16}),this.hiss(1.2,{f:500,to:160,v:.25*e,bus:"creatures",a:.18});break;case"quake":this.tone(55,1.1,{to:24,v:.8*e,bus:"creatures"}),this.hiss(.9,{f:350,to:70,v:.5*e,bus:"creatures",type:"lowpass"});break;case"boing":this.tone(180,.2,{to:420,v:.15*e,bus:"creatures"});break;case"thunder":this.hiss(1.8,{f:200,to:50,v:.3*e,type:"lowpass",a:.05});break}}animal(t,e){this.tone(t,.22,{to:t*.8,type:t>400?"triangle":"sawtooth",v:.09*e,bus:"creatures",a:.03})}engine(t,e){if(!this.ctx)return;let i=this.ctx.currentTime;this.engG.gain.setTargetAtTime(t?.05+Math.min(.06,e*.004):0,i,.08),this.eng.frequency.setTargetAtTime(42+e*5,i,.06)}rain(t){this.ctx&&this.rainG.gain.setTargetAtTime(t*.09,this.ctx.currentTime,.8)}music(t,e){let i=this.ctx;if(!i||i.state!=="running"||this.s.volMusic<=0||(this.next<i.currentTime&&(this.next=i.currentTime+.1),this.next>i.currentTime+.7))return;let n=e?.42:t?.72:.54,s=this.next-i.currentTime,a=[[0,4,7],[7,11,14],[9,12,16],[5,9,12],[0,4,7],[4,7,11],[5,9,12],[7,11,14]],o=[[9,12,16],[5,9,12],[0,4,7],[7,11,14]],c=[[9,12,16],[9,12,16],[5,9,12],[4,8,11]],l=e?c:t?o:a,h=l[this.bar%l.length],u=261.63*(Math.floor(this.bar/32)%2?1.1225:1),f=d=>u*2**(d/12);if(this.bar%64<46||e){this.tone(f(h[0]-24),n*3.6,{type:"triangle",v:.16,bus:"music",at:s,a:.03});for(let p of h)this.tone(f(p-12),n*4.2,{v:.055,bus:"music",at:s,a:n*.8});let d=[0,2,4,7,9,12,14,16];this.mel??=3;for(let p=0;p<4;p++){if(Math.random()<(t?.4:.66)){this.mel=Math.max(0,Math.min(7,this.mel+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)]));let x=d[this.mel];p===0&&(x=h.reduce((m,g)=>Math.abs(g-x)<Math.abs(m-x)?g:m)),this.tone(f(x),n*1.5,{type:"triangle",v:.1,bus:"music",at:s+p*n,a:.012,echo:!0})}e&&this.tone(p%2?80:62,.16,{to:38,v:.32,bus:"music",at:s+p*n})}}this.bar++,this.next+=n*4}};var mh=class{constructor(t){this.u={top:{value:new qt},hor:Ke.uFog,sun:{value:new F(0,1,0)},night:{value:0},t:Ke.uTime,dull:{value:0},pos:{value:new Vt}};let e=new Ge({uniforms:this.u,side:ri,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*50.,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 top,hor,sun;uniform float night,t,dull;uniform vec2 pos;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.75,y),.7));vec3 s=normalize(sun),r=normalize(cross(s,vec3(0,0,1))),q=cross(r,s);vec2 k=vec2(dot(v,r),dot(v,q));float fr=dot(v,s);
if(fr>0.){float b=max(abs(k.x),abs(k.y));c+=vec3(1.,.75,.35)*.35*smoothstep(.5,.0,length(k))*(1.-night)*(1.-dull);if(b<.06)c=mix(vec3(1.,.95,.7),vec3(1.,.85,.35),step(.045,b));}
if(fr<0.){float b=max(abs(k.x),abs(k.y));if(b<.05){c=vec3(.9,.94,1.);if(h(floor(k*90.))>.72)c*=.82;}}
if(night>.05&&v.y>0.){vec2 g=vec2(atan(v.x,v.z)*38.,v.y*52.);vec2 i=floor(g);if(h(i)>.965&&length(fract(g)-.5)<.17)c+=vec3(.9,.92,1.)*night*(.55+.45*sin(t*2.+h(i+3.)*20.))*(1.-dull);}
if(v.y>.03){vec2 p=v.xz/v.y*7.+pos*.03+vec2(t*.05,0.);vec2 i=floor(p*1.4)/1.4;float a=n(i*.55)*.65+n(i*1.3)*.35;a=step(.62-dull*.3,a);c=mix(c,mix(vec3(1.),hor,.25)*mix(1.,.3,night)*mix(1.,.72,dull),a*.82*smoothstep(.03,.16,v.y));}
gl_FragColor=vec4(c,1.);}`});this.mesh=new Ne(new Rs(1,3),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10,t.add(this.mesh);let i=700,n=new Float32Array(i*6),s=new Float32Array(i*2);for(let o=0;o<i;o++){let c=Math.random()*30-15,l=Math.random()*20,h=Math.random()*30-15;n.set([c,l,h,c,l,h],o*6),s[o*2+1]=1}let a=new qe;a.setAttribute("position",new si(n,3)),a.setAttribute("e",new si(s,1)),this.ru={t:Ke.uTime,c:{value:new F},a:{value:0},snow:{value:0}},this.rain=new jn(a,new Ge({uniforms:this.ru,transparent:!0,depthWrite:!1,vertexShader:"attribute float e;uniform float t,snow;uniform vec3 c;varying float k;void main(){vec3 p=position;p.y=mod(p.y-t*mix(22.,3.,snow)-c.y,20.)-10.+c.y;p.x=mod(p.x-c.x+sin(t+p.y)*snow*.6,30.)-15.+c.x;p.z=mod(p.z-c.z,30.)-15.+c.z;p.y+=e*mix(.75,.09,snow);p.x+=e*snow*.06;k=e;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float a,snow;void main(){gl_FragColor=mix(vec4(.72,.86,1.,.5*a),vec4(1.,1.,1.,a),snow);}"})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=5,t.add(this.rain)}update(t,e,i,n,s){let a=t<.62?Math.PI*t/.62:Math.PI*(1+(t-.62)/.38),o=Math.sin(a),c=$i(-.12,.22,o),l=$i(.38,.04,Math.abs(o))*(1-e*.7);this.el=o,this.u.sun.value.set(Math.cos(a),o,.25),this.u.night.value=1-$i(-.15,.1,o),this.u.dull.value=e;let h=(p,x,m)=>[0,1,2].map(g=>Lt(x[g],m[g],c)),u=h(0,[.03,.05,.17],[.22,.55,.93]),f=h(0,[.1,.14,.32],[.72,.88,.98]),d=[1,.56,.34];for(let p=0;p<3;p++){f[p]=Lt(f[p],d[p],l*.62),u[p]=Lt(u[p],[.42,.33,.62][p],l*.35);let x=[.55,.6,.67][p]*(.25+.75*c);f[p]=Lt(f[p],x,e*.75),u[p]=Lt(u[p],x*.8,e*.75)}return this.u.top.value.setRGB(...u),Ke.uFog.value.setRGB(...s?[.1,.32,.6]:f),Ke.uDay.value=Lt(.3,1,c)*(1-e*.22),Ke.uTint.value.setRGB(Lt(.62,1,c),Lt(.74,1-l*.12,c),Lt(1.15,1-l*.28,c)),Ke.uAmb.value=.19,this.u.pos.value.set(n.x,n.z),this.rain.visible=e>.05,this.ru.a.value=e,this.ru.snow.value=i?1:0,this.ru.c.value.copy(n),o}};var Ws={block:["First block","Place a block"],mine:["Digger","Mine 20 blocks"],builder:["Builder","Place 200 blocks"],house:["Instant house","Place a whole building"],drive:["Beep beep","Drive a car"],racer:["Road trip","Drive for 1,000 blocks"],sail:["Captain","Sail a boat"],fly:["Up, up and away","Fly in Creative"],big:["So big!","Become a giant"],bigit:["Big that!","Make something else huge"],slash:["Slash slash!","Do a mega slash"],beacon:["Bright light","Meet Big Beacon"],quakehorn:["The ground shook","Meet Quakehorn"],beatb:["Lights out","Beat Big Beacon"],beatq:["Quake breaker","Beat Quakehorn"],friend:["Hello there","Talk to someone in town"],pet:["Best friend","Make a pet"],helper:["Helping hand","Finish a favor for someone"],trade:["Shopkeeper","Buy or sell something"],town:["Explorer","Find a second town"],wild:["Secret finder","Find a wild place"],deep:["Deep down","Go far under the ground"],high:["Top of the world","Stand on a high mountain"],hunter:["Monster hunter","Beat 10 monsters"],champion:["Champion","Beat 100 monsters"],bigone:["Giant slayer","Beat a big monster"],wave5:["Unstoppable","Finish battle wave 5"],wave10:["Hero of the planet","Finish all 10 battle waves"],craft:["Maker","Craft something"],night:["Night owl","Stay up until morning"]},gh=class{constructor(t,e){this.g=t,this.el=e,this.i=-1,e.querySelector("button").addEventListener("click",()=>this.stop())}start(){this.i=0,this.v=0,this.enter()}stop(){this.i=-1,this.el.hidden=!0,this.g.setting("tutDone",!0)}steps(){let t=(i,n,s)=>{let a=this.g.inp.mode;return a==="touch"?i:a==="pad"?n:s},e=i=>this.g.inp.label(i);return[["walk",5,t("Slide the circle with your thumb to walk","Push the left stick to walk","Press W A S D to walk")],["look",2.4,t("Drag on the other side to look around","Move the right stick to look around","Move the mouse to look around")],["jump",1,t("Tap the up arrow to jump",`Press ${e("jump")} to jump`,"Press Space to jump")],["place",3,t("Tap the block button to place 3 blocks",`Press ${e("place")} to place 3 blocks`,"Right click to place 3 blocks")],["mine",3,t("Tap the pickaxe to break 3 blocks",`Press ${e("mine")} to break 3 blocks`,"Click to break 3 blocks")],["enter",1,t("Walk to the red race car and tap the hand",`Walk to the red race car and press ${e("use")}`,"Walk to the red race car and press F")],["drove",30,t("Hold Gas and steer with the circle!",`Hold ${e("gas")} and steer with the left stick!`,"Press W to go, A and D to steer!")]]}enter(){let t=this.steps()[this.i];if(!t){this.stop(),this.g.toast("Now go and explore. The whole planet is yours!","You did it!"),this.g.snd.play("win");return}t[0]==="enter"&&this.g.tutorialCar(),this.v=0,this.draw()}draw(){if(this.i<0)return;let t=this.steps()[this.i];this.el.hidden=!1,this.el.querySelector("span").textContent=t[2],this.el.querySelector("i").style.width=Math.min(100,this.v/t[1]*100)+"%"}on(t,e=1){if(this.i<0)return;let i=this.steps()[this.i];i[0]===t&&(this.v+=e,this.v>=i[1]?(this.g.snd.play("pop"),this.i++,this.enter()):this.draw())}};var fe=r=>String(r).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),di=(r,t=document)=>t.querySelector(r),H_={J:["..#","..#","..#","#.#","###"],A:["###","#.#","###","#.#","#.#"],C:["###","#..","#..","#..","###"],E:["###","#..","##.","#..","###"],R:["##.","#.#","##.","#.#","#.#"],F:["###","#..","##.","#..","#.."],T:["###",".#.",".#.",".#.",".#."]};function V_(r){let t="JACECRAFT",n=t.length*4*20+20,s=140;r.width=n,r.height=s;let a=r.getContext("2d"),o=["#ffe27a","#ffd34f"],c=(u,f,d)=>{let p=10+u*20,x=16+f*20,m=f===0;a.fillStyle="#17233f",a.fillRect(p-4,x-4,28,37)},l=0,h=[];for(let u of t)H_[u].forEach((f,d)=>[...f].forEach((p,x)=>{p==="#"&&h.push([l+x,d])})),l+=4;h.forEach(u=>c(...u));for(let[u,f]of h){let d=10+u*20,p=16+f*20;a.fillStyle="#a34a22",a.fillRect(d,p+20,20,9)}for(let[u,f]of h){let d=10+u*20,p=16+f*20,x=(u*7+f*13)%5,m=f===0;a.fillStyle=m?["#74c84f","#68bd45","#7dd257","#68bd45","#74c84f"][x]:["#f2a03a","#ee9530","#f6aa48","#ee9530","#f2a03a"][x],a.fillRect(d,p,20,20),a.fillStyle="rgba(255,255,255,.3)",a.fillRect(d,p,20,3),a.fillRect(d,p,3,20),a.fillStyle="rgba(80,20,0,.22)",a.fillRect(d,p+20-3,20,3),a.fillRect(d+20-3,p,3,20),m&&h.some(g=>g[0]===u&&g[1]===1)&&(a.fillStyle="#58a93a",a.fillRect(d+4,p+20,5,5),a.fillRect(d+12,p+20,4,3))}}var mp=["Adventure","Rocket","Dino","Pirate","Dragon","Super","Jungle","Thunder","Galaxy","Lava","Turbo","Treasure"],gp=["Land","World","Island","City","Planet","Kingdom","Valley"],xh=()=>mp[Math.random()*mp.length|0]+" "+gp[Math.random()*gp.length|0],gu={creative:["Creative","Endless blocks. Fly. Nothing can hurt you."],peaceful:["Peaceful","Gather and craft. Giants are friendly."],survival:["Survival","Hearts, hunger and giant battles."]},_h=class{constructor(t,e){this.g=t,this.root=e,this.panel=di("#panel",e),this.stack=[],this.tab_=0,this.last={},this.sel=null,this.toasts=di("#toasts",e),this.panel.addEventListener("click",i=>{let n=i.target.closest("[data-go]");n&&!n.disabled&&(this.g.snd.start(),this.g.snd.play("click"),this.act(n.dataset.go,n.dataset,n))}),this.panel.addEventListener("input",i=>{let n=i.target;if(n.dataset.set){this.g.setting(n.dataset.set,n.type==="range"?+n.value:n.value);let s=n.parentElement.querySelector("output");s&&(s.textContent=n.dataset.pct?Math.round(n.value*100)+"%":n.value)}}),V_(di("#logo",e))}get open(){return this.stack.length>0}get name(){return this.stack[this.stack.length-1]?.[0]}show(t,e,i){i&&this.stack.pop(),this.stack.push([t,e]),this.render(),this.g.uiChanged()}back(){let t=this.name;t==="title"||t==="dead"||(t==="chest"&&this.g.closeChest(),this.stack.pop(),this.render(),this.g.snd.play("click"),this.g.uiChanged())}closeAll(){this.name==="chest"&&this.g.closeChest(),this.stack=[],this.render(),this.g.uiChanged()}render(t){let e=this.stack[this.stack.length-1],i=this.panel,n=t&&i.querySelector(".scroll")?.scrollTop,s=t&&document.activeElement?.dataset?.k;if(i.className=e?"on p-"+e[0]:"",this.root.classList.toggle("menu",!!e),this.root.classList.toggle("title",e?.[0]==="title"),!e){i.innerHTML="";return}if(i.innerHTML=this["p_"+e[0]](e[1]),this["a_"+e[0]]?.(e[1]),n){let a=i.querySelector(".scroll");a&&(a.scrollTop=n)}this.g.inp?.mode==="pad"&&(s&&i.querySelector(`[data-k="${CSS.escape(s)}"]`)||i.querySelector("[data-first]")||this.focusables()[0])?.focus({preventScroll:!0})}win(t,e,i={}){return`<section class="win ${i.cls||""}" role="dialog" aria-label="${fe(t)}"><header><h2>${fe(t)}</h2>${i.tabs||""}${i.noBack?"":'<button class="x" data-go="back" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>'}</header>${e}</section>`}btn(t,e,i={}){return`<button class="b ${i.c||""}" data-go="${t}" data-k="${fe(t+(i.v??""))}" ${i.v!==void 0?`data-v="${fe(i.v)}"`:""} ${i.w!==void 0?`data-w="${fe(i.w)}"`:""} ${i.first?"data-first":""} ${i.dis?"disabled":""}>${i.html?e:fe(e)}</button>`}p_title(){let t=this.last.worlds?.[0];return`<div class="ttl"><p class="hi">Welcome to JaceCraft!</p><nav>${this.btn("play","Play",{c:"big go",first:1})}<div class="two">${this.btn("create","Create World")}${this.btn("worlds","Continue World",{dis:!t})}</div><div class="two">${this.btn("playground","Creative Playground",{c:"sun"})}${this.btn("settings","Settings")}</div></nav><p class="tiny">${t?"Play opens "+fe(t.name):"Play starts a new world"}</p></div>`}p_worlds(){let t=this.last.worlds||[];return this.win("Your worlds",`<div class="scroll list">${t.map((e,i)=>`<div class="row"><button class="wr" data-go="load" data-v="${fe(e.id)}" data-k="w${fe(e.id)}" ${i?"":"data-first"}><b>${fe(e.name)}</b><small>${gu[e.mode]?.[0]||""}, played ${this.ago(e.updated)}</small></button>${this.btn("export","Export",{v:e.id,c:"s"})}${this.btn("askdel","Delete",{v:e.id,w:e.name,c:"s red"})}</div>`).join("")||"<p>No worlds yet. Make your first one!</p>"}</div><footer>${this.btn("create","Create World",{c:"go"})}${this.btn("import","Import World")}</footer><p class="tiny">Worlds are saved in this browser on this device. Export makes a backup file.</p>`)}ago(t){let e=(Date.now()-t)/6e4;return e<2?"just now":e<60?Math.round(e)+" minutes ago":e<1440?Math.round(e/60)+" hours ago":Math.round(e/1440)+" days ago"}p_create(){let t=this.cr??={name:xh(),mode:"creative",seed:""};return this.win("Create World",`<div class="scroll"><label class="f">World name<span class="in"><input type="text" id="wname" maxlength="24" value="${fe(t.name)}" autocomplete="off"><button class="b s" data-go="dice">New name</button></span></label><div class="modes">${Object.entries(gu).map(([e,[i,n]])=>`<button class="mode ${e} ${t.mode===e?"sel":""}" data-go="cmode" data-v="${e}" data-k="m${e}"><b>${i}</b><span>${n}</span></button>`).join("")}</div><label class="f">Secret world code (leave empty for a surprise)<input type="text" id="wseed" maxlength="24" value="${fe(t.seed)}" autocomplete="off"></label></div><footer>${this.btn("docreate","Make my world",{c:"go",first:1})}</footer>`)}p_ask(t){return this.win(t.title,`<p>${fe(t.text)}</p><footer>${this.btn("askno",t.no||"No, go back",{first:1})}${this.btn("askyes",t.yes,{c:t.c||"red"})}</footer>`,{cls:"sm",noBack:1})}p_pause(){return this.win("Paused",`<div class="pgrid">${this.btn("back","Keep playing",{c:"big go",first:1})}${this.btn("save","Save now")}${this.btn("mode","Change mode")}${this.btn("settings","Settings")}${this.btn("goals","Goals")}${this.btn("help","How to play")}${this.btn("quit","Save and quit",{c:"sun"})}</div><p class="tiny" id="svmsg">${fe(this.last.save||"")}</p>`,{cls:"sm"})}p_mode(){return this.win("Change mode",`<div class="modes">${Object.entries(gu).map(([t,[e,i]])=>`<button class="mode ${t} ${this.g.mode===t?"sel":""}" data-go="setmode" data-v="${t}" data-k="m${t}"><b>${e}</b><span>${i}</span></button>`).join("")}</div><p class="tiny">Your buildings and your bag stay safe.</p>`,{cls:"sm"})}range(t,e,i,n,s,a){let o=this.g.set[t];return`<label class="f r">${e}<input type="range" min="${i}" max="${n}" step="${s}" value="${o}" data-set="${t}" data-k="${t}" ${a?'data-pct="1"':""}><output>${a?Math.round(o*100)+"%":o}</output></label>`}pick(t,e,i){let n=this.g.set[t];return`<div class="f r"><span>${e}</span><span class="seg">${i.map(([s,a])=>`<button class="${s===n?"sel":""}" data-go="opt" data-v="${t}" data-w="${fe(JSON.stringify(s))}" data-k="${t}${s}">${a}</button>`).join("")}</span></div>`}tabs(t,e="tab"){return`<div class="tabs">${t.map((i,n)=>`<button class="${n===this.tab_?"sel":""}" data-go="${e}" data-v="${n}" data-k="t${n}">${i}</button>`).join("")}</div>`}p_settings(){let t=["Play","Picture","Sound","Monsters","Controller"],e=this.tab_=Math.min(this.tab_,4),i=[[!0,"On"],[!1,"Off"]],n=[()=>this.range("sens","Look speed",.3,2.5,.1)+this.pick("left","Joystick side",[[!1,"Left"],[!0,"Right"]])+this.pick("autoJump","Auto jump",i)+this.pick("invert","Flip up and down",i)+this.pick("monsters","Difficulty",[[1,"Easy"],[2,"Normal"],[3,"Hard"]])+this.pick("keep","Keep my bag if I lose",i),()=>this.pick("quality","Picture",[["low","Low"],["medium","Medium"],["high","High"]])+this.range("dist","How far you see",3,10,1)+this.pick("auto","Slow down helper",i)+this.pick("shake","Screen shake",i)+this.pick("fps","Show speed",i),()=>this.range("volMusic","Music",0,1,.05,1)+this.range("volCreatures","Creatures",0,1,.05,1)+this.range("volWorld","World",0,1,.05,1),()=>this.pick("monsters","How fierce",[[0,"Friendly"],[1,"Easy"],[2,"Normal"],[3,"Fierce"]])+this.pick("mobs","Monsters in the wild",[[0,"None"],[1,"Some"],[2,"Lots"],[3,"Tons"]])+this.pick("wild","Giants show up on their own",i)+this.pick("smash","Giants can break",[["off","Nothing"],["trees","Trees"],["all","Everything"]])+this.pick("smashMine","Giants can break things I built",i),()=>`<p>${this.g.inp.pad!==null?"Controller connected.":"No controller yet. Pair it in Bluetooth settings, then press any button."}</p>`+this.range("padSens","Stick speed",.3,2.5,.1)+this.range("dead","Stick dead zone",.05,.4,.01)+`<div class="maps">${Object.keys(pu).map(s=>`<button class="b s" data-go="remap" data-v="${s}" data-k="p${s}"><span>${pu[s]}</span><kbd>${mu[this.g.set.pad[s]]}</kbd></button>`).join("")}</div>${this.btn("padreset","Put the buttons back")}`][e]();return this.win("Settings",`<div class="scroll">${n}</div>`,{tabs:this.tabs(t)})}p_help(){let t=[["Move","Left thumb circle","Left stick","W A S D"],["Look","Drag on the right","Right stick","Mouse"],["Jump","Up arrow button","A / Cross","Space"],["Fly (Creative)","Jump twice","A twice or D-pad up","Space twice"],["Mine or hit","Pickaxe button","RT / R2","Left click"],["Place","Block button","LT / L2","Right click"],["Doors, people, cars","Hand button","X / Square","F"],["Slash","Tap the sword. Hold it for a mega slash","R3","R"],["Get giant","Big button","D-pad right","G"],["Bag","Backpack","Y / Triangle","E"]];return this.win("How to play",`<div class="scroll"><table><thead><tr><th></th><th>Touch</th><th>Controller</th><th>Keyboard</th></tr></thead><tbody>${t.map(e=>`<tr>${e.map((i,n)=>n?`<td>${i}</td>`:`<th>${i}</th>`).join("")}</tr>`).join("")}</tbody></table><p>In a car, the thumb circle steers. Gas and Brake are on the right. When Quakehorn stomps, jump over the purple ring!</p>${this.btn("tutorial","Play the tutorial again")}</div>`)}p_goals(){let t=this.g.ach;return this.win("Goals",`<div class="scroll ach">${Object.entries(Ws).map(([e,[i,n]])=>`<div class="${t[e]?"got":""}"><b>${i}</b><span>${n}</span></div>`).join("")}</div><p class="tiny">${Object.keys(t).length} of ${Object.keys(Ws).length} done</p>`)}slotHTML(t,e,i=""){let n=t&&Ot[t.id];return`<button class="sl ${i}" data-go="slot" data-v="${e}" data-k="s${e}" aria-label="${n?fe(n.label)+" "+t.n:"Empty"}">${n?`<img src="${Ki(t.id)}" alt="">${t.n>1?`<i>${t.n}</i>`:""}${t.d!==void 0&&n.dur?`<u style="width:${t.d/n.dur*76}%"></u>`:""}`:""}</button>`}invGrid(){return`<div class="grid">${this.g.player.inv.map((e,i)=>this.slotHTML(e,i,(i<9?"hot ":"")+(this.sel===i?"pick":""))).join("")}</div>`}p_bag(){let t=this.g,e=t.mode==="creative",i=e?dp:["Bag","Craft"];this.tab_=Math.min(this.tab_,i.length-1);let n;if(e)n=`<div class="scroll pal">${Object.values(Ot).filter(s=>s.cat===i[this.tab_]).map((s,a)=>`<button class="sl" data-go="give" data-v="${s.id}" data-k="g${s.id}" ${a?"":"data-first"} aria-label="${fe(s.label)}"><img src="${Ki(s.id)}" alt="" loading="lazy"></button>`).join("")}</div><div class="desc" id="desc">${this.desc()}</div><div class="hb">${t.player.inv.slice(0,9).map((s,a)=>`<button class="sl ${a===t.player.slot?"pick":""}" data-go="hot" data-v="${a}" data-k="h${a}">${s?`<img src="${Ki(s.id)}" alt="">`:""}</button>`).join("")}</div>`;else if(this.tab_===0)n=`${this.invGrid()}<div class="desc" id="desc">${this.desc()}</div>`;else{let s=t.station(),a=Ir.map((o,c)=>({...o,i:c,ok:(o.st===0||s[o.st])&&Object.entries(o.need).every(([l,h])=>t.player.count(l)>=h)})).sort((o,c)=>c.ok-o.ok||o.i-c.i);n=`<p class="tiny">${s[1]?"Crafting table is close.":"Stand by a crafting table to make more things."} ${s[2]?"Furnace is close.":"A furnace or stove can cook and melt."}</p><div class="scroll rec">${a.map(o=>`<button class="rc ${o.ok?"ok":""}" data-go="craft" data-v="${o.i}" data-k="r${o.i}"><img src="${Ki(o.r)}" alt="" loading="lazy"><span><b>${fe(Ot[o.r].label)}${o.n>1?" x"+o.n:""}</b><small>${Object.entries(o.need).map(([c,l])=>`<em class="${t.player.count(c)>=l?"y":""}">${l} ${fe(Ot[c].label)}</em>`).join(", ")}${o.st&&!s[o.st]?`<em>, ${o.st===1?"needs a crafting table":"needs a furnace"}</em>`:""}</small></span></button>`).join("")}</div>`}return this.win(e?"Pick anything":"Bag",n,{tabs:this.tabs(i),cls:"wide"})}desc(){let t=this.g.player.inv[this.sel??this.g.player.slot],e=t&&Ot[t.id];return e?`<b>${fe(e.label)}</b> ${fe(e.desc||(e.block?"A block to build with.":""))}`:"Tap something to pick it up, then tap where it goes."}p_chest(){let t=this.g.chest;return this.win("Treasure chest",`<div class="grid c">${t.map((e,i)=>this.slotHTML(e,"c"+i,this.sel==="c"+i?"pick":"")).join("")}</div><p class="tiny">Your bag</p>${this.invGrid()}`,{cls:"wide"})}p_talk(t){let e=t.npc,i=this.g,n=e.quest;return this.win(e.name,`<p class="say">${fe(t.text)}</p>${n?`<p class="qst"><img src="${Ki(n[0])}" alt="">${n[1]} ${fe(Ot[n[0]].label)}</p>`:""}<footer>${n?i.player.count(n[0])>=n[1]||i.mode==="creative"?this.btn("quest","Here you go!",{c:"go",first:1}):this.btn("back","I will find it!",{c:"go",first:1}):""}${e.shop?this.btn("shop","Shop",{v:e.shop,c:"sun",first:1}):""}${e.shop?"":this.btn("trade","Sell things")}${this.btn("back","Bye!")}</footer>`,{cls:"sm",noBack:1})}p_shop(t){let e=this.g.player,i=t&&fu[t],n=this.g.mode==="creative";return this.win(i?i.title:"Sell things",`<p class="tiny"><img class="coin" src="${Ki("coin")}" alt="">${n?"Everything is free in Creative.":e.count("coin")+" coins"}</p><div class="scroll rec">${i?i.sell.map(([s,a,o],c)=>`<button class="rc ${n||e.count("coin")>=o?"ok":""}" data-go="buy" data-v="${c}" data-w="${t}" data-k="b${c}"><img src="${Ki(s)}" alt=""><span><b>${fe(Ot[s].label)} x${a}</b><small>${o} coins</small></span></button>`).join(""):du.map(([s,a,o],c)=>`<button class="rc ${e.count(s)>=a?"ok":""}" data-go="sell" data-v="${c}" data-k="b${c}"><img src="${Ki(s)}" alt=""><span><b>${a} ${fe(Ot[s].label)}</b><small>get ${o} coin${o>1?"s":""}</small></span></button>`).join("")}</div>`)}p_dead(){return this.win("Oops! Try again",`<p>You ran out of hearts. ${this.g.set.keep?"Your bag is safe.":"Your things are waiting where you fell."}</p><footer>${this.btn("respawn","Jump back in",{c:"big go",first:1})}</footer>`,{cls:"sm",noBack:1})}p_sign(t){return this.win("Write on the sign",`<input type="text" id="stext" maxlength="60" value="${fe(t.text||"")}" autocomplete="off"><footer>${this.btn("signok","Done",{c:"go",first:1})}</footer>`,{cls:"sm"})}p_make(){let t=["Buildings","Monsters","Giants","Cars","People and animals","Powers","Builder tools"],e=this.g;this.tab_=Math.min(this.tab_,6);let i=(s,a,o,c,l)=>`<button class="card" data-go="${s}" data-v="${a}" data-k="${s}${a}" ${l?"data-first":""}><canvas width="150" height="100" data-art="${c}"></canvas><b>${o}</b></button>`,n=[()=>Vd.map(([s,a],o)=>i("prebuilt",s,a,"b:"+s,!o)).join(""),()=>Object.entries(zi).map(([s,a],o)=>i("mob",s,a.label+" <small>"+up[a.tier]+"</small>","z:"+s,!o)).join("")+i("ctl","nomobs","Send monsters home","m:bye"),()=>i("giant","beacon","Big Beacon","m:beacon",1)+i("giant","quakehorn","Quakehorn","m:quakehorn")+i("ctl","roar","Make them roar","m:roar")+i("ctl","follow","Call them here","m:call")+i("ctl","vanish","Send giants home","m:bye"),()=>Object.entries(Hn).map(([s,a],o)=>i("vehicle",s,a.label,"v:"+s,!o)).join(""),()=>i("person","1","Person","p:1",1)+i("person","12","A crowd!","p:3")+Object.keys(Gn).map(s=>i("animal",s,s[0].toUpperCase()+s.slice(1),"a:"+s)).join(""),()=>`<div class="pw">${[["big","BIG me","Grow into a giant"],["normal","Normal size","Everything back to normal"],["bigit","BIG that!","Grow what you look at"],["fly","Fly","Fly or stop flying"],["mega","Mega slash","One huge slash"],["day","Morning","Make it sunny"],["night","Night","See the lights"],["rain","Rain","Rain on or off"]].map(([s,a,o],c)=>`<button class="mode" data-go="power" data-v="${s}" data-k="pw${s}" ${c?"":"data-first"}><b>${a}</b><span>${o}</span></button>`).join("")}</div><form class="cmd"><label for="cmd">Slash commands</label><span class="in"><input type="text" id="cmd" placeholder="/big" autocomplete="off" autocapitalize="off"><button class="b go s" type="submit">Go</button></span><div class="chips">${["/big","//big","/normal","/fly","/spawn beacon","/spawn quakehorn","/battle","/spawn stormwing"].map(s=>`<button type="button" data-go="cmd" data-v="${s}" data-k="${s}">${s}</button>`).join("")}</div></form>`,()=>`<div class="pw">${[["area","Mark an area","Place two corners, then fill, clear or copy it"],["paste","Paste my copy",e.clip?`Copy is ${e.clip.w} by ${e.clip.d} blocks`:"Copy something first"],["undo","Undo","Take back the last big change"]].map(([s,a,o],c)=>`<button class="mode" data-go="tool" data-v="${s}" data-k="tl${s}" ${c?"":"data-first"} ${s==="paste"&&!e.clip?"disabled":""}><b>${a}</b><span>${o}</span></button>`).join("")}</div>`][this.tab_]();return this.win("Make",`<div class="scroll ${this.tab_<5?"cards":""}">${n}</div>`,{tabs:this.tabs(t),cls:"wide"})}a_make(){this.g.paintCards(this.panel.querySelectorAll("canvas[data-art]")),di(".cmd",this.panel)?.addEventListener("submit",t=>{t.preventDefault(),this.g.command(di("#cmd",this.panel).value)})}p_fight(){let t=this.g,e=n=>t.mode==="creative"||n==="sword"||n==="zap_blaster"||t.player.has(n),i=e(t.pickGun||"zap_blaster")&&t.pickGun||"zap_blaster";return t.mode==="peaceful"?this.win("Monster battle",`<p>Monsters stay away in Peaceful. Change to Creative or Survival to fight.</p><footer>${this.btn("mode","Change mode",{c:"go",first:1})}</footer>`,{cls:"sm"}):this.win("Monster battle",`<div class="scroll"><div class="guns">${[...fp,"sword"].map(n=>`<button class="${i===n?"sel":""}" data-go="gun" data-v="${n}" data-k="gn${n}" ${e(n)?"":"disabled"}><img src="${Ki(n==="sword"?"gem_sword":n)}" alt=""><b>${n==="sword"?"Sword":Ot[n].label.replace(" blaster","")}</b></button>`).join("")}</div><p class="tiny" style="margin:4px 0 10px">${e("star_blaster")?"Pick your weapon, then pick a battle.":"Win waves to unlock more blasters."}</p><div class="modes two2">${[["waves","Ten waves","Small, then medium, then BIG. Can you beat all ten?"],["small","Tiny swarm","24 small monsters"],["medium","Monster gang","10 medium monsters"],["big","Big brawl","4 big monsters"]].map(([n,s,a],o)=>`<button class="mode" data-go="battle" data-v="${n}" data-k="bt${n}" ${o?"":"data-first"}><b>${s}</b><span>${a}</span></button>`).join("")}</div></div><p class="tiny">Monsters beaten so far: ${t.stats.kills||0}. ${t.mode==="creative"?"You cannot get hurt in Creative.":"Watch your hearts!"} Hit the things they throw to pop them.</p>`)}p_area(){let t=this.g.areaSize();return this.win(`Area: ${t.join(" by ")}`,`<div class="pgrid">${this.btn("area","Fill with my block",{v:"fill",c:"go",first:1})}${this.btn("area","Clear it",{v:"clear",c:"red"})}${this.btn("area","Copy it",{v:"copy",c:"sun"})}${this.btn("area","Never mind",{v:"no"})}</div>`,{cls:"sm",noBack:1})}p_map(){let t=this.g;return this.win("Map",`<div class="mapw"><canvas id="map"></canvas><div class="zoom">${this.btn("zoom","+",{v:1.5})}${this.btn("zoom","-",{v:.667})}</div></div><div class="scroll trav"><p class="tiny">${t.mode==="creative"?"Tap a place to zoom there":"Places you found"}</p>${t.places().map((e,i)=>`<button class="b s" data-go="travel" data-v="${e.x},${e.z}" data-k="tr${i}" ${t.mode==="creative"?"":"disabled"}>${fe(e.name)}</button>`).join("")}${t.mode==="creative"?this.btn("travel","Surprise me!",{v:"new",c:"sun s"}):""}</div>`,{cls:"wide"})}a_map(){let t=di("#map",this.panel);this.mz??=1.2,this.mo={x:this.g.player.x,z:this.g.player.z};let e=t.getBoundingClientRect();t.width=e.width*1.5,t.height=e.height*1.5;let i=()=>this.g.drawMap(t,this.mo,this.mz);i();let n=null;t.addEventListener("pointerdown",s=>{n=[s.clientX,s.clientY],t.setPointerCapture(s.pointerId)}),t.addEventListener("pointermove",s=>{n&&(this.mo.x-=(s.clientX-n[0])*1.5/this.mz,this.mo.z-=(s.clientY-n[1])*1.5/this.mz,n=[s.clientX,s.clientY],i())}),t.addEventListener("pointerup",()=>n=null),this.redrawMap=i}act(t,e,i){let n=this.g,s=e.v;switch(t){case"back":return this.back();case"play":return this.last.worlds?.[0]?n.load(this.last.worlds[0].id):n.create({name:xh(),mode:"creative",seed:""});case"playground":return n.playground();case"create":return this.cr=null,this.show("create");case"worlds":return this.show("worlds");case"settings":return this.tab_=0,this.show("settings");case"help":case"goals":case"mode":return this.show(t);case"dice":return this.keepCreate(),this.cr.name=xh(),this.render(1);case"cmode":return this.keepCreate(),this.cr.mode=s,this.render(1);case"docreate":return this.keepCreate(),n.create(this.cr);case"load":return n.load(s);case"askdel":return this.show("ask",{title:"Delete this world?",text:`${e.w} will be gone forever. Export it first if you want to keep a copy.`,yes:"Delete it",do:async()=>{await n.del(s),this.back(),this.render()}});case"askyes":return this.stack[this.stack.length-1][1].do();case"askno":return this.back();case"export":return n.exportW(s);case"import":return n.importW();case"save":return n.save(!0).then(()=>{let a=di("#svmsg",this.panel);a&&(a.textContent=this.last.save)});case"quit":return n.quit();case"setmode":return n.setMode(s),this.back();case"tutorial":return this.closeAll(),n.tut.start();case"tab":return this.tab_=+s,this.sel=null,this.render();case"opt":return n.setting(s,JSON.parse(e.w)),this.render(1);case"remap":i.classList.add("wait"),i.querySelector("kbd").textContent="Press a button",n.inp.capture=a=>{a<17&&(n.set.pad[s]=a,n.setting("pad",n.set.pad)),this.render(1)};return;case"padreset":return n.setting("pad",{...La}),this.render(1);case"slot":return this.slot(s);case"hot":return n.player.slot=+s,this.render(1);case"give":{let a=Ot[s],o=n.player;o.inv[o.slot]={id:s,n:1,...a.dur?{d:a.dur}:{}};let c=o.inv.findIndex((l,h)=>h<9&&!l);this.last.give=s,this.hud(),this.render(1),c>=0;return}case"craft":return n.craft(+s);case"quest":return n.doneQuest(this.stack[this.stack.length-1][1].npc);case"shop":return this.show("shop",s);case"trade":return this.show("shop",null);case"buy":{let[a,o,c]=fu[e.w].sell[s];if(n.mode!=="creative"){if(n.player.count("coin")<c)return n.snd.play("no");n.player.take("coin",c)}return n.give(a,o),n.stat("trade"),this.render(1)}case"sell":{let[a,o,c]=du[s];return n.player.count(a)<o?n.snd.play("no"):(n.player.take(a,o),n.give("coin",c),n.stat("trade"),this.render(1))}case"respawn":return n.respawn();case"signok":return n.signs[this.stack[this.stack.length-1][1].key]=di("#stext",this.panel).value.slice(0,60),this.back();case"prebuilt":return this.closeAll(),n.startGhost(s);case"giant":return this.closeAll(),n.spawnGiant(s);case"vehicle":return this.closeAll(),n.spawnVehicle(s);case"mob":return this.closeAll(),n.spawnMob(s);case"gun":return n.pickGun=s,this.render(1);case"battle":return this.closeAll(),n.startBattle(s);case"animal":return this.closeAll(),n.spawnAnimal(s);case"person":return this.closeAll(),n.spawnPeople(+s);case"ctl":return this.closeAll(),n.giantControl(s);case"power":return this.closeAll(),n.power(s);case"cmd":return n.command(s);case"tool":return this.closeAll(),n.tool_(s);case"area":return this.closeAll(),n.areaDo(s);case"zoom":return this.mz=Math.min(6,Math.max(.3,this.mz*+s)),this.redrawMap();case"travel":return this.closeAll(),n.travel(s)}}keepCreate(){let t=di("#wname",this.panel),e=di("#wseed",this.panel);t&&(this.cr.name=t.value.trim().slice(0,24)||xh(),this.cr.seed=e.value.trim())}slot(t){let e=this.g,i=n=>String(n)[0]==="c"?[e.chest,+String(n).slice(1)]:[e.player.inv,+n];if(this.sel===null){let[n,s]=i(t);if(n[s])if(this.name==="chest"){let a=n===e.chest?e.player.inv:e.chest;e.stow(a,n[s])&&(n[s]=null)}else this.sel=+t}else{let[n,s]=i(this.sel),[a,o]=i(t);if(n!==a||s!==o){let c=n[s],l=a[o];if(l&&c&&l.id===c.id&&Ot[c.id].stack>1){let h=Math.min(Ot[c.id].stack-l.n,c.n);l.n+=h,c.n-=h,c.n||(n[s]=null)}else n[s]=l,a[o]=c}this.sel=null}this.hud(),this.render(1)}focusables(){return[...this.panel.querySelectorAll("button:not([disabled]),input")].filter(t=>t.offsetParent)}nav(t){let e=document.activeElement,i=this.focusables();if(!i.length)return;if(!this.panel.contains(e))return i[0].focus();if(e.type==="range"&&(t==="left"||t==="right")){e.value=+e.value+(t==="left"?-1:1)*e.step*((e.max-e.min)/e.step>20?2:1),e.dispatchEvent(new Event("input",{bubbles:!0}));return}let n=e.getBoundingClientRect(),s=n.left+n.width/2,a=n.top+n.height/2,o={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[t],c=null,l=1e9;for(let h of i){if(h===e)continue;let u=h.getBoundingClientRect(),f=o[0]?u.left+u.width/2-s:Math.max(u.left-s,s-u.right,0),d=o[1]?u.top+u.height/2-a:Math.max(u.top-a,a-u.bottom,0),p=o[0]?f*o[0]:d*o[1],x=Math.abs(o[0]?d:f);if(p<4)continue;let m=p+x*2.5;m<l&&(l=m,c=h)}c&&(c.focus({preventScroll:!0}),c.scrollIntoView({block:"nearest"}),this.g.snd.play("click",.4))}ok(){let t=document.activeElement;this.panel.contains(t)?t.type==="text"?(t.blur(),this.focusables()[0]?.focus()):t.click():this.focusables()[0]?.focus()}tab(t){let e=this.panel.querySelectorAll(".tabs button");e.length&&(this.tab_=(this.tab_+t+e.length)%e.length,this.render())}scroll(t){let e=this.panel.querySelector(".scroll");e&&(e.scrollTop+=t)}toast(t,e,i){let n=document.createElement("div");if(n.className="toast"+(e?" bigt":""),i){let a=new Image;a.src=Ki(i),n.append(a)}let s=document.createElement("span");if(e){let a=document.createElement("b");a.textContent=e,s.append(a)}for(s.append(t),n.append(s);this.toasts.children.length>2;)this.toasts.firstChild.remove();this.toasts.append(n),setTimeout(()=>n.classList.add("out"),e?4200:2600),setTimeout(()=>n.remove(),e?4700:3100)}hud(){let t=this.g,e=t.player;if(!e)return;let i=t.mode==="creative",n=e.slot+t.mode+e.inv.slice(0,9).map(c=>c?c.id+c.n+(c.d?Math.ceil(c.d/Ot[c.id].dur*10):""):"-").join();if(n!==this.hk){this.hk=n,di("#hot").innerHTML=e.inv.slice(0,9).map((h,u)=>{let f=h&&Ot[h.id];return`<button class="sl ${u===e.slot?"pick":""}" data-i="${u}" tabindex="-1" aria-label="${f?fe(f.label):"Empty slot"}">${f?`<img src="${Ki(h.id)}" alt="">${h.n>1&&!i?`<i>${h.n}</i>`:""}${h.d!==void 0&&f.dur&&!i?`<u style="width:${h.d/f.dur*76}%"></u>`:""}`:""}</button>`}).join("");let c=!!(e.held&&Ot[e.held.id].gun);this.root.classList.toggle("gun",c),c||(di("#ammo").hidden=!0,t.ammoT="");let l=e.held?Ot[e.held.id].label:"";if(l!==this.nm){this.nm=l;let h=di("#held");h.textContent=l,h.classList.remove("f"),h.offsetWidth,h.classList.add("f")}}let s=t.mode==="survival"?`${e.hp}|${e.food}|${e.air<9.5?Math.ceil(e.air):0}`:"";if(s!==this.sk){this.sk=s;let c=(l,h,u=10)=>`<div class="st ${h}" aria-label="${h} ${l}">${Array.from({length:u},(f,d)=>`<i class="${l>=d*2+2?"a":l>d*2?"h":""}"></i>`).join("")}</div>`;di("#stats").innerHTML=s?c(e.hp,"heart")+c(e.food,"food")+(e.air<9.5?c(Math.ceil(e.air)*2,"air"):""):""}let a=t.boss,o=di("#boss");o.hidden=!a,a&&(o.firstElementChild.textContent=a.name,o.querySelector("i").style.width=Math.max(0,a.hp/a.max*100)+"%")}modeUI(){let t=this.g,e=this.root,i=t.inp.mode;e.classList.toggle("touch",i==="touch"),e.classList.toggle("lefty",!!t.set.left),e.classList.toggle("creative",t.mode==="creative"),e.classList.toggle("driving",!!t.player?.vehicle),e.classList.toggle("flying",!!t.player?.fly),e.classList.toggle("gun",!!Ot[t.player?.held?.id]?.gun),e.classList.toggle("big",t.player?.want>1),e.querySelectorAll("[data-hint]").forEach(n=>n.textContent=i==="touch"?"":t.inp.label(n.dataset.hint))}prompt(t,e){let i=t?t+this.g.inp.mode:"";if(i===this.pk)return;this.pk=i;let n=di("#prompt");if(n.hidden=!t,t){let s=this.g.inp.label(e||"use");n.innerHTML=(s?`<kbd>${fe(s)}</kbd>`:'<svg viewBox="0 0 24 24"><use href="#i-hand"/></svg>')+`<span>${fe(t)}</span>`}}};var W_="jacecraft";var ps=null,Si=null,yh=r=>new Promise((t,e)=>{r.onsuccess=()=>t(r.result),r.onerror=()=>e(r.error)});async function vh(){if(ps||Si)return!Si;try{let r=indexedDB.open(W_,1);return r.onupgradeneeded=()=>{r.result.createObjectStore("worlds",{keyPath:"id"}),r.result.createObjectStore("chunks",{keyPath:["id","k"]}).createIndex("id","id")},ps=await Promise.race([yh(r),new Promise((t,e)=>setTimeout(()=>e(new Error("timeout")),6e3))]),ps.onclose=()=>{ps=null},navigator.storage?.persist?.().catch(()=>{}),!0}catch(r){return console.warn("storage unavailable",r),Si={worlds:new Map,chunks:new Map},!1}}var bh=()=>!!Si;async function xp(){return await vh(),(Si?[...Si.worlds.values()]:await yh(ps.transaction("worlds").objectStore("worlds").getAll())).sort((t,e)=>e.updated-t.updated)}async function xu(r){if(await vh(),Si)return{meta:Si.worlds.get(r),chunks:[...Si.chunks.values()].filter(n=>n.id===r)};let t=ps.transaction(["worlds","chunks"]),[e,i]=await Promise.all([yh(t.objectStore("worlds").get(r)),yh(t.objectStore("chunks").index("id").getAll(r))]);return{meta:e,chunks:i}}async function _u(r,t){if(await vh(),Si){Si.worlds.set(r.id,structuredClone(r));for(let e of t)Si.chunks.set(e.id+"|"+e.k,e);return}return new Promise((e,i)=>{let n=ps.transaction(["worlds","chunks"],"readwrite");n.oncomplete=()=>e(),n.onerror=n.onabort=()=>i(n.error||new Error("save failed")),n.objectStore("worlds").put(r);for(let s of t)n.objectStore("chunks").put(s)})}async function _p(r){if(await vh(),Si){Si.worlds.delete(r);return}return new Promise((t,e)=>{let i=ps.transaction(["worlds","chunks"],"readwrite");i.oncomplete=t,i.onerror=()=>e(i.error),i.objectStore("worlds").delete(r);let n=i.objectStore("chunks").index("id").openKeyCursor(IDBKeyRange.only(r));n.onsuccess=()=>{let s=n.result;s&&(i.objectStore("chunks").delete(s.primaryKey),s.continue())}})}var yp=r=>{let t=new Uint32Array(r.size),e=0;for(let[i,n]of r)t[e++]=(i<<16>>>0)+n;return t},vp=r=>{let t=new Map;for(let e of r)t.set(e>>>16,e&65535);return t},X_=r=>{let t="",e=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);for(let i=0;i<e.length;i+=8192)t+=String.fromCharCode(...e.subarray(i,i+8192));return btoa(t)},q_=r=>{let t=Uint8Array.from(atob(r),e=>e.charCodeAt(0));if(t.length%4)throw new Error("bad chunk");return new Uint32Array(t.buffer)};async function bp(r){let{meta:t,chunks:e}=await xu(r);return JSON.stringify({game:"JaceCraft",format:1,meta:t,chunks:e.map(i=>[i.k,X_(i.e)])})}function Mp(r,t){let e;try{e=JSON.parse(r)}catch{throw new Error("That file is not a JaceCraft world.")}if(e?.game!=="JaceCraft"||e.format!==1||!e.meta||!Array.isArray(e.chunks))throw new Error("That file is not a JaceCraft world.");let i=e.meta;if(!Number.isFinite(i.seed)||typeof i.name!="string"||!["creative","peaceful","survival"].includes(i.mode))throw new Error("This world file is damaged.");let n=i.player;if(!n||![n.x,n.y,n.z].every(o=>Number.isFinite(o)&&Math.abs(o)<5e5))throw new Error("This world file is damaged.");let s="w"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),a=e.chunks.map(([o,c])=>{if(!Number.isSafeInteger(o)||typeof c!="string")throw new Error("This world file is damaged.");let l=q_(c);for(let h of l)if(h>>>16>=256*96||(h&255)>=t)throw new Error("This world file has blocks this version does not know.");return{id:s,k:o,e:l}});i.id=s,i.name=i.name.slice(0,24),i.updated=Date.now();for(let o of["ents","inv","explored"])Array.isArray(i[o])||(i[o]=[]);for(let o of["chests","signs","ach","stats"])(typeof i[o]!="object"||!i[o]||Array.isArray(i[o]))&&(i[o]={});return{meta:i,chunks:a}}Kt.enabled=!1;var yt=Math.random,xe=r=>document.querySelector(r),Fe=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z),yu={sens:1,left:!1,autoJump:!0,invert:!1,monsters:2,keep:!0,quality:"medium",dist:6,auto:!0,shake:!0,fps:!1,volMusic:.5,volCreatures:.7,volWorld:.8,wild:!0,mobs:2,smash:"trees",smashMine:!1,padSens:1,dead:.14,pad:{...La},tutDone:!1},vu={low:{dist:4,dpr:1,npc:14,cars:5,wild:5},medium:{dist:6,dpr:1.5,npc:24,cars:8,wild:8},high:{dist:9,dpr:2,npc:34,cars:12,wild:12}},Mu=class{constructor(){this.set={...yu};try{let i=JSON.parse(localStorage.getItem("jc-settings"));for(let n in yu)i&&typeof i[n]==typeof yu[n]&&(this.set[n]=n==="pad"?{...La,...i.pad}:i[n])}catch{}let t=this.root=xe("#game");this.clock=0,this.state="boot",this.mode="creative",this.ach={},this.stats={},this.npcs=[],this.animals=[],this.vehicles=[],this.giants=[],this.gloops=[],this.drops=[],this.shots=[],this.bolts=[],this.clips={},this.battle=null,this.parts=[],this.fx=[],this.timers=[],this.undo=[],this.chests={},this.signs={},this.taken=new Set,this.found=new Set,this.shakeV=0,this.camMode=0,this.vLook=0,this.camDist=5,this.rain=0,this.rainWant=0,this.weatherT=120,this.time=.1,this.spawnT=0,this.mapCache=new Map,this.avg={};let e=xe("#view");this.r=new Bl({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.r.outputColorSpace=ws,this.r.info.autoReset=!0,this.scene=new qr,this.cam=new mi(72,1,.08,400),this.cam.rotation.order="YXZ",this.mats=ep(),this.sky=new mh(this.scene),this.batch=new rh(this.scene),this.effects(),this.frustum=new Un,this.pm=new ie,this.snd=new ph(this.set),this.inp=new dh(this.set,t),this.ui=new _h(this,t),this.tut=new gh(this,xe("#tut")),this.inp.onMode=()=>{this.ui.modeUI(),this.ui.hk=null,this.tut.draw(),this.ui.open&&this.inp.mode==="pad"&&this.ui.focusables()[0]?.focus()},this.inp.onPad=i=>{this.ui.toast(i?"Controller connected":"Controller disconnected. Touch works too!"),!i&&this.state==="play"&&!this.ui.open&&this.ui.show("pause")},this.inp.menuKey=i=>this.ui.open?i==="Escape"?(this.ui.back(),this.inp.hits.clear(),!0):(i==="KeyE"&&this.ui.name==="bag"&&(this.ui.back(),this.inp.hits.clear()),!1):!1,xe("#hot").addEventListener("pointerdown",i=>{let n=i.target.closest("[data-i]");n&&(i.preventDefault(),i.stopPropagation(),this.player.slot===+n.dataset.i&&this.mode,this.player.slot=+n.dataset.i,this.snd.play("click",.5))}),xe("#prompt").addEventListener("pointerdown",i=>{i.preventDefault(),this.inp.hits.add("use")}),document.querySelectorAll("[data-g]").forEach(i=>i.addEventListener("click",()=>{let n=i.dataset.g;n==="turn"?(this.ghost.rot++,this.ghostBP()):n==="put"?this.placeGhost():n==="up"?this.ghost.dy++:n==="down"?this.ghost.dy--:this.endGhost(),this.snd.play("click")})),addEventListener("pointerdown",()=>this.snd.start(),{passive:!0});for(let i of["touchend","click","keydown"])addEventListener(i,()=>this.snd.start(),{passive:!0});addEventListener("resize",()=>this.resize()),addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),300)),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden?this.away():this.snd.start()}),addEventListener("pagehide",()=>this.away()),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement){this.lockAt=performance.now(),this.inp.noLock=!1;return}performance.now()-this.lockAt>500&&this.state==="play"&&!this.ui.open&&this.inp.mode==="keys"&&!this.unlocking&&this.ui.show("pause"),this.unlocking=!1}),e.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.lost=!0,this.state==="play"&&(this.save(),this.ui.open||this.ui.show("pause")),this.ui.toast("The picture needs a moment. Your world is safe."),this.setting("quality","low")}),e.addEventListener("webglcontextrestored",()=>{this.lost=!1,Ke.uTex.value.needsUpdate=!0,this.ui.toast("All good again!")}),this.player=new Vs(this),this.titleWorld(),this.refreshWorlds().then(i=>{this.ui.show("title"),bh()&&this.ui.toast("This browser is blocking storage, so worlds will not be saved. Use Export to keep one.")}),this.lastT=performance.now(),requestAnimationFrame(i=>this.loop(i)),xe("#boot").remove()}setting(t,e){this.set[t]=e;try{localStorage.setItem("jc-settings",JSON.stringify(this.set))}catch{}t==="quality"&&(this.set.dist=vu[e].dist,this.degrade=0,this.resize()),t==="dist"&&(this.degrade=0),t.startsWith("vol")&&this.snd.volumes(),this.range(),this.ui.modeUI()}range(){let t=Math.max(3,this.set.dist-(this.degrade||0));this.viewR=t,this.world&&(this.world.radius=t);let e=t*16;Ke.uFogR.value.set(e*.62,e*.97),this.cam.far=e*2.2+60,this.cam.updateProjectionMatrix()}resize(){let t=innerWidth,e=innerHeight,i=Math.min(devicePixelRatio||1,vu[this.set.quality].dpr);this.degrade>=2&&(i=Math.min(i,1)),this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=t<e?82:70,this.range()}clearWorld(){this.world?.dispose();for(let t of["npcs","animals","vehicles","giants","gloops","drops","shots","bolts","parts","timers","undo"])this[t]=[];for(let t of this.fx)this.scene.remove(t.m);this.fx=[],this.chests={},this.signs={},this.taken=new Set,this.found=new Set,this.ach={},this.stats={},this.mapCache.clear(),this.ghost=null,this.area=null,this.clip=null,this.boss=null,this.battle=null,this.waveUI(),this.meta=null,this.target=null,this.beams.forEach(t=>t.visible=!1),this.boxLines.visible=!1,xe("#ghostbar").hidden=!0}titleWorld(){this.clearWorld(),this.state="title",this.mode="creative",this.world=new Er(this.scene,20261,this.mats),this.range();let t=this.world.gen.town(0,0),e=this.player=new Vs(this);e.x=t.cx,e.z=t.cz,e.y=t.level+30,e.ghosty=!0,this.time=.13,this.rain=this.rainWant=0}async refreshWorlds(){try{return this.ui.last.worlds=await xp(),!0}catch(t){return console.warn(t),this.ui.last.worlds=[],!1}}spawnPoint(){let t=this.world.gen.town(0,0);return{x:t.cx+9.5,y:t.level+1.01,z:t.cz+5.5,yaw:Math.PI*1.3}}async create({name:t,mode:e,seed:i}){if(this.busy)return;this.busy=!0;let n=i?/^\d{1,9}$/.test(i)?+i:wa(i):yt()*1e9|0;this.clearWorld(),this.mode=e,this.meta={id:"w"+Date.now().toString(36)+(yt()*1e6|0).toString(36),name:t,seed:n,mode:e,created:Date.now(),updated:Date.now()},this.world=new Er(this.scene,n,this.mats),this.time=.1;let s=this.player=new Vs(this);Object.assign(s,this.spawnPoint()),e==="creative"?["grass","oak_planks","bricks","glass","door_red","glow","paint_blue","road","gem_sword"].forEach((a,o)=>s.inv[o]={id:a,n:1,...Ot[a].dur?{d:Ot[a].dur}:{}}):(s.inv[0]={id:"wood_sword",n:1,d:60},s.inv[1]={id:"wood_pick",n:1,d:60},s.inv[2]={id:"apple",n:5},s.inv[3]={id:"torch",n:8},s.inv[4]={id:"coin",n:5}),await this.enter(!0)}async load(t){if(this.busy)return;this.busy=!0;let e;try{e=await xu(t)}catch(a){return this.busy=!1,this.ui.toast("That world would not open. "+a.message)}if(!e.meta){this.busy=!1;return}let i=e.meta;this.clearWorld(),this.meta=i,this.mode=i.mode,this.world=new Er(this.scene,i.seed,this.mats);for(let a of e.chunks)this.world.edits.set(a.k,vp(a.e));for(let a of i.explored||[])this.world.explored.add(a);this.time=i.time??.1,this.chests=i.chests||{},this.signs=i.signs||{},this.ach=i.ach||{},this.stats=i.stats||{},this.taken=new Set(i.taken),this.found=new Set(i.found),this.rainWant=this.rain=i.rain?1:0;let n=this.player=new Vs(this),s=i.player;for(let a of["x","y","z","yaw","pitch","hp","food","slot","fly"])s[a]!==void 0&&(n[a]=s[a]);n.scale=n.want=s.scale||1,n.w=.6*n.scale,n.h=1.8*n.scale,n.home=s.home,(i.inv||[]).slice(0,36).forEach((a,o)=>{a&&Ot[a.id]&&a.n>0&&(n.inv[o]={id:a.id,n:Math.min(a.n,64),...a.d!==void 0?{d:a.d}:{}})});for(let a of i.ents||[]){let o;try{a.k==="vehicle"?(o=new Bs(this,a.type,a.x,a.y,a.z,a.yaw,a.c),this.vehicles.push(o)):a.k==="animal"?(o=new ds(this,a.type,a.x,a.y,a.z),o.owned=a.owned,this.animals.push(o)):a.k==="giant"?(o=new Gs(this,a.type,a.x,a.y,a.z),o.hp=a.hp,o.state="wander",o.said=!0,this.giants.push(o)):a.k==="mob"&&zi[a.type]?(o=new Ia(this,a.type,a.x,a.y,a.z),o.hp=Math.min(o.max,a.hp||o.max),this.gloops.push(o)):a.k==="npc"&&(o=new Os(this,null,a.x,a.y,a.z,a.look),this.npcs.push(o)),o&&(o.keep=!0,o.size=a.size||1)}catch{}}await this.enter(!1)}async enter(t){this.range(),this.ui.closeAll(),this.state="loading",this.root.classList.add("loading"),xe("#loadname").textContent=this.meta.name;let e=performance.now();await new Promise(i=>{let n=()=>{this.world.update(this.player.x,this.player.z,24);let s=49,a=0,o=Math.floor(this.player.x)>>4,c=Math.floor(this.player.z)>>4;for(let l=-3;l<=3;l++)for(let h=-3;h<=3;h++)this.world.chunks.get(ai(o+l,c+h))?.ready&&a++;xe("#bar").style.width=a/s*100+"%",this.world.ready(this.player.x,this.player.z,3)||performance.now()-e>25e3?i():setTimeout(n,0)};n()}),this.player.box()&&(this.player.y=this.world.top(this.player.x,this.player.z)+.01),this.root.classList.remove("loading"),this.state="play",this.busy=!1,this.saveT=15,this.inp.reset(),this.ui.hk=this.ui.sk=null,this.ui.modeUI(),this.uiChanged(),this.spawnT=0,t?(this.ui.toast(this.mode==="survival"?"Gather, build and watch out for giants.":"Build it, drive it, make it HUGE.","Welcome to JaceCraft!"),this.set.tutDone||this.tut.start(),this.save()):this.ui.toast("Welcome back! Everything is where you left it.")}playground(){let t=this.ui.last.worlds?.find(e=>e.playground);return t?this.load(t.id):this.create({name:"Creative Playground",mode:"creative",seed:"playground"}).then(()=>{this.meta.playground=!0,this.save();let e=this.player;for(let[i,n]of[["monster",9],["sport",14]])this.addVehicle(i,e.x+n,e.y,e.z+4.5)})}metaNow(){let t=this.player,e=this.meta;return Object.assign(e,{mode:this.mode,updated:Date.now(),time:this.time,rain:this.rainWant>.5,explored:[...this.world.explored],chests:this.chests,signs:this.signs,ach:this.ach,stats:this.stats,taken:[...this.taken],found:[...this.found],inv:t.inv,player:{x:t.x,y:t.y,z:t.z,yaw:t.yaw,pitch:t.pitch,hp:t.hp,food:t.food,slot:t.slot,fly:t.fly,scale:t.want,home:t.home},ents:[...this.vehicles.filter(i=>i.keep).map(i=>({k:"vehicle",type:i.type,x:i.x,y:i.y,z:i.z,yaw:i.yaw,c:i.color,size:i.size})),...this.animals.filter(i=>i.keep).map(i=>({k:"animal",type:i.type,x:i.x,y:i.y,z:i.z,owned:i.owned,size:i.size})),...this.giants.filter(i=>i.keep&&i.state!=="dying").map(i=>({k:"giant",type:i.type,x:i.x,y:i.y,z:i.z,hp:i.hp,size:i.size})),...this.gloops.filter(i=>i.keep&&i.kind==="mob"&&!i.battle&&i.state!=="dying").slice(0,40).map(i=>({k:"mob",type:i.type,x:i.x,y:i.y,z:i.z,hp:i.hp,size:i.size})),...this.npcs.filter(i=>i.keep).slice(0,60).map(i=>({k:"npc",x:i.x,y:i.y,z:i.z,look:i.look,size:i.size}))]}),e}async save(t){if(!this.meta||this.state!=="play"&&this.state!=="leaving"||this.saving&&(await this.saving,!t))return;let e=this.world,i=[...e.dirtyEdits];e.dirtyEdits.clear();let n=structuredClone(this.metaNow()),s=i.map(a=>({id:n.id,k:a,e:yp(e.edits.get(a))}));return this.saving=_u(n,s).then(()=>{this.ui.last.save=bh()?"This browser is blocking storage. Use Export to keep this world.":"Saved at "+new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),t&&this.ui.toast(bh()?this.ui.last.save:"World saved!"),xe("#saved").classList.add("on"),setTimeout(()=>xe("#saved").classList.remove("on"),1200)}).catch(a=>{for(let c of i)e.dirtyEdits.add(c);let o=/quota/i.test(a?.name+a?.message);this.ui.last.save=o?"Storage is full! Delete an old world, then save again.":"Saving did not work. Try Export from the worlds list.",this.ui.toast(this.ui.last.save)}).finally(()=>{this.saving=null}),this.saving}away(){this.state==="play"&&(this.inp.reset(),this.save(),this.ui.open||this.ui.show("pause")),this.snd.suspend()}async quit(){this.leaveCar(),this.state="leaving",await this.save(!0),this.titleWorld(),await this.refreshWorlds(),this.ui.stack=[],this.ui.show("title")}async del(t){try{await _p(t),this.ui.toast("World deleted.")}catch{this.ui.toast("That world could not be deleted.")}await this.refreshWorlds()}async exportW(t){let e;try{e=await bp(t)}catch(a){return this.ui.toast("Export did not work: "+a.message)}let i=(this.ui.last.worlds.find(a=>a.id===t)?.name||"world").replace(/[^\p{L}\d -]/gu,"").trim()+".jacecraft.json";try{let a=window.claude?.use&&await Promise.race([window.claude.use("downloads"),new Promise(o=>setTimeout(o,4e3,null))]);if(a)return await a.save({filename:i,data:new Blob([e],{type:"application/json"})}),this.ui.toast("World exported!")}catch{return this.ui.toast("The file was not saved.")}let n=new File([e],i,{type:"application/json"});if(this.inp.touchy&&navigator.canShare?.({files:[n]}))try{return await navigator.share({files:[n]}),this.ui.toast("World exported!")}catch(a){if(a.name==="AbortError")return}let s=document.createElement("a");s.href=URL.createObjectURL(n),s.download=i,s.click(),setTimeout(()=>URL.revokeObjectURL(s.href),2e4),this.ui.toast("World file made. Look in your downloads.")}importW(){let t=document.createElement("input");t.type="file",t.accept=".json,application/json",t.onchange=async()=>{let e=t.files[0];if(e)try{if(e.size>6e7)throw new Error("That file is too big.");await this.importText(await e.text())}catch(i){this.ui.toast(i.message||"Import did not work.")}},t.click()}async importText(t){let e=Mp(t,Ct.length);return this.ui.last.worlds?.some(i=>i.name===e.meta.name)&&(e.meta.name=(e.meta.name+" copy").slice(0,24)),await _u(e.meta,e.chunks),await this.refreshWorlds(),this.ui.name==="worlds"&&this.ui.render(),this.ui.toast(e.meta.name+" is ready in a new slot."),e.meta.id}setMode(t){this.mode=t,t!=="creative"&&(this.player.fly=!1,this.endGhost(),this.area=null),this.ui.sk=this.ui.hk=null,this.ui.modeUI(),this.ui.toast({creative:"Creative: build anything!",peaceful:"Peaceful: giants are friendly.",survival:"Survival: watch your hearts!"}[t]),this.save()}uiChanged(){let t=this.ui.open||this.state!=="play";if(this.inp.active=!t,this.inp.reset(),t&&document.pointerLockElement&&(this.unlocking=!0,document.exitPointerLock()),this.state==="play"&&!t&&this.inp.mode==="keys")try{this.inp.cv.requestPointerLock?.()?.catch?.(()=>{})}catch{}this.snd.engine(!1,0)}toast(t,e,i){this.ui.toast(t,e,i)}stat(t,e=1){if(this.state!=="play")return;let i=this.stats;i[t]=(i[t]||0)+e,this.tut.on(t,e);let n=(s,a=!0)=>{a&&!this.ach[s]&&(this.ach[s]=1,this.ui.toast(Ws[s][1],Ws[s][0],"coin"),this.snd.play("win",.7))};switch(t){case"place":n("block"),n("builder",i.place>=200);break;case"mine":n("mine",i.mine>=20);break;case"drove":n("racer",i.drove>=1e3);break;case"enter":case"walk":case"look":case"jump":case"gloops":break;case"kills":n("hunter",i.kills>=10),n("champion",i.kills>=100);break;default:Ws[t]&&n(t)}}nearestGiant(t,e,i){let n=null;for(let s of this.giants){if(s.state==="dying")continue;let a=Math.hypot(s.x-t,s.z-e)-s.w*s.size/2;a<i&&(i=a,n=s)}for(let s of this.gloops)if(s.def?.tier===3&&s.state!=="dying"){let a=Math.hypot(s.x-t,s.z-e)*1.6;a<i&&(i=a,n=s)}return n}redLight(t){return Math.floor(this.clock/7)%2===0!==t}openDoor(t,e,i,n){let s=this.world,a=s.get(t,e,i),o=a>>8&8?e-1:e;for(let c of[o,o+1]){let l=s.get(t,c,i);Ct[l&255]?.shape==="door"&&s.set(t,c,i,l|1024,!1)}Fe({x:t,z:i},this.player)<14&&this.snd.play("door",.4),this.timers.push([this.clock+n,()=>this.closeDoor(t,o,i)])}closeDoor(t,e,i){let n=this.world;if([...this.npcs,this.player].some(a=>Math.abs(a.x-t-.5)<.75&&Math.abs(a.z-i-.5)<.75&&Math.abs(a.y-e)<1.5))return this.timers.push([this.clock+.8,()=>this.closeDoor(t,e,i)]);for(let a of[e,e+1]){let o=n.get(t,a,i);Ct[o&255]?.shape==="door"&&n.set(t,a,i,o&-1025,!1)}}effects(){let t=(c,l,h=1)=>{let u=new Ne(c,new Ts({color:l,transparent:!0,opacity:h,side:xi,depthWrite:!1,fog:!1}));return u.renderOrder=4,u};this.mk=t,this.ringG=new pr(.86,1,40).rotateX(-Math.PI/2),this.discG=new ea(1,32).rotateX(-Math.PI/2),this.arcG=new pr(.55,1,22,1,-Math.PI*.36,Math.PI*.72).rotateX(-Math.PI/2).rotateY(-Math.PI/2),this.waveG=new fr(1,1,1,48,1,!0),this.outline=new jn(new ia(new hn(1,1,1)),new As({color:1318970,transparent:!0,opacity:.75})),this.outline.visible=!1,this.scene.add(this.outline),this.boxLines=new Ii;let e=new jn(this.outline.geometry,new As({color:16769643})),i=t(new hn(1,1,1),16769643,.16),n=t(new dr(.5,1,4).rotateX(Math.PI/2),16735546,.9);this.arrow=n,this.boxFace=i,this.boxEdge=e,this.boxLines.add(e,i,n),this.boxLines.visible=!1,this.scene.add(this.boxLines);let s=new dr(6,34,20,1,!0).translate(0,-17,0).rotateX(-Math.PI/2);this.beams=[0,1,2].map(()=>{let c=new Ne(s,new Ge({transparent:!0,depthWrite:!1,side:xi,blending:la,uniforms:{c:{value:new qt},a:{value:1}},vertexShader:"varying float z;varying vec3 n,v;void main(){z=position.z/34.;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying float z;varying vec3 n,v;uniform vec3 c;uniform float a;void main(){float e=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c*a*pow(1.-z,1.4)*smoothstep(0.,.75,e),1.);}"}));return c.visible=!1,c.renderOrder=4,this.scene.add(c),c});let a=160,o=this.shadows=new Kr(this.discG,new Ts({color:660006,transparent:!0,opacity:.26,depthWrite:!1}),a);o.frustumCulled=!1,o.renderOrder=1,this.scene.add(o),this.sm=new ie}addFx(t,e,i){this.scene.add(t),this.fx.push({m:t,t:0,life:e,f:i})}burst(t,e,i,n,s,a=4){if(!(this.parts.length>260))for(let o=0;o<s;o++)this.parts.push({x:t,y:e,z:i,vx:(yt()-.5)*a,vy:yt()*a*.9+1,vz:(yt()-.5)*a,s:.07+yt()*.12,c:n,t:.5+yt()*.5})}marker(t,e,i,n,s,a){let o=this.mk(this.ringG,a,.9),c=this.mk(this.discG,a,.22);o.add(c),o.position.set(t,e+.12,i),this.addFx(o,s,(l,h)=>{o.scale.setScalar(n),c.scale.setScalar(h),o.material.opacity=.6+.4*Math.sin(h*30)})}wave(t,e,i,n,s,a,o){let c=this.mk(this.waveG,a,.7),l=this.mk(this.ringG,a,.8),h=!1,u=new Ii;u.add(c,l),u.position.set(t,e,i),this.addFx(u,n/s,(f,d,p)=>{let x=1+d*n;c.scale.set(x,1.1*(1-d*.5),x),c.position.y=.4,l.scale.setScalar(x),c.material.opacity=.65*(1-d),l.material.opacity=.8*(1-d);let m=this.player,g=Math.hypot(m.x-t,m.z-i);o&&!h&&Math.abs(g-x)<.9&&m.y<e+1.15&&m.y>e-3&&!m.vehicle&&(h=!0,this.hurt(o,{x:t,z:i},9));for(let _ of this.vehicles)!_.ai&&Math.abs(Math.hypot(_.x-t,_.z-i)-x)<1&&Math.abs(_.y-e)<3&&(_.vy=5,_.y+=.4)})}shake(t){this.set.shake&&(this.shakeV=Math.min(.8,this.shakeV+t))}hurt(t,e,i=6){let n=this.player;if(this.mode!=="survival"||n.dead||n.hurtT>0&&e)return;if(n.hurtT=.7,e&&!n.vehicle){let a=Math.atan2(n.x-e.x,n.z-e.z);n.px+=Math.sin(a)*i,n.pz+=Math.cos(a)*i,n.vy=6}e&&(t*=(n.has("quake_shield")?.5:1)/(n.scale>2?2.5:1)*[0,.6,1,1.4][this.set.monsters]),n.hp=Math.max(0,n.hp-Math.max(1,Math.round(t))),this.snd.play("hurt");let s=xe("#hurt");if(s.classList.remove("on"),s.offsetWidth,s.classList.add("on"),!n.hp){if(n.dead=!0,this.leaveCar(),this.battle&&this.endBattle(),!this.set.keep&&n.inv.some(Boolean)){let a=Math.floor(n.x),o=Math.floor(n.y),c=Math.floor(n.z);this.world.set(a,o,c,Zi("chest")),this.chests[[a,o,c]]=n.inv.map(l=>l),n.inv.fill(null)}this.ui.show("dead")}}respawn(){let t=this.player,e=t.home||this.spawnPoint();Object.assign(t,{hp:20,food:20,dead:!1,vx:0,vy:0,vz:0,px:0,pz:0,fallFrom:null,want:1}),this.ui.closeAll(),this.goTo(e.x,e.y,e.z)}beaten(t){this.stat(t.boss?"beatq":"beatb"),this.snd.play("win"),this.ui.toast(t.boss?"It left behind shining crystals!":"It left behind a glowing lens!",t.name+" ran out of steam!"),this.mode==="creative"&&this.give(t.boss?"quake_crystal":"beacon_lens",1);let e=t.boss?"quake_crystal":"beacon_lens";for(let i=0;i<(t.boss?5:2);i++)this.drop(e,1,t.x+(yt()-.5)*3,t.y+2,t.z+(yt()-.5)*3);this.drop("gold",t.boss?6:3,t.x,t.y+2,t.z),this.drop("gem",t.boss?4:2,t.x,t.y+2,t.z),this.drop("coin",t.boss?20:8,t.x,t.y+2,t.z),this.boss===t&&(this.boss=null)}stow(t,e){let i=Ot[e.id];if(i.stack>1){for(let n of t)if(n&&n.id===e.id&&n.n<i.stack){let s=Math.min(i.stack-n.n,e.n);if(n.n+=s,e.n-=s,!e.n)return!0}}for(;e.n>0;){let n=t.indexOf(null);if(n<0)return!1;let s=Math.min(i.stack,e.n);t[n]={...e,n:s},e.n-=s}return!0}give(t,e=1){let i=Ot[t],n={id:t,n:e,...i.dur?{d:i.dur}:{}};if(this.mode==="creative"&&this.player.has(t)&&!["coin"].includes(t))return!0;let s=this.stow(this.player.inv,n);return s||this.ui.toast("Your bag is full!"),s}drop(t,e,i,n,s){this.mode!=="creative"&&(this.drops.push({id:t,n:e,x:i,y:n,z:s,vx:(yt()-.5)*2,vy:4,vz:(yt()-.5)*2,t:0}),this.drops.length>120&&this.drops.shift())}station(){let t=this.player,e=[0,!1,!1];for(let i=-2;i<3;i++)for(let n=-4;n<5;n++)for(let s=-4;s<5;s++){let a=this.world.id(Math.floor(t.x)+n,Math.floor(t.y)+i,Math.floor(t.z)+s);a===ue.crafting_table?e[1]=!0:(a===ue.furnace||a===ue.stove)&&(e[2]=!0)}return e}craft(t){let e=Ir[t],i=this.player,n=this.station();if(e.st&&!n[e.st]||!Object.entries(e.need).every(([s,a])=>i.count(s)>=a))return this.snd.play("no");for(let s in e.need)i.take(s,e.need[s]);this.give(e.r,e.n),this.snd.play("craft"),this.stat("craft"),this.ui.toast("Made "+Ot[e.r].label,null,e.r),this.ui.hud(),this.ui.render(1)}wear(t=1){let e=this.player,i=e.held;!i||i.d===void 0||this.mode==="creative"||(i.d-=t,i.d<=0&&(this.ui.toast(Ot[i.id].label+" broke!"),this.snd.play("break"),e.inv[e.slot]=null))}color(t){if(this.avg[t])return this.avg[t];let e=Ot[t],i=e.a||12159570;if(e.block){let n=Ct[e.block].faces,s=a=>{let o=Bn[a].data,c=0,l=0,h=0,u=0;for(let f=0;f<1024;f+=4)o[f+3]&&(c+=o[f],l+=o[f+1],h+=o[f+2],u++);return c/u<<16|l/u<<8|h/u};i=[s(n[0]),s(n[2])]}return this.avg[t]=Array.isArray(i)?i:[i,i]}blockColor(t){return this.color(Ct[t&255].name)[0]}dir(){let t=this.player,e=Math.cos(t.pitch);return[Math.sin(t.yaw)*e,Math.sin(t.pitch),Math.cos(t.yaw)*e]}aim(){let t=this.player,e=this.dir(),i=t.scale,n=(this.mode==="creative"?7:5)*Math.max(1,i*.9),s=t.x,a=t.y+t.eye,o=t.z,c=this.world.ray(s,a,o,...e,n),l=null,h=c?c.t:n,u=(f,d,p,x=d)=>{if(f===t.vehicle||f.dead)return;let m=f.size||1,g=[[f.x-d/2*m,f.x+d/2*m,s,e[0]],[f.y,f.y+p*m,a,e[1]],[f.z-x/2*m,f.z+x/2*m,o,e[2]]],_=0,b=h;for(let[v,M,w,y]of g){if(Math.abs(y)<1e-6){if(w<v||w>M)return;continue}let S=(v-w)/y,R=(M-w)/y;S>R&&([S,R]=[R,S]),S>_&&(_=S),R<b&&(b=R)}_<=b&&(h=_,l=f)};for(let f of this.gloops)f.state!=="dying"&&u(f,f.w*1.25+.2,f.h*1.15);for(let f of this.giants)u(f,f.w,f.h);for(let f of this.npcs)u(f,.8,1.9);for(let f of this.animals)u(f,1.1,1.3);for(let f of this.vehicles)u(f,2.4,f.h,2.4);return this.target=c,this.tent=l,{b:c,e:l}}hands(t){let e=this.player,i=this.inp,n=this.world;if(i.wheel&&(e.slot=fn(e.slot+Math.sign(i.wheel),9),i.wheel=0),i.hit("next")&&(e.slot=(e.slot+1)%9),i.hit("prev")&&(e.slot=(e.slot+8)%9),i.slot!==void 0&&(e.slot=i.slot,i.slot=void 0),this.ghost){if(this.ghostMove(),i.hit("place")||i.hit("jump")&&i.mode==="pad"&&!e.fly)return this.placeGhost();if(i.hit("mine"))return this.endGhost();i.hit("use")&&(this.ghost.rot++,this.ghostBP());return}let{b:s,e:a}=this.aim();if(this.cool=Math.max(0,(this.cool||0)-t),this.area)return this.areaStep(s);if(this.outline.visible=!!s&&!a,s&&(this.outline.position.set(s.x+.5,s.y+.5,s.z+.5),this.outline.scale.setScalar(1.006)),this.prompts(s,a),(i.hit("use")||i.hit("tap")&&this.usable)&&this.use(s,a),i.hit("slash")&&(this.charge=this.clock),this.charge!==void 0){let h=this.clock-this.charge;i.down("slash")?h>.5&&!this.charged&&(this.charged=!0,this.snd.play("pop")):(this.charge=void 0,h>.5?this.mega():this.slash())}else this.charged=!1;let o=i.down("mine"),c=i.hit("mine"),l=Ot[e.held?.id]?.gun;if(l)this.outline.visible=!1,this.mp=0,this.gunStep(t,l,e.held.id,o||c);else if(c&&a)this.attack(a),this.cool=.32;else if(o&&a&&!this.cool)this.attack(a),this.cool=.4;else if((o||c)&&s&&!a){let h=Ct[s.v&255],u=Ot[e.held?.id],f=s.x+","+s.y+","+s.z;if(this.mode==="creative"||e.scale>3)(!this.cool||c)&&(this.breakAt(s),this.cool=.2);else{this.mk_!==f&&(this.mk_=f,this.mp=0);let d=u?.tool?Wn[u.tier]:null,p=d&&u.tool===h.tool?d.speed:d?1.25:1;this.mp+=t*p/(h.hard*1.05),this.cool||(this.cool=.22,e.swing=1,this.snd.play("dig"),this.burst(s.x+.5+s.nx*.55,s.y+.5+s.ny*.55,s.z+.5+s.nz*.55,this.blockColor(s.v),2,2)),this.mp>=1&&(this.mp=0,this.breakAt(s),this.wear())}}else this.mp=0,c&&(e.swing=1);xe("#cross").style.setProperty("--p",this.mp||0),(i.hit("place")||i.down("place")&&!this.cool)&&(this.placeHeld(s,a),this.cool=.24)}breakAt(t){let e=this.player,i=Ot[e.held?.id];if(e.swing=1,e.scale>3){let n=0;for(let s=-1;s<2;s++)for(let a=-1;a<2;a++)for(let o=-1;o<2;o++)n+=this.breakBlock(t.x+s,t.y+a,t.z+o,n<5);this.snd.play("break");return}if(i?.wide){for(let n=-1;n<2;n++)for(let s=-1;s<2;s++){let a=t.ny?[n,0,s]:t.nx?[0,n,s]:[n,s,0];this.breakBlock(t.x+a[0],t.y+a[1],t.z+a[2],!0)}this.snd.play("break");return}this.breakBlock(t.x,t.y,t.z,!0)&&(this.snd.play("break"),this.sound={x:e.x,z:e.z,t:this.clock})}breakBlock(t,e,i,n){let s=this.world,a=s.get(t,e,i),o=Ct[a&255];if(!o||o.shape==="water"||o.name==="bedrock")return 0;let c=a>>8;if(s.set(t,e,i,0),o.shape==="door"&&s.set(t,e+(c&8?-1:1),i,0),o.name==="bed"){let u=qi[c&3],f=c&4?1:-1;s.id(t+u[0]*f,e,i+u[1]*f)===ue.bed&&s.set(t+u[0]*f,e,i+u[1]*f,0)}let l=s.get(t,e+1,i),h=Ct[l&255];h&&(h.plant||h.name==="torch"||h.name==="carpet")&&this.breakBlock(t,e+1,i,!1);for(let u of[[1,0],[-1,0],[0,1],[0,-1],[0,0]])for(let f of u[0]||u[1]?[0]:[1])if(s.id(t+u[0],e+f,i+u[1])===ue.water&&f>=0&&e<=30){s.set(t,e,i,ue.water);break}if(n&&this.burst(t+.5,e+.5,i+.5,this.blockColor(a),7),this.stat("mine"),this.mode!=="creative"){let u=o.drop||o.name,f=[t,e,i]+"";if(o.leaves?(yt()<.08&&this.drop("apple",1,t+.5,e+.3,i+.5),yt()<.1&&this.drop("stick",1,t+.5,e+.3,i+.5)):o.name==="tall_grass"?yt()<.3&&this.drop("wheat",1,t+.5,e+.3,i+.5):this.drop(u,o.name==="wheat"||o.name==="carrots"?2:1,t+.5,e+.3,i+.5),o.name==="chest")for(let d of this.chestAt(t,e,i))d&&this.drop(d.id,d.n,t+.5,e+.5,i+.5);delete this.chests[f]}return 1}placeHeld(t,e){let i=this.player,n=this.world,s=i.held;if(!s)return;let a=Ot[s.id],o=this.mode==="creative",c=()=>{o||(s.n--,s.n<=0&&(i.inv[i.slot]=null))};if(a.food)return i.food>=20&&i.hp>=20&&!o?this.ui.toast("You are full!"):(i.food=Math.min(20,i.food+a.food),i.hp=Math.min(20,i.hp+1),this.snd.play("eat"),i.swing=1,c());if(s.id==="treat"&&e?.def?.pet)return this.use(t,e);if(a.summon){if(this.giants.length>2)return this.ui.toast("There are already plenty of giants!");i.swing=1;for(let v=0;v<4;v++)this.timers.push([this.clock+v*.35,()=>this.snd.play("thud")]);return this.timers.push([this.clock+1.8,()=>this.spawnGiant("quakehorn")]),c()}if(a.vehicle){this.spawnVehicle(a.vehicle)&&c();return}if(!a.block||!t)return;let l=Ct[a.block],h=Ct[t.v&255],u=t.x,f=t.y,d=t.z;if(h.use&&!this.inp.down("sprint")&&["door","chest","craft"].includes(h.use))return this.use(t,null);if(h.shape==="cross"||h.name==="carpet"||(u+=t.nx,f+=t.ny,d+=t.nz),f<1||f>=96)return this.ui.toast("That is as high as blocks go!");let p=n.id(u,f,d),x=Ct[p];if(x&&x.shape!=="water"&&x.shape!=="cross")return;let m=0;{let v=i.x-(u+.5),M=i.z-(d+.5);m=Math.abs(v)>Math.abs(M)?v>0?1:3:M>0?0:2}(l.name==="ladder"||/^sign_/.test(l.name))&&(t.nx||t.nz)&&(m=t.nx?t.nx>0?1:3:t.nz>0?0:2);let g=l.turn?m:0,_=i.w/2,b=(v,M=1)=>u<i.x+_&&u+1>i.x-_&&d<i.z+_&&d+1>i.z-_&&v<i.y+i.h-.05&&v+M>i.y+.05;if(l.solid&&!i.vehicle&&(b(f)||l.shape==="door"&&b(f+1)))return this.snd.play("no",.6);for(let v of[...this.npcs,...this.animals])if(l.solid&&Math.abs(v.x-u-.5)<.75&&Math.abs(v.z-d-.5)<.75&&v.y<f+1&&v.y+1.5>f)return;if(!(l.plant&&!Ct[n.id(u,f-1,d)]?.solid)){if(l.shape==="door"){if(n.id(u,f+1,d))return;n.set(u,f,d,Zi(l.name,g)),n.set(u,f+1,d,Zi(l.name,g|8))}else if(l.name==="bed"){let v=qi[g],M=u-v[0],w=d-v[1];if(n.id(M,f,w))return this.ui.toast("A bed needs two spaces.");n.set(u,f,d,Zi("bed",g)),n.set(M,f,w,Zi("bed",g|4))}else n.set(u,f,d,Zi(l.name,g));i.swing=1,this.snd.play("place"),this.stat("place"),this.sound={x:i.x,z:i.z,t:this.clock},c(),l.use==="sign"&&this.useSign(u,f,d)}}prompts(t,e){let i=this.player,n="";this.usable=!1,this.near=null;let s=o=>Fe(o,i)<4.6*Math.max(1,i.scale)+(o.w||1),a=e?.kind==="vehicle"?e:null;if(!a&&!(e&&e.kind!=="giant")){let o=3.4*Math.max(1,i.scale*.7);for(let c of this.vehicles){let l=Fe(c,i)-c.def.len*c.size*.22;l<o&&Math.abs(c.y-i.y)<3+i.scale&&(o=l,a=c)}a&&t&&Ct[t.v&255].use&&t.t<3.4&&(a=null)}if(e&&s(e)&&e.kind==="npc")n=e.shop?"Shop":"Talk to "+e.name;else if(e&&s(e)&&e.kind==="animal")n=e.def.pet?e.owned?e.stay?"Come with me":"Stay here":"Give a treat":e.def.gift&&e.gift<=0?{cow:"Get milk",sheep:"Get wool",pig:"Pet the pig",chicken:"Get an egg"}[e.type]:"Pet it";else if(e&&e.kind==="giant"&&Fe(e,i)<14&&this.mode!=="survival")n="Say hi to "+e.name;else if(a&&s(a))this.near=a,n="Drive the "+a.def.label.toLowerCase();else if(t){let o=Ct[t.v&255];n={door:t.v>>8&4?"Close door":"Open door",chest:"Open chest",craft:"Craft",bed:"Sleep",sit:"Sit down",sign:"Read the sign",berries:"Pick berries",snack:"Get a snack"}[o.use]||""}this.usable=!!n,this.ui.prompt(n,"use")}use(t,e){let i=this.player,n=this.world;if(e?.kind==="npc"&&Fe(e,i)<6*Math.max(1,i.scale)){if(e.talk=1,e.friend=null,e.shop)return this.ui.show("shop",e.shop);this.stat("friend");let o=e.quest?e.quest[2]:i.scale>3?"Whoa! You are GIANT!":this.rain>.5?"I brought my umbrella today!":ce(yt,op).replace("{t}",this.world.gen.townAt(e.x,e.z)?.name||"JaceCraft");return this.ui.show("talk",{npc:e,text:o})}if(e?.kind==="animal"&&Fe(e,i)<6*Math.max(1,i.scale)){if(e.love=1,this.snd.animal(e.def.snd,1),e.def.pet)return e.owned?(e.stay=!e.stay,this.ui.toast(e.stay?"Good "+e.type+". Stay!":"Come on, let's go!")):this.mode==="creative"||i.count("treat")?(this.mode!=="creative"&&i.take("treat",1),e.owned=e.keep=!0,this.stat("pet"),this.ui.toast("This "+e.type+" is your pet now!")):this.ui.toast("It wants a pet treat. Food shops sell them.");e.def.gift&&e.gift<=0&&(e.gift=45,this.mode!=="creative"&&(this.give(e.def.gift,e.type==="sheep"?3:1),this.ui.toast("You got "+Ot[e.def.gift].label.toLowerCase()+"!",null,e.def.gift)));return}if(e?.kind==="giant"&&this.mode!=="survival"&&Fe(e,i)<16){e.roar();return}if(this.near)return this.enterCar(this.near);if(!t)return;let s=Ct[t.v&255],a=[t.x,t.y,t.z]+"";switch(i.swing=.6,s.use){case"door":{let o=t.v>>8,c=o&8?t.y-1:t.y;for(let l of[c,c+1]){let h=n.get(t.x,l,t.z);Ct[h&255]?.shape==="door"&&n.set(t.x,l,t.z,h^1024)}return this.snd.play("door")}case"chest":return this.chest=this.chestAt(t.x,t.y,t.z),this.chestKey=a,this.snd.play("door"),this.ui.sel=null,this.ui.show("chest");case"craft":return this.mode==="creative"?(this.ui.tab_=0,this.ui.show("bag")):(this.ui.tab_=1,this.ui.show("bag"));case"sign":return this.useSign(t.x,t.y,t.z);case"sit":return i.x=t.x+.5,i.z=t.z+.5,i.y=t.y+.55,i.box()&&(i.y=t.y+1.01),i.yaw=[0,Math.PI/2,Math.PI,-Math.PI/2][t.v>>8&3],this.ui.toast("Ahh, comfy!");case"bed":return i.home={x:i.x,y:i.y,z:i.z},this.night?(xe("#fade").classList.add("on"),this.timers.push([this.clock+.9,()=>{this.time=.04,i.hp=20,xe("#fade").classList.remove("on"),this.ui.toast("Good morning!"),this.stat("night")}])):this.ui.toast("You will wake up here if you lose your hearts.");case"berries":case"snack":{if(this.picked??={},this.picked[a]>this.clock)return this.ui.toast(s.use==="snack"?"Nothing left. Check again later.":"No berries yet. Wait a little.");this.picked[a]=this.clock+50;let o=s.use==="snack"?ce(yt,["apple","milk","carrot","bread"]):"berries";return this.give(o,s.use==="snack"?1:2),this.snd.play("pop"),this.ui.toast("You got "+Ot[o].label.toLowerCase()+"!",null,o)}}}useSign(t,e,i){let n=[t,e,i]+"";if(this.signs[n]&&this.signRead!==n)return this.signRead=n,this.ui.toast(this.signs[n]);this.signRead=null,this.ui.show("sign",{key:n,text:this.signs[n]})}chestAt(t,e,i){let n=[t,e,i]+"";if(this.chests[n])return this.chests[n];let s=Array(18).fill(null);if(!this.world.edits.get(ai(t>>4,i>>4))?.has(e*256+(i&15)*16+(t&15))){let o=[["apple",3],["bread",2],["coin",6],["iron",3],["torch",6],["gold",2],["gem",1],["ruby",1],["treat",2],["coal",5],["cake",1],["stone_sword",1],["iron_pick",1],["beacon_lens",1]];for(let c=0;c<5;c++){let[l,h]=ce(yt,o);s[yt()*18|0]={id:l,n:1+(yt()*h|0),...Ot[l].dur?{d:Ot[l].dur}:{}}}}return this.chests[n]=s}closeChest(){this.chest=null,this.ui.sel=null}doneQuest(t){let e=t.quest;this.mode!=="creative"&&this.player.take(e[0],e[1]),t.quest=null,t.talk=3,this.stat("helper"),this.give("coin",4),this.give(ce(yt,["gem","cake","glow","iron"]),1),this.ui.closeAll(),this.snd.play("win",.7),this.ui.toast(t.name+" gave you coins and a present.","Thank you!","coin")}damage(){let t=this.player;return(Ot[t.held?.id]?.dmg||2)*(t.scale>2?3:1)}attack(t,e=this.damage(),i=7){let n=this.player,s=Math.max(.1,Fe(t,n)),a=(t.x-n.x)/s,o=(t.z-n.z)/s;n.swing=1,this.snd.play("hit"),t.hurt?(t.hurt(e),t.hostile&&t.knock(a,o,i),this.burst(t.x-a*(t.w||1)/2,n.y+n.eye,t.z-o*(t.w||1)/2,16777215,5),this.wear()):t.kind==="vehicle"?(t.kx+=a*i*.5,t.kz+=o*i*.5,t.ai=null):(t.knock(a,o,i*.7),t.kind==="npc"&&yt()<.5&&this.ui.toast(t.name+": Hey, that tickles!"))}slash(){let t=this.player,e=t.scale,i=3.8*e;if(this.slashT>this.clock)return;this.slashT=this.clock+.3,t.swing=1,this.snd.play("slash");let n=this.mk(this.arcG,16777215,.85);n.position.set(t.x,t.y+t.h*.6,t.z),n.rotation.set(0,t.yaw-.5,0),n.rotation.order="YXZ",n.rotation.x=.12-t.pitch*.4,this.shots=this.shots.filter(s=>{let a=Math.hypot(s.x-t.x,s.z-t.z)<i+1;return a&&this.burst(s.x,s.y,s.z,s.c,5),!a}),this.addFx(n,.2,(s,a)=>{n.scale.setScalar(i*(.7+a*.35)),n.rotation.y=t.yaw+.7-a*1.4,n.material.opacity=.85*(1-a)}),this.cone(t.x,t.z,t.yaw,i,1.05,this.damage()*1.1,8)}mega(){let t=this.player,e=t.scale;if(this.megaT>this.clock)return this.slash();this.megaT=this.clock+1.6,this.stat("slash"),t.swing=1,this.snd.play("mega"),this.shake(.25);let i=new Ii,n=[16769643,16742972,16777215].map((f,d)=>{let p=this.mk(this.arcG,f,.9-d*.15);return p.scale.setScalar(1-d*.12),p.position.y=d*.04,i.add(p),p}),s=t.yaw,a=Math.sin(s),o=Math.cos(s),c=new Set,l=this.damage()*2.6,h=t.x,u=t.z;i.rotation.set(0,s,.18,"YXZ"),this.addFx(i,.75,(f,d,p)=>{let x=30*e**.5;h+=a*x*p,u+=o*x*p;let m=(3+d*3.5)*e;i.position.set(h-a*m*.6,t.y+t.h*.55,u-o*m*.6),i.scale.setScalar(m),n.forEach(g=>g.material.opacity=(1-d)*.9);for(let g of[...this.gloops,...this.giants,...this.npcs,...this.animals,...this.vehicles])!c.has(g)&&g!==t.vehicle&&Math.hypot(g.x-h,g.z-u)<m*.8+(g.w||1)/2&&Math.abs(g.y-t.y)<6*e&&(c.add(g),this.attack(g,l,16));for(let g=-3;g<=3;g++)for(let _=0;_<3*e;_++)this.cut(Math.floor(h+o*g*m/4),Math.floor(t.y+_),Math.floor(u-a*g*m/4),!0)})}cut(t,e,i,n){let s=this.world.get(t,e,i),a=Ct[s&255];a&&(a.leaves||a.plant||n&&/_log$/.test(a.name))&&!this.world.edits.get(ai(t>>4,i>>4))?.has(e*256+(i&15)*16+(t&15))&&!this.world.gen.col(t,i).town&&this.breakBlock(t,e,i,yt()<.5)}cone(t,e,i,n,s,a,o){let c=this.player,l=0;for(let h of[...this.gloops,...this.giants,...this.npcs,...this.animals])Math.hypot(h.x-t,h.z-e)-(h.w||1)*(h.size||1)/2<n&&Math.abs(He(i,Math.atan2(h.x-t,h.z-e)))<s&&Math.abs(h.y-c.y)<4*c.scale+2&&l++<14&&this.attack(h,a,o);for(let h=-2;h<=2;h++)for(let u=1;u<=n;u++)for(let f=0;f<2*c.scale;f++)this.cut(Math.floor(t+Math.sin(i+h*.35)*u),Math.floor(c.y+f),Math.floor(e+Math.cos(i+h*.35)*u),!1)}enterCar(t){let e=this.player;if(e.scale>2&&t.size<e.scale*.5)return this.ui.toast("You are too big! Tap Normal first, or make the car big too.");t.parkKey&&(this.taken.add(t.parkKey),t.parkKey=null),t.ai=null,t.halt=0,t.keep=!0,t.driver=!0,t.t=0,e.vehicle=t,e.fly=!1,this.vLook=0,e.pitch=-.18,this.snd.play("door"),this.stat("enter"),this.stat(t.def.boat?"sail":"drive"),this.outline.visible=!1,this.ui.modeUI(),this.ui.prompt("Get out"),this.ui.toast(t.def.boat?"Ahoy, Captain!":"Vroom! "+(this.inp.mode==="touch"?"Tap Get out":"Press "+this.inp.label("use"))+" to hop out.")}leaveCar(){let t=this.player,e=t?.vehicle;if(!e)return;let i=e.size;t.vehicle=null,e.driver=!1,e.t=0,t.yaw=e.yaw;let n=!1;for(let[s,a]of[[1.9,0],[-1.9,0],[0,-e.def.len/2-.8],[0,e.def.len/2+.8],[0,0]]){t.x=e.x+(Math.cos(e.yaw)*s+Math.sin(e.yaw)*a)*i,t.z=e.z+(-Math.sin(e.yaw)*s+Math.cos(e.yaw)*a)*i;let o=this.world.ground(t.x,e.y+1.2,t.z,1.5,6);if(t.y=o??e.y+e.h,!s&&!a&&(t.y=e.y+e.h*i),!t.box()){n=!0;break}}n||(t.y=this.world.top(t.x,t.z)),t.vx=t.vy=t.vz=0,t.fallFrom=null,this.ui.modeUI(),this.snd.play("door"),this.snd.engine(!1,0)}driving(t){let e=this.player,i=e.vehicle,n=this.inp;if(n.hit("use")||n.hit("tap")&&!1)return this.leaveCar();let s=he((n.down("gas")||n.down("jump")?1:0)-(n.down("brake")?1:0)+(n.stick||n.mode==="keys"?n.my:0),-1,1),a=i.x,o=i.z;i.drive(t,Math.abs(s)<.12?0:s,-n.mx);let c=Math.hypot(i.x-a,i.z-o);this.stat("drove",c),this.vLook+=n.lx,n.lx&&(this.lookT=1.4),e.pitch=he(e.pitch+n.ly,-.9,.5),n.lx=n.ly=0,this.lookT=(this.lookT||0)-t,this.lookT<0&&(this.vLook*=1-Math.min(1,t*3),e.pitch=Lt(e.pitch,-.2,Math.min(1,t*2))),e.x=i.x,e.z=i.z,e.y=i.y,e.yaw=i.yaw+this.vLook,n.hit("horn")&&(i.def.siren&&(i.sirenOn=!i.sirenOn),this.snd.play("honk")),i.sirenOn&&this.clock-(this.sirT||0)>.55&&(this.sirT=this.clock,this.sirB=!this.sirB,this.snd.tone(this.sirB?660:880,.5,{type:"triangle",v:.06,a:.05})),this.snd.engine(!0,Math.abs(i.speed)),Math.abs(i.speed)>9&&yt()<t*12&&!i.def.boat&&this.burst(i.x-Math.sin(i.yaw)*2,i.y+.2,i.z-Math.cos(i.yaw)*2,13616040,1,1.5),i.floating&&Math.abs(i.speed)>2&&yt()<t*25&&this.burst(i.x-Math.sin(i.yaw)*1.8,i.y+.1,i.z-Math.cos(i.yaw)*1.8,14217471,2,3)}ahead(t){let e=this.player,i=e.x+Math.sin(e.yaw)*t,n=e.z+Math.cos(e.yaw)*t;return{x:i,z:n,y:this.world.ground(i,e.y+3,n,6,24)??this.world.top(i,n)}}addVehicle(t,e,i,n,s=0){let a=new Bs(this,t,e,i,n,s);return a.keep=!0,this.vehicles.push(a),a}limit(t,e){let i=t.filter(n=>n.keep&&!n.owned&&!n.driver);for(;i.length>=e;){let n=i.shift();t.splice(t.indexOf(n),1),this.burst(n.x,n.y+1,n.z,16777215,8)}}spawnVehicle(t){this.limit(this.vehicles,24);let e=this.player,i=Hn[t],n=this.ahead(5*Math.max(1,e.scale*.5)+i.len/2);if(i.boat){let a=null;for(let o=4;o<34&&!a;o+=1.5)for(let c=-.9;c<=.9&&!a;c+=.3){let l=e.x+Math.sin(e.yaw+c)*o,h=e.z+Math.cos(e.yaw+c)*o;this.world.id(Math.floor(l),30,Math.floor(h))===ue.water&&(a={x:l,z:h,y:30+.6})}if(!a)return this.ui.toast("Stand near water and look at it to make a boat."),!1;n=a}let s=this.addVehicle(t,n.x,n.y+.4,n.z,e.yaw+Math.PI/2);return e.scale>2&&(s.size=e.scale*.8),this.burst(n.x,n.y+1,n.z,16769643,16),this.snd.play("pop"),s}tutorialCar(){let t=this.player;if(this.vehicles.some(i=>i.type==="sport"&&Fe(i,t)<25))return;for(let i=6;i<24;i+=2)for(let n=0;n<6.3;n+=.5){let s=t.x+Math.sin(t.yaw+n)*i,a=t.z+Math.cos(t.yaw+n)*i,o=this.world.gen.col(Math.floor(s),Math.floor(a));if(o.road&&o.road<3&&Math.abs(this.world.top(s,a)-t.y)<2){let c=this.addVehicle("sport",s,o.h+1.1,a,o.road===1?0:Math.PI/2);return c.color=14172988,this.burst(s,o.h+2,a,16769643,20)}}let e=this.spawnVehicle("sport");e&&(e.color=14172988)}spawnGiant(t){if(this.giants.filter(n=>n.state!=="dying").length>=4){this.ui.toast("Four giants is the most! Send some home first.");return}let e=this.ahead(t==="beacon"?22:28),i=new Gs(this,t,e.x,e.y,e.z);i.keep=!0,i.yaw=i.a=this.player.yaw+Math.PI,this.giants.push(i),this.burst(e.x,e.y+2,e.z,t==="beacon"?16769162:12159743,30,9),this.shake(.4),this.snd.play("quake",.5),this.stat(t),this.ui.toast(t==="beacon"?"An old lighthouse that learned to walk!":"The crystal beast. Jump over its purple rings!",t==="beacon"?"Big Beacon":"Quakehorn")}spawnAnimal(t){this.limit(this.animals,40);let e=this.ahead(4),i=new ds(this,t,e.x,e.y+.1,e.z);i.keep=!0,this.animals.push(i),this.snd.animal(i.def.snd,1),this.burst(e.x,e.y+.6,e.z,16769643,10)}spawnPeople(t){this.limit(this.npcs,48-t);let e=this.player,i=this.world.gen.townAt(e.x,e.z);for(let n=0;n<t;n++){let s=this.ahead(4+yt()*5),a=s.x+(t>1?yt()*7-3.5:0),o=s.z+(t>1?yt()*7-3.5:0),c=new Os(this,i,a,this.world.ground(a,s.y+2,o,3,12)??s.y,o);c.keep=!0,this.npcs.push(c)}this.snd.play("pop")}giantControl(t){if(t==="nomobs"){for(let e of this.gloops)this.burst(e.x,e.y+e.h/2,e.z,16777215,8),e.dead=!0;return this.shots=[],this.battle&&this.endBattle(),this.snd.play("shrink")}if(t==="vanish"){for(let e of this.giants)e.state!=="dying"&&(this.burst(e.x,e.y+5,e.z,16777215,26,9),e.dead=!0);return this.boss=null,this.snd.play("shrink")}if(!this.giants.length)return this.ui.toast("No giants here yet. Make one!");for(let e of this.giants)if(t==="roar")e.roar();else{let i=this.ahead(18);e.x=i.x+(yt()-.5)*8,e.z=i.z+(yt()-.5)*8,e.y=i.y,e.go("rise"),e.said=!1}}power(t){let e=this.player;switch(t){case"big":if(e.vehicle&&this.leaveCar(),e.want>1)return this.power("normal");e.grow(6),this.stat("big"),this.camMode===0&&(this.camMode=1,this.camAuto=!0),this.ui.toast("You are HUGE! Mind the houses.","BIG!");break;case"normal":e.want!==1&&e.grow(1),this.camAuto&&(this.camMode=0,this.camAuto=!1);for(let i of[this.npcs,this.animals,this.vehicles,this.giants,this.gloops])for(let n of i)n.sizeTo&&(n.sizeTo=n.base||1);break;case"bigit":{let i=this.tent;if(!i){let n=16;for(let s of[this.npcs,this.animals,this.vehicles,this.giants])for(let a of s){let o=Fe(a,e),c=Math.abs(He(e.yaw,Math.atan2(a.x-e.x,a.z-e.z)));a!==e.vehicle&&o*(1+c)<n&&(n=o*(1+c),i=a)}}if(!i)return this.ui.toast("Look at a car, animal, person or giant first.");if(i.keeper)return this.ui.toast("The shop roof is too low for that!");i.sizeTo=Math.min(i.kind==="giant"?2.2:5,(i.sizeTo||i.size)*(i.kind==="giant"?1.5:2.4)),i.keep=!0,i.ai&&(i.ai=null),this.snd.play("grow"),this.stat("bigit");break}case"fly":if(this.mode!=="creative")return this.ui.toast("Flying works in Creative.");e.vehicle&&this.leaveCar(),e.fly=!e.fly,e.fly&&(e.y+=.3,e.vy=5,this.stat("fly")),this.ui.modeUI();break;case"mega":this.megaT=0,this.mega();break;case"day":this.time=.1;break;case"night":this.time=.72;break;case"rain":this.rainWant=this.rainWant>.5?0:1,this.weatherT=150}this.ui.modeUI()}command(t){let e=t.trim().toLowerCase().replace(/\s+/g," ");if(!e)return;if(this.mode!=="creative")return this.ui.closeAll(),this.ui.toast("Slash commands work in Creative.");let i={"/big":"big","//big":"bigit","/normal":"normal","//normal":"normal","/fly":"fly","/day":"day","/night":"night","/rain":"rain","/slash":"mega"};if(i[e])return this.ui.closeAll(),e==="/big"&&this.player.want>1?void 0:this.power(i[e]);if(e==="/battle"||e==="/fight")return this.ui.closeAll(),this.startBattle("waves");let n=e.match(/^\/spawn (?:big )?(\w+)$/);if(n){let s=n[1];if(s==="beacon"||s==="quakehorn")return this.ui.closeAll(),this.spawnGiant(s);if(zi[s])return this.ui.closeAll(),this.spawnMob(s);if(Hn[s])return this.ui.closeAll(),this.spawnVehicle(s);if(Gn[s])return this.ui.closeAll(),this.spawnAnimal(s);if(s==="person"||s==="people")return this.ui.closeAll(),this.spawnPeople(s==="people"?12:1)}this.snd.play("no"),this.ui.toast("Try /big, //big, /normal, /fly, /spawn beacon or /spawn quakehorn")}startGhost(t){this.area=null,this.ghost={k:t,rot:0,dy:0,seed:yt()*1e9|0,pal:yt()*Rn.length|0,lift:0};let e=this.player.yaw;this.ghost.rot=fn(Math.round(e/(Math.PI/2))+2,4),this.ghostBP(),xe("#ghostbar").hidden=!1,this.ui.prompt(""),this.ui.toast("Look where it should go, then tap Put it here.")}ghostBP(){let t=this.ghost;t.bp=(t.clip||Ra[t.k](_i(t.seed),Rn[t.pal])).rot(t.rot),t.front=t.rot&3}ghostMove(){let t=this.ghost,e=this.player,i=this.dir(),n=t.bp,s=this.world.ray(e.x,e.y+e.eye,e.z,...i,46),a=Math.max(n.w,n.d)/2+5,o=qi[fn(Math.round(e.yaw/(Math.PI/2)),4)],c,l,h;if(s){c=s.x+(o[0]?o[0]*n.w/2:0),l=s.z+(o[1]?o[1]*n.d/2:0),h=s.y;let u=Ct[s.v&255];(u.plant||u.leaves)&&(h=this.world.top(s.x,s.z,s.y)-1)}else c=e.x+Math.sin(e.yaw)*a,l=e.z+Math.cos(e.yaw)*a,h=this.world.top(c,l)-1;t.x=Math.round(c-n.w/2),t.z=Math.round(l-n.d/2),t.y=he(h+t.dy+t.lift,n.base+1,94),this.showBox(t.x,t.y-n.base+(t.lift?0:1+n.base),t.z,n.w,n.h-n.base-1+(t.lift?1:0),n.d,t.front)}showBox(t,e,i,n,s,a,o){let c=this.boxLines;c.visible=!0;for(let l of[this.boxFace,this.boxEdge])l.scale.set(n+.04,s+.04,a+.04),l.position.set(t+n/2,e+s/2,i+a/2);if(this.arrow.visible=o!==void 0,o!==void 0){let l=qi[o];this.arrow.position.set(t+n/2+l[0]*(n/2+1.2),e+.8,i+a/2+l[1]*(a/2+1.2)),this.arrow.rotation.y=o*Math.PI/2,this.arrow.scale.setScalar(1.4)}}record(t){let e=this.world,i=[];return t((s,a,o,c)=>{let l=e.get(s,a,o);l!==c&&e.set(s,a,o,c)&&i.push(s,a,o,l)}),this.undo.push(i),this.undo.length>6&&this.undo.shift(),i.length/4}placeGhost(){let t=this.ghost,e=t.bp,i=this.world,n=this.player;if(!i.loaded(t.x,t.z)||!i.loaded(t.x+e.w,t.z+e.d))return this.ui.toast("Too far away. Come a bit closer.");this.record(a=>{for(let o=0;o<e.d;o++)for(let c=0;c<e.w;c++){let l=t.x+c,h=t.z+o;for(let u=-e.base;u<e.h-e.base;u++){let f=t.y+u,d=e.get(c,u,o);f<1||f>=96||(d!==yi?a(l,f,h,d):!t.lift&&u>0&&i.get(l,f,h)&&a(l,f,h,0))}if(!t.lift)for(let u=0;u<9;u++){let f=t.y-u,d=e.get(c,-u,o);if(f<1)break;if(!(d!==yi&&u<=e.base)){if(Ct[i.id(l,f,h)]?.solid){if(u)break;continue}a(l,f,h,u?ue.dirt:ue.grass)}}}}),this.snd.play("place"),this.snd.play("win",.5),this.burst(t.x+e.w/2,t.y+3,t.z+e.d/2,16769643,30,10),t.clip||this.stat("house"),this.stat("place"),this.endGhost();let s=0;for(;n.box()&&s++<96;)n.y+=1}endGhost(){this.ghost=null,this.boxLines.visible=!1,xe("#ghostbar").hidden=!0,this.inp.hits.clear()}tool_(t){if(t==="undo"){let e=this.undo.pop();if(!e)return this.ui.toast("Nothing to undo.");for(let i=e.length-4;i>=0;i-=4)this.world.set(e[i],e[i+1],e[i+2],e[i+3]);return this.snd.play("shrink"),this.ui.toast("Undone!")}if(t==="area")return this.endGhost(),this.area={a:null},this.ui.toast("Tap Place on the first corner.");t==="paste"&&this.clip&&(this.startGhost("house"),this.ghost.clip=this.clip,this.ghost.lift=1,this.ghost.rot=0,this.ghostBP())}areaStep(t){let e=this.area,i=this.inp;if(i.hit("mine"))return this.area=null,this.boxLines.visible=!1,this.ui.toast("Area cancelled.");if(t&&(e.a?this.areaBox(e.a,t):this.showBox(t.x,t.y,t.z,1,1,1),i.hit("place")))if(!e.a)e.a={x:t.x,y:t.y,z:t.z},this.snd.play("pop"),this.ui.toast("Now tap Place on the other corner.");else{e.b={x:t.x,y:t.y,z:t.z};let n=this.areaSize();if(n[0]*n[1]*n[2]>6e4||Math.max(...n)>64)return e.b=null,this.ui.toast("That is too big. Pick a closer corner.");this.ui.show("area")}}areaR(t=this.area.a,e=this.area.b){return[Math.min(t.x,e.x),Math.min(t.y,e.y),Math.min(t.z,e.z),Math.max(t.x,e.x),Math.max(t.y,e.y),Math.max(t.z,e.z)]}areaBox(t,e){let i=this.areaR(t,e);this.showBox(i[0],i[1],i[2],i[3]-i[0]+1,i[4]-i[1]+1,i[5]-i[2]+1)}areaSize(){let t=this.areaR();return[t[3]-t[0]+1,t[4]-t[1]+1,t[5]-t[2]+1]}areaDo(t){if(!this.area?.b)return;let e=this.areaR(),i=this.areaSize(),n=this.world;if(this.area=null,this.boxLines.visible=!1,t==="no")return;if(t==="copy"){let o=new Ce(i[0],i[1],i[2]);for(let c=0;c<i[1];c++)for(let l=0;l<i[2];l++)for(let h=0;h<i[0];h++)o.data[o.i(h,c,l)]=n.get(e[0]+h,e[1]+c,e[2]+l);return this.clip=o,this.ui.toast("Copied! Use Paste in Builder tools.")}let s=0;if(t==="fill"){let o=Ot[this.player.held?.id];if(!o?.block||!Ct[o.block].cube&&Ct[o.block].shape!=="water")return this.ui.toast("Hold a full block first.");s=o.block}let a=this.record(o=>{for(let c=Math.max(1,e[1]);c<=e[4];c++)for(let l=e[2];l<=e[5];l++)for(let h=e[0];h<=e[3];h++)o(h,c,l,s)});this.stat("place"),this.snd.play("place"),this.ui.toast(a+" blocks changed."),this.player.box()&&(this.player.y=n.top(this.player.x,this.player.z))}goTo(t,e,i){let n=this.player;this.leaveCar(),n.x=t,n.z=i,n.y=e??90,n.vx=n.vy=n.vz=0,this.state="loading",this.root.classList.add("loading"),xe("#loadname").textContent="Zooming there";let s=performance.now(),a=()=>{if(this.world.update(n.x,n.z,24),xe("#bar").style.width=Math.min(95,(performance.now()-s)/20)+"%",!this.world.ready(n.x,n.z,2)&&performance.now()-s<2e4)return setTimeout(a,0);(e===void 0||n.box())&&(n.y=this.world.top(n.x,n.z)+.05),n.fallFrom=null,this.state="play",this.root.classList.remove("loading"),this.uiChanged()};a()}travel(t){if(this.mode!=="creative")return;if(t==="new"){let n=(yt()*12|0)-6,s=(yt()*12|0)-6,a=this.world.gen.town(n,s);return this.goTo(a.cx+5.5,void 0,a.cz+5.5)}let[e,i]=t.split(",").map(Number);this.goTo(e,void 0,i)}places(){let t=[{name:"Jaceville",x:this.spawnPoint().x,z:this.spawnPoint().z}];this.player.home&&t.push({name:"My bed",x:this.player.home.x,z:this.player.home.z});for(let e of this.found){if(e==="0,0")continue;let[i,n]=e.split(",").map(Number),s=this.world.gen.town(i,n);t.push({name:s.name,x:s.cx+5.5,z:s.cz+5.5})}return t}drawMap(t,e,i){let n=t.getContext("2d"),s=t.width,a=t.height,o=this.world,c=m=>(m-e.x)*i+s/2,l=m=>(m-e.z)*i+a/2;n.fillStyle="#d9c79a",n.fillRect(0,0,s,a),n.fillStyle="rgba(120,90,40,.12)";for(let m=0;m<s;m+=36)for(let g=(m/36&1)*18;g<a;g+=36)n.fillRect(m,g,14,14);n.imageSmoothingEnabled=!1;let h=0,u=Math.floor((e.x-s/2/i)/16),f=Math.floor((e.x+s/2/i)/16),d=Math.floor((e.z-a/2/i)/16),p=Math.floor((e.z+a/2/i)/16);for(let m=u;m<=f;m++)for(let g=d;g<=p;g++){let _=ai(m,g);if(!o.explored.has(_))continue;let b=this.mapCache.get(_);if(!b){if(h++>700)continue;b=document.createElement("canvas"),b.width=b.height=8;let v=b.getContext("2d");for(let M=0;M<8;M++)for(let w=0;w<8;w++){let y=o.gen.mapColor(m*16+M*2+1,g*16+w*2+1);v.fillStyle="#"+y.toString(16).padStart(6,"0"),v.fillRect(M,w,1,1)}this.mapCache.set(_,b)}n.drawImage(b,Math.floor(c(m*16)),Math.floor(l(g*16)),Math.ceil(16*i)+1,Math.ceil(16*i)+1)}n.textAlign="center",n.font='800 22px ui-rounded,"Arial Rounded MT Bold",system-ui,sans-serif',n.lineWidth=6,n.strokeStyle="#fff6df",n.fillStyle="#17233f";for(let m of this.found){let[g,_]=m.split(",").map(Number),b=o.gen.town(g,_);n.strokeText(b.name,c(b.cx),l(b.cz-b.half)-8),n.fillText(b.name,c(b.cx),l(b.cz-b.half)-8)}for(let m of this.giants)n.fillStyle=m.boss?"#8a5cf5":"#e08a1c",n.beginPath(),n.arc(c(m.x),l(m.z),12,0,7),n.fill(),n.stroke();for(let m of this.vehicles)m.keep&&(n.fillStyle="#d8433c",n.fillRect(c(m.x)-5,l(m.z)-5,10,10));let x=this.player;n.save(),n.translate(c(x.x),l(x.z)),n.rotate(-x.yaw+Math.PI),n.fillStyle="#2f7de0",n.strokeStyle="#fff",n.lineWidth=4,n.beginPath(),n.moveTo(0,-18),n.lineTo(13,14),n.lineTo(0,7),n.lineTo(-13,14),n.closePath(),n.stroke(),n.fill(),n.restore(),h>700&&setTimeout(()=>{this.ui.name==="map"&&this.ui.redrawMap()},30)}paintCards(t){this.cards??={};let e=[...t],i=()=>{let n=performance.now();for(;e.length&&performance.now()-n<14;){let s=e.shift();if(!s.isConnected)return;let a=s.dataset.art;if(!this.cards[a]){let o=document.createElement("canvas");o.width=150,o.height=100,this.art(o,a),this.cards[a]=o}s.getContext("2d").drawImage(this.cards[a],0,0)}e.length&&setTimeout(i,0)};i()}art(t,e){let i=t.getContext("2d"),[n,s]=e.split(":"),a=[];if(n==="m"&&["roar","call","bye"].includes(s)){i.fillStyle="#17233f",i.font="900 40px ui-rounded,system-ui,sans-serif",i.textAlign="center",i.fillText({roar:"ROAR",call:"HERE",bye:"BYE!"}[s],75,64);return}if(n==="b"){let g=Ra[s](_i(5),Rn[s.length%6]),_={},b=(v,M,w)=>{let y=g.get(v,M,w);return y!==yi&&y&&Ct[y&255].shape!=="cross"&&!Ct[y&255].clear};for(let v=s==="base"?-8:0;v<g.h-g.base;v++)for(let M=0;M<g.d;M++)for(let w=0;w<g.w;w++){let y=g.get(w,v,M);if(y===yi||!y){v===0&&s!=="base"&&a.push([w,0,M,w+1,1,M+1,7979088]);continue}b(w+1,v,M)&&b(w,v+1,M)&&b(w,v,M+1)||a.push([w,v,M,w+1,v+1,M+1,_[y]??=this.blockColor(y)])}a.sort((v,M)=>v[0]+v[2]+v[1]-(M[0]+M[2]+M[1]))}else{let g=n==="z"?zi[s].m:n==="m"?s==="beacon"?oh:lh:n==="v"?Hn[s].m:n==="a"?Gn[s].m:Ar,_=n==="v"?{c:Hn[s].col??14172988,s1:16726832,s2:5213695}:n==="z"?{c:7327850,c2:4892746}:n==="m"?{eye:16773288,cry:12159743}:n==="p"?ah(_i(+s+3)):{},b=[];for(let v=0;v<(n==="p"?+s:1);v++)g.forEach((M,w)=>{let y=M.up===void 0?[v*.8,0,-v*.5]:b[M.up];if(b[w]=[y[0]+M.p[0],y[1]+M.p[1],y[2]+M.p[2]],!(M.n==="umb"||M.n==="tool"))for(let S of M.b){let R=typeof S[6]=="string"?_[S[6]]:S[6];if(R==null)continue;let A=b[w];a.push([A[0]+S[0]-S[3]/2,A[1]+S[1]-S[4]/2,A[2]+S[2]-S[5]/2,A[0]+S[0]+S[3]/2,A[1]+S[1]+S[4]/2,A[2]+S[2]+S[5]/2,R])}});a.sort((v,M)=>v[3]<=M[0]+.01||v[4]<=M[1]+.01||v[5]<=M[2]+.01?-1:M[3]<=v[0]+.01||M[4]<=v[1]+.01||M[5]<=v[2]+.01?1:v[3]+v[4]+v[5]-(M[3]+M[4]+M[5]))}let o=(g,_,b)=>[(g-b)*.866,(g+b)*.5-_],c=1e9,l=1e9,h=-1e9,u=-1e9;for(let g of a)for(let[_,b]of[o(g[0],g[1],g[5]),o(g[3],g[1],g[2]),o(g[3],g[1],g[5]),o(g[0],g[4],g[2])])c=Math.min(c,_),h=Math.max(h,_),l=Math.min(l,b),u=Math.max(u,b);let f=Math.min(142/(h-c),92/(u-l)),d=75-(c+h)/2*f,p=50-(l+u)/2*f,x=(g,_)=>`rgb(${(g>>16&255)*_|0},${(g>>8&255)*_|0},${(g&255)*_|0})`,m=(g,_,...b)=>{i.fillStyle=i.strokeStyle=x(g,_),i.lineWidth=.6,i.beginPath(),b.forEach((v,M)=>{let[w,y]=o(...v);M?i.lineTo(d+w*f,p+y*f):i.moveTo(d+w*f,p+y*f)}),i.closePath(),i.fill(),i.stroke()};for(let[g,_,b,v,M,w,y]of a)m(y,1,[g,M,b],[v,M,b],[v,M,w],[g,M,w]),m(y,.84,[g,_,w],[v,_,w],[v,M,w],[g,M,w]),m(y,.66,[v,_,b],[v,_,w],[v,M,w],[v,M,b])}populate(){let t=this.player,e=this.world.gen,i=vu[this.set.quality],n=this.degrade>=1?.6:1,s=e.townAt(t.x,t.z,40),a=this.viewR*16,o=(h,u)=>h.filter(f=>f.dead?!1:f.keep||f.driver?!0:Fe(f,t)<u);this.npcs=o(this.npcs,Math.min(84,a)),this.animals=o(this.animals,Math.min(90,a)),this.gloops=this.gloops.filter(h=>!h.dead&&(h.keep||h.battle||Fe(h,t)<66)),this.giants=o(this.giants,110),this.vehicles=this.vehicles.filter(h=>!h.dead&&(h.keep||h.driver||Fe(h,t)<Math.min(100,a+4)));let c=this.npcs.filter(h=>!h.keeper&&!h.keep).length,l=(h,u)=>{let f=h+yt()*(u-h),d=yt()*6.28;return[t.x+Math.sin(d)*f,t.z+Math.cos(d)*f]};if(s){let h=Math.round((s.type==="village"?.55:1)*i.npc*n*(this.night?.25:this.rain>.5?.6:1));for(let u=0;u<4&&this.npcs.filter(f=>!f.keeper&&!f.keep).length<h;u++){let[f,d]=l(c<h/2?6:20,58),p=Math.round((d-s.cz)/Se),x=s.cz+p*Se+(yt()<.5?-4:5.2);if(Math.abs(p)>s.n/2||Math.abs(f-s.cx)>s.half-3||!this.world.loaded(f,x))continue;let m=this.world.ground(f,s.level+2,x,1,4);if(m===null||Math.abs(m-s.level-1)>.6)continue;let g=new Os(this,s,f,m,x);yt()<.16&&(g.quest=ce(yt,lp)),this.npcs.push(g)}for(let u of s.keepers||[])if(Math.hypot(u.x-t.x,u.z-t.z)<50&&!this.npcs.some(f=>f.keeper===u)&&this.world.loaded(u.x,u.z)){let f=new Os(this,s,u.x,s.level+1,u.z);f.keeper=u,f.shop=u.shop,f.yaw=u.yaw,this.npcs.push(f)}if(s.cars.forEach((u,f)=>{let d=s.key+":"+f;if(Math.hypot(u.x-t.x,u.z-t.z)<Math.min(80,a-8)&&!this.taken.has(d)&&!this.vehicles.some(p=>p.parkKey===d)&&this.world.loaded(u.x,u.z)){let p=_i(wa(d+this.world.gen.seed)),x=new Bs(this,u.kind||ce(p,["car","car","pickup","jeep","taxi","sport","car","monster"]),u.x,s.level+1,u.z,u.yaw);x.color=x.def.col??ce(p,[14172988,3829712,15855592,5746762,15764018,8736964,3519416]),x.parkKey=d,this.vehicles.push(x)}}),s.barnyard&&this.animals.filter(u=>u.farm).length<6&&Math.hypot(s.barnyard.x-t.x,s.barnyard.z-t.z)<70){let u=new ds(this,ce(yt,["cow","sheep","pig","chicken"]),s.barnyard.x+yt()*6-3,s.level+1.1,s.barnyard.z+yt()*5-2);u.farm=!0,this.animals.push(u)}if(this.animals.filter(u=>u.type==="dog"||u.type==="cat").length<3){let[u,f]=l(18,45),d=e.col(Math.floor(u),Math.floor(f));d.town&&d.walk&&this.animals.push(new ds(this,yt()<.6?"dog":"cat",u,s.level+1,f))}}if(this.vehicles.filter(h=>h.ai).length<i.cars*n*(this.night?.5:1))for(let h=0;h<6;h++){let[u,f]=l(28,Math.min(80,a-10)),d=e.col(Math.floor(u),Math.floor(f));if(!d.road||d.road===3||!this.world.loaded(u,f))continue;let p=d.road===1,x;if(d.town){let b=p?d.town.cx:d.town.cz;x=b+Math.round(((p?u:f)-b)/Se)*Se+.5}else x=d._c+.5;let m=p?yt()<.5?0:2:yt()<.5?1:3,g=qi[m],_=new Bs(this,ce(yt,["car","car","car","taxi","pickup","bus","jeep","police","ambulance","fire","sport"]),p?x-g[1]*1.8:u,d.h+1,p?f:x+g[0]*1.8,Math.atan2(g[0],g[1]));if(!this.vehicles.some(b=>Fe(b,_)<9)){_.ai={d:m,lane:x,v:6+yt()*3},_.speed=5,this.vehicles.push(_);break}}if(this.animals.filter(h=>!h.farm&&!h.owned).length<i.wild+3)for(let h=0;h<3;h++){let[u,f]=l(24,Math.min(64,a-10)),d={...e.col(Math.floor(u),Math.floor(f))};if(d.town||d.road||d.h<=30||!this.world.loaded(u,f))continue;let p=Object.keys(Gn).filter(m=>Gn[m].biomes.includes(d.biome));if(!p.length)continue;let x=this.world.top(u,f);Math.abs(x-d.h-1)>1||this.animals.push(new ds(this,ce(yt,p),u,x,f))}if(this.wildMobs(l,n),this.set.wild&&this.state==="play"&&!this.giants.length&&this.clock>50&&(this.giantT=(this.giantT??60)-.5)<0){this.giantT=90+yt()*120;let[h,u]=l(42,Math.min(60,a-12)),f={...e.col(Math.floor(h),Math.floor(u))},d=e.featuresNear(t.x-40,t.z-40,t.x+40,t.z+40).some(p=>["cabin","ruin","base"].includes(p.type));if(!f.town&&f.td>24&&f.h>30&&this.world.loaded(h,u)&&(f.biome==="forest"||f.biome==="snow"||f.biome==="mountain"||d)){let p=new Gs(this,f.biome==="mountain"&&yt()<.5?"quakehorn":"beacon",h,this.world.top(h,u),u);this.giants.push(p),this.ui.toast(p.boss?"The ground is shaking...":"A light is moving out there...")}}if(this.state==="play"){let h=e.townAt(t.x,t.z);h&&this.inTown!==h.key?(this.inTown=h.key,this.found.has(h.key)||(this.found.add(h.key),h.key!=="0,0"&&this.stat("town")),this.ui.toast({village:"A quiet village",town:"A busy town",city:"A big city"}[h.type],h.name)):h||(this.inTown=null);for(let u of e.featuresNear(t.x,t.z,t.x,t.z))if(Math.hypot(u.x+u.w/2-t.x,u.z+u.d/2-t.z)<12){let f=u.x+":"+u.z;this.wildSeen!==f&&(this.wildSeen=f,this.stat("wild"),this.ui.toast({cabin:"An abandoned cabin",ruin:"An old tower",waterfall:"A waterfall!",camp:"Someone was camping here",mine:"An old mine. What is down there?",base:"Hm, strange rocks. Is that a hatch?",treehouse:"A tree house!"}[u.type]))}t.y<14&&this.stat("deep"),t.y>62&&t.ground&&this.stat("high");for(let u of this.giants)Fe(u,t)<45&&this.stat(u.type)}}gunStep(t,e,i,n){let s=this.player,a=this.clips[i]??={n:e.clip,wait:0,load:0};if(a.wait-=t,a.load>0){a.load-=t,a.load<=0&&(a.n=e.clip,this.snd.play("reload")),xe("#cross").style.setProperty("--p",1-a.load/1.1);return}if(xe("#cross").style.setProperty("--p",0),!n)return a.n<e.clip&&a.wait<-2.5&&(a.n=e.clip),this.ammoUI(a,e);if(a.wait>0)return;a.wait=1/e.rate,(this.mode!=="creative"||e.clip<10)&&a.n--,a.n<=0&&(a.load=1.1),this.ammoUI(a,e),this.kick=1;let o=Math.max(1,s.scale),c=this.dir(),l=s.y+s.eye,h=this.damageGun(e),[u,f,d]=c,p=.15;for(let g of[...this.gloops,...this.giants]){if(g.dead||g.state==="dying")continue;let _=g.x-s.x,b=g.y+g.h*(g.size||1)*.5-l,v=g.z-s.z,M=Math.hypot(_,b,v);if(M>46*o)continue;let w=Math.acos(he((_*c[0]+b*c[1]+v*c[2])/M,-1,1)),y=Math.atan(g.w*(g.size||1)*.5/M),S=Math.max(0,w-y);if(S<p){let R=this.world.ray(s.x,l,s.z,_/M,b/M,v/M,M);if(R&&R.t<M-g.w)continue;p=S,u=_/M,f=b/M,d=v/M}}let x=-Math.cos(s.yaw)*.28*o,m=Math.sin(s.yaw)*.28*o;for(let g=0;g<(e.n||1);g++){let _=e.spread||0,b=()=>(yt()+yt()-1)*_*1.6,v=u+b(),M=f+b(),w=d+b();this.bolts.push({x:s.x+x+c[0]*.7*o,y:l-.22*o,z:s.z+m+c[2]*.7*o,vx:v*e.speed,vy:M*e.speed,vz:w*e.speed,t:(e.range||60)/e.speed,G:e,D:h,S:o,hit:new Set})}this.snd.tone(e.pitch*(.95+yt()*.1),e.boom?.3:.11,{to:e.pitch*.35,type:e.boom?"sawtooth":"square",v:e.rate>8?.05:.08}),e.kick&&(this.snd.hiss(.14,{f:900,to:200,v:.22}),this.shake(.05)),this.camMode&&this.burst(s.x+x+c[0]*1.1*o,l-.2*o+c[1]*o,s.z+m+c[2]*1.1*o,e.c,2,2),this.stat("blast"),this.sound={x:s.x,z:s.z,t:this.clock}}damageGun(t){return t.dmg*(this.player.scale>2?2.5:1)}ammoUI(t,e){let i=t.load>0?"Reloading":this.mode==="creative"&&e.clip>=10?"":t.n+" / "+e.clip;if(i!==this.ammoT){this.ammoT=i;let n=xe("#ammo");n.hidden=!i,n.textContent=i}}stepBolts(t){let e=this.world;for(let i=this.bolts.length;i--;){let n=this.bolts[i],s=n.G;n.t-=t;let a=Math.max(1,Math.ceil(s.speed*t/.7)),o=n.t<0;for(let c=0;c<a&&!o;c++){n.x+=n.vx*t/a,n.y+=n.vy*t/a,n.z+=n.vz*t/a;let l=s.s*n.S*.6+.12;for(let h of[...this.gloops,...this.giants]){let u=h.size||1;if(!(n.hit.has(h)||h.dead||h.state==="dying"||Math.hypot(h.x-n.x,h.z-n.z)>h.w*u/2+l||n.y<h.y-l||n.y>h.y+h.h*u+l)&&(n.hit.add(h),s.boom||this.zap(h,n,n.D),!s.pierce)){o=!0;break}}for(let h=this.shots.length;h--&&!o;){let u=this.shots[h];Math.hypot(u.x-n.x,u.y-n.y,u.z-n.z)<u.s+l+.25&&(this.burst(u.x,u.y,u.z,u.c,6),this.shots.splice(h,1))}if(!o){let h=e.get(Math.floor(n.x),Math.floor(n.y),Math.floor(n.z)),u=Ct[h&255];u&&u.solid&&!u.leaves&&e.hits(n.x-.05,n.y-.05,n.z-.05,n.x+.05,n.y+.05,n.z+.05)&&(o=!0)}}o&&(this.bolts.splice(i,1),s.boom?this.boom(n):n.t>0&&this.burst(n.x,n.y,n.z,s.c,3,3))}}zap(t,e,i){let n=e.G,s=Math.hypot(e.vx,e.vz)||1;t.hurt(i),t.hostile&&t.knock(e.vx/s,e.vz/s,n.kick?4:1.2),n.slow&&t.kind==="mob"&&(t.cold=n.slow),this.burst(e.x,e.y,e.z,n.c,4,3),this.clock-(this.hitT||0)>.06&&(this.hitT=this.clock,this.snd.play("hit",.45));let a=xe("#dot");a.classList.remove("hitm"),a.offsetWidth,a.classList.add("hitm")}boom(t){let e=t.G.boom*Math.sqrt(t.S),i=this.snd.near(Math.hypot(t.x-this.player.x,t.z-this.player.z),60);this.snd.play("boom",Math.max(.3,i)),this.shake(.3*i),this.burst(t.x,t.y,t.z,16742972,22,11),this.burst(t.x,t.y,t.z,16769643,16,8);let n=this.mk(this.boomG??=new Rs(1,1),16761404,.8);n.position.set(t.x,t.y,t.z),this.addFx(n,.32,(s,a)=>{n.scale.setScalar(e*(.3+a*.8)),n.material.opacity=.8*(1-a)});for(let s of[...this.gloops,...this.giants]){let a=s.size||1,o=Math.hypot(s.x-t.x,s.y+s.h*a*.5-t.y,s.z-t.z)-s.w*a/2;if(o<e&&!s.dead&&s.state!=="dying"&&(s.hurt(t.D*(1-Math.max(0,o)/e*.5)),s.hostile)){let c=Math.hypot(s.x-t.x,s.z-t.z)||1;s.knock((s.x-t.x)/c,(s.z-t.z)/c,11)}}}arm(t){let e=this.player,i=e.inv.findIndex((o,c)=>c<9&&o?.id===t);if(i>=0){e.slot=i;return}let n=e.inv.findIndex((o,c)=>o?.id===t),s=e.inv.findIndex((o,c)=>c<9&&!o);s<0&&(s=e.slot);let a=e.inv[s];e.inv[s]=n>=0?e.inv[n]:{id:t,n:1},n>=0?e.inv[n]=a:a&&this.mode!=="creative"&&!this.stow(e.inv,a)&&this.drop(a.id,a.n,e.x,e.y+1,e.z),e.slot=s}bar(t,e,i,n,s){let a=this.batch,o=[0,.7,1.1,2.6][s],c=[0,.09,.12,.24][s],l=this.cam.rotation.y;Ti.makeRotationY(l),Ti.setPosition(t,e,i),a.box(Ti.elements,0,0,0,o+c*.6,c*1.6,.02,1516351,1),a.box(Ti.elements,-o*(1-n)/2,0,.02,Math.max(.01,o*n),c,.02,n>.5?7331919:n>.25?16237882:16732224,1)}spot(t,e){let i=this.player,n=this.world,s=i.y<n.gen.col(Math.floor(i.x),Math.floor(i.z)).h-7;for(let a=0;a<14;a++){let o=t+yt()*(e-t),c=yt()*6.28,l=i.x+Math.sin(c)*o,h=i.z+Math.cos(c)*o;if(n.loaded(l,h)){if(!s){let u=n.ground(l,i.y+6,h,6,30)??n.top(l,h);if(n.id(Math.floor(l),Math.floor(u),Math.floor(h))===ue.water||n.hits(l-.4,u+.05,h-.4,l+.4,u+1.8,h+.4))continue;return{x:l,y:u,z:h}}for(let u=0;u<12;u++){let f=Math.floor(i.y)+(u&1?-(u>>1):u>>1),d=Math.floor(l),p=Math.floor(h);if(Ct[n.id(d,f-1,p)]?.solid&&!n.id(d,f,p)&&!n.id(d,f+1,p))return{x:d+.5,y:f,z:p+.5,cave:!0}}}}return null}addMob(t,e,i={}){let n=t==="gloop"?new Rr(this,e.x,e.y+.1,e.z):new Ia(this,t,e.x,e.y+(zi[t].fly||.1),e.z);return e.cave&&(n.under=!0),Object.assign(n,i),this.gloops.push(n),this.burst(e.x,e.y+1,e.z,n.def?.col||7327850,10),n}replace(t,e=10,i=20){let n=this.spot(e,i);n&&(t.x=n.x,t.y=n.y+(t.def?.fly||0),t.z=n.z,t.vy=0,t.birth=0,this.burst(n.x,n.y+1,n.z,t.def?.col||7327850,8))}spawnMob(t){if(this.mode==="peaceful")return this.ui.toast("Monsters stay away in Peaceful. Try Creative or Survival.");let e=zi[t],i=e?.tier||1,n=[0,4,2,1][i];if(this.gloops.length>45)return this.ui.toast("That is a LOT of monsters! Beat some first.");for(let s=0;s<n;s++){let a=this.ahead(i===3?15:8);a.x+=(yt()-.5)*n*1.6,a.z+=(yt()-.5)*n*1.6,this.addMob(t,a,{keep:!0})}this.snd.play("pop"),this.ui.toast(e?e.label+(n>1?" x"+n:"")+"! Get ready!":"Gloops!")}wildMobs(t,e){let i=this.set,n=this.player;if(this.state!=="play"||this.mode==="peaceful"||!i.monsters||!i.mobs||this.battle||this.clock<12)return;let s=this.world,a=n.y<s.gen.col(Math.floor(n.x),Math.floor(n.z)).h-7;if(s.gen.townAt(n.x,n.z,6)&&!a)return;let c=[0,5,12,24][i.mobs]*(this.night||a?1:.55)*e*(this.mode==="creative"?.7:1),l=this.gloops.filter(b=>!b.keep).length;if(l>=c||yt()>(this.night||a?.6:.3))return;let h=this.spot(17,32);if(!h)return;let u=s.gen.col(Math.floor(h.x),Math.floor(h.z));if(!h.cave&&(u.town||u.td<8))return;let f=h.cave?"cave":u.biome==="road"?"plains":u.biome,d=this.gloops.filter(b=>b.def?.tier===3).length,p=yt(),x=p<.56?1:p<.93||d||h.cave?2:3,m=fh(x).filter(b=>zi[b].biomes.includes(f));if(x===1&&(yt()<.3||!m.length))return this.addMob("gloop",h);if(!m.length)return;let g=ce(yt,m),_=x===1?2+(yt()*3|0):zi[g].pack||1;for(let b=0;b<_&&l+b<c;b++)this.addMob(g,{...h,x:h.x+(h.cave?0:b*.9)})}killed(t){this.stat("kills"),t.def?.tier===3&&(this.stat("bigone"),this.battle||this.ui.toast("You beat "+t.def.label+"!"))}stepShots(t){let e=this.player,i=this.world,n=this.shots;for(let s=n.length;s--&&n===this.shots;){let a=n[s];a.t-=t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let o=Math.abs(a.x-e.x)<e.w/2+a.s*.6&&Math.abs(a.z-e.z)<e.w/2+a.s*.6&&a.y>e.y-a.s&&a.y<e.y+e.h+a.s;o&&this.hurt(a.dmg,a.from,5),(o||a.t<0||Ct[i.id(Math.floor(a.x),Math.floor(a.y),Math.floor(a.z))]?.solid)&&(this.burst(a.x,a.y,a.z,a.c,6),n.splice(s,1))}}startBattle(t){let e=this.pickGun;if(this.mode==="peaceful")return this.ui.toast("Battles work in Creative and Survival.");if(this.set.monsters===0&&this.setting("monsters",1),this.leaveCar(),this.gloops=this.gloops.filter(i=>i.keep),this.shots=[],this.battle={kind:t,wave:0,queue:[],rest:1.6},this.player.fly=!1,this.ui.modeUI(),this.snd.play("roar",.5),this.ui.toast("Get ready. Here they come!",t==="waves"?"Monster battle!":{small:"Swarm!",medium:"Monster gang!",big:"Big brawl!"}[t]),e==="sword"){let i=this.player.inv.findIndex((n,s)=>s<9&&n&&Ot[n.id].tool==="sword");i>=0&&(this.player.slot=i)}else this.arm(e&&(this.mode==="creative"||e==="zap_blaster"||this.player.has(e))?e:"zap_blaster");this.waveUI()}waveList(t){let e=[],i=(n,s)=>{for(let a=0;a<s;a++)e.push(n===1&&yt()<.25?"gloop":ce(yt,fh(n)))};return i(1,3+Math.min(12,Math.round(t*1.5))),i(2,Math.max(0,t-1)),i(3,Math.floor(t/3)),t===5&&e.push("kinggloop"),t===8&&e.push("stormwing"),t===10&&e.push("quakehorn"),e}stepBattle(t){let e=this.battle;if(e.rest!==void 0){if((e.rest-=t)>0)return;e.rest=void 0,e.wave++;let a=(o,c)=>Array.from({length:c},()=>ce(yt,fh(o)));e.queue=e.kind==="waves"?this.waveList(e.wave):e.kind==="small"?a(1,24):e.kind==="medium"?a(2,10):a(3,4),e.kind==="waves"&&this.ui.toast("Wave "+e.wave,e.wave===10?"LAST WAVE!":"Here they come!"),this.waveUI();return}for(let a of[...this.gloops,...this.giants])if(a.battle&&!a.dead&&a.state!=="dying"){let o=Fe(a,this.player),c=o>19||Math.abs(a.y-this.player.y)>14;a.lastHp!==a.hp||a.state==="wind"||o<6&&!c?(a.lastHp=a.hp,a.farT=0):a.farT=(a.farT||0)+t,a.farT>(c?6:9)&&(a.farT=0,this.replace(a,7,13))}let i=this.gloops.filter(a=>a.battle&&!a.dead).length+this.giants.filter(a=>a.battle&&a.state!=="dying").length,n=this.set.quality==="low"?10:16;if(e.gap=(e.gap||0)-t,e.queue.length&&i<n&&e.gap<0){e.gap=.35;let a=this.spot(9,20);if(a){let o=e.queue.shift();if(o==="quakehorn"){let c=new Gs(this,o,a.x,a.y,a.z);c.battle=!0,c.hp=c.max=110,this.giants.push(c)}else this.addMob(o,a,{battle:!0})}}let s=i+e.queue.length;if(s!==e.left&&(e.left=s,this.waveUI()),!s){if(e.kind!=="waves"||e.wave>=10)return this.snd.play("win"),this.reward(e.kind==="waves"?20:8),e.kind==="waves"&&(this.stat("wave10"),this.drop("quake_crystal",3,this.player.x,this.player.y+2,this.player.z)),this.ui.toast("Every monster is gone. Amazing!","You won the battle!"),this.endBattle();e.wave===5&&this.stat("wave5"),this.reward(2+e.wave);let a={2:"scatter_blaster",3:"freeze_blaster",4:"turbo_blaster",6:"rocket_blaster",8:"star_blaster"}[e.wave];a&&!this.player.has(a)&&this.give(a)&&this.timers.push([this.clock+1.2,()=>this.ui.toast("You won a "+Ot[a].label.toLowerCase()+"!","New blaster!",a)]),this.player.hp=Math.min(20,this.player.hp+6),this.snd.play("win",.7),this.ui.toast("Next wave in a moment...","Wave "+e.wave+" done!"),e.rest=4.5,e.left=void 0,this.waveUI()}}reward(t){let e=this.player;this.drop("coin",t,e.x+1,e.y+2,e.z),yt()<.6&&this.drop(ce(yt,["bread","cake","apple","pie"]),2,e.x-1,e.y+2,e.z)}endBattle(t){this.battle=null;for(let e of this.gloops)e.battle&&(this.burst(e.x,e.y+e.h/2,e.z,16777215,6),e.dead=!0);for(let e of this.giants)e.battle&&e.state!=="dying"&&(e.dead=!0);this.shots=[],t&&this.ui.toast("Battle stopped. Take a rest!"),this.waveUI()}waveUI(){let t=xe("#wave"),e=this.battle;if(t&&(t.hidden=!e,xe("#game").classList.toggle("fighting",!!e),e)){let i=e.left??e.queue.length;t.textContent=(e.kind==="waves"?e.wave?"Wave "+e.wave+" of 10":"Get ready":"Battle")+(i?", "+i+" left":"")}}loop(t){if(requestAnimationFrame(n=>this.loop(n)),this.lost)return;let e=(t-this.lastT)/1e3;this.lastT=t;let i=he(e,.001,.05);try{this.frame(i,e),this.err=0}catch(n){console.error(n),this.err=(this.err||0)+1,this.err===1&&this.ui.toast("Oops, a little hiccup. Keep playing!")}}frame(t,e){let i=this.player,n=this.world,s=this.state==="play",a=s&&this.ui.open;if(this.state==="loading"){this.draw(0);return}this.inp.poll(t,this.ui.open?this.ui:null,!!i.vehicle),s&&!a&&this.controls(),this.governor(e,a),!a&&this.state!=="leaving"&&this.step(t,s),n.update(i.x,i.z,a?3:this.inp.mode==="touch"?5:7),this.draw(t),this.inp.rel.clear(),this.snd.music(this.night,!!this.nearestGiant(i.x,i.z,45)&&s),s&&!a&&(this.saveT-=t)<0&&(this.saveT=20,this.save())}controls(){let t=this.inp,e=this.ui;if(t.hit("pause"))return e.show("pause");if(t.hit("inv"))return e.tab_=0,e.sel=null,e.show("bag");if(t.hit("map"))return e.show("map");if(t.hit("fight"))return this.battle?this.endBattle(!0):e.show("fight");if((t.hit("build")||t.hit("command"))&&this.mode==="creative")return e.tab_=t.kb.has("command")?5:0,e.show("make");t.hit("cam")&&(this.camMode=(this.camMode+1)%3,this.camAuto=!1),t.hit("power")&&(this.mode==="creative"?this.power("big"):e.toast("Giant power works in Creative."))}step(t,e){let i=this.player;this.clock+=t;let n=this.time;this.time=(this.time+t/1200)%1,this.time<n&&e&&this.stat("night"),this.night=this.sky.el<-.02,(this.weatherT-=t)<0&&(this.weatherT=110+yt()*200,this.rainWant=yt()<.24?1:0),this.rain=Lt(this.rain,this.rainWant,Math.min(1,t*.5)),this.rain<.03&&!this.rainWant&&(this.rain=0),this.snd.rain(e&&!i.under?this.rain*(this.coldHere?.15:1):0),this.rain>.8&&!this.coldHere&&yt()<t*.02&&e&&this.snd.play("thunder",.6);for(let l=this.timers.length;l--;)this.timers[l][0]<this.clock&&this.timers.splice(l,1)[0][1]();if(e){let l=Math.abs(this.inp.lx)+Math.abs(this.inp.ly);if(l&&this.tut.on("look",l),this.inp.hits.has("jump")&&this.tut.on("jump"),i.vehicle)this.driving(t),i.update(t,this.inp);else{let h=i.fly;i.update(t,this.inp),h!==i.fly&&this.ui.modeUI(),!i.dead&&this.state==="play"&&this.hands(t)}}if(this.state!=="play"&&this.state!=="title")return;let s=this.viewR*16+8,a=l=>{for(let h=l.length;h--;){let u=l[h];if(u.dead){l.splice(h,1);continue}u.sizeTo&&(u.size=Lt(u.size,u.sizeTo,Math.min(1,t*4)),Math.abs(u.size-u.sizeTo)<.02&&(u.size=u.sizeTo,u.size===(u.base||1)&&(u.sizeTo=0)));let f=Fe(u,i);if(!(f>s||!this.world.loaded(u.x,u.z)))if(f>45&&u.kind!=="giant"&&u.kind!=="vehicle"){if(u.skip=(u.skip||0)+t,u.skip<.1)continue;u.update(Math.min(.12,u.skip)),u.skip=0}else u.update(t)}};a(this.npcs),a(this.animals),a(this.vehicles),a(this.giants),a(this.gloops),(this.spawnT-=t)<0&&(this.spawnT=.5,this.populate(),this.coldHere=this.world.gen.climate(i.x,i.z)[0]<-.2);let o=null,c=60;for(let l of this.giants){let h=Fe(l,i);h<c&&(this.mode==="survival"||l.woke)&&l.state!=="dying"&&(c=h,o=l)}this.boss=o;for(let l=this.drops.length;l--;){let h=this.drops[l];h.t+=t;let u=Math.hypot(h.x-i.x,h.y-i.y-.8,h.z-i.z);if(u<2.6+i.scale&&h.t>.4){let f=t*12/u;h.x+=(i.x-h.x)*f,h.y+=(i.y+.8-h.y)*f,h.z+=(i.z-h.z)*f,u<.8+i.scale*.3&&this.stow(i.inv,{id:h.id,n:h.n,...Ot[h.id].dur?{d:Ot[h.id].dur}:{}})&&(this.snd.play("pop",.8),this.drops.splice(l,1))}else{h.vy-=18*t;let f=this.world.ground(h.x,h.y,h.z,.5,3);h.y+=h.vy*t,f!==null&&h.y<f+.15&&(h.y=f+.15,h.vy=0,h.vx*=.8,h.vz*=.8),h.x+=h.vx*t,h.z+=h.vz*t,h.t>240&&this.drops.splice(l,1)}}this.stepShots(t),this.stepBolts(t),this.kick=Math.max(0,(this.kick||0)-t*7),this.battle&&e&&this.stepBattle(t);for(let l=this.parts.length;l--;){let h=this.parts[l];if((h.t-=t)<0){this.parts.splice(l,1);continue}h.vy-=12*t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t}for(let l=this.fx.length;l--;){let h=this.fx[l];h.t+=t,h.t>=h.life?(this.scene.remove(h.m),h.m.traverse(u=>u.material?.dispose()),this.fx.splice(l,1)):h.f(h,h.t/h.life,t)}e&&this.ui.hud()}governor(t,e){if(this.fa=Lt(this.fa||.033,Math.min(t,.2),.03),this.set.fps){let n=Math.round(1/this.fa);n!==this.fn&&(this.fn=n,xe("#fps").textContent=n+" fps")}else this.fn&&(this.fn=0,xe("#fps").textContent="");if(!this.set.auto||e||document.hidden||this.state!=="play")return this.slow=this.quick=0;let i=1/this.fa;i<28?(this.slow=(this.slow||0)+t,this.quick=0):i>52?(this.quick=(this.quick||0)+t,this.slow=0):this.slow=Math.max(0,(this.slow||0)-t),this.slow>4&&(this.degrade||0)<4&&(this.degrade=(this.degrade||0)+1,this.slow=0,this.resize()),this.quick>45&&this.degrade>0&&(this.degrade--,this.quick=0,this.resize())}camera(t){let e=this.cam,i=this.player,n=this.world;if(this.state==="title"){let g=n.gen.town(0,0),_=performance.now()/26e3;e.position.set(g.cx+Math.sin(_)*46,g.level+25,g.cz+Math.cos(_)*46),e.lookAt(g.cx,g.level+5,g.cz);return}let s=i.scale,a=i.x,o=i.y+i.eye,c=i.z,l=0,h=i.yaw,u=i.pitch;if(i.vehicle){let g=i.vehicle;o=g.y+(g.h+.9)*g.size,l=(4.5+g.def.len*.75)*g.size}else this.camMode?(l=4.6*s,o=i.y+i.h*1.02,this.camMode===2&&(h+=Math.PI,u=-u)):this.set.shake&&(o+=Math.sin(i.anim*2)*.035*i.bob*s);let f=Math.sin(h)*Math.cos(u),d=Math.sin(u),p=Math.cos(h)*Math.cos(u);if(l){let g=n.ray(a,o,c,-f,-d,-p,l+.3),_=g?Math.max(.6,g.t-.35):l;this.camDist=_<this.camDist?_:Lt(this.camDist,_,Math.min(1,t*6)),a-=f*this.camDist,o-=d*this.camDist,c-=p*this.camDist}let x=this.shakeV;this.shakeV=Math.max(0,x-t*1.4);let m=performance.now()/1e3;e.position.set(a+Math.sin(m*47)*x*.12,o+Math.sin(m*61)*x*.14,c),e.rotation.set(u,h+Math.PI,Math.sin(m*39)*x*.015)}draw(t){let e=this.player,i=this.cam,n=this.batch;this.camera(t),i.updateMatrixWorld(),Ke.uTime.value=(Ke.uTime.value+t)%3600;let s=this.world.id(Math.floor(i.position.x),Math.floor(i.position.y),Math.floor(i.position.z))===ue.water;s!==this.wasUnder&&(this.wasUnder=s,s?Ke.uFogR.value.set(2,26):this.range()),this.sky.update(this.time,this.rain,this.coldHere,i.position,s),this.frustum.setFromProjectionMatrix(this.pm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));let a=this.viewR*16,o=0,c=this.sph??=new Li,l=(p,x)=>(c.center.set(p.x,p.y+x*.7,p.z),c.radius=x,this.frustum.intersectsSphere(c)),h=(p,x,m,g)=>{o<160&&(this.sm.makeScale(g,1,g),this.sm.setPosition(p,x+.035,m),this.shadows.setMatrixAt(o++,this.sm))};n.begin();let u=(p,x,m,g)=>{for(let _ of p){let b=Fe(_,e);b>Math.min(g,a)||!l(_,x*_.size)||(n.light(_.lightUp(t),_.flash),_.draw(n),b<40&&!_.air&&!_.floating&&h(_.x,_.y,_.z,m*_.size))}};u(this.npcs,1.4,.42,84),u(this.animals,1.4,.55,80),u(this.vehicles,4,1.7,110);for(let p of this.gloops){let x=Fe(p,e);x>Math.min(p.def?.tier===3?120:70,a)||!l(p,(p.vis||1)*p.size)||(n.light(p.lightUp(t),p.flash),p.draw(n),x<40&&p.def?.fly?h(p.x,this.world.top(p.x,p.z,p.y+1),p.z,p.w*.5*p.size):x<40&&!p.air&&h(p.x,p.y,p.z,p.w*.5*p.size))}for(let p of this.bolts){let x=p.G.s*p.S;if(p.G.boom)Ti.makeRotationY(Math.atan2(p.vx,p.vz)),Ti.setPosition(p.x,p.y,p.z),n.box(Ti.elements,0,0,0,x*.6,x*.6,x*1.8,14172988,.4),n.box(Ti.elements,0,0,x,x*.4,x*.4,x*.5,16777215,.6),n.box(Ti.elements,0,0,-x*1.2,x*.5,x*.5,x*.8,16761404,1);else for(let m=0;m<3;m++)n.cube(p.x-p.vx*.012*m,p.y-p.vy*.012*m,p.z-p.vz*.012*m,x*(1-m*.26),m?p.G.c:16777215,1)}for(let p of this.shots)n.cube(p.x,p.y,p.z,p.s,p.c,1),n.cube(p.x-p.vx*.02,p.y-p.vy*.02,p.z-p.vz*.02,p.s*.7,16777215,.8);u(this.giants,9,3.4,200),n.flash=0;let f=this.world.gen.townAt(e.x,e.z,30);if(f){n.light([1,.3]);let p=this.redLight(!0);for(let x=-f.n/2;x<=f.n/2;x++)for(let m=-f.n/2;m<=f.n/2;m++){let g=f.cx+x*Se+.5,_=f.cz+m*Se+.5;if(!(Math.hypot(g-e.x,_-e.z)>60))for(let[b,v]of[[4.3,4.3],[-4.3,-4.3]]){let M=g+b,w=_+v,y=f.level+1;Pr[12]=M,Pr[13]=y,Pr[14]=w,n.box(Pr,0,1.7,0,.16,3.4,.16,3816773),n.box(Pr,0,3.8,0,.44,1.2,.44,2369069);for(let[S,R]of[[1,p],[0,!p]])for(let A of[1,-1]){let D=R?4.15:3.45;n.box(Pr,S?0:A*.23,D,S?A*.23:0,S?.26:.04,.26,S?.04:.26,R?16726832:3989610,1)}}}}n.light([1,.4]);for(let p of this.drops){if(Fe(p,e)>40)continue;let x=this.color(p.id),m=p.y+.12+Math.sin(p.t*3)*.06;Ti.makeRotationY(p.t*2),Ti.setPosition(p.x,m,p.z),Ot[p.id].block?n.box(Ti.elements,0,.1,0,.28,.28,.28,x[0]):(n.box(Ti.elements,0,.1,0,.26,.26,.1,x[0],.3),n.box(Ti.elements,0,.1,0,.12,.12,.13,16777215,.3))}for(let p of this.parts)n.cube(p.x,p.y,p.z,p.s*Math.min(1,p.t*3),p.c,.15);this.state!=="title"&&this.drawMe(n,h),n.end(),this.shadows.count=o,this.shadows.instanceMatrix.needsUpdate=!0;let d=0;for(let p of this.giants)if(!p.boss&&d<3&&p.state!=="dying"&&p.state!=="rise"){let x=this.beams[d++],m=p.lampYaw(),g=8.2*p.size;x.visible=!0,x.position.set(p.x+Math.sin(m)*.8,p.y+g,p.z+Math.cos(m)*.8),x.rotation.set(.24,m,0,"YXZ"),x.material.uniforms.c.value.set(p.state==="chase"||p.state==="wind"?16747082:16771488),x.material.uniforms.a.value=this.night?.55:.2}for(;d<3;d++)this.beams[d].visible=!1;this.r.render(this.scene,i)}gunModel(t,e,i,n,s,a){let o=i.gun,c=i.a,l=i.b,h=15855592,u=2830138,f=o.boom?1.5:o.pierce?1.35:1,d=(p,x,m,g,_,b,v,M=0)=>t.box(e,p*n,x*n,m*s*n,g*n,_*n,b*n,v,M);if(d(0,0,0,.1*f,.12*f,.34,c),d(0,.015,.24,.055*f,.06*f,.2,u),d(0,.015,.35,.085*f,.09*f,.05,a?u:o.c,a?0:.9),d(0,-.11,-.08,.06,.15,.08,l),d(0,-.075,.06,.045,.04,.08,u),d(0,.075*f,-.03,.04,.045,.2,h),d(.052*f,.01,.02,.015,.05,.16,o.c,a?.1:.8),d(-.052*f,.01,.02,.015,.05,.16,o.c,a?.1:.8),o.n>1)for(let p of[-.045,.045])d(p,-.01,.24,.045,.05,.22,l);o.rate>10&&d(0,-.1,.1,.1,.1,.1,l),o.slow&&d(0,.12,.04,.07,.07,.1,14219007,.6),o.pierce&&(d(0,.13,.05,.14,.03,.05,16240198,.4),d(0,.13,.05,.03,.14,.05,16240198,.4)),s<0?(d(0,-.15,-.12,.1,.1,.12,zs.skin),d(.02,-.19,-.28,.12,.12,.26,zs.shirt)):d(0,-.13,-.08,.1,.08,.1,zs.skin)}drawMe(t,e){let i=this.player,n=i.vehicle,s=i.held,a=i.scale;t.light(this.world.light(i.x,i.y+i.h*.6,i.z),i.hurtT>.4?.7:0);let o=Math.sin(i.swing*Math.PI);if(n||this.camMode){let d=!n&&i.moving?Math.sin(i.anim)*.9:0,p=Ot[s?.id],x=s?this.color(s.id):null,m=p?.tool,g={...zs,handle:m?9067059:null,blade:m?x[0]:null,guard:m?7029797:null},_=this.camMode===2?0:i.pitch*.6,b=n?{legL:[-1.45],legR:[-1.45],armL:[-1.1],armR:[-1.1],head:[0,he(-He(n.yaw,i.yaw),-1,1)*-1],umb:null,tool:null}:{legL:[d],legR:[-d],armL:[-d,0,.06],armR:[d*.8-o*1.9-(s?.25:0),o*.5,-.06],head:[-_],umb:null,tool:m?[0]:null};if(p?.gun&&!n?(b.armR=[-1.5-i.pitch*.9+(this.kick||0)*.3,0,0],b.armL=[-1.35-i.pitch*.9,-.5,0]):i.fly&&!n&&(b.armL=[-.4,0,1.2],b.armR=[-.4-o,0,-1.2]),n){let v=n.def.seat,M=n.size,w=Math.cos(n.yaw),y=Math.sin(n.yaw);t.model(Ar,n.x+(w*v[0]+y*v[2])*M,n.y+(v[1]-.6)*M,n.z+(-y*v[0]+w*v[2])*M,n.yaw,M*.8,b,g)}else t.model(Ar,i.x,i.y,i.z,i.yaw,a,b,g,i.fly&&i.moving?.35:0),p?.gun&&(ji.makeRotationFromEuler(bu.set(-i.pitch*.9,i.yaw,0,"YXZ")),ji.setPosition(i.x-Math.cos(i.yaw)*.33*a,i.y+1.25*a,i.z+Math.sin(i.yaw)*.33*a),this.gunModel(t,ji.elements,p,a*1.5,1)),p?.block&&!m&&(ji.makeRotationY(i.yaw),ji.setPosition(i.x,i.y,i.z),t.box(ji.elements,-.36*a,.92*a,.3*a,.28*a,.28*a,.28*a,x[0])),i.ground&&e(i.x,i.y,i.z,.45*a);return}ji.copy(this.cam.matrixWorld);let c=Math.sin(i.anim)*.018*i.bob,l=a;Lr.makeRotationFromEuler(bu.set(-.5-o*.9,.35+o*.5,.1)),Lr.setPosition((.46-o*.16)*l,(-.42+c+o*.12)*l,(-.86-o*.12)*l),ji.multiply(Lr);let h=ji.elements;if(!s){t.box(h,0,-.06*l,.12*l,.13*l,.13*l,.5*l,zs.skin),t.box(h,0,-.06*l,.3*l,.15*l,.15*l,.3*l,zs.shirt);return}let u=Ot[s.id],f=this.color(s.id);if(u.gun){ji.copy(this.cam.matrixWorld);let d=this.kick||0;Lr.makeRotationFromEuler(bu.set(d*.16+c,.07,0)),Lr.setPosition(.33*l,(-.3+c-d*.01)*l,(-.68+d*.09)*l),ji.multiply(Lr),this.gunModel(t,ji.elements,u,l*.74,-1,this.clips[s.id]?.load>0);return}if(u.tool)u.tool==="sword"?(t.box(h,0,.1*l,-.02*l,.035*l,.2*l,.035*l,9067059),t.box(h,0,.2*l,-.02*l,.04*l,.04*l,.18*l,u.b),t.box(h,0,.46*l,-.02*l,.03*l,.5*l,.09*l,u.a,.15),t.box(h,0,.73*l,-.02*l,.028*l,.06*l,.05*l,u.a,.15)):(t.box(h,0,.2*l,0,.04*l,.62*l,.04*l,9067059),u.wide?t.box(h,0,.52*l,0,.16*l,.17*l,.34*l,u.a,.3):u.tool==="pick"?(t.box(h,0,.5*l,0,.05*l,.07*l,.34*l,u.a),t.box(h,0,.46*l,.18*l,.045*l,.08*l,.06*l,u.b),t.box(h,0,.46*l,-.18*l,.045*l,.08*l,.06*l,u.b)):u.tool==="axe"?t.box(h,0,.44*l,-.09*l,.045*l,.18*l,.15*l,u.a):t.box(h,0,.56*l,0,.03*l,.18*l,.14*l,u.a));else if(u.block){let d=Ct[u.block],p=d.light?.6:0;t.box(h,0,0,0,.2*l,.2*l,.2*l,f[0],p),t.box(h,0,.1*l,0,.202*l,.03*l,.202*l,f[1],p)}else t.box(h,0,.04*l,0,.14*l,.14*l,.06*l,f[0]),t.box(h,.02*l,.07*l,.03*l,.04*l,.04*l,.02*l,16777215)}},Pr=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),Ti=new ie,ji=new ie,Lr=new ie,bu=new Xi;function Y_(r){let t=document.querySelector("#boot")||document.body.appendChild(Object.assign(document.createElement("div"),{id:"boot"}));t.textContent=r}try{let r=new Mu;window.__jc=r}catch(r){console.error(r),Y_("JaceCraft needs 3D graphics (WebGL 2), and this browser did not turn it on. On an iPad, update to a newer iPadOS and open the game in Safari.")}})();
