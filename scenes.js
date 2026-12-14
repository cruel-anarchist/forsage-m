(()=>{var ss=0,os=1,as=2,ls=3,cs=4,hs=5,us=6,fs=7;var ds=300;var Wr=1e3,Jn=1001,Xr=1002;var uo=1006;var fo=1008;var po=1009;var mo=1015;var go=1023;var ti=2300,Wi=2301,Hi=2302,qr=2400,Yr=2401,Zr=2402;var ps="",ue="srgb",Jr="srgb-linear",$r="linear",Gi="srgb";var Kr=35044;var $n=2e3,Qr=2001;var Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Au=Math.PI/180,oa=180/Math.PI;function gi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[t&255]+Xt[t>>8&255]+"-"+Xt[t>>16&15|64]+Xt[t>>24&255]+"-"+Xt[e&63|128]+Xt[e>>8&255]+"-"+Xt[e>>16&255]+Xt[e>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function ut(s,t,e){return Math.max(t,Math.min(e,s))}function aa(s,t){return(s%t+t)%t}function Pr(s,t,e){return(1-e)*s+e*t}function Wn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var N=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ut(this.x,t.x,e.x),this.y=ut(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ut(this.x,t,e),this.y=ut(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ut(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=m;return}if(h!==m||l!==d||c!==f||u!==p){let _=1-a,g=l*d+c*f+u*p+h*m,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let S=Math.sqrt(x),b=Math.atan2(S,g*v);_=Math.sin(_*b)/S,a=Math.sin(a*b)/S}let y=a*v;if(l=l*_+d*y,c=c*_+f*y,u=u*_+p*y,h=h*_+m*y,_===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ut(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($s.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($s.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ut(this.x,t.x,e.x),this.y=ut(this.y,t.y,e.y),this.z=ut(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ut(this.x,t,e),this.y=ut(this.y,t,e),this.z=ut(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ut(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lr=new E,$s=new me,J=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],m=i[0],_=i[3],g=i[6],v=i[1],x=i[4],y=i[7],S=i[2],b=i[5],A=i[8];return r[0]=o*m+a*v+l*S,r[3]=o*_+a*x+l*b,r[6]=o*g+a*y+l*A,r[1]=c*m+u*v+h*S,r[4]=c*_+u*x+h*b,r[7]=c*g+u*y+h*A,r[2]=d*m+f*v+p*S,r[5]=d*_+f*x+p*b,r[8]=d*g+f*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*c-u*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(u*e-i*l)*m,t[5]=(i*r-a*e)*m,t[6]=f*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dr.makeScale(t,e)),this}rotate(t){return this.premultiply(Dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dr=new J;function _o(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function jr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Ks={};function ts(s){s in Ks||(Ks[s]=!0,console.warn(s))}var Qs=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),js=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function la(){let s={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Gi&&(i.r=Be(i.r),i.g=Be(i.g),i.b=Be(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Gi&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ps?$r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ts("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ts("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Jr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:Qs,fromXYZ:js,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:n,transfer:Gi,toXYZ:Qs,fromXYZ:js,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),s}var he=la();function Be(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function In(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Sn,Xi=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sn===void 0&&(Sn=jr("canvas")),Sn.width=t.width,Sn.height=t.height;let i=Sn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Sn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Be(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Be(e[n]/255)*255):e[n]=Be(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ca=0,qi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ca++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ur(i[o].image)):r.push(Ur(i[o]))}else r=Ur(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ur(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xi.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ha=0,Nr=new E,Ln=class s extends Pn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Jn,i=Jn,r=uo,o=fo,a=go,l=po,c=s.DEFAULT_ANISOTROPY,u=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=gi(),this.name="",this.source=new qi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new N(0,0),this.repeat=new N(1,1),this.center=new N(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nr).x}get height(){return this.source.getSize(Nr).y}get depth(){return this.source.getSize(Nr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ds)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wr:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wr:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=ds;Ln.DEFAULT_ANISOTROPY=1;var Je=class{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(de.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(de.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=de.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,de):de.fromBufferAttribute(r,o),de.applyMatrix4(t.matrixWorld),this.expandByPoint(de);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pi.copy(n.boundingBox)),Pi.applyMatrix4(t.matrixWorld),this.union(Pi)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,de),de.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xn),Li.subVectors(this.max,Xn),bn.subVectors(t.a,Xn),wn.subVectors(t.b,Xn),Tn.subVectors(t.c,Xn),Xe.subVectors(wn,bn),qe.subVectors(Tn,wn),on.subVectors(bn,Tn);let e=[0,-Xe.z,Xe.y,0,-qe.z,qe.y,0,-on.z,on.y,Xe.z,0,-Xe.x,qe.z,0,-qe.x,on.z,0,-on.x,-Xe.y,Xe.x,0,-qe.y,qe.x,0,-on.y,on.x,0];return!Fr(e,bn,wn,Tn,Li)||(e=[1,0,0,0,1,0,0,0,1],!Fr(e,bn,wn,Tn,Li))?!1:(Di.crossVectors(Xe,qe),e=[Di.x,Di.y,Di.z],Fr(e,bn,wn,Tn,Li))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,de).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(de).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fe=[new E,new E,new E,new E,new E,new E,new E,new E],de=new E,Pi=new Je,bn=new E,wn=new E,Tn=new E,Xe=new E,qe=new E,on=new E,Xn=new E,Li=new E,Di=new E,an=new E;function Fr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){an.fromArray(s,r);let a=i.x*Math.abs(an.x)+i.y*Math.abs(an.y)+i.z*Math.abs(an.z),l=t.dot(an),c=e.dot(an),u=n.dot(an);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ua=new Je,qn=new E,Or=new E,Yi=class{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ua.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qn.subVectors(t,this.center);let e=qn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(qn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qn.copy(t.center).add(Or)),this.expandByPoint(qn.copy(t.center).sub(Or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};var ne=class s{constructor(t,e,n,i,r,o,a,l,c,u,h,d,f,p,m,_){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,h,d,f,p,m,_)}set(t,e,n,i,r,o,a,l,c,u,h,d,f,p,m,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/En.setFromMatrixColumn(t,0).length(),r=1/En.setFromMatrixColumn(t,1).length(),o=1/En.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,m=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,m=c*h;e[0]=d+m*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,m=c*h;e[0]=d-m*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,m=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+m,e[1]=l*h,e[5]=m*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,m=a*c;e[0]=l*u,e[4]=m-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,m=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+m,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fa,t,da)}lookAt(t,e,n){let i=this.elements;return te.subVectors(t,e),te.lengthSq()===0&&(te.z=1),te.normalize(),Ye.crossVectors(n,te),Ye.lengthSq()===0&&(Math.abs(n.z)===1?te.x+=1e-4:te.z+=1e-4,te.normalize(),Ye.crossVectors(n,te)),Ye.normalize(),Ui.crossVectors(te,Ye),i[0]=Ye.x,i[4]=Ui.x,i[8]=te.x,i[1]=Ye.y,i[5]=Ui.y,i[9]=te.y,i[2]=Ye.z,i[6]=Ui.z,i[10]=te.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],m=n[6],_=n[10],g=n[14],v=n[3],x=n[7],y=n[11],S=n[15],b=i[0],A=i[4],w=i[8],T=i[12],I=i[1],C=i[5],O=i[9],B=i[13],X=i[2],k=i[6],j=i[10],tt=i[14],Y=i[3],Z=i[7],it=i[11],rt=i[15];return r[0]=o*b+a*I+l*X+c*Y,r[4]=o*A+a*C+l*k+c*Z,r[8]=o*w+a*O+l*j+c*it,r[12]=o*T+a*B+l*tt+c*rt,r[1]=u*b+h*I+d*X+f*Y,r[5]=u*A+h*C+d*k+f*Z,r[9]=u*w+h*O+d*j+f*it,r[13]=u*T+h*B+d*tt+f*rt,r[2]=p*b+m*I+_*X+g*Y,r[6]=p*A+m*C+_*k+g*Z,r[10]=p*w+m*O+_*j+g*it,r[14]=p*T+m*B+_*tt+g*rt,r[3]=v*b+x*I+y*X+S*Y,r[7]=v*A+x*C+y*k+S*Z,r[11]=v*w+x*O+y*j+S*it,r[15]=v*T+x*B+y*tt+S*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],m=t[7],_=t[11],g=t[15];return p*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+m*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+_*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+g*(-i*a*u-e*l*h+e*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],m=t[13],_=t[14],g=t[15],v=h*_*c-m*d*c+m*l*f-a*_*f-h*l*g+a*d*g,x=p*d*c-u*_*c-p*l*f+o*_*f+u*l*g-o*d*g,y=u*m*c-p*h*c+p*a*f-o*m*f-u*a*g+o*h*g,S=p*h*l-u*m*l-p*a*d+o*m*d+u*a*_-o*h*_,b=e*v+n*x+i*y+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return t[0]=v*A,t[1]=(m*d*r-h*_*r-m*i*f+n*_*f+h*i*g-n*d*g)*A,t[2]=(a*_*r-m*l*r+m*i*c-n*_*c-a*i*g+n*l*g)*A,t[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*A,t[4]=x*A,t[5]=(u*_*r-p*d*r+p*i*f-e*_*f-u*i*g+e*d*g)*A,t[6]=(p*l*r-o*_*r-p*i*c+e*_*c+o*i*g-e*l*g)*A,t[7]=(o*d*r-u*l*r+u*i*c-e*d*c-o*i*f+e*l*f)*A,t[8]=y*A,t[9]=(p*h*r-u*m*r-p*n*f+e*m*f+u*n*g-e*h*g)*A,t[10]=(o*m*r-p*a*r+p*n*c-e*m*c-o*n*g+e*a*g)*A,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*A,t[12]=S*A,t[13]=(u*m*i-p*h*i+p*n*d-e*m*d-u*n*_+e*h*_)*A,t[14]=(p*a*i-o*m*i-p*n*l+e*m*l+o*n*_-e*a*_)*A,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,m=o*u,_=o*h,g=a*h,v=l*c,x=l*u,y=l*h,S=n.x,b=n.y,A=n.z;return i[0]=(1-(m+g))*S,i[1]=(f+y)*S,i[2]=(p-x)*S,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+g))*b,i[6]=(_+v)*b,i[7]=0,i[8]=(p+x)*A,i[9]=(_-v)*A,i[10]=(1-(d+m))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=En.set(i[0],i[1],i[2]).length(),o=En.set(i[4],i[5],i[6]).length(),a=En.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],pe.copy(this);let c=1/r,u=1/o,h=1/a;return pe.elements[0]*=c,pe.elements[1]*=c,pe.elements[2]*=c,pe.elements[4]*=u,pe.elements[5]*=u,pe.elements[6]*=u,pe.elements[8]*=h,pe.elements[9]*=h,pe.elements[10]*=h,e.setFromRotationMatrix(pe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=$n,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===$n)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Qr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=$n,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===$n)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Qr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},En=new E,pe=new ne,fa=new E(0,0,0),da=new E(1,1,1),Ye=new E,Ui=new E,te=new E,to=new ne,eo=new me,ei=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return to.makeRotationFromQuaternion(t),this.setFromRotationMatrix(to,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eo.setFromEuler(this),this.setFromQuaternion(eo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Zi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pa=0,no=new E,An=new me,Oe=new ne,Ni=new E,Yn=new E,ma=new E,ga=new me,io=new E(1,0,0),ro=new E(0,1,0),so=new E(0,0,1),oo={type:"added"},_a={type:"removed"},Cn={type:"childadded",child:null},Br={type:"childremoved",child:null},Ae=class s extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pa++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new E,e=new ei,n=new me,i=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new J}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.multiply(An),this}rotateOnWorldAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.premultiply(An),this}rotateX(t){return this.rotateOnAxis(io,t)}rotateY(t){return this.rotateOnAxis(ro,t)}rotateZ(t){return this.rotateOnAxis(so,t)}translateOnAxis(t,e){return no.copy(t).applyQuaternion(this.quaternion),this.position.add(no.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(io,t)}translateY(t){return this.translateOnAxis(ro,t)}translateZ(t){return this.translateOnAxis(so,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ni.copy(t):Ni.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Yn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oe.lookAt(Yn,Ni,this.up):Oe.lookAt(Ni,Yn,this.up),this.quaternion.setFromRotationMatrix(Oe),i&&(Oe.extractRotation(i.matrixWorld),An.setFromRotationMatrix(Oe),this.quaternion.premultiply(An.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oo),Cn.child=t,this.dispatchEvent(Cn),Cn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_a),Br.child=t,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oo),Cn.child=t,this.dispatchEvent(Cn),Cn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yn,t,ma),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yn,ga,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ae.DEFAULT_UP=new E(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ze={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function zr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=aa(t,1),e=ut(e,0,1),n=ut(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zr(o,r,t+1/3),this.g=zr(o,r,t),this.b=zr(o,r,t-1/3)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=xo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Be(t.r),this.g=Be(t.g),this.b=Be(t.b),this}copyLinearToSRGB(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return he.workingToColorSpace(qt.copy(this),t),Math.round(ut(qt.r*255,0,255))*65536+Math.round(ut(qt.g*255,0,255))*256+Math.round(ut(qt.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(qt.copy(this),e);let n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(qt.copy(this),e),t.r=qt.r,t.g=qt.g,t.b=qt.b,t}getStyle(t=ue){he.workingToColorSpace(qt.copy(this),t);let e=qt.r,n=qt.g,i=qt.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ze),this.setHSL(Ze.h+t,Ze.s+e,Ze.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ze),t.getHSL(Fi);let n=Pr(Ze.h,Fi.h,e),i=Pr(Ze.s,Fi.s,e),r=Pr(Ze.l,Fi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ot;Ot.NAMES=xo;var Rt=new E,Oi=new N,xa=0,ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xa++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kr,this.updateRanges=[],this.gpuType=mo,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oi.fromBufferAttribute(this,e),Oi.applyMatrix3(t),this.setXY(e,Oi.x,Oi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Rt.fromBufferAttribute(this,e),Rt.applyMatrix3(t),this.setXYZ(e,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Rt.fromBufferAttribute(this,e),Rt.applyMatrix4(t),this.setXYZ(e,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rt.fromBufferAttribute(this,e),Rt.applyNormalMatrix(t),this.setXYZ(e,Rt.x,Rt.y,Rt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rt.fromBufferAttribute(this,e),Rt.transformDirection(t),this.setXYZ(e,Rt.x,Rt.y,Rt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kr&&(t.usage=this.usage),t}};var Ji=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $i=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _t=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},va=0,ce=new ne,kr=new Ae,Rn=new E,ee=new Je,Zn=new Je,Ft=new E,Ce=class s extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:va++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_o(t)?$i:Ji)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new J().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ce.makeRotationFromQuaternion(t),this.applyMatrix4(ce),this}rotateX(t){return ce.makeRotationX(t),this.applyMatrix4(ce),this}rotateY(t){return ce.makeRotationY(t),this.applyMatrix4(ce),this}rotateZ(t){return ce.makeRotationZ(t),this.applyMatrix4(ce),this}translate(t,e,n){return ce.makeTranslation(t,e,n),this.applyMatrix4(ce),this}scale(t,e,n){return ce.makeScale(t,e,n),this.applyMatrix4(ce),this}lookAt(t){return kr.lookAt(t),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rn).negate(),this.translate(Rn.x,Rn.y,Rn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ee.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,ee.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,ee.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(ee.min),this.boundingBox.expandByPoint(ee.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){let n=this.boundingSphere.center;if(ee.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(ee.min,Zn.min),ee.expandByPoint(Ft),Ft.addVectors(ee.max,Zn.max),ee.expandByPoint(Ft)):(ee.expandByPoint(Zn.min),ee.expandByPoint(Zn.max))}ee.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ft.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ft));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ft.fromBufferAttribute(a,c),l&&(Rn.fromBufferAttribute(t,c),Ft.add(Rn)),i=Math.max(i,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new E,l[w]=new E;let c=new E,u=new E,h=new E,d=new N,f=new N,p=new N,m=new E,_=new E;function g(w,T,I){c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,I),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(C),_.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(C),a[w].add(m),a[T].add(m),a[I].add(m),l[w].add(_),l[T].add(_),l[I].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,T=v.length;w<T;++w){let I=v[w],C=I.start,O=I.count;for(let B=C,X=C+O;B<X;B+=3)g(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let x=new E,y=new E,S=new E,b=new E;function A(w){S.fromBufferAttribute(i,w),b.copy(S);let T=a[w];x.copy(T),x.sub(S.multiplyScalar(S.dot(T))).normalize(),y.crossVectors(b,T);let C=y.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,C)}for(let w=0,T=v.length;w<T;++w){let I=v[w],C=I.start,O=I.count;for(let B=C,X=C+O;B<X;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new E,r=new E,o=new E,a=new E,l=new E,c=new E,u=new E,h=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),_=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ft.fromBufferAttribute(t,e),Ft.normalize(),t.setXYZ(e,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let m=0,_=l.length;m<_;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*u;for(let g=0;g<u;g++)d[p++]=c[f++]}return new ze(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cn=class s extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function p(m,_,g,v,x,y,S,b,A,w,T){let I=y/A,C=S/w,O=y/2,B=S/2,X=b/2,k=A+1,j=w+1,tt=0,Y=0,Z=new E;for(let it=0;it<j;it++){let rt=it*C-B;for(let K=0;K<k;K++){let ht=K*I-O;Z[m]=ht*v,Z[_]=rt*x,Z[g]=X,c.push(Z.x,Z.y,Z.z),Z[m]=0,Z[_]=0,Z[g]=b>0?1:-1,u.push(Z.x,Z.y,Z.z),h.push(K/A),h.push(1-it/w),tt+=1}}for(let it=0;it<w;it++)for(let rt=0;rt<A;rt++){let K=d+rt+k*it,ht=d+rt+k*(it+1),Vt=d+(rt+1)+k*(it+1),Lt=d+(rt+1)+k*it;l.push(K,ht,Lt),l.push(ht,Vt,Lt),Y+=6}a.addGroup(f,Y,T),f+=Y,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vo(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Jt(s){let t={};for(let e=0;e<s.length;e++){let n=vo(s[e]);for(let i in n)t[i]=n[i]}return t}var ni=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ii=class s extends Ce{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,m=[],_=n/2,g=0;v(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function v(){let y=new E,S=new E,b=0,A=(e-t)/n;for(let w=0;w<=r;w++){let T=[],I=w/r,C=I*(e-t)+t;for(let O=0;O<=i;O++){let B=O/i,X=B*l+a,k=Math.sin(X),j=Math.cos(X);S.x=C*k,S.y=-I*n+_,S.z=C*j,h.push(S.x,S.y,S.z),y.set(k,A,j).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-I),T.push(p++)}m.push(T)}for(let w=0;w<i;w++)for(let T=0;T<r;T++){let I=m[T][w],C=m[T+1][w],O=m[T+1][w+1],B=m[T][w+1];(t>0||T!==0)&&(u.push(I,C,B),b+=3),(e>0||T!==r-1)&&(u.push(C,O,B),b+=3)}c.addGroup(g,b,0),g+=b}function x(y){let S=p,b=new N,A=new E,w=0,T=y===!0?t:e,I=y===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,_*I,0),d.push(0,I,0),f.push(.5,.5),p++;let C=p;for(let O=0;O<=i;O++){let X=O/i*l+a,k=Math.cos(X),j=Math.sin(X);A.x=T*j,A.y=_*I,A.z=T*k,h.push(A.x,A.y,A.z),d.push(0,I,0),b.x=k*.5+.5,b.y=j*.5*I+.5,f.push(b.x,b.y),p++}for(let O=0;O<i;O++){let B=S+O,X=C+O;y===!0?u.push(X,X+1,B):u.push(X+1,X,B),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ie=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new N:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new E,i=[],r=[],o=[],a=new E,l=new ne;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ut(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ut(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Dn=class extends ie{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new N){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ki=class extends Dn{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ms(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Bi=new E,Vr=new ms,Hr=new ms,Gr=new ms,Un=class extends ie{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new E){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Bi.subVectors(i[0],i[1]).add(i[0]),c=Bi);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Bi.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Bi),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),_<1e-4&&(_=m),Vr.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,m,_),Hr.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,m,_),Gr.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,m,_)}else this.curveType==="catmullrom"&&(Vr.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Hr.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Gr.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Vr.calc(l),Hr.calc(l),Gr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new E().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ao(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function ya(s,t){let e=1-s;return e*e*t}function Ma(s,t){return 2*(1-s)*s*t}function Sa(s,t){return s*s*t}function Qn(s,t,e,n){return ya(s,t)+Ma(s,e)+Sa(s,n)}function ba(s,t){let e=1-s;return e*e*e*t}function wa(s,t){let e=1-s;return 3*e*e*s*t}function Ta(s,t){return 3*(1-s)*s*s*t}function Ea(s,t){return s*s*s*t}function jn(s,t,e,n,i){return ba(s,t)+wa(s,e)+Ta(s,n)+Ea(s,i)}var ri=class extends ie{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jn(t,i.x,r.x,o.x,a.x),jn(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qi=class extends ie{constructor(t=new E,e=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new E){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jn(t,i.x,r.x,o.x,a.x),jn(t,i.y,r.y,o.y,a.y),jn(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},si=class extends ie{constructor(t=new N,e=new N){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ji=class extends ie{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oi=class extends ie{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Qn(t,i.x,r.x,o.x),Qn(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ai=class extends ie{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Qn(t,i.x,r.x,o.x),Qn(t,i.y,r.y,o.y),Qn(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},li=class extends ie{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new N){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ao(a,l.x,c.x,u.x,h.x),ao(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this}},tr=Object.freeze({__proto__:null,ArcCurve:Ki,CatmullRomCurve3:Un,CubicBezierCurve:ri,CubicBezierCurve3:Qi,EllipseCurve:Dn,LineCurve:si,LineCurve3:ji,QuadraticBezierCurve:oi,QuadraticBezierCurve3:ai,SplineCurve:li}),er=class extends ie{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new tr[i.type]().fromJSON(i))}return this}},ke=class extends er{constructor(t){super(),this.type="Path",this.currentPoint=new N,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new si(this.currentPoint.clone(),new N(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new oi(this.currentPoint.clone(),new N(t,e),new N(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new ri(this.currentPoint.clone(),new N(t,e),new N(n,i),new N(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new li(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Dn(t,e,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$e=class extends ke{constructor(t){super(t),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ke().fromJSON(i))}return this}};function Aa(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=yo(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=La(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>u&&(u=f),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ci(r,o,e,a,l,c,0),o}function yo(s,t,e,n,i){let r;if(i===Ga(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=lo(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lo(o/n|0,s[o],s[o+1],r);return r&&Nn(r,r.next)&&(ui(r),r=r.next),r}function hn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Nn(e,e.next)||Mt(e.prev,e,e.next)===0)){if(ui(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ci(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Oa(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ra(s,n,i,r):Ca(s)){t.push(l.i,s.i,c.i),ui(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Ia(hn(s),t),ci(s,t,e,n,i,r,2)):o===2&&Pa(s,t,e,n,i,r):ci(hn(s),t,e,n,i,r,1);break}}}function Ca(s){let t=s.prev,e=s,n=s.next;if(Mt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Kn(i,a,r,l,o,c,p.x,p.y)&&Mt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ra(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Mt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(u,h,d),m=Math.max(a,l,c),_=Math.max(u,h,d),g=es(f,p,t,e,n),v=es(m,_,t,e,n),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=g&&y&&y.z<=v;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=_&&x!==i&&x!==o&&Kn(a,u,l,h,c,d,x.x,x.y)&&Mt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=_&&y!==i&&y!==o&&Kn(a,u,l,h,c,d,y.x,y.y)&&Mt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=g;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=_&&x!==i&&x!==o&&Kn(a,u,l,h,c,d,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=_&&y!==i&&y!==o&&Kn(a,u,l,h,c,d,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ia(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Nn(n,i)&&So(n,e,e.next,i)&&hi(n,i)&&hi(i,n)&&(t.push(n.i,e.i,i.i),ui(e),ui(e.next),e=s=i),e=e.next}while(e!==s);return hn(e)}function Pa(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ka(o,a)){let l=bo(o,a);o=hn(o,o.next),l=hn(l,l.next),ci(o,t,e,n,i,r,0),ci(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function La(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=yo(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(za(c))}i.sort(Da);for(let r=0;r<i.length;r++)e=Ua(i[r],e);return e}function Da(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ua(s,t){let e=Na(s,t);if(!e)return t;let n=bo(e,s);return hn(n,n.next),hn(e,e.next)}function Na(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Nn(s,e))return e;do{if(Nn(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mo(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);hi(e,s)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Fa(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Fa(s,t){return Mt(s.prev,s,t.prev)<0&&Mt(t.next,s,s.next)<0}function Oa(s,t,e,n){let i=s;do i.z===0&&(i.z=es(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ba(i)}function Ba(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function es(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function za(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mo(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Kn(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Mo(s,t,e,n,i,r,o,a)}function ka(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Va(s,t)&&(hi(s,t)&&hi(t,s)&&Ha(s,t)&&(Mt(s.prev,s,t.prev)||Mt(s,t.prev,t))||Nn(s,t)&&Mt(s.prev,s,s.next)>0&&Mt(t.prev,t,t.next)>0)}function Mt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Nn(s,t){return s.x===t.x&&s.y===t.y}function So(s,t,e,n){let i=ki(Mt(s,t,e)),r=ki(Mt(s,t,n)),o=ki(Mt(e,n,s)),a=ki(Mt(e,n,t));return!!(i!==r&&o!==a||i===0&&zi(s,e,t)||r===0&&zi(s,n,t)||o===0&&zi(e,s,n)||a===0&&zi(e,t,n))}function zi(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ki(s){return s>0?1:s<0?-1:0}function Va(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&So(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function hi(s,t){return Mt(s.prev,s,s.next)<0?Mt(s,t,s.next)>=0&&Mt(s,s.prev,t)>=0:Mt(s,t,s.prev)<0||Mt(s,s.next,t)<0}function Ha(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function bo(s,t){let e=ns(s.i,s.x,s.y),n=ns(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lo(s,t,e,n){let i=ns(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ui(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ns(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ga(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var is=class{static triangulate(t,e,n=2){return Aa(t,e,n)}},ln=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];co(t),ho(n,t);let o=t.length;e.forEach(co);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ho(n,e[l]);let a=is.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function co(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ho(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var un=class s extends Ce{constructor(t=new $e([new N(.5,.5),new N(-.5,.5),new N(-.5,-.5),new N(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new _t(i,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Wa,x,y=!1,S,b,A,w;g&&(x=g.getSpacedPoints(u),y=!0,d=!1,S=g.computeFrenetFrames(u,!1),b=new E,A=new E,w=new E),d||(_=0,f=0,p=0,m=0);let T=a.extractPoints(c),I=T.shape,C=T.holes;if(!ln.isClockWise(I)){I=I.reverse();for(let P=0,M=C.length;P<M;P++){let R=C[P];ln.isClockWise(R)&&(C[P]=R.reverse())}}function B(P){let R=10000000000000001e-36,U=P[0];for(let L=1;L<=P.length;L++){let G=L%P.length,W=P[G],lt=W.x-U.x,at=W.y-U.y,pt=lt*lt+at*at,Gt=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(U.x),Math.abs(U.y)),le=R*Gt*Gt;if(pt<=le){P.splice(G,1),L--;continue}U=W}}B(I),C.forEach(B);let X=C.length,k=I;for(let P=0;P<X;P++){let M=C[P];I=I.concat(M)}function j(P,M,R){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(M,R)}let tt=I.length;function Y(P,M,R){let U,L,G,W=P.x-M.x,lt=P.y-M.y,at=R.x-P.x,pt=R.y-P.y,Gt=W*W+lt*lt,le=W*pt-lt*at;if(Math.abs(le)>Number.EPSILON){let Wt=Math.sqrt(Gt),Mn=Math.sqrt(at*at+pt*pt),We=M.x-lt/Wt,rn=M.y+W/Wt,Rr=R.x-pt/Mn,Ai=R.y+at/Mn,Ci=((Rr-We)*pt-(Ai-rn)*at)/(W*pt-lt*at);U=We+W*Ci-P.x,L=rn+lt*Ci-P.y;let Bt=U*U+L*L;if(Bt<=2)return new N(U,L);G=Math.sqrt(Bt/2)}else{let Wt=!1;W>Number.EPSILON?at>Number.EPSILON&&(Wt=!0):W<-Number.EPSILON?at<-Number.EPSILON&&(Wt=!0):Math.sign(lt)===Math.sign(pt)&&(Wt=!0),Wt?(U=-lt,L=W,G=Math.sqrt(Gt)):(U=W,L=lt,G=Math.sqrt(Gt/2))}return new N(U/G,L/G)}let Z=[];for(let P=0,M=k.length,R=M-1,U=P+1;P<M;P++,R++,U++)R===M&&(R=0),U===M&&(U=0),Z[P]=Y(k[P],k[R],k[U]);let it=[],rt,K=Z.concat();for(let P=0,M=X;P<M;P++){let R=C[P];rt=[];for(let U=0,L=R.length,G=L-1,W=U+1;U<L;U++,G++,W++)G===L&&(G=0),W===L&&(W=0),rt[U]=Y(R[U],R[G],R[W]);it.push(rt),K=K.concat(rt)}let ht;if(_===0)ht=ln.triangulateShape(k,C);else{let P=[],M=[];for(let R=0;R<_;R++){let U=R/_,L=f*Math.cos(U*Math.PI/2),G=p*Math.sin(U*Math.PI/2)+m;for(let W=0,lt=k.length;W<lt;W++){let at=j(k[W],Z[W],G);wt(at.x,at.y,-L),U===0&&P.push(at)}for(let W=0,lt=X;W<lt;W++){let at=C[W];rt=it[W];let pt=[];for(let Gt=0,le=at.length;Gt<le;Gt++){let Wt=j(at[Gt],rt[Gt],G);wt(Wt.x,Wt.y,-L),U===0&&pt.push(Wt)}U===0&&M.push(pt)}}ht=ln.triangulateShape(P,M)}let Vt=ht.length,Lt=p+m;for(let P=0;P<tt;P++){let M=d?j(I[P],K[P],Lt):I[P];y?(A.copy(S.normals[0]).multiplyScalar(M.x),b.copy(S.binormals[0]).multiplyScalar(M.y),w.copy(x[0]).add(A).add(b),wt(w.x,w.y,w.z)):wt(M.x,M.y,0)}for(let P=1;P<=u;P++)for(let M=0;M<tt;M++){let R=d?j(I[M],K[M],Lt):I[M];y?(A.copy(S.normals[P]).multiplyScalar(R.x),b.copy(S.binormals[P]).multiplyScalar(R.y),w.copy(x[P]).add(A).add(b),wt(w.x,w.y,w.z)):wt(R.x,R.y,h/u*P)}for(let P=_-1;P>=0;P--){let M=P/_,R=f*Math.cos(M*Math.PI/2),U=p*Math.sin(M*Math.PI/2)+m;for(let L=0,G=k.length;L<G;L++){let W=j(k[L],Z[L],U);wt(W.x,W.y,h+R)}for(let L=0,G=C.length;L<G;L++){let W=C[L];rt=it[L];for(let lt=0,at=W.length;lt<at;lt++){let pt=j(W[lt],rt[lt],U);y?wt(pt.x,pt.y+x[u-1].y,x[u-1].x+R):wt(pt.x,pt.y,h+R)}}}ae(),Te();function ae(){let P=i.length/3;if(d){let M=0,R=tt*M;for(let U=0;U<Vt;U++){let L=ht[U];Dt(L[2]+R,L[1]+R,L[0]+R)}M=u+_*2,R=tt*M;for(let U=0;U<Vt;U++){let L=ht[U];Dt(L[0]+R,L[1]+R,L[2]+R)}}else{for(let M=0;M<Vt;M++){let R=ht[M];Dt(R[2],R[1],R[0])}for(let M=0;M<Vt;M++){let R=ht[M];Dt(R[0]+tt*u,R[1]+tt*u,R[2]+tt*u)}}n.addGroup(P,i.length/3-P,0)}function Te(){let P=i.length/3,M=0;Ee(k,M),M+=k.length;for(let R=0,U=C.length;R<U;R++){let L=C[R];Ee(L,M),M+=L.length}n.addGroup(P,i.length/3-P,1)}function Ee(P,M){let R=P.length;for(;--R>=0;){let U=R,L=R-1;L<0&&(L=P.length-1);for(let G=0,W=u+_*2;G<W;G++){let lt=tt*G,at=tt*(G+1),pt=M+U+lt,Gt=M+L+lt,le=M+L+at,Wt=M+U+at;Ht(pt,Gt,le,Wt)}}}function wt(P,M,R){l.push(P),l.push(M),l.push(R)}function Dt(P,M,R){gt(P),gt(M),gt(R);let U=i.length/3,L=v.generateTopUV(n,i,U-3,U-2,U-1);Ut(L[0]),Ut(L[1]),Ut(L[2])}function Ht(P,M,R,U){gt(P),gt(M),gt(U),gt(M),gt(R),gt(U);let L=i.length/3,G=v.generateSideWallUV(n,i,L-6,L-3,L-2,L-1);Ut(G[0]),Ut(G[1]),Ut(G[3]),Ut(G[1]),Ut(G[2]),Ut(G[3])}function gt(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function Ut(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xa(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new tr[i.type]().fromJSON(i)),new s(n,t.options)}},Wa={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new N(r,o),new N(a,l),new N(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[r*3],_=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new N(o,1-l),new N(c,1-h),new N(d,1-p),new N(m,1-g)]:[new N(a,1-l),new N(u,1-h),new N(f,1-p),new N(_,1-g)]}};function Xa(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fn=class s extends Ce{constructor(t=[new N(0,-.5),new N(.5,0),new N(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ut(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new E,d=new N,f=new E,p=new E,m=new E,_=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:_=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-_,f.z=g*0,m.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(m.x,m.y,m.z);break;default:_=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-_,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),l.push(f.x,f.y,f.z),m.copy(p)}for(let v=0;v<=e;v++){let x=n+v*u*i,y=Math.sin(x),S=Math.cos(x);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*y,h.y=t[b].y,h.z=t[b].x*S,o.push(h.x,h.y,h.z),d.x=v/e,d.y=b/(t.length-1),a.push(d.x,d.y);let A=l[3*b+0]*y,w=l[3*b+1],T=l[3*b+0]*S;c.push(A,w,T)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let y=x+v*t.length,S=y,b=y+t.length,A=y+t.length+1,w=y+1;r.push(S,b,w),r.push(A,w,b)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var fi=class s extends Ce{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/i,f=new E,p=new N;for(let m=0;m<=i;m++){for(let _=0;_<=n;_++){let g=r+_/n*o;f.x=h*Math.cos(g),f.y=h*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let m=0;m<i;m++){let _=m*(n+1);for(let g=0;g<n;g++){let v=g+_,x=v,y=v+n+1,S=v+n+2,b=v+1;a.push(x,y,b),a.push(y,S,b)}}this.setIndex(a),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var di=class s extends Ce{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new E,h=new E,d=new E;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let m=p/i*r,_=f/n*Math.PI*2;h.x=(t+e*Math.cos(_))*Math.cos(m),h.y=(t+e*Math.cos(_))*Math.sin(m),h.z=e*Math.sin(_),a.push(h.x,h.y,h.z),u.x=t*Math.cos(m),u.y=t*Math.sin(m),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let m=(i+1)*f+p-1,_=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,v=(i+1)*f+p;o.push(m,_,v),o.push(_,g,v)}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var pi=class s extends Ce{constructor(t=new ai(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new E,l=new E,c=new N,u=new E,h=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(f,2));function m(){for(let x=0;x<e;x++)_(x);_(r===!1?e:0),v(),g()}function _(x){u=t.getPointAt(x/e,u);let y=o.normals[x],S=o.binormals[x];for(let b=0;b<=i;b++){let A=b/i*Math.PI*2,w=Math.sin(A),T=-Math.cos(A);l.x=T*y.x+w*S.x,l.y=T*y.y+w*S.y,l.z=T*y.z+w*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){let S=(i+1)*(x-1)+(y-1),b=(i+1)*x+(y-1),A=(i+1)*x+y,w=(i+1)*(x-1)+y;p.push(S,b,w),p.push(b,A,w)}}function v(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)c.x=x/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new tr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Vi(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function qa(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var dn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nr=class extends dn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qr,endingEnd:qr}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yr:r=t,a=2*e-n;break;case Zr:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yr:o=t,l=2*n-e;break;case Zr:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,_=m*p,g=-d*_+2*d*m-d*p,v=(1+d)*_+(-1.5-2*d)*m+(-.5+d)*p+1,x=(-1-f)*_+(1.5+f)*m+.5*p,y=f*_-f*m;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+v*o[c+S]+x*o[l+S]+y*o[h+S];return r}},ir=class extends dn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},rr=class extends dn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},re=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vi(e,this.TimeBufferType),this.values=Vi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vi(t.times,Array),values:Vi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ir(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ti:e=this.InterpolantFactoryMethodDiscrete;break;case Wi:e=this.InterpolantFactoryMethodLinear;break;case Hi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ti;case this.InterpolantFactoryMethodLinear:return Wi;case this.InterpolantFactoryMethodSmooth:return Hi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&qa(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hi,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[d+p]||m!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};re.prototype.ValueTypeName="";re.prototype.TimeBufferType=Float32Array;re.prototype.ValueBufferType=Float32Array;re.prototype.DefaultInterpolation=Wi;var Ke=class extends re{constructor(t,e,n){super(t,e,n)}};Ke.prototype.ValueTypeName="bool";Ke.prototype.ValueBufferType=Array;Ke.prototype.DefaultInterpolation=ti;Ke.prototype.InterpolantFactoryMethodLinear=void 0;Ke.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends re{constructor(t,e,n,i){super(t,e,n,i)}};sr.prototype.ValueTypeName="color";var or=class extends re{constructor(t,e,n,i){super(t,e,n,i)}};or.prototype.ValueTypeName="number";var ar=class extends dn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)me.slerpFlat(r,0,o,c-a,o,c,l);return r}},mi=class extends re{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ar(this.times,this.values,this.getValueSize(),t)}};mi.prototype.ValueTypeName="quaternion";mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qe=class extends re{constructor(t,e,n){super(t,e,n)}};Qe.prototype.ValueTypeName="string";Qe.prototype.ValueBufferType=Array;Qe.prototype.DefaultInterpolation=ti;Qe.prototype.InterpolantFactoryMethodLinear=void 0;Qe.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends re{constructor(t,e,n,i){super(t,e,n,i)}};lr.prototype.ValueTypeName="vector";var cr=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wo=new cr,hr=class{constructor(t){this.manager=t!==void 0?t:wo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs="\\[\\]\\.:\\/",Ya=new RegExp("["+gs+"]","g"),_s="[^"+gs+"]",Za="[^"+gs.replace("\\.","")+"]",Ja=/((?:WC+[\/:])*)/.source.replace("WC",_s),$a=/(WCOD+)?/.source.replace("WCOD",Za),Ka=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_s),Qa=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_s),ja=new RegExp("^"+Ja+$a+Ka+Qa+"$"),tl=["material","materials","bones","map"],rs=class{constructor(t,e,n){let i=n||mt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ya,"")}static parseTrackName(t){let e=ja.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);tl.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=rs;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cu=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var el=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nl=`#ifdef USE_ALPHAHASH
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
#endif`,il=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ol=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,al=`#ifdef USE_AOMAP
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
#endif`,ll=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cl=`#ifdef USE_BATCHING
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
#endif`,hl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ul=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pl=`#ifdef USE_IRIDESCENCE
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
#endif`,ml=`#ifdef USE_BUMPMAP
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
#endif`,gl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_l=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ml=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bl=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wl=`#define PI 3.141592653589793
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
} // validated`,Tl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,El=`vec3 transformedNormal = objectNormal;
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
#endif`,Al=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Il=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ll=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dl=`#ifdef USE_ENVMAP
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
#endif`,Ul=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nl=`#ifdef USE_ENVMAP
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
#endif`,Fl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ol=`#ifdef USE_ENVMAP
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
#endif`,Bl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hl=`#ifdef USE_GRADIENTMAP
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
}`,Gl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ql=`uniform bool receiveShadow;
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
#endif`,Yl=`#ifdef USE_ENVMAP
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
#endif`,Zl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$l=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ql=`PhysicalMaterial material;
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
#endif`,jl=`struct PhysicalMaterial {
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
}`,tc=`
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
#endif`,ec=`#if defined( RE_IndirectDiffuse )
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
#endif`,nc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ic=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ac=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hc=`#if defined( USE_POINTS_UV )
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
#endif`,uc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gc=`#ifdef USE_MORPHTARGETS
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
#endif`,_c=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bc=`#ifdef USE_NORMALMAP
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
#endif`,wc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ec=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ac=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ic=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zc=`float getShadowMask() {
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
}`,kc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vc=`#ifdef USE_SKINNING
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
#endif`,Hc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gc=`#ifdef USE_SKINNING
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
#endif`,Wc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zc=`#ifdef USE_TRANSMISSION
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
#endif`,Jc=`#ifdef USE_TRANSMISSION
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
#endif`,$c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,th=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eh=`uniform sampler2D t2D;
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
}`,nh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ih=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oh=`#include <common>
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
}`,ah=`#if DEPTH_PACKING == 3200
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
}`,lh=`#define DISTANCE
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
}`,ch=`#define DISTANCE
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
}`,hh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fh=`uniform float scale;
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
}`,dh=`uniform vec3 diffuse;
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
}`,ph=`#include <common>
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
}`,mh=`uniform vec3 diffuse;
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
}`,gh=`#define LAMBERT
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
}`,_h=`#define LAMBERT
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
}`,xh=`#define MATCAP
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
}`,vh=`#define MATCAP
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
}`,yh=`#define NORMAL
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
}`,Mh=`#define NORMAL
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
}`,Sh=`#define PHONG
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
}`,bh=`#define PHONG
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
}`,wh=`#define STANDARD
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
}`,Th=`#define STANDARD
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
}`,Eh=`#define TOON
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
}`,Ah=`#define TOON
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
}`,Ch=`uniform float size;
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
}`,Rh=`uniform vec3 diffuse;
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
}`,Ih=`#include <common>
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
}`,Ph=`uniform vec3 color;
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
}`,Lh=`uniform float rotation;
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
}`,Dh=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:el,alphahash_pars_fragment:nl,alphamap_fragment:il,alphamap_pars_fragment:rl,alphatest_fragment:sl,alphatest_pars_fragment:ol,aomap_fragment:al,aomap_pars_fragment:ll,batching_pars_vertex:cl,batching_vertex:hl,begin_vertex:ul,beginnormal_vertex:fl,bsdfs:dl,iridescence_fragment:pl,bumpmap_pars_fragment:ml,clipping_planes_fragment:gl,clipping_planes_pars_fragment:_l,clipping_planes_pars_vertex:xl,clipping_planes_vertex:vl,color_fragment:yl,color_pars_fragment:Ml,color_pars_vertex:Sl,color_vertex:bl,common:wl,cube_uv_reflection_fragment:Tl,defaultnormal_vertex:El,displacementmap_pars_vertex:Al,displacementmap_vertex:Cl,emissivemap_fragment:Rl,emissivemap_pars_fragment:Il,colorspace_fragment:Pl,colorspace_pars_fragment:Ll,envmap_fragment:Dl,envmap_common_pars_fragment:Ul,envmap_pars_fragment:Nl,envmap_pars_vertex:Fl,envmap_physical_pars_fragment:Yl,envmap_vertex:Ol,fog_vertex:Bl,fog_pars_vertex:zl,fog_fragment:kl,fog_pars_fragment:Vl,gradientmap_pars_fragment:Hl,lightmap_pars_fragment:Gl,lights_lambert_fragment:Wl,lights_lambert_pars_fragment:Xl,lights_pars_begin:ql,lights_toon_fragment:Zl,lights_toon_pars_fragment:Jl,lights_phong_fragment:$l,lights_phong_pars_fragment:Kl,lights_physical_fragment:Ql,lights_physical_pars_fragment:jl,lights_fragment_begin:tc,lights_fragment_maps:ec,lights_fragment_end:nc,logdepthbuf_fragment:ic,logdepthbuf_pars_fragment:rc,logdepthbuf_pars_vertex:sc,logdepthbuf_vertex:oc,map_fragment:ac,map_pars_fragment:lc,map_particle_fragment:cc,map_particle_pars_fragment:hc,metalnessmap_fragment:uc,metalnessmap_pars_fragment:fc,morphinstance_vertex:dc,morphcolor_vertex:pc,morphnormal_vertex:mc,morphtarget_pars_vertex:gc,morphtarget_vertex:_c,normal_fragment_begin:xc,normal_fragment_maps:vc,normal_pars_fragment:yc,normal_pars_vertex:Mc,normal_vertex:Sc,normalmap_pars_fragment:bc,clearcoat_normal_fragment_begin:wc,clearcoat_normal_fragment_maps:Tc,clearcoat_pars_fragment:Ec,iridescence_pars_fragment:Ac,opaque_fragment:Cc,packing:Rc,premultiplied_alpha_fragment:Ic,project_vertex:Pc,dithering_fragment:Lc,dithering_pars_fragment:Dc,roughnessmap_fragment:Uc,roughnessmap_pars_fragment:Nc,shadowmap_pars_fragment:Fc,shadowmap_pars_vertex:Oc,shadowmap_vertex:Bc,shadowmask_pars_fragment:zc,skinbase_vertex:kc,skinning_pars_vertex:Vc,skinning_vertex:Hc,skinnormal_vertex:Gc,specularmap_fragment:Wc,specularmap_pars_fragment:Xc,tonemapping_fragment:qc,tonemapping_pars_fragment:Yc,transmission_fragment:Zc,transmission_pars_fragment:Jc,uv_pars_fragment:$c,uv_pars_vertex:Kc,uv_vertex:Qc,worldpos_vertex:jc,background_vert:th,background_frag:eh,backgroundCube_vert:nh,backgroundCube_frag:ih,cube_vert:rh,cube_frag:sh,depth_vert:oh,depth_frag:ah,distanceRGBA_vert:lh,distanceRGBA_frag:ch,equirect_vert:hh,equirect_frag:uh,linedashed_vert:fh,linedashed_frag:dh,meshbasic_vert:ph,meshbasic_frag:mh,meshlambert_vert:gh,meshlambert_frag:_h,meshmatcap_vert:xh,meshmatcap_frag:vh,meshnormal_vert:yh,meshnormal_frag:Mh,meshphong_vert:Sh,meshphong_frag:bh,meshphysical_vert:wh,meshphysical_frag:Th,meshtoon_vert:Eh,meshtoon_frag:Ah,points_vert:Ch,points_frag:Rh,shadow_vert:Ih,shadow_frag:Ph,sprite_vert:Lh,sprite_frag:Dh},D={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new N(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new N(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},To={basic:{uniforms:Jt([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Jt([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.fog,D.lights,{emissive:{value:new Ot(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Jt([D.common,D.specularmap,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.fog,D.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Jt([D.common,D.envmap,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.roughnessmap,D.metalnessmap,D.fog,D.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Jt([D.common,D.aomap,D.lightmap,D.emissivemap,D.bumpmap,D.normalmap,D.displacementmap,D.gradientmap,D.fog,D.lights,{emissive:{value:new Ot(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Jt([D.common,D.bumpmap,D.normalmap,D.displacementmap,D.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Jt([D.points,D.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Jt([D.common,D.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Jt([D.common,D.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Jt([D.common,D.bumpmap,D.normalmap,D.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Jt([D.sprite,D.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Jt([D.common,D.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Jt([D.lights,D.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};To.physical={uniforms:Jt([To.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new N(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new N},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new N},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var pn=(1+Math.sqrt(5))/2,Fn=1/pn,Fg=[new E(-pn,Fn,0),new E(pn,Fn,0),new E(-Fn,0,pn),new E(Fn,0,pn),new E(0,pn,-Fn),new E(0,pn,Fn),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];var Og=new Float32Array(16),Bg=new Float32Array(9),zg=new Float32Array(4);var kg={[ss]:os,[as]:us,[cs]:fs,[ls]:hs,[os]:ss,[us]:as,[fs]:cs,[hs]:ls};var Re=0,ur=1,dt=2,et=3,Ve=4,Nh=5,Fh=6,xs=7,Oh=8,St=9,Bh=10,zh=11,$t=12,bt=13,Eo=14,Mi=15,ft=16,_i=17,{PI:yi,sin:xi,cos:vi}=Math,Ao=yi/2;function Tt(s,t,e,n,i=18,r=15){return Ie(s,t,e,n,i,r)}function fr(s,t,e,n,i=dt){let r=xt(...e).sub(xt(...t)).normalize(),o=q(s,...t);o.quaternion.setFromUnitVectors(xt(0,1,0),r),z(o,i,0,0,0,n,11,28);for(let a of[-1,1])z(o,et,0,5*a,0,n+1,1.3,28);F(o,i,0,0,n,18,10,8,1),V(o,ur,8,0,n,3.5,13,6)}function vs(s,t,e,n,i=6,r=dt){z(s,r,t,e,n,i*1.43,2,14),z(s,Re,t,e+3,n,i,5,6),z(s,et,t,e+5.6,n,i*.51,1.3,6)}function mn(s,t,e,n,i,r=1){let o=ge(s,t,e,i,r);return o.rotation.x=Ao,o.position.set(0,n,0),o}function kh(s,t,e,n,i=1){let r=q(s,t,e,n);r.scale.setScalar(i),F(r,et,0,0,0,56,2,24,1),F(r,$t,0,1,0,54,2,22);for(let o=0;o<3;++o){let a=-25+o*6.5;mn(r,[Bh,Nh,Oh][o],[[a,8],[a+6,8],[a+13,-8],[a+7,-8]],2.2,.6,0)}mn(r,xs,[[-5.5,8],[1.5,-8],[9,-8],[9,2],[17,-8],[25,-8],[25,8],[19,8],[19,-2],[11,8],[4,8],[4,-2],[.5,8]],2.3,.6,0)}function Vh(s){let t={M:[[[0,9],[0,0],[3.6,5.4],[7.2,0],[7.2,9]]],P:[[[0,9],[0,0],[4,0],[5.6,1.35],[5.6,4],[4,5],[0,5]]],o:[[[0,5],[1.3,3.6],[4,3.6],[5.2,5],[5.2,7.7],[4,9],[1.3,9],[0,7.7],[0,5]]],w:[[[0,3.6],[1.5,9],[3.8,4.7],[6,9],[7.8,3.6]]],e:[[[.3,6.25],[5.1,6.25],[5.1,5],[4,3.6],[1,3.6],[0,5],[0,7.5],[1.3,9],[4.9,9]]],r:[[[0,9],[0,3.7]],[[0,5],[2,3.7],[4.2,3.7]]]},e=51;for(let n of"M Power"){if(n===" "){e+=9;continue}for(let i of t[n]){let r=i.map(([o,a])=>[e+o*3.15,458,-276+a*3.15]);for(let o=1;o<r.length;o++)Yt(s,xs,r[o-1],r[o],2.07,2.07,7);for(let o of r)z(s,xs,...o,2,2.6,8)}e+=n==="M"||n==="w"?30:23}}function Hh(s){mn(s,St,[[-317,-216],[-250,-298],[-115,-298],[-35,-342],[251,-342],[295,-296],[295,283],[241,307],[-275,307],[-317,272]],406,51,7);for(let n of[-1,1]){let i=n<0?[[-308,-209],[-238,-295],[-108,-295],[-35,-336],[247,-336],[288,-289],[288,-20],[-308,-20]]:[[-308,20],[288,20],[288,272],[233,300],[-269,300],[-308,267]];mn(s,Eo,i,435,28,6);let r=163*n;for(let o of[-64,0,64]){let a=r+o;mn(s,St,[[-245,a-15],[-95,a-15],[-40,a+1],[-40,a+15],[-94,a+8],[-245,a+8]],454,5,1),mn(s,Re,[[-242,a-10],[-95,a-10],[-42,a+3],[-42,a+10],[-96,a-4],[-236,a-4],[-236,a+4],[-242,a+4]],457.4,1,0)}for(let o=0;o<5;o++){let a=36+16*o;for(let[l,c]of n<0?[[-208,-23]]:[[22,98],[217,298]])F(s,Re,a,456,(l+c)/2,9,2,c-l,.7)}for(let o of[-267,269]){let a=n*(o<0?210:263);z(s,$t,o,455,a,14,3,24),vs(s,o,455,a,7)}}F(s,et,-11,431,0,582,6,31,2),F(s,ft,-12,434,0,564,2,16);for(let n of[-14,14])F(s,Ve,-10,436,n,582,4,4);for(let n of[18,117])for(let i of[-1,1])F(s,$t,n,456,151*i,6,3,250,1);let e=q(s,2,457,-263);e.rotation.y=-Ao,kh(e,0,0,0,1.23),Vh(s);for(let n of[-1,1]){let i=n*285;Tt(s,Mi,[[-271,437,i],[-204,439,i+n*4],[-133,440,i+n*4],[-75,439,i+n*5]],3.2,15,7);for(let r of[-285,-254,-181,-108,-35,38,111,184,257])F(s,et,r,421,n*(n>0?310:r<-90?300:344),5,14,4,1);for(let r=0;r<3;r++){let o=n*163-64+r*64;mn(s,$t,[[-225,o+10],[-98,o+10],[-59,o+15],[-100,o+13],[-225,o+13]],454.2,1,0)}}vt(s,bt,69,457,154,54,56,2,.4,50),vt(s,et,69,481,154,30,34,3,.8,40);for(let n=0;n<4;n++)F(s,et,68,489,137+11*n,13,.8,1.6);z(s,$t,69,455,154,61,4,40),z(s,et,69,458,154,49,7,40),z(s,St,69,469,154,44,22,40),z(s,$t,69,481,154,34,4,34),Et(18,43,(n,i,r)=>F(s,St,n+69,471,i+154,7,19,6).rotation.y=-r),F(s,Eo,69,485,154,17,8,65,3);for(let n of[-1,1])for(let i=0;i<9;i++)F(s,bt,90,401+i*4,n<0?-344:310,220,1.8,5)}function Gh(s){let t=q(s);t.rotation.x=-.31,F(t,dt,0,75,0,568,294,167,12),F(t,et,0,-59,0,580,60,198,5);for(let e of[-88,-69,14,208,222,296,308])F(t,e===222?et:ft,0,e,0,590,8,216,3);for(let e of[-1,1]){F(t,ft,0,254,0,571,85,206,9);for(let n=0;n<7;n++){let i=91*(n-3);F(t,ft,i,82,e*87,12,227,17,3),Yt(t,ft,[i,-45,e*96],[i+30,40,e*87],5),nt(t,et,i,132,e*90,16,8,16),nt(t,Re,i,132,e*95,12,3,14);for(let r of[33,213,262,292])nt(t,bt,i,r,e*108,7,10,6)}for(let n=0;n<6;n++){let i=91*(n-2.5);nt(t,et,i,246,e*111,23,31),nt(t,ft,i,246,e*125,30,10),F(t,dt,i,12,e*90,37,52,14,3)}}F(s,et,0,-90,4,590,33,260,13),F(s,ft,11,-115,15,550,46,261,10),F(s,St,87,-156,15,383,82,232,22);for(let e=-3;e<=4;e++)F(s,et,63+46*e,-190,15,6,22,218,2);for(let e=-5;e<=5;e++)for(let n of[-1,1])z(s,bt,e*51,-138,119*n+15,8,12,6);V(s,ft,292,23,0,157,42,52),zt(s,dt,313,23,0,145,174,16,3,52),V(s,et,325,0,0,140,18,52),zt(s,bt,339,0,0,75,138,10),Et(60,143,(e,n,i)=>F(s,bt,331,e,n,16,8,6).rotation.x=i),Et(9,53,(e,n)=>V(s,ft,339,e,n,7,14,6)),V(s,$t,339,0,0,22,14),Et(12,164,(e,n)=>V(s,et,323,23+e,n,7,5,16)),F(s,St,1,328,-75,561,48,208,12);for(let e=0;e<6;e++){let n=(e-2.5)*91;F(s,et,n,351,-68,48,21,84,4),F(s,$t,n,362,-51,36,18,62,4),F(s,bt,n,359,-122,20,8,19),vs(s,n,363,-117,4),z(s,ft,n,342,37,12,53,14),z(s,Fh,n,361,37,9,11,6),Tt(s,Re,[[n,365,37],[n-9,367,62],[n-28,355,69],[n-28,345,93]],4,10,7),F(s,St,n,364,-21,31,15,23,3),F(s,bt,n,371,-23,24,4,8,1);for(let i of[-6,0,6])F(s,$t,n+i,373,-23,2,1.6,6);for(let i of[-1,1])F(s,St,n+i*13,371,-59,3,3,42,1);vt(s,bt,n,365,37,5.4,10.2,3.1,1,10),z(s,et,n,368,37,7.2,4.3,6),Tt(s,Ve,[[n,362,-21],[n+8,368,-7],[n+25,366,0],[n+36,364,3]],5,9,8)}for(let e=-248;e<260;e+=91){V(s,et,e,365,2,11.3,14,12),V(s,bt,e,343,93,15.5,13,10);for(let n of[-12,12])V(s,St,e+n,365,2,10.2,4,14)}V(s,ft,1,343,93,12,565,18),V(s,Ve,0,365,2,9,547,14);for(let e of[89,192])z(s,dt,e,313,104,35,73,28),z(s,ur,e,351,104,29,11,22),F(s,St,e+24,345,121,29,19,28,3),Tt(s,ur,[[e,332,101],[e-37,338,118],[e-50,342,98]],6,10,8);for(let e=0;e<6;e++){let n=(e-2.5)*91;Tt(s,St,[[n,242,29],[n,244,96],[n,231,160],[n,253,211]],33,16);for(let i of[-1,1])Tt(s,et,[[n+i*18,217,68],[n+i*18,209,159],[n+i*18,231,216]],3,12,6)}F(s,St,-5,284,209,560,122,130,25),F(s,ft,-15,325,250,494,99,77,8);for(let e=0;e<15;e++)F(s,dt,-18,282+e*6.2,289,470,2,4);for(let e of[-263,234]){F(s,St,e,322,223,54,109,146,12);for(let n of[285,356])nt(s,Re,e,n,297,6,7,6)}for(let e of[-218,-134,-31,64,166,208])F(s,dt,e,302,291,5,115,5),Yt(s,ft,[e,90,92],[e,225,189],9),nt(s,bt,e,92,107,8,13,6);for(let e=0;e<3;e++){let n=145+e*25;Tt(s,e?Ve:dt,[[-242,179,n],[-160,163,n+60],[93,139,n+60],[254,131,n],[292,240,n]],e?9:13,21,10)}z(s,et,162,159,138,52,134,31),z(s,St,162,224,138,43,35,16)}function Wh(s){for(let t of[-1,1]){let e=t*136.5;for(let o=-1;o<=1;o++){let a=e+91*o;Tt(s,_i,[[a,204,-188],[a,202,-231],[e+53*o,178,-249],[e+26,138,-258]],21,14,13),nt(s,dt,a,204,-193,29,14,15)}let n=q(s,e,100,-265);V(n,et,0,0,0,39,115);for(let o of[-1,1]){let a=o<0?ft:_i,l=o*59;V(n,a,l,0,0,59,46,36);let c=[];for(let u=0;u<=32;u++){let h=u/32,d=(h*1.02-.15)*yi*2,f=41+27*h;c.push([l,vi(d)*f,xi(d)*f])}Tt(n,a,c,o<0?23:20,36),zt(n,dt,o*82,0,0,33,51,9,3,36),V(n,a,o*91,0,0,36,24,24),V(n,$t,o*104,0,0,29,4,24),Et(7,46,(u,h)=>V(n,bt,o*87,u,h,3.5,4,6))}zt(n,bt,-24,0,0,38,42,5,1,32),zt(n,dt,27,0,0,38,45,6,1,32),F(n,St,-3,8,-82,77,44,27,8),F(n,et,-21,-13,-87,36,22,20,4);for(let o of[-1,1])nt(n,dt,-3+o*29,22,-96,4,6,6),nt(n,Re,-3+o*29,22,-100,2,3,6);V(n,et,61,21,-89,6,20,7),nt(n,ft,74,25,-88,7,10,14),nt(n,et,74,25,-94,3,3,6),Tt(n,dt,[[-5,-24,-12],[-15,-51,-33],[-12,-82,-23],[4,-90,40],[7,-81,124]],7),z(n,ft,-11,-50,-32,10,12,6),z(n,dt,-10,-61,-32,8,8,16),Yt(n,Re,[5,8,-99],[73,24,-87],3);for(let o=0;o<3;o++)Tt(n,o===2?Ve:ft,[[5*o,4,-40],[10,71,-75-o*7],[-33,110,-48-o*10],[-35,127+o*7,115]],4+o,15,8);Tt(s,_i,[[e+93,100,-265],[e+108,68,-268],[e+100,-10,-290],[e+80,-68,-292],[e+124,-126,-286]],35,16,21);let i=q(s,e+124,-126,-286);i.quaternion.setFromUnitVectors(xt(0,1,0),xt(44,-58,6).normalize()),vt(i,_i,0,1,0,31,41,22,1.5,30),vt(i,dt,0,14,0,30,51,10,1.5,30),z(i,$t,0,9,0,31,3,28),Et(3,45,(o,a)=>{z(i,bt,o,19,a,6,5,6),z(i,et,o,22,a,3,3,6)});let r=q(s,e+103,-33,-322);nt(r,bt,0,0,0,12,21,6),nt(r,ft,0,0,-15,8,25,16),Tt(s,Ve,[[e+103,-33,-346],[e+83,-25,-373],[e+71,37,-369],[e+96,117,-342],[e+82,217,-298]],4,20,9),fr(s,[e+102,4,-287],[e+80,-68,-292],38,dt),F(s,_i,e+5,231,-250,235,11,125,5).rotation.x=-.23,F(s,ft,e+5,210,-304,230,51,9,4).rotation.x=.18;for(let o=-6;o<=6;o++)F(s,dt,e+5+o*17,207,-312,3,39,3).rotation.x=.18;for(let o of[-1,1])nt(s,bt,e+90*o,220,-315,6,8,6)}for(let t of[-1,1]){F(s,St,-230,329,225*t,116,83,89,14),F(s,et,-65,344,234*t,321,46,74,16),V(s,et,-287,344,234*t,44,45,28),V(s,ft,-295,344,234*t,46,8,28);for(let e=0;e<3;e++)F(s,Ve,-210+e*53,363,233*t,11,11,76,4);for(let e=0;e<4;e++)vs(s,-165+87*e,366,234*t,5)}Tt(s,Mi,[[-238,100,-265],[-320,132,-264],[-337,231,-214],[-317,329,-208],[-240,334,-228]],38,26,20),Tt(s,Mi,[[33,100,-265],[20,116,-357],[10,204,-353],[44,294,-329],[76,325,-293],[78,339,-235]],35,23,19),fr(s,[60,307,-311],[76,325,-293],38,bt);for(let t=0;t<3;t++){let e=264+t*18;Tt(s,t?St:dt,[[-294,e,-164],[-194,e,-306],[12,e+5,-303],[209,e+1,-300],[275,e-13,-212]],t?8:10,25,9)}for(let t of[-212,-92,118,231])F(s,et,t,289,-307,12,72,32,3)}function Xh(s,t){let e=[];V(s,ft,-290,96,-23,106,26,36),F(s,ft,-290,140,-42,33,261,196,13),V(s,dt,-295,0,0,109,26,36);for(let[o,a,l]of[[202,122,83],[45,178,72]]){V(s,ft,-241,o,a,l,143,33),V(s,$t,-309,o,a,l-7,24,41);for(let c of[-324,-291,-248,-203])zt(s,ft,c,o,a,l-12,l+1,7,1,36);for(let c=0;c<18;c++){let u=2*yi*c/18,h=(d,f,p)=>[d,o+f*vi(p),a+f*xi(p)];Yt(s,dt,h(-313,l-9,u),h(-315,l-20,u+.19),5,6,7),Yt(s,Re,h(-321,l-5,u),h(-321,l*.48,u+.1),5,6,7),F(s,ft,...h(-264,l-3,u),118,9,9).rotation.x=u,l===83&&(F(s,zh,...h(-290,l-9,u+.17),36,5,14).rotation.x=u+.17)}for(let c=0;c<3;c++){let u=2*yi*c/3+.8;V(s,ft,-276,o+l*vi(u),a+l*xi(u),12,91,18),V(s,et,-323,o+l*vi(u),a+l*xi(u),7,8,6)}}for(let[o,a,l,c]of[[0,0,75,1],[45,178,55,75/55],[202,122,36,75/36],[121,33,32,-75/32],[83,-59,26,-75/26]]){let u=q(s,-354,o,a);e.push([u,c]),V(s,dt,-314,o,a,l*.67,49,21),V(u,St,0,0,0,l,37,40);for(let h=-3;h<=3;h++)V(u,et,h*5,0,0,l+.8,2,40);zt(u,et,-18,0,0,l*.69,l,6,1,39),V(u,o?et:ft,-20,0,0,l*.74,8,36),zt(u,dt,-24,0,0,l*.39,l*.63,3,.6,32),V(u,$t,-26,0,0,l*.28,5,32),V(u,Re,-29,0,0,l*.14,5,6),l>45&&Et(9,.8*l,(h,d,f)=>{V(u,$t,-21,h,d,.074*l,4,14),V(u,bt,-23,h,d,.052*l,1,12)}),l>45&&Et(l===75?4:3,.52*l,(h,d)=>{V(u,et,-26,h,d,6,6,6),V(u,ur,-29,h,d,4,4,6)})}let n=[[0,0,77,1],[45,178,57,1],[202,122,38,1],[121,33,34,-1]],i=[];for(let o=0;o<n.length;o++){let f=function([g,v,x,y],[S,b,A,w]){return Math.atan2(b-v,S-g)+Math.acos((x*y-A*w)/Math.hypot(S-g,b-v))},[a,l,c,u]=n[o],h=n[(o+n.length-1)%n.length],d=n[(o+1)%n.length],p=f(h,n[o]),_=f(n[o],d)-p;_*u>0&&(_-=u*yi*2);for(let g=0;g<=20;g++)i.push([a+u*c*vi(p+_*g/20),l+u*c*xi(p+_*g/20)])}for(let o=0;o<i.length;o++){let[a,l]=i[o],[c,u]=i[(o+1)%i.length];F(s,Ve,-354,(a+c)/2,(l+u)/2,33,Math.hypot(c-a,u-l)+.7,5).rotation.x=Math.atan2(u-l,c-a)}for(let o=0;o<4;o++){let a=260+o*14;Tt(s,o===1?bt:St,[[-296,a,-204],[-337,a,-130],[-332,a-22,19],[-316,a,81],[-239,a+8,116]],5+o*.65,18,9)}for(let o=0;o<3;o++)Tt(s,dt,[[-302,225-o*27,-40],[-319,219-o*27,-69],[-324,194-o*34,-122],[-314,139-o*31,-151],[-217,99-o*28,-141]],6,18,9);V(s,dt,-316,171,-140,41,64),V(s,St,-352,171,-140,35,21),V(s,et,-365,171,-140,26,10),V(s,bt,-371,171,-140,12,8,6);for(let[o,a]of[[-51,-92],[55,-105],[236,-31],[251,-112],[95,35],[2,95],[122,-60],[271,55]])V(s,ft,-313,o,a,12,46),V(s,et,-335,o,a,6,7,6);for(let[o,a]of[[-51,-92],[55,-105],[236,-31],[251,-112],[122,-60],[271,55]])zt(s,bt,-339,o,a,4.8,8.4,3,.5,16),V(s,et,-341,o,a,3.4,2,6);for(let o of[-1,1]){let a=243*o;Yt(s,dt,[a,272,-145],[a,337,-161],9,10),zt(s,dt,a,351,-162,10,18,11,2,19)}Tt(s,Ve,[[-307,210,-88],[-321,217,-129],[-304,243,-162],[-253,278,-178],[-245,309,-136]],7);for(let o of[-1,1]){let a=[[-245,334,o*226],[-320,341,o*266],[-349,302,o*300],[-368,224,o*334],[-397,140,o*367],[-402,80,o*369],[-392,11,o*349]];Tt(s,Mi,a,48,27,23),fr(s,[-320,335,o*269],a[2],52,ft);for(let c=0;c<9;c++){let u=xt(...a[2]).lerp(xt(...a[3]),.105*c);Yt(s,St,u.toArray(),u.clone().add(xt(-1,-4.5,o*1.9)).toArray(),53,53,25)}let l=q(s,...a.at(-1));l.quaternion.setFromUnitVectors(xt(0,1,0),xt(10,-69,-20*o).normalize()),vt(l,St,0,9,0,42,50,40,1,33),z(l,$t,0,3,0,42,4,33)}let r=[[-282,51,-285],[-359,3,-237],[-395,-43,-174],[-399,-51,-31],[-399,-54,121],[-393,-82,239],[-332,-82,302],[-225,-59,295],[-163,1,245],[-147,132,228],[-158,228,224]];Tt(s,Mi,r,34,46,19);for(let o of[1,2,3,4,6,7,9])fr(s,r[o],r[o+1],37,o%2?et:bt);for(let o=0;o<7;o++)nt(s,St,-399,-51,40+o*11,37,4,23);t.push(o=>{for(let[a,l]of e)a.rotation.x=o*l})}function Co(){let s=q(),t=q(s,21,-136,-2),e=q(t),n=[];return e.name="cover",Gh(t),Wh(t),Xh(t,n),Hh(e),{root:s,lid:e,showCover(i){e.traverse(r=>r.visible=i)},span:1240,aspect:1.14,rot:[.485,1.05,.03],animate(i){for(let r of n)r(i)}}}var Si=new E;function fe(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Si.copy(t),Si[n]=0,Si.normalize();let c=.5*o/(o+a),u=1-Si.angleTo(s)/l;return Math.sign(Si[e])===1?u*c:a/(o+a)+c+c*(1-u)}var dr=class s extends cn{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new E,c=new E,u=new E(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,m=new E,_=.5/o;for(let g=0,v=0;g<h.length;g+=3,v+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:m.set(1,0,0),f[v+0]=fe(m,c,"z","y",r,n),f[v+1]=1-fe(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),f[v+0]=1-fe(m,c,"z","y",r,n),f[v+1]=1-fe(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),f[v+0]=1-fe(m,c,"x","z",r,t),f[v+1]=fe(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),f[v+0]=1-fe(m,c,"x","z",r,t),f[v+1]=1-fe(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),f[v+0]=1-fe(m,c,"x","y",r,t),f[v+1]=1-fe(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),f[v+0]=fe(m,c,"x","y",r,t),f[v+1]=1-fe(m,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var xe=Math.PI*2,je=xe/4,xt=(s,t,e)=>new E(s,t,e),Ms=xt(0,1,0),yt=0,At=1,Q=2,$=3,Pe=4,_e=5,ys=6,qh=7,Yh=8,Zh=9,Jh=10,Ro=11,Kt=12,$h=13;function q(s,t=0,e=0,n=0){let i=new ni;return s&&s.add(i),i.position.set(t,e,n),i}function ve(s,t,e,n,i,r){typeof t=="number"&&([t,e]=[e,t]);let o=new Ae;return o.geometry=t,o.m=e,s.add(o),o.position.set(n,i,r),o}function F(s,t,e,n,i,r,o,a,l=0){return ve(s,l?new dr(r,o,a,1,l):new cn(r,o,a),t,e,n,i)}function z(s,t,e,n,i,r,o,a=32,l=r){return ve(s,new ii(l,r,o,a),t,e,n,i)}function nt(...s){let t=z(...s);return t.rotation.x=je,t}function V(...s){let t=z(...s);return t.rotation.z=-je,t}function Kh(s,t,e,n,i,r,o=56){return ve(s,new fn(r.map(([a,l])=>new N(a,l)),o),t,e,n,i)}function vt(s,t,e,n,i,r,o,a,l=.008,c=48){let u=Math.min((o-r)/4,a/4,l),h=a/2;return Kh(s,t,e,n,i,[[r,-h+u],[r+u,-h],[r+2*u,-h],[o-2*u,-h],[o-u,-h],[o,-h+u],[o,-h+2*u],[o,h-2*u],[o,h-u],[o-u,h],[o-2*u,h],[r+2*u,h],[r+u,h],[r,h-u],[r,-h+u]],c)}function It(...s){let t=vt(...s);return t.rotation.x=je,t}function zt(...s){let t=vt(...s);return t.rotation.z=-je,t}function Et(s,t,e,n=0){for(let i=0;i<s;i++){let r=n+i*xe/s;e(t*Math.cos(r),t*Math.sin(r),r,i)}}function Ie(s,t,e,n,i=24,r=9){return ve(s,new pi(new Un(e.map(o=>xt(...o))),i,n,r,!1),t,0,0,0)}function Yt(s,t,e,n,i,r=i,o=20){let a=xt(...e),l=xt(...n),c=a.clone().lerp(l,.5),u=z(s,t,c.x,c.y,c.z,i,a.distanceTo(l),o,r);return u.quaternion.setFromUnitVectors(Ms,l.sub(a).normalize()),u}function ge(s,t,e,n,i){let r=new $e(e.map(([o,a])=>new N(o,a)));return ve(s,new un(r,{depth:n,bevelSize:i,bevelThickness:i,bevelSegments:2}),t,0,0,-n/2)}function Ss(s,t,e,n,i){nt(s,$,t,e,n,i*1.12,i*.25,18),nt(s,yt,t,e,n+i*.38,i,i*.65,6),nt(s,Kt,t,e,n+i*.72,i*.49,i*.04,6)}function Qh(s){let t=[];function e(n){let i=0,r=0,o=[];for(let f of n.children){if(!f.geometry){e(f);continue}o.push(f),i+=f.geometry.attributes.position.count,r+=f.geometry.index?.count??f.geometry.attributes.position.count}if(!o.length)return;let a=new Float32Array(i*3),l=new Float32Array(i*3),c=new Float32Array(i),u=i<=65535?new Uint16Array(r):new Uint32Array(r),h=0,d=0;for(let f of o){f.updateMatrix();let p=f.geometry.applyMatrix4(f.matrix),{position:m,normal:_}=p.attributes;if(a.set(m.array,h*3),l.set(_.array,h*3),c.fill(f.m,h,h+m.count),p.index){let g=p.index.array;for(let v=0;v<g.length;v++)u[d++]=g[v]+h}else for(let g=0;g<m.count;g++)u[d++]=h+g;h+=m.count,f.parent=null}n.children=n.children.filter(f=>!f.geometry),t.push({p:n,pts:a,nrm:l,idx:u,mat:c,normal:new J})}return e(s),t}function jh(){let s=q(),t=q(s,0,-68,0),e=q(t),n=[];for(let r=0;r<=6;r++){let o=(r-3)*91;V(e,At,o,0,0,29,32,40);for(let a of[-1,1])V(e,$,o+a*13,0,0,30,2,40)}let i=[[-26,44],[-25,53],[-17,63],[-5,67],[9,66],[22,58],[26,45],[29,8],[42,-24],[44,-40],[31,-55],[12,-62],[-7,-63],[-28,-57],[-44,-43],[-42,-26],[-30,2]];for(let r=0;r<6;r++){let o=(r-2.5)*91,a=[0,2,1,1,2,0][r]*xe/3,l=q(e,o);l.rotation.x=a,V(l,At,0,45,0,23,34,40);for(let h of[-1,1]){let d=ge(l,Q,i,13,2.6);d.rotation.y=je,d.position.x=h*22,V(l,yt,h*14,45,0,26,1.6),V(l,$,h*31,-34,0,7,1.2,16)}let c=q(t,o),u=q(t,o);zt(c,yt,0,0,0,22,34,24,1.4,36),zt(c,Ro,0,0,0,21,23,24.3,.3,32),F(c,Q,0,79,0,8,118,19,2);for(let h of[-1,1])F(c,yt,0,79,h*10,18,115,5,1).rotation.x=-h*.035,F(c,yt,0,-1,h*29,21,28,12,2),z(c,$,0,-18,h*29,6,10,8),z(c,At,0,-16,h*29,7,2,20);zt(c,yt,0,144,0,10,18,21,1),vt(u,yt,0,19,0,3,42,31,.85,56),z(u,Q,0,34.4,0,31,1.5,48),z(u,$,0,34.5,0,24,2,48),vt(u,At,0,35.6,0,29,39,1.3,.16,48);for(let h of[11,17,23,29])vt(u,h===11?$:Q,0,h,0,40.5,41.99,2.25,.3,48);for(let h of[-1,1]){V(u,yt,h*23,0,0,16,18),zt(u,Q,h*33,0,0,9,14,2,.3);let d=new fn([[-22,36],[-23,39],[-21,41],[5,41],[7,39],[7,36]].map(([f,p])=>new N(p,f)),22,-1,2);ve(u,yt,d,0,0,0).rotation.y=h===1?0:Math.PI,ve(u,Q,new fn([new N(41.2,-19),new N(41.2,1)],16,-.57,1.14),0,0,0).rotation.y=h===1?0:Math.PI}V(u,At,0,0,0,9,69),V(u,$,0,0,0,6,70),u.name="piston "+(r+1),c.name="rod "+(r+1),n.push({link:c,piston:u,phase:a})}for(let r=0;r<8;r++)V(e,r%2?$:Q,-291-r*4,0,0,66-r%2*3,4.1,60);return zt(e,yt,-322,0,0,52,65,4,1),V(e,$,-322,0,0,37,5),Et(4,25,(r,o)=>{V(e,At,-326,r,o,6,5,6),V(e,$,-329,r,o,3,2,6)}),V(e,$,-327,0,0,12,7,6),zt(e,$,290,0,0,12,49,10,2),Et(8,35,(r,o)=>V(e,yt,296,r,o,5,5,6)),{root:s,span:710,aspect:1.4,rot:[.34,-.55,.115],animate(r){e.rotation.x=r;for(let{link:o,piston:a,phase:l}of n){let c=r+l,u=45*Math.sin(c),h=45*Math.cos(c);o.position.set(o.position.x,h,u),o.rotation.x=-Math.asin(u/144),a.position.y=h+Math.sqrt(144**2-u*u)}}}}function tu(){let s=q(),t=q(s,0,-1.19,0),e=q(t),n=q(e,-.24,.08,-.3);n.rotation.z=.205,z(n,$,0,.86,0,.187,1.85),z(n,Q,0,.9,0,.192,1.12);for(let[g,v,x,y]of[[.08,.22,.1,yt],[.29,.21,.05,$],[1.52,.24,.14,$],[1.59,.5,.056,Q],[1.64,.485,.052,Pe],[1.75,.2,.11,Kt],[1.81,.17,.08,At]])z(n,y,0,g,0,v,x);let i=1.666,r=.0825,o=3.48-r-i,a=q(n,0,i,0),l=q(n,0,3.48,0);l.name="top mount",a.name="coil",n.name="strut",e.name="carrier";let c=[];for(let g=0;g<=105;g++){let v=g/105,x=v*xe*5.75,y=.414-.052*Math.pow(Math.abs(v*2-1),5);c.push([y*Math.cos(x),.058+(o-.116)*(v-.22*Math.sin(v*xe)/xe),y*Math.sin(x)])}Ie(a,_e,c,.058,190,14),z(l,At,0,-1.1,0,.092,2.22),z(l,Kt,0,-.5,0,.159,1.04);for(let g=0;g<13;g++)z(l,Pe,0,-.08-.07*g,0,.183,.047,22,.204);for(let[g,v,x,y]of[[-.045,.455,.075,Kt],[.025,.458,.065,yt],[.105,.345,.114,$],[.18,.534,.065,yt],[.238,.356,.073,Q],[.295,.21,.077,Pe],[.346,.156,.044,At],[.416,.115,.131,Q]])z(l,y,0,g,0,v,x,44);Et(3,.446,(g,v)=>{z(l,At,g,.26,v,.03,.177,12),z(l,$,g,.25,v,.068,.066,6)}),vt(l,$,0,.217,0,.373,.489,.016,.003),vt(l,At,0,.371,0,.117,.169,.015,.002),z(l,$,0,.489,0,.071,.02,12),z(l,Kt,0,.502,0,.038,.009,6),Et(3,.446,(g,v)=>{vt(l,Q,g,.223,v,.034,.08,.014,.003,20);for(let x=0;x<4;x++)z(l,$,g,.289+x*.014,v,.034,.006,12)});for(let g of[-1,1])Yt(n,Q,[g*.179,1.23,0],[g*.355,1.56,0],.042,.059),Yt(n,Q,[0,1.23,g*.179],[0,1.56,g*.355],.042,.059);let u=ge(e,yt,[[-.27,.95],[-.02,.93],[.02,.48],[.36,.13],[.39,-.4],[.29,-.59],[-.41,-.59],[-.36,-.23],[-.47,.32]],.29,.047);u.position.z=-.13;for(let g of[.43,.79])z(n,yt,0,g,0,.248,.153),F(n,Q,.19,g,.1,.28,.17,.21,.032),Ss(n,.24,g,.213,.067);for(let g of[-1,1])Yt(e,Q,[.06,.14,.04],[g*.32,-.51,.02],.1,.13);nt(e,$,0,0,.083,.354,.26),It(e,yt,0,0,.227,.112,.421,.093,.014),It(e,At,0,0,.316,.125,.188,.108,.012),nt(e,Q,0,0,.346,.122,.063,12),Et(5,.293,(g,v)=>{nt(e,$,g,v,.276,.058,.011,24),nt(e,Kt,g,v,.282,.045,.011,20)}),It(e,Q,0,0,.124,.343,.391,.037,.004,48),It(e,$,0,0,.281,.192,.214,.012,.003,40),It(e,yt,0,0,.367,.082,.123,.026,.003,32),nt(e,$,0,0,.381,.081,.015,14),nt(e,Kt,0,0,.39,.046,.005,6),Et(5,.293,(g,v,x)=>{It(e,At,g,v,.279,.042,.056,.015,.003,20);let y=.34*Math.cos(x+.628),S=.34*Math.sin(x+.628);nt(e,Q,y,S,.276,.032,.009,12),nt(e,$,y,S,.282,.025,.005,12)});for(let g of[-1,1])Yt(e,Q,[-.28,.64,-.01],[.08+.19*g,.29,-.012],.038,.063);Ie(n,Pe,[[-.1,1.5,-.19],[-.25,1.39,-.2],[-.246,.94,-.19],[-.278,.42,-.11],[-.218,.17,-.19],[.096,.038,-.2]],.017);for(let g of[.39,1.04,1.37])z(n,$,0,g,0,.199,.037,32),F(n,$,-.221,g,-.169,.138,.057,.098,.016);let h=[];for(let[g,v]of[[[-.32,-.54,.01],[-1.92,-.51,-1.7]],[[.27,-.56,-.04],[.59,-.46,-2.51]],[[.43,.063,-.2],[1.01,.24,-2.17]]]){let[x,y,S]=g,b=xt(...v),A=xt(...g),w=q(t),T=b.distanceTo(A),I=y>0;z(e,$,x,y,S,.128,.151),z(e,Pe,x,y+.083,S,.095,.066),z(e,At,x,y+.147,S,.069,.116,6);for(let C of[-1,1])z(e,Q,x,y+.086+C*.023,S,.102,.012,20);if(z(e,Kt,x,y+.207,S,.042,.01,8),I){Yt(w,Q,[0,0,0],[0,T,0],.047,.06);for(let C=0;C<9;C++)z(w,Kt,0,T-.56+.06*C,0,.114+C*.007,.052,16)}else{let C=ge(w,yt,[[-.115,.02],[.134,.04],[.104,.47],[.222,T*.72],[.23,T-.03],[-.097,T-.05],[-.022,T*.71],[-.095,.49]],.102,.042);for(let O of[-1,1])Ie(w,Q,[[.006,.15,.093*O],[.007,.5,.093*O],[.111,T*.7,.093*O],[.059,T-.15,.093*O]],.021,12);It(w,yt,0,T,0,.139,.226,.294,.016,26),It(w,Pe,0,T,0,.071,.157,.259,.01,24),It(w,At,0,T,0,.038,.078,.335,.01,16)}w.name=I?"tie rod":"lower arm",h.push({l:w,inner:b,outer:A,length:T})}Yt(n,yt,[0,1.33,0],[.43,1.27,0],.07),Yt(n,Q,[.43,1.27,0],[.6,-.17,-.54],.042),Ie(n,Kt,[[.17,1.23,.08],[.37,1,.13],[.51,.47,.11],[.41,.22,-.23],[.03,.14,-.27]],.024);let d=n.position.clone(),f=Ms.clone().applyQuaternion(n.quaternion),p=d.clone().addScaledVector(f,3.48),m;function _(g,v){let x=d.clone().add(xt(v.x,g,v.y)),y=p.clone().sub(x),S=y.length();y.normalize(),e.quaternion.setFromUnitVectors(f,y).multiply(new me().setFromAxisAngle(f,v.z)),e.position.copy(x).sub(d.clone().applyQuaternion(e.quaternion)),l.position.y=S,a.scale.y=(S-r-i)/o;let b=xt();for(let[A,{l:w,outer:T,inner:I,length:C}]of h.entries())w.position.copy(T).applyQuaternion(e.quaternion).add(e.position),b.setComponent(A,w.position.distanceToSquared(I)-C*C);return b}return{root:s,rot:[.24,-.33,-.16],span:6.05,aspect:1.01,animate(g){if(g===m)return;m=g;let v=xt(),x=g*.59,y=1e-5;for(let S=0;S<6;S++){let b=_(x,v);if(b.lengthSq()<1e-20)break;let A=[0,1,2].map(T=>_(x,v.clone().setComponent(T,v.getComponent(T)+y)).sub(b).divideScalar(y)),w=new J().setFromMatrix4(new ne().makeBasis(...A));v.sub(b.applyMatrix3(w.invert()))}_(x,v);for(let{l:S,inner:b}of h)S.quaternion.setFromUnitVectors(Ms,b.clone().sub(S.position).normalize());s.position.set(.11,-.2,0)}}}function pr(s,t,e){let n=Math.max(0,Math.min(1,(s-t)/(e-t)));return n*n*(3-2*n)}function Io(s){let t=pr(s,0,.2),e=pr(s,.19,.51),n=pr(s,.52,.76),i=pr(s,.77,1);return{free:t,apart:e,exit:n,fan:i,rotorX:-1.31*e,calX:1.51*e,padX:1.51*e-1.31*n}}function eu(){let s=q(),t=q(s),e=q(s),n=q(s),i=[];t.name="rotor",n.name="caliper",e.name="wheel bolts",Et(60,1.52,(h,d,f)=>F(t,Q,h,d,0,.698,.037,.17).rotation.z=f+.26);for(let h of[-1,1]){let d=new $e;d.absarc(0,0,1.899,0,xe,!1),((m,_,g)=>{let v=new ke;v.absarc(m,_,g,0,xe,!0),d.holes.push(v)})(0,0,1.13);for(let m=0;m<5;m++)Et(22,1.235+m*.131,(_,g,v,x)=>{if((x+m)%2&&m%2)return;let y=new ke;for(let S=0;S<=12;S++){let b=-xe*S/12,A=_+.026*Math.cos(b),w=g+.026*Math.sin(b);S?y.lineTo(A,w):y.moveTo(A,w)}d.holes.push(y),It(t,Q,_,g,h*.179,.026,.032,.002,4e-4,12)},m*.07);let p=new un(d,{depth:.096,curveSegments:64,bevelEnabled:!1});ve(t,p,yt,0,0,h*.13-.048),It(t,At,0,0,h*.13,1.892,1.9,.096,.004,128),It(t,$,0,0,h*.13,1.126,1.134,.096,.002,108);for(let m=0;m<17;m++){let _=1.18+m*.042,g=ve(t,m%3?Q:At,new fi(_,_+.0023,120),0,0,h*.1783);h<0&&(g.rotation.y=Math.PI)}}let r=q(t);r.name="hat",It(t,Q,0,0,.057,.795,1.14,.15,.018),It(r,$,0,0,.214,.798,.94,.258,.03),It(r,At,0,0,.35,.801,.9,.035,.008),It(r,Q,0,0,.39,.332,.39,.12,.012),Et(12,1.041,(h,d)=>Ss(t,h,d,.133,.049));let o=new $e;o.absarc(0,0,.83,0,xe);function a(h,d,f){let p=new ke;p.absarc(h,d,f,0,xe,!0),o.holes.push(p)}a(0,0,.355),Et(5,.56,(h,d)=>{a(h,d,.085),It(r,$,h,d,.37,.081,.106,.012,.002,28),nt(e,Q,h,d,.252,.064,.376,24),nt(e,Q,h,d,.404,.096,.055,24),nt(e,At,h,d,.482,.092,.112,6),nt(e,$,h,d,.54,.048,.012,6);for(let f=0;f<9;f++)nt(e,$,h,d,.074+.021*f,.069,.009,18)},je),ve(r,new un(o,{depth:.199,bevelEnabled:!1,curveSegments:14}),yt,0,0,.167);for(let h of[-1,1]){let d=q(n,0,0,h*.48),f=q(s);d.name="jaw",f.name=h>0?"outer pad":"inner pad";let p=[[-.408,.56],[-.414,.672],[-.336,.735],[-.23,.735],[-.199,.685],[.126,.685],[.245,.526],[.319,.241],[.33,0],[.319,-.241],[.245,-.526],[.126,-.685],[-.199,-.685],[-.23,-.735],[-.336,-.735],[-.414,-.672],[-.408,-.56],[-.322,-.34],[-.288,0],[-.322,.34]];ge(f,Q,p,.024,.009).position.z+=h*.262,ge(f,$h,p.map(([_,g])=>[_*.94,g*.95]),.008,.004).position.z+=h*.287;for(let _ of[-1,1]){let g=[[-.271,.028],[.281,.028],[.263,.227],[.19,.477],[.101,.614],[-.319,.614],[-.28,.383],[-.252,.215]].map(([v,x])=>[v,_*x]);ge(f,Pe,g,.039,.009).position.z+=h*.22,nt(f,yt,-.316,_*.653,h*.285,.041,.013,20),nt(f,Kt,-.316,_*.653,h*.293,.023,.005,20)}for(let _=-1;_<=1;_++)It(f,Q,-.035-.058*Math.abs(_),_*.431,h*.295,.147,.161,.007,.001,28);i.push(f),ge(d,_e,[[1.085,.6],[1.1,.78],[1.26,.915],[1.55,.968],[1.783,.845],[1.955,.51],[2.03,.25],[2.03,-.25],[1.955,-.51],[1.783,-.845],[1.55,-.968],[1.26,-.915],[1.1,-.78],[1.085,-.6],[1.22,-.27],[1.24,.27]],.15,.049);for(let _=-1;_<=1;_++){let g=1.54-.14*Math.abs(_);nt(d,_e,g,_*.535,0,.279,.294),nt(d,Kt,g,_*.535,-h*.151,.208,.019),It(d,Q,g,_*.535,-h*.159,.133,.181,.016,.003,24)}for(let _ of[-.715,.715])Ss(d,1.68,_,h*.145,.054),It(d,Q,1.68,_,h*.152,.059,.078,.01,.002,24);for(let _ of[-1,1])Ie(d,_e,[[1.36,_*.04,h*.149],[1.317,_*.395,h*.147],[1.253,_*.63,h*.132],[1.36,_*.786,h*.114],[1.56,_*.822,h*.109]],.032,14),Ie(d,_e,[[1.755,_*.08,h*.138],[1.81,_*.38,h*.123],[1.726,_*.59,h*.122]],.029,12);z(d,Q,1.52,.98,0,.054,.094,6),z(d,$,1.52,1.039,0,.037,.06,16),z(d,Pe,1.52,1.069,0,.046,.037,16),F(d,_e,1.563,0,h*.139,.47,1.302,.103,.046);for(let _ of[-.88,.88])F(d,_e,1.79,_,0,.36,.166,.178,.038)}for(let h of[-.8,.8]){let d=q(n);d.name="bridge",F(d,_e,2.006,h,0,.217,.269,1.031,.057);let f=q(n);f.name="crossbar",F(f,_e,1.842,Math.sign(h)*.936,0,.238,.119,.946,.041);for(let p of[-1,1]){let m=q(n);m.name="foot",F(m,_e,1.86,h,p*.466,.394,.271,.185,.052)}}let l=q(n);l.name="retainer";for(let h of[-.31,.31])nt(l,At,1.963,h,0,.033,1.04,16);Ie(l,At,[[1.963,.34,.02],[2.015,.15,.02],[2.035,0,.02],[2.015,-.15,.02],[1.963,-.34,.02]],.024);let c=q(n);c.name="outer line";for(let h of[-1,1])z(c,Q,1.52,-.992,h*.48,.05,.106,6),z(c,$,1.52,-1.038,h*.48,.034,.044,12);Ie(c,$,[[1.52,-1.04,-.48],[1.564,-1.117,-.463],[1.75,-1.144,-.29],[1.78,-1.143,0],[1.75,-1.144,.29],[1.564,-1.117,.463],[1.52,-1.04,.48]],.021,28);let u=q(n,1.56,0,.674);u.rotation.z=je,u.name="badge";for(let h=0;h<3;h++)ge(u,[Jh,_e,Yh][h],[[-.42+h*.102,-.14],[-.33+h*.102,-.14],[-.21+h*.102,.14],[-.3+h*.102,.14]],.008,0);return ge(u,qh,[[-.11,-.14],[.01,.14],[.14,.14],[.147,-.045],[.277,.14],[.41,.14],[.392,-.14],[.306,-.14],[.316,.042],[.2,-.14],[.085,-.14],[.08,.042],[.005,-.14]],.008,0),{root:s,rot:[.14,-.54,.075],span:4.83,aspect:1.035,animate(h){let{rotorX:d,calX:f,padX:p,free:m,fan:_}=Io(h);t.position.x=d,n.position.x=f,e.position.set(d,0,1.34*m),i.forEach((g,v)=>{let x=v?1:-1;g.position.set(1.51+p,-x*.936*_,x*.3*_),g.rotation.y=x*.21*_})}}}function nu(){let s=q(),t=q(s),e=q(s),n=q(s);vt(e,Kt,0,0,0,.355,.407,1.85,.018);for(let r of[-.948,.948])vt(e,Pe,0,r,0,.347,.786,.123,.018),vt(e,Q,0,r+Math.sign(r)*.057,0,.639,.774,.017,.003),vt(e,$,0,r+Math.sign(r)*.092,0,.344,.426,.09,.014);Et(76,.568,(r,o,a,l)=>{F(e,ys,r,0,o,.344,1.84,.025).rotation.y=-a+.082,F(e,l%3?ys:Ro,r,0,o,.344,1.84,.025).rotation.y=-a-.082,z(e,ys,1.304*r,0,1.304*o,.015,1.83,7)}),vt(t,$,0,0,0,.768,.868,.647,.057),z(t,Pe,0,-.319,0,.858,.128),z(t,$,0,-.436,0,.41,.187,6),z(t,Kt,0,-.534,0,.32,.018,6),Et(18,.842,(r,o,a)=>F(t,Q,r,-.119,o,.156,.475,.053,.016).rotation.y=-a),vt(t,$,0,.14,0,.758,.938,.091,.016),vt(t,Kt,0,.277,0,.738,.85,.374,.016);for(let r=0;r<4;r++)vt(t,Q,0,.226+r*.065,0,.837,.886,.035,.006);vt(t,$,0,.032,0,.287,.319,.751,.006);let i=ve(n,Zh,new di(.87,.039,12,80),0,0,0);return i.rotation.x=je,{root:s,rot:[.315,-.46,-.44],span:5.36,aspect:.89,animate(r){t.position.y=-.99-r*1.067,t.rotation.y=r*3.5,n.position.y=-.796-r*.31,e.position.y=.255+.969*r,s.position.y=.098}}}function Po(s){let t={engine:Co,crank:jh,brakes:eu,filter:nu,suspension:tu}[s](),e=Qh(t.root);return{...t,chunks:e,update(n,i,r=0){t.animate(n);let[o,a,l]=t.rot;if(s==="brakes"){let{free:c,apart:u}=Io(n),h=a+i+r*.232;t.root.position.x=-(.092+.094*u)*Math.cos(h),this.span=4.79+c*.13+2.63*u,this.aspect=1.075+.405*u}t.root.rotation.set(o,a+i+r*(s==="brakes"?.232:s==="suspension"?0:.33),l,"ZXY"),t.root.updateMatrixWorld();for(let c of e)c.normal.getNormalMatrix(c.p.matrixWorld)}}}var bs=new Map;function Lo(s){if(bs.has(s))return bs.get(s);let t=Po(s);t.update(0,0,0);let e={part:t};if(["engine","brakes","suspension"].includes(s)){let r=function(o,a){i.set(o,a),o.children.forEach((l,c)=>r(l,a.children[c]))},n=t.root.clone(!0),i=new Map;r(t.root,n),e.assembled={root:n,chunks:t.chunks.map(({pts:o,nrm:a,mat:l,idx:c,p:u,normal:h})=>({pts:o,nrm:a,mat:l,idx:c,p:i.get(u),normal:h.clone()}))}}return bs.set(s,e),e}var ws=s=>Lo(s).part,Do=s=>Lo(s).assembled;var se=Uint8Array,On=Uint16Array,iu=Int32Array,Uo=new se([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),No=new se([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ru=new se([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Fo=function(s,t){for(var e=new On(31),n=0;n<31;++n)e[n]=t+=1<<s[n-1];for(var i=new iu(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)i[r]=r-e[n]<<5|n;return{b:e,r:i}},Oo=Fo(Uo,2),Bo=Oo.b,su=Oo.r;Bo[28]=258,su[258]=28;var zo=Fo(No,0),ou=zo.b,jg=zo.r,As=new On(32768);for(ct=0;ct<32768;++ct)He=(ct&43690)>>1|(ct&21845)<<1,He=(He&52428)>>2|(He&13107)<<2,He=(He&61680)>>4|(He&3855)<<4,As[ct]=((He&65280)>>8|(He&255)<<8)>>1;var He,ct,bi=(function(s,t,e){for(var n=s.length,i=0,r=new On(t);i<n;++i)s[i]&&++r[s[i]-1];var o=new On(t);for(i=1;i<t;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(e){a=new On(1<<t);var l=15-t;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],u=t-s[i],h=o[s[i]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)a[As[h]>>l]=c}else for(a=new On(n),i=0;i<n;++i)s[i]&&(a[i]=As[o[s[i]-1]++]>>15-s[i]);return a}),wi=new se(288);for(ct=0;ct<144;++ct)wi[ct]=8;var ct;for(ct=144;ct<256;++ct)wi[ct]=9;var ct;for(ct=256;ct<280;++ct)wi[ct]=7;var ct;for(ct=280;ct<288;++ct)wi[ct]=8;var ct,ko=new se(32);for(ct=0;ct<32;++ct)ko[ct]=5;var ct;var au=bi(wi,9,1);var lu=bi(ko,5,1),Ts=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},ye=function(s,t,e){var n=t/8|0;return(s[n]|s[n+1]<<8)>>(t&7)&e},Es=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},cu=function(s){return(s+7)/8|0},hu=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new se(s.subarray(t,e))};var uu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Me=function(s,t,e){var n=new Error(t||uu[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Me),!e)throw n;return n},fu=function(s,t,e,n){var i=s.length,r=n?n.length:0;if(!i||t.f&&!t.l)return e||new se(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new se(i*3));var c=function(Ht){var gt=e.length;if(Ht>gt){var Ut=new se(Math.max(gt*2,Ht));Ut.set(e),e=Ut}},u=t.f||0,h=t.p||0,d=t.b||0,f=t.l,p=t.d,m=t.m,_=t.n,g=i*8;do{if(!f){u=ye(s,h,1);var v=ye(s,h+1,3);if(h+=3,v)if(v==1)f=au,p=lu,m=9,_=5;else if(v==2){var b=ye(s,h,31)+257,A=ye(s,h+10,15)+4,w=b+ye(s,h+5,31)+1;h+=14;for(var T=new se(w),I=new se(19),C=0;C<A;++C)I[ru[C]]=ye(s,h+C*3,7);h+=A*3;for(var O=Ts(I),B=(1<<O)-1,X=bi(I,O,1),C=0;C<w;){var k=X[ye(s,h,B)];h+=k&15;var x=k>>4;if(x<16)T[C++]=x;else{var j=0,tt=0;for(x==16?(tt=3+ye(s,h,3),h+=2,j=T[C-1]):x==17?(tt=3+ye(s,h,7),h+=3):x==18&&(tt=11+ye(s,h,127),h+=7);tt--;)T[C++]=j}}var Y=T.subarray(0,b),Z=T.subarray(b);m=Ts(Y),_=Ts(Z),f=bi(Y,m,1),p=bi(Z,_,1)}else Me(1);else{var x=cu(h)+4,y=s[x-4]|s[x-3]<<8,S=x+y;if(S>i){l&&Me(0);break}a&&c(d+y),e.set(s.subarray(x,S),d),t.b=d+=y,t.p=h=S*8,t.f=u;continue}if(h>g){l&&Me(0);break}}a&&c(d+131072);for(var it=(1<<m)-1,rt=(1<<_)-1,K=h;;K=h){var j=f[Es(s,h)&it],ht=j>>4;if(h+=j&15,h>g){l&&Me(0);break}if(j||Me(2),ht<256)e[d++]=ht;else if(ht==256){K=h,f=null;break}else{var Vt=ht-254;if(ht>264){var C=ht-257,Lt=Uo[C];Vt=ye(s,h,(1<<Lt)-1)+Bo[C],h+=Lt}var ae=p[Es(s,h)&rt],Te=ae>>4;ae||Me(3),h+=ae&15;var Z=ou[Te];if(Te>3){var Lt=No[Te];Z+=Es(s,h)&(1<<Lt)-1,h+=Lt}if(h>g){l&&Me(0);break}a&&c(d+131072);var Ee=d+Vt;if(d<Z){var wt=r-Z,Dt=Math.min(Z,Ee);for(wt+d<0&&Me(3);d<Dt;++d)e[d]=n[wt+d]}for(;d<Ee;++d)e[d]=e[d-Z]}}t.l=f,t.p=K,t.b=d,t.f=u,f&&(u=1,t.m=m,t.d=p,t.n=_)}while(!u);return d!=e.length&&o?hu(e,0,d):e.subarray(0,d)};var du=new se(0);var pu=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&Me(6,"invalid gzip data");var t=s[3],e=10;t&4&&(e+=(s[10]|s[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!s[e++]);return e+(t&2)},mu=function(s){var t=s.length;return(s[t-4]|s[t-3]<<8|s[t-2]<<16|s[t-1]<<24)>>>0};function Vo(s,t){var e=pu(s);return e+8>s.length&&Me(6,"invalid gzip data"),fu(s.subarray(e,-8),{i:2},t&&t.out||new se(mu(s)),t&&t.dictionary)}var gu=typeof TextDecoder<"u"&&new TextDecoder,_u=0;try{gu.decode(du,{stream:!0}),_u=1}catch{}var{sin:Cs,abs:Ho,min:Go,max:Is}=Math,Rs=s=>Is(0,Go(1,s));function Wo(s,t,e){return 1+.345*(Rs((1.28-e)/.3)*Rs((.34-t)/.18))*Is(0,Cs(s))**22/(1+2.9*Ho(Math.cos(s)))}function Xo(s){let t=s[0]===31?Vo(s):s,e=new DataView(t.buffer,t.byteOffset,t.byteLength),n=e.getUint32(4,!0),i=e.getUint32(8,!0);if(e.getUint32(0)!==1194864717||t.length!==12+n*13+i*2||i%3)throw Error("Corrupt G80 mesh");let r=q(),o=new Float32Array(n*3),a=new Float32Array(n*3),l=new Int16Array(t.buffer,t.byteOffset+12,n*6);for(let f=0,p=0;f<6;f++){let m=f<3?o:a,_=f<3?.1:1/32767,g=0;for(let v=f%3;v<n*3;v+=3)g=g+l[p++]<<16>>16,m[v]=g*_}let c=new Int16Array(t.buffer,t.byteOffset+12+n*12,i),u=new Uint32Array(i);for(let f=0,p=0;f<i;f++)u[f]=p+=c[f];let h=new Float32Array(t.subarray(t.length-n)),d={p:r,pts:o,nrm:a,idx:u,mat:h,normal:new J};return{root:r,chunks:[d],span:5530,aspect:2.04,lens:12300,update(f,p=.18,m=null,_=0,g=null){r.rotation.set(p,f,0,"XYZ");let v=m?xt(m[0]-2397,m[1]-696,m[2]).multiplyScalar(_):xt();g&&v.set(g[0]-2397,g[1]-696,g[2]),r.position.copy(v).applyQuaternion(r.quaternion).negate(),r.position.x+=215*Cs(2*f)*(1-_)*(1-Rs(v.length()/1250)),r.updateMatrixWorld(),d.normal.getNormalMatrix(r.matrixWorld);let x=Ho(Cs(f));return this.span=(5530-2130*x**5)*(1-.54*_),this.aspect=this.span/(2310+Is(0,p-.18)*3950)/(1-.54*_),this.lens=12100-_*4400,(y,S,b,A,w)=>{let T=xt(y-2397,S-696,b).applyMatrix4(r.matrixWorld),I=Go(A,w*this.aspect)/this.span/(1-T.z/this.lens);return[A/2+T.x*I,w/2-T.y*I]}}}}var mr=[[189,198,212,1],[226,234,244,1.3],[111,122,137,.94],[52,61,73,.68],[31,35,41,.21],[11,80,232,1.12],[225,161,65,.18],[250,251,253,.26],[233,31,51,.25],[27,30,37,.66],[67,194,252,.34],[188,122,48,.58],[16,19,24,.2],[109,121,138,.4],[36,40,48,.24],[19,23,27,.44],[157,162,169,.78],[160,135,106,.8],[141,149,162,1],[16,22,32,1],[6,9,12,.05],[240,251,255,0],[255,12,22,0],[16,17,21,.065],[195,202,217,1.35],[25,28,34,.36],[89,95,103,.4],[107,3,8,.34],[52,57,68,.61],[8,12,18,.065],[12,18,29,.26]],gr=mr.length,xu=[.34,.59,.23,.18,.11,.58,.38,.93,.9,.15,.81,.35,.04,.24,.25,.19,.39,.28,.096,.05,.012,.99,.97,.04,.64,.097,.14,.12,.31,.54,.054],Nt;function Ps(){if(Nt)return Nt;Nt=new Uint8ClampedArray(256*256*8*mr.length);for(let s=0;s<256;s++)for(let t=0;t<256;t++){let e=t/127.5-1,n=s/127.5-1,i,r,o,a,l=e*e+n*n,c=1+Math.min(l,1);e=2*e/c,n=2*n/c,i=Math.max(0,(1-l)/c),r=2*e*i,o=2*n*i,a=2*i*i-1;let u=.21+.48*Math.max(0,-e*.44+n*.74+i*.51)+.18*Math.abs(e)+.26*Math.max(0,n),h=(v,x)=>Math.exp(-((v/x)**2)),d=.81*h(r+.76+.12*o,.155)+.56*h(r-.75,.079)+.23*h(o+.73,.107)+.71*h(o-.66-r*.18,.193)+.35*h(a+.77,.265),f=.36*h(e-.89,.109)+.6*h(n-.92,.08),p=.8*h(r-.37-.25*o,.2)*h(o,.98)+.45*h(o+.39,.19),m=(1-i)**2.53,_=.054*Math.max(0,n)+.108*d+.072*h(o-.32,.14)+.68*m,g=[55,108,175];for(let v=0;v<mr.length;v++){let x=mr[v],y=x[3],S=v===5?d**2*.63:d,b=(v*65536+s*256+t)*4;for(let T=0;T<3;T++)Nt[b+T]=x[T]*u*(1-Math.min(.79,p*y))+(S*(T===0?122:130)+f*g[T])*y;if(v===18||v===19){let T=o+.09*r+.18*r*r-.1*a,I=h(T-.71,.18)*.72+h(T-.65,.046)*.48,C=h(T+.52,.19)*.34,O=h(r-.85+.23*o,.066)*.46+h(r+.92-.27*o,.05)*.83,B=(1-i)**3,X=.22+.49*Math.max(0,n)+.26*Math.max(0,-e*.78+i*.39)+.1*r;X*=1-.38*h(T+.14,.135);let k=v===19?.39:1,j=(I+O+C+.35*B)*k;for(let tt=0;tt<3;tt++)Nt[b+tt]=x[tt]*X+j*[142,157,178][tt]+(tt+1)*2}if(v===30)for(let T=0;T<3;T++)Nt[b+T]=x[T]*(.52+.37*n)+[48,62,80][T]*(.55*h(o-.76,.17)+.28*h(r-.6,.34)+.42*(1-i)**3);if(v===21||v===22)for(let T=0;T<3;T++)Nt[b+T]=x[T];Nt[b+3]=255,b+=gr*65536*4;let A=v===18?1:v===19?.59:v===20?.03:v===23?.24:v===29?.06:.39,w=xu[v]+_*A;Nt[b]=4+w*27+w*w*70,Nt[b+1]=14+w*177+w*w*38,Nt[b+2]=27+w*348,Nt[b+3]=255,(v===21||v===7)&&(Nt[b]=224,Nt[b+1]=Nt[b+2]=255),(v===22||v===8)&&(Nt[b]=255,Nt[b+1]=54,Nt[b+2]=95)}}return Nt}function Ls(){Ps()}function vu(s,t,e,n=!1,i={}){let r=t*e,o=Math.min(t,e*s.aspect)/s.span;i.size!==r&&(i.size=r,i.z=new Float32Array(r),i.out=new Uint32Array(r));let a=i.z,l=i.out,c=new Uint32Array(Ps().buffer);a.fill(-1e6),l.fill(0);let u=!1,h=s.hologram,d=s.band??-5e3,f;h&&(f=i.mask??=new Uint8Array(r)),h&&f.length!==r&&(f=i.mask=new Uint8Array(r));for(let p of s.chunks){if(!p.p.visible)continue;p.overlay&&(a.fill(-1e6),u=!0);let{pts:m,nrm:_,idx:g,mat:v}=p,x=p.p.matrixWorld.elements,y=p.normal.elements,S=p.tmp??=new Float32Array(m.length/3*5);for(let b=0,A=0;b<m.length;b+=3,A+=5){let w=m[b],T=m[b+1],I=m[b+2],C=s.lens?1/(1-(w*x[2]+T*x[6]+I*x[10]+x[14])/s.lens):1;S[A]=(w*x[0]+T*x[4]+I*x[8]+x[12])*o*C+t*.5,S[A+1]=e*.5-(w*x[1]+T*x[5]+I*x[9]+x[13])*o*C,S[A+2]=(w*x[2]+T*x[6]+I*x[10]+x[14])*o,w=_[b],T=_[b+1],I=_[b+2];let O=w*y[0]+T*y[3]+I*y[6],B=w*y[1]+T*y[4]+I*y[7],X=w*y[2]+T*y[5]+I*y[8],k=127.48/(Math.sqrt(O*O+B*B+X*X+1e-6)+Math.max(X,0));S[A+3]=127.5+O*k,S[A+4]=127.5+B*k}for(let b=0;b<g.length;b+=3){let A=g[b]*5,w=g[b+1]*5,T=g[b+2]*5,I=S[A],C=S[A+1],O=S[w],B=S[w+1],X=S[T],k=S[T+1],j=O-I,tt=B-C,Y=X-I,Z=k-C,it=j*Z-Y*tt;if(it>=-1e-5)continue;let rt=Math.max(0,Math.ceil(Math.min(I,O,X))),K=Math.min(t-1,Math.floor(Math.max(I,O,X))),ht=Math.max(0,Math.ceil(Math.min(C,B,k))),Vt=Math.min(e-1,Math.floor(Math.max(C,B,k)));if(rt>K||ht>Vt)continue;let Lt=Z/it,ae=-tt/it,Te=v[g[b]],Ee=(Te+(h&&!u?gr:0))*65536;for(let wt=ht;wt<=Vt;wt++){let Dt=(rt-I)*Lt-(wt-C)*Y/it,Ht=(rt-I)*ae+(wt-C)*j/it,gt=wt*t+rt;for(let Ut=rt;Ut<=K;Ut++,gt++,Dt+=Lt,Ht+=ae){let P=1-Dt-Ht;if(Dt<-1e-5||Ht<-1e-5||P<-1e-5)continue;let M=P*S[A+2]+Dt*S[w+2]+Ht*S[T+2];if(M<=a[gt])continue;a[gt]=M;let R=P*S[A+3]+Dt*S[w+3]+Ht*S[T+3]+.5|0,U=P*S[A+4]+Dt*S[w+4]+Ht*S[T+4]+.5|0;if(l[gt]=c[Ee+(U<<8)+R],h&&(f[gt]=Te),u){let L=l[gt];l[gt]=4278190080|Math.min(255,11+.74*(L&255))|Math.min(255,77+1.21*(L>>8&255))<<8|Math.min(255,132+1.1*(L>>16&255))<<16}}}}if(h&&p===s.chunks[0]){let b=Math.max(2.35,1.18/o),A=(w,T)=>Math.max(0,1-Math.abs(w-Math.round(w/T)*T)/b);for(let w=0;w<e;w++)for(let T=0;T<t;T++){let I=w*t+T,C=l[I];if(!C)continue;let O=a[I]/o,B=(1-O/s.lens)/o,X=(T-t*.5)*B-x[12],k=(e*.5-w)*B-x[13],j=O-x[14],tt=X*x[0]+k*x[1]+j*x[2],Y=X*x[4]+k*x[5]+j*x[6],Z=X*x[8]+k*x[9]+j*x[10];if(s.reconstruct&&tt>d){l[I]=0;continue}let it=f[I],rt=Math.abs(tt-d),ht=.33*(it===18||it===19||it===25?Math.max(A(tt,135),A(Y,84)*.86,A(Z,126)*.76):0)+.055*A(Y,21)+Math.max(0,1-rt/102)**2*.48+Math.max(0,1-rt/14)*1.2;l[I]=4278190080|Math.min(255,(C&255)+ht*72)|Math.min(255,(C>>8&255)+ht*163)<<8|Math.min(255,(C>>16&255)+ht*214)<<16}}}if(n&&!h){let p=[2,6,15,32].map(m=>Math.max(1,Math.round(m*t/1e3)));for(let m=0;m<r;m++)if(l[m]){let _=0,g=a[m];for(let y=0;y<4;y++){let S=p[y],b=t*S,A=a[m+S]-g,w=a[m-S]-g,T=a[m+b]-g,I=a[m-b]-g;_+=(A>S&&A<t*.21?1:0)+(w>S&&w<t*.21?1:0)+(T>S&&T<t*.21?1:0)+(I>S&&I<t*.21?1:0)}let v=1-.044*_,x=l[m];l[m]=4278190080|(x&255)*v|(x>>8&255)*v<<8|(x>>16&255)*v<<16}}return new Uint8ClampedArray(l.buffer)}function yu(s){let t=s.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!0});if(!t)return;let e=t.createProgram();function n(d,f){let p=t.createShader(d);if(t.shaderSource(p,`#version 300 es
precision highp float;
`+f),t.compileShader(p),!t.getShaderParameter(p,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(p));t.attachShader(e,p)}if(n(t.VERTEX_SHADER,`layout(location=0) in vec3 pos;layout(location=1) in vec3 normal;layout(location=2) in float m;
 uniform mat4 world;uniform mat3 normalM;uniform vec3 scale;uniform float lens;
 out vec3 N; out vec3 local;flat out float slot;
 void main(){N=normalize(normalM*normal);slot=m;local=pos;vec3 pt=(world*vec4(pos,1.)).xyz;gl_Position=vec4(pt*scale,1.-pt.z*lens);}`),n(t.FRAGMENT_SHADER,`uniform highp sampler2DArray tex;in vec3 N;in vec3 local;flat in float slot;out vec4 pixel;
 uniform vec3 projection;
 void main(){
   vec3 n=normalize(N); pixel=texture(tex,vec3(n.xy/(1.+max(n.z,0.))*.498+.5,slot+projection.x));
   if(projection.z<0.)pixel.rgb=pixel.rgb*vec3(.74,1.21,1.1)+vec3(.043,.302,.518);
   if(projection.x>0. && projection.z>0.){
    vec3 interval=vec3(135.,84.,126.);
    vec3 d=abs(local-round(local/interval)*interval);
    vec3 width=max(vec3(2.35),fwidth(local)*1.08);
    vec3 lines=max(vec3(0.),1.-d/width)*max(vec3(0.),1.-width/interval*3.);
    float line=(slot==18.||slot==19.||slot==25.)?max(lines.x,max(lines.y*.86,lines.z*.76)):0.;
    float diff=abs(local.x-projection.y);
    float fineLine=max(0.,1.-abs(local.y-round(local.y/21.)*21.)/width.y);
    float gain=.33*line+.055*fineLine+.48*pow(max(0.,1.-diff/102.),2.)+max(0.,1.-diff/14.)*1.2;
    pixel.rgb+=gain*vec3(.282,.639,.84);
   }
 }`),t.linkProgram(e),!t.getProgramParameter(e,t.LINK_STATUS))throw Error(t.getProgramInfoLog(e));t.useProgram(e),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE);let i=t.TEXTURE_2D_ARRAY;t.bindTexture(i,t.createTexture()),t.texImage3D(i,0,t.RGBA8,256,256,gr*2,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(Ps().buffer)),t.texParameteri(i,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(i,t.TEXTURE_MAG_FILTER,t.LINEAR);let r=d=>t.getUniformLocation(e,d),o=r("world"),a=r("normalM"),l=r("scale"),c=r("lens"),u=r("projection");function h(d){let f=t.createVertexArray();return t.bindVertexArray(f),[d.pts,d.nrm,d.mat,d.idx].forEach((p,m)=>{let _=m===3?t.ELEMENT_ARRAY_BUFFER:t.ARRAY_BUFFER;t.bindBuffer(_,t.createBuffer()),t.bufferData(_,p,t.STATIC_DRAW),m!==3&&(t.enableVertexAttribArray(m),t.vertexAttribPointer(m,m===2?1:3,t.FLOAT,!1,0,0))}),f}return(d,f,p)=>{let m=2*Math.min(f,p*d.aspect)/d.span;t.viewport(0,0,f,p),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform3f(l,m/f,m/p,d.lens?-11e-5:-1/d.span),t.uniform1f(c,d.lens?1/d.lens:0),t.uniform3f(u,d.hologram?gr:0,d.band??-5e3,1);for(let _ of d.chunks)_.p.visible&&(_.overlay&&(t.clear(t.DEPTH_BUFFER_BIT),t.uniform3f(u,0,0,-1)),t.bindVertexArray(_.vao??=h(_)),t.uniformMatrix4fv(o,!1,_.p.matrixWorld.elements),t.uniformMatrix3fv(a,!1,_.normal.elements),t.drawElements(t.TRIANGLES,_.idx.length,_.idx.BYTES_PER_ELEMENT===2?t.UNSIGNED_SHORT:t.UNSIGNED_INT,0))}}function _r(s){let t,e={};try{t=yu(s)}catch(i){console.warn(i)}if(!t&&!s.getContext("2d")){let i=s.cloneNode(!1);s.replaceWith(i),s=i}let n=!t&&s.getContext("2d");return{cv:s,hardware:!!t,render(i,r){let o=s.clientWidth,a=s.clientHeight;if(!o||!a)return;let l=t?r?28e5:16e5:r?192e4:26e4,c=Math.min(t?r?2.3:1.6:r?2.25:.92,t?1850/o:r?1440/o:580/o,Math.sqrt(l/(o*a))),u=Math.max(1,Math.round(o*c)),h=Math.max(1,Math.round(a*c));(s.width!==u||s.height!==h)&&(s.width=u,s.height=h),t?t(i,u,h):n.putImageData(new ImageData(vu(i,u,h,r,e),u,h),0,0)}}}function qo(s){let t=new Map;function e(n){let i=Do(n),r=q(s.root);return r.add(i.root),i.root.position.set(0,0,0),i.root.rotation.set(0,0,0),i.chunks[0].overlay=!0,n==="suspension"&&(i.root.children[0].position.y=0,r.scale.setScalar(139),i.root.getObjectByName("strut").rotation.set(-.18,0,-.105),i.root.getObjectByName("coil").scale.y=1),n==="brakes"&&r.scale.setScalar(100),t.set(n,{base:r,part:i}),t.get(n)}return(n,i)=>{s.chunks.length=1;let r=["","engine","suspension","brakes","engine"][n];if(!r||!s.hologram)return;let{base:o,part:a}=t.get(r)||e(r);r==="engine"?o.position.set(-1387,-177,0):(o.position.set(-1537,-360,i*(n===2?740:850)),o.rotation.set(0,i===1?0:Math.PI,i<0&&n===3?Math.PI:0)),o.updateWorldMatrix(!0,!0);for(let l of a.chunks)l.normal.getNormalMatrix(l.p.matrixWorld),s.chunks.push(l)}}function Yo(s,t,e,n,i,r){(s.width!==Math.round(t*n)||s.height!==Math.round(e*n))&&(s.width=Math.round(t*n),s.height=Math.round(e*n));let o=s.getContext("2d");o.setTransform(n,0,0,n,0,0),o.clearRect(0,0,t,e);let[a,l]=i(2397,-35,0);o.save(),o.translate(a,l),o.scale(t*.55,e*.275);let c=o.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,"#0c84ff75"),c.addColorStop(.6,"#006aff33"),c.addColorStop(1,"#056aff00"),o.fillStyle=c,o.fillRect(-1,-1,2,2),o.restore();function u(f,p){return i(2397+f*Math.cos(p),-36,f*Math.sin(p))}o.save(),o.globalAlpha=r;let h=(f,p,m,_,g)=>{o.strokeStyle=_,o.lineWidth=g,o.beginPath();for(let v=0;v<=140;v++)o.lineTo(...u(f,p+(m-p)*v/140));o.stroke()};h(2600,0,Math.PI*2,"#4394e481",.85),h(2630,0,Math.PI*2,"#4badff42",.8);for(let f=0;f<8;f++)h(2547,f*.7854+.14,f*.7854+.648,"#3493ff91",1.75);o.strokeStyle="#6fb6ff99",o.lineWidth=.85,o.beginPath();for(let f=0;f<180;f++){let p=f*Math.PI/90;o.moveTo(...u(2644,p)),o.lineTo(...u(f%5?2664:2717,p))}o.stroke(),o.restore(),o.save(),o.globalCompositeOperation="destination-in";let d=o.createLinearGradient(0,0,t,0);for(let[f,p]of[[0,"transparent"],[.09,"black"],[.91,"black"],[1,"transparent"]])d.addColorStop(f,p);o.fillStyle=d,o.fillRect(0,0,t,e),o.restore()}function Zo(s,t){let e=document.querySelector("#tour"),n=document.querySelector("#shell"),i=n.getContext("2d"),r=[...e.querySelectorAll("[data-part]")],o=document.querySelector("#solid"),a=[...document.querySelectorAll("[data-surface]")],l=document.querySelector("#platform"),c=n.parentElement,u=.937,h=.044,d=Array.from(document.querySelectorAll("[data-layer]")),f=-1,p=1,m=0,_=[2397,696,0];function g(M){f=M,M>0&&(p=Math.cos(C)>=0?1:-1);for(let R of d)R.setAttribute("aria-pressed",+R.dataset.layer===M)}let v,x,y,S=!0,b=!1,A=h,w=1,T=-1,I=!0,C=u,O=u,B=null,X=!1,k=-1,j=0,tt=0,Y=null,Z=[],it=!1,rt=M=>Math.min(1,Math.max(0,M)),K=()=>{!j&&!document.hidden&&(j=requestAnimationFrame(Te))},ht=c.querySelector(".loadStatus"),Vt=!1,Lt=!1;async function ae(){if(!(Vt||v||Lt)){Vt=!0,ht.textContent="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 3D-\u043C\u043E\u0434\u0435\u043B\u0438\u2026";try{let M=await fetch("g80.bin?v=d3108c88dc9b");if(!M.ok)throw Error("G80 "+M.status);let R=Xo(new Uint8Array(await M.arrayBuffer()));x=_r(o),y=qo(R),v=R,ht.textContent="",I=!0,K()}catch(M){Lt=!0,c.classList.add("unavailable"),ht.textContent="\u041C\u043E\u0434\u0435\u043B\u044C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041D\u0430\u0436\u043C\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",console.warn(M)}finally{Vt=!1}}}function Te(M){if(j=0,!it&&!Y)return;let R=Math.min(.05,(M-tt)/1e3);tt=M;let U=n.getBoundingClientRect(),L=U.width,G=U.height;if(!L||!G)return;let W=Math.min(devicePixelRatio,2.5,2250/L);(n.width!==Math.round(L*W)||n.height!==Math.round(G*W))&&(n.width=Math.round(L*W),n.height=Math.round(G*W)),t.matches||B||Math.abs(O-C)<.001?C=O:(C+=(O-C)*(1-Math.exp(-R*12)),K());let lt=Y?rt((M-Y.time)/(S?548:400)):0,at=lt*lt*(3-2*lt);i.setTransform(W,0,0,W,0,0),i.clearRect(0,0,L,G);let pt=b&&f>0?p:Math.cos(C)>=0?1:-1,Gt=[[1780,852,pt*390],[1010,634,0],[877,714,pt*648],[1021,339,pt*866],[1265,750,190]];if(!v){ae();return}let le=b?f:Y?.i??k;I&&U.top<innerHeight*.72&&U.bottom>G*.34&&(T=performance.now(),I=!1);let Wt=T<0?2:Math.max(0,(M-T)/1760),Mn=S&&Wt<1&&!t.matches&&!B&&!Y;v.hologram=S,v.band=Mn?5300*Wt-2650:-5e3;let We=!1,rn=b&&f>0?1:0;if(b){let Bt=rn?[null,[1010,519,0],[860,550,pt*710],[860,336,pt*850]][f]:[2397,696,0],Ue=t.matches?1:1-Math.exp(-R*10);Math.abs(m-rn)>.003?(m+=(rn-m)*Ue,We=!0):m=rn;for(let Ct=0;Ct<3;Ct++)Math.abs(_[Ct]-Bt[Ct])>.8?(_[Ct]+=(Bt[Ct]-_[Ct])*Ue,We=!0):_[Ct]=Bt[Ct];We&&K()}let Rr=v.update(C,A,Y?Gt[Y.i]:null,at,b?_:null);v.span/=w*(1+m*(L<640?1.52:.63)),b&&(v.span/=1+(Wo(C,A,L/G)-1)*(1-m)),!b&&L<600&&(v.span*=.985),Y&&le>0&&(v.span/=1+at*(le===1?.38:.67));let Ai=(Bt,Ue,Ct)=>Rr(Bt,Ue,Ct,L,G);if(y(le,pt),S&&Yo(l,L,G,Math.min(1.5,W),Ai,(1-at)*(1-m)),x.render(v,!B&&!Y&&!Mn&&!We&&Math.abs(C-O)<.001),Mn&&K(),S&&!B&&!We&&!Y&&(i.save(),i.globalAlpha=.33,i.globalCompositeOperation="lighter","filter"in i&&(i.filter="blur("+Math.max(3,Math.round(4*W))+"px)",i.drawImage(x.cv,0,0,L,G)),i.restore()),b)return;if(Z=Gt.map(Bt=>Ai(...Bt)),Y&&at>.38){let[Bt,Ue]=Z[le],Ct=Math.max(L,G)*(.54-.21*at),Ne=i.createRadialGradient(Bt,Ue,Ct*.38,Bt,Ue,Ct*1.42);Ne.addColorStop(0,"#040c1600"),Ne.addColorStop(1,"#040d19ef"),i.fillStyle=Ne,i.globalAlpha=rt((at-.38)*1.62),i.fillRect(0,0,L,G),i.globalAlpha=1}let Ci=r.map(Bt=>Bt.getBoundingClientRect());for(let[Bt,Ue]of r.entries()){let Ct=Number(Ue.dataset.part);if(Ct===4)continue;let[Ne,sn]=Z[Ct],Ri=Ci[Bt],Js=Ri.left-U.left+Ri.width*.5,Ir=Ri.top-U.top+Ri.height*.5,Ii=k===Ct||Y?.i===Ct;i.globalAlpha=(1-rt(at*3))*(Ii||k<0?1:.35),i.lineWidth=Ii?1.65:1,i.strokeStyle=Ii?"#b6e6ff":"#65acffbe",i.beginPath(),i.moveTo(Js,Ir),i.lineTo(Js,Ir+(sn-Ir)*.27),Ct===2&&Z[3][0]>Ne&&Z[3][1]>sn&&i.lineTo(Math.max(Ne+16,Z[3][0]+18),sn+Math.min(10,(Z[3][1]-sn)*.25)),i.lineTo(Ne,sn),i.stroke(),i.beginPath(),i.arc(Ne,sn,Ii?11:8,0,Math.PI*2),i.fillStyle="#096ef68a",i.fill(),i.stroke(),i.beginPath(),i.arc(Ne,sn,3.4,0,Math.PI*2),i.fillStyle="#eafaff",i.fill()}if(i.globalAlpha=1,Y){if(lt===1){Ee(Y.i);return}K()}}function Ee(M){let R=!!Y;Y=null,k=-1,O=C;let U=()=>{s(M,!0),document.querySelector('[data-go="'+M+'"]').focus({preventScroll:!0})};if(t.matches||!R){U();return}let L=document.querySelector("#visual");if(document.startViewTransition&&c.isConnected){let G=document.body;G.classList.add("toPart"),c.style.viewTransitionName="assembly",document.startViewTransition(()=>{c.style.viewTransitionName="",L.style.viewTransitionName="assembly",U()}).finished.finally(()=>{c.style.viewTransitionName=L.style.viewTransitionName="",G.classList.remove("toPart")})}else U(),L.animate([{opacity:0,transform:"scale(.78)"},{opacity:1,transform:"none"}],{duration:460,easing:"cubic-bezier(.12,.73,.35,1)"})}function wt(M){if(!(Y||document.body.classList.contains("toPart"))){if(!v||t.matches||!it){Ee(M);return}O=C,Y={time:performance.now(),i:M},window.fx("click"),K()}}function Dt(){let M=e.getBoundingClientRect();if(it=b||M.bottom>0&&M.top<innerHeight,!it){Y=null;return}!b&&!X&&!Y&&!t.matches&&(O=u+.597*Math.max(-.62,Math.min(.96,(M.top-document.querySelector("header").offsetHeight)/innerHeight))),K()}function Ht(M){X=!0,O+=M,K()}for(let M of r){let R=Number(M.dataset.part);M.addEventListener("click",()=>wt(R)),M.onpointerenter=M.onfocus=()=>{R===0&&k!==0&&(T=performance.now()),k=R,K()},M.onpointerleave=M.onblur=()=>{k=-1,K()}}function gt(M){if(b||!v)return-1;let R=n.getBoundingClientRect(),U=-1,L=21;for(let G=0;G<4;G++){let[W,lt]=Z[G],at=Math.hypot(W+R.left-M.clientX,lt+R.top-M.clientY);at<L&&(U=G,L=at)}return U}n.onpointerdown=M=>{if(Lt){Lt=!1,c.classList.remove("unavailable"),ae();return}!v||Y||!M.isPrimary||M.button!==0||(B={x:M.clientX,y:M.clientY,a:C,b:A,p:gt(M)},O=C,n.setPointerCapture(M.pointerId))},n.onpointermove=M=>{if(!(!M.isPrimary||Y))if(B)Math.hypot(M.clientX-B.x,M.clientY-B.y)>5&&(B.p=-1,X=!0),O=B.a+(M.clientX-B.x)*4.8/n.clientWidth,b&&(A=Math.max(.015,Math.min(.78,B.b+(M.clientY-B.y)*.004))),k=-1,K();else{let R=gt(M);R!==k&&(k=R,n.style.cursor=R<0?"grab":"pointer",K())}},n.onpointerup=M=>{M.isPrimary&&B?.p>=0&&gt(M)===B.p&&wt(B.p)},n.onlostpointercapture=()=>{B=null,K()},n.onpointerleave=()=>{k=-1,K()},document.querySelector("#turnLeft").onclick=()=>Ht(-Math.PI/5),document.querySelector("#turnRight").onclick=()=>Ht(Math.PI/5),e.addEventListener("keydown",M=>{M.key==="Escape"&&(Y=null,K()),(M.key==="ArrowLeft"||M.key==="ArrowRight")&&(M.preventDefault(),Ht(M.key==="ArrowLeft"?-.38:.38))}),addEventListener("scroll",Dt,{passive:!0}),new ResizeObserver(Dt).observe(n);function Ut(M){g(-1),S=M.dataset.surface==="1",l.hidden=!S,c.classList.toggle("hologram",S),T=performance.now();for(let R of a)R.setAttribute("aria-pressed",M===R);K()}for(let M of a)M.onclick=()=>Ut(M);for(let M of d)M.onclick=()=>{S||Ut(a[0]);let R=+M.dataset.layer;g(R===f?-1:R),T=-1,K()};document.addEventListener("visibilitychange",Dt),Dt();let P=new IntersectionObserver(M=>{M.some(R=>R.isIntersecting)&&(P.disconnect(),ae())},{rootMargin:navigator.connection?.saveData?"0px":"0px 0px 30% 0px"});return!location.hash||location.hash==="#home"?scrollY>8?P.observe(e):addEventListener("scroll",()=>P.observe(e),{once:!0,passive:!0}):P.observe(e),{size(M){g(-1),m=0,_=[2397,696,0],b=M,A=h,w=1,Y=null,k=-1,!M&&Math.abs(Math.cos(C))<.2&&(O=C=u),Dt()},scale(M){w=M,K()},front(M=!1){M&&Ut(a.find(R=>R.dataset.surface==="0")),g(-1),X=!0,m=0,_=[2397,696,0],A=h,O=C=Math.PI/2,w=1,K()},reset(){g(-1),A=h,O=u,w=1,K()},spin(M){Ht(M)}}}var H=s=>document.querySelector(s),Ws=s=>Array.from(document.querySelectorAll(s)),Ns=Ws("[data-go]"),Mu=Ws(".notes article"),Ti=H("#service"),Er=H(".workshop"),en=H("#reading"),Bn=H("#action"),Ko=H("#nextService"),tn=matchMedia("(prefers-reduced-motion:reduce)"),kn=[["scan","\u042D\u041B\u0415\u041A\u0422\u0420\u041E\u041D\u0418\u041A\u0410","BMW M3 Competition (G80)","\u041F\u0440\u0438\u043C\u0435\u0440 \u043E\u043F\u0440\u043E\u0441\u0430","\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443"],["engine","\u0414\u0412\u0418\u0413\u0410\u0422\u0415\u041B\u042C BMW S58","BMW S58  /  3,0 \u043B","\u0414\u0432\u0435 \u0442\u0443\u0440\u0431\u0438\u043D\u044B","\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C","\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C"],["suspension","\u0425\u041E\u0414\u041E\u0412\u0410\u042F \u0427\u0410\u0421\u0422\u042C","BMW M3  /  \u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0441\u044C","\u0425\u043E\u0434 \u0441\u0442\u043E\u0439\u043A\u0438","\u0421\u0436\u0430\u0442\u044C \u043F\u0440\u0443\u0436\u0438\u043D\u0443","\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u044C"],["brakes","\u0422\u041E\u0420\u041C\u041E\u0417\u041D\u0410\u042F \u0421\u0418\u0421\u0422\u0415\u041C\u0410","M COMPOUND","\u041F\u0435\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0441\u044C","\u0420\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C","\u0421\u043E\u0431\u0440\u0430\u0442\u044C"],["filter","\u0422\u0415\u0425\u041E\u0411\u0421\u041B\u0423\u0416\u0418\u0412\u0410\u041D\u0418\u0415","\u041C\u0430\u0441\u043B\u044F\u043D\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440","\u041A\u0430\u0440\u0442\u0440\u0438\u0434\u0436","\u0420\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C","\u0421\u043E\u0431\u0440\u0430\u0442\u044C"]],Ds=[["DME","\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u0435\u043C",.346,.438,.17,.157],["EGS","\u041A\u043E\u0440\u043E\u0431\u043A\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0447",.582,.465,.51,.125],["DSC","\u041A\u0443\u0440\u0441\u043E\u0432\u0430\u044F \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C",.585,.707,.395,.89],["BDC","\u041A\u0443\u0437\u043E\u0432\u043D\u0430\u044F \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0430",.737,.415,.82,.19]],zn=H("#diagnosticScan"),Su=zn.getContext("2d"),Fs,br=new Image,Jo=0,$o=0,Vn=s=>Math.min(1,Math.max(0,s)),Qo=s=>Vn(s)**2*(3-2*Vn(s));function bu(){let s=document.createElement("canvas");s.width=1290,s.height=730;let t=s.getContext("2d");t.drawImage(br,380,124,1290,730,0,0,1290,730);let e=t.getImageData(0,0,1290,730),n=e.data,i=new Float32Array(n.length/4);for(let r=0;r<i.length;r++)i[r]=n[r*4+1];for(let r=2;r<728;r++)for(let o=2;o<1288;o++){let a=r*1290+o,c=((Math.abs(i[a-2]-i[a+2])+Math.abs(i[a-2580]-i[a+2580]))*1.15+i[a]*.36+14)*(r%6===1?.52:1);n[a*4]=c*.46,n[a*4+1]=c*1.07,n[a*4+2]=c*1.88,n[a*4+3]=Math.min(255,Math.max(0,c-12)*5)}t.putImageData(e,0,0),Fs=s,ot===0&&kt()}function wu(s){if(!Fs)return;let t=zn.clientWidth,e=zn.clientHeight,n=Math.min(devicePixelRatio,2,1550/t);(t!==Jo||e!==$o)&&(zn.width=t*n,zn.height=e*n,Jo=t,$o=e);let i=Su;i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,t,e);let r=Math.min(t,e*1.96),o=r/1.767,a=(t-r)/2,l=(e-o)/2,c=.032+s*.953,u=a+c*r,h=Math.min(3,Math.floor(s*4));i.save(),i.beginPath(),i.rect(a,l,r,o),i.clip(),i.globalAlpha=.7,i.drawImage(br,380,124,1290,730,a,l,r,o),i.globalAlpha=1,i.save(),i.beginPath(),i.rect(a,l,r*c,o),i.clip(),i.fillStyle="#0d1624",i.fillRect(a,l,r,o),i.globalCompositeOperation="lighter",i.drawImage(Fs,a,l,r,o),i.globalCompositeOperation="source-over",i.strokeStyle="#5ea6ff24",i.lineWidth=.7,i.beginPath();for(let p=0;p<r;p+=r/30)i.moveTo(a+p,l),i.lineTo(a+p,l+o);for(let p=0;p<o;p+=r/30)i.moveTo(a,l+p),i.lineTo(a+r,l+p);i.stroke(),i.restore();let d=i.createLinearGradient(u-r*.13,0,u+r*.028,0);d.addColorStop(0,"#1979ff00"),d.addColorStop(.82,"#2787ff8c"),d.addColorStop(1,"#287cff00"),i.fillStyle=d,i.fillRect(a,l,r,o),i.fillStyle="#c2edff",i.shadowColor="#287cff",i.shadowBlur=15,i.fillRect(u-1,l,2,o),i.restore();for(let p=0;p<4;p++){let[m,,_,g,v,x]=Ds[p],y=p===h&&s<1,S=p<h||s===1,b=a+r*_,A=l+o*g,w=a+r*v,T=l+o*x,I=Math.min(15,Math.max(11,t*.021));i.strokeStyle=y?"#cbebff":S?"#498fff":"#a2afc2",i.lineWidth=1,i.beginPath(),i.moveTo(b,A),i.lineTo(w,T),i.stroke(),i.fillStyle=y?"#208aff":S?"#115ed7":"#0a1524",i.fillRect(w-1.42*I,T-I*.8,2.84*I,1.6*I),i.strokeRect(w-1.42*I,T-I*.8,2.84*I,1.6*I),i.font="bold "+I+"px monospace",i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",i.fillText(m,w,T),i.beginPath(),i.arc(b,A,y?5:3,0,Math.PI*2),i.fillStyle=y?"#3493ff":"#bbd8ff",i.fill(),i.stroke(),y&&(i.beginPath(),i.arc(b,A,10,0,Math.PI*2),i.stroke())}i.save(),i.globalCompositeOperation="destination-in";for(let[p,m]of[[i.createLinearGradient(a,0,a+r,0),.034],[i.createLinearGradient(0,l,0,l+o),.086]])p.addColorStop(0,"transparent"),p.addColorStop(m,"black"),p.addColorStop(1-m,"black"),p.addColorStop(1,"transparent"),i.fillStyle=p,i.fillRect(0,0,t,e);i.restore();let f=s>=1?"\u041E\u043F\u0440\u043E\u0441 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D  \xB7  4 \u0431\u043B\u043E\u043A\u0430":Ds[h][0]+"  /  "+Ds[h][1];en.textContent!==f&&(en.textContent=f)}var jo={},Ge=[0,0,0,0,0],Os,Se,ot=-1,Pt=0,Qt=0,Zt=!1,gn=!1,wr=!1,_n=null,vr=.44,Tu=0,Ei=0,Tr=0,Hn=!1,Le=0,Bs=!1,yr=!1,Mr=H("#model"),be=H("#partTravel"),Sr=["","\u0420\u044F\u0434\u043D\u0430\u044F \u0448\u0435\u0441\u0442\u0451\u0440\u043A\u0430  \xB7  \u0425\u043E\u0434 \u043F\u043E\u0440\u0448\u043D\u044F 90 \u043C\u043C","\u0410\u043C\u043E\u0440\u0442\u0438\u0437\u0430\u0442\u043E\u0440  /  \u041F\u0440\u0443\u0436\u0438\u043D\u0430  /  \u0420\u044B\u0447\u0430\u0433\u0438","\u0414\u0438\u0441\u043A 380 \xD7 36 \u043C\u043C  \xB7  6 \u043F\u043E\u0440\u0448\u043D\u0435\u0439","\u041A\u0440\u044B\u0448\u043A\u0430  /  \u0423\u043F\u043B\u043E\u0442\u043D\u0435\u043D\u0438\u0435  /  \u0424\u0438\u043B\u044C\u0442\u0440"],ta=0,Ar=0,we="",De=1,vn=0,zs=0,ks=Ws("[data-mode]"),Xs=H("#bigPlay"),oe=null;function qs(s,t=!0){Ar=s;let e=s===2?"crank":"engine";if(Se=jo[e]??=ws(e),Se.showCover?.(s===0),t){let n=s===1?1.53:0,i=Math.atan2(Math.sin(n-Ge[1]),Math.cos(n-Ge[1]));s!==2&&!tn.matches&&Math.abs(i)>.03?oe={from:Ge[1],turn:i,start:performance.now()}:(oe=null,Ge[1]=n),Le=vn=0,De=1}ks.forEach((n,i)=>n.setAttribute("aria-pressed",i===s)),H("#modelMode").textContent=["\u0414\u0432\u0435 \u0442\u0443\u0440\u0431\u0438\u043D\u044B","\u041D\u0430\u0432\u0435\u0441\u043D\u043E\u0435 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435","\u0425\u043E\u0434 \u043F\u043E\u0440\u0448\u043D\u044F 90 \u043C\u043C"][s],en.textContent=["\u0420\u044F\u0434\u043D\u0430\u044F \u0448\u0435\u0441\u0442\u0451\u0440\u043A\u0430  \xB7  2 993 \u0441\u043C\xB3","\u0412\u044B\u043F\u0443\u0441\u043A  \xB7  \u0414\u0432\u0435 \u0442\u0443\u0440\u0431\u0438\u043D\u044B","\u041F\u043E\u0440\u0448\u043D\u0438  \xB7  \u0428\u0430\u0442\u0443\u043D\u044B  \xB7  \u041A\u043E\u043B\u0435\u043D\u0432\u0430\u043B"][s],H("#model").setAttribute("aria-label","BMW S58. "+ks[s].textContent+". "+en.textContent),kt()}ks.forEach((s,t)=>s.onclick=()=>{t!==Ar&&(qs(t),window.fx("release"),tn.matches||Mr.animate([{opacity:.32},{opacity:1}],{duration:250}))});function kt(){!Ei&&Hn&&!document.hidden&&(Ei=requestAnimationFrame(na))}function Gn(){let s=ot<2?Zt:Qt>.5;Bn.classList.toggle("paused",ot<2&&s);let t=ot===0&&Zt?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C":kn[ot][(ot===0?Pt>=.99:s)?5:4];Bn.lastElementChild.textContent!==t&&(Bn.lastElementChild.textContent=t),Bn.setAttribute("aria-pressed",s),ot>0&&(Xs.textContent=t)}function ea(s){let[t,e,n,i]=kn[s];ot>=0&&window.fx("stop"),ot=s,Zt=!1,gn=!1,_n=null,Tr=0,wr=!1,Le=0,oe=null,Er.classList.add("active"),Mu.forEach((r,o)=>{r.hidden=s!==o,Ns[o].setAttribute("aria-pressed",s===o)}),H("#category").textContent=e,H("#modelName").textContent=n,H("#modelMode").textContent=i,Ko.innerHTML=(s===4?"\u041A \u0446\u0435\u043D\u0430\u043C":Ns[s+1].lastChild.textContent)+" <b>\u2193</b>",zn.hidden=s!==0,Mr.hidden=s===0,H(".spin").hidden=!s,H(".examples").hidden=!!s,H("#travel").hidden=s<2,H("#partExpand").hidden=s<2,H("#partExpand").setAttribute("aria-label",["","","\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0434\u0432\u0435\u0441\u043A\u0443","\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0442\u043E\u0440\u043C\u043E\u0437\u0430","\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440"][s]+" \u043D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D"),be.setAttribute("aria-label",s===2?"\u0421\u0436\u0430\u0442\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u043D\u0435\u0439 \u0441\u0442\u043E\u0439\u043A\u0438":s===4?"\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u043C\u0430\u0441\u043B\u044F\u043D\u043E\u0433\u043E \u0444\u0438\u043B\u044C\u0442\u0440\u0430":"\u0420\u0430\u0437\u0431\u043E\u0440\u043A\u0430 \u0442\u043E\u0440\u043C\u043E\u0437\u043D\u043E\u0433\u043E \u0443\u0437\u043B\u0430"),H(".viewport").classList.toggle("scrub",s>=2),window.showService(s),en.textContent=Sr[s],H("#enginePanel").hidden=s!==1,H(".viewport").classList.toggle("motor",s===1),s!==1&&Mr.setAttribute("aria-label","\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0439 \u0443\u0437\u0435\u043B. \u0412\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438"),s&&(Os||(Os=_r(Mr)),s===1?qs(Ar,!1):Se=jo[t]??=ws(t)),!tn.matches&&!document.body.classList.contains("toPart")&&(H(".notes article:not([hidden])").animate([{opacity:0,transform:"translateY(9px)"},{opacity:1,transform:"none"}],{duration:340,easing:"ease-out"}),H("#visual").animate([{opacity:.15,transform:"translateX(2%)"},{opacity:1,transform:"none"}],{duration:400,easing:"ease-out"})),Gn()}function na(s){if(Ei=0,!Hn)return;let t=Math.max(.001,Math.min(.17,(s-Tr)/1e3||.016));if(Tr=s,Zt&&ot===0)Pt=Vn((s-ta)/5250),Qt=Pt,Pt>=1&&(Zt=!1,Gn(),window.fx("scan"));else if(Zt&&ot===1)vr=(vr+t*2.53)%(27456*Math.PI);else if(ot>=2&&gn){let n=Qt-Pt,i=t/(ot===3?3.35:1.18);Pt=tn.matches||Math.abs(n)<=i?Qt:Pt+Math.sign(n)*i}else Pt+=(Qt-Pt)*(tn.matches?1:1-Math.exp(-t*8)),Math.abs(Pt-Qt)<.001&&(Pt=Qt);if(Math.abs(Le)>.001){let n=Le*(tn.matches?1:1-Math.exp(-t*11));Ge[ot]+=n,Le-=n}if(oe&&ot===1){let n=Vn((s-oe.start)/735);Ge[1]=oe.from+Qo(n)*oe.turn,n===1&&(oe=null)}let e=!!oe||Zt||ot!==1&&Pt!==Qt||Math.abs(Le)>.001;if(ot===0)wu(Pt);else{if(ot>=2){let o=Math.round(Pt*1e3),a=ot===4?Sr[4]:ot===2?Sr[2]:o===0?Sr[3]:o<=200?"\u041A\u043E\u043B\u0451\u0441\u043D\u044B\u0435 \u0431\u043E\u043B\u0442\u044B":o<=515?"\u0421\u0443\u043F\u043F\u043E\u0440\u0442 \u0441 \u043A\u043E\u043B\u043E\u0434\u043A\u0430\u043C\u0438":o<=765?"\u041A\u043E\u043B\u043E\u0434\u043A\u0438 \u0432 \u043F\u0430\u0437\u0430\u0445 \u0441\u0443\u043F\u043F\u043E\u0440\u0442\u0430":"\u041A\u043E\u043B\u043E\u0434\u043A\u0438 \u0438 \u0444\u0440\u0438\u043A\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u043D\u0430\u043A\u043B\u0430\u0434\u043A\u0438";if(en.textContent!==a&&(en.textContent=a),gn&&ot===3&&o!==+be.value){let l=+be.value;[200,515,765].some(c=>c>o!=c>l)&&window.fx(o>l?"release":"seat")}if(gn&&ot===4&&o!==+be.value){let l=+be.value;[170,400].some(c=>c>o!=c>l)&&window.fx("thread")}be.value=o,be.style.setProperty("--pct",o/10+"%"),be.setAttribute("aria-valuetext",Math.round(o/10)+"% \xB7 "+a)}let n=Se.rot[0];Se.rot[0]=n+vn;let i=ot===1?vr:Pt;Se.update(i,Ge[ot],ot===1?0:Pt),Se.rot[0]=n;let r=Se.span;Se.span/=we?De:1,Os.render(Se,!(e||_n!==null||wr)),Se.span=r}e&&kt()}function nn(){if(Bs=!1,we){kt();return}let s=Ti.getBoundingClientRect(),t=Ti.offsetHeight-Er.offsetHeight,e=H("header").offsetHeight;if(yr=t<10,Hn=s.bottom>e&&s.top<innerHeight,!Hn){Zt&&(Zt=!1,Gn(),window.fx("stop"));return}let n=yr?Math.max(ot,0):Math.min(4.9999,5*Vn((e-s.top)/t)),i=Math.floor(n),r=ot!==i;r&&ea(i);let o=i===3?Vn((n-i-.075)/.86):Qo((n-i-.106)/.726);(yr||tn.matches)&&(o=0),gn||(i===1&&(vr=.44+o*2*Math.PI),Qt=i===0?.37+.63*o:i===2?.08+.92*Math.sin(o*Math.PI):o,r&&(Pt=Qt),Gn()),Tu=o,kt()}function Vs(){Bs||(Bs=!0,requestAnimationFrame(nn)),wr=!0,clearTimeout(Vs.id),Vs.id=setTimeout(()=>{wr=!1,kt()},140)}function ia(s){let t=Ti.getBoundingClientRect().top+scrollY-H("header").offsetHeight;if(s>4){location.hash="prices",H("#prices").scrollIntoView();return}if(yr){ea(s),window.scrollTo({top:t,behavior:"instant"}),nn();return}let e=(Ti.offsetHeight-Er.offsetHeight)/5;window.scrollTo({top:t+e*(s+.065),behavior:"instant"}),nn()}function Ys(s,t=!1){kn[s]&&history.replaceState(null,"","#"+kn[s][0]),ia(s),t&&Hn&&(cancelAnimationFrame(Ei),Ei=0,na(performance.now()))}Ns.forEach((s,t)=>s.onclick=()=>Ys(t));Ko.onclick=()=>Ys(ot+1);be.oninput=()=>{gn=!0,Zt=!1,Qt=Pt=be.valueAsNumber/1e3,Gn(),kt()};Bn.onclick=()=>{gn=!0,ot===0?Zt?(Qt=Pt,Zt=!1,window.fx("stop")):(Pt=0,ta=performance.now(),Zt=!0,window.fx("scan")):ot===1?(Zt=!Zt,window.fx(Zt?"engine":"stop")):(Qt=Qt>.5?0:1,window.fx(ot===2?"spring":Qt?"release":"seat")),Tr=performance.now(),Gn(),kt()};H("#left").onclick=()=>{oe=null,Le-=.66,kt()};H("#right").onclick=()=>{oe=null,Le+=.66,kt()};H("#visual").onpointerdown=s=>{ot<=0||(oe=null,_n=s.clientX,zs=s.clientY,H("#visual").setPointerCapture(s.pointerId))};H("#visual").onpointermove=s=>{_n!==null&&(Ge[ot]+=(s.clientX-_n)*.012,we&&(vn=Math.min(1.03,Math.max(-1.12,vn+(s.clientY-zs)*.005))),zs=s.clientY,_n=s.clientX,kt())};H("#visual").onlostpointercapture=()=>{_n=null,kt()};addEventListener("scroll",Vs,{passive:!0});new ResizeObserver(nn).observe(Er);addEventListener("resize",nn);document.addEventListener("visibilitychange",()=>{document.hidden||nn()});var ra=new IntersectionObserver(s=>{s.some(t=>t.isIntersecting)&&(ra.disconnect(),br.onload=bu,br.src="car.webp?v=10f198e46149")},{rootMargin:"60% 0px"});ra.observe(Ti);nn();function Hs(){if(["#front","#g80"].includes(location.hash)){H("#tour").scrollIntoView({behavior:"instant"}),xn.open||Cr("body"),we==="body"&&location.hash==="#front"&&(De=1,yn.front(!0));return}let s=kn.findIndex(([t])=>location.hash==="#"+t);s!==-1&&ia(s)}var yn=Zo(Ys,tn),Eu=()=>{document.hidden||Hn||navigator.connection?.saveData||matchMedia("(max-width:760px)").matches||["#contact","#prices","#garage","#faq"].includes(location.hash)||(window.requestIdleCallback?requestIdleCallback(()=>Ls(),{timeout:2500}):Ls())};setTimeout(Eu,location.hash?200:4e3);var xn=H("#explorer"),sa=H("#detailStage"),Us=H("#detailModes"),Gs=[];function xr(s,t){let e=document.createComment("view");s.before(e),Gs.push([e,s]),t.append(s)}function Cr(s){if(xn.open)return;we=s,De=1,vn=0;let t=s==="body",e=s==="engine";H("#fullTitle").textContent=t?"BMW M3 Competition (G80)":e?"BMW S58 \xB7 3,0 \u043B":kn[ot][2],Xs.hidden=t,H("#layers").hidden=!t,H("#frontView").hidden=!t,xn.classList.toggle("partDetail",!t&&!e),xr(H(t?".carView":"#visual"),sa),t||e?xr(H(t?"#bodyModes":"#engineModes"),Us):(xr(en,Us),xr(H("#travel"),Us)),xn.showModal(),t?yn.size(!0):kt()}H("#bodyExpand").onclick=()=>Cr("body");H("#engineExpand").onclick=()=>Cr("engine");H("#partExpand").onclick=()=>Cr("part");H("#exitView").onclick=()=>xn.close();xn.addEventListener("close",()=>{let s=we==="body";for(["#g80","#front"].includes(location.hash)&&history.replaceState(null,"","#tour");Gs.length;){let[t,e]=Gs.pop();t.replaceWith(e)}we="",vn=0,De=1,s?yn.size(!1):nn()});function Zs(s){De=Math.max(.8,Math.min(2.9,De*s)),we==="body"?yn.scale(De):kt()}H("#plus").onclick=()=>Zs(1.18);H("#minus").onclick=()=>Zs(.84746);H("#frontView").onclick=()=>{De=1,yn.front()};H("#resetView").onclick=()=>{vn=0,De=1,we==="body"?yn.reset():we==="engine"?qs(Ar):(Le=0,Ge[ot]=0,kt())};sa.onwheel=s=>{s.preventDefault(),Zs(s.deltaY<0?1.09:1/1.09)};Xs.onclick=()=>Bn.click();xn.addEventListener("keydown",s=>{if(s.target===be||s.key!=="ArrowRight"&&s.key!=="ArrowLeft")return;s.preventDefault();let t=s.key==="ArrowRight"?.39:-.39;we==="body"?yn.spin(t):(oe=null,Le+=t,kt())});new ResizeObserver(kt).observe(H("#visual"));addEventListener("hashchange",Hs);document.readyState==="complete"?Hs():addEventListener("load",Hs);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
