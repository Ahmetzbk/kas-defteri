var bl="170",is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},P0=0,Eh=1,I0=2;var Ou=1,Sl=2,ii=3,Ei=0,dn=1,si=2,wi=0,As=1,Ah=2,kh=3,Rh=4,D0=5,qi=100,U0=101,N0=102,F0=103,O0=104,B0=200,V0=201,G0=202,H0=203,rc=204,ac=205,W0=206,q0=207,X0=208,Y0=209,Z0=210,K0=211,J0=212,$0=213,Q0=214,cc=0,lc=1,hc=2,zs=3,uc=4,dc=5,pc=6,fc=7,Bu=0,j0=1,tp=2,Ti=0,ep=1,np=2,ip=3,wl=4,sp=5,op=6,rp=7,Ch="attached",ap="detached",Vu=300,Ls=301,Ps=302,mc=303,gc=304,ea=306,yc=1e3,Zi=1001,_c=1002,vn=1003,cp=1004;var ir=1005;var Wn=1006,Ra=1007;var Ki=1008;var ai=1009,Gu=1010,Hu=1011,yo=1012,Tl=1013,Ji=1014,qn=1015,ko=1016,El=1017,Al=1018,Is=1020,Wu=35902,qu=1021,Xu=1022,wn=1023,Yu=1024,Zu=1025,ks=1026,Ds=1027,Ku=1028,kl=1029,Ju=1030,Rl=1031;var Cl=1033,Er=33776,Ar=33777,kr=33778,Rr=33779,xc=35840,vc=35841,Mc=35842,bc=35843,Sc=36196,wc=37492,Tc=37496,Ec=37808,Ac=37809,kc=37810,Rc=37811,Cc=37812,zc=37813,Lc=37814,Pc=37815,Ic=37816,Dc=37817,Uc=37818,Nc=37819,Fc=37820,Oc=37821,Cr=36492,Bc=36494,Vc=36495,$u=36283,Gc=36284,Hc=36285,Wc=36286;var zr=2300,qc=2301,Ca=2302,zh=2400,Lh=2401,Ph=2402;var lp=3200,hp=3201;var Qu=0,up=1,Si="",un="srgb",Os="srgb-linear",na="linear",Me="srgb";var us=7680;var Ih=519,dp=512,pp=513,fp=514,ju=515,mp=516,gp=517,yp=518,_p=519,Dh=35044;var Uh="300 es",oi=2e3,Lr=2001,ci=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let o=s.indexOf(n);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,fo=Math.PI/180,_o=180/Math.PI;function os(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[n&63|128]+en[n>>8&255]+"-"+en[n>>16&255]+en[n>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function Qe(e,t,n){return Math.max(t,Math.min(n,e))}function zl(e,t){return(e%t+t)%t}function xp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function vp(e,t,n){return e!==t?(n-e)/(t-e):0}function mo(e,t,n){return(1-n)*e+n*t}function Mp(e,t,n,i){return mo(e,t,1-Math.exp(-n*i))}function bp(e,t=1){return t-Math.abs(zl(e,t*2)-t)}function Sp(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function wp(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Tp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ep(e,t){return e+Math.random()*(t-e)}function Ap(e){return e*(.5-Math.random())}function kp(e){e!==void 0&&(Nh=e);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rp(e){return e*fo}function Cp(e){return e*_o}function zp(e){return(e&e-1)===0&&e!==0}function Lp(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Pp(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Ip(e,t,n,i,s){let o=Math.cos,r=Math.sin,a=o(n/2),l=r(n/2),h=o((t+i)/2),u=r((t+i)/2),d=o((t-i)/2),p=r((t-i)/2),f=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":e.set(a*u,l*d,l*p,a*h);break;case"YZY":e.set(l*p,a*u,l*d,a*h);break;case"ZXZ":e.set(l*d,l*p,a*u,a*h);break;case"XZX":e.set(a*u,l*m,l*f,a*h);break;case"YXY":e.set(l*f,a*u,l*m,a*h);break;case"ZYZ":e.set(l*m,l*f,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ts(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function an(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var td={DEG2RAD:fo,RAD2DEG:_o,generateUUID:os,clamp:Qe,euclideanModulo:zl,mapLinear:xp,inverseLerp:vp,lerp:mo,damp:Mp,pingpong:bp,smoothstep:Sp,smootherstep:wp,randInt:Tp,randFloat:Ep,randFloatSpread:Ap,seededRandom:kp,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:zp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Ip,normalize:an,denormalize:Ts},Gt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ee=class e{constructor(t,n,i,s,o,r,a,l,h){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,o,r,a,l,h)}set(t,n,i,s,o,r,a,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=n,u[4]=o,u[5]=l,u[6]=i,u[7]=r,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,r=i[0],a=i[3],l=i[6],h=i[1],u=i[4],d=i[7],p=i[2],f=i[5],m=i[8],x=s[0],_=s[3],g=s[6],M=s[1],b=s[4],S=s[7],L=s[2],z=s[5],I=s[8];return o[0]=r*x+a*M+l*L,o[3]=r*_+a*b+l*z,o[6]=r*g+a*S+l*I,o[1]=h*x+u*M+d*L,o[4]=h*_+u*b+d*z,o[7]=h*g+u*S+d*I,o[2]=p*x+f*M+m*L,o[5]=p*_+f*b+m*z,o[8]=p*g+f*S+m*I,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],h=t[7],u=t[8];return n*r*u-n*a*h-i*o*u+i*a*l+s*o*h-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],h=t[7],u=t[8],d=u*r-a*h,p=a*l-u*o,f=h*o-r*l,m=n*d+i*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*h-u*i)*x,t[2]=(a*i-s*r)*x,t[3]=p*x,t[4]=(u*n-s*l)*x,t[5]=(s*o-a*n)*x,t[6]=f*x,t[7]=(i*l-h*n)*x,t[8]=(r*n-i*o)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,o,r,a){let l=Math.cos(o),h=Math.sin(o);return this.set(i*l,i*h,-i*(l*r+h*a)+r+t,-s*h,s*l,-s*(-h*r+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(za.makeScale(t,n)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,n){return this.premultiply(za.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},za=new ee;function ed(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xo(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Dp(){let e=xo("canvas");return e.style.display="block",e}var Fh={};function uo(e){e in Fh||(Fh[e]=!0,console.warn(e))}function Up(e,t,n){return new Promise(function(i,s){function o(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}function Np(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fp(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===Me&&(e.r=ri(e.r),e.g=ri(e.g),e.b=ri(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Me&&(e.r=Rs(e.r),e.g=Rs(e.g),e.b=Rs(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Si?na:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function ri(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Rs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Oh=[.64,.33,.3,.6,.15,.06],Bh=[.2126,.7152,.0722],Vh=[.3127,.329],Gh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[Os]:{primaries:Oh,whitePoint:Vh,transfer:na,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:Bh,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:Oh,whitePoint:Vh,transfer:Me,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:Bh,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});var ds,Xc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=xo("canvas")),ds.width=t.width,ds.height=t.height;let i=ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ds}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=xo("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ri(o[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ri(n[i]/255)*255):n[i]=ri(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,Pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(La(s[r].image)):o.push(La(s[r]))}else o=La(s);i.url=o}return n||(t.images[this.uuid]=i),i}};function La(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Xc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,pn=class e extends ci{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Zi,s=Zi,o=Wn,r=Ki,a=wn,l=ai,h=e.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=os(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yc:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yc:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Vu;pn.DEFAULT_ANISOTROPY=1;var Le=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,o,l=t.elements,h=l[0],u=l[4],d=l[8],p=l[1],f=l[5],m=l[9],x=l[2],_=l[6],g=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(m-_)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(m+_)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let b=(h+1)/2,S=(f+1)/2,L=(g+1)/2,z=(u+p)/4,I=(d+x)/4,U=(m+_)/4;return b>S&&b>L?b<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(b),s=z/i,o=I/i):S>L?S<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),i=z/s,o=U/s):L<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),i=I/o,s=U/o),this.set(i,s,o,n),this}let M=Math.sqrt((_-m)*(_-m)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(_-m)/M,this.y=(d-x)/M,this.z=(p-u)/M,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends ci{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Le(0,0,t,n),this.scissorTest=!1,this.viewport=new Le(0,0,t,n);let s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let o=new pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new Pr(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Yc{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ir=class extends pn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends pn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bt=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,o,r,a){let l=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3],p=o[r+0],f=o[r+1],m=o[r+2],x=o[r+3];if(a===0){t[n+0]=l,t[n+1]=h,t[n+2]=u,t[n+3]=d;return}if(a===1){t[n+0]=p,t[n+1]=f,t[n+2]=m,t[n+3]=x;return}if(d!==x||l!==p||h!==f||u!==m){let _=1-a,g=l*p+h*f+u*m+d*x,M=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let L=Math.sqrt(b),z=Math.atan2(L,g*M);_=Math.sin(_*z)/L,a=Math.sin(a*z)/L}let S=a*M;if(l=l*_+p*S,h=h*_+f*S,u=u*_+m*S,d=d*_+x*S,_===1-a){let L=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=L,h*=L,u*=L,d*=L}}t[n]=l,t[n+1]=h,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,o,r){let a=i[s],l=i[s+1],h=i[s+2],u=i[s+3],d=o[r],p=o[r+1],f=o[r+2],m=o[r+3];return t[n]=a*m+u*d+l*f-h*p,t[n+1]=l*m+u*p+h*d-a*f,t[n+2]=h*m+u*f+a*p-l*d,t[n+3]=u*m-a*d-l*p-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,h=a(i/2),u=a(s/2),d=a(o/2),p=l(i/2),f=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=p*u*d+h*f*m,this._y=h*f*d-p*u*m,this._z=h*u*m+p*f*d,this._w=h*u*d-p*f*m;break;case"YXZ":this._x=p*u*d+h*f*m,this._y=h*f*d-p*u*m,this._z=h*u*m-p*f*d,this._w=h*u*d+p*f*m;break;case"ZXY":this._x=p*u*d-h*f*m,this._y=h*f*d+p*u*m,this._z=h*u*m+p*f*d,this._w=h*u*d-p*f*m;break;case"ZYX":this._x=p*u*d-h*f*m,this._y=h*f*d+p*u*m,this._z=h*u*m-p*f*d,this._w=h*u*d+p*f*m;break;case"YZX":this._x=p*u*d+h*f*m,this._y=h*f*d+p*u*m,this._z=h*u*m-p*f*d,this._w=h*u*d-p*f*m;break;case"XZY":this._x=p*u*d-h*f*m,this._y=h*f*d-p*u*m,this._z=h*u*m+p*f*d,this._w=h*u*d+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],o=n[8],r=n[1],a=n[5],l=n[9],h=n[2],u=n[6],d=n[10],p=i+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(o-h)*f,this._z=(r-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(o-h)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(r-s)/f,this._x=(o+h)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,o=t._z,r=t._w,a=n._x,l=n._y,h=n._z,u=n._w;return this._x=i*u+r*a+s*h-o*l,this._y=s*u+r*l+o*a-i*h,this._z=o*u+r*h+i*l-s*a,this._w=r*u-i*a-s*l-o*h,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,o=this._z,r=this._w,a=r*t._w+i*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-n;return this._w=f*r+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*o+n*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),d=Math.sin((1-n)*u)/h,p=Math.sin(n*u)/h;return this._w=r*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=o*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(n),o*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Wh.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Wh.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[3]*i+o[6]*s,this.y=o[1]*n+o[4]*i+o[7]*s,this.z=o[2]*n+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*n+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*n+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*n+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,h=2*(r*s-a*i),u=2*(a*n-o*s),d=2*(o*i-r*n);return this.x=n+l*h+r*d-a*u,this.y=i+l*u+a*h-o*d,this.z=s+l*d+o*u-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s,this.y=o[1]*n+o[5]*i+o[9]*s,this.z=o[2]*n+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,o=t.z,r=n.x,a=n.y,l=n.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pa=new F,Wh=new bt,Ai=class{constructor(t=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Cn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Cn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Cn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(n===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Cn):Cn.fromBufferAttribute(o,r),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}let s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ao),or.subVectors(this.max,ao),ps.subVectors(t.a,ao),fs.subVectors(t.b,ao),ms.subVectors(t.c,ao),yi.subVectors(fs,ps),_i.subVectors(ms,fs),Fi.subVectors(ps,ms);let n=[0,-yi.z,yi.y,0,-_i.z,_i.y,0,-Fi.z,Fi.y,yi.z,0,-yi.x,_i.z,0,-_i.x,Fi.z,0,-Fi.x,-yi.y,yi.x,0,-_i.y,_i.x,0,-Fi.y,Fi.x,0];return!Ia(n,ps,fs,ms,or)||(n=[1,0,0,0,1,0,0,0,1],!Ia(n,ps,fs,ms,or))?!1:(rr.crossVectors(yi,_i),n=[rr.x,rr.y,rr.z],Ia(n,ps,fs,ms,or))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Qn=[new F,new F,new F,new F,new F,new F,new F,new F],Cn=new F,sr=new Ai,ps=new F,fs=new F,ms=new F,yi=new F,_i=new F,Fi=new F,ao=new F,or=new F,rr=new F,Oi=new F;function Ia(e,t,n,i,s){for(let o=0,r=e.length-3;o<=r;o+=3){Oi.fromArray(e,o);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),h=n.dot(Oi),u=i.dot(Oi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var Vp=new Ai,co=new F,Da=new F,$i=class{constructor(t=new F,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Vp.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let n=co.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(Da)),this.expandByPoint(co.copy(t.center).sub(Da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jn=new F,Ua=new F,ar=new F,xi=new F,Na=new F,cr=new F,Fa=new F,Qi=class{constructor(t=new F,n=new F(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=jn.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,n),jn.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Ua.copy(t).add(n).multiplyScalar(.5),ar.copy(n).sub(t).normalize(),xi.copy(this.origin).sub(Ua);let o=t.distanceTo(n)*.5,r=-this.direction.dot(ar),a=xi.dot(this.direction),l=-xi.dot(ar),h=xi.lengthSq(),u=Math.abs(1-r*r),d,p,f,m;if(u>0)if(d=r*l-a,p=r*a-l,m=o*u,d>=0)if(p>=-m)if(p<=m){let x=1/u;d*=x,p*=x,f=d*(d+r*p+2*a)+p*(r*d+p+2*l)+h}else p=o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*l)+h;else p=-o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*l)+h;else p<=-m?(d=Math.max(0,-(-r*o+a)),p=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+p*(p+2*l)+h):p<=m?(d=0,p=Math.min(Math.max(-o,-l),o),f=p*(p+2*l)+h):(d=Math.max(0,-(r*o+a)),p=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+p*(p+2*l)+h);else p=r>0?-o:o,d=Math.max(0,-(r*p+a)),f=-d*d+p*(p+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ua).addScaledVector(ar,p),f}intersectSphere(t,n){jn.subVectors(t.center,this.origin);let i=jn.dot(this.direction),s=jn.dot(jn)-i*i,o=t.radius*t.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,o,r,a,l,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(i=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(i=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),u>=0?(o=(t.min.y-p.y)*u,r=(t.max.y-p.y)*u):(o=(t.max.y-p.y)*u,r=(t.min.y-p.y)*u),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,n,i,s,o){Na.subVectors(n,t),cr.subVectors(i,t),Fa.crossVectors(Na,cr);let r=this.direction.dot(Fa),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;xi.subVectors(this.origin,t);let l=a*this.direction.dot(cr.crossVectors(xi,cr));if(l<0)return null;let h=a*this.direction.dot(Na.cross(xi));if(h<0||l+h>r)return null;let u=-a*xi.dot(Fa);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class e{constructor(t,n,i,s,o,r,a,l,h,u,d,p,f,m,x,_){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,o,r,a,l,h,u,d,p,f,m,x,_)}set(t,n,i,s,o,r,a,l,h,u,d,p,f,m,x,_){let g=this.elements;return g[0]=t,g[4]=n,g[8]=i,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=h,g[6]=u,g[10]=d,g[14]=p,g[3]=f,g[7]=m,g[11]=x,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),o=1/gs.setFromMatrixColumn(t,1).length(),r=1/gs.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let p=r*u,f=r*d,m=a*u,x=a*d;n[0]=l*u,n[4]=-l*d,n[8]=h,n[1]=f+m*h,n[5]=p-x*h,n[9]=-a*l,n[2]=x-p*h,n[6]=m+f*h,n[10]=r*l}else if(t.order==="YXZ"){let p=l*u,f=l*d,m=h*u,x=h*d;n[0]=p+x*a,n[4]=m*a-f,n[8]=r*h,n[1]=r*d,n[5]=r*u,n[9]=-a,n[2]=f*a-m,n[6]=x+p*a,n[10]=r*l}else if(t.order==="ZXY"){let p=l*u,f=l*d,m=h*u,x=h*d;n[0]=p-x*a,n[4]=-r*d,n[8]=m+f*a,n[1]=f+m*a,n[5]=r*u,n[9]=x-p*a,n[2]=-r*h,n[6]=a,n[10]=r*l}else if(t.order==="ZYX"){let p=r*u,f=r*d,m=a*u,x=a*d;n[0]=l*u,n[4]=m*h-f,n[8]=p*h+x,n[1]=l*d,n[5]=x*h+p,n[9]=f*h-m,n[2]=-h,n[6]=a*l,n[10]=r*l}else if(t.order==="YZX"){let p=r*l,f=r*h,m=a*l,x=a*h;n[0]=l*u,n[4]=x-p*d,n[8]=m*d+f,n[1]=d,n[5]=r*u,n[9]=-a*u,n[2]=-h*u,n[6]=f*d+m,n[10]=p-x*d}else if(t.order==="XZY"){let p=r*l,f=r*h,m=a*l,x=a*h;n[0]=l*u,n[4]=-d,n[8]=h*u,n[1]=p*d+x,n[5]=r*u,n[9]=f*d-m,n[2]=m*d-f,n[6]=a*u,n[10]=x*d+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Hp)}lookAt(t,n,i){let s=this.elements;return _n.subVectors(t,n),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),vi.crossVectors(i,_n),vi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),vi.crossVectors(i,_n)),vi.normalize(),lr.crossVectors(_n,vi),s[0]=vi.x,s[4]=lr.x,s[8]=_n.x,s[1]=vi.y,s[5]=lr.y,s[9]=_n.y,s[2]=vi.z,s[6]=lr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,o=this.elements,r=i[0],a=i[4],l=i[8],h=i[12],u=i[1],d=i[5],p=i[9],f=i[13],m=i[2],x=i[6],_=i[10],g=i[14],M=i[3],b=i[7],S=i[11],L=i[15],z=s[0],I=s[4],U=s[8],A=s[12],T=s[1],D=s[5],O=s[9],q=s[13],K=s[2],ot=s[6],tt=s[10],lt=s[14],Q=s[3],J=s[7],rt=s[11],ht=s[15];return o[0]=r*z+a*T+l*K+h*Q,o[4]=r*I+a*D+l*ot+h*J,o[8]=r*U+a*O+l*tt+h*rt,o[12]=r*A+a*q+l*lt+h*ht,o[1]=u*z+d*T+p*K+f*Q,o[5]=u*I+d*D+p*ot+f*J,o[9]=u*U+d*O+p*tt+f*rt,o[13]=u*A+d*q+p*lt+f*ht,o[2]=m*z+x*T+_*K+g*Q,o[6]=m*I+x*D+_*ot+g*J,o[10]=m*U+x*O+_*tt+g*rt,o[14]=m*A+x*q+_*lt+g*ht,o[3]=M*z+b*T+S*K+L*Q,o[7]=M*I+b*D+S*ot+L*J,o[11]=M*U+b*O+S*tt+L*rt,o[15]=M*A+b*q+S*lt+L*ht,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],h=t[13],u=t[2],d=t[6],p=t[10],f=t[14],m=t[3],x=t[7],_=t[11],g=t[15];return m*(+o*l*d-s*h*d-o*a*p+i*h*p+s*a*f-i*l*f)+x*(+n*l*f-n*h*p+o*r*p-s*r*f+s*h*u-o*l*u)+_*(+n*h*d-n*a*f-o*r*d+i*r*f+o*a*u-i*h*u)+g*(-s*a*u-n*l*d+n*a*p+s*r*d-i*r*p+i*l*u)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],h=t[7],u=t[8],d=t[9],p=t[10],f=t[11],m=t[12],x=t[13],_=t[14],g=t[15],M=d*_*h-x*p*h+x*l*f-a*_*f-d*l*g+a*p*g,b=m*p*h-u*_*h-m*l*f+r*_*f+u*l*g-r*p*g,S=u*x*h-m*d*h+m*a*f-r*x*f-u*a*g+r*d*g,L=m*d*l-u*x*l-m*a*p+r*x*p+u*a*_-r*d*_,z=n*M+i*b+s*S+o*L;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/z;return t[0]=M*I,t[1]=(x*p*o-d*_*o-x*s*f+i*_*f+d*s*g-i*p*g)*I,t[2]=(a*_*o-x*l*o+x*s*h-i*_*h-a*s*g+i*l*g)*I,t[3]=(d*l*o-a*p*o-d*s*h+i*p*h+a*s*f-i*l*f)*I,t[4]=b*I,t[5]=(u*_*o-m*p*o+m*s*f-n*_*f-u*s*g+n*p*g)*I,t[6]=(m*l*o-r*_*o-m*s*h+n*_*h+r*s*g-n*l*g)*I,t[7]=(r*p*o-u*l*o+u*s*h-n*p*h-r*s*f+n*l*f)*I,t[8]=S*I,t[9]=(m*d*o-u*x*o-m*i*f+n*x*f+u*i*g-n*d*g)*I,t[10]=(r*x*o-m*a*o+m*i*h-n*x*h-r*i*g+n*a*g)*I,t[11]=(u*a*o-r*d*o-u*i*h+n*d*h+r*i*f-n*a*f)*I,t[12]=L*I,t[13]=(u*x*s-m*d*s+m*i*p-n*x*p-u*i*_+n*d*_)*I,t[14]=(m*a*s-r*x*s-m*i*l+n*x*l+r*i*_-n*a*_)*I,t[15]=(r*d*s-u*a*s+u*i*l-n*d*l-r*i*p+n*a*p)*I,this}scale(t){let n=this.elements,i=t.x,s=t.y,o=t.z;return n[0]*=i,n[4]*=s,n[8]*=o,n[1]*=i,n[5]*=s,n[9]*=o,n[2]*=i,n[6]*=s,n[10]*=o,n[3]*=i,n[7]*=s,n[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),o=1-i,r=t.x,a=t.y,l=t.z,h=o*r,u=o*a;return this.set(h*r+i,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+i,u*l-s*r,0,h*l-s*a,u*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,o=n._x,r=n._y,a=n._z,l=n._w,h=o+o,u=r+r,d=a+a,p=o*h,f=o*u,m=o*d,x=r*u,_=r*d,g=a*d,M=l*h,b=l*u,S=l*d,L=i.x,z=i.y,I=i.z;return s[0]=(1-(x+g))*L,s[1]=(f+S)*L,s[2]=(m-b)*L,s[3]=0,s[4]=(f-S)*z,s[5]=(1-(p+g))*z,s[6]=(_+M)*z,s[7]=0,s[8]=(m+b)*I,s[9]=(_-M)*I,s[10]=(1-(p+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,o=gs.set(s[0],s[1],s[2]).length(),r=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let h=1/o,u=1/r,d=1/a;return zn.elements[0]*=h,zn.elements[1]*=h,zn.elements[2]*=h,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,n.setFromRotationMatrix(zn),i.x=o,i.y=r,i.z=a,this}makePerspective(t,n,i,s,o,r,a=oi){let l=this.elements,h=2*o/(n-t),u=2*o/(i-s),d=(n+t)/(n-t),p=(i+s)/(i-s),f,m;if(a===oi)f=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===Lr)f=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,o,r,a=oi){let l=this.elements,h=1/(n-t),u=1/(i-s),d=1/(r-o),p=(n+t)*h,f=(i+s)*u,m,x;if(a===oi)m=(r+o)*d,x=-2*d;else if(a===Lr)m=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},gs=new F,zn=new Zt,Gp=new F(0,0,0),Hp=new F(1,1,1),vi=new F,lr=new F,_n=new F,qh=new Zt,Xh=new bt,Je=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],h=s[5],u=s[9],d=s[2],p=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qh,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,Yh=new F,ys=new bt,ti=new Zt,hr=new F,lo=new F,qp=new F,Xp=new bt,Zh=new F(1,0,0),Kh=new F(0,1,0),Jh=new F(0,0,1),$h={type:"added"},Yp={type:"removed"},_s={type:"childadded",child:null},Oa={type:"childremoved",child:null},sn=class e extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new Je,i=new bt,s=new F(1,1,1);function o(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ee}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return ys.setFromAxisAngle(t,n),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,n){return ys.setFromAxisAngle(t,n),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,n){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?hr.copy(t):hr.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(lo,hr,this.up):ti.lookAt(hr,lo,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ti),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Yp),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(t.animations,l))}}if(n){let a=r(t.geometries),l=r(t.materials),h=r(t.textures),u=r(t.images),d=r(t.shapes),p=r(t.skeletons),f=r(t.animations),m=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new F(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new F,ei=new F,Ba=new F,ni=new F,xs=new F,vs=new F,Qh=new F,Va=new F,Ga=new F,Ha=new F,Wa=new Le,qa=new Le,Xa=new Le,Xi=class e{constructor(t=new F,n=new F,i=new F){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Ln.subVectors(t,n),s.cross(Ln);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,n,i,s,o){Ln.subVectors(s,n),ei.subVectors(i,n),Ba.subVectors(t,n);let r=Ln.dot(Ln),a=Ln.dot(ei),l=Ln.dot(Ba),h=ei.dot(ei),u=ei.dot(Ba),d=r*h-a*a;if(d===0)return o.set(0,0,0),null;let p=1/d,f=(h*l-a*u)*p,m=(r*u-a*l)*p;return o.set(1-f-m,m,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,n,i,s,o,r,a,l){return this.getBarycoord(t,n,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ni.x),l.addScaledVector(r,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(t,n,i,s,o,r){return Wa.setScalar(0),qa.setScalar(0),Xa.setScalar(0),Wa.fromBufferAttribute(t,n),qa.fromBufferAttribute(t,i),Xa.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Wa,o.x),r.addScaledVector(qa,o.y),r.addScaledVector(Xa,o.z),r}static isFrontFacing(t,n,i,s){return Ln.subVectors(i,n),ei.subVectors(t,n),Ln.cross(ei).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Ln.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,o){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,o)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,o=this.c,r,a;xs.subVectors(s,i),vs.subVectors(o,i),Va.subVectors(t,i);let l=xs.dot(Va),h=vs.dot(Va);if(l<=0&&h<=0)return n.copy(i);Ga.subVectors(t,s);let u=xs.dot(Ga),d=vs.dot(Ga);if(u>=0&&d<=u)return n.copy(s);let p=l*d-u*h;if(p<=0&&l>=0&&u<=0)return r=l/(l-u),n.copy(i).addScaledVector(xs,r);Ha.subVectors(t,o);let f=xs.dot(Ha),m=vs.dot(Ha);if(m>=0&&f<=m)return n.copy(o);let x=f*h-l*m;if(x<=0&&h>=0&&m<=0)return a=h/(h-m),n.copy(i).addScaledVector(vs,a);let _=u*m-f*d;if(_<=0&&d-u>=0&&f-m>=0)return Qh.subVectors(o,s),a=(d-u)/(d-u+(f-m)),n.copy(s).addScaledVector(Qh,a);let g=1/(_+x+p);return r=x*g,a=p*g,n.copy(i).addScaledVector(xs,r).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ya(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ae=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=de.workingColorSpace){return this.r=t,this.g=n,this.b=i,de.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=de.workingColorSpace){if(t=zl(t,1),n=Qe(n,0,1),i=Qe(i,0,1),n===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+n):i+n-i*n,r=2*i-o;this.r=Ya(r,o,t+1/3),this.g=Ya(r,o,t),this.b=Ya(r,o,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,n=un){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=un){let i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return de.fromWorkingColorSpace(nn.copy(this),t),Math.round(Qe(nn.r*255,0,255))*65536+Math.round(Qe(nn.g*255,0,255))*256+Math.round(Qe(nn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=de.workingColorSpace){de.fromWorkingColorSpace(nn.copy(this),n);let i=nn.r,s=nn.g,o=nn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,h,u=(a+r)/2;if(a===r)l=0,h=0;else{let d=r-a;switch(h=u<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,n=de.workingColorSpace){return de.fromWorkingColorSpace(nn.copy(this),n),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=un){de.fromWorkingColorSpace(nn.copy(this),t);let n=nn.r,i=nn.g,s=nn.b;return t!==un?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+n,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Mi),t.getHSL(ur);let i=mo(Mi.h,ur.h,n),s=mo(Mi.s,ur.s,n),o=mo(Mi.l,ur.l,n);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*n+o[3]*i+o[6]*s,this.g=o[1]*n+o[4]*i+o[7]*s,this.b=o[2]*n+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ae;ae.NAMES=nd;var Zp=0,ki=class extends ci{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=os(),this.name="",this.blending=As,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rc&&(i.blendSrc=this.blendSrc),this.blendDst!==ac&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ih&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(n){let o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ji=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new F,dr=new Gt,Ve=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Dh,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)dr.fromBufferAttribute(this,n),dr.applyMatrix3(t),this.setXY(n,dr.x,dr.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix3(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix4(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyNormalMatrix(t),this.setXYZ(n,He.x,He.y,He.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.transformDirection(t),this.setXYZ(n,He.x,He.y,He.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Ts(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=an(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Ts(n,this.array)),n}setX(t,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Ts(n,this.array)),n}setY(t,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Ts(n,this.array)),n}setZ(t,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Ts(n,this.array)),n}setW(t,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),s=an(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,o){return t*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),s=an(s,this.array),o=an(o,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dh&&(t.usage=this.usage),t}};var Dr=class extends Ve{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ur=class extends Ve{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var De=class extends Ve{constructor(t,n,i){super(new Float32Array(t),n,i)}},Kp=0,Sn=new Zt,Za=new sn,Ms=new F,xn=new Ai,ho=new Ai,Ke=new F,fn=class e extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?Ur:Dr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ee().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,n,i){return Sn.makeTranslation(t,n,i),this.applyMatrix4(Sn),this}scale(t,n,i){return Sn.makeScale(t,n,i),this.applyMatrix4(Sn),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new De(i,3))}else{for(let i=0,s=n.count;i<s;i++){let o=t[i];n.setXYZ(i,o.x,o.y,o.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let o=n[i];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),n)for(let o=0,r=n.length;o<r;o++){let a=n[o];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(xn.min,ho.min),xn.expandByPoint(Ke),Ke.addVectors(xn.max,ho.max),xn.expandByPoint(Ke)):(xn.expandByPoint(ho.min),xn.expandByPoint(ho.max))}xn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Ke.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Ke));if(n)for(let o=0,r=n.length;o<r;o++){let a=n[o],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Ke.fromBufferAttribute(a,h),l&&(Ms.fromBufferAttribute(t,h),Ke.add(Ms)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new F,l[U]=new F;let h=new F,u=new F,d=new F,p=new Gt,f=new Gt,m=new Gt,x=new F,_=new F;function g(U,A,T){h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,T),p.fromBufferAttribute(o,U),f.fromBufferAttribute(o,A),m.fromBufferAttribute(o,T),u.sub(h),d.sub(h),f.sub(p),m.sub(p);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(D),_.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(D),a[U].add(x),a[A].add(x),a[T].add(x),l[U].add(_),l[A].add(_),l[T].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,A=M.length;U<A;++U){let T=M[U],D=T.start,O=T.count;for(let q=D,K=D+O;q<K;q+=3)g(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new F,S=new F,L=new F,z=new F;function I(U){L.fromBufferAttribute(s,U),z.copy(L);let A=a[U];b.copy(A),b.sub(L.multiplyScalar(L.dot(A))).normalize(),S.crossVectors(z,A);let D=S.dot(l[U])<0?-1:1;r.setXYZW(U,b.x,b.y,b.z,D)}for(let U=0,A=M.length;U<A;++U){let T=M[U],D=T.start,O=T.count;for(let q=D,K=D+O;q<K;q+=3)I(t.getX(q+0)),I(t.getX(q+1)),I(t.getX(q+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new F,o=new F,r=new F,a=new F,l=new F,h=new F,u=new F,d=new F;if(t)for(let p=0,f=t.count;p<f;p+=3){let m=t.getX(p+0),x=t.getX(p+1),_=t.getX(p+2);s.fromBufferAttribute(n,m),o.fromBufferAttribute(n,x),r.fromBufferAttribute(n,_),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,_),a.add(u),l.add(u),h.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,h.x,h.y,h.z)}else for(let p=0,f=n.count;p<f;p+=3)s.fromBufferAttribute(n,p+0),o.fromBufferAttribute(n,p+1),r.fromBufferAttribute(n,p+2),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ke.fromBufferAttribute(t,n),Ke.normalize(),t.setXYZ(n,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let h=a.array,u=a.itemSize,d=a.normalized,p=new h.constructor(l.length*u),f=0,m=0;for(let x=0,_=l.length;x<_;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)p[m++]=h[f++]}return new Ve(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);n.setAttribute(a,h)}let o=this.morphAttributes;for(let a in o){let l=[],h=o[a];for(let u=0,d=h.length;u<d;u++){let p=h[u],f=t(p,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let h=r[a];n.addGroup(h.start,h.count,h.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},o=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,p=h.length;d<p;d++){let f=h[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(n))}let o=t.morphAttributes;for(let h in o){let u=[],d=o[h];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(n));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let h=0,u=r.length;h<u;h++){let d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new Zt,Bi=new Qi,pr=new $i,tu=new F,fr=new F,mr=new F,gr=new F,Ka=new F,yr=new F,eu=new F,_r=new F,Pe=class extends sn{constructor(t=new fn,n=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){yr.set(0,0,0);for(let l=0,h=o.length;l<h;l++){let u=a[l],d=o[l];u!==0&&(Ka.fromBufferAttribute(d,t),r?yr.addScaledVector(Ka,u):yr.addScaledVector(Ka.sub(n),u))}n.add(yr)}return n}raycast(t,n){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(o),Bi.copy(t.ray).recast(t.near),!(pr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(pr,tu)===null||Bi.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(jh.copy(o).invert(),Bi.copy(t.ray).applyMatrix4(jh),!(i.boundingBox!==null&&Bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Bi)))}_computeIntersections(t,n,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,h=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,p=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=p.length;m<x;m++){let _=p[m],g=r[_.materialIndex],M=Math.max(_.start,f.start),b=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let S=M,L=b;S<L;S+=3){let z=a.getX(S),I=a.getX(S+1),U=a.getX(S+2);s=xr(this,g,t,i,h,u,d,z,I,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let _=m,g=x;_<g;_+=3){let M=a.getX(_),b=a.getX(_+1),S=a.getX(_+2);s=xr(this,r,t,i,h,u,d,M,b,S),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=p.length;m<x;m++){let _=p[m],g=r[_.materialIndex],M=Math.max(_.start,f.start),b=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let S=M,L=b;S<L;S+=3){let z=S,I=S+1,U=S+2;s=xr(this,g,t,i,h,u,d,z,I,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let _=m,g=x;_<g;_+=3){let M=_,b=_+1,S=_+2;s=xr(this,r,t,i,h,u,d,M,b,S),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}}};function Jp(e,t,n,i,s,o,r,a){let l;if(t.side===dn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Ei,a),l===null)return null;_r.copy(a),_r.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(_r);return h<n.near||h>n.far?null:{distance:h,point:_r.clone(),object:e}}function xr(e,t,n,i,s,o,r,a,l,h){e.getVertexPosition(a,fr),e.getVertexPosition(l,mr),e.getVertexPosition(h,gr);let u=Jp(e,t,n,i,fr,mr,gr,eu);if(u){let d=new F;Xi.getBarycoord(eu,fr,mr,gr,d),s&&(u.uv=Xi.getInterpolatedAttribute(s,a,l,h,d,new Gt)),o&&(u.uv1=Xi.getInterpolatedAttribute(o,a,l,h,d,new Gt)),r&&(u.normal=Xi.getInterpolatedAttribute(r,a,l,h,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new F,materialIndex:0};Xi.getNormal(fr,mr,gr,p.normal),u.face=p,u.barycoord=d}return u}var hi=class e extends fn{constructor(t=1,n=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],h=[],u=[],d=[],p=0,f=0;m("z","y","x",-1,-1,i,n,t,r,o,0),m("z","y","x",1,-1,i,n,-t,r,o,1),m("x","z","y",1,1,t,i,n,s,r,2),m("x","z","y",1,-1,t,i,-n,s,r,3),m("x","y","z",1,-1,t,n,i,s,o,4),m("x","y","z",-1,-1,t,n,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function m(x,_,g,M,b,S,L,z,I,U,A){let T=S/I,D=L/U,O=S/2,q=L/2,K=z/2,ot=I+1,tt=U+1,lt=0,Q=0,J=new F;for(let rt=0;rt<tt;rt++){let ht=rt*D-q;for(let vt=0;vt<ot;vt++){let Vt=vt*T-O;J[x]=Vt*M,J[_]=ht*b,J[g]=K,h.push(J.x,J.y,J.z),J[x]=0,J[_]=0,J[g]=z>0?1:-1,u.push(J.x,J.y,J.z),d.push(vt/I),d.push(1-rt/U),lt+=1}}for(let rt=0;rt<U;rt++)for(let ht=0;ht<I;ht++){let vt=p+ht+ot*rt,Vt=p+ht+ot*(rt+1),$=p+(ht+1)+ot*(rt+1),gt=p+(ht+1)+ot*rt;l.push(vt,Vt,gt),l.push(Vt,$,gt),Q+=6}a.addGroup(f,Q,A),f+=Q,p+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Us(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function cn(e){let t={};for(let n=0;n<e.length;n++){let i=Us(e[n]);for(let s in i)t[s]=i[s]}return t}function $p(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function id(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Qp={clone:Us,merge:cn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Nr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=oi}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new F,nu=new Gt,iu=new Gt,ln=class extends Nr{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,n){return this.getViewBounds(t,nu,iu),n.subVectors(iu,nu)}setViewOffset(t,n,i,s,o,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(fo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,h=r.fullHeight;o+=r.offsetX*s/l,n-=r.offsetY*i/h,s*=r.width/l,i*=r.height/h}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},bs=-90,Ss=1,Kc=class extends sn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(bs,Ss,t,n);s.layers=this.layers,this.add(s);let o=new ln(bs,Ss,t,n);o.layers=this.layers,this.add(o);let r=new ln(bs,Ss,t,n);r.layers=this.layers,this.add(r);let a=new ln(bs,Ss,t,n);a.layers=this.layers,this.add(a);let l=new ln(bs,Ss,t,n);l.layers=this.layers,this.add(l);let h=new ln(bs,Ss,t,n);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,o,r,a,l]=n;for(let h of n)this.remove(h);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of n)this.add(h),h.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,h,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,o),t.setRenderTarget(i,1,s),t.render(n,r),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(n,u),t.setRenderTarget(d,p,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Fr=class extends pn{constructor(t,n,i,s,o,r,a,l,h,u){t=t!==void 0?t:[],n=n!==void 0?n:Ls,super(t,n,i,s,o,r,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jc=class extends li{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Wn}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),o=new Xn({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:wi});o.uniforms.tEquirect.value=n;let r=new Pe(s,o),a=n.minFilter;return n.minFilter===Ki&&(n.minFilter=Wn),new Kc(1,10,this).update(t,r),n.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,n,i,s){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(o)}},Ja=new F,ef=new F,nf=new ee,Pn=class{constructor(t=new F(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Ja.subVectors(i,n).cross(ef.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Ja),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:n.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||nf.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new $i,vr=new F,Mo=class{constructor(t=new Pn,n=new Pn,i=new Pn,s=new Pn,o=new Pn,r=new Pn){this.planes=[t,n,i,s,o,r]}set(t,n,i,s,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=oi){let i=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],m=s[9],x=s[10],_=s[11],g=s[12],M=s[13],b=s[14],S=s[15];if(i[0].setComponents(l-o,p-h,_-f,S-g).normalize(),i[1].setComponents(l+o,p+h,_+f,S+g).normalize(),i[2].setComponents(l+r,p+u,_+m,S+M).normalize(),i[3].setComponents(l-r,p-u,_-m,S-M).normalize(),i[4].setComponents(l-a,p-d,_-x,S-b).normalize(),n===oi)i[5].setComponents(l+a,p+d,_+x,S+b).normalize();else if(n===Lr)i[5].setComponents(a,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vi.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sd(){let e=null,t=!1,n=null,i=null;function s(o,r){n(o,r),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){n=o},setContext:function(o){e=o}}}function sf(e){let t=new WeakMap;function n(a,l){let h=a.array,u=a.usage,d=h.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,h,u),a.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,h){let u=l.array,d=l.updateRanges;if(e.bindBuffer(h,a),d.length===0)e.bufferSubData(h,0,u);else{d.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<d.length;f++){let m=d[p],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,d[p]=x)}d.length=p+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];e.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,n(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:o,update:r}}var Or=class e extends fn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let o=t/2,r=n/2,a=Math.floor(i),l=Math.floor(s),h=a+1,u=l+1,d=t/a,p=n/l,f=[],m=[],x=[],_=[];for(let g=0;g<u;g++){let M=g*p-r;for(let b=0;b<h;b++){let S=b*d-o;m.push(S,-M,0),x.push(0,0,1),_.push(b/a),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let b=M+h*g,S=M+h*(g+1),L=M+1+h*(g+1),z=M+1+h*g;f.push(b,S,z),f.push(S,L,z)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rf=`#ifdef USE_ALPHAHASH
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
#endif`,af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_f=`#ifdef USE_IRIDESCENCE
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
#endif`,xf=`#ifdef USE_BUMPMAP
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cf=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jf=`uniform bool receiveShadow;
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
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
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
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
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
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,d1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,x1=`uniform vec3 diffuse;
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
}`,v1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,b1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,k1=`#define STANDARD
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
}`,R1=`#define STANDARD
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
}`,C1=`#define TOON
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
}`,z1=`#define TOON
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
}`,L1=`uniform float size;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,D1=`uniform vec3 color;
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
}`,U1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:of,alphahash_pars_fragment:rf,alphamap_fragment:af,alphamap_pars_fragment:cf,alphatest_fragment:lf,alphatest_pars_fragment:hf,aomap_fragment:uf,aomap_pars_fragment:df,batching_pars_vertex:pf,batching_vertex:ff,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:yf,iridescence_fragment:_f,bumpmap_pars_fragment:xf,clipping_planes_fragment:vf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:Sf,color_fragment:wf,color_pars_fragment:Tf,color_pars_vertex:Ef,color_vertex:Af,common:kf,cube_uv_reflection_fragment:Rf,defaultnormal_vertex:Cf,displacementmap_pars_vertex:zf,displacementmap_vertex:Lf,emissivemap_fragment:Pf,emissivemap_pars_fragment:If,colorspace_fragment:Df,colorspace_pars_fragment:Uf,envmap_fragment:Nf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:Of,envmap_pars_vertex:Bf,envmap_physical_pars_fragment:$f,envmap_vertex:Vf,fog_vertex:Gf,fog_pars_vertex:Hf,fog_fragment:Wf,fog_pars_fragment:qf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:Yf,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:Kf,lights_pars_begin:Jf,lights_toon_fragment:Qf,lights_toon_pars_fragment:jf,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:om,lights_fragment_end:rm,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:pm,map_particle_pars_fragment:fm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:ym,morphcolor_vertex:_m,morphnormal_vertex:xm,morphtarget_pars_vertex:vm,morphtarget_vertex:Mm,normal_fragment_begin:bm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Tm,normal_vertex:Em,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:zm,opaque_fragment:Lm,packing:Pm,premultiplied_alpha_fragment:Im,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Nm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Hm,skinbase_vertex:Wm,skinning_pars_vertex:qm,skinning_vertex:Xm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:Km,tonemapping_fragment:Jm,tonemapping_pars_fragment:$m,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:t1,uv_pars_vertex:e1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:o1,backgroundCube_vert:r1,backgroundCube_frag:a1,cube_vert:c1,cube_frag:l1,depth_vert:h1,depth_frag:u1,distanceRGBA_vert:d1,distanceRGBA_frag:p1,equirect_vert:f1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:y1,meshbasic_vert:_1,meshbasic_frag:x1,meshlambert_vert:v1,meshlambert_frag:M1,meshmatcap_vert:b1,meshmatcap_frag:S1,meshnormal_vert:w1,meshnormal_frag:T1,meshphong_vert:E1,meshphong_frag:A1,meshphysical_vert:k1,meshphysical_frag:R1,meshtoon_vert:C1,meshtoon_frag:z1,points_vert:L1,points_frag:P1,shadow_vert:I1,shadow_frag:D1,sprite_vert:U1,sprite_frag:N1},St={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Hn={basic:{uniforms:cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ae(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:cn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:cn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:cn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ae(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:cn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:cn([St.points,St.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:cn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:cn([St.common,St.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:cn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:cn([St.sprite,St.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:cn([St.common,St.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:cn([St.lights,St.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Hn.physical={uniforms:cn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Mr={r:0,b:0,g:0},Gi=new Je,F1=new Zt;function O1(e,t,n,i,s,o,r){let a=new ae(0),l=o===!0?0:1,h,u,d=null,p=0,f=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?n:t).get(b)),b}function x(M){let b=!1,S=m(M);S===null?g(a,l):S&&S.isColor&&(g(S,1),b=!0);let L=e.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(e.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(M,b){let S=m(b);S&&(S.isCubeTexture||S.mapping===ea)?(u===void 0&&(u=new Pe(new hi(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Us(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,z,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Gi.copy(b.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(Gi)),u.material.toneMapped=de.getTransfer(S.colorSpace)!==Me,(d!==S||p!==S.version||f!==e.toneMapping)&&(u.material.needsUpdate=!0,d=S,p=S.version,f=e.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Pe(new Or(2,2),new Xn({name:"BackgroundMaterial",uniforms:Us(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=de.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||p!==S.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,d=S,p=S.version,f=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function g(M,b){M.getRGB(Mr,id(e)),i.buffers.color.setClear(Mr.r,Mr.g,Mr.b,b,r)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:x,addToRenderList:_}}function B1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=p(null),o=s,r=!1;function a(T,D,O,q,K){let ot=!1,tt=d(q,O,D);o!==tt&&(o=tt,h(o.object)),ot=f(T,q,O,K),ot&&m(T,q,O,K),K!==null&&t.update(K,e.ELEMENT_ARRAY_BUFFER),(ot||r)&&(r=!1,S(T,D,O,q),K!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return e.createVertexArray()}function h(T){return e.bindVertexArray(T)}function u(T){return e.deleteVertexArray(T)}function d(T,D,O){let q=O.wireframe===!0,K=i[T.id];K===void 0&&(K={},i[T.id]=K);let ot=K[D.id];ot===void 0&&(ot={},K[D.id]=ot);let tt=ot[q];return tt===void 0&&(tt=p(l()),ot[q]=tt),tt}function p(T){let D=[],O=[],q=[];for(let K=0;K<n;K++)D[K]=0,O[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:q,object:T,attributes:{},index:null}}function f(T,D,O,q){let K=o.attributes,ot=D.attributes,tt=0,lt=O.getAttributes();for(let Q in lt)if(lt[Q].location>=0){let rt=K[Q],ht=ot[Q];if(ht===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(ht=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(ht=T.instanceColor)),rt===void 0||rt.attribute!==ht||ht&&rt.data!==ht.data)return!0;tt++}return o.attributesNum!==tt||o.index!==q}function m(T,D,O,q){let K={},ot=D.attributes,tt=0,lt=O.getAttributes();for(let Q in lt)if(lt[Q].location>=0){let rt=ot[Q];rt===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(rt=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(rt=T.instanceColor));let ht={};ht.attribute=rt,rt&&rt.data&&(ht.data=rt.data),K[Q]=ht,tt++}o.attributes=K,o.attributesNum=tt,o.index=q}function x(){let T=o.newAttributes;for(let D=0,O=T.length;D<O;D++)T[D]=0}function _(T){g(T,0)}function g(T,D){let O=o.newAttributes,q=o.enabledAttributes,K=o.attributeDivisors;O[T]=1,q[T]===0&&(e.enableVertexAttribArray(T),q[T]=1),K[T]!==D&&(e.vertexAttribDivisor(T,D),K[T]=D)}function M(){let T=o.newAttributes,D=o.enabledAttributes;for(let O=0,q=D.length;O<q;O++)D[O]!==T[O]&&(e.disableVertexAttribArray(O),D[O]=0)}function b(T,D,O,q,K,ot,tt){tt===!0?e.vertexAttribIPointer(T,D,O,K,ot):e.vertexAttribPointer(T,D,O,q,K,ot)}function S(T,D,O,q){x();let K=q.attributes,ot=O.getAttributes(),tt=D.defaultAttributeValues;for(let lt in ot){let Q=ot[lt];if(Q.location>=0){let J=K[lt];if(J===void 0&&(lt==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),lt==="instanceColor"&&T.instanceColor&&(J=T.instanceColor)),J!==void 0){let rt=J.normalized,ht=J.itemSize,vt=t.get(J);if(vt===void 0)continue;let Vt=vt.buffer,$=vt.type,gt=vt.bytesPerElement,At=$===e.INT||$===e.UNSIGNED_INT||J.gpuType===Tl;if(J.isInterleavedBufferAttribute){let Mt=J.data,Bt=Mt.stride,Xt=J.offset;if(Mt.isInstancedInterleavedBuffer){for(let Kt=0;Kt<Q.locationSize;Kt++)g(Q.location+Kt,Mt.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Kt=0;Kt<Q.locationSize;Kt++)_(Q.location+Kt);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let Kt=0;Kt<Q.locationSize;Kt++)b(Q.location+Kt,ht/Q.locationSize,$,rt,Bt*gt,(Xt+ht/Q.locationSize*Kt)*gt,At)}else{if(J.isInstancedBufferAttribute){for(let Mt=0;Mt<Q.locationSize;Mt++)g(Q.location+Mt,J.meshPerAttribute);T.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Mt=0;Mt<Q.locationSize;Mt++)_(Q.location+Mt);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let Mt=0;Mt<Q.locationSize;Mt++)b(Q.location+Mt,ht/Q.locationSize,$,rt,ht*gt,ht/Q.locationSize*Mt*gt,At)}}else if(tt!==void 0){let rt=tt[lt];if(rt!==void 0)switch(rt.length){case 2:e.vertexAttrib2fv(Q.location,rt);break;case 3:e.vertexAttrib3fv(Q.location,rt);break;case 4:e.vertexAttrib4fv(Q.location,rt);break;default:e.vertexAttrib1fv(Q.location,rt)}}}}M()}function L(){U();for(let T in i){let D=i[T];for(let O in D){let q=D[O];for(let K in q)u(q[K].object),delete q[K];delete D[O]}delete i[T]}}function z(T){if(i[T.id]===void 0)return;let D=i[T.id];for(let O in D){let q=D[O];for(let K in q)u(q[K].object),delete q[K];delete D[O]}delete i[T.id]}function I(T){for(let D in i){let O=i[D];if(O[T.id]===void 0)continue;let q=O[T.id];for(let K in q)u(q[K].object),delete q[K];delete O[T.id]}}function U(){A(),r=!0,o!==s&&(o=s,h(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:A,dispose:L,releaseStatesOfGeometry:z,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:_,disableUnusedAttributes:M}}function V1(e,t,n){let i;function s(h){i=h}function o(h,u){e.drawArrays(i,h,u),n.update(u,i,1)}function r(h,u,d){d!==0&&(e.drawArraysInstanced(i,h,u,d),n.update(u,i,d))}function a(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];n.update(f,i,1)}function l(h,u,d,p){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)r(h[m],u[m],p[m]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,u,0,p,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x]*p[x];n.update(m,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function G1(e,t,n,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(I){return!(I!==wn&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ai&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==qn&&!U)}function l(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=n.logarithmicDepthBuffer===!0,p=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,z=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:L,maxSamples:z}}function H1(e){let t=this,n=null,i=0,s=!1,o=!1,r=new Pn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||i!==0||s;return s=p,i=d.length,f},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,p){n=u(d,p,0)},this.setState=function(d,p,f){let m=d.clippingPlanes,x=d.clipIntersection,_=d.clipShadows,g=e.get(d);if(!s||m===null||m.length===0||o&&!_)o?u(null):h();else{let M=o?0:i,b=M*4,S=g.clippingState||null;l.value=S,S=u(m,p,b,f);for(let L=0;L!==b;++L)S[L]=n[L];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,p,f,m){let x=d!==null?d.length:0,_=null;if(x!==0){if(_=l.value,m!==!0||_===null){let g=f+x*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(_===null||_.length<g)&&(_=new Float32Array(g));for(let b=0,S=f;b!==x;++b,S+=4)r.copy(d[b]).applyMatrix4(M,a),r.normal.toArray(_,S),_[S+3]=r.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,_}}function W1(e){let t=new WeakMap;function n(r,a){return a===mc?r.mapping=Ls:a===gc&&(r.mapping=Ps),r}function i(r){if(r&&r.isTexture){let a=r.mapping;if(a===mc||a===gc)if(t.has(r)){let l=t.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let h=new Jc(l.height);return h.fromEquirectangularTexture(e,r),t.set(r,h),r.addEventListener("dispose",s),n(h.texture,r.mapping)}else return null}}return r}function s(r){let a=r.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}var Br=class extends Nr{constructor(t=-1,n=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,r=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,r=o+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Es=4,su=[.125,.215,.35,.446,.526,.582],Yi=20,$a=new Br,ou=new ae,Qa=null,ja=0,tc=0,ec=!1,Wi=(1+Math.sqrt(5))/2,ws=1/Wi,ru=[new F(-Wi,ws,0),new F(Wi,ws,0),new F(-ws,0,Wi),new F(ws,0,Wi),new F(0,Wi,-ws),new F(0,Wi,ws),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Vr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){Qa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,s,o),n>0&&this._blur(o,0,0,n),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,ja,tc),this._renderer.xr.enabled=ec,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ls||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),ec=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:ko,format:wn,colorSpace:Os,depthBuffer:!1},s=au(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(t,n,i);let{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(o)),this._blurMaterial=X1(o,t,n)}return s}_compileMaterial(t){let n=new Pe(this._lodPlanes[0],t);this._renderer.compile(n,$a)}_sceneToCubeUV(t,n,i,s){let a=new ln(90,1,n,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(ou),u.toneMapping=Ti,u.autoClear=!1;let f=new ji({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),m=new Pe(new hi,f),x=!1,_=t.background;_?_.isColor&&(f.color.copy(_),t.background=null,x=!0):(f.color.copy(ou),x=!0);for(let g=0;g<6;g++){let M=g%3;M===0?(a.up.set(0,l[g],0),a.lookAt(h[g],0,0)):M===1?(a.up.set(0,0,l[g]),a.lookAt(0,h[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,h[g]));let b=this._cubeSize;br(s,M*b,g>2?b:0,b,b),u.setRenderTarget(s),x&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=_}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===Ls||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());let o=s?this._cubemapMaterial:this._equirectMaterial,r=new Pe(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;let l=this._cubeSize;br(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,$a)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let o=1;o<s;o++){let r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ru[(s-o-1)%ru.length];this._blur(t,o-1,o,r,a)}n.autoClear=i}_blur(t,n,i,s,o){let r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,n,i,s,o,r,a){let l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Pe(this._lodPlanes[s],h),p=h.uniforms,f=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),x=o/m,_=isFinite(o)?1+Math.floor(u*x):Yi;_>Yi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Yi}`);let g=[],M=0;for(let I=0;I<Yi;++I){let U=I/x,A=Math.exp(-U*U/2);g.push(A),I===0?M+=A:I<_&&(M+=2*A)}for(let I=0;I<g.length;I++)g[I]=g[I]/M;p.envMap.value=t.texture,p.samples.value=_,p.weights.value=g,p.latitudinal.value=r==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:b}=this;p.dTheta.value=m,p.mipInt.value=b-i;let S=this._sizeLods[s],L=3*S*(s>b-Es?s-b+Es:0),z=4*(this._cubeSize-S);br(n,L,z,3*S,2*S),l.setRenderTarget(n),l.render(d,$a)}};function q1(e){let t=[],n=[],i=[],s=e,o=e-Es+1+su.length;for(let r=0;r<o;r++){let a=Math.pow(2,s);n.push(a);let l=1/a;r>e-Es?l=su[r-e+Es-1]:r===0&&(l=0),i.push(l);let h=1/(a-2),u=-h,d=1+h,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,x=3,_=2,g=1,M=new Float32Array(x*m*f),b=new Float32Array(_*m*f),S=new Float32Array(g*m*f);for(let z=0;z<f;z++){let I=z%3*2/3-1,U=z>2?0:-1,A=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];M.set(A,x*m*z),b.set(p,_*m*z);let T=[z,z,z,z,z,z];S.set(T,g*m*z)}let L=new fn;L.setAttribute("position",new Ve(M,x)),L.setAttribute("uv",new Ve(b,_)),L.setAttribute("faceIndex",new Ve(S,g)),t.push(L),s>Es&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function au(e,t,n){let i=new li(e,t,n);return i.texture.mapping=ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function br(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function X1(e,t,n){let i=new Float32Array(Yi),s=new F(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function cu(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function lu(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Ll(){return`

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
	`}function Y1(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===mc||l===gc,u=l===Ls||l===Ps;if(h||u){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return n===null&&(n=new Vr(e)),d=h?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return h&&f&&f.height>0||u&&f&&s(f)?(n===null&&(n=new Vr(e)),d=h?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function o(a){let l=a.target;l.removeEventListener("dispose",o);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:r}}function Z1(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&uo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function K1(e,t,n,i){let s={},o=new WeakMap;function r(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);for(let m in p.morphAttributes){let x=p.morphAttributes[m];for(let _=0,g=x.length;_<g;_++)t.remove(x[_])}p.removeEventListener("dispose",r),delete s[p.id];let f=o.get(p);f&&(t.remove(f),o.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,n.memory.geometries++),p}function l(d){let p=d.attributes;for(let m in p)t.update(p[m],e.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let x=f[m];for(let _=0,g=x.length;_<g;_++)t.update(x[_],e.ARRAY_BUFFER)}}function h(d){let p=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let b=0,S=M.length;b<S;b+=3){let L=M[b+0],z=M[b+1],I=M[b+2];p.push(L,z,z,I,I,L)}}else if(m!==void 0){let M=m.array;x=m.version;for(let b=0,S=M.length/3-1;b<S;b+=3){let L=b+0,z=b+1,I=b+2;p.push(L,z,z,I,I,L)}}else return;let _=new(ed(p)?Ur:Dr)(p,1);_.version=x;let g=o.get(d);g&&t.remove(g),o.set(d,_)}function u(d){let p=o.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&h(d)}else h(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function J1(e,t,n){let i;function s(p){i=p}let o,r;function a(p){o=p.type,r=p.bytesPerElement}function l(p,f){e.drawElements(i,f,o,p*r),n.update(f,i,1)}function h(p,f,m){m!==0&&(e.drawElementsInstanced(i,f,o,p*r,m),n.update(f,i,m))}function u(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,o,p,0,m);let _=0;for(let g=0;g<m;g++)_+=f[g];n.update(_,i,1)}function d(p,f,m,x){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let g=0;g<p.length;g++)h(p[g]/r,f[g],x[g]);else{_.multiDrawElementsInstancedWEBGL(i,f,0,o,p,0,x,0,m);let g=0;for(let M=0;M<m;M++)g+=f[M]*x[M];n.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function $1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=a*(o/3);break;case e.LINES:n.lines+=a*(o/2);break;case e.LINE_STRIP:n.lines+=a*(o-1);break;case e.LINE_LOOP:n.lines+=a*o;break;case e.POINTS:n.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Q1(e,t,n){let i=new WeakMap,s=new Le;function o(r,a,l){let h=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==d){let A=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",A)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,L=1;S>t.maxTextureSize&&(L=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let z=new Float32Array(S*L*4*d),I=new Ir(z,S,L,d);I.type=qn,I.needsUpdate=!0;let U=b*4;for(let T=0;T<d;T++){let D=_[T],O=g[T],q=M[T],K=S*L*4*T;for(let ot=0;ot<D.count;ot++){let tt=ot*U;f===!0&&(s.fromBufferAttribute(D,ot),z[K+tt+0]=s.x,z[K+tt+1]=s.y,z[K+tt+2]=s.z,z[K+tt+3]=0),m===!0&&(s.fromBufferAttribute(O,ot),z[K+tt+4]=s.x,z[K+tt+5]=s.y,z[K+tt+6]=s.z,z[K+tt+7]=0),x===!0&&(s.fromBufferAttribute(q,ot),z[K+tt+8]=s.x,z[K+tt+9]=s.y,z[K+tt+10]=s.z,z[K+tt+11]=q.itemSize===4?s.w:1)}}p={count:d,texture:I,size:new Gt(S,L)},i.set(a,p),a.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:o}}function j1(e,t,n,i){let s=new WeakMap;function o(l){let h=i.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function r(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:r}}var Gr=class extends pn{constructor(t,n,i,s,o,r,a,l,h,u=ks){if(u!==ks&&u!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ks&&(i=Ji),i===void 0&&u===Ds&&(i=Is),super(null,s,o,r,a,l,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},od=new pn,hu=new Gr(1,1),rd=new Ir,ad=new Zc,cd=new Fr,uu=[],du=[],pu=new Float32Array(16),fu=new Float32Array(9),mu=new Float32Array(4);function Bs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,o=uu[s];if(o===void 0&&(o=new Float32Array(s),uu[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=n,e[r].toArray(o,a)}return o}function qe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Xe(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ia(e,t){let n=du[t];n===void 0&&(n=new Int32Array(t),du[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qe(n,t))return;e.uniform2fv(this.addr,t),Xe(n,t)}}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(qe(n,t))return;e.uniform3fv(this.addr,t),Xe(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qe(n,t))return;e.uniform4fv(this.addr,t),Xe(n,t)}}function sg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Xe(n,t)}else{if(qe(n,i))return;mu.set(i),e.uniformMatrix2fv(this.addr,!1,mu),Xe(n,i)}}function og(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Xe(n,t)}else{if(qe(n,i))return;fu.set(i),e.uniformMatrix3fv(this.addr,!1,fu),Xe(n,i)}}function rg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Xe(n,t)}else{if(qe(n,i))return;pu.set(i),e.uniformMatrix4fv(this.addr,!1,pu),Xe(n,i)}}function ag(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qe(n,t))return;e.uniform2iv(this.addr,t),Xe(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(qe(n,t))return;e.uniform3iv(this.addr,t),Xe(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qe(n,t))return;e.uniform4iv(this.addr,t),Xe(n,t)}}function ug(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qe(n,t))return;e.uniform2uiv(this.addr,t),Xe(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(qe(n,t))return;e.uniform3uiv(this.addr,t),Xe(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qe(n,t))return;e.uniform4uiv(this.addr,t),Xe(n,t)}}function mg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let o;this.type===e.SAMPLER_2D_SHADOW?(hu.compareFunction=ju,o=hu):o=od,n.setTexture2D(t||o,s)}function gg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||ad,s)}function yg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||cd,s)}function _g(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||rd,s)}function xg(e){switch(e){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return og;case 35676:return rg;case 5124:case 35670:return ag;case 35667:case 35671:return cg;case 35668:case 35672:return lg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return pg;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return _g}}function vg(e,t){e.uniform1fv(this.addr,t)}function Mg(e,t){let n=Bs(t,this.size,2);e.uniform2fv(this.addr,n)}function bg(e,t){let n=Bs(t,this.size,3);e.uniform3fv(this.addr,n)}function Sg(e,t){let n=Bs(t,this.size,4);e.uniform4fv(this.addr,n)}function wg(e,t){let n=Bs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Tg(e,t){let n=Bs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Eg(e,t){let n=Bs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ag(e,t){e.uniform1iv(this.addr,t)}function kg(e,t){e.uniform2iv(this.addr,t)}function Rg(e,t){e.uniform3iv(this.addr,t)}function Cg(e,t){e.uniform4iv(this.addr,t)}function zg(e,t){e.uniform1uiv(this.addr,t)}function Lg(e,t){e.uniform2uiv(this.addr,t)}function Pg(e,t){e.uniform3uiv(this.addr,t)}function Ig(e,t){e.uniform4uiv(this.addr,t)}function Dg(e,t,n){let i=this.cache,s=t.length,o=ia(n,s);qe(i,o)||(e.uniform1iv(this.addr,o),Xe(i,o));for(let r=0;r!==s;++r)n.setTexture2D(t[r]||od,o[r])}function Ug(e,t,n){let i=this.cache,s=t.length,o=ia(n,s);qe(i,o)||(e.uniform1iv(this.addr,o),Xe(i,o));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||ad,o[r])}function Ng(e,t,n){let i=this.cache,s=t.length,o=ia(n,s);qe(i,o)||(e.uniform1iv(this.addr,o),Xe(i,o));for(let r=0;r!==s;++r)n.setTextureCube(t[r]||cd,o[r])}function Fg(e,t,n){let i=this.cache,s=t.length,o=ia(n,s);qe(i,o)||(e.uniform1iv(this.addr,o),Xe(i,o));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||rd,o[r])}function Og(e){switch(e){case 5126:return vg;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return kg;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return zg;case 36294:return Lg;case 36295:return Pg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}var $c=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=xg(n.type)}},Qc=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Og(n.type)}},jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(t,n[a.id],i)}}},nc=/(\w+)(\])?(\[|\.)?/g;function gu(e,t){e.seq.push(t),e.map[t.id]=t}function Bg(e,t,n){let i=e.name,s=i.length;for(nc.lastIndex=0;;){let o=nc.exec(i),r=nc.lastIndex,a=o[1],l=o[2]==="]",h=o[3];if(l&&(a=a|0),h===void 0||h==="["&&r+2===s){gu(n,h===void 0?new $c(a,e,t):new Qc(a,e,t));break}else{let d=n.map[a];d===void 0&&(d=new jc(a),gu(n,d)),n=d}}}var Cs=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=t.getActiveUniform(n,s),r=t.getUniformLocation(n,o.name);Bg(o,r,this)}}setValue(t,n,i,s){let o=this.map[n];o!==void 0&&o.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let o=0,r=n.length;o!==r;++o){let a=n[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,o=t.length;s!==o;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function yu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Vg=37297,Gg=0;function Hg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,n.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===t?">":" "} ${a}: ${n[r]}`)}return i.join(`
`)}var _u=new ee;function Wg(e){de._getMatrix(_u,de.workingColorSpace,e);let t=`mat3( ${_u.elements.map(n=>n.toFixed(4))} )`;switch(de.getTransfer(e)){case na:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function xu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let r=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+Hg(e.getShaderSource(t),r)}else return s}function qg(e,t){let n=Wg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Xg(e,t){let n;switch(t){case ep:n="Linear";break;case np:n="Reinhard";break;case ip:n="Cineon";break;case wl:n="ACESFilmic";break;case op:n="AgX";break;case rp:n="Neutral";break;case sp:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Sr=new F;function Yg(){de.getLuminanceCoefficients(Sr);let e=Sr.x.toFixed(4),t=Sr.y.toFixed(4),n=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function Kg(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Jg(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=e.getActiveAttrib(t,s),r=o.name,a=1;o.type===e.FLOAT_MAT2&&(a=2),o.type===e.FLOAT_MAT3&&(a=3),o.type===e.FLOAT_MAT4&&(a=4),n[r]={type:o.type,location:e.getAttribLocation(t,r),locationSize:a}}return n}function po(e){return e!==""}function vu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(e){return e.replace($g,jg)}var Qg=new Map;function jg(e,t){let n=se[t];if(n===void 0){let i=Qg.get(t);if(i!==void 0)n=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tl(n)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(e){return e.replace(ty,ey)}function ey(e,t,n,i){let s="";for(let o=parseInt(t);o<parseInt(n);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Su(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ny(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function iy(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ls:case Ps:t="ENVMAP_TYPE_CUBE";break;case ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sy(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function oy(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Bu:t="ENVMAP_BLENDING_MULTIPLY";break;case j0:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function ry(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function ay(e,t,n,i){let s=e.getContext(),o=n.defines,r=n.vertexShader,a=n.fragmentShader,l=ny(n),h=iy(n),u=sy(n),d=oy(n),p=ry(n),f=Zg(n),m=Kg(o),x=s.createProgram(),_,g,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(po).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(po).join(`
`),g.length>0&&(g+=`
`)):(_=[Su(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),g=[Su(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ti?"#define TONE_MAPPING":"",n.toneMapping!==Ti?se.tonemapping_pars_fragment:"",n.toneMapping!==Ti?Xg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,qg("linearToOutputTexel",n.outputColorSpace),Yg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(po).join(`
`)),r=tl(r),r=vu(r,n),r=Mu(r,n),a=tl(a),a=vu(a,n),a=Mu(a,n),r=bu(r),a=bu(a),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",n.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=M+_+r,S=M+g+a,L=yu(s,s.VERTEX_SHADER,b),z=yu(s,s.FRAGMENT_SHADER,S);s.attachShader(x,L),s.attachShader(x,z),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(D){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),q=s.getShaderInfoLog(L).trim(),K=s.getShaderInfoLog(z).trim(),ot=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ot=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,x,L,z);else{let lt=xu(s,L,"vertex"),Q=xu(s,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+lt+`
`+Q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(q===""||K==="")&&(tt=!1);tt&&(D.diagnostics={runnable:ot,programLog:O,vertexShader:{log:q,prefix:_},fragmentShader:{log:K,prefix:g}})}s.deleteShader(L),s.deleteShader(z),U=new Cs(s,x),A=Jg(s,x)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,Vg)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=z,this}var cy=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new nl(t),n.set(t,i)),i}},nl=class{constructor(t){this.id=cy++,this.code=t,this.usedTimes=0}};function ly(e,t,n,i,s,o,r){let a=new vo,l=new el,h=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return h.add(A),A===0?"uv":`uv${A}`}function _(A,T,D,O,q){let K=O.fog,ot=q.geometry,tt=A.isMeshStandardMaterial?O.environment:null,lt=(A.isMeshStandardMaterial?n:t).get(A.envMap||tt),Q=lt&&lt.mapping===ea?lt.image.height:null,J=m[A.type];A.precision!==null&&(f=s.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let rt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ht=rt!==void 0?rt.length:0,vt=0;ot.morphAttributes.position!==void 0&&(vt=1),ot.morphAttributes.normal!==void 0&&(vt=2),ot.morphAttributes.color!==void 0&&(vt=3);let Vt,$,gt,At;if(J){let ve=Hn[J];Vt=ve.vertexShader,$=ve.fragmentShader}else Vt=A.vertexShader,$=A.fragmentShader,l.update(A),gt=l.getVertexShaderID(A),At=l.getFragmentShaderID(A);let Mt=e.getRenderTarget(),Bt=e.state.buffers.depth.getReversed(),Xt=q.isInstancedMesh===!0,Kt=q.isBatchedMesh===!0,re=!!A.map,ne=!!A.matcap,Te=!!lt,W=!!A.aoMap,Mn=!!A.lightMap,ce=!!A.bumpMap,le=!!A.normalMap,qt=!!A.displacementMap,Re=!!A.emissiveMap,Ht=!!A.metalnessMap,P=!!A.roughnessMap,w=A.anisotropy>0,Z=A.clearcoat>0,dt=A.dispersion>0,ft=A.iridescence>0,ut=A.sheen>0,Ft=A.transmission>0,Et=w&&!!A.anisotropyMap,zt=Z&&!!A.clearcoatMap,ue=Z&&!!A.clearcoatNormalMap,_t=Z&&!!A.clearcoatRoughnessMap,Lt=ft&&!!A.iridescenceMap,Yt=ft&&!!A.iridescenceThicknessMap,Jt=ut&&!!A.sheenColorMap,Pt=ut&&!!A.sheenRoughnessMap,he=!!A.specularMap,ie=!!A.specularColorMap,Ee=!!A.specularIntensityMap,B=Ft&&!!A.transmissionMap,Tt=Ft&&!!A.thicknessMap,st=!!A.gradientMap,pt=!!A.alphaMap,Ct=A.alphaTest>0,kt=!!A.alphaHash,jt=!!A.extensions,Fe=Ti;A.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let tn={shaderID:J,shaderType:A.type,shaderName:A.name,vertexShader:Vt,fragmentShader:$,defines:A.defines,customVertexShaderID:gt,customFragmentShaderID:At,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Kt,batchingColor:Kt&&q._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&q.instanceColor!==null,instancingMorph:Xt&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Mt===null?e.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Os,alphaToCoverage:!!A.alphaToCoverage,map:re,matcap:ne,envMap:Te,envMapMode:Te&&lt.mapping,envMapCubeUVHeight:Q,aoMap:W,lightMap:Mn,bumpMap:ce,normalMap:le,displacementMap:p&&qt,emissiveMap:Re,normalMapObjectSpace:le&&A.normalMapType===up,normalMapTangentSpace:le&&A.normalMapType===Qu,metalnessMap:Ht,roughnessMap:P,anisotropy:w,anisotropyMap:Et,clearcoat:Z,clearcoatMap:zt,clearcoatNormalMap:ue,clearcoatRoughnessMap:_t,dispersion:dt,iridescence:ft,iridescenceMap:Lt,iridescenceThicknessMap:Yt,sheen:ut,sheenColorMap:Jt,sheenRoughnessMap:Pt,specularMap:he,specularColorMap:ie,specularIntensityMap:Ee,transmission:Ft,transmissionMap:B,thicknessMap:Tt,gradientMap:st,opaque:A.transparent===!1&&A.blending===As&&A.alphaToCoverage===!1,alphaMap:pt,alphaTest:Ct,alphaHash:kt,combine:A.combine,mapUv:re&&x(A.map.channel),aoMapUv:W&&x(A.aoMap.channel),lightMapUv:Mn&&x(A.lightMap.channel),bumpMapUv:ce&&x(A.bumpMap.channel),normalMapUv:le&&x(A.normalMap.channel),displacementMapUv:qt&&x(A.displacementMap.channel),emissiveMapUv:Re&&x(A.emissiveMap.channel),metalnessMapUv:Ht&&x(A.metalnessMap.channel),roughnessMapUv:P&&x(A.roughnessMap.channel),anisotropyMapUv:Et&&x(A.anisotropyMap.channel),clearcoatMapUv:zt&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(A.sheenRoughnessMap.channel),specularMapUv:he&&x(A.specularMap.channel),specularColorMapUv:ie&&x(A.specularColorMap.channel),specularIntensityMapUv:Ee&&x(A.specularIntensityMap.channel),transmissionMapUv:B&&x(A.transmissionMap.channel),thicknessMapUv:Tt&&x(A.thicknessMap.channel),alphaMapUv:pt&&x(A.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(le||w),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ot.attributes.uv&&(re||pt),fog:!!K,useFog:A.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Bt,skinning:q.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:vt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:re&&A.map.isVideoTexture===!0&&de.getTransfer(A.map.colorSpace)===Me,decodeVideoTextureEmissive:Re&&A.emissiveMap.isVideoTexture===!0&&de.getTransfer(A.emissiveMap.colorSpace)===Me,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===si,flipSided:A.side===dn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:jt&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&A.extensions.multiDraw===!0||Kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return tn.vertexUv1s=h.has(1),tn.vertexUv2s=h.has(2),tn.vertexUv3s=h.has(3),h.clear(),tn}function g(A){let T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(let D in A.defines)T.push(D),T.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(M(T,A),b(T,A),T.push(e.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function M(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function b(A,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),A.push(a.mask)}function S(A){let T=m[A.type],D;if(T){let O=Hn[T];D=Qp.clone(O.uniforms)}else D=A.uniforms;return D}function L(A,T){let D;for(let O=0,q=u.length;O<q;O++){let K=u[O];if(K.cacheKey===T){D=K,++D.usedTimes;break}}return D===void 0&&(D=new ay(e,T,A,o),u.push(D)),D}function z(A){if(--A.usedTimes===0){let T=u.indexOf(A);u[T]=u[u.length-1],u.pop(),A.destroy()}}function I(A){l.remove(A)}function U(){l.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:S,acquireProgram:L,releaseProgram:z,releaseShaderCache:I,programs:u,dispose:U}}function hy(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let a=e.get(r);return a===void 0&&(a={},e.set(r,a)),a}function i(r){e.delete(r)}function s(r,a,l){e.get(r)[a]=l}function o(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:o}}function uy(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function wu(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Tu(){let e=[],t=0,n=[],i=[],s=[];function o(){t=0,n.length=0,i.length=0,s.length=0}function r(d,p,f,m,x,_){let g=e[t];return g===void 0?(g={id:d.id,object:d,geometry:p,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:_},e[t]=g):(g.id=d.id,g.object=d,g.geometry=p,g.material=f,g.groupOrder=m,g.renderOrder=d.renderOrder,g.z=x,g.group=_),t++,g}function a(d,p,f,m,x,_){let g=r(d,p,f,m,x,_);f.transmission>0?i.push(g):f.transparent===!0?s.push(g):n.push(g)}function l(d,p,f,m,x,_){let g=r(d,p,f,m,x,_);f.transmission>0?i.unshift(g):f.transparent===!0?s.unshift(g):n.unshift(g)}function h(d,p){n.length>1&&n.sort(d||uy),i.length>1&&i.sort(p||wu),s.length>1&&s.sort(p||wu)}function u(){for(let d=t,p=e.length;d<p;d++){let f=e[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:o,push:a,unshift:l,finish:u,sort:h}}function dy(){let e=new WeakMap;function t(i,s){let o=e.get(i),r;return o===void 0?(r=new Tu,e.set(i,[r])):s>=o.length?(r=new Tu,o.push(r)):r=o[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function py(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new ae};break;case"SpotLight":n={position:new F,direction:new F,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new ae,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":n={color:new ae,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function fy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var my=0;function gy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function yy(e){let t=new py,n=fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new F);let s=new F,o=new Zt,r=new Zt;function a(h){let u=0,d=0,p=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let f=0,m=0,x=0,_=0,g=0,M=0,b=0,S=0,L=0,z=0,I=0;h.sort(gy);for(let A=0,T=h.length;A<T;A++){let D=h[A],O=D.color,q=D.intensity,K=D.distance,ot=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*q,d+=O.g*q,p+=O.b*q;else if(D.isLightProbe){for(let tt=0;tt<9;tt++)i.probe[tt].addScaledVector(D.sh.coefficients[tt],q);I++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let lt=D.shadow,Q=n.get(D);Q.shadowIntensity=lt.intensity,Q.shadowBias=lt.bias,Q.shadowNormalBias=lt.normalBias,Q.shadowRadius=lt.radius,Q.shadowMapSize=lt.mapSize,i.directionalShadow[f]=Q,i.directionalShadowMap[f]=ot,i.directionalShadowMatrix[f]=D.shadow.matrix,M++}i.directional[f]=tt,f++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(O).multiplyScalar(q),tt.distance=K,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,i.spot[x]=tt;let lt=D.shadow;if(D.map&&(i.spotLightMap[L]=D.map,L++,lt.updateMatrices(D),D.castShadow&&z++),i.spotLightMatrix[x]=lt.matrix,D.castShadow){let Q=n.get(D);Q.shadowIntensity=lt.intensity,Q.shadowBias=lt.bias,Q.shadowNormalBias=lt.normalBias,Q.shadowRadius=lt.radius,Q.shadowMapSize=lt.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=ot,S++}x++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(O).multiplyScalar(q),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),i.rectArea[_]=tt,_++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let lt=D.shadow,Q=n.get(D);Q.shadowIntensity=lt.intensity,Q.shadowBias=lt.bias,Q.shadowNormalBias=lt.normalBias,Q.shadowRadius=lt.radius,Q.shadowMapSize=lt.mapSize,Q.shadowCameraNear=lt.camera.near,Q.shadowCameraFar=lt.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=ot,i.pointShadowMatrix[m]=D.shadow.matrix,b++}i.point[m]=tt,m++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(q),tt.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[g]=tt,g++}}_>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let U=i.hash;(U.directionalLength!==f||U.pointLength!==m||U.spotLength!==x||U.rectAreaLength!==_||U.hemiLength!==g||U.numDirectionalShadows!==M||U.numPointShadows!==b||U.numSpotShadows!==S||U.numSpotMaps!==L||U.numLightProbes!==I)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=_,i.point.length=m,i.hemi.length=g,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+L-z,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=I,U.directionalLength=f,U.pointLength=m,U.spotLength=x,U.rectAreaLength=_,U.hemiLength=g,U.numDirectionalShadows=M,U.numPointShadows=b,U.numSpotShadows=S,U.numSpotMaps=L,U.numLightProbes=I,i.version=my++)}function l(h,u){let d=0,p=0,f=0,m=0,x=0,_=u.matrixWorldInverse;for(let g=0,M=h.length;g<M;g++){let b=h[g];if(b.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(_),d++}else if(b.isSpotLight){let S=i.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(_),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(_),f++}else if(b.isRectAreaLight){let S=i.rectArea[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(_),r.identity(),o.copy(b.matrixWorld),o.premultiply(_),r.extractRotation(o),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),m++}else if(b.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(_),p++}else if(b.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(_),x++}}}return{setup:a,setupView:l,state:i}}function Eu(e){let t=new yy(e),n=[],i=[];function s(u){h.camera=u,n.length=0,i.length=0}function o(u){n.push(u)}function r(u){i.push(u)}function a(){t.setup(n)}function l(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function _y(e){let t=new WeakMap;function n(s,o=0){let r=t.get(s),a;return r===void 0?(a=new Eu(e),t.set(s,[a])):o>=r.length?(a=new Eu(e),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var il=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`;function My(e,t,n){let i=new Mo,s=new Gt,o=new Gt,r=new Le,a=new il({depthPacking:hp}),l=new sl,h={},u=n.maxTextureSize,d={[Ei]:dn,[dn]:Ei,[si]:si},p=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:xy,fragmentShader:vy}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new fn;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(m,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let g=this.type;this.render=function(z,I,U){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||z.length===0)return;let A=e.getRenderTarget(),T=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),O=e.state;O.setBlending(wi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let q=g!==ii&&this.type===ii,K=g===ii&&this.type!==ii;for(let ot=0,tt=z.length;ot<tt;ot++){let lt=z[ot],Q=lt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let J=Q.getFrameExtents();if(s.multiply(J),o.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/J.x),s.x=o.x*J.x,Q.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/J.y),s.y=o.y*J.y,Q.mapSize.y=o.y)),Q.map===null||q===!0||K===!0){let ht=this.type!==ii?{minFilter:vn,magFilter:vn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new li(s.x,s.y,ht),Q.map.texture.name=lt.name+".shadowMap",Q.camera.updateProjectionMatrix()}e.setRenderTarget(Q.map),e.clear();let rt=Q.getViewportCount();for(let ht=0;ht<rt;ht++){let vt=Q.getViewport(ht);r.set(o.x*vt.x,o.y*vt.y,o.x*vt.z,o.y*vt.w),O.viewport(r),Q.updateMatrices(lt,ht),i=Q.getFrustum(),S(I,U,Q.camera,lt,this.type)}Q.isPointLightShadow!==!0&&this.type===ii&&M(Q,U),Q.needsUpdate=!1}g=this.type,_.needsUpdate=!1,e.setRenderTarget(A,T,D)};function M(z,I){let U=t.update(x);p.defines.VSM_SAMPLES!==z.blurSamples&&(p.defines.VSM_SAMPLES=z.blurSamples,f.defines.VSM_SAMPLES=z.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new li(s.x,s.y)),p.uniforms.shadow_pass.value=z.map.texture,p.uniforms.resolution.value=z.mapSize,p.uniforms.radius.value=z.radius,e.setRenderTarget(z.mapPass),e.clear(),e.renderBufferDirect(I,null,U,p,x,null),f.uniforms.shadow_pass.value=z.mapPass.texture,f.uniforms.resolution.value=z.mapSize,f.uniforms.radius.value=z.radius,e.setRenderTarget(z.map),e.clear(),e.renderBufferDirect(I,null,U,f,x,null)}function b(z,I,U,A){let T=null,D=U.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(D!==void 0)T=D;else if(T=U.isPointLight===!0?l:a,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let O=T.uuid,q=I.uuid,K=h[O];K===void 0&&(K={},h[O]=K);let ot=K[q];ot===void 0&&(ot=T.clone(),K[q]=ot,I.addEventListener("dispose",L)),T=ot}if(T.visible=I.visible,T.wireframe=I.wireframe,A===ii?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:d[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=e.properties.get(T);O.light=U}return T}function S(z,I,U,A,T){if(z.visible===!1)return;if(z.layers.test(I.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&T===ii)&&(!z.frustumCulled||i.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,z.matrixWorld);let q=t.update(z),K=z.material;if(Array.isArray(K)){let ot=q.groups;for(let tt=0,lt=ot.length;tt<lt;tt++){let Q=ot[tt],J=K[Q.materialIndex];if(J&&J.visible){let rt=b(z,J,A,T);z.onBeforeShadow(e,z,I,U,q,rt,Q),e.renderBufferDirect(U,null,q,rt,z,Q),z.onAfterShadow(e,z,I,U,q,rt,Q)}}}else if(K.visible){let ot=b(z,K,A,T);z.onBeforeShadow(e,z,I,U,q,ot,null),e.renderBufferDirect(U,null,q,ot,z,null),z.onAfterShadow(e,z,I,U,q,ot,null)}}let O=z.children;for(let q=0,K=O.length;q<K;q++)S(O[q],I,U,A,T)}function L(z){z.target.removeEventListener("dispose",L);for(let U in h){let A=h[U],T=z.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}var by={[cc]:lc,[hc]:pc,[uc]:fc,[zs]:dc,[lc]:cc,[pc]:hc,[fc]:uc,[dc]:zs};function Sy(e,t){function n(){let B=!1,Tt=new Le,st=null,pt=new Le(0,0,0,0);return{setMask:function(Ct){st!==Ct&&!B&&(e.colorMask(Ct,Ct,Ct,Ct),st=Ct)},setLocked:function(Ct){B=Ct},setClear:function(Ct,kt,jt,Fe,tn){tn===!0&&(Ct*=Fe,kt*=Fe,jt*=Fe),Tt.set(Ct,kt,jt,Fe),pt.equals(Tt)===!1&&(e.clearColor(Ct,kt,jt,Fe),pt.copy(Tt))},reset:function(){B=!1,st=null,pt.set(-1,0,0,0)}}}function i(){let B=!1,Tt=!1,st=null,pt=null,Ct=null;return{setReversed:function(kt){if(Tt!==kt){let jt=t.get("EXT_clip_control");Tt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);let Fe=Ct;Ct=null,this.setClear(Fe)}Tt=kt},getReversed:function(){return Tt},setTest:function(kt){kt?Mt(e.DEPTH_TEST):Bt(e.DEPTH_TEST)},setMask:function(kt){st!==kt&&!B&&(e.depthMask(kt),st=kt)},setFunc:function(kt){if(Tt&&(kt=by[kt]),pt!==kt){switch(kt){case cc:e.depthFunc(e.NEVER);break;case lc:e.depthFunc(e.ALWAYS);break;case hc:e.depthFunc(e.LESS);break;case zs:e.depthFunc(e.LEQUAL);break;case uc:e.depthFunc(e.EQUAL);break;case dc:e.depthFunc(e.GEQUAL);break;case pc:e.depthFunc(e.GREATER);break;case fc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}pt=kt}},setLocked:function(kt){B=kt},setClear:function(kt){Ct!==kt&&(Tt&&(kt=1-kt),e.clearDepth(kt),Ct=kt)},reset:function(){B=!1,st=null,pt=null,Ct=null,Tt=!1}}}function s(){let B=!1,Tt=null,st=null,pt=null,Ct=null,kt=null,jt=null,Fe=null,tn=null;return{setTest:function(ve){B||(ve?Mt(e.STENCIL_TEST):Bt(e.STENCIL_TEST))},setMask:function(ve){Tt!==ve&&!B&&(e.stencilMask(ve),Tt=ve)},setFunc:function(ve,kn,Jn){(st!==ve||pt!==kn||Ct!==Jn)&&(e.stencilFunc(ve,kn,Jn),st=ve,pt=kn,Ct=Jn)},setOp:function(ve,kn,Jn){(kt!==ve||jt!==kn||Fe!==Jn)&&(e.stencilOp(ve,kn,Jn),kt=ve,jt=kn,Fe=Jn)},setLocked:function(ve){B=ve},setClear:function(ve){tn!==ve&&(e.clearStencil(ve),tn=ve)},reset:function(){B=!1,Tt=null,st=null,pt=null,Ct=null,kt=null,jt=null,Fe=null,tn=null}}}let o=new n,r=new i,a=new s,l=new WeakMap,h=new WeakMap,u={},d={},p=new WeakMap,f=[],m=null,x=!1,_=null,g=null,M=null,b=null,S=null,L=null,z=null,I=new ae(0,0,0),U=0,A=!1,T=null,D=null,O=null,q=null,K=null,ot=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,lt=0,Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),tt=lt>=1):Q.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),tt=lt>=2);let J=null,rt={},ht=e.getParameter(e.SCISSOR_BOX),vt=e.getParameter(e.VIEWPORT),Vt=new Le().fromArray(ht),$=new Le().fromArray(vt);function gt(B,Tt,st,pt){let Ct=new Uint8Array(4),kt=e.createTexture();e.bindTexture(B,kt),e.texParameteri(B,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(B,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let jt=0;jt<st;jt++)B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?e.texImage3D(Tt,0,e.RGBA,1,1,pt,0,e.RGBA,e.UNSIGNED_BYTE,Ct):e.texImage2D(Tt+jt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ct);return kt}let At={};At[e.TEXTURE_2D]=gt(e.TEXTURE_2D,e.TEXTURE_2D,1),At[e.TEXTURE_CUBE_MAP]=gt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[e.TEXTURE_2D_ARRAY]=gt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),At[e.TEXTURE_3D]=gt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Mt(e.DEPTH_TEST),r.setFunc(zs),ce(!1),le(Eh),Mt(e.CULL_FACE),W(wi);function Mt(B){u[B]!==!0&&(e.enable(B),u[B]=!0)}function Bt(B){u[B]!==!1&&(e.disable(B),u[B]=!1)}function Xt(B,Tt){return d[B]!==Tt?(e.bindFramebuffer(B,Tt),d[B]=Tt,B===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=Tt),B===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Kt(B,Tt){let st=f,pt=!1;if(B){st=p.get(Tt),st===void 0&&(st=[],p.set(Tt,st));let Ct=B.textures;if(st.length!==Ct.length||st[0]!==e.COLOR_ATTACHMENT0){for(let kt=0,jt=Ct.length;kt<jt;kt++)st[kt]=e.COLOR_ATTACHMENT0+kt;st.length=Ct.length,pt=!0}}else st[0]!==e.BACK&&(st[0]=e.BACK,pt=!0);pt&&e.drawBuffers(st)}function re(B){return m!==B?(e.useProgram(B),m=B,!0):!1}let ne={[qi]:e.FUNC_ADD,[U0]:e.FUNC_SUBTRACT,[N0]:e.FUNC_REVERSE_SUBTRACT};ne[F0]=e.MIN,ne[O0]=e.MAX;let Te={[B0]:e.ZERO,[V0]:e.ONE,[G0]:e.SRC_COLOR,[rc]:e.SRC_ALPHA,[Z0]:e.SRC_ALPHA_SATURATE,[X0]:e.DST_COLOR,[W0]:e.DST_ALPHA,[H0]:e.ONE_MINUS_SRC_COLOR,[ac]:e.ONE_MINUS_SRC_ALPHA,[Y0]:e.ONE_MINUS_DST_COLOR,[q0]:e.ONE_MINUS_DST_ALPHA,[K0]:e.CONSTANT_COLOR,[J0]:e.ONE_MINUS_CONSTANT_COLOR,[$0]:e.CONSTANT_ALPHA,[Q0]:e.ONE_MINUS_CONSTANT_ALPHA};function W(B,Tt,st,pt,Ct,kt,jt,Fe,tn,ve){if(B===wi){x===!0&&(Bt(e.BLEND),x=!1);return}if(x===!1&&(Mt(e.BLEND),x=!0),B!==D0){if(B!==_||ve!==A){if((g!==qi||S!==qi)&&(e.blendEquation(e.FUNC_ADD),g=qi,S=qi),ve)switch(B){case As:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ah:e.blendFunc(e.ONE,e.ONE);break;case kh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rh:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case As:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ah:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case kh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Rh:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,b=null,L=null,z=null,I.set(0,0,0),U=0,_=B,A=ve}return}Ct=Ct||Tt,kt=kt||st,jt=jt||pt,(Tt!==g||Ct!==S)&&(e.blendEquationSeparate(ne[Tt],ne[Ct]),g=Tt,S=Ct),(st!==M||pt!==b||kt!==L||jt!==z)&&(e.blendFuncSeparate(Te[st],Te[pt],Te[kt],Te[jt]),M=st,b=pt,L=kt,z=jt),(Fe.equals(I)===!1||tn!==U)&&(e.blendColor(Fe.r,Fe.g,Fe.b,tn),I.copy(Fe),U=tn),_=B,A=!1}function Mn(B,Tt){B.side===si?Bt(e.CULL_FACE):Mt(e.CULL_FACE);let st=B.side===dn;Tt&&(st=!st),ce(st),B.blending===As&&B.transparent===!1?W(wi):W(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);let pt=B.stencilWrite;a.setTest(pt),pt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Re(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Mt(e.SAMPLE_ALPHA_TO_COVERAGE):Bt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ce(B){T!==B&&(B?e.frontFace(e.CW):e.frontFace(e.CCW),T=B)}function le(B){B!==P0?(Mt(e.CULL_FACE),B!==D&&(B===Eh?e.cullFace(e.BACK):B===I0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Bt(e.CULL_FACE),D=B}function qt(B){B!==O&&(tt&&e.lineWidth(B),O=B)}function Re(B,Tt,st){B?(Mt(e.POLYGON_OFFSET_FILL),(q!==Tt||K!==st)&&(e.polygonOffset(Tt,st),q=Tt,K=st)):Bt(e.POLYGON_OFFSET_FILL)}function Ht(B){B?Mt(e.SCISSOR_TEST):Bt(e.SCISSOR_TEST)}function P(B){B===void 0&&(B=e.TEXTURE0+ot-1),J!==B&&(e.activeTexture(B),J=B)}function w(B,Tt,st){st===void 0&&(J===null?st=e.TEXTURE0+ot-1:st=J);let pt=rt[st];pt===void 0&&(pt={type:void 0,texture:void 0},rt[st]=pt),(pt.type!==B||pt.texture!==Tt)&&(J!==st&&(e.activeTexture(st),J=st),e.bindTexture(B,Tt||At[B]),pt.type=B,pt.texture=Tt)}function Z(){let B=rt[J];B!==void 0&&B.type!==void 0&&(e.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function dt(){try{e.compressedTexImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{e.compressedTexImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{e.texSubImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ft(){try{e.texSubImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Et(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{e.texStorage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _t(){try{e.texStorage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Lt(){try{e.texImage2D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Yt(){try{e.texImage3D.apply(e,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(B){Vt.equals(B)===!1&&(e.scissor(B.x,B.y,B.z,B.w),Vt.copy(B))}function Pt(B){$.equals(B)===!1&&(e.viewport(B.x,B.y,B.z,B.w),$.copy(B))}function he(B,Tt){let st=h.get(Tt);st===void 0&&(st=new WeakMap,h.set(Tt,st));let pt=st.get(B);pt===void 0&&(pt=e.getUniformBlockIndex(Tt,B.name),st.set(B,pt))}function ie(B,Tt){let pt=h.get(Tt).get(B);l.get(Tt)!==pt&&(e.uniformBlockBinding(Tt,pt,B.__bindingPointIndex),l.set(Tt,pt))}function Ee(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},J=null,rt={},d={},p=new WeakMap,f=[],m=null,x=!1,_=null,g=null,M=null,b=null,S=null,L=null,z=null,I=new ae(0,0,0),U=0,A=!1,T=null,D=null,O=null,q=null,K=null,Vt.set(0,0,e.canvas.width,e.canvas.height),$.set(0,0,e.canvas.width,e.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Mt,disable:Bt,bindFramebuffer:Xt,drawBuffers:Kt,useProgram:re,setBlending:W,setMaterial:Mn,setFlipSided:ce,setCullFace:le,setLineWidth:qt,setPolygonOffset:Re,setScissorTest:Ht,activeTexture:P,bindTexture:w,unbindTexture:Z,compressedTexImage2D:dt,compressedTexImage3D:ft,texImage2D:Lt,texImage3D:Yt,updateUBOMapping:he,uniformBlockBinding:ie,texStorage2D:ue,texStorage3D:_t,texSubImage2D:ut,texSubImage3D:Ft,compressedTexSubImage2D:Et,compressedTexSubImage3D:zt,scissor:Jt,viewport:Pt,reset:Ee}}function Au(e,t,n,i){let s=wy(i);switch(n){case qu:return e*t;case Yu:return e*t;case Zu:return e*t*2;case Ku:return e*t/s.components*s.byteLength;case kl:return e*t/s.components*s.byteLength;case Ju:return e*t*2/s.components*s.byteLength;case Rl:return e*t*2/s.components*s.byteLength;case Xu:return e*t*3/s.components*s.byteLength;case wn:return e*t*4/s.components*s.byteLength;case Cl:return e*t*4/s.components*s.byteLength;case Er:case Ar:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case kr:case Rr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vc:case bc:return Math.max(e,16)*Math.max(t,8)/4;case xc:case Mc:return Math.max(e,8)*Math.max(t,8)/2;case Sc:case wc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Cr:case Bc:case Vc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case $u:case Gc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Hc:case Wc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function wy(e){switch(e){case ai:case Gu:return{byteLength:1,components:1};case yo:case Hu:case ko:return{byteLength:2,components:1};case El:case Al:return{byteLength:2,components:4};case Ji:case Tl:case qn:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function Ty(e,t,n,i,s,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,u=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return f?new OffscreenCanvas(P,w):xo("canvas")}function x(P,w,Z){let dt=1,ft=Ht(P);if((ft.width>Z||ft.height>Z)&&(dt=Z/Math.max(ft.width,ft.height)),dt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ut=Math.floor(dt*ft.width),Ft=Math.floor(dt*ft.height);d===void 0&&(d=m(ut,Ft));let Et=w?m(ut,Ft):d;return Et.width=ut,Et.height=Ft,Et.getContext("2d").drawImage(P,0,0,ut,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ut+"x"+Ft+")."),Et}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function _(P){return P.generateMipmaps}function g(P){e.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?e.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(P,w,Z,dt,ft=!1){if(P!==null){if(e[P]!==void 0)return e[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ut=w;if(w===e.RED&&(Z===e.FLOAT&&(ut=e.R32F),Z===e.HALF_FLOAT&&(ut=e.R16F),Z===e.UNSIGNED_BYTE&&(ut=e.R8)),w===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(ut=e.R8UI),Z===e.UNSIGNED_SHORT&&(ut=e.R16UI),Z===e.UNSIGNED_INT&&(ut=e.R32UI),Z===e.BYTE&&(ut=e.R8I),Z===e.SHORT&&(ut=e.R16I),Z===e.INT&&(ut=e.R32I)),w===e.RG&&(Z===e.FLOAT&&(ut=e.RG32F),Z===e.HALF_FLOAT&&(ut=e.RG16F),Z===e.UNSIGNED_BYTE&&(ut=e.RG8)),w===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(ut=e.RG8UI),Z===e.UNSIGNED_SHORT&&(ut=e.RG16UI),Z===e.UNSIGNED_INT&&(ut=e.RG32UI),Z===e.BYTE&&(ut=e.RG8I),Z===e.SHORT&&(ut=e.RG16I),Z===e.INT&&(ut=e.RG32I)),w===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(ut=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(ut=e.RGB16UI),Z===e.UNSIGNED_INT&&(ut=e.RGB32UI),Z===e.BYTE&&(ut=e.RGB8I),Z===e.SHORT&&(ut=e.RGB16I),Z===e.INT&&(ut=e.RGB32I)),w===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(ut=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(ut=e.RGBA16UI),Z===e.UNSIGNED_INT&&(ut=e.RGBA32UI),Z===e.BYTE&&(ut=e.RGBA8I),Z===e.SHORT&&(ut=e.RGBA16I),Z===e.INT&&(ut=e.RGBA32I)),w===e.RGB&&Z===e.UNSIGNED_INT_5_9_9_9_REV&&(ut=e.RGB9_E5),w===e.RGBA){let Ft=ft?na:de.getTransfer(dt);Z===e.FLOAT&&(ut=e.RGBA32F),Z===e.HALF_FLOAT&&(ut=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(ut=Ft===Me?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT_4_4_4_4&&(ut=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(ut=e.RGB5_A1)}return(ut===e.R16F||ut===e.R32F||ut===e.RG16F||ut===e.RG32F||ut===e.RGBA16F||ut===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function S(P,w){let Z;return P?w===null||w===Ji||w===Is?Z=e.DEPTH24_STENCIL8:w===qn?Z=e.DEPTH32F_STENCIL8:w===yo&&(Z=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ji||w===Is?Z=e.DEPTH_COMPONENT24:w===qn?Z=e.DEPTH_COMPONENT32F:w===yo&&(Z=e.DEPTH_COMPONENT16),Z}function L(P,w){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function z(P){let w=P.target;w.removeEventListener("dispose",z),U(w),w.isVideoTexture&&u.delete(w)}function I(P){let w=P.target;w.removeEventListener("dispose",I),T(w)}function U(P){let w=i.get(P);if(w.__webglInit===void 0)return;let Z=P.source,dt=p.get(Z);if(dt){let ft=dt[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&A(P),Object.keys(dt).length===0&&p.delete(Z)}i.remove(P)}function A(P){let w=i.get(P);e.deleteTexture(w.__webglTexture);let Z=P.source,dt=p.get(Z);delete dt[w.__cacheKey],r.memory.textures--}function T(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(w.__webglFramebuffer[dt]))for(let ft=0;ft<w.__webglFramebuffer[dt].length;ft++)e.deleteFramebuffer(w.__webglFramebuffer[dt][ft]);else e.deleteFramebuffer(w.__webglFramebuffer[dt]);w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer[dt])}else{if(Array.isArray(w.__webglFramebuffer))for(let dt=0;dt<w.__webglFramebuffer.length;dt++)e.deleteFramebuffer(w.__webglFramebuffer[dt]);else e.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&e.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&e.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let dt=0;dt<w.__webglColorRenderbuffer.length;dt++)w.__webglColorRenderbuffer[dt]&&e.deleteRenderbuffer(w.__webglColorRenderbuffer[dt]);w.__webglDepthRenderbuffer&&e.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Z=P.textures;for(let dt=0,ft=Z.length;dt<ft;dt++){let ut=i.get(Z[dt]);ut.__webglTexture&&(e.deleteTexture(ut.__webglTexture),r.memory.textures--),i.remove(Z[dt])}i.remove(P)}let D=0;function O(){D=0}function q(){let P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function K(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ot(P,w){let Z=i.get(P);if(P.isVideoTexture&&qt(P),P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){let dt=P.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Z,P,w);return}}n.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+w)}function tt(P,w){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){$(Z,P,w);return}n.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+w)}function lt(P,w){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){$(Z,P,w);return}n.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+w)}function Q(P,w){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){gt(Z,P,w);return}n.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+w)}let J={[yc]:e.REPEAT,[Zi]:e.CLAMP_TO_EDGE,[_c]:e.MIRRORED_REPEAT},rt={[vn]:e.NEAREST,[cp]:e.NEAREST_MIPMAP_NEAREST,[ir]:e.NEAREST_MIPMAP_LINEAR,[Wn]:e.LINEAR,[Ra]:e.LINEAR_MIPMAP_NEAREST,[Ki]:e.LINEAR_MIPMAP_LINEAR},ht={[dp]:e.NEVER,[_p]:e.ALWAYS,[pp]:e.LESS,[ju]:e.LEQUAL,[fp]:e.EQUAL,[yp]:e.GEQUAL,[mp]:e.GREATER,[gp]:e.NOTEQUAL};function vt(P,w){if(w.type===qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Wn||w.magFilter===Ra||w.magFilter===ir||w.magFilter===Ki||w.minFilter===Wn||w.minFilter===Ra||w.minFilter===ir||w.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(P,e.TEXTURE_WRAP_S,J[w.wrapS]),e.texParameteri(P,e.TEXTURE_WRAP_T,J[w.wrapT]),(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)&&e.texParameteri(P,e.TEXTURE_WRAP_R,J[w.wrapR]),e.texParameteri(P,e.TEXTURE_MAG_FILTER,rt[w.magFilter]),e.texParameteri(P,e.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(e.texParameteri(P,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(P,e.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==ir&&w.minFilter!==Ki||w.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Vt(P,w){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",z));let dt=w.source,ft=p.get(dt);ft===void 0&&(ft={},p.set(dt,ft));let ut=K(w);if(ut!==P.__cacheKey){ft[ut]===void 0&&(ft[ut]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ft[ut].usedTimes++;let Ft=ft[P.__cacheKey];Ft!==void 0&&(ft[P.__cacheKey].usedTimes--,Ft.usedTimes===0&&A(w)),P.__cacheKey=ut,P.__webglTexture=ft[ut].texture}return Z}function $(P,w,Z){let dt=e.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(dt=e.TEXTURE_2D_ARRAY),w.isData3DTexture&&(dt=e.TEXTURE_3D);let ft=Vt(P,w),ut=w.source;n.bindTexture(dt,P.__webglTexture,e.TEXTURE0+Z);let Ft=i.get(ut);if(ut.version!==Ft.__version||ft===!0){n.activeTexture(e.TEXTURE0+Z);let Et=de.getPrimaries(de.workingColorSpace),zt=w.colorSpace===Si?null:de.getPrimaries(w.colorSpace),ue=w.colorSpace===Si||Et===zt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let _t=x(w.image,!1,s.maxTextureSize);_t=Re(w,_t);let Lt=o.convert(w.format,w.colorSpace),Yt=o.convert(w.type),Jt=b(w.internalFormat,Lt,Yt,w.colorSpace,w.isVideoTexture);vt(dt,w);let Pt,he=w.mipmaps,ie=w.isVideoTexture!==!0,Ee=Ft.__version===void 0||ft===!0,B=ut.dataReady,Tt=L(w,_t);if(w.isDepthTexture)Jt=S(w.format===Ds,w.type),Ee&&(ie?n.texStorage2D(e.TEXTURE_2D,1,Jt,_t.width,_t.height):n.texImage2D(e.TEXTURE_2D,0,Jt,_t.width,_t.height,0,Lt,Yt,null));else if(w.isDataTexture)if(he.length>0){ie&&Ee&&n.texStorage2D(e.TEXTURE_2D,Tt,Jt,he[0].width,he[0].height);for(let st=0,pt=he.length;st<pt;st++)Pt=he[st],ie?B&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,Pt.width,Pt.height,Lt,Yt,Pt.data):n.texImage2D(e.TEXTURE_2D,st,Jt,Pt.width,Pt.height,0,Lt,Yt,Pt.data);w.generateMipmaps=!1}else ie?(Ee&&n.texStorage2D(e.TEXTURE_2D,Tt,Jt,_t.width,_t.height),B&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,_t.width,_t.height,Lt,Yt,_t.data)):n.texImage2D(e.TEXTURE_2D,0,Jt,_t.width,_t.height,0,Lt,Yt,_t.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ie&&Ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Tt,Jt,he[0].width,he[0].height,_t.depth);for(let st=0,pt=he.length;st<pt;st++)if(Pt=he[st],w.format!==wn)if(Lt!==null)if(ie){if(B)if(w.layerUpdates.size>0){let Ct=Au(Pt.width,Pt.height,w.format,w.type);for(let kt of w.layerUpdates){let jt=Pt.data.subarray(kt*Ct/Pt.data.BYTES_PER_ELEMENT,(kt+1)*Ct/Pt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,kt,Pt.width,Pt.height,1,Lt,jt)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,Pt.width,Pt.height,_t.depth,Lt,Pt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,st,Jt,Pt.width,Pt.height,_t.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?B&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,st,0,0,0,Pt.width,Pt.height,_t.depth,Lt,Yt,Pt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,st,Jt,Pt.width,Pt.height,_t.depth,0,Lt,Yt,Pt.data)}else{ie&&Ee&&n.texStorage2D(e.TEXTURE_2D,Tt,Jt,he[0].width,he[0].height);for(let st=0,pt=he.length;st<pt;st++)Pt=he[st],w.format!==wn?Lt!==null?ie?B&&n.compressedTexSubImage2D(e.TEXTURE_2D,st,0,0,Pt.width,Pt.height,Lt,Pt.data):n.compressedTexImage2D(e.TEXTURE_2D,st,Jt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?B&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,Pt.width,Pt.height,Lt,Yt,Pt.data):n.texImage2D(e.TEXTURE_2D,st,Jt,Pt.width,Pt.height,0,Lt,Yt,Pt.data)}else if(w.isDataArrayTexture)if(ie){if(Ee&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Tt,Jt,_t.width,_t.height,_t.depth),B)if(w.layerUpdates.size>0){let st=Au(_t.width,_t.height,w.format,w.type);for(let pt of w.layerUpdates){let Ct=_t.data.subarray(pt*st/_t.data.BYTES_PER_ELEMENT,(pt+1)*st/_t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,pt,_t.width,_t.height,1,Lt,Yt,Ct)}w.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Lt,Yt,_t.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Jt,_t.width,_t.height,_t.depth,0,Lt,Yt,_t.data);else if(w.isData3DTexture)ie?(Ee&&n.texStorage3D(e.TEXTURE_3D,Tt,Jt,_t.width,_t.height,_t.depth),B&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Lt,Yt,_t.data)):n.texImage3D(e.TEXTURE_3D,0,Jt,_t.width,_t.height,_t.depth,0,Lt,Yt,_t.data);else if(w.isFramebufferTexture){if(Ee)if(ie)n.texStorage2D(e.TEXTURE_2D,Tt,Jt,_t.width,_t.height);else{let st=_t.width,pt=_t.height;for(let Ct=0;Ct<Tt;Ct++)n.texImage2D(e.TEXTURE_2D,Ct,Jt,st,pt,0,Lt,Yt,null),st>>=1,pt>>=1}}else if(he.length>0){if(ie&&Ee){let st=Ht(he[0]);n.texStorage2D(e.TEXTURE_2D,Tt,Jt,st.width,st.height)}for(let st=0,pt=he.length;st<pt;st++)Pt=he[st],ie?B&&n.texSubImage2D(e.TEXTURE_2D,st,0,0,Lt,Yt,Pt):n.texImage2D(e.TEXTURE_2D,st,Jt,Lt,Yt,Pt);w.generateMipmaps=!1}else if(ie){if(Ee){let st=Ht(_t);n.texStorage2D(e.TEXTURE_2D,Tt,Jt,st.width,st.height)}B&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Lt,Yt,_t)}else n.texImage2D(e.TEXTURE_2D,0,Jt,Lt,Yt,_t);_(w)&&g(dt),Ft.__version=ut.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function gt(P,w,Z){if(w.image.length!==6)return;let dt=Vt(P,w),ft=w.source;n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+Z);let ut=i.get(ft);if(ft.version!==ut.__version||dt===!0){n.activeTexture(e.TEXTURE0+Z);let Ft=de.getPrimaries(de.workingColorSpace),Et=w.colorSpace===Si?null:de.getPrimaries(w.colorSpace),zt=w.colorSpace===Si||Ft===Et?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ue=w.isCompressedTexture||w.image[0].isCompressedTexture,_t=w.image[0]&&w.image[0].isDataTexture,Lt=[];for(let pt=0;pt<6;pt++)!ue&&!_t?Lt[pt]=x(w.image[pt],!0,s.maxCubemapSize):Lt[pt]=_t?w.image[pt].image:w.image[pt],Lt[pt]=Re(w,Lt[pt]);let Yt=Lt[0],Jt=o.convert(w.format,w.colorSpace),Pt=o.convert(w.type),he=b(w.internalFormat,Jt,Pt,w.colorSpace),ie=w.isVideoTexture!==!0,Ee=ut.__version===void 0||dt===!0,B=ft.dataReady,Tt=L(w,Yt);vt(e.TEXTURE_CUBE_MAP,w);let st;if(ue){ie&&Ee&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Tt,he,Yt.width,Yt.height);for(let pt=0;pt<6;pt++){st=Lt[pt].mipmaps;for(let Ct=0;Ct<st.length;Ct++){let kt=st[Ct];w.format!==wn?Jt!==null?ie?B&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,0,0,kt.width,kt.height,Jt,kt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,he,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,0,0,kt.width,kt.height,Jt,Pt,kt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct,he,kt.width,kt.height,0,Jt,Pt,kt.data)}}}else{if(st=w.mipmaps,ie&&Ee){st.length>0&&Tt++;let pt=Ht(Lt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Tt,he,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(_t){ie?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Lt[pt].width,Lt[pt].height,Jt,Pt,Lt[pt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,he,Lt[pt].width,Lt[pt].height,0,Jt,Pt,Lt[pt].data);for(let Ct=0;Ct<st.length;Ct++){let jt=st[Ct].image[pt].image;ie?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,0,0,jt.width,jt.height,Jt,Pt,jt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,he,jt.width,jt.height,0,Jt,Pt,jt.data)}}else{ie?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Jt,Pt,Lt[pt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,he,Jt,Pt,Lt[pt]);for(let Ct=0;Ct<st.length;Ct++){let kt=st[Ct];ie?B&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,0,0,Jt,Pt,kt.image[pt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ct+1,he,Jt,Pt,kt.image[pt])}}}_(w)&&g(e.TEXTURE_CUBE_MAP),ut.__version=ft.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function At(P,w,Z,dt,ft,ut){let Ft=o.convert(Z.format,Z.colorSpace),Et=o.convert(Z.type),zt=b(Z.internalFormat,Ft,Et,Z.colorSpace),ue=i.get(w),_t=i.get(Z);if(_t.__renderTarget=w,!ue.__hasExternalTextures){let Lt=Math.max(1,w.width>>ut),Yt=Math.max(1,w.height>>ut);ft===e.TEXTURE_3D||ft===e.TEXTURE_2D_ARRAY?n.texImage3D(ft,ut,zt,Lt,Yt,w.depth,0,Ft,Et,null):n.texImage2D(ft,ut,zt,Lt,Yt,0,Ft,Et,null)}n.bindFramebuffer(e.FRAMEBUFFER,P),le(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,dt,ft,_t.__webglTexture,0,ce(w)):(ft===e.TEXTURE_2D||ft>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,dt,ft,_t.__webglTexture,ut),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Mt(P,w,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,P),w.depthBuffer){let dt=w.depthTexture,ft=dt&&dt.isDepthTexture?dt.type:null,ut=S(w.stencilBuffer,ft),Ft=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Et=ce(w);le(w)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Et,ut,w.width,w.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,Et,ut,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,ut,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ft,e.RENDERBUFFER,P)}else{let dt=w.textures;for(let ft=0;ft<dt.length;ft++){let ut=dt[ft],Ft=o.convert(ut.format,ut.colorSpace),Et=o.convert(ut.type),zt=b(ut.internalFormat,Ft,Et,ut.colorSpace),ue=ce(w);Z&&le(w)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,zt,w.width,w.height):le(w)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue,zt,w.width,w.height):e.renderbufferStorage(e.RENDERBUFFER,zt,w.width,w.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Bt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=i.get(w.depthTexture);dt.__renderTarget=w,(!dt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ot(w.depthTexture,0);let ft=dt.__webglTexture,ut=ce(w);if(w.depthTexture.format===ks)le(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ft,0,ut):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ft,0);else if(w.depthTexture.format===Ds)le(w)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ft,0,ut):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Xt(P){let w=i.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let dt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),dt){let ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,dt.removeEventListener("dispose",ft)};dt.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=dt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Bt(w.__webglFramebuffer,P)}else if(Z){w.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer[dt]),w.__webglDepthbuffer[dt]===void 0)w.__webglDepthbuffer[dt]=e.createRenderbuffer(),Mt(w.__webglDepthbuffer[dt],P,!1);else{let ft=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=w.__webglDepthbuffer[dt];e.bindRenderbuffer(e.RENDERBUFFER,ut),e.framebufferRenderbuffer(e.FRAMEBUFFER,ft,e.RENDERBUFFER,ut)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=e.createRenderbuffer(),Mt(w.__webglDepthbuffer,P,!1);else{let dt=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ft),e.framebufferRenderbuffer(e.FRAMEBUFFER,dt,e.RENDERBUFFER,ft)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Kt(P,w,Z){let dt=i.get(P);w!==void 0&&At(dt.__webglFramebuffer,P,P.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&Xt(P)}function re(P){let w=P.texture,Z=i.get(P),dt=i.get(w);P.addEventListener("dispose",I);let ft=P.textures,ut=P.isWebGLCubeRenderTarget===!0,Ft=ft.length>1;if(Ft||(dt.__webglTexture===void 0&&(dt.__webglTexture=e.createTexture()),dt.__version=w.version,r.memory.textures++),ut){Z.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Et]=[];for(let zt=0;zt<w.mipmaps.length;zt++)Z.__webglFramebuffer[Et][zt]=e.createFramebuffer()}else Z.__webglFramebuffer[Et]=e.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Et=0;Et<w.mipmaps.length;Et++)Z.__webglFramebuffer[Et]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(Ft)for(let Et=0,zt=ft.length;Et<zt;Et++){let ue=i.get(ft[Et]);ue.__webglTexture===void 0&&(ue.__webglTexture=e.createTexture(),r.memory.textures++)}if(P.samples>0&&le(P)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Et=0;Et<ft.length;Et++){let zt=ft[Et];Z.__webglColorRenderbuffer[Et]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[Et]);let ue=o.convert(zt.format,zt.colorSpace),_t=o.convert(zt.type),Lt=b(zt.internalFormat,ue,_t,zt.colorSpace,P.isXRRenderTarget===!0),Yt=ce(P);e.renderbufferStorageMultisample(e.RENDERBUFFER,Yt,Lt,P.width,P.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,Z.__webglColorRenderbuffer[Et])}e.bindRenderbuffer(e.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),Mt(Z.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ut){n.bindTexture(e.TEXTURE_CUBE_MAP,dt.__webglTexture),vt(e.TEXTURE_CUBE_MAP,w);for(let Et=0;Et<6;Et++)if(w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)At(Z.__webglFramebuffer[Et][zt],P,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,zt);else At(Z.__webglFramebuffer[Et],P,w,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);_(w)&&g(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ft){for(let Et=0,zt=ft.length;Et<zt;Et++){let ue=ft[Et],_t=i.get(ue);n.bindTexture(e.TEXTURE_2D,_t.__webglTexture),vt(e.TEXTURE_2D,ue),At(Z.__webglFramebuffer,P,ue,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,0),_(ue)&&g(e.TEXTURE_2D)}n.unbindTexture()}else{let Et=e.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Et,dt.__webglTexture),vt(Et,w),w.mipmaps&&w.mipmaps.length>0)for(let zt=0;zt<w.mipmaps.length;zt++)At(Z.__webglFramebuffer[zt],P,w,e.COLOR_ATTACHMENT0,Et,zt);else At(Z.__webglFramebuffer,P,w,e.COLOR_ATTACHMENT0,Et,0);_(w)&&g(Et),n.unbindTexture()}P.depthBuffer&&Xt(P)}function ne(P){let w=P.textures;for(let Z=0,dt=w.length;Z<dt;Z++){let ft=w[Z];if(_(ft)){let ut=M(P),Ft=i.get(ft).__webglTexture;n.bindTexture(ut,Ft),g(ut),n.unbindTexture()}}}let Te=[],W=[];function Mn(P){if(P.samples>0){if(le(P)===!1){let w=P.textures,Z=P.width,dt=P.height,ft=e.COLOR_BUFFER_BIT,ut=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ft=i.get(P),Et=w.length>1;if(Et)for(let zt=0;zt<w.length;zt++)n.bindFramebuffer(e.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+zt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ft.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+zt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let zt=0;zt<w.length;zt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=e.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=e.STENCIL_BUFFER_BIT)),Et){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ft.__webglColorRenderbuffer[zt]);let ue=i.get(w[zt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ue,0)}e.blitFramebuffer(0,0,Z,dt,0,0,Z,dt,ft,e.NEAREST),l===!0&&(Te.length=0,W.length=0,Te.push(e.COLOR_ATTACHMENT0+zt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Te.push(ut),W.push(ut),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,W)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Et)for(let zt=0;zt<w.length;zt++){n.bindFramebuffer(e.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+zt,e.RENDERBUFFER,Ft.__webglColorRenderbuffer[zt]);let ue=i.get(w[zt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ft.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+zt,e.TEXTURE_2D,ue,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[w])}}}function ce(P){return Math.min(s.maxSamples,P.samples)}function le(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qt(P){let w=r.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Re(P,w){let Z=P.colorSpace,dt=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==Os&&Z!==Si&&(de.getTransfer(Z)===Me?(dt!==wn||ft!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function Ht(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=O,this.setTexture2D=ot,this.setTexture2DArray=tt,this.setTexture3D=lt,this.setTextureCube=Q,this.rebindTextures=Kt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Mn,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=le}function Ey(e,t){function n(i,s=Si){let o,r=de.getTransfer(s);if(i===ai)return e.UNSIGNED_BYTE;if(i===El)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Wu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Gu)return e.BYTE;if(i===Hu)return e.SHORT;if(i===yo)return e.UNSIGNED_SHORT;if(i===Tl)return e.INT;if(i===Ji)return e.UNSIGNED_INT;if(i===qn)return e.FLOAT;if(i===ko)return e.HALF_FLOAT;if(i===qu)return e.ALPHA;if(i===Xu)return e.RGB;if(i===wn)return e.RGBA;if(i===Yu)return e.LUMINANCE;if(i===Zu)return e.LUMINANCE_ALPHA;if(i===ks)return e.DEPTH_COMPONENT;if(i===Ds)return e.DEPTH_STENCIL;if(i===Ku)return e.RED;if(i===kl)return e.RED_INTEGER;if(i===Ju)return e.RG;if(i===Rl)return e.RG_INTEGER;if(i===Cl)return e.RGBA_INTEGER;if(i===Er||i===Ar||i===kr||i===Rr)if(r===Me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Er)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ar)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Er)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ar)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===vc||i===Mc||i===bc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===xc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===wc||i===Tc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Sc||i===wc)return r===Me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Tc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ec||i===Ac||i===kc||i===Rc||i===Cc||i===zc||i===Lc||i===Pc||i===Ic||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ec)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ac)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return r===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cr||i===Bc||i===Vc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Cr)return r===Me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$u||i===Gc||i===Hc||i===Wc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Cr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var ol=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},N=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ay={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new N,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new N,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new N,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(let x of t.hand.values()){let _=n.getJointPose(x,i),g=this._getHandJoint(h,x);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,m=.005;h.inputState.pinching&&p>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=n.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ay)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new N;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){let s=new pn,o=t.properties.get(s);o.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Xn({vertexShader:ky,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Pe(new Or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},al=class extends ci{constructor(t,n){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,h=null,u=null,d=null,p=null,f=null,m=null,x=new rl,_=n.getContextAttributes(),g=null,M=null,b=[],S=[],L=new Gt,z=null,I=new ln;I.viewport=new Le;let U=new ln;U.viewport=new Le;let A=[I,U],T=new ol,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let gt=b[$];return gt===void 0&&(gt=new go,b[$]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function($){let gt=b[$];return gt===void 0&&(gt=new go,b[$]=gt),gt.getGripSpace()},this.getHand=function($){let gt=b[$];return gt===void 0&&(gt=new go,b[$]=gt),gt.getHandSpace()};function q($){let gt=S.indexOf($.inputSource);if(gt===-1)return;let At=b[gt];At!==void 0&&(At.update($.inputSource,$.frame,h||r),At.dispatchEvent({type:$.type,data:$.inputSource}))}function K(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ot);for(let $=0;$<b.length;$++){let gt=S[$];gt!==null&&(S[$]=null,b[$].disconnect(gt))}D=null,O=null,x.reset(),t.setRenderTarget(g),f=null,p=null,d=null,s=null,M=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(z),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ot),_.xrCompatible!==!0&&await n.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,n,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new li(f.framebufferWidth,f.framebufferHeight,{format:wn,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let gt=null,At=null,Mt=null;_.depth&&(Mt=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,gt=_.stencil?Ds:ks,At=_.stencil?Is:Ji);let Bt={colorFormat:n.RGBA8,depthFormat:Mt,scaleFactor:o};d=new XRWebGLBinding(s,n),p=d.createProjectionLayer(Bt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new li(p.textureWidth,p.textureHeight,{format:wn,type:ai,depthTexture:new Gr(p.textureWidth,p.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ot($){for(let gt=0;gt<$.removed.length;gt++){let At=$.removed[gt],Mt=S.indexOf(At);Mt>=0&&(S[Mt]=null,b[Mt].disconnect(At))}for(let gt=0;gt<$.added.length;gt++){let At=$.added[gt],Mt=S.indexOf(At);if(Mt===-1){for(let Xt=0;Xt<b.length;Xt++)if(Xt>=S.length){S.push(At),Mt=Xt;break}else if(S[Xt]===null){S[Xt]=At,Mt=Xt;break}if(Mt===-1)break}let Bt=b[Mt];Bt&&Bt.connect(At)}}let tt=new F,lt=new F;function Q($,gt,At){tt.setFromMatrixPosition(gt.matrixWorld),lt.setFromMatrixPosition(At.matrixWorld);let Mt=tt.distanceTo(lt),Bt=gt.projectionMatrix.elements,Xt=At.projectionMatrix.elements,Kt=Bt[14]/(Bt[10]-1),re=Bt[14]/(Bt[10]+1),ne=(Bt[9]+1)/Bt[5],Te=(Bt[9]-1)/Bt[5],W=(Bt[8]-1)/Bt[0],Mn=(Xt[8]+1)/Xt[0],ce=Kt*W,le=Kt*Mn,qt=Mt/(-W+Mn),Re=qt*-W;if(gt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Re),$.translateZ(qt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Bt[10]===-1)$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let Ht=Kt+qt,P=re+qt,w=ce-Re,Z=le+(Mt-Re),dt=ne*re/P*Ht,ft=Te*re/P*Ht;$.projectionMatrix.makePerspective(w,Z,dt,ft,Ht,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function J($,gt){gt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(gt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let gt=$.near,At=$.far;x.texture!==null&&(x.depthNear>0&&(gt=x.depthNear),x.depthFar>0&&(At=x.depthFar)),T.near=U.near=I.near=gt,T.far=U.far=I.far=At,(D!==T.near||O!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),D=T.near,O=T.far),I.layers.mask=$.layers.mask|2,U.layers.mask=$.layers.mask|4,T.layers.mask=I.layers.mask|U.layers.mask;let Mt=$.parent,Bt=T.cameras;J(T,Mt);for(let Xt=0;Xt<Bt.length;Xt++)J(Bt[Xt],Mt);Bt.length===2?Q(T,I,U):T.projectionMatrix.copy(I.projectionMatrix),rt($,T,Mt)};function rt($,gt,At){At===null?$.matrix.copy(gt.matrixWorld):($.matrix.copy(At.matrixWorld),$.matrix.invert(),$.matrix.multiply(gt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=_o*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(T)};let ht=null;function vt($,gt){if(u=gt.getViewerPose(h||r),m=gt,u!==null){let At=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Mt=!1;At.length!==T.cameras.length&&(T.cameras.length=0,Mt=!0);for(let Xt=0;Xt<At.length;Xt++){let Kt=At[Xt],re=null;if(f!==null)re=f.getViewport(Kt);else{let Te=d.getViewSubImage(p,Kt);re=Te.viewport,Xt===0&&(t.setRenderTargetTextures(M,Te.colorTexture,p.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(M))}let ne=A[Xt];ne===void 0&&(ne=new ln,ne.layers.enable(Xt),ne.viewport=new Le,A[Xt]=ne),ne.matrix.fromArray(Kt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Kt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),Xt===0&&(T.matrix.copy(ne.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Mt===!0&&T.cameras.push(ne)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){let Xt=d.getDepthInformation(At[0]);Xt&&Xt.isValid&&Xt.texture&&x.init(t,Xt,s.renderState)}}for(let At=0;At<b.length;At++){let Mt=S[At],Bt=b[At];Mt!==null&&Bt!==void 0&&Bt.update(Mt,gt,h||r)}ht&&ht($,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),m=null}let Vt=new sd;Vt.setAnimationLoop(vt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},Hi=new Je,Cy=new Zt;function zy(e,t){function n(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function i(_,g){g.color.getRGB(_.fogColor.value,id(e)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,M,b,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(_,g):g.isMeshToonMaterial?(o(_,g),d(_,g)):g.isMeshPhongMaterial?(o(_,g),u(_,g)):g.isMeshStandardMaterial?(o(_,g),p(_,g),g.isMeshPhysicalMaterial&&f(_,g,S)):g.isMeshMatcapMaterial?(o(_,g),m(_,g)):g.isMeshDepthMaterial?o(_,g):g.isMeshDistanceMaterial?(o(_,g),x(_,g)):g.isMeshNormalMaterial?o(_,g):g.isLineBasicMaterial?(r(_,g),g.isLineDashedMaterial&&a(_,g)):g.isPointsMaterial?l(_,g,M,b):g.isSpriteMaterial?h(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,n(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,n(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,n(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===dn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,n(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===dn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,n(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,n(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let M=t.get(g),b=M.envMap,S=M.envMapRotation;b&&(_.envMap.value=b,Hi.copy(S),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),_.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(Hi)),_.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,_.aoMapTransform))}function r(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,n(g.map,_.mapTransform))}function a(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,M,b){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*M,_.scale.value=b*.5,g.map&&(_.map.value=g.map,n(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,n(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,n(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,n(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function u(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function d(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function p(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function f(_,g,M){_.ior.value=g.ior,g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,g){g.matcap&&(_.matcap.value=g.matcap)}function x(_,g){let M=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ly(e,t,n,i){let s={},o={},r=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let S=b.program;i.uniformBlockBinding(M,S)}function h(M,b){let S=s[M.id];S===void 0&&(m(M),S=u(M),s[M.id]=S,M.addEventListener("dispose",_));let L=b.program;i.updateUBOMapping(M,L);let z=t.render.frame;o[M.id]!==z&&(p(M),o[M.id]=z)}function u(M){let b=d();M.__bindingPointIndex=b;let S=e.createBuffer(),L=M.__size,z=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,L,z),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,S),S}function d(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let b=s[M.id],S=M.uniforms,L=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let z=0,I=S.length;z<I;z++){let U=Array.isArray(S[z])?S[z]:[S[z]];for(let A=0,T=U.length;A<T;A++){let D=U[A];if(f(D,z,A,L)===!0){let O=D.__offset,q=Array.isArray(D.value)?D.value:[D.value],K=0;for(let ot=0;ot<q.length;ot++){let tt=q[ot],lt=x(tt);typeof tt=="number"||typeof tt=="boolean"?(D.__data[0]=tt,e.bufferSubData(e.UNIFORM_BUFFER,O+K,D.__data)):tt.isMatrix3?(D.__data[0]=tt.elements[0],D.__data[1]=tt.elements[1],D.__data[2]=tt.elements[2],D.__data[3]=0,D.__data[4]=tt.elements[3],D.__data[5]=tt.elements[4],D.__data[6]=tt.elements[5],D.__data[7]=0,D.__data[8]=tt.elements[6],D.__data[9]=tt.elements[7],D.__data[10]=tt.elements[8],D.__data[11]=0):(tt.toArray(D.__data,K),K+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(M,b,S,L){let z=M.value,I=b+"_"+S;if(L[I]===void 0)return typeof z=="number"||typeof z=="boolean"?L[I]=z:L[I]=z.clone(),!0;{let U=L[I];if(typeof z=="number"||typeof z=="boolean"){if(U!==z)return L[I]=z,!0}else if(U.equals(z)===!1)return U.copy(z),!0}return!1}function m(M){let b=M.uniforms,S=0,L=16;for(let I=0,U=b.length;I<U;I++){let A=Array.isArray(b[I])?b[I]:[b[I]];for(let T=0,D=A.length;T<D;T++){let O=A[T],q=Array.isArray(O.value)?O.value:[O.value];for(let K=0,ot=q.length;K<ot;K++){let tt=q[K],lt=x(tt),Q=S%L,J=Q%lt.boundary,rt=Q+J;S+=J,rt!==0&&L-rt<lt.storage&&(S+=L-rt),O.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=lt.storage}}}let z=S%L;return z>0&&(S+=L-z),M.__size=S,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function _(M){let b=M.target;b.removeEventListener("dispose",_);let S=r.indexOf(b.__bindingPointIndex);r.splice(S,1),e.deleteBuffer(s[b.id]),delete s[b.id],delete o[b.id]}function g(){for(let M in s)e.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:l,update:h,dispose:g}}var Hr=class{constructor(t={}){let{canvas:n=Dp(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),x=new Int32Array(4),_=null,g=null,M=[],b=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=Ti,this.toneMappingExposure=1;let S=this,L=!1,z=0,I=0,U=null,A=-1,T=null,D=new Le,O=new Le,q=null,K=new ae(0),ot=0,tt=n.width,lt=n.height,Q=1,J=null,rt=null,ht=new Le(0,0,tt,lt),vt=new Le(0,0,tt,lt),Vt=!1,$=new Mo,gt=!1,At=!1,Mt=new Zt,Bt=new Zt,Xt=new F,Kt=new Le,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Te(){return U===null?Q:1}let W=i;function Mn(E,G){return n.getContext(E,G)}try{let E={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${bl}`),n.addEventListener("webglcontextlost",pt,!1),n.addEventListener("webglcontextrestored",Ct,!1),n.addEventListener("webglcontextcreationerror",kt,!1),W===null){let G="webgl2";if(W=Mn(G,E),W===null)throw Mn(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ce,le,qt,Re,Ht,P,w,Z,dt,ft,ut,Ft,Et,zt,ue,_t,Lt,Yt,Jt,Pt,he,ie,Ee,B;function Tt(){ce=new Z1(W),ce.init(),ie=new Ey(W,ce),le=new G1(W,ce,t,ie),qt=new Sy(W,ce),le.reverseDepthBuffer&&p&&qt.buffers.depth.setReversed(!0),Re=new $1(W),Ht=new hy,P=new Ty(W,ce,qt,Ht,le,ie,Re),w=new W1(S),Z=new Y1(S),dt=new sf(W),Ee=new B1(W,dt),ft=new K1(W,dt,Re,Ee),ut=new j1(W,ft,dt,Re),Jt=new Q1(W,le,P),_t=new H1(Ht),Ft=new ly(S,w,Z,ce,le,Ee,_t),Et=new zy(S,Ht),zt=new dy,ue=new _y(ce),Yt=new O1(S,w,Z,qt,ut,f,l),Lt=new My(S,ut,le),B=new Ly(W,Re,le,qt),Pt=new V1(W,ce,Re),he=new J1(W,ce,Re),Re.programs=Ft.programs,S.capabilities=le,S.extensions=ce,S.properties=Ht,S.renderLists=zt,S.shadowMap=Lt,S.state=qt,S.info=Re}Tt();let st=new al(S,W);this.xr=st,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(tt,lt,!1))},this.getSize=function(E){return E.set(tt,lt)},this.setSize=function(E,G,j=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=E,lt=G,n.width=Math.floor(E*Q),n.height=Math.floor(G*Q),j===!0&&(n.style.width=E+"px",n.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(tt*Q,lt*Q).floor()},this.setDrawingBufferSize=function(E,G,j){tt=E,lt=G,Q=j,n.width=Math.floor(E*j),n.height=Math.floor(G*j),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(ht)},this.setViewport=function(E,G,j,et){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,G,j,et),qt.viewport(D.copy(ht).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(vt)},this.setScissor=function(E,G,j,et){E.isVector4?vt.set(E.x,E.y,E.z,E.w):vt.set(E,G,j,et),qt.scissor(O.copy(vt).multiplyScalar(Q).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(E){qt.setScissorTest(Vt=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(E=!0,G=!0,j=!0){let et=0;if(E){let H=!1;if(U!==null){let xt=U.texture.format;H=xt===Cl||xt===Rl||xt===kl}if(H){let xt=U.texture.type,Rt=xt===ai||xt===Ji||xt===yo||xt===Is||xt===El||xt===Al,Dt=Yt.getClearColor(),Ut=Yt.getClearAlpha(),$t=Dt.r,te=Dt.g,Nt=Dt.b;Rt?(m[0]=$t,m[1]=te,m[2]=Nt,m[3]=Ut,W.clearBufferuiv(W.COLOR,0,m)):(x[0]=$t,x[1]=te,x[2]=Nt,x[3]=Ut,W.clearBufferiv(W.COLOR,0,x))}else et|=W.COLOR_BUFFER_BIT}G&&(et|=W.DEPTH_BUFFER_BIT),j&&(et|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",pt,!1),n.removeEventListener("webglcontextrestored",Ct,!1),n.removeEventListener("webglcontextcreationerror",kt,!1),zt.dispose(),ue.dispose(),Ht.dispose(),w.dispose(),Z.dispose(),ut.dispose(),Ee.dispose(),B.dispose(),Ft.dispose(),st.dispose(),st.removeEventListener("sessionstart",_h),st.removeEventListener("sessionend",xh),Ni.stop()};function pt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=Re.autoReset,G=Lt.enabled,j=Lt.autoUpdate,et=Lt.needsUpdate,H=Lt.type;Tt(),Re.autoReset=E,Lt.enabled=G,Lt.autoUpdate=j,Lt.needsUpdate=et,Lt.type=H}function kt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function jt(E){let G=E.target;G.removeEventListener("dispose",jt),Fe(G)}function Fe(E){tn(E),Ht.remove(E)}function tn(E){let G=Ht.get(E).programs;G!==void 0&&(G.forEach(function(j){Ft.releaseProgram(j)}),E.isShaderMaterial&&Ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,j,et,H,xt){G===null&&(G=re);let Rt=H.isMesh&&H.matrixWorld.determinant()<0,Dt=C0(E,G,j,et,H);qt.setMaterial(et,Rt);let Ut=j.index,$t=1;if(et.wireframe===!0){if(Ut=ft.getWireframeAttribute(j),Ut===void 0)return;$t=2}let te=j.drawRange,Nt=j.attributes.position,fe=te.start*$t,Ae=(te.start+te.count)*$t;xt!==null&&(fe=Math.max(fe,xt.start*$t),Ae=Math.min(Ae,(xt.start+xt.count)*$t)),Ut!==null?(fe=Math.max(fe,0),Ae=Math.min(Ae,Ut.count)):Nt!=null&&(fe=Math.max(fe,0),Ae=Math.min(Ae,Nt.count));let Ce=Ae-fe;if(Ce<0||Ce===1/0)return;Ee.setup(H,et,Dt,j,Ut);let hn,_e=Pt;if(Ut!==null&&(hn=dt.get(Ut),_e=he,_e.setIndex(hn)),H.isMesh)et.wireframe===!0?(qt.setLineWidth(et.wireframeLinewidth*Te()),_e.setMode(W.LINES)):_e.setMode(W.TRIANGLES);else if(H.isLine){let Ot=et.linewidth;Ot===void 0&&(Ot=1),qt.setLineWidth(Ot*Te()),H.isLineSegments?_e.setMode(W.LINES):H.isLineLoop?_e.setMode(W.LINE_LOOP):_e.setMode(W.LINE_STRIP)}else H.isPoints?_e.setMode(W.POINTS):H.isSprite&&_e.setMode(W.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)_e.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))_e.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ot=H._multiDrawStarts,$n=H._multiDrawCounts,xe=H._multiDrawCount,Rn=Ut?dt.get(Ut).bytesPerElement:1,hs=Ht.get(et).currentProgram.getUniforms();for(let yn=0;yn<xe;yn++)hs.setValue(W,"_gl_DrawID",yn),_e.render(Ot[yn]/Rn,$n[yn])}else if(H.isInstancedMesh)_e.renderInstances(fe,Ce,H.count);else if(j.isInstancedBufferGeometry){let Ot=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,$n=Math.min(j.instanceCount,Ot);_e.renderInstances(fe,Ce,$n)}else _e.render(fe,Ce)};function ve(E,G,j){E.transparent===!0&&E.side===si&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,nr(E,G,j),E.side=Ei,E.needsUpdate=!0,nr(E,G,j),E.side=si):nr(E,G,j)}this.compile=function(E,G,j=null){j===null&&(j=E),g=ue.get(j),g.init(G),b.push(g),j.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),E!==j&&E.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights();let et=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xt=H.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let Dt=xt[Rt];ve(Dt,j,H),et.add(Dt)}else ve(xt,j,H),et.add(xt)}),b.pop(),g=null,et},this.compileAsync=function(E,G,j=null){let et=this.compile(E,G,j);return new Promise(H=>{function xt(){if(et.forEach(function(Rt){Ht.get(Rt).currentProgram.isReady()&&et.delete(Rt)}),et.size===0){H(E);return}setTimeout(xt,10)}ce.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let kn=null;function Jn(E){kn&&kn(E)}function _h(){Ni.stop()}function xh(){Ni.start()}let Ni=new sd;Ni.setAnimationLoop(Jn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(E){kn=E,st.setAnimationLoop(E),E===null?Ni.stop():Ni.start()},st.addEventListener("sessionstart",_h),st.addEventListener("sessionend",xh),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(G),G=st.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,G,U),g=ue.get(E,b.length),g.init(G),b.push(g),Bt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),$.setFromProjectionMatrix(Bt),At=this.localClippingEnabled,gt=_t.init(this.clippingPlanes,At),_=zt.get(E,M.length),_.init(),M.push(_),st.enabled===!0&&st.isPresenting===!0){let xt=S.xr.getDepthSensingMesh();xt!==null&&ka(xt,G,-1/0,S.sortObjects)}ka(E,G,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(J,rt),ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ne&&Yt.addToRenderList(_,E),this.info.render.frame++,gt===!0&&_t.beginShadows();let j=g.state.shadowsArray;Lt.render(j,E,G),gt===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=_.opaque,H=_.transmissive;if(g.setupLights(),G.isArrayCamera){let xt=G.cameras;if(H.length>0)for(let Rt=0,Dt=xt.length;Rt<Dt;Rt++){let Ut=xt[Rt];Mh(et,H,E,Ut)}ne&&Yt.render(E);for(let Rt=0,Dt=xt.length;Rt<Dt;Rt++){let Ut=xt[Rt];vh(_,E,Ut,Ut.viewport)}}else H.length>0&&Mh(et,H,E,G),ne&&Yt.render(E),vh(_,E,G);U!==null&&(P.updateMultisampleRenderTarget(U),P.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(S,E,G),Ee.resetDefaultState(),A=-1,T=null,b.pop(),b.length>0?(g=b[b.length-1],gt===!0&&_t.setGlobalState(S.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?_=M[M.length-1]:_=null};function ka(E,G,j,et){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){et&&Kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Bt);let Rt=ut.update(E),Dt=E.material;Dt.visible&&_.push(E,Rt,Dt,j,Kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){let Rt=ut.update(E),Dt=E.material;if(et&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Kt.copy(E.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Kt.copy(Rt.boundingSphere.center)),Kt.applyMatrix4(E.matrixWorld).applyMatrix4(Bt)),Array.isArray(Dt)){let Ut=Rt.groups;for(let $t=0,te=Ut.length;$t<te;$t++){let Nt=Ut[$t],fe=Dt[Nt.materialIndex];fe&&fe.visible&&_.push(E,Rt,fe,j,Kt.z,Nt)}}else Dt.visible&&_.push(E,Rt,Dt,j,Kt.z,null)}}let xt=E.children;for(let Rt=0,Dt=xt.length;Rt<Dt;Rt++)ka(xt[Rt],G,j,et)}function vh(E,G,j,et){let H=E.opaque,xt=E.transmissive,Rt=E.transparent;g.setupLightsView(j),gt===!0&&_t.setGlobalState(S.clippingPlanes,j),et&&qt.viewport(D.copy(et)),H.length>0&&er(H,G,j),xt.length>0&&er(xt,G,j),Rt.length>0&&er(Rt,G,j),qt.buffers.depth.setTest(!0),qt.buffers.depth.setMask(!0),qt.buffers.color.setMask(!0),qt.setPolygonOffset(!1)}function Mh(E,G,j,et){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[et.id]===void 0&&(g.state.transmissionRenderTarget[et.id]=new li(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?ko:ai,minFilter:Ki,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let xt=g.state.transmissionRenderTarget[et.id],Rt=et.viewport||D;xt.setSize(Rt.z,Rt.w);let Dt=S.getRenderTarget();S.setRenderTarget(xt),S.getClearColor(K),ot=S.getClearAlpha(),ot<1&&S.setClearColor(16777215,.5),S.clear(),ne&&Yt.render(j);let Ut=S.toneMapping;S.toneMapping=Ti;let $t=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),g.setupLightsView(et),gt===!0&&_t.setGlobalState(S.clippingPlanes,et),er(E,j,et),P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Nt=0,fe=G.length;Nt<fe;Nt++){let Ae=G[Nt],Ce=Ae.object,hn=Ae.geometry,_e=Ae.material,Ot=Ae.group;if(_e.side===si&&Ce.layers.test(et.layers)){let $n=_e.side;_e.side=dn,_e.needsUpdate=!0,bh(Ce,j,et,hn,_e,Ot),_e.side=$n,_e.needsUpdate=!0,te=!0}}te===!0&&(P.updateMultisampleRenderTarget(xt),P.updateRenderTargetMipmap(xt))}S.setRenderTarget(Dt),S.setClearColor(K,ot),$t!==void 0&&(et.viewport=$t),S.toneMapping=Ut}function er(E,G,j){let et=G.isScene===!0?G.overrideMaterial:null;for(let H=0,xt=E.length;H<xt;H++){let Rt=E[H],Dt=Rt.object,Ut=Rt.geometry,$t=et===null?Rt.material:et,te=Rt.group;Dt.layers.test(j.layers)&&bh(Dt,G,j,Ut,$t,te)}}function bh(E,G,j,et,H,xt){E.onBeforeRender(S,G,j,et,H,xt),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(S,G,j,et,E,xt),H.transparent===!0&&H.side===si&&H.forceSinglePass===!1?(H.side=dn,H.needsUpdate=!0,S.renderBufferDirect(j,G,et,H,E,xt),H.side=Ei,H.needsUpdate=!0,S.renderBufferDirect(j,G,et,H,E,xt),H.side=si):S.renderBufferDirect(j,G,et,H,E,xt),E.onAfterRender(S,G,j,et,H,xt)}function nr(E,G,j){G.isScene!==!0&&(G=re);let et=Ht.get(E),H=g.state.lights,xt=g.state.shadowsArray,Rt=H.state.version,Dt=Ft.getParameters(E,H.state,xt,G,j),Ut=Ft.getProgramCacheKey(Dt),$t=et.programs;et.environment=E.isMeshStandardMaterial?G.environment:null,et.fog=G.fog,et.envMap=(E.isMeshStandardMaterial?Z:w).get(E.envMap||et.environment),et.envMapRotation=et.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",jt),$t=new Map,et.programs=$t);let te=$t.get(Ut);if(te!==void 0){if(et.currentProgram===te&&et.lightsStateVersion===Rt)return wh(E,Dt),te}else Dt.uniforms=Ft.getUniforms(E),E.onBeforeCompile(Dt,S),te=Ft.acquireProgram(Dt,Ut),$t.set(Ut,te),et.uniforms=Dt.uniforms;let Nt=et.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=_t.uniform),wh(E,Dt),et.needsLights=L0(E),et.lightsStateVersion=Rt,et.needsLights&&(Nt.ambientLightColor.value=H.state.ambient,Nt.lightProbe.value=H.state.probe,Nt.directionalLights.value=H.state.directional,Nt.directionalLightShadows.value=H.state.directionalShadow,Nt.spotLights.value=H.state.spot,Nt.spotLightShadows.value=H.state.spotShadow,Nt.rectAreaLights.value=H.state.rectArea,Nt.ltc_1.value=H.state.rectAreaLTC1,Nt.ltc_2.value=H.state.rectAreaLTC2,Nt.pointLights.value=H.state.point,Nt.pointLightShadows.value=H.state.pointShadow,Nt.hemisphereLights.value=H.state.hemi,Nt.directionalShadowMap.value=H.state.directionalShadowMap,Nt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Nt.spotShadowMap.value=H.state.spotShadowMap,Nt.spotLightMatrix.value=H.state.spotLightMatrix,Nt.spotLightMap.value=H.state.spotLightMap,Nt.pointShadowMap.value=H.state.pointShadowMap,Nt.pointShadowMatrix.value=H.state.pointShadowMatrix),et.currentProgram=te,et.uniformsList=null,te}function Sh(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Cs.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function wh(E,G){let j=Ht.get(E);j.outputColorSpace=G.outputColorSpace,j.batching=G.batching,j.batchingColor=G.batchingColor,j.instancing=G.instancing,j.instancingColor=G.instancingColor,j.instancingMorph=G.instancingMorph,j.skinning=G.skinning,j.morphTargets=G.morphTargets,j.morphNormals=G.morphNormals,j.morphColors=G.morphColors,j.morphTargetsCount=G.morphTargetsCount,j.numClippingPlanes=G.numClippingPlanes,j.numIntersection=G.numClipIntersection,j.vertexAlphas=G.vertexAlphas,j.vertexTangents=G.vertexTangents,j.toneMapping=G.toneMapping}function C0(E,G,j,et,H){G.isScene!==!0&&(G=re),P.resetTextureUnits();let xt=G.fog,Rt=et.isMeshStandardMaterial?G.environment:null,Dt=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Os,Ut=(et.isMeshStandardMaterial?Z:w).get(et.envMap||Rt),$t=et.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,te=!!j.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Nt=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,Ae=!!j.morphAttributes.color,Ce=Ti;et.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ce=S.toneMapping);let hn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_e=hn!==void 0?hn.length:0,Ot=Ht.get(et),$n=g.state.lights;if(gt===!0&&(At===!0||E!==T)){let bn=E===T&&et.id===A;_t.setState(et,E,bn)}let xe=!1;et.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==$n.state.version||Ot.outputColorSpace!==Dt||H.isBatchedMesh&&Ot.batching===!1||!H.isBatchedMesh&&Ot.batching===!0||H.isBatchedMesh&&Ot.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ot.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ot.instancing===!1||!H.isInstancedMesh&&Ot.instancing===!0||H.isSkinnedMesh&&Ot.skinning===!1||!H.isSkinnedMesh&&Ot.skinning===!0||H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null||Ot.envMap!==Ut||et.fog===!0&&Ot.fog!==xt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==_t.numPlanes||Ot.numIntersection!==_t.numIntersection)||Ot.vertexAlphas!==$t||Ot.vertexTangents!==te||Ot.morphTargets!==Nt||Ot.morphNormals!==fe||Ot.morphColors!==Ae||Ot.toneMapping!==Ce||Ot.morphTargetsCount!==_e)&&(xe=!0):(xe=!0,Ot.__version=et.version);let Rn=Ot.currentProgram;xe===!0&&(Rn=nr(et,G,H));let hs=!1,yn=!1,oo=!1,ze=Rn.getUniforms(),Gn=Ot.uniforms;if(qt.useProgram(Rn.program)&&(hs=!0,yn=!0,oo=!0),et.id!==A&&(A=et.id,yn=!0),hs||T!==E){qt.buffers.depth.getReversed()?(Mt.copy(E.projectionMatrix),Np(Mt),Fp(Mt),ze.setValue(W,"projectionMatrix",Mt)):ze.setValue(W,"projectionMatrix",E.projectionMatrix),ze.setValue(W,"viewMatrix",E.matrixWorldInverse);let mi=ze.map.cameraPosition;mi!==void 0&&mi.setValue(W,Xt.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&ze.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ze.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),T!==E&&(T=E,yn=!0,oo=!0)}if(H.isSkinnedMesh){ze.setOptional(W,H,"bindMatrix"),ze.setOptional(W,H,"bindMatrixInverse");let bn=H.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),ze.setValue(W,"boneTexture",bn.boneTexture,P))}H.isBatchedMesh&&(ze.setOptional(W,H,"batchingTexture"),ze.setValue(W,"batchingTexture",H._matricesTexture,P),ze.setOptional(W,H,"batchingIdTexture"),ze.setValue(W,"batchingIdTexture",H._indirectTexture,P),ze.setOptional(W,H,"batchingColorTexture"),H._colorsTexture!==null&&ze.setValue(W,"batchingColorTexture",H._colorsTexture,P));let ro=j.morphAttributes;if((ro.position!==void 0||ro.normal!==void 0||ro.color!==void 0)&&Jt.update(H,j,Rn),(yn||Ot.receiveShadow!==H.receiveShadow)&&(Ot.receiveShadow=H.receiveShadow,ze.setValue(W,"receiveShadow",H.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Gn.envMap.value=Ut,Gn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&G.environment!==null&&(Gn.envMapIntensity.value=G.environmentIntensity),yn&&(ze.setValue(W,"toneMappingExposure",S.toneMappingExposure),Ot.needsLights&&z0(Gn,oo),xt&&et.fog===!0&&Et.refreshFogUniforms(Gn,xt),Et.refreshMaterialUniforms(Gn,et,Q,lt,g.state.transmissionRenderTarget[E.id]),Cs.upload(W,Sh(Ot),Gn,P)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Cs.upload(W,Sh(Ot),Gn,P),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ze.setValue(W,"center",H.center),ze.setValue(W,"modelViewMatrix",H.modelViewMatrix),ze.setValue(W,"normalMatrix",H.normalMatrix),ze.setValue(W,"modelMatrix",H.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let bn=et.uniformsGroups;for(let mi=0,gi=bn.length;mi<gi;mi++){let Th=bn[mi];B.update(Th,Rn),B.bind(Th,Rn)}}return Rn}function z0(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function L0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,G,j){Ht.get(E.texture).__webglTexture=G,Ht.get(E.depthTexture).__webglTexture=j;let et=Ht.get(E);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=j===void 0,et.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,G){let j=Ht.get(E);j.__webglFramebuffer=G,j.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,j=0){U=E,z=G,I=j;let et=!0,H=null,xt=!1,Rt=!1;if(E){let Ut=Ht.get(E);if(Ut.__useDefaultFramebuffer!==void 0)qt.bindFramebuffer(W.FRAMEBUFFER,null),et=!1;else if(Ut.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Ut.__hasExternalTextures)P.rebindTextures(E,Ht.get(E.texture).__webglTexture,Ht.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Nt=E.depthTexture;if(Ut.__boundDepthTexture!==Nt){if(Nt!==null&&Ht.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);let te=Ht.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(te[G])?H=te[G][j]:H=te[G],xt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?H=Ht.get(E).__webglMultisampledFramebuffer:Array.isArray(te)?H=te[j]:H=te,D.copy(E.viewport),O.copy(E.scissor),q=E.scissorTest}else D.copy(ht).multiplyScalar(Q).floor(),O.copy(vt).multiplyScalar(Q).floor(),q=Vt;if(qt.bindFramebuffer(W.FRAMEBUFFER,H)&&et&&qt.drawBuffers(E,H),qt.viewport(D),qt.scissor(O),qt.setScissorTest(q),xt){let Ut=Ht.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ut.__webglTexture,j)}else if(Rt){let Ut=Ht.get(E.texture),$t=G||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ut.__webglTexture,j||0,$t)}A=-1},this.readRenderTargetPixels=function(E,G,j,et,H,xt,Rt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt){qt.bindFramebuffer(W.FRAMEBUFFER,Dt);try{let Ut=E.texture,$t=Ut.format,te=Ut.type;if(!le.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-et&&j>=0&&j<=E.height-H&&W.readPixels(G,j,et,H,ie.convert($t),ie.convert(te),xt)}finally{let Ut=U!==null?Ht.get(U).__webglFramebuffer:null;qt.bindFramebuffer(W.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,G,j,et,H,xt,Rt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ht.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Dt=Dt[Rt]),Dt){let Ut=E.texture,$t=Ut.format,te=Ut.type;if(!le.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=E.width-et&&j>=0&&j<=E.height-H){qt.bindFramebuffer(W.FRAMEBUFFER,Dt);let Nt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Nt),W.bufferData(W.PIXEL_PACK_BUFFER,xt.byteLength,W.STREAM_READ),W.readPixels(G,j,et,H,ie.convert($t),ie.convert(te),0);let fe=U!==null?Ht.get(U).__webglFramebuffer:null;qt.bindFramebuffer(W.FRAMEBUFFER,fe);let Ae=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Up(W,Ae,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Nt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,xt),W.deleteBuffer(Nt),W.deleteSync(Ae),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,G=null,j=0){E.isTexture!==!0&&(uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1]);let et=Math.pow(2,-j),H=Math.floor(E.image.width*et),xt=Math.floor(E.image.height*et),Rt=G!==null?G.x:0,Dt=G!==null?G.y:0;P.setTexture2D(E,0),W.copyTexSubImage2D(W.TEXTURE_2D,j,0,0,Rt,Dt,H,xt),qt.unbindTexture()},this.copyTextureToTexture=function(E,G,j=null,et=null,H=0){E.isTexture!==!0&&(uo("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,E=arguments[1],G=arguments[2],H=arguments[3]||0,j=null);let xt,Rt,Dt,Ut,$t,te,Nt,fe,Ae,Ce=E.isCompressedTexture?E.mipmaps[H]:E.image;j!==null?(xt=j.max.x-j.min.x,Rt=j.max.y-j.min.y,Dt=j.isBox3?j.max.z-j.min.z:1,Ut=j.min.x,$t=j.min.y,te=j.isBox3?j.min.z:0):(xt=Ce.width,Rt=Ce.height,Dt=Ce.depth||1,Ut=0,$t=0,te=0),et!==null?(Nt=et.x,fe=et.y,Ae=et.z):(Nt=0,fe=0,Ae=0);let hn=ie.convert(G.format),_e=ie.convert(G.type),Ot;G.isData3DTexture?(P.setTexture3D(G,0),Ot=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),Ot=W.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),Ot=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let $n=W.getParameter(W.UNPACK_ROW_LENGTH),xe=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Rn=W.getParameter(W.UNPACK_SKIP_PIXELS),hs=W.getParameter(W.UNPACK_SKIP_ROWS),yn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ce.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Ut),W.pixelStorei(W.UNPACK_SKIP_ROWS,$t),W.pixelStorei(W.UNPACK_SKIP_IMAGES,te);let oo=E.isDataArrayTexture||E.isData3DTexture,ze=G.isDataArrayTexture||G.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Gn=Ht.get(E),ro=Ht.get(G),bn=Ht.get(Gn.__renderTarget),mi=Ht.get(ro.__renderTarget);qt.bindFramebuffer(W.READ_FRAMEBUFFER,bn.__webglFramebuffer),qt.bindFramebuffer(W.DRAW_FRAMEBUFFER,mi.__webglFramebuffer);for(let gi=0;gi<Dt;gi++)oo&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ht.get(E).__webglTexture,H,te+gi),E.isDepthTexture?(ze&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ht.get(G).__webglTexture,H,Ae+gi),W.blitFramebuffer(Ut,$t,xt,Rt,Nt,fe,xt,Rt,W.DEPTH_BUFFER_BIT,W.NEAREST)):ze?W.copyTexSubImage3D(Ot,H,Nt,fe,Ae+gi,Ut,$t,xt,Rt):W.copyTexSubImage2D(Ot,H,Nt,fe,Ae+gi,Ut,$t,xt,Rt);qt.bindFramebuffer(W.READ_FRAMEBUFFER,null),qt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ze?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(Ot,H,Nt,fe,Ae,xt,Rt,Dt,hn,_e,Ce.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Ot,H,Nt,fe,Ae,xt,Rt,Dt,hn,Ce.data):W.texSubImage3D(Ot,H,Nt,fe,Ae,xt,Rt,Dt,hn,_e,Ce):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,H,Nt,fe,xt,Rt,hn,_e,Ce.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,H,Nt,fe,Ce.width,Ce.height,hn,Ce.data):W.texSubImage2D(W.TEXTURE_2D,H,Nt,fe,xt,Rt,hn,_e,Ce);W.pixelStorei(W.UNPACK_ROW_LENGTH,$n),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,xe),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Rn),W.pixelStorei(W.UNPACK_SKIP_ROWS,hs),W.pixelStorei(W.UNPACK_SKIP_IMAGES,yn),H===0&&G.generateMipmaps&&W.generateMipmap(Ot),qt.unbindTexture()},this.copyTextureToTexture3D=function(E,G,j=null,et=null,H=0){return E.isTexture!==!0&&(uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,et=arguments[1]||null,E=arguments[2],G=arguments[3],H=arguments[4]||0),uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,G,j,et,H)},this.initRenderTarget=function(E){Ht.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),qt.unbindTexture()},this.resetState=function(){z=0,I=0,U=null,qt.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),n.unpackColorSpace=de._getUnpackColorSpace()}};var Wr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var ku=new F,Ru=new Le,Cu=new Le,Py=new F,zu=new Zt,wr=new F,ic=new $i,Lu=new Zt,sc=new Qi,qr=class extends Pe{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ch,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let n=t.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,wr),this.boundingBox.expandByPoint(wr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new $i),this.boundingSphere.makeEmpty();let n=t.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,wr),this.boundingSphere.expandByPoint(wr)}copy(t,n){return super.copy(t,n),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,n){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ic.copy(this.boundingSphere),ic.applyMatrix4(s),t.ray.intersectsSphere(ic)!==!1&&(Lu.copy(s).invert(),sc.copy(t.ray).applyMatrix4(Lu),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,n,sc)))}getVertexPosition(t,n){return super.getVertexPosition(t,n),this.applyBoneTransform(t,n),n}bind(t,n){this.skeleton=t,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,n=this.geometry.attributes.skinWeight;for(let i=0,s=n.count;i<s;i++){t.fromBufferAttribute(n,i);let o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),n.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,n){let i=this.skeleton,s=this.geometry;Ru.fromBufferAttribute(s.attributes.skinIndex,t),Cu.fromBufferAttribute(s.attributes.skinWeight,t),ku.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let o=0;o<4;o++){let r=Cu.getComponent(o);if(r!==0){let a=Ru.getComponent(o);zu.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),n.addScaledVector(Py.copy(ku).applyMatrix4(zu),r)}}return n.applyMatrix4(this.bindMatrixInverse)}},bo=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},cl=class extends pn{constructor(t=null,n=1,i=1,s,o,r,a,l,h=vn,u=vn,d,p){super(null,r,a,l,h,u,s,o,d,p),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pu=new Zt,Iy=new Zt,Xr=class e{constructor(t=[],n=[]){this.uuid=os(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),n.length===0)this.calculateInverses();else if(t.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){let i=new Zt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,n=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let o=0,r=t.length;o<r;o++){let a=t[o]?t[o].matrixWorld:Iy;Pu.multiplyMatrices(a,n[o]),Pu.toArray(i,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let n=new Float32Array(t*t*4);n.set(this.boneMatrices);let i=new cl(n,t,t,wn,qn);return i.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=i,this}getBoneByName(t){for(let n=0,i=this.bones.length;n<i;n++){let s=this.bones[n];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,n){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let o=t.bones[i],r=n[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new bo),this.bones.push(r),this.boneInverses.push(new Zt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let n=this.bones,i=this.boneInverses;for(let s=0,o=n.length;s<o;s++){let r=n[s];t.bones.push(r.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}};var Yr=class e extends fn{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Qe(s,0,Math.PI*2);let o=[],r=[],a=[],l=[],h=[],u=1/n,d=new F,p=new Gt,f=new F,m=new F,x=new F,_=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:_=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-_,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:_=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,f.x=g*1,f.y=-_,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let M=0;M<=n;M++){let b=i+M*u*s,S=Math.sin(b),L=Math.cos(b);for(let z=0;z<=t.length-1;z++){d.x=t[z].x*S,d.y=t[z].y,d.z=t[z].x*L,r.push(d.x,d.y,d.z),p.x=M/n,p.y=z/(t.length-1),a.push(p.x,p.y);let I=l[3*z+0]*S,U=l[3*z+1],A=l[3*z+0]*L;h.push(I,U,A)}}for(let M=0;M<n;M++)for(let b=0;b<t.length-1;b++){let S=b+M*t.length,L=S,z=S+t.length,I=S+t.length+1,U=S+1;o.push(L,z,U),o.push(I,U,z)}this.setIndex(o),this.setAttribute("position",new De(r,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var Zr=class e extends fn{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let o=[],r=[],a=[],l=[],h=new F,u=new Gt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=n;d++,p+=3){let f=i+d/n*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),r.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(r[p]/t+1)/2,u.y=(r[p+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ts=class e extends fn{constructor(t=1,n=1,i=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),o=Math.floor(o);let u=[],d=[],p=[],f=[],m=0,x=[],_=i/2,g=0;M(),r===!1&&(t>0&&b(!0),n>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(p,3)),this.setAttribute("uv",new De(f,2));function M(){let S=new F,L=new F,z=0,I=(n-t)/i;for(let U=0;U<=o;U++){let A=[],T=U/o,D=T*(n-t)+t;for(let O=0;O<=s;O++){let q=O/s,K=q*l+a,ot=Math.sin(K),tt=Math.cos(K);L.x=D*ot,L.y=-T*i+_,L.z=D*tt,d.push(L.x,L.y,L.z),S.set(ot,I,tt).normalize(),p.push(S.x,S.y,S.z),f.push(q,1-T),A.push(m++)}x.push(A)}for(let U=0;U<s;U++)for(let A=0;A<o;A++){let T=x[A][U],D=x[A+1][U],O=x[A+1][U+1],q=x[A][U+1];(t>0||A!==0)&&(u.push(T,D,q),z+=3),(n>0||A!==o-1)&&(u.push(D,O,q),z+=3)}h.addGroup(g,z,0),g+=z}function b(S){let L=m,z=new Gt,I=new F,U=0,A=S===!0?t:n,T=S===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,_*T,0),p.push(0,T,0),f.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let K=O/s*l+a,ot=Math.cos(K),tt=Math.sin(K);I.x=A*tt,I.y=_*T,I.z=A*ot,d.push(I.x,I.y,I.z),p.push(0,T,0),z.x=ot*.5+.5,z.y=tt*.5*T+.5,f.push(z.x,z.y),m++}for(let O=0;O<s;O++){let q=L+O,K=D+O;S===!0?u.push(K,K+1,q):u.push(K+1,K,q),U+=3}h.addGroup(g,U,S===!0?1:2),g+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class e extends ts{constructor(t=1,n=1,i=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,n,i,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var In=class e extends fn{constructor(t=1,n=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),h=0,u=[],d=new F,p=new F,f=[],m=[],x=[],_=[];for(let g=0;g<=i;g++){let M=[],b=g/i,S=0;g===0&&r===0?S=.5/n:g===i&&l===Math.PI&&(S=-.5/n);for(let L=0;L<=n;L++){let z=L/n;d.x=-t*Math.cos(s+z*o)*Math.sin(r+b*a),d.y=t*Math.cos(r+b*a),d.z=t*Math.sin(s+z*o)*Math.sin(r+b*a),m.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),_.push(z+S,1-b),M.push(h++)}u.push(M)}for(let g=0;g<i;g++)for(let M=0;M<n;M++){let b=u[g][M+1],S=u[g][M],L=u[g+1][M],z=u[g+1][M+1];(g!==0||r>0)&&f.push(b,S,z),(g!==i-1||l<Math.PI)&&f.push(S,L,z)}this.setIndex(f),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ns=class e extends fn{constructor(t=1,n=.4,i=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:o},i=Math.floor(i),s=Math.floor(s);let r=[],a=[],l=[],h=[],u=new F,d=new F,p=new F;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*o,_=f/i*Math.PI*2;d.x=(t+n*Math.cos(_))*Math.cos(x),d.y=(t+n*Math.cos(_))*Math.sin(x),d.z=n*Math.sin(_),a.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),h.push(m/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,_=(s+1)*(f-1)+m-1,g=(s+1)*(f-1)+m,M=(s+1)*f+m;r.push(x,_,M),r.push(_,g,M)}this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Jr=class extends ki{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ae(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ye=class extends ki{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Tr(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Dy(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Fs=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],o=n[i-1];n:{t:{let r;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<o)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=n[++i],t<s)break t}r=n.length;break e}if(!(t>=o)){let a=n[1];t<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=n[--i-1],t>=o)break t}r=i,i=0;break e}break n}for(;i<r;){let a=i+r>>>1;t<n[a]?r=a:i=a+1}if(s=n[i],o=n[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)n[r]=i[o+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ll=class extends Fs{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,n,i){let s=this.parameterPositions,o=t-2,r=t+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Lh:o=t,a=2*n-i;break;case Ph:o=s.length-2,a=n+s[o]-s[o+1];break;default:o=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:r=t,l=2*i-n;break;case Ph:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let h=(i-n)*.5,u=this.valueSize;this._weightPrev=h/(n-a),this._weightNext=h/(l-i),this._offsetPrev=o*u,this._offsetNext=r*u}interpolate_(t,n,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(i-n)/(s-n),x=m*m,_=x*m,g=-p*_+2*p*x-p*m,M=(1+p)*_+(-1.5-2*p)*x+(-.5+p)*m+1,b=(-1-f)*_+(1.5+f)*x+.5*m,S=f*_-f*x;for(let L=0;L!==a;++L)o[L]=g*r[u+L]+M*r[h+L]+b*r[l+L]+S*r[d+L];return o}},hl=class extends Fs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,u=(i-n)/(s-n),d=1-u;for(let p=0;p!==a;++p)o[p]=r[h+p]*d+r[l+p]*u;return o}},ul=class extends Fs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(n,this.TimeBufferType),this.values=Tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ll(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case zr:n=this.InterpolantFactoryMethodDiscrete;break;case qc:n=this.InterpolantFactoryMethodLinear;break;case Ca:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<t;)++o;for(;r!==-1&&i[r]>n;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(s!==void 0&&Dy(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,h=t[a],u=t[a+1];if(h!==u&&(a!==1||h!==t[0]))if(s)l=!0;else{let d=a*i,p=d-i,f=d+i;for(let m=0;m!==i;++m){let x=n[d+m];if(x!==n[p+m]||x!==n[f+m]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let d=a*i,p=r*i;for(let f=0;f!==i;++f)n[p+f]=n[d+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*i,l=r*i,h=0;h!==i;++h)n[l+h]=n[a+h];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=qc;var es=class extends Dn{constructor(t,n,i){super(t,n,i)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=zr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Dn{};dl.prototype.ValueTypeName="color";var pl=class extends Dn{};pl.prototype.ValueTypeName="number";var fl=class extends Fs{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),h=t*a;for(let u=h+a;h!==u;h+=4)bt.slerpFlat(o,0,r,h-a,r,h,l);return o}},$r=class extends Dn{InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Dn{constructor(t,n,i){super(t,n,i)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=zr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Dn{};ml.prototype.ValueTypeName="vector";var Iu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},gl=class{constructor(t,n,i){let s=this,o=!1,r=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=h.length;d<p;d+=2){let f=h[d],m=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},Uy=new gl,So=class{constructor(t){this.manager=t!==void 0?t:Uy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,o){i.load(t,s,n,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};So.DEFAULT_MATERIAL_NAME="__DEFAULT";var yl=class extends So{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let o=this,r=Iu.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){n&&n(r),o.manager.itemEnd(t)},0),r;let a=xo("img");function l(){u(),Iu.add(t,this),n&&n(this),o.manager.itemEnd(t)}function h(d){u(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}};var wo=class extends So{constructor(t){super(t)}load(t,n,i,s){let o=new pn,r=new yl(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,n!==void 0&&n(o)},i,s),o}},Qr=class extends sn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},jr=class extends Qr{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},oc=new Zt,Du=new F,Uu=new F,_l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Du.setFromMatrixPosition(t.matrixWorld),n.position.copy(Du),Uu.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Uu),n.updateMatrixWorld(),oc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xl=class extends _l{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends Qr{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new xl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pl="\\[\\]\\.:\\/",Ny=new RegExp("["+Pl+"]","g"),Il="[^"+Pl+"]",Fy="[^"+Pl.replace("\\.","")+"]",Oy=/((?:WC+[\/:])*)/.source.replace("WC",Il),By=/(WCOD+)?/.source.replace("WCOD",Fy),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),Hy=new RegExp("^"+Oy+By+Vy+Gy+"$"),Wy=["material","materials","bones","map"],vl=class{constructor(t,n,i){let s=i||Ie.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ie=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(t){let n=Hy.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);Wy.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,o=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let r=t[s];if(r===void 0){let h=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=vl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);var Nu=new Zt,Eo=class{constructor(t,n,i=0,s=1/0){this.ray=new Qi(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Nu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(t,n=!0,i=[]){return Ml(t,this,i,n),i.sort(Fu),i}intersectObjects(t,n=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Ml(t[s],this,i,n);return i.sort(Fu),i}};function Fu(e,t){return e.distance-t.distance}function Ml(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let o=e.children;for(let r=0,a=o.length;r<a;r++)Ml(o[r],t,n,!0)}}var Ao=class{constructor(t=1,n=0,i=0){return this.radius=t,this.phi=n,this.theta=i,this}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qe(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ta=class extends ci{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);var ld={type:"change"},Ul={type:"start"},ud={type:"end"},sa=new Qi,hd=new Pn,qy=Math.cos(70*td.DEG2RAD),Ze=new F,mn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dl=1e-6,oa=class extends ta{constructor(t,n=null){super(t,n),this.state=be.NONE,this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new bt,this._lastTargetPosition=new F,this._quat=new bt().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ao,this._sphericalDelta=new Ao,this._scale=1,this._panOffset=new F,this._rotateStart=new Gt,this._rotateEnd=new Gt,this._rotateDelta=new Gt,this._panStart=new Gt,this._panEnd=new Gt,this._panDelta=new Gt,this._dollyStart=new Gt,this._dollyEnd=new Gt,this._dollyDelta=new Gt,this._dollyDirection=new F,this._mouse=new Gt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yy.bind(this),this._onPointerDown=Xy.bind(this),this._onPointerUp=Zy.bind(this),this._onContextMenu=e_.bind(this),this._onMouseWheel=$y.bind(this),this._onKeyDown=Qy.bind(this),this._onTouchStart=jy.bind(this),this._onTouchMove=t_.bind(this),this._onMouseDown=Ky.bind(this),this._onMouseMove=Jy.bind(this),this._interceptControlDown=n_.bind(this),this._interceptControlUp=i_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ld),this.update(),this.state=be.NONE}update(t=null){let n=this.object.position;Ze.copy(n).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),n.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=Ze.length();r=this._clampDistance(a*this._scale);let l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let h=new F(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),r=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(sa.origin.copy(this.object.position),sa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sa.direction))<qy?this.object.lookAt(this.target):(hd.setFromNormalAndCoplanarPoint(this.object.up,this.target),sa.intersectPlane(hd,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Dl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dl||this._lastTargetPosition.distanceToSquared(this.target)>Dl?(this.dispatchEvent(ld),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){Ze.setFromMatrixColumn(n,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,n){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(n,1):(Ze.setFromMatrixColumn(n,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let o=Ze.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*n*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=n-i.top,r=i.width,a=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/n.clientHeight),this._rotateUp(mn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/n.clientHeight),this._rotateUp(mn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+n.x)*.5,a=(t.pageY+n.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new Gt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){let n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Xy(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e)))}function Yy(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Zy(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ud),this.state=be.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function Ky(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=be.DOLLY;break;case is.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=be.ROTATE}break;case is.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Ul)}function Jy(e){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function $y(e){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(e.preventDefault(),this.dispatchEvent(Ul),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(ud))}function Qy(e){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(e)}function jy(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=be.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=be.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Ul)}function t_(e){switch(this._trackPointer(e),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=be.NONE}}function e_(e){this.enabled!==!1&&e.preventDefault()}function n_(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function i_(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}async function pd(e){let t=await fetch(e);if(e.endsWith(".txt")){let g=Uint8Array.from(atob(await t.text()),M=>M.charCodeAt(0));t=new Response(new Blob([g]).stream().pipeThrough(new DecompressionStream("gzip")))}let n=await t.arrayBuffer(),i=new Uint32Array(n,0,1)[0],s=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i))),o=4+i,r=(g,M)=>{let b=new g(n,o,M);return o+=b.byteLength+(-b.byteLength%4+4)%4,b},a=new fn;a.setIndex(new Ve(r(Uint32Array,s.nt),1));let l=r(Int16Array,s.nv*3),h=new Float32Array(s.nv*3);for(let g=0;g<h.length;g++)h[g]=l[g]*s.olcek;a.setAttribute("position",new Ve(h,3)),a.setAttribute("normal",new Ve(r(Int8Array,s.nv*4),4,!0));let u=r(Uint8Array,s.nv*4),d=new Float32Array(s.nv*3),p=g=>g<.04045?g/12.92:((g+.055)/1.055)**2.4;for(let g=0;g<s.nv;g++)for(let M=0;M<3;M++)d[g*3+M]=p(u[g*4+M]/255);a.setAttribute("color",new Ve(d,3)),a.setAttribute("skinIndex",new Ve(r(Uint8Array,s.nv*4),4)),a.setAttribute("skinWeight",new Ve(r(Uint8Array,s.nv*4),4,!0)),a.setAttribute("uv",new Ve(r(Uint16Array,s.nv*2),2,!0)),a.userData.kas=s.kas?r(Uint8Array,s.nv*4):null,a.setAttribute("isik",new Ve(new Float32Array(s.nv*2),2));let f=e.replace(/\.\w+$/,""),[m,x]=await Promise.all(["-ten.webp","-kabart.webp"].map(g=>new wo().loadAsync(f+g))),_=await new wo().loadAsync(f+"-dikis.webp").catch(()=>null);return m.colorSpace=un,m.anisotropy=8,_&&(_.anisotropy=8),new Fl(s,a,{map:m,bumpMap:x},_)}var dd={acik:[1.3,1.5,1.85],"":[1,1,1],esmer:[.58,.45,.38],koyu:[.21,.15,.13]},fd={value:new F(1,1,1)};function md(e){fd.value.set(...dd[e]||dd[""])}var s_={kurk:{roughness:.85},boynuz:{roughness:.4},ten:{roughness:.55,bumpScale:2.2},kumas:{roughness:.8}},Fl=class{constructor(t,n,i,s=null){this.j=t,this.kil=!!s,this.kiz=!!t.goz.kirpik,this.guc={value:0},this.kok=new N;let o=t.head.map(h=>new F(...h));this.H=o,this.k={};let r=t.bones.map((h,u)=>{let d=new bo;return d.name=h,this.k[h]=d,d.position.copy(o[u]),t.parent[u]>=0&&d.position.sub(o[t.parent[u]]),d});r.forEach((h,u)=>t.parent[u]>=0&&r[t.parent[u]].add(h));let a=[];t.groups.forEach(([h,u,d,p],f)=>{n.addGroup(d,p,f);let m=this.kil&&u==="ten",x=this.kil&&/^(sort|sortic|ust|kemer|biye)$/.test(h)?new Ye({color:h==="biye"?4474701:1776928,roughness:.82}):new Ye({vertexColors:!0,...s_[u],...u==="ten"&&i});this.kil&&/^(logo|bileklik)/.test(h)&&(x.visible=!1),x.onBeforeCompile=_=>{_.uniforms.guc=this.guc,u==="ten"&&(_.uniforms.ten=fd),m&&(_.uniforms.dikis={value:s}),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 isik;
varying vec2 vIsik;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vIsik = isik;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform float guc;
varying vec2 vIsik;`+(m?`
uniform sampler2D dikis;`:"")+(u==="ten"?`
uniform vec3 ten;`:"")).replace("#include <color_fragment>",`#include <color_fragment>
${m?`/* the muscles' seams on the skin; the dark fur at the neck gets none */
float lum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
float kurk = smoothstep(0.2, 0.11, lum);
float dk = texture2D(dikis, vMapUv).r * (1.0 - kurk);`:"float dk = 0.0;"}
${u==="ten"?`/* the picked skin tone (the fur stays as drawn) */
float lumT = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
float satT = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)) - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
diffuseColor.rgb *= mix(vec3(1.0), ten, (1.0 - smoothstep(0.2, 0.11, lumT)) * smoothstep(0.05, 0.14, satT)); // not the fur, not the white socks`:""}
float ana = smoothstep(0.1, 0.34, vIsik.x) * guc;
float yar = smoothstep(0.1, 0.34, vIsik.y) * guc * (1.0 - ana);
float cizgi = (1.0 - smoothstep(0.0, 0.075, abs(max(vIsik.x, vIsik.y) - 0.19))) * step(0.02, guc);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.80, 0.045, 0.03), ana * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.46, 0.05), yar * 0.8);
diffuseColor.rgb *= 1.0 - 0.45 * cizgi;
diffuseColor.rgb *= 1.0 - 0.55 * dk;
float yak = ana;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(0.46, 0.02, 0.01) * yak * yak + vec3(0.3, 0.1, 0.0) * yar * yar * 0.6;`)},a.push(x)});let l=this.mesh=new qr(n,a);l.add(r[0]),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.updateMatrixWorld(!0),l.bind(new Xr(r)),this.kok.add(l),this.kok.position.y=-t.zemin,this.gozler(t.goz,o[t.bones.indexOf("head")]),this.kil&&this.k.head.scale.setScalar(.8)}gozler({p:t,r:n,kirpik:i,kapak:s},o){this.goz=[],this.acik=i?-1.12:-.95,this.kapak=[],this.isik=[];for(let r of[1,-1]){let a=new N;a.position.set(t[0]*r-o.x,t[1]-o.y,t[2]-o.z);let l=new Pe(new In(n,28,20),new Ye({color:16513007,roughness:.25})),h=new N,u=new Pe(new In(n*1.012,28,14,0,7,0,.98),new Ye({color:3808528,roughness:.15}));u.rotation.x=Math.PI/2;let d=new Pe(new In(n*1.02,24,10,0,7,0,.62),new Ye({color:853765,roughness:.1}));d.rotation.x=Math.PI/2,h.add(u,d),h.rotation.y=-.1*r;let p=new Pe(new In(n*.17,12,8),new ji({color:16777215}));p.position.set(n*.3,n*.36,n*.86);let f=new Pe(new In(n*.08,10,6),new ji({color:16777215}));f.position.set(-n*.28,-n*.26,n*.95);let m=new Pe(new In(n*1.07,28,14,0,Math.PI*2,0,Math.PI/2),new Ye({color:s||7619370,roughness:.85,side:2}));if(m.rotation.x=this.acik,m.rotation.z=-.12*r,i){let x=new Ye({color:2363658,roughness:.7}),_=new Pe(new Ns(n*1.07,n*.075,8,40,Math.PI*.86),x);_.rotation.set(Math.PI/2,0,Math.PI*.07),m.add(_);for(let[g,M]of[[.45,.34],[.78,.44],[1.1,.5]]){let b=new F(Math.sin(g)*r,0,Math.cos(g)),S=b.clone().add(new F(.35*r,.35,0)).normalize(),L=new Pe(new Kr(n*.1,n*M*1.2,8),x);L.quaternion.setFromUnitVectors(new F(0,1,0),S),L.position.copy(b).multiplyScalar(n*1.07).addScaledVector(S,n*M*.5),m.add(L)}}a.add(l,h,p,f,m),this.k.head.add(a),this.goz.push(h),this.kapak.push(m),this.isik.push(p,f)}}kasYak(t,n=!1){let i=this.mesh.geometry.userData.kas,s=this.mesh.geometry.attributes.isik;if(i)for(let o=0,r=0;r<s.count;r++,o+=4){let a=0,l=0;for(let h of[o,o+2]){let u=t[i[h]]||0,d=i[h+1]/255;!n||u>=1?a+=u*d:l+=Math.min(1,u*2)*d}s.array[r*2]=a,s.array[r*2+1]=l}s.needsUpdate=!0,this.capaKur()}capaKur(){if(this.capa)return;let t=this.mesh.geometry.userData.kas,n=this.mesh.geometry.attributes.position;if(this.capa={},!t)return;let i={};for(let s=0,o=0;o<n.count;o++,s+=4)for(let r of[s,s+2]){if(t[r+1]<200)continue;let a=n.getX(o)>=0?0:1;(i[t[r]]||=[[],[]])[a].push([o,t[r+1]])}for(let s in i)this.capa[s]=i[s].filter(o=>o.length).map(o=>{let r=Math.max(...o.map(u=>u[1]))-12;o=o.filter(u=>u[1]>=r).map(u=>u[0]);let a=[0,0,0];for(let u of o)for(let d=0;d<3;d++)a[d]+=n.getComponent(u,d)/o.length;let l=o[0],h=1/0;for(let u of o){let d=(n.getX(u)-a[0])**2+(n.getY(u)-a[1])**2+(n.getZ(u)-a[2])**2;d<h&&([l,h]=[u,d])}return l})}kirp(t){for(let n of this.kapak)n.rotation.x=this.acik+t*2.1;for(let n of this.isik)n.visible=t<.4}sifirla(){for(let t of this.mesh.skeleton.bones)t.quaternion.identity();this.k.root.position.copy(this.H[0])}don(t,n,i=0,s=0){let o=Math.PI/180;this.k[t].quaternion.multiply(new bt().setFromEuler(new Je(n*o,i*o,s*o,"YXZ")))}yonelt(t,n,i,s,o,r=0){let a=this.j.bones.indexOf.bind(this.j.bones),l=this.H[a(n)].clone().sub(this.H[a(t)]).normalize(),h=new F(i,s,o).normalize(),u=new bt().setFromAxisAngle(h,r*Math.PI/180).multiply(new bt().setFromUnitVectors(l,h)),d=new bt;for(let p=this.k[t].parent;p&&p.isBone;p=p.parent)d.premultiply(p.quaternion);this.k[t].quaternion.copy(d.invert().multiply(u))}burk(t,n,i){let s=this.j.bones.indexOf.bind(this.j.bones),o=this.H[s(n)].clone().sub(this.H[s(t)]).normalize();this.k[t].quaternion.multiply(new bt().setFromAxisAngle(o,i*Math.PI/180))}yumruk(t,n){for(let i of n?[n]:[".L",".R"]){let{u:s,f:o,avuc:r}=this.el(i),a=(u,d,p)=>new F().addScaledVector(o,u).addScaledVector(r,d).addScaledVector(s,p).normalize(),l=[a(.75,.55,-.35),a(.75,.75,.05),a(.45,.45,.75)].map((u,d)=>{let p=this.h("finger1-"+(d+1)+i),f=d<2?this.h("finger1-"+(d+2)+i):p.clone().multiplyScalar(2).sub(this.h("finger1-2"+i));return new bt().setFromUnitVectors(f.clone().sub(p).normalize(),u)}),h=new bt;l.forEach((u,d)=>{let p=new bt().slerpQuaternions(new bt,u,t);this.k["finger1-"+(d+1)+i].quaternion.copy(h.clone().invert().multiply(p)),h.copy(p)});for(let u=2;u<6;u++)for(let d=1;d<4;d++)this.k["finger"+u+"-"+d+i].quaternion.setFromAxisAngle(s,(i===".L"?1:-1)*t*[1.3,1.6,.9][d-1])}}h(t){return this.H[this.j.bones.indexOf(t)]}dq(t){let n=new bt;for(let i=this.k[t];i&&i.isBone;i=i.parent)n.premultiply(i.quaternion);return n}dp(t,n=new F){for(let i=this.k[t];i&&i.isBone;i=i.parent)n.applyQuaternion(i.quaternion).add(i.position);return n}tasi(t,n,i,s){return this.dp(t,new F(n,i,s).sub(this.h(t)))}dunyaKoy(t,n){let i=this.k[t].parent,s=i&&i.isBone?this.dq(i.name):new bt;this.k[t].quaternion.copy(s.invert().multiply(n))}uzan(t,n,i,s,o,r){let[a,l,h]=[t,n,i].map(I=>this.h(I)),u=l.clone().sub(a),d=h.clone().sub(l),p=this.dp(t),f=s.clone().sub(p),[m,x]=[u.length(),d.length()],_=Math.min(f.length(),(m+x)*.9985),g=f.normalize(),M=(m*m-x*x+_*_)/(2*_),b=Math.sqrt(Math.max(m*m-M*M,0)),S=o.clone().addScaledVector(g,-o.dot(g)).normalize(),L=p.clone().addScaledVector(g,M).addScaledVector(S,b),z=p.clone().addScaledVector(g,_);this.dunyaKoy(t,Nl(u,r,L.clone().sub(p),S)),this.dunyaKoy(n,Nl(d,r,z.clone().sub(L),S))}bacak(t,n,i,s=0){this.uzan("upperleg01"+t,"lowerleg01"+t,"foot"+t,n,i,new F(0,0,1)),this.dunyaKoy("foot"+t,new bt().setFromAxisAngle(new F(0,1,0),s))}el(t){if(this.eller??={},this.eller[t])return this.eller[t];let n=p=>this.h(p+t),i=n("wrist"),s=n("finger5-1").clone().sub(n("finger2-1")).normalize(),o=n("finger3-1").clone().sub(i);o.addScaledVector(s,-o.dot(s)).normalize();let r=s.clone().cross(o).multiplyScalar(t===".L"?1:-1),a=new F;for(let p of[2,3,4,5])a.add(n("finger"+p+"-1"));a.multiplyScalar(.25).sub(i).addScaledVector(r,.31).addScaledVector(o,-.2);let l=n("upperarm01"),h=n("lowerarm01"),u=i.clone().sub(l).normalize(),d=h.clone().sub(l);return d.addScaledVector(u,-d.dot(u)).normalize(),this.eller[t]={u:s,f:o,avuc:r,g:a,e:d,uz:i.clone().sub(n("lowerarm01")).normalize()}}tut(t,n,i,s,o){let r=this.el(t),a=Nl(r.f,r.u,s,i),l=n.clone().sub(r.g.clone().applyQuaternion(a));this.uzan("upperarm01"+t,"lowerarm01"+t,"wrist"+t,l,o,r.e);let h=this.dq("lowerarm01"+t).invert().multiply(a),u=new F(h.x,h.y,h.z),d=r.uz.clone().multiplyScalar(u.dot(r.uz)),p=new bt(d.x,d.y,d.z,h.w).normalize();this.k["lowerarm02"+t].quaternion.slerpQuaternions(new bt,p,.6),this.dunyaKoy("wrist"+t,a)}};function Nl(e,t,n,i){let s=(o,r)=>{let a=o.clone().normalize(),l=a.clone().cross(r).normalize();return new Zt().makeBasis(a,l.clone().cross(a),l)};return new bt().setFromRotationMatrix(s(n,i).multiply(s(e,t).transpose()))}var c=(e,t,n)=>new F(e,t,n),C=Math.PI/180,v=(e,t,n)=>e+(t-e)*n,at=e=>e*e*(3-2*e),R=[[".L",1],[".R",-1]],y={celik:new Ye({color:12173764,roughness:.32,metalness:.75}),koyu:new Ye({color:2304043,roughness:.55,metalness:.3}),lastik:new Ye({color:2896694,roughness:.9}),govde:new Ye({color:4015946,roughness:.5,metalness:.35}),minder:new Ye({color:2042163,roughness:.7}),kablo:new Ye({color:1382426,roughness:.6}),mavi:new Ye({color:2312649,roughness:.75}),kirmizi:new Ye({color:12855595,roughness:.75})};function je(e,t,n=0,i=0,s=0){let o=new Pe(e,t);return o.position.set(n,i,s),o.castShadow=o.receiveShadow=!0,o}var V=(e,t,n,i,s,o,r="x")=>{let a=je(new ts(e,e,t,28),n,i,s,o);return r==="x"&&(a.rotation.z=Math.PI/2),r==="z"&&(a.rotation.x=Math.PI/2),a},k=(e,t,n,i,s,o,r)=>je(new hi(e,t,n),i,s,o,r);function Qt(e,t,n,i){let s=new N,o=[[.28,-t/2],[e*.52,-t/2],[e*.56,-t*.32],[e*.8,-t*.32],[e*.84,-t/2],[e*.97,-t/2],[e,-t*.36],[e,t*.36],[e*.97,t/2],[e*.84,t/2],[e*.8,t*.32],[e*.56,t*.32],[e*.52,t/2],[.28,t/2]].map(([a,l])=>new Gt(a,l)),r=je(new Yr(o,56),n);return r.rotation.z=Math.PI/2,s.add(r,V(.34,t*1.04,y.celik,0,0,0)),s.position.x=i,s}function Nn(){let e=new N;e.add(V(.13,13.2,y.celik,0,0,0));for(let t of[1,-1])e.add(V(.24,4,y.celik,t*8.5,0,0),V(.4,.2,y.celik,t*6.6,0,0)),e.add(Qt(2.25,.62,y.mavi,t*7.1),Qt(1.75,.42,y.lastik,t*7.66),V(.36,.3,y.koyu,t*8.05,0,0));return e}function me(e=1){let t=new N;t.add(V(.15,1.5,y.celik,0,0,0));for(let n of[1,-1])t.add(je(new ts(.62*e,.62*e,.75*e,6).rotateZ(Math.PI/2),y.lastik,n*(.68+.375*e),0,0)),t.add(je(new ts(.4*e,.4*e,.02,24).rotateZ(Math.PI/2),y.celik,n*(.69+.75*e),0,0));return t}var mt=e=>e.h("foot.L").y;function ke(e,t,n=10,i=0,s=.18){for(let[o,r]of R)e.bacak(o,c(t*r,mt(e),i),c(s*r,0,1),n*r*C)}function yt(e,t,n,i){e.don("root",t);let s=c(0,e.h("upperleg01.L").y,e.h("upperleg01.L").z),o=e.h("root").clone().sub(s).applyAxisAngle(c(1,0,0),t*C);e.k.root.position.copy(s.add(c(0,-n,i)).add(o))}var X=(e,t)=>{e.don("neck01",t*.3),e.don("neck02",t*.3),e.don("head",t*.4)};function ct(e,t,n=0){for(let i=0;i<5;i++)e.don("kuyruk"+i,n*(i?.4:1)+(i?3*Math.sin(t*1.1-i*.6):0),0,(i?6:2)*Math.sin(t*1.7-i*.7))}var it=(e,t,n)=>e.kiz&&[0,1,2].forEach(i=>e.don("sac"+i,t*[.5,.3,.2][i]+2*Math.sin(n*1.9-i*.7),0,3*Math.sin(n*1.3-i*.8))),Y=(e,t,n=0)=>R.forEach(([i,s])=>e.don("clavicle"+i,0,-n*s,t*s)),nt=(e,t)=>e.dp("upperarm01"+t),wt=e=>e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L"))+e.h("wrist.L").distanceTo(e.h("lowerarm01.L"));function Vs(e,t,n){yt(e,t,v(.1,.55,n),v(.1,-2,at(n))),e.don("spine03",v(0,-3,n)),e.don("spine01",v(0,-4,n));for(let[i,s]of R)e.bacak(i,c(1.6*s,mt(e),0),c(.12*s,0,1),8*s*C);Y(e,v(-5,-2,n),-5)}function Ue(e,t,n,i){let s=e.dp("lowerleg01.L"),o=e.dp("upperleg01.L"),r=t>s.y?v(s.z,o.z,(t-s.y)/(o.y-s.y))+i:v(0,s.z,(t-mt(e))/(s.y-mt(e)))+i-.1;return Math.max(r,n.z-.2)}var o_=c(1,0,0),on=e=>e.j.zemin,xd=e=>c(0,e.h("upperleg01.L").y,e.h("upperleg01.L").z);function Ol(e=1.7,t=0){let n=new N;n.add(V(.13,13.2-2*t,y.celik,0,0,0));for(let i of[1,-1])n.add(V(.24,4,y.celik,i*(8.5-t),0,0),V(.4,.2,y.celik,i*(6.6-t),0,0),Qt(e,.62,y.mavi,i*(7.1-t)),Qt(e*.78,.42,y.lastik,i*(7.66-t)),V(.36,.3,y.koyu,i*(8.05-t),0,0));return n}function Bl(e,t,n,i,s){let o=(i+s)/2;e.add(k(2.1,.55,s-i,y.minder,0,n-.28,o),k(.5,.3,s-i-1.6,y.govde,0,n-.7,o));for(let r of[i+1.1,s-1.1])e.add(k(.45,n-t-.7,.45,y.govde,0,(n-.7+t)/2,r),k(2.6,.3,.5,y.govde,0,t+.15,r))}function vd(e,t,n){e.don("root",t);let i=e.h("root").clone().sub(xd(e)).applyAxisAngle(o_,t*C);e.k.root.position.copy(n.clone().add(i))}function Vl(e,t,n,i){let s=t.clone().normalize(),o=n.clone().addScaledVector(s,-n.dot(s)).normalize(),r=new bt().setFromRotationMatrix(new Zt().makeBasis(s.clone().cross(o),s,o));return e.k.root.quaternion.copy(r),e.k.root.position.copy(i.clone().add(e.h("root").clone().sub(xd(e)).applyQuaternion(r))),r}var gd=e=>e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L"))+e.h("lowerleg01.L").distanceTo(e.h("foot.L")),Gl=(e,t,n,i,s)=>e.tut(t,i,c(n,0,.1),c(-.1*n,0,1),s),Co=4.3;function Hl(e,t,n,i){let s=n*C,o=c(0,-Math.sin(s),Math.cos(s)),r=c(0,Math.cos(s),Math.sin(s)),a=t.clone().addScaledVector(o,Co).addScaledVector(r,i);return vd(e,-90+n,a),{H:a,dir:o,n:r}}var zo=(e,t,n,i=0)=>e.dunyaKoy("foot"+t,new bt().setFromEuler(new Je(n*C,i*C,0,"YXZ")));function Ri(e,t=0,n=on(e),i=c(0,n,-4.6),s=0){let{H:o}=Hl(e,i,s,e.kiz?.85:.8);return e.don("spine03",3),e.don("spine01",e.kiz?12:4),t&&(e.don("spine04",t*.12),e.don("spine03",t*.2),e.don("spine02",t*.4),e.don("spine01",t*.28)),e.don("kuyruk0",-60,-70,0),e.kiz&&e.don("sac0",-70,0,25),Y(e,-4,-8),o}var Ro=30;function yd(e){let n=on(e)+3.9,i=Ro*C,s=c(0,-Math.sin(i),Math.cos(i)),o=c(0,Math.cos(i),Math.sin(i)),r=c(0,n+1.15,-.2);return{C:r.clone().addScaledVector(s,-Co).addScaledVector(o,-(e.kiz?.85:.8)),H0:r,dir:s,n:o,ys:n}}function _d(e,t,n,i,s,o){let r=on(e),a=s!==0,l=-.5,h=v(5,11,t),u=r+v(a?8.2:8,5.3,at(t))+(e.kiz?-.1:0);vd(e,h,c(0,u,l)),e.don("spine03",v(0,-3,t)),e.don("spine01",v(0,-3,t));let d=l+3.8;e.bacak(".L",c(1.1,mt(e),d),c(.1,0,1),6*C);let p=c(-1,a?s:r+1.25,o);e.bacak(".R",p,c(0,-1,.1),0),a?zo(e,".R",160):(zo(e,".R",62),e.don("toe1-1.R",-48)),Y(e,-3,-2);let f=wt(e);R.forEach(([m,x],_)=>{let g=nt(e,m),M=c(g.x+.6*x,g.y-f-.45,g.z+.15);e.tut(m,M,c(0,0,-1),c(0,-1,0),c(.4*x,.1,-1)),i.ds[_].position.copy(e.dp("wrist"+m,e.el(m).g.clone())),i.ds[_].quaternion.setFromUnitVectors(c(1,0,0),c(0,0,1))}),e.yumruk(1),X(e,-h*.7),ct(e,n,-h*.35),it(e,-h*.4,n)}var r_={hip_thrust:{tempo:[1.3,.5,1.5,.3],kamera:[1,4.6,6,-1.8,9.2],kapak:[1,1],kur(e){let t=new N,n=on(e),i=n+3.9,s=Ol(1.3);return s.add(V(.62,3.2,y.koyu,0,0,0)),t.add(s),t.add(k(2.1,.55,4.4,y.minder,0,i-.28,-7.5),k(.5,.3,3.6,y.govde,0,i-.7,-7.5)),t.add(k(.5,i-n-.7,.5,y.govde,0,(i-.7+n)/2,-5.9),k(.5,i-n-.7,.5,y.govde,0,(i-.7+n)/2,-9.1)),t.add(k(2.6,.3,.5,y.govde,0,n+.15,-5.9),k(2.6,.3,.5,y.govde,0,n+.15,-9.1)),{g:t,bar:s,top:i,z0:n}},poz(e,t,n,i){let s=v(21,-3,at(t)),o=e.kiz?.85:.8,r=c(0,i.top,-5.8),{H:a,dir:l,n:h}=Hl(e,r,s,o);e.don("spine03",3);let u=-5.8+Co+4.3;for(let[p,f]of R)e.bacak(p,c((e.kiz?1.5:1.8)*f,mt(e),u),c(.15*f,1,.1),8*f*C);Y(e,-4,-10);let d=a.clone().addScaledVector(h,1.55).addScaledVector(l,.1);i.bar.position.copy(d);for(let[p,f]of R)e.tut(p,d.clone().add(c((e.kiz?2.6:3)*f,0,0)),c(f,0,0),c(0,1,.1),c(.5*f,-.5,1));e.yumruk(1),X(e,v(10,18,t)),ct(e,0,20),e.kiz&&e.don("sac0",-70,0,25)}},kopru:{tempo:[1.2,.6,1.4,.4],kamera:[.9,2.5,4,-2,7.8],kapak:[1,1],kur:()=>({g:new N}),poz(e,t,n,i){let s=on(e),o=v(0,-30,at(t)),r=e.kiz?.85:.8,a=c(0,s,-4.6);a.y+=-.25*Math.abs(o)/30;let{H:l}=Hl(e,a,o,r);e.don("spine03",3),e.don("spine01",-o*.7),e.don("spine02",-o*.2);let h=-4.6+Co+4.1;for(let[u,d]of R)e.bacak(u,c((e.kiz?1.5:1.8)*d,mt(e),h),c(.2*d,1,.3),6*d*C);Y(e,-4,-8);for(let[u,d]of R)Gl(e,u,d,c(d*(e.kiz?2.9:3.3),s+.1,-4.6+Co+.9),c(.5*d,-1,-.2));e.yumruk(.08),X(e,-o*.2),e.don("kuyruk0",-60,-70,0),e.kiz&&e.don("sac0",-70,0,25)}},plank:{tempo:[1.8,.4,1.8,.4],kamera:[1.15,3,5.4,-.4,10.8],kapak:[.5,1.15],kur:()=>({g:new N}),poz(e,t,n,i){let s=on(e),o=gd(e)*.998,r=c(0,s+1.25,-8.2),a=Math.sin(n*1.5)*.5+.5;e.don("spine02",-1*t-a*.5),e.don("spine03",-1*t);let l=s+3.25+.06*t;Y(e,v(-1,3,t),v(8,12,t));let h=.15;for(let p=0;p<4;p++){Vl(e,c(0,Math.sin(h),Math.cos(h)),c(0,-Math.cos(h),Math.sin(h)),r.clone().add(c(0,Math.sin(h),Math.cos(h)).multiplyScalar(o)));let f=e.dp("upperarm01.L");h=Math.max(.02,Math.min(.4,h+(l-f.y)/13))}for(let[p,f]of R)e.bacak(p,c(.75*f,r.y,r.z),c(.1*f,-1,.1),0),e.dunyaKoy("foot"+p,new bt().setFromAxisAngle(c(1,0,0),62*C)),e.don("toe1-1"+p,-48);let u=e.dp("upperarm01.L"),d=e.kiz?1.9:2.2;for(let[p,f]of R)Gl(e,p,f,c(d*f,s+.12,u.z+3.35),c(.2*f,-1,-.3));e.yumruk(.08),X(e,-38),ct(e,n,-30),it(e,-20,n)}},yan_plank:{tempo:[1.6,.5,1.6,.4],kamera:[1.2,6,7.2,-1.2,10.8],kapak:[.5,1.2],kur:()=>({g:new N}),poz(e,t,n,i){let s=on(e),o=gd(e)*.998,r=Math.sin(n*1.5)*.5+.5;e.don("spine02",-r*.5),Y(e,v(-2,2,t),6);let a=c(1,0,0),l=.2,h;for(let g=0;g<4;g++){let M=c(0,Math.sin(l),Math.cos(l)),b=M.clone().cross(a).normalize(),L=c(.4,s+.8,-8).clone().addScaledVector(M,o).addScaledVector(b,1.1*1);h=Vl(e,M,a,L);let z=e.dp("upperarm01.R");l=Math.max(.03,Math.min(.45,l+(s+3.1+.06*t-z.y)/13))}let d=c(0,Math.sin(l),Math.cos(l)).clone().cross(a).normalize(),p=c(.4,s+.8,-8),f=p.clone().add(c(.2,1.35,.35));e.bacak(".R",p,c(1,0,0),0),e.bacak(".L",f,c(1,.2,0),0);for(let g of[".L",".R"])e.dunyaKoy("foot"+g,h.clone());let m=e.dp("upperarm01.R"),x=e.dp("upperarm01.L");e.tut(".R",c(m.x+3.45,s+.12,m.z),c(0,0,1),c(1,0,0),c(-.3,-1,0)),e.yumruk(.08,".R");let _=wt(e)*.985+.9;e.tut(".L",c(x.x+.1,x.y+_,x.z),c(0,0,-1),c(0,1,0),c(.4,.1,.3)),e.yumruk(.08,".L"),X(e,0),ct(e,n,0),e.kiz&&it(e,0,n)}},deadbug:{tempo:[1.6,.3,1.6,.3],kamera:[.9,3.2,4.9,-.8,10.6],kapak:[.7,.9],kur:()=>({g:new N}),poz(e,t,n,i){let s=on(e);i.yan??=1,i.sd>.3&&t<.02&&(i.yan=-i.yan),i.sd=t;let o=Ri(e),r=e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),a=e.h("lowerleg01.L").distanceTo(e.h("foot.L")),l=at(t);for(let[u,d]of R){let p=d===i.yan,f=c(1.1*d,o.y,o.z),m=Math.hypot(r,a)*1,x=p?v(m,(r+a)*.985,l):m,_=p?v(Math.atan2(r,a),12*C,l):Math.atan2(r,a),g=f.clone().add(c((e.kiz?.4:.7)*d,Math.sin(_)*x,Math.cos(_)*x));e.bacak(u,g,c(.15*d,.6,-.8*(1-l*(p?1:0))),0),zo(e,u,-90,5*d)}let h=wt(e)*.985+.85;for(let[u,d]of R){let p=d===-i.yan,f=nt(e,u),m=p?v(0,82,l)*C:0,x=c(-.04*d,Math.cos(m),-Math.sin(m)).normalize();e.tut(u,f.clone().addScaledVector(x,h),c(0,0,1),x,c(.5*d,.1,.3))}e.yumruk(.7),X(e,0)}},mekik:{tempo:[1.3,.4,1.5,.3],kamera:[.9,3,4.4,-1.8,8.6],kapak:[1,1],kur:()=>({g:new N}),poz(e,t,n,i){let s=v(0,34,at(t)),o=Ri(e,s);for(let[a,l]of R)e.bacak(a,c((e.kiz?1.5:1.8)*l,mt(e),o.z+4.2),c(.15*l,1,.2),6*l*C);X(e,s*.35);let r=e.dq("head");for(let[a,l]of R){let h=e.tasi("head",1.45*l,8,0),u=c(-.35*l,.25,-1).applyQuaternion(r),d=c(0,1,0).applyQuaternion(r);e.tut(a,h,d,u,c(l*1,.1,.2))}e.yumruk(.15)}},bacak_kaldir:{tempo:[1.8,.3,1.8,.4],kamera:[.9,5,6.4,.4,10.6],kapak:[.6,.9],kur:()=>({g:new N}),poz(e,t,n,i){let s=on(e),o=Ri(e),r=(e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L"))+e.h("lowerleg01.L").distanceTo(e.h("foot.L")))*.985,a=v(9,88,at(t))*C;for(let[l,h]of R){let u=c(1.1*h,o.y,o.z);e.bacak(l,u.clone().add(c(-.55*h,Math.sin(a)*r,Math.cos(a)*r)),c(0,Math.cos(a),-Math.sin(a)-.01),0),zo(e,l,-(90+a/C)+8,0)}for(let[l,h]of R)Gl(e,l,h,c(h*(e.kiz?2.9:3.3),s+.1,o.z+.9),c(.5*h,-1,-.2));e.yumruk(.08),X(e,0)}},sinav_diz:{tempo:[1.6,.2,1,.4],kamera:[1.15,3.6,5.4,-1.2,10.2],kapak:[.2,1.15],kur:()=>({g:new N}),poz(e,t,n,i){let s=on(e),o=e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),r=e.h("lowerleg01.L").distanceTo(e.h("foot.L")),a=c(0,s+.85,-5.2),l=v(30,7.5,at(t))*C,h=c(0,Math.sin(l),Math.cos(l));Vl(e,h,c(0,-Math.cos(l),Math.sin(l)),a.clone().addScaledVector(h,o)),Y(e,v(0,-4,t),v(10,-8,t));let u=22*C;for(let[p,f]of R)e.bacak(p,c(.45*f,a.y,a.z).add(c(0,Math.sin(u),-Math.cos(u)).multiplyScalar(r*.999)).add(c(.65*f,0,0)),c(0,-1,.2),0),zo(e,p,150);let d=e.kiz?2.5:3.25;for(let[p,f]of R)e.tut(p,c(d*f,s+.12,a.z+8.6),c(f,0,.12),c(-.12*f,0,1),c(.75*f,.35,-1));e.yumruk(.08),X(e,-40),ct(e,n,-38),it(e,-20,n)}},bench_bb:{tempo:[1.3,.3,1.7,.35],kamera:[1,5.4,6.2,-2.4,9.6],kapak:[1,1],ust:.16,kur(e){let t=new N,n=on(e),i=n+3.9;Bl(t,n,i,-10.2,1);let s=Ol(1.7);t.add(s);for(let o of[1,-1])t.add(k(.5,9.2,.5,y.govde,5*o,n+4.6,-10.6),k(.5,.4,2.6,y.govde,5*o,n+.2,-10.2),k(.5,.4,.5,y.celik,5*o,i+4.1,-9.7)),t.add(k(.5,.4,1,y.govde,5*o,n+.2,-11.4));return t.add(k(10.6,.5,.5,y.govde,0,n+9.2,-10.6)),{g:t,bar:s,top:i}},poz(e,t,n,i){let s=Ri(e,0,i.top);for(let[d,p]of R)e.bacak(d,c((e.kiz?1.9:2.1)*p,mt(e),s.z+3.5),c(.45*p,1,.2),14*p*C);Y(e,-4,-12);let o=wt(e),r=e.kiz?2.9:3.4,a=nt(e,".L"),l=i.top+2.62,h=a.y+o+.7,u=c(0,v(l,h,t),v(a.z+(e.kiz?1.15:.9),a.z+.2,t));for(let[d,p]of R)e.tut(d,c(r*p,u.y,u.z),c(p,0,0),c(0,1,.12),c(.8*p,-1,.5));e.yumruk(1),i.bar.position.copy(u),X(e,0)}},yer_press:{tempo:[1.1,.25,1.7,.35],kamera:[.9,3.4,4.8,-2,8.8],kapak:[1,.9],kur(e){let t=new N,n=[me(1.05),me(1.05)];return t.add(...n),{g:t,ds:n}},poz(e,t,n,i){let s=on(e),o=Ri(e);for(let[a,l]of R)e.bacak(a,c((e.kiz?1.5:1.8)*l,mt(e),o.z+4.3),c(.3*l,1,.2),8*l*C);Y(e,-4,-10);let r=wt(e);R.forEach(([a,l],h)=>{let u=nt(e,a),d=c(u.x+v(1.7,-.25,at(t))*l,v(s+(e.kiz?3.6:4.05),u.y+r+.95,t),u.z+v(1.3,.5,t)),p=c(l,0,-.1).normalize();e.tut(a,d,p,c(.03*l,1,0),c(.95*l,-.9,.35)),i.ds[h].position.copy(e.dp("wrist"+a,e.el(a).g.clone())),i.ds[h].quaternion.setFromUnitVectors(c(1,0,0),p)}),e.yumruk(1),X(e,0)}},incline_db:{tempo:[1.1,.25,1.9,.35],kamera:[1,6.2,7.6,-2.2,9],kapak:[1,1],kur(e){let t=new N,n=on(e),i=[me(1),me(1)];t.add(...i);let{C:s,dir:o,n:r,ys:a}=yd(e),l=-8.2,h=(s.y-a)/Math.sin(Ro*C)+.6,u=k(2.1,.55,h-l,y.minder,0,0,0);u.position.copy(s).addScaledVector(o,(l+h)/2).addScaledVector(r,-.28),u.rotation.x=Ro*C,t.add(u);let d=s.clone().addScaledVector(o,(l+h)/2+.5),p=k(.5,.3,h-l-2.4,y.govde,0,0,0);p.position.copy(s).addScaledVector(o,(l+h)/2).addScaledVector(r,-.7),p.rotation.x=Ro*C,t.add(p),t.add(k(2.1,.55,4.6,y.minder,0,a-.28,-.3+1.4),k(.5,.3,4.4,y.govde,0,a-.7,1.1));let f=s.z+o.z*(l+2.2),m=s.y+o.y*(l+2.2)-.7;return t.add(k(.45,m-n,.45,y.govde,0,(m+n)/2,f),k(2.6,.3,.5,y.govde,0,n+.15,f)),t.add(k(.45,a-.7-n,.45,y.govde,0,(a-.7+n)/2,3),k(2.6,.3,.5,y.govde,0,n+.15,3)),t.add(k(.5,.3,3-f+.6,y.govde,0,n+.15,(3+f)/2)),{g:t,ds:i}},poz(e,t,n,i){let{C:s,H0:o,dir:r,n:a}=yd(e),l=Ri(e,0,0,s,Ro);for(let[u,d]of R)e.bacak(u,c((e.kiz?1.9:2.1)*d,mt(e),l.z+3.3),c(.45*d,1,.2),14*d*C);Y(e,-4,-12);let h=wt(e);R.forEach(([u,d],p)=>{let f=nt(e,u),m=f.clone().addScaledVector(a,.95).addScaledVector(r,1.5).add(c(1.35*d,0,0)),x=c(f.x-.25*d,f.y+h+.7,f.z+.55),_=c(v(m.x,x.x,at(t)),v(m.y,x.y,t),v(m.z,x.z,t)),g=c(d,0,-.22).normalize();e.tut(u,_,g,c(.03*d,1,0),c(.95*d,-.9,.55)),i.ds[p].position.copy(e.dp("wrist"+u,e.el(u).g.clone())),i.ds[p].quaternion.setFromUnitVectors(c(1,0,0),g)}),e.yumruk(1),X(e,0)}},skull:{tempo:[1.4,.3,1.7,.35],kamera:[1,5.4,6.2,-2.8,9.6],kapak:[0,1],kur(e){let t=new N,n=on(e),i=n+3.9;Bl(t,n,i,-10.2,1);let s=Ol(1.1,3);return t.add(s),{g:t,bar:s,top:i}},poz(e,t,n,i){let s=Ri(e,0,i.top);for(let[f,m]of R)e.bacak(f,c((e.kiz?1.9:2.1)*m,mt(e),s.z+3.5),c(.45*m,1,.2),14*m*C);Y(e,-4,-12);let o=nt(e,".L"),r=v(86,4,at(t))*C,a=o.z+v(-.6,-.1,t),l=o.y+(wt(e)*.5-.02),h=wt(e)*.5+.85,u=e.kiz?1.35:1.5,d=c(0,l+h*Math.cos(r),a-h*Math.sin(r)),p=c(0,Math.cos(r),-Math.sin(r));for(let[f,m]of R)e.tut(f,c(u*m,d.y,d.z),c(m,0,0),p,c(.5*m,1,-.2));e.yumruk(1),i.bar.position.copy(d),X(e,0)}},pullover:{tempo:[1.7,.4,1.9,.3],kamera:[1,5.4,6.4,-3.4,9.6],kapak:[1,1],kur(e){let t=new N,n=on(e),i=n+3.9;Bl(t,n,i,-10.2,1);let s=new N;return s.add(me(1.3)),t.add(s),{g:t,db:s,top:i}},poz(e,t,n,i){let s=Ri(e,0,i.top);for(let[d,p]of R)e.bacak(d,c((e.kiz?1.9:2.1)*p,mt(e),s.z+3.5),c(.45*p,1,.2),14*p*C);Y(e,v(8,-4,t),v(-6,-12,t));let o=nt(e,".L"),r=v(64,5,at(t))*C,a=c(0,Math.cos(r),-Math.sin(r)),l=wt(e)*.975+.6,h=c(0,o.y,o.z).addScaledVector(a,l),u=new bt().setFromAxisAngle(c(1,0,0),-r);for(let[d,p]of R){let f=c(0,0,-1).applyQuaternion(u),m=c(-p,0,0);e.tut(d,h.clone().add(c(.5*p,0,0)),f,m,c(.7*p,-.3,.4))}e.yumruk(.7),i.db.position.copy(h).addScaledVector(a,-.8),i.db.quaternion.setFromUnitVectors(c(1,0,0),a),X(e,0)}},bulgar:{tempo:[1.9,.35,1.5,.45],kamera:[1.25,8.2,9.8,-2.4,10.4],kapak:[1,1.25],kur(e){let t=new N,n=on(e),i=[me(.9),me(.9)];t.add(...i);let s=n+4.3;t.add(k(3.2,.55,5.4,y.minder,0,s-.28,-6.7),k(.5,.3,4.4,y.govde,0,s-.7,-6.7));for(let o of[-8.9,-4.5])t.add(k(.5,s-n-.7,.5,y.govde,0,(s-.7+n)/2,o),k(3,.3,.5,y.govde,0,n+.15,o));return{g:t,ds:i,top:s}},poz(e,t,n,i){_d(e,t,n,i,i.top+.6,-5.6)}},lunge:{tempo:[1.9,.35,1.5,.45],kamera:[1.25,8.2,9.8,-1.2,9.4],kapak:[1,1.25],kur(e){let t=new N,n=[me(.9),me(.9)];return t.add(...n),{g:t,ds:n}},poz(e,t,n,i){_d(e,t,n,i,0,-5)}}},rs=r_;var Gs=()=>{let e=new N,t=[me(.85),me(.85)];return e.add(...t),{g:e,ds:t}},Hs=(e,t,n,i,s)=>{t.ds[n].position.copy(e.dp("wrist"+i,e.el(i).g.clone())),t.ds[n].quaternion.setFromUnitVectors(c(1,0,0),s.clone().normalize())},Yl=e=>[e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L")),e.h("wrist.L").distanceTo(e.h("lowerarm01.L"))];function Wl(e,t,n,i,s=.85){let[o,r]=Yl(e),a=t.clone().addScaledVector(n.clone().normalize(),o);return{E:a,p:a.clone().addScaledVector(i.clone().normalize(),r+s)}}function a_(e,t,n,i=.5){let s=wt(e)*.985+.85;R.forEach(([o,r],a)=>{let l=nt(e,o);e.tut(o,l.clone().add(c(i*r,-s,.15)),c(0,0,-1),c(0,-1,0),c(.6*r,0,-1)),Hs(e,t,a,o,c(0,0,-1))}),e.yumruk(1)}function Md(e,t,n,i,s=1.7){yt(e,t,n,i),e.don("spine03",-3),e.don("spine01",-3);for(let[o,r]of R)e.bacak(o,c(s*r,mt(e),0),c(.2*r,0,1),8*r*C)}function bd(e,t,n){let i=new N,s=e.j.zemin,o=n+4.2,r=-6.2;i.add(V(.15,2*o+1,y.celik,0,t,0));for(let a of[1,-1]){i.add(k(.5,t-s+.5,.5,y.govde,a*o,(t+s)/2-.25,r),k(.5,.35,5,y.govde,a*o,s+.18,r+1.2),k(.45,.45,-r+.5,y.govde,a*o,t-.1,r/2));let l=k(.3,.3,7,y.govde,a*o,s+(t-s)*.5,r+2.2);l.rotation.x=-.6,i.add(l)}return i}function ql(e,t,n,i=0){let[s,o]=[e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),e.h("lowerleg01.L").distanceTo(e.h("foot.L"))];for(let[r,a]of R){let l=e.dp("upperleg01"+r),h=l.clone().add(c(0,-Math.cos(t*C),Math.sin(t*C)).multiplyScalar(s)),u=h.clone().add(c(0,-Math.cos(n*C),Math.sin(n*C)).multiplyScalar(o*.999));u.x=i*a+(1-Math.abs(i)/2*0)*0+u.x*(i?0:1),i||(u.x=l.x);let d=l.clone().add(u).multiplyScalar(.5),p=h.clone().sub(d).add(c(0,0,.05));e.bacak(r,u,p,6*a*C),e.dunyaKoy("foot"+r,new bt().setFromAxisAngle(c(1,0,0),40*C))}}function ra(e){if(!e.a2erim){e.sifirla();let t=nt(e,".L");e.tut(".L",t.clone().add(c(0,-50,0)),c(1,0,0),c(0,-1,0),c(.6,.1,-1)),e.a2erim=e.dp("wrist.L",e.el(".L").g.clone()).distanceTo(t),e.sifirla()}return e.a2erim}function Xl(e,t,n,i){let s=k(n,n,e.distanceTo(t),i,0,0,0);return s.position.copy(e).add(t).multiplyScalar(.5),s.lookAt(t),s}function c_(e){let t=new N,n=new N,i=(e.kiz?1.6:2)+1.25;n.add(V(.13,2*i+1.8,y.celik,0,0,0));for(let s of[1,-1])n.add(V(.2,1.6,y.celik,s*(i+.4),0,0),Qt(1.45,.36,y.kirmizi,s*i),Qt(1.15,.3,y.lastik,s*(i+.33)),V(.3,.2,y.koyu,s*(i+.55),0,0));return t.add(n),{g:t,bar:n}}var Lo={hammer:{tempo:[1.1,.25,1.9,.35],kamera:[.6,9.2,8.6],kapak:[.9,.7],kur:Gs,poz(e,t,n,i){let s=v(8,136,t)*C;yt(e,2,.12,.1),e.don("spine02",-1+.5*Math.sin(n*1.9)),ke(e,e.kiz?1.5:1.85,10,0),Y(e,-4,-4),R.forEach(([o,r],a)=>{let l=nt(e,o),{p:h}=Wl(e,l,c(.3*r,-1,v(-.06,.14,t)),c((.12-.1*t)*r,-Math.cos(s),Math.sin(s))),u=c(-.1*r*(1-t),0,-1);e.tut(o,h,u,c((.12-.1*t)*r,-Math.cos(s),Math.sin(s)),c(.25*r,-.4,-1)),Hs(e,i,a,o,u)}),e.yumruk(1),X(e,0),ct(e,n),it(e,0,n)}},bb_curl:{tempo:[1.1,.25,1.9,.35],kamera:[.6,9.2,8.6],kapak:[.9,.7],kur:c_,poz(e,t,n,i){let s=v(10,132,t)*C;yt(e,2,.12,.1),e.don("spine02",-1+.5*Math.sin(n*1.9)),ke(e,e.kiz?1.5:1.85,10,0),Y(e,-4,-4);let o=e.kiz?1.6:2,r=null;R.forEach(([a,l])=>{let h=nt(e,a),u=c(0,-Math.cos(s),Math.sin(s)),{p:d}=Wl(e,h,c(.2*l,-1,v(.1,.2,t)),u);d.x=o*l,d.z=Math.max(d.z,Ue(e,d.y,h,.9)),e.tut(a,d,c(-l,0,0),u,c(.25*l,-.4,-1)),r=d}),e.yumruk(1),X(e,0),i.bar.position.copy(r).setX(0),ct(e,n),it(e,0,n)}},front_raise:{tempo:[1.1,.25,1.9,.35],kamera:[.55,9.2,9],kapak:[.9,.7],kur:Gs,poz(e,t,n,i){let s=v(10,97,t)*C;yt(e,3,.12,.15),e.don("spine02",-1.5+.5*Math.sin(n*1.9)),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(-4,2,t));let o=wt(e)*.975+.85;R.forEach(([r,a],l)=>{let h=nt(e,r),u=c(-.06*a,-Math.cos(s),Math.sin(s)).normalize(),d=h.clone().addScaledVector(u,o);d.x=h.x-.55*a*0+0,d.z=Math.max(d.z,Ue(e,d.y,h,.95));let p=c(0,-Math.sin(s),-Math.cos(s));e.tut(r,d,p,u,c(.2*a,-Math.sin(s),-Math.cos(s))),Hs(e,i,l,r,p)}),e.yumruk(1),X(e,-2),ct(e,n),it(e,0,n)}},shrug:{tempo:[.9,.5,1.5,.35],kamera:[2.6,9.4,9.2],kapak:[1,2.6],kur:Gs,poz(e,t,n,i){yt(e,1,.12,.05),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(-4,22,t),0);let s=wt(e)*.985+.85;R.forEach(([o,r],a)=>{let h=nt(e,o).clone().add(c(.5*r,-s,.15));e.tut(o,h,c(0,0,-1),c(0,-1,0),c(.6*r,0,-1)),Hs(e,i,a,o,c(0,0,-1))}),e.yumruk(1),X(e,0),e.don("neck01",v(0,4,t)*0),ct(e,n),it(e,0,n)}},calf_db:{tempo:[1,.5,1.5,.4],kamera:[1.2,8.6,9.8],kapak:[1,1.2],kur(e){let t=Gs(),n=e.j.zemin,i=e.h("foot.L"),s=n+.95,o=e.h("toe1-1.L").z;return t.g.add(k(8,.95,4.2,y.minder,0,s-.475,o+1.1),k(8.2,.12,4.4,y.koyu,0,s+.01,o+1.1)),t.top=s,t},poz(e,t,n,i){let s=e.j.zemin,o=v(-14,32,t)*C,r=e.kiz?1.6:1.9,a=8*C,l=0,h=[];for(let[u,d]of R){let p=e.h("foot"+u).clone().sub(e.h("toe1-1"+u)),f=new bt().setFromAxisAngle(c(0,1,0),a*d).multiply(new bt().setFromAxisAngle(c(1,0,0),o)),m=c(r*d,i.top+(e.h("toe1-1"+u).y-s),e.h("toe1-1"+u).z);h.push([u,d,m.clone().add(p.applyQuaternion(f)),f])}l=h[0][2].y-mt(e),yt(e,1,.3-l,h[0][2].z-e.h("foot.L").z),e.don("spine02",-1);for(let[u,d,p,f]of h)e.bacak(u,p,c(.1*d,0,1),0),e.dunyaKoy("foot"+u,f),e.don("toe1-1"+u,-o/C);Y(e,-4,-2),a_(e,i),X(e,0),ct(e,n),it(e,0,n)}},bb_row:{tempo:[1,.3,1.7,.4],kamera:[1.15,7.4,9.2],kapak:[1,1.15],kur:e=>{ra(e);let t=new N,n=Nn();return t.add(n),{g:t,bar:n}},poz(e,t,n,i){Md(e,60,1.1,-1.6),Y(e,v(0,-3,t),v(6,-12,t));let o=nt(e,".L"),r=e.kiz?2.05:2.6,a=ra(e)*.998,l=o.y-Math.sqrt(Math.max(1,a*a-(r-o.x)**2)),h=Ue(e,l,o,.95),u=o.y-Math.sqrt(Math.max(1,a*a-(r-o.x)**2-(h-o.z)**2)),d=e.tasi("spine04",0,4,e.kiz?2.1:2.2),p=at(t),f=c(0,v(u,d.y,p),v(h,d.z+.1,p));for(let[m,x]of R)e.tut(m,c(r*x,f.y,f.z),c(x,0,0),c(0,-1,0),c(.55*x,v(.1,.5,t),-1));e.yumruk(1),X(e,-60*.5),i.bar.position.copy(f),ct(e,n,-60*.5),it(e,-60*.75,n)}},ters_fly:{tempo:[1.2,.4,1.8,.4],kamera:[1.1,7.8,9,.4,9.8],kapak:[1,1.1],kur:Gs,poz(e,t,n,i){Md(e,66,1.2,-1.7),Y(e,v(0,-2,t),v(5,-12,t));let o=wt(e)*.96+.85,r=v(14,84,t)*C;R.forEach(([a,l],h)=>{let u=nt(e,a),d=c(Math.sin(r)*l,-Math.cos(r),v(.05,-.06,t)).normalize(),p=u.clone().addScaledVector(d,o),f=c(0,0,-1);e.tut(a,p,f,d,c(.25*l,-Math.sin(r)*.3+.3,-1).add(c(.3*l*Math.sin(r),.5*Math.sin(r),0))),Hs(e,i,h,a,f)}),e.yumruk(1),X(e,-66*.5),ct(e,n,-66*.5),it(e,-66*.75,n)}},row_db:{tempo:[1,.4,1.6,.4],kamera:[1.25,5.6,7.4,1.8,9.6],kapak:[1,1.2],kur(e){let t=Gs(),n=e.j.zemin,i=n+4;t.top=i;let s=-1.9;t.g.add(k(2.6,.55,11.4,y.minder,s,i-.28,-.4),k(.5,.3,9.8,y.govde,s,i-.7,-.4));for(let o of[-4.6,3.8])t.g.add(k(.45,i-n-.7,.45,y.govde,s,(i-.7+n)/2,o),k(3.2,.3,.5,y.govde,s,n+.15,o));return t},poz(e,t,n,i){let o=8*C,r=c(0,i.top+.85+4.3*Math.cos(o),0);yt(e,80,e.h("upperleg01.L").y-r.y,-e.h("upperleg01.L").z),e.don("spine03",-2),e.don("spine01",-2),e.bacak(".L",c(3,mt(e),r.z+1),c(.2,0,1),10*C);let a=e.dp("upperleg01.R");e.yonelt("upperleg01.R","lowerleg01.R",-.12,-Math.cos(o),-Math.sin(o)),e.yonelt("lowerleg01.R","foot.R",0,-.02,-1),e.yonelt("foot.R","toe1-1.R",0,-.2,-1),Y(e,0,v(2,-12,t));let l=nt(e,".R"),h=wt(e)*.985+.55,u=c(-2.35,i.top+.5,e.kiz?4.5:4.77);e.tut(".R",u,c(-1,0,0),c(0,0,1),c(-.6,.2,-1));let d=nt(e,".L"),[p,f]=Yl(e),m=v(4,72,t)*C,{p:x}=Wl(e,d,c(.18,-Math.cos(m),-Math.sin(m)),c(0,-1,.12*(1-t)));e.tut(".L",x,c(0,0,-1),c(0,-1,0),c(.6,.3,-1)),Hs(e,i,0,".L",c(0,0,-1)),i.ds[1].visible=!1,e.yumruk(1,".L"),e.yumruk(.1,".R"),X(e,-80*.45),ct(e,n,-80*.5),it(e,-80*.7,n)}},deadlift:{tempo:[1.7,.3,1.5,.5],kamera:[1,8.6,9.2],kapak:[.6,1],kur:e=>{ra(e);let t=new N,n=Nn();return t.add(n),{g:t,bar:n}},poz(e,t,n,i){let s=e.j.zemin,o=e.kiz?2.3:2.9,r=66,a=ra(e)*.998,l=v(r,2,Math.pow(at(t),1.25)),h=()=>{for(let[M,b]of R)e.bacak(M,c(1.7*b,mt(e),0),c(.22*b,0,1),8*b*C)},u=v(-2.9,-.1,at(t)),d=(M,b,S)=>{e.sifirla(),yt(e,S,M,v(-2.9,-.1,at(b))),e.don("spine03",v(-2,-3,b)),e.don("spine01",v(-3,-4,b)),h(),Y(e,v(-4,-2,b),-6);let L=nt(e,".L"),z=L.y-Math.sqrt(Math.max(1,a*a-(o-L.x)**2)),I=Ue(e,Math.max(z,s+2.25),L,.95);return[L,I,L.y-Math.sqrt(Math.max(1,a*a-(o-L.x)**2-(I-L.z)**2))]},p=3;for(let M=0;M<4;M++)p+=d(p,0,r)[2]-(s+2.25+.03);e.sifirla(),yt(e,l,v(p,.12,at(Math.min(1,t*1.1))),u),e.don("spine03",v(-2,-3,t)),e.don("spine01",v(-3,-4,t)),h(),Y(e,v(-4,-2,t),-6);let f=nt(e,".L"),m=f.y-Math.sqrt(Math.max(1,a*a-(o-f.x)**2)),x=Ue(e,Math.max(m,s+2.25),f,.95),_=Math.max(s+2.25,f.y-Math.sqrt(Math.max(1,a*a-(o-f.x)**2-(x-f.z)**2)));for(let[M,b]of R)e.tut(M,c(o*b,_,x),c(b,0,0),c(0,-1,0),c(.6*b,.1,-1));e.yumruk(1),X(e,-l*.45);let g=e.dp("wrist.L",e.el(".L").g.clone()).add(e.dp("wrist.R",e.el(".R").g.clone())).multiplyScalar(.5);i.bar.position.set(0,Math.max(g.y,s+2.25),g.z),ct(e,n,-l*.5),it(e,-l*.75,n)}},front_squat:{tempo:[1.9,.25,1.2,.55],kamera:[.75,9.2,9.2],kapak:[1,.75],kur:()=>{let e=new N,t=Nn();return e.add(t),{g:e,bar:t}},poz(e,t,n,i){let s=v(3,e.kiz?22:25,at(Math.min(t*1.02,1))),o=e.h("upperleg01.L").y-mt(e),r=v(.22,o-(e.kiz?3.3:3.4),t),a=-.1;yt(e,s,r,0),e.don("spine04",v(0,-2,t)),e.don("spine02",v(0,-2,t));let l=e.tasi("spine01",0,5.8,e.kiz?1.95:2.2);e.k.root.position.z+=a+.95-l.z,l=e.tasi("spine01",0,5.8,e.kiz?1.95:2.2);for(let[h,u]of R)e.bacak(h,c((e.kiz?1.95:2.2)*u,mt(e),a),c(v(.25,.52,t)*u,0,1),17*u*C);Y(e,6,4);for(let[h,u]of R)e.tut(h,l.clone().add(c((e.kiz?1.8:2.3)*u,-.35,.45)),c(u,0,0),c(0,.45,-1),c(.35*u,-.55,1));e.yumruk(.55),X(e,-s*.3),i.bar.position.copy(l),ct(e,n,-s*.35),it(e,-s*.4,n)}},oh_db:{tempo:[1.5,.35,1.5,.45],kamera:[2.2,11,10.4],kapak:[.6,2.2],kur(e){let t=new N,n=me(1.15);n.rotation.z=Math.PI/2;let i=new N;return i.add(n),t.add(i),{g:t,ds:i}},poz(e,t,n,i){yt(e,-2,.1,.05),e.don("spine02",v(-1,-3,t)),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(14,6,t),0);let[s,o]=Yl(e),r=v(82,220,at(t))*C,a=.62,l=o+v(.75,.55,t),h=c(0,0,0);for(let[u,d]of R){let p=nt(e,u),f=p.clone().addScaledVector(c(-.32*d,.94,.12).normalize(),s),m=a*d-f.x,x=Math.sqrt(Math.max(.1,l*l-m*m)),_=c(a*d,f.y+Math.sin(r)*x,f.z+Math.cos(r)*x);e.tut(u,_,c(d,0,0),c(0,.35,-1),f.clone().sub(p.clone().add(_).multiplyScalar(.5))),h.add(_.clone().multiplyScalar(.5))}h.x=0,e.yumruk(.55),X(e,v(0,2,t)),i.ds.position.set(0,h.y-.45,h.z),ct(e,n,6),it(e,3,n)}},barfiks:{tempo:[1.5,.35,1.6,.5],kamera:[.6,11.2,11.8],kapak:[1,.6],kur(e){let t=e.j.zemin+21;return{g:bd(e,t,e.kiz?2.8:3.4),bar_y:t}},poz(e,t,n,i){let s=e.kiz?2.8:3.4,o=wt(e)*.99+.95,r=-v(0,14,t);yt(e,r,0,0),e.don("spine02",v(0,2,t)),Y(e,v(6,-2,t),v(0,-4,t));let a=nt(e,".L"),l=v(i.bar_y-o,i.bar_y-1.25,t),h=v(0,-1.6,t);e.k.root.position.add(c(0,l-a.y,h-a.z)),ql(e,v(-4,-12,t),v(-8,-35,t),.35);for(let[u,d]of R)e.tut(u,c(s*d,i.bar_y,0),c(d,0,0),c(0,1,-.2),c(.3*d,-1,v(0,.3,t)));e.yumruk(1),X(e,v(0,14,t)),ct(e,n,20),it(e,v(0,-6,t),n)}},hanging_raise:{tempo:[1.4,.4,1.6,.4],kamera:[.6,11.2,11.8],kapak:[1,.6],kur(e){let t=e.j.zemin+21;return{g:bd(e,t,e.kiz?2.2:2.8),bar_y:t}},poz(e,t,n,i){let s=e.kiz?2.2:2.8,o=wt(e)*.99+.95,r=at(t);yt(e,v(-2,10,r),0,0),e.don("spine02",v(0,6,r)),Y(e,6,0);let a=nt(e,".L");e.k.root.position.add(c(0,i.bar_y-o-a.y,v(0,-.5,r)-a.z)),ql(e,v(-5,118,r),v(-9,12,r),0);for(let[l,h]of R)e.tut(l,c(s*h,i.bar_y,0),c(h,0,0),c(0,1,-.2),c(.3*h,-1,.1));e.yumruk(1),X(e,v(0,-8,r)),ct(e,n,20),it(e,v(0,8,r),n)}},dips:{tempo:[1.4,.3,1.6,.4],kamera:[.85,13.6,9.4,.2,9.6],kapak:[1,.85],kur(e){let t=new N,n=e.j.zemin,i=e.kiz?2.5:3.1,s=n+12.6;for(let o of[1,-1]){t.add(V(.2,7.4,y.celik,i*o,s,.2,"z"),V(.22,.6,y.lastik,i*o,s,3.2,"z"),V(.22,.6,y.lastik,i*o,s,-2.8,"z"));for(let r of[3.7,-3.3])t.add(k(.5,s-n,.5,y.govde,i*o,(s+n)/2,r),k(.5,.35,4,y.govde,i*o,n+.18,r))}return t.add(k(2*i,.4,.5,y.govde,0,n+.5,3.7),k(2*i,.4,.5,y.govde,0,n+.5,-3.3)),{g:t,y:s,gx:i}},poz(e,t,n,i){let s=wt(e)*.985+.6,o=v(12,22,t);yt(e,o,0,0),e.don("spine02",v(0,-2,t)),Y(e,v(-6,-4,t),0);let r=nt(e,".L");e.k.root.position.add(c(0,i.y+v(s,3.3,t)-r.y,v(.2,0,t)-r.z)),ql(e,v(8,14,t),-82,.4);for(let[a,l]of R)e.tut(a,c(i.gx*l,i.y,.2),c(0,0,-1),c(.5*l,-1,0),c(.4*l,0,-1));e.yumruk(1),X(e,-o*.5),ct(e,n,-10),it(e,-o*.4,n)}},back_ext:{tempo:[1.6,.4,1.6,.4],kamera:[1.35,7,8.4,1,10.4],kapak:[1,1.2],kur(e){let t=new N,n=e.j.zemin,[i,s]=[e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),e.h("lowerleg01.L").distanceTo(e.h("foot.L"))],o=Math.SQRT1_2,r=c(0,n+8.6,0),a=c(0,o,o),l=c(0,-o,o),h=r.clone().addScaledVector(a,-(i+s)*.995),u=k(5.4,.8,4.2,y.minder,0,0,0);u.position.copy(r).addScaledVector(l,2).addScaledVector(a,-1.5),u.rotation.x=-Math.PI/4,t.add(u);let d=k(5.4,.5,4.2,y.govde,0,0,0);d.position.copy(h).addScaledVector(l,0).addScaledVector(a,-.95).add(c(0,-0,0)),d.rotation.x=Math.PI/4,t.add(d);let p=V(.5,4.6,y.minder,0,0,0);p.position.copy(h).add(c(0,.95*o+.25,-.95*o-.2)),t.add(p);for(let f of[1,-1]){let m=h.clone().addScaledVector(l,2.7).addScaledVector(a,-.4).setX(3.2*f),x=r.clone().addScaledVector(l,2.7).addScaledVector(a,1.2).setX(3.2*f);t.add(Xl(m,x,.5,y.govde));let _=x.clone().addScaledVector(a,-1.8);t.add(k(.5,_.y-n,.5,y.govde,3.2*f,(_.y+n)/2,_.z),k(.5,.35,5,y.govde,3.2*f,n+.18,_.z));let g=m.clone().addScaledVector(a,.3);t.add(Xl(g.clone().setY(m.y+.2),p.position.clone().setX(2.35*f),.35,y.govde)),t.add(Xl(m.clone().add(c(0,0,.2)),d.position.clone().setX(2.6*f),.4,y.govde)),t.add(k(.5,.35,4.4,y.govde,3.2*f,n+.18,h.z+1))}return{g:t,H:r,A:h,l:i+s}},poz(e,t,n,i){let s=Math.SQRT1_2,o=v(44,118,at(t));yt(e,o,e.h("upperleg01.L").y-i.H.y,i.H.z-e.h("upperleg01.L").z),e.don("spine03",v(0,4,t)),e.don("spine01",v(0,6,t)),Y(e,0,v(6,0,t));for(let[a,l]of R)e.bacak(a,i.A.clone().setX(1.15*l),c(.1*l,-s,s),6*l*C),e.dunyaKoy("foot"+a,new bt().setFromAxisAngle(c(0,1,0),.05*l).premultiply(new bt().setFromAxisAngle(c(1,0,0),45*C)));let r=e.dq("spine01");for(let[a,l]of R){let h=e.tasi("spine01",-1.45*l,5.1,2.35+(l<0?.55:0)),u=c(-.35*l,-.9,0).applyQuaternion(r),d=c(-.9*l,.35,0).applyQuaternion(r),p=c(.2*l,-.5,1).applyQuaternion(r);e.tut(a,h,u,d,p)}e.yumruk(.15),X(e,-(o-44)*.2-16),ct(e,n,-o*.4),it(e,-o*.5,n)}}};var Po=new F;function Tn(e,t,n,i,s,o){let r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;Po.copy(t),Po[i]=0,Po.normalize();let h=.5*r/(r+a),u=1-Po.angleTo(e)/l;return Math.sign(Po[n])===1?u*h:a/(r+a)+h+h*(1-u)}var En=class extends hi{constructor(t=1,n=1,i=1,s=2,o=.1){if(s=s*2+1,o=Math.min(t/2,n/2,i/2,o),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let a=new F,l=new F,h=new F(t,n,i).divideScalar(2).subScalar(o),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,f=u.length/6,m=new F,x=.5/s;for(let _=0,g=0;_<u.length;_+=3,g+=2)switch(a.fromArray(u,_),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[_+0]=h.x*Math.sign(a.x)+l.x*o,u[_+1]=h.y*Math.sign(a.y)+l.y*o,u[_+2]=h.z*Math.sign(a.z)+l.z*o,d[_+0]=l.x,d[_+1]=l.y,d[_+2]=l.z,Math.floor(_/f)){case 0:m.set(1,0,0),p[g+0]=Tn(m,l,"z","y",o,i),p[g+1]=1-Tn(m,l,"y","z",o,n);break;case 1:m.set(-1,0,0),p[g+0]=1-Tn(m,l,"z","y",o,i),p[g+1]=1-Tn(m,l,"y","z",o,n);break;case 2:m.set(0,1,0),p[g+0]=1-Tn(m,l,"x","z",o,t),p[g+1]=Tn(m,l,"z","x",o,i);break;case 3:m.set(0,-1,0),p[g+0]=1-Tn(m,l,"x","z",o,t),p[g+1]=1-Tn(m,l,"z","x",o,i);break;case 4:m.set(0,0,1),p[g+0]=1-Tn(m,l,"x","y",o,t),p[g+1]=1-Tn(m,l,"y","x",o,n);break;case 5:m.set(0,0,-1),p[g+0]=Tn(m,l,"x","y",o,t),p[g+1]=1-Tn(m,l,"y","x",o,n);break}}};var rn=(e,t,n,i=0,s=0,o=0,r=y.minder)=>je(new En(e,t,n,3,Math.min(e,t,n)*.4),r,i,s,o),ge=(e,t=y.celik)=>V(e,1,t,0,0,0,"y"),An=()=>ge(.05,y.kablo),Ws=c(1,0,0);function It(e,t,n){let i=n.clone().sub(t),s=Math.max(i.length(),.001);e.scale.y=s,e.position.copy(t).addScaledVector(i,.5),e.quaternion.setFromUnitVectors(c(0,1,0),i.multiplyScalar(1/s))}function qs(e,t,n,i,s){let o=n.clone().sub(t).normalize(),r=i.clone().addScaledVector(o,-i.dot(o)).normalize(),a=o.clone().cross(r);e.quaternion.setFromRotationMatrix(new Zt().makeBasis(a,o,r)),e.position.copy(t).add(n).multiplyScalar(.5).addScaledVector(r,s/2)}function as(e,t,n,i){yt(e,t,e.h("upperleg01.L").y-n,i-e.h("upperleg01.L").z)}var Do=e=>[e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),e.h("lowerleg01.L").distanceTo(e.h("foot.L"))],Uo=e=>[e.tasi("root",0,1.3,-1.85),e.tasi("spine01",0,5.4,-1)];function No(e,t){e.don("kuyruk0",0,75,0);for(let n=1;n<5;n++)e.don("kuyruk"+n,0,8,6*Math.sin(t*1.1-n*.6))}function Xs(e,t,n,i,{nk:s=4,n:o=13,h:r=12.5,alt:a=!1}={}){let l=t+r;for(let f of[1,-1])e.add(k(.4,r,.5,y.govde,n+f*1.5,t+r/2,i),V(.07,r-1.2,y.celik,n+f*.6,t+r/2,i,"y"));e.add(k(3.4,.5,.7,y.govde,n,l,i),k(4,.4,2.8,y.govde,n,t+.2,i+.5),k(2.4,.5,1.4,y.govde,n,l+.5,i)),a?e.add(V(.5,.3,y.koyu,n,t+.75,i+1.45),k(.4,.4,1.3,y.govde,n,t+.6,i+.8)):e.add(V(.55,.3,y.koyu,n,l-.55,i+.55));let h=new N;for(let f=0;f<o;f++)(f<s?h:e).add(k(2.1,.36,1.1,f%2?y.koyu:y.lastik,n,t+.9+(o-1-f)*.4,i));let u=An(),d=An();e.add(h,u,d);let p=t+.9+(o-1)*.4+.2;return{sk:h,kb:u,hal:d,x:n,z:i,alt:a,p:a?c(n,t+.75,i+1.45):c(n,l-.55,i+.55),py:l-.55,base:t+.75,top:p,bot:t+.9+(o-s)*.4-.2,L0:null}}function Io(e,t){It(e.hal,t,e.p);let n=t.distanceTo(e.p);e.L0??=n;let i=Math.max(0,e.alt?e.L0-n:n-e.L0);e.sk.position.y=i,e.alt?It(e.kb,c(e.x,e.base,e.z),c(e.x,e.bot+i,e.z)):It(e.kb,c(e.x,e.py,e.z),c(e.x,e.top+i,e.z))}function Zl(e,t,n){e.tut(n>0?".L":".R",t,c(0,-1,0),c(0,0,1),c(.5*n,-.3,-1))}var Fn=c(0,Math.SQRT1_2,Math.SQRT1_2),aa=c(0,Math.SQRT1_2,-Math.SQRT1_2),l_={tempo:[1.9,.3,1.5,.4],kamera:[1,6.6,9.6,1.4,11],kapak:[.2,1.15],kur(e){let t=new N,n=e.j.zemin,[i,s]=Do(e),o=n+3.4,r=e.kiz?2.1:2.3,a=r-1.1,l=Math.sqrt(Math.max(1,i*i+s*s-2*i*s*Math.cos(84*C)-a*a)),h=Math.sqrt((.972*(i+s))**2-a*a),d=c(0,o,0).addScaledVector(Fn,l+1).addScaledVector(aa,.6).clone().addScaledVector(aa,-3.3),p=new N;for(let g of[1,-1]){let M=d.clone().addScaledVector(Fn,-4.2).add(c(3.45*g,0,0)),b=d.clone().addScaledVector(Fn,10).add(c(3.45*g,0,0)),S=ge(.34,y.govde);It(S,M,b),p.add(S);for(let L of[-3.5,3,9]){let z=d.clone().addScaledVector(Fn,L).add(c(3.45*g,0,0)),I=ge(.2,y.koyu);It(I,z,c(z.x,n+.1,z.z)),p.add(I)}}for(let g of[-3.5,3,9])p.add(k(8,.3,.5,y.koyu,0,n+.15,d.z+g*Math.SQRT1_2));t.add(p);let f=new N;f.add(rn(7,7,.5,0,0,.25,y.govde),rn(5.6,5.6,.14,0,0,-.04,y.lastik));for(let g of[1,-1])f.add(k(.9,.9,3.4,y.koyu,3.45*g,-3.3,1.6),k(.5,1.2,.6,y.govde,3.3*g,-3,.4)),f.add(V(.22,2.4,y.celik,4.4*g,-1.4,3.3,"x")),f.add(Qt(2.25,.62,y.mavi,4.7*g).translateY(-1.4).translateZ(3.3),Qt(1.75,.42,y.lastik,5.35*g).translateY(-1.4).translateZ(3.3));t.add(f);let m=rn(6.2,10.4,.8),x=rn(5.6,.7,4.8);t.add(m,x);let _=[];for(let g=0;g<7;g++){let M=ge(g<2?.17:.28,g<2?y.celik:y.govde);t.add(M),_.push(M)}return{g:t,sl:f,sirt:m,koltuk:x,dir:_,hy:o,bx:r,s0:l,s1:h,z0:n,k:null}},poz(e,t,n,i){let o=i.hy;as(e,-40,o,0),e.don("spine03",4),e.don("spine01",3);let r=v(i.s0,i.s1,t);for(let[f,m]of R)e.bacak(f,c(i.bx*m,o+Fn.y*r,Fn.z*r),c(.28*m,.7,-.7),0),e.dunyaKoy("foot"+f,new bt().setFromAxisAngle(Fn,9*m*C).multiply(new bt().setFromAxisAngle(Ws,-135*C)));Y(e,0,-6);let[a,l]=Uo(e),h=l.clone().sub(a).normalize(),u=a.clone().addScaledVector(h,-.6),d=l.clone().addScaledVector(h,2.6);qs(i.sirt,u,d,c(0,-1,-1.3),.8),i.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25),i.koltuk.position.set(0,o-.72,.9);let p=c(0,o+Fn.y*r,Fn.z*r).addScaledVector(Fn,1).addScaledVector(aa,.6);i.sl.position.copy(p),i.sl.quaternion.setFromRotationMatrix(new Zt().makeBasis(Ws,aa,Fn)),R.forEach(([f,m],x)=>{let _=c(3*m,o+.8,.4);Zl(e,_,m),It(i.dir[x],c(_.x,o-1.2,_.z),c(_.x,o+1.5,_.z))}),e.yumruk(1),X(e,40*.9),No(e,n),it(e,40,n),It(i.dir[2],c(0,o-1,3),c(0,i.z0+.1,3)),It(i.dir[3],u.clone().addScaledVector(c(0,-1,0),.4),c(0,i.z0+.1,u.z-1.2)),It(i.dir[4],d.clone().addScaledVector(c(0,-1,0),1),c(0,i.z0+.1,d.z-3.4)),It(i.dir[5],c(3,o-1.2,.4),c(3,i.z0+.1,.4)),It(i.dir[6],c(-3,o-1.2,.4),c(-3,i.z0+.1,.4))}};function wd(e){let t=e?-16:-10,n=[0,0];return{tempo:[1.6,.4,1.7,.4],kamera:[.8,7.4,9,.6,9.2],kapak:[e?.1:.95,.8],kur(i){let s=new N,o=i.j.zemin,r=o+5.9,[a,l]=Do(i);s.add(k(.8,.4,17,y.govde,0,o+.2,.5),k(6.4,.4,.8,y.govde,0,o+.2,7.6),k(5.4,.4,.8,y.govde,0,o+.2,-3.6));let h=rn(6.2,10.4,.8),u=rn(5.6,.7,4.8);s.add(h,u);let d=[];for(let b=0;b<11;b++){let S=ge(b<2?.17:.3,b<2?y.celik:y.govde);s.add(S),d.push(S)}let p=[0,1].map(()=>ge(.28,y.govde)),f=[0,1].map(()=>V(.52,2.2,y.minder,0,0,0,"x")),m=[0,1].map(()=>ge(.24,y.govde)),x=ge(.2,y.celik);s.add(...p,...f,...m,x);let _=[0,1].map(()=>ge(.38,y.koyu));s.add(..._);let g=rn(5.2,.9,2);e&&s.add(g);let M=Xs(s,o,7.6,e?-3.4:-3.6,{alt:e,h:12.5});return{g:s,sirt:h,koltuk:u,st:d,kol:p,pad:f,kuyr:m,bar:x,post:_,tut:g,hy:r,z0:o,l1:a,l2:l,k:M}},poz(i,s,o,r){let a=r.hy;as(i,t,a,0),i.don("spine03",3),i.don("spine01",2);let l=(e?v(84,-6,s):v(4,86,s))*C,h=c(0,-Math.cos(l),Math.sin(l)),u=[];for(let[O,q]of R){let K=i.dp("upperleg01"+O),ot=K.clone().addScaledVector(c(.2*q,-.06,1).normalize(),r.l1),tt=ot.clone().addScaledVector(h,r.l2),lt=tt.clone().sub(K).normalize(),Q=ot.clone().sub(K);Q.addScaledVector(lt,-Q.dot(lt)),i.bacak(O,tt,Q,0),i.dunyaKoy("foot"+O,new bt().setFromAxisAngle(Ws,-l*.95+.2)),u.push(i.dp("lowerleg01"+O))}Y(i,0,-4);let[d,p]=Uo(i),f=p.clone().sub(d).normalize(),m=d.clone().addScaledVector(f,-.6),x=p.clone().addScaledVector(f,2.6);qs(r.sirt,m,x,c(0,-1,-1.3),.8),r.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25);let _=a-(i.kiz?1.15:.9);r.koltuk.position.set(0,_-.35,.8);let g=u[0],M=c(3.05,g.y,g.z),b=c(-3.05,g.y,g.z),L=i.dp("foot.L").clone().sub(g).normalize(),z=c(0,L.z,-L.y).multiplyScalar(e?-1:1),I=g.clone().addScaledVector(L,r.l2*(e?.8:.78)).addScaledVector(z,1.02);I.x=0;let U=I.clone();U.x=3.05;let A=I.clone();A.x=-3.05,It(r.kol[0],M,U),It(r.kol[1],b,A),It(r.bar,U,A);for(let O=0;O<2;O++)r.pad[O].position.set(1.65*(O?-1:1),I.y,I.z);for(let O=0;O<2;O++){let q=O?b:M;It(r.post[O],c(q.x+(O?-.4:.4),r.z0+.1,q.z),c(q.x+(O?-.4:.4),q.y,q.z))}let T=l+(e?0:-56*C),D;if(e?(D=g.clone().addScaledVector(L,r.l2*1.2),D.x=3.05,It(r.kuyr[0],M,D),It(r.kuyr[1],b,c(-3.05,D.y,D.z)),Io(r.k,D)):(D=M.clone().add(c(0,-Math.cos(T),Math.sin(T)).multiplyScalar(3)),It(r.kuyr[0],M,D),It(r.kuyr[1],b,c(-3.05,D.y,D.z)),Io(r.k,D)),R.forEach(([O,q],K)=>{let ot=c(3.2*q,a+.9,.3);Zl(i,ot,q),It(r.st[K],c(ot.x,a-1.2,ot.z),c(ot.x,a+1.6,ot.z))}),i.yumruk(1),X(i,-t*.8),No(i,o),it(i,40,o),It(r.st[2],c(0,_-.8,.8),c(0,r.z0+.1,.8)),It(r.st[3],m.clone().addScaledVector(c(0,-1,0),.5),c(0,r.z0+.1,m.z-1)),It(r.st[4],x.clone().addScaledVector(c(0,-1,0),1.5),c(0,r.z0+.1,x.z-3)),It(r.st[5],c(3.2,a-1.2,.3),c(3.2,r.z0+.1,.3)),It(r.st[6],c(-3.2,a-1.2,.3),c(-3.2,r.z0+.1,.3)),e){let O=c(0,a+.55+.45,g.z-1.6);r.tut.position.copy(O);for(let[q,K]of[[7,1],[8,-1]])It(r.st[q],c(3.6*K,r.z0+.1,O.z),c(3.6*K,O.y,O.z)),It(r.st[q+2],c(3.6*K,O.y,O.z),c(2.5*K,O.y,O.z))}else for(let O of[7,8,9,10])r.st[O].visible=!1}}}var h_=wd(!1),u_=wd(!0),d_={tempo:[1.3,.5,1.5,.5],kamera:[.8,8.4,10.2,-.2,9.4],kapak:[1,.8],kur(e){let t=new N,n=e.j.zemin,i=n+1.7;t.add(k(11,.4,10.4,y.govde,0,n+.2,-.6),k(8,i-n-.4,3,y.minder,0,(i+n+.4)/2,2.4),k(8.2,.12,3.1,y.lastik,0,i+.06,2.4));for(let a of[1,-1])t.add(k(.8,15.6,.8,y.govde,4.6*a,n+7.8,-3.6),k(.5,.5,6,y.govde,4.6*a,n+.5,-1)),t.add(V(.12,14,y.celik,4*a,n+7.8,-3.6,"y"));let s=new N,o={arm:[0,1].map(()=>ge(.3,y.govde)),blk:[0,1].map(()=>k(1,1.4,1.2,y.koyu,0,0,0)),pad:[0,1].map(()=>rn(2.2,.9,2.6)),rod:[0,1,2,3].map(()=>ge(.2,y.govde)),bar:ge(.17,y.celik),cross:ge(.3,y.govde),cab:An(),fl:An()};for(let a of Object.values(o))s.add(...[].concat(a));t.add(s),t.add(V(.4,.3,y.koyu,0,n+.6,-3.6),V(.4,.3,y.koyu,0,n+.6,-3.6));let r=Xs(t,n,8.6,-3.6,{h:12.5,nk:5});return{g:t,...o,k:r,z0:n,Yp:i}},poz(e,t,n,i){let o=v(-24,38,at(t))*C,[r,a]=Do(e),l=e.h("toe1-1.L").clone().sub(e.h("foot.L")),h=.9985*(r+a),u=0,d=1.9;for(let[g,M]of R){let b=c(d*M,i.Yp+.12+(e.kiz?.5:.56),.9),S=l.clone().applyAxisAngle(Ws,o),L=b.clone().sub(S);if(!u){let z=L.z-.25;u=L.y+Math.sqrt(h*h-(d-1.1)**2-(z-L.z)**2),as(e,0,u,z),e.don("spine03",-1)}e.bacak(g,L,c(0,.2,1),6*M*C),e.dunyaKoy("foot"+g,new bt().setFromAxisAngle(c(0,1,0),6*M*C).premultiply(new bt().setFromAxisAngle(Ws,o))),e.don("toe1-1"+g,-o/C*.9)}Y(e,3,-2);let p=g=>e.tasi("spine01",1.8*g,6.7,.2),f=p(1).y+1.15;R.forEach(([g,M],b)=>{let S=p(M);i.pad[b].position.set(S.x,S.y+.45,S.z);let L=c(4.6*M,f,-3.6),z=c(S.x*1+.4*M,f,S.z-.2);It(i.arm[b],L,c(z.x,z.y,z.z)),It(i.rod[b],c(S.x,S.y+.8,S.z),c(S.x,f,S.z)),i.blk[b].position.copy(L)}),It(i.cross,c(4.6,f,-3.6),c(-4.6,f,-3.6));let m=c(0,p(1).y-2.1,3.3);It(i.bar,c(1.9,m.y,m.z),c(-1.9,m.y,m.z)),R.forEach(([g,M],b)=>{let S=p(M);It(i.rod[b+2],c(S.x,S.y+.85,S.z+1.2),c(1.9*M,m.y,m.z)),e.tut(g,c(1.2*M,m.y,m.z),c(M,0,0),c(0,0,1).add(c(0,-.3,0)),c(.6*M,-.6,-.5))}),e.yumruk(1),X(e,0),ct(e,n,6),it(e,0,n);let x=g=>i.Yp-l.clone().applyAxisAngle(Ws,g).y,_=(x(o)-x(-24*C))*2.2;i.k.sk.position.y=Math.max(0,_),It(i.k.kb,c(i.k.x,i.k.py,i.k.z),c(i.k.x,i.k.top+Math.max(0,_),i.k.z)),It(i.cab,c(0,f,-3.6),c(0,i.z0+.6,-3.6)),It(i.fl,c(0,i.z0+.6,-3.6),c(i.k.x,i.z0+.6,-3.6))}};function p_(e,t,n,i){let s=e.clone().add(t).multiplyScalar(.5),o=t.clone().sub(e),r=o.length()/2;o.normalize();let a=c(0,-o.z,o.y);return a.dot(i)<0&&a.negate(),s.addScaledVector(a,Math.sqrt(Math.max(0,n*n-r*r)))}var Sd=(e,t)=>Math.atan2(e.y-t.y,e.z-t.z),Td=(e,t,n)=>{for(let[i,s]of R)e.bacak(i,c(1.75*s,n+e.h("foot.L").y-e.j.zemin+0,e.h("upperleg01.L").z+4),c(.2*s,1,.3),9*s*C)};function ca(e){let{on:t,L:n,hint:i,grip:s,chest:o,alt:r,gain:a=1}=e;return{tempo:e.tempo||[1.5,.35,1.8,.4],kamera:e.kamera||[.8,6.8,9.2,.8,10.2],kapak:e.kapak||[1,.8],kur(l){let h=new N,u=l.j.zemin,d=u+5.9;h.add(k(.8,.4,14,y.govde,0,u+.2,1),k(6.4,.4,.8,y.govde,0,u+.2,7.6),k(5.4,.4,.8,y.govde,0,u+.2,-3.6));let p=rn(6.2,10.4,.8),f=rn(5.6,.7,4.4);h.add(p,f);let m=[];for(let M=0;M<6;M++){let b=ge(.3,y.govde);h.add(b),m.push(b)}let x=R.map(()=>({arm:ge(.3,y.govde),post:ge(.4,y.koyu),cap:V(.55,1,y.koyu,0,0,0,"x"),cross:ge(.17,y.celik),grip:ge(.17,y.celik),tail:ge(.22,y.govde)}));for(let M of x)h.add(...Object.values(M));let _=An();h.add(_);let g=Xs(h,u,7.8,-3.6,{alt:r,h:12.5});return{g:h,sirt:p,koltuk:f,st:m,lv:x,k:g,hy:d,z0:u}},poz(l,h,u,d){let p=d.hy;as(l,t,p,0),l.don("spine03",t<-20?4:1),l.don("spine01",t<-20?3:2),Td(l,p,d.z0),Y(l,0,e.kur??-4);let f=Math.abs(t)/40,m=p-(l.kiz?v(1.15,.35,f):v(.9,.35,f));d.koltuk.position.set(0,m-.35,.8);let[x,_]=Uo(l),g=_.clone().sub(x).normalize(),M=x.clone().addScaledVector(g,-.6),b=_.clone().addScaledVector(g,2.6);if(o){let K=l.tasi("spine01",0,3.4,1.75),ot=l.tasi("spine01",0,6.2,1.75);qs(d.sirt,K,ot,c(0,.3,1),1),d.sirt.scale.set(.55,.28,1),d.sirt.position.addScaledVector(c(0,.3,1).normalize(),0),It(d.st[3],d.sirt.position.clone().add(c(0,-1.4,.3)),c(0,d.z0+.1,d.sirt.position.z+.3)),d.st[4].visible=!1}else qs(d.sirt,M,b,c(0,-1,-1.3),.8),d.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25),It(d.st[3],M.clone().addScaledVector(c(0,-1,0),.5),c(0,d.z0+.1,M.z-1)),It(d.st[4],b.clone().addScaledVector(c(0,-1,0),1.5),c(0,d.z0+.1,b.z-3));It(d.st[0],c(0,m-.8,.8),c(0,d.z0+.1,.8));let S=t*C,L=c(0,Math.cos(S),Math.sin(S)),z=c(0,-Math.sin(S),Math.cos(S)),I=nt(l,".L"),[U,A]=e.chord(I,L,z,l),T=p_(c(0,U.y,U.z),c(0,A.y,A.z),n,i),D=v(Sd(U,T),Sd(A,T),h),O=c(0,T.y+n*Math.sin(D),T.z+n*Math.cos(D)),q=3.7;R.forEach(([K,ot],tt)=>{let lt=c((I.x+e.xo(h))*ot,O.y,O.z),Q=e.f(h,z,L);l.tut(K,lt,s==="v"?c(0,-1,0):c(0,0,1),Q,c(e.elb[0]*ot,e.elb[1],e.elb[2]));let J=d.lv[tt],rt=c(q*ot,T.y,T.z),ht=c(q*ot,O.y,O.z);It(J.arm,rt,ht),J.cap.position.copy(rt),It(J.post,c(rt.x,d.z0+.1,rt.z),rt),It(J.cross,ht,c(lt.x,O.y,O.z)),s==="v"?It(J.grip,c(lt.x,O.y-.75,O.z),c(lt.x,O.y+.75,O.z)):It(J.grip,c(lt.x,O.y,O.z-.75),c(lt.x,O.y,O.z+.75));let vt=rt.clone().lerp(ht,.4);It(J.tail,rt,vt),tt===0&&Io(d.k,vt)}),l.yumruk(1),X(l,-t*.8+(e.neck||0)),No(l,u),it(l,t<-20?40:10,u);for(let K of[1,2,5])d.st[K].visible=!1}}}var f_=ca({on:-6,L:8,hint:c(0,-1,0),grip:"v",chord:(e,t,n)=>[e.clone().addScaledVector(n,2.2).addScaledVector(t,-1),e.clone().addScaledVector(n,4.75).addScaledVector(t,-.7)],xo:e=>v(-.1,-.35,e),f:()=>c(0,.15,1),elb:[.7,-.2,-1],alt:!1}),m_=ca({on:-36,L:6.5,hint:c(0,.5,-1),grip:"v",chord:e=>[e.clone().add(c(0,.4,2.6)),e.clone().add(c(0,2.9,3.9))],xo:e=>v(-.1,-.35,e),f:(e,t,n)=>t.clone().multiplyScalar(.9).addScaledVector(n,.4),elb:[.7,-.4,-.8],alt:!1}),g_=ca({on:-4,L:5,hint:c(0,0,-1),grip:"h",chord:(e,t,n)=>[e.clone().addScaledVector(n,.7).addScaledVector(t,1.3),e.clone().addScaledVector(n,.5).addScaledVector(t,4.65)],xo:e=>v(.9,-.2,e),f:()=>c(0,1,0),elb:[.6,-1,-.3],alt:!1,kapak:[.9,.8]}),y_=ca({on:12,L:8,hint:c(0,0,1),grip:"v",chest:!0,kamera:[2.3,6.8,9.2,.8,10.2],kapak:[1,2.3],chord:(e,t,n)=>[e.clone().addScaledVector(n,4.4).addScaledVector(t,-1.4),e.clone().addScaledVector(n,.3).addScaledVector(t,-1.7)],xo:e=>v(-.3,.1,e),f:e=>c(0,.1,v(1,.6,e)),elb:[.8,.3,-1],alt:!1}),__={tempo:[1.5,.4,1.8,.4],kamera:[.8,7.6,10.4,.8,10.2],kapak:[1,.8],kur(e){let t=new N,n=e.j.zemin,i=n+5.9;t.add(k(.8,.4,14,y.govde,0,n+.2,1),k(5.4,.4,.8,y.govde,0,n+.2,-3.6));let s=rn(6.2,10.4,.8),o=rn(5.6,.7,4.4);t.add(s,o);let r=[0,1,2,3].map(()=>ge(.3,y.govde));t.add(...r);let a=R.map(()=>({rod:ge(.26,y.govde),grip:ge(.17,y.celik),drop:ge(.2,y.govde),cap:V(.55,.8,y.koyu,0,0,0,"y"),col:ge(.4,y.koyu),fw:ge(.26,y.govde)}));for(let d of a)t.add(...Object.values(d));let l=ge(.3,y.govde),h=An();t.add(l,h);let u=Xs(t,n,7.8,-3.6,{h:16.2});return{g:t,sirt:s,koltuk:o,st:r,lv:a,top:l,hal:h,k:u,hy:i,z0:n}},poz(e,t,n,i){let s=i.hy;as(e,-5,s,0),e.don("spine03",1),e.don("spine01",2),Td(e,s,i.z0),Y(e,0,-2);let r=s-(e.kiz?1.15:.9)+.05;i.koltuk.position.set(0,r-.35,.8);let[a,l]=Uo(e),h=l.clone().sub(a).normalize(),u=a.clone().addScaledVector(h,-.6),d=l.clone().addScaledVector(h,2.6);qs(i.sirt,u,d,c(0,-1,-1.3),.8),i.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25),It(i.st[0],c(0,r-.8,.8),c(0,i.z0+.1,.8)),It(i.st[1],u.clone().addScaledVector(c(0,-1,0),.5),c(0,i.z0+.1,u.z-1));let p=nt(e,".L"),f=p.y+5.2,m=v(-16,104,t)*C,x=e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L")),_=e.h("wrist.L").distanceTo(e.h("lowerarm01.L")),g=Math.sqrt(x*x+_*_+2*x*_*Math.cos(25*C))+.75;R.forEach(([b,S],L)=>{let z=c(p.x*S,f,p.z),I=c(S*Math.cos(m),0,Math.sin(m)),U=c(p.x*S,p.y-.1,p.z).addScaledVector(I,g);e.tut(b,U,c(0,-1,0),I,c(S*Math.sin(m),-.3,-Math.cos(m)));let A=i.lv[L];A.cap.position.copy(z),It(A.rod,z,c(U.x,f,U.z)),It(A.grip,c(U.x,U.y-.8,U.z),c(U.x,f,U.z)),A.drop.visible=!1,It(A.col,c(z.x*1,i.z0+.1,-3.4),c(z.x,f,-3.4)),It(A.fw,c(z.x,f,-3.4),z)}),It(i.top,c(p.x,f,-3.4),c(-p.x,f,-3.4));let M=c(p.x,f,p.z).addScaledVector(c(Math.cos(m),0,Math.sin(m)),g*.5);Io(i.k,M),e.yumruk(1),X(e,3),No(e,n),it(e,10,n);for(let b of[2,3])i.st[b].visible=!1}},x_={tempo:[1.5,.4,1.8,.4],kamera:[.8,6,8.2,1.4,9.4],kapak:[1,.8],kur(e){let t=new N,n=e.j.zemin,i=n+5.5;t.add(k(.8,.4,13,y.govde,0,n+.2,1.4),k(7.4,.4,.8,y.govde,0,n+.2,7),k(5.4,.4,.8,y.govde,0,n+.2,-3.6));let s=rn(6.2,10.4,.8),o=rn(5.6,.7,4);t.add(s,o);let r=[0,1,2,3,4,5].map(()=>ge(.3,y.govde));t.add(...r);let a=R.map(()=>({pad:rn(1,2.3,3),rod:ge(.28,y.govde),post:ge(.42,y.koyu),up:ge(.26,y.govde),cap:V(.6,.5,y.koyu,0,0,0,"y")}));for(let u of a)t.add(...Object.values(u));let l=An();t.add(l);let h=Xs(t,n,7.8,-3.6,{h:12.5,alt:!0});return{g:t,sirt:s,koltuk:o,st:r,lv:a,hal:l,k:h,hy:i,z0:n}},poz(e,t,n,i){let s=i.hy,o=-16;as(e,o,s,0),e.don("spine03",3),e.don("spine01",2),Y(e,0,-4);let[r,a]=Do(e),l=v(5,38,t)*C,h=s-1.5;R.forEach(([_,g],M)=>{let b=e.dp("upperleg01"+_),S=c(g*Math.sin(l),-.1,Math.cos(l)).normalize(),L=b.clone().addScaledVector(S,r),z=L.y-(i.z0+e.h("foot.L").y-e.j.zemin),I=Math.sqrt(Math.max(.01,a*a-z*z-.3)),U=c(L.x+g*.55,L.y-z,L.z-I),A=U.clone().sub(b).normalize(),T=L.clone().sub(b);T.addScaledVector(A,-T.dot(A)),e.bacak(_,U,T,(10+28*t)*g*C);let D=c(g*Math.cos(l),0,-Math.sin(l)),O=b.clone().addScaledVector(S,2.7).addScaledVector(D,1.45),q=i.lv[M];q.pad.position.copy(O),q.pad.quaternion.setFromRotationMatrix(new Zt().makeBasis(D.clone().cross(c(0,1,0)).negate().multiplyScalar((g>0,1)),c(0,1,0),D));let K=c(b.x,h,b.z);q.cap.position.copy(K),It(q.post,c(b.x,i.z0+.1,b.z),K);let ot=O.clone();ot.y=h,It(q.rod,K,ot),It(q.up,ot,c(O.x,O.y-1,O.z))});let u=s-(e.kiz?v(1.15,.7,.4):v(.9,.6,.4));i.koltuk.position.set(0,u-.35,.6);let[d,p]=Uo(e),f=p.clone().sub(d).normalize(),m=d.clone().addScaledVector(f,-.6),x=p.clone().addScaledVector(f,2.6);qs(i.sirt,m,x,c(0,-1,-1.3),.8),i.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25),It(i.st[0],c(0,u-.8,.6),c(0,i.z0+.1,.6)),It(i.st[1],m.clone().addScaledVector(c(0,-1,0),.5),c(0,i.z0+.1,m.z-1)),It(i.st[2],x.clone().addScaledVector(c(0,-1,0),1.5),c(0,i.z0+.1,x.z-3)),R.forEach(([_,g],M)=>{let b=c(3.7*g,s+.9,-.9);Zl(e,b,g),It(i.st[3+M],c(b.x,s-1.7,b.z),c(b.x,s+1.6,b.z))}),e.yumruk(1),X(e,-o*.8),No(e,n),it(e,40,n),i.st[5].visible=!1,Io(i.k,c(i.lv[0].pad.position.x,s-1.5,i.lv[0].pad.position.z))}};function Fo(e,t,n,i,s,o,r=15.5){let a=Xs(e,t,n,i,{h:r});return a.p=c(n,s,i+o*.9),e.add(k(1.2,.8,.5,y.koyu,n,s,i+o*.9),V(.45,.3,y.celik,n,s,i+o*.9,"x")),a}function Ed(e,t,n,i,s,o,r=1.4){yt(e,t,n,i),e.bacak(".L",c(r,mt(e),s),c(.15,1,.5),8*C),e.bacak(".R",c(-r,mt(e),o),c(-.15,1,.5),-8*C)}var Kl=()=>({c:[0,1].map(()=>ge(.1,y.lastik)),j:V(.22,.5,y.koyu,0,0,0,"y"),kn:[0,1].map(()=>V(.3,.3,y.koyu,0,0,0,"y"))});function Jl(e,t,n){e.j.position.copy(t),n.forEach((i,s)=>{It(e.c[s],t,i),e.kn[s].position.copy(i)})}var $l=(e,t)=>e.add(t.j,...t.c,...t.kn);function Oo(e,t,n){It(t,n,e.p);let i=n.distanceTo(e.p);e.L0??=i;let s=Math.abs(i-e.L0);e.sk.position.y=s,It(e.kb,c(e.x,e.py,e.z),c(e.x,e.top+s,e.z))}var v_={tempo:[1.6,.4,1.8,.4],kamera:[.45,8,9.4,.4,11.5],kapak:[1,.45],kur(e){let t=new N,n=e.j.zemin,i=[1,-1].map(o=>Fo(t,n,9.2*o,0,n+13.6,1)),s=R.map(()=>({c:An(),h:V(.2,1.3,y.celik,0,0,0,"y")}));for(let o of s)t.add(o.c,o.h);return{g:t,ks:i,hd:s,z0:n}},poz(e,t,n,i){Ed(e,16,.55,-.5,1.8,-1.4),e.don("spine02",-3),Y(e,-2,2);let s=v(-4,78,t)*C,o=4.2;R.forEach(([r,a],l)=>{let h=nt(e,r),u=c(a*Math.cos(s),0,Math.sin(s)),d=h.clone().addScaledVector(u,o);d.y+=v(.5,-2.1,t),e.tut(r,d,c(0,-1,0),u,c(.3*a,-1,.2)),i.hd[l].h.position.copy(d);let p=i.ks[l];Oo(p,i.hd[l].c,d.clone().add(c(0,.65,0)))}),e.yumruk(1),X(e,-14),ct(e,n,8),it(e,-16,n)}},M_={tempo:[1.5,.5,1.8,.4],kamera:[1.2,8,9.4,3.2,10.4],kapak:[1,1.2],kur(e){let t=new N,n=e.j.zemin,i=Fo(t,n,0,9.4,n+13.2,-1),s=Kl();$l(t,s);let o=An();return t.add(o),{g:t,k:i,r:s,cab:o,z0:n}},poz(e,t,n,i){yt(e,-5,.2,.2),e.don("spine02",2);for(let[r,a]of R)e.bacak(r,c(1.7*a,mt(e),-.2),c(.1*a,1,.5),9*a*C);Y(e,v(0,4,t),v(2,-10,t));let s=[];R.forEach(([r,a])=>{let l=nt(e,r),h=c(l.x+a*v(-1.2,0,t),l.y+v(1.6,2.3,t),l.z+v(4.6,1.9,t)),u=c(0,v(0,1,t),v(1,.2,t));e.tut(r,h,c(0,-1,0),u,c(.9*a,v(-.6,.2,t),-.6)),s.push(h)}),e.yumruk(1),X(e,v(-4,-10,t));let o=s[0].clone().add(s[1]).multiplyScalar(.5);o.z+=1,o.y+=.3,Jl(i.r,o,s),Oo(i.k,i.cab,o),ct(e,n,6),it(e,6,n)}},b_={tempo:[1.4,.4,1.9,.4],kamera:[1.25,7.4,9,3.6,10.6],kapak:[.85,1.25],kur(e){let t=new N,n=e.j.zemin,i=Fo(t,n,0,9.6,n+1.3,-1),s=new N;s.add(V(.13,4.2,y.celik,0,0,0),V(.19,1.3,y.lastik,1,0,0),V(.19,1.3,y.lastik,-1,0,0)),t.add(s);let o=An();return t.add(o),{g:t,k:i,bar:s,cab:o,z0:n}},poz(e,t,n,i){yt(e,-2,.1,.1),e.don("spine02",-1);for(let[l,h]of R)e.bacak(l,c(1.7*h,mt(e),-.1),c(.1*h,1,.5),9*h*C);Y(e,-4,-4);let s=v(6,140,t)*C,o=e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L")),r=e.h("wrist.L").distanceTo(e.h("lowerarm01.L")),a=c(0,0,0);R.forEach(([l,h])=>{let d=nt(e,l).clone().addScaledVector(c(.25*h,-1,.1).normalize(),o),p=c(-.3*h,-Math.cos(s),Math.sin(s)).normalize(),f=d.clone().addScaledVector(p,r+1.05);f.x=1.5*h,e.tut(l,f,c(-h,0,0),p,c(.2*h,-.4,-1)),a=f}),e.yumruk(1),X(e,3),i.bar.position.set(0,a.y,a.z),Oo(i.k,i.cab,c(0,a.y,a.z+.2)),ct(e,n,3),it(e,0,n)}},S_={tempo:[1.5,.45,1.8,.4],kamera:[-1.2,8.2,9.4,-2,10.4],kapak:[1,-1.2],kur(e){let t=new N,n=e.j.zemin,i=Fo(t,n,0,-9,n+8.5,1),s=Kl();$l(t,s);let o=An();return t.add(o),{g:t,k:i,r:s,cab:o,z0:n}},poz(e,t,n,i){Ed(e,20,.5,-.6,1.6,-1.5),e.don("spine02",-4),Y(e,6,0);let o=v(220,68,at(t))*C,r=[],a=e.h("wrist.L").distanceTo(e.h("lowerarm01.L")),l=e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L"));R.forEach(([p,f])=>{let m=nt(e,p),x=m.clone().addScaledVector(c(f*-.08,.95,.3).normalize(),l),_=c(-.34*f*(1-t*.6),Math.sin(o),Math.cos(o)).normalize(),g=x.clone().addScaledVector(_,a+v(.8,1.12,t));e.tut(p,g,c(0,-Math.cos(o),Math.sin(o)),c(0,Math.sin(o),Math.cos(o)),x.clone().sub(m.clone().add(g).multiplyScalar(.5))),r.push(g)}),e.yumruk(1),X(e,-18);let h=i.k.p,u=r[0].clone().add(r[1]).multiplyScalar(.5),d=u.clone().add(h.clone().sub(u).normalize().multiplyScalar(1.4));Jl(i.r,d,r),Oo(i.k,i.cab,d),ct(e,n,20),it(e,30,n)}},w_={tempo:[1.6,.4,1.8,.4],kamera:[1.3,8.2,10.6,3.2,11],kapak:[1,1.3],kur(e){let t=new N,n=e.j.zemin,i=Fo(t,n,0,9.6,n+16.2,-1,17.2),s=Kl();$l(t,s);let o=An();t.add(o);let r=rn(4.6,.5,9.6,0,n+.25,-1.4,y.minder);return t.add(r),{g:t,k:i,r:s,cab:o,pad:r,z0:n}},poz(e,t,n,i){let[s,o]=Do(e),r=i.z0+.5+.62,a=r+s*.995;as(e,0,a,0);for(let[d,p]of R){let f=e.dp("upperleg01"+d),m=c(1.45*p,r,.15),x=c(1.5*p,r,m.z-o*.998),_=x.clone().sub(f).normalize(),g=m.clone().sub(f);g.addScaledVector(_,-g.dot(_)),e.bacak(d,x,g,0),e.dunyaKoy("foot"+d,new bt().setFromAxisAngle(c(1,0,0),Math.PI))}let l=v(-4,62,t);e.don("spine04",l*.22),e.don("spine03",l*.3),e.don("spine02",l*.3),e.don("spine01",l*.18),Y(e,0,v(0,6,t)),e.don("neck01",-l*.18);let h=[];R.forEach(([d,p])=>{let f=e.tasi("head",2.2*p,8.5,1);e.tut(d,f,c(0,0,1),c(0,1,.1),c(1*p,-.3,.4)),h.push(f)}),e.yumruk(1);let u=h[0].clone().add(h[1]).multiplyScalar(.5);u.y+=.8,u.z+=1.2,Jl(i.r,u,h),Oo(i.k,i.cab,u),i.pad.position.set(0,r-.62-.25,-1.4),ct(e,n,-10),it(e,-10-t*40,n)}},On={leg_press:l_,leg_ext:h_,leg_curl:u_,calf_m:d_,chest_press:f_,incline_m:m_,omuz_m:g_,row_m:y_,pec_deck:__,abductor:x_,cable_fly:v_,face_pull:M_,cable_curl:b_,oh_cable:S_,crunch:w_};var Zs=c(1,0,0),Ne=e=>e.j.zemin,T_=e=>c(0,e.h("upperleg01.L").y,e.h("upperleg01.L").z);var Bo=e=>[e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),e.h("lowerleg01.L").distanceTo(e.h("foot.L"))],E_=(e,t,n,i,s)=>{t.ds[n].position.copy(e.dp("wrist"+i,e.el(i).g.clone())),t.ds[n].quaternion.setFromUnitVectors(c(1,0,0),s.clone().normalize())};function Ks(e=1.7,t=0){let n=new N;n.add(V(.13,13.2-2*t,y.celik,0,0,0));for(let i of[1,-1])n.add(V(.24,4,y.celik,i*(8.5-t),0,0),V(.4,.2,y.celik,i*(6.6-t),0,0),Qt(e,.62,y.mavi,i*(7.1-t)),Qt(e*.78,.42,y.lastik,i*(7.66-t)),V(.36,.3,y.koyu,i*(8.05-t),0,0));return n}function jl(e,t,n,i){let s=k(n,n,e.distanceTo(t),i,0,0,0);return s.position.copy(e).add(t).multiplyScalar(.5),s.lookAt(t),s}var Ci=(e,t=y.celik)=>V(e,1,t,0,0,0,"y"),ua=()=>Ci(.05,y.kablo);function gn(e,t,n){let i=n.clone().sub(t),s=Math.max(i.length(),.001);e.scale.y=s,e.position.copy(t).addScaledVector(i,.5),e.quaternion.setFromUnitVectors(c(0,1,0),i.multiplyScalar(1/s))}var th=(e,t,n,i=0,s=0,o=0,r=y.minder)=>je(new En(e,t,n,3,Math.min(e,t,n)*.4),r,i,s,o);function kd(e,t,n){e.don("root",t);let i=e.h("root").clone().sub(T_(e)).applyAxisAngle(Zs,t*C);e.k.root.position.copy(n.clone().add(i))}var Go=4.3;function A_(e,t,n,i){let s=n*C,o=c(0,-Math.sin(s),Math.cos(s)),r=c(0,Math.cos(s),Math.sin(s)),a=t.clone().addScaledVector(o,Go).addScaledVector(r,i);return kd(e,-90+n,a),{H:a,dir:o,n:r}}var k_=(e,t,n,i=0)=>e.dunyaKoy("foot"+t,new bt().setFromEuler(new Je(n*C,i*C,0,"YXZ")));function Vo(e,t,n=0){let{H:i}=A_(e,t,n,e.kiz?.85:.8);return e.don("spine03",3),e.don("spine01",e.kiz?12:4),e.don("kuyruk0",-60,-70,0),e.kiz&&e.don("sac0",-70,0,25),Y(e,-4,-8),i}var Ys=30;function eh(e,t=Ys){let i=Ne(e)+3.9,s=t*C,o=c(0,-Math.sin(s),Math.cos(s)),r=c(0,Math.cos(s),Math.sin(s)),a=c(0,i+1.15,-.2);return{C:a.clone().addScaledVector(o,-Go).addScaledVector(r,-(e.kiz?.85:.8)),H0:a,dir:o,n:r,ys:i}}function Rd(e,t,n,i,s){let o=(i+s)/2;e.add(k(2.1,.55,s-i,y.minder,0,n-.28,o),k(.5,.3,s-i-1.6,y.govde,0,n-.7,o));for(let r of[i+1.1,s-1.1])e.add(k(.45,n-t-.7,.45,y.govde,0,(n-.7+t)/2,r),k(2.6,.3,.5,y.govde,0,t+.15,r))}function da(e,t){let n=Ne(t),{C:i,dir:s,n:o,ys:r}=eh(t),a=-8.2,l=(i.y-r)/Math.sin(Ys*C)+.6,h=k(2.1,.55,l-a,y.minder,0,0,0);h.position.copy(i).addScaledVector(s,(a+l)/2).addScaledVector(o,-.28),h.rotation.x=Ys*C;let u=k(.5,.3,l-a-2.4,y.govde,0,0,0);u.position.copy(i).addScaledVector(s,(a+l)/2).addScaledVector(o,-.7),u.rotation.x=Ys*C,e.add(h,u),e.add(k(2.1,.55,4.6,y.minder,0,r-.28,1.1),k(.5,.3,4.4,y.govde,0,r-.7,1.1));let d=i.z+s.z*(a+2.2),p=i.y+s.y*(a+2.2)-.7;e.add(k(.45,p-n,.45,y.govde,0,(p+n)/2,d),k(2.6,.3,.5,y.govde,0,n+.15,d)),e.add(k(.45,r-.7-n,.45,y.govde,0,(r-.7+n)/2,3),k(2.6,.3,.5,y.govde,0,n+.15,3)),e.add(k(.5,.3,3-d+.6,y.govde,0,n+.15,(3+d)/2))}function Cd(e){return[1,-1].map(n=>{let i=new N;return i.add(k(.5,1,.5,y.govde,0,0,-.9),k(.5,.4,1,y.celik,0,0,-.2),k(.5,.4,2.8,y.govde,0,0,-1)),i.position.x=5*n,e.add(i),i})}function zd(e,t,n,i,s){let o=Math.max(s,n+.8);for(let r of e){r.position.z=i;let[a,l,h]=r.children;a.scale.y=o-t,a.position.y=(o+t)/2,l.position.y=n-.4,h.position.y=t+.2}}var ye={},Ld=ye;function Pd(e,t,n,i){let{C:s,dir:o,n:r}=eh(e),a=Vo(e,s,Ys);for(let[m,x]of R)e.bacak(m,c((e.kiz?1.9:2.1)*x,mt(e),a.z+3.3),c(.45*x,1,.2),14*x*C);Y(e,-4,-12);let l=wt(e),h=nt(e,".L"),u=e.kiz?2.9:3.4,d=h.clone().addScaledVector(r,1.55).addScaledVector(o,1.2),p=c(0,h.y+l+.7,h.z+.55),f=c(0,v(d.y,p.y,n),i?v(d.z,p.z,.5):v(d.z,p.z,n));for(let[m,x]of R)e.tut(m,c(u*x,f.y,f.z),c(x,0,0),c(0,1,.12),c(.8*x,-1,.5));return e.yumruk(1),X(e,0),{p:f,p1:p}}ye.incline_bb={tempo:[1.3,.3,1.7,.35],kamera:[1,6.9,8.7,-2.2,9.4],kapak:[1,1],kur(e){let t=new N;da(t,e);let n=Ks(1.7);return t.add(n),{g:t,bar:n,raf:Cd(t),z0:Ne(e)}},poz(e,t,n,i){let{p:s,p1:o}=Pd(e,i,t,!1);i.bar.position.copy(s),zd(i.raf,i.z0,o.y,o.z,o.y+1.2)}};function R_(e,t,n,i){let s=Vo(e,c(0,t.top,-4.6));for(let[d,p]of R)e.bacak(d,c((e.kiz?1.9:2.1)*p,mt(e),s.z+3.5),c(.45*p,1,.2),14*p*C);Y(e,-4,-12);let o=wt(e),r=e.kiz?2.9:3.4,a=nt(e,".L"),l=a.y+o+.7,h=i?a.z+.6:v(a.z+(e.kiz?1.15:.9),a.z+.2,n),u=c(0,v(t.top+2.62,l,n),h);for(let[d,p]of R)e.tut(d,c(r*p,u.y,u.z),c(p,0,0),c(0,1,.12),c(.8*p,-1,.5));return e.yumruk(1),X(e,0),{p:u,y1:l}}var la=-20;function Ql(e){let t=Ne(e),n=c(0,t+3.2,-3.6),i=la*C,s=c(0,-Math.sin(i),Math.cos(i)),o=c(0,Math.cos(i),Math.sin(i)),r=n.clone().addScaledVector(s,Go).addScaledVector(o,e.kiz?.85:.8),a=c(0,r.y-3.5,r.z+3.7);return{z0:t,C:n,dir:s,n:o,H:r,A:a}}ye.decline_bb={tempo:[1.3,.3,1.7,.35],kamera:[1,5.6,7.4,-2,9.6],kapak:[1,1],kur(e){let t=new N,{z0:n,C:i,dir:s,n:o,A:r}=Ql(e),a=-4.6,l=Go+3.4,h=k(2.1,.55,l-a,y.minder,0,0,0);h.position.copy(i).addScaledVector(s,(a+l)/2).addScaledVector(o,-.28),h.rotation.x=la*C;let u=k(.5,.3,l-a-1.6,y.govde,0,0,0);u.position.copy(i).addScaledVector(s,(a+l)/2).addScaledVector(o,-.7),u.rotation.x=la*C,t.add(h,u);for(let x of[a+1,l-1]){let _=i.clone().addScaledVector(s,x).addScaledVector(o,-.7);t.add(k(.45,_.y-n,.45,y.govde,0,(_.y+n)/2,_.z),k(2.6,.3,.5,y.govde,0,n+.15,_.z))}let d=i.clone().addScaledVector(s,a+1),p=i.clone().addScaledVector(s,l-1);t.add(k(.5,.3,p.z-d.z+.6,y.govde,0,n+.15,(d.z+p.z)/2));let f=r.z+2.4;t.add(k(5,.3,3.4,y.govde,0,r.y-(mt(e)-n)-.15,r.z+.7)),t.add(k(.5,r.y+1-n,.5,y.govde,0,(r.y+1+n)/2,f),k(2.6,.3,.5,y.govde,0,n+.15,f)),t.add(V(.5,4.8,y.minder,0,r.y+.95,r.z+.5),jl(c(0,r.y+1,r.z+.5),c(0,r.y+1,f),.4,y.govde)),t.add(V(.5,4.8,y.minder,0,r.y+.2,r.z+1.55));let m=Ks(1.7);return t.add(m),{g:t,bar:m,raf:Cd(t),z0:n}},poz(e,t,n,i){let{C:s,A:o}=Ql(e),r=Vo(e,s,la);for(let[x,_]of R)e.bacak(x,c(1.7*_,o.y,o.z),c(.3*_,1,.1),8*_*C);Y(e,-4,-12);let a=wt(e),l=e.kiz?3:3.5,h=nt(e,".L"),{dir:u,n:d}=Ql(e),p=h.clone().addScaledVector(d,1.55).addScaledVector(u,2),f=h.y+a+.7,m=c(0,v(p.y,f,t),v(p.z,h.z+.45,t));for(let[x,_]of R)e.tut(x,c(l*_,m.y,m.z),c(_,0,0),c(0,1,.12),c(.8*_,-1,.5));e.yumruk(1),X(e,0),i.bar.position.copy(m),zd(i.raf,i.z0,f,h.z+.45,f+1.2)}};function Id(e,t,n){let i=new N,s=[];for(let o of[1,-1]){i.add(k(.6,n-t,.7,y.govde,6.3*o,(n+t)/2,-1),k(.5,.35,4.8,y.govde,6.3*o,t+.18,-1)),i.add(V(.09,n-t-.6,y.celik,6.3*o,(n+t)/2,-.55,"y"));let r=k(.9,1.5,1.5,y.koyu,6.3*o,0,-.3);i.add(r),s.push(r);for(let a=0;a<6;a++)i.add(k(.5,.18,.5,y.celik,6.3*o,t+2.4+a*1.6,-.62))}return i.add(k(13.2,.6,.7,y.govde,0,n,-1),k(13.2,.4,.5,y.govde,0,t+.2,-1)),e.add(i),{sm:i,car:s}}var Dd=(e,t,n)=>{e.sm.position.z=n;for(let i of e.car)i.position.y=t};ye.smith_bench={tempo:[1.3,.3,1.7,.35],kamera:[1,5.8,6.8,-1.6,10.4],kapak:[1,1],ust:.16,kur(e){let t=new N,n=Ne(e),i=n+3.9;Rd(t,n,i,-10.2,1);let s=Ks(1.7);return t.add(s),{g:t,bar:s,top:i,sj:Id(t,n,n+12.8)}},poz(e,t,n,i){let{p:s}=R_(e,i,t,!0);i.bar.position.copy(s),Dd(i.sj,s.y,s.z)}};ye.smith_incline={tempo:[1.3,.3,1.7,.35],kamera:[1,6.4,8,-1.6,10.4],kapak:[1,1],kur(e){let t=new N;da(t,e);let n=Ks(1.7);return t.add(n),{g:t,bar:n,sj:Id(t,Ne(e),Ne(e)+14.2)}},poz(e,t,n,i){let{p:s}=Pd(e,i,t,!0);i.bar.position.copy(s),Dd(i.sj,s.y,s.z)}};function Ud(e,t){if(t===void 0){let{C:i,dir:s,n:o}=eh(e),r=Vo(e,i,Ys);for(let[a,l]of R)e.bacak(a,c((e.kiz?1.9:2.1)*l,mt(e),r.z+3.3),c(.45*l,1,.2),14*l*C);return Y(e,-4,-12),{dir:s,n:o}}let n=Vo(e,c(0,t,-4.6));for(let[i,s]of R)e.bacak(i,c((e.kiz?1.9:2.1)*s,mt(e),n.z+3.5),c(.45*s,1,.2),14*s*C);return Y(e,-4,-12),{dir:c(0,0,1),n:c(0,1,0)}}var C_=e=>e.clone().lerp(c(0,1,0),.25).normalize();function Nd(e,t,n){let i=C_(n);return c(Math.sin(e)*t,0,0).addScaledVector(i,Math.cos(e)*.97-.12*Math.sin(e)).add(c(0,0,.02)).normalize()}function z_(e,t,n,i=c(0,1,0)){let s=wt(e),o=v(8,82,at(n))*C,r=s*.93+.3;R.forEach(([a,l],h)=>{let u=nt(e,a),d=Nd(o,l,i),p=u.clone().addScaledVector(d,r);p.x=Math.max(p.x*l,.45)*l,e.tut(a,p,c(0,0,1),d,c(l,-.6,.1)),E_(e,t,h,a,c(0,0,1))}),e.yumruk(1)}var Fd=e=>({tempo:[1.5,.45,1.9,.35],kamera:e?[1,6.4,7.8,-2.2,9]:[1,5.4,6.2,-2.4,8.8],kapak:[1,1],kur(t){let n=new N,i=[me(.9),me(.9)];return n.add(...i),e?da(n,t):Rd(n,Ne(t),Ne(t)+3.9,-10.2,1),{g:n,ds:i,top:Ne(t)+3.9}},poz(t,n,i,s){let{n:o}=Ud(t,e?void 0:s.top);z_(t,s,n,o),X(t,0)}});ye.db_fly=Fd(!1);ye.incline_fly=Fd(!0);function Od(e,t,n,i,s){let o=(i+s)/2;e.add(k(8.4,.55,s-i,y.minder,0,n-.28,o),k(7.4,.3,.5,y.govde,0,n-.7,o));for(let r of[-3.2,3.2])e.add(k(.45,n-t-.7,.45,y.govde,r,(n-.7+t)/2,o),k(.5,.3,2.6,y.govde,r,t+.15,o))}ye.bench_dips={tempo:[1.4,.3,1.6,.4],kamera:[.9,5.4,7.2,-.6,8.8],kapak:[1,.85],kur(e){let t=new N,n=Ne(e),i=n+4.2;return Od(t,n,i,-4.2,-2.1),{g:t,hb:i,z0:n}},poz(e,t,n,i){let s=wt(e)*.985+.4,o=e.kiz?2.3:2.9,r=v(6,14,t);yt(e,r,0,0),e.don("spine02",-2),Y(e,v(-4,4,t),v(-4,6,t));let a=nt(e,".L"),l=-2.5,h=i.hb+v(s-.6,3.3,t);e.k.root.position.add(c(0,h-a.y,l+.6+v(0,0,t)-a.z));let u=c(0,e.dp("upperleg01.L").y,e.dp("upperleg01.L").z);for(let[d,p]of R)e.bacak(d,c(1.1*p,mt(e),u.z+7.2),c(.15*p,1,.1),6*p*C);for(let[d,p]of R)e.tut(d,c(o*p,i.hb+.12,l),c(p,0,.1),c(-.1*p,0,1),c(.3*p,.15,-1));e.yumruk(.1),X(e,-r*.5),ct(e,n,-10),it(e,-r*.4,n)}};function Bd(e,t,n,i,s,o,r){let a=Ne(e),l=Bo(e)[0]+Bo(e)[1],h=l+4.55,u=c(0,a+1.25,-8.2),d=Math.min(.97,.317+i/h),p=Math.max(.05,d-.195),f=Math.asin(v(d,p,t))+(e.kiz?.012:0),m=u.clone(),x=m.clone().add(c(0,Math.sin(f),Math.cos(f)).multiplyScalar(l*.998)),_=90-f/C;e.don("root",_);let g=c(0,e.h("upperleg01.L").y,e.h("upperleg01.L").z),M=e.h("root").clone().sub(g).applyAxisAngle(Zs,_*C);e.k.root.position.copy(x.add(M));for(let[L,z]of R)e.bacak(L,c(.75*z,m.y,m.z),c(.1*z,-1,.1),0),e.dunyaKoy("foot"+L,new bt().setFromAxisAngle(Zs,62*C)),e.don("toe1-1"+L,-48);Y(e,v(0,-4,t),v(10,-8,t));let b=Math.asin(d),S=c(0,a+i+.1,m.z+Math.cos(b)*h-.35);for(let[L,z]of R)e.tut(L,c(s*z,S.y,S.z),c(z,0,.12),c(-(r||.12)*z,0,1),c(o*z,.35,-1));return e.yumruk(.08),X(e,-40+i*4),ct(e,n,-38),it(e,-20,n),S}ye.sinav_dar={tempo:[1.6,.2,1,.4],kamera:[1.15,3.8,5.6,-.6,9.4],kapak:[.2,1.15],ust:.16,kur:()=>({g:new N}),poz(e,t,n){Bd(e,t,n,0,e.kiz?1:1.25,.1,.35)}};ye.sinav_egim={tempo:[1.6,.2,1,.4],kamera:[1.15,4.6,6.4,-.6,9.4],kapak:[.2,1.15],ust:.16,kur(e){let t=new N,n=Ne(e);return Od(t,n,n+3.9,-1.3,1.3),{g:t}},poz(e,t,n,i){let s=Bd(e,t,n,3.9,e.kiz?2.5:3.25,.75,.12);i.g.position.z=s.z}};function nh(e,t,n){let i=new N,s=Ne(e),o=n+4.2,r=-6.2;i.add(V(.15,2*o+1,y.celik,0,t,0));for(let a of[1,-1]){i.add(k(.5,t-s+.5,.5,y.govde,a*o,(t+s)/2-.25,r),k(.5,.35,5,y.govde,a*o,s+.18,r+1.2),k(.45,.45,-r+.5,y.govde,a*o,t-.1,r/2));let l=k(.3,.3,7,y.govde,a*o,s+(t-s)*.5,r+2.2);l.rotation.x=-.6,i.add(l)}return i}function Vd(e,t,n,i=0){let[s,o]=Bo(e);for(let[r,a]of R){let l=e.dp("upperleg01"+r),h=l.clone().add(c(0,-Math.cos(t*C),Math.sin(t*C)).multiplyScalar(s)),u=h.clone().add(c(0,-Math.cos(n*C),Math.sin(n*C)).multiplyScalar(o*.999));u.x=l.x;let d=l.clone().add(u).multiplyScalar(.5);e.bacak(r,u,h.clone().sub(d).add(c(0,0,.05)),6*a*C),e.dunyaKoy("foot"+r,new bt().setFromAxisAngle(Zs,40*C))}}ye.chinup={tempo:[1.5,.35,1.6,.5],kamera:[.6,11.2,11.8],kapak:[1,.6],kur(e){let t=Ne(e)+21;return{g:nh(e,t,e.kiz?2.4:2.9),bar_y:t}},poz(e,t,n,i){let s=e.kiz?2.4:2.9,o=wt(e)*.99+.95;yt(e,-v(0,10,t),0,0),e.don("spine02",v(0,2,t)),Y(e,v(6,-2,t),v(0,-4,t));let r=nt(e,".L"),a=v(i.bar_y-o,i.bar_y-2,t);e.k.root.position.add(c(0,a-r.y,v(0,-1,t)-r.z)),Vd(e,v(-4,-10,t),v(-8,-35,t),0);for(let[l,h]of R)e.tut(l,c(s*h,i.bar_y,0),c(-h,0,0),c(0,1,-.2),c(.15*h,-1,v(.3,.9,t)));e.yumruk(1),X(e,v(0,24,t)),ct(e,n,20),it(e,v(0,-6,t),n)}};ye.inv_row={tempo:[1.3,.4,1.7,.4],kamera:[1,5.6,6.8,3,11.6],kapak:[1,1],kur(e){let t=Ne(e)+9.6;return{g:nh(e,t,e.kiz?3.1:3.6),by:t}},poz(e,t,n,i){let s=Ne(e),[o,r]=Bo(e),a=(o+r)*.995,l=e.kiz?.85:.8,h=e.kiz?3.1:3.6,u=wt(e)*.985+.8,d=v(u,2,at(t)),p=c(0,mt(e),10.6),f=S=>{let L=c(0,Math.sin(S),-Math.cos(S)),z=c(0,Math.cos(S),Math.sin(S)),I=p.clone().addScaledVector(L,-a*0).addScaledVector(c(0,Math.sin(S),-Math.cos(S)),a);return{u:L,n:z,H:I,S:I.clone().addScaledVector(L,Go).addScaledVector(z,l+.7)}},m=.05,x=1.3;for(let S=0;S<40;S++){let L=(m+x)/2,z=f(L).S;Math.hypot(z.y-i.by,z.z)>d?m=L:x=L}let{H:_,u:g,n:M}=f(m),b=m/C;kd(e,-90+b,_),e.don("spine03",3),e.don("spine01",e.kiz?8:2),e.don("kuyruk0",-60,-70,0),e.kiz&&e.don("sac0",-70,0,25);for(let[S,L]of R)e.bacak(S,c(.9*L,p.y,p.z),c(.2*L,.4,.6),0),k_(e,S,-b-20);Y(e,v(0,-4,t),v(-4,-12,t));for(let[S,L]of R)e.tut(S,c(h*L,i.by,0),c(L,0,0),c(0,1,-.2),c(.5*L,-.6,v(.3,.9,t)));e.yumruk(1),X(e,v(10,22,t))}};ye.shrug_bb={tempo:[.9,.5,1.5,.35],kamera:[2.6,9.4,9.2],kapak:[1,2.6],kur(){let e=new N,t=Ks(1.7);return e.add(t),{g:e,bar:t}},poz(e,t,n,i){yt(e,1,.12,.05);for(let[h,u]of R)e.bacak(h,c((e.kiz?1.5:1.85)*u,mt(e),0),c(.18*u,0,1),10*u*C);Y(e,v(-4,22,t),0);let s=wt(e)*.985+.85,o=e.kiz?2.1:2.6,r=nt(e,".L"),a=r.y-Math.sqrt(Math.max(1,s*s-(o-r.x)**2)),l=Ue(e,a,r,.95);for(let[h,u]of R)e.tut(h,c(o*u,a,l),c(u,0,0),c(0,-1,0),c(.6*u,0,-1));e.yumruk(1),i.bar.position.set(0,a,l),X(e,0),ct(e,n),it(e,0,n)}};function ih(e,t,n,i,s,o,r=15.5){let a=t+r,l=13,h=4;for(let f of[1,-1])e.add(k(.4,r,.5,y.govde,n+f*1.5,t+r/2,i),V(.07,r-1.2,y.celik,n+f*.6,t+r/2,i,"y"));e.add(k(3.4,.5,.7,y.govde,n,a,i),k(4,.4,2.8,y.govde,n,t+.2,i+.5),k(2.4,.5,1.4,y.govde,n,a+.5,i)),e.add(V(.55,.3,y.koyu,n,a-.55,i+.55));let u=new N;for(let f=0;f<l;f++)(f<h?u:e).add(k(2.1,.36,1.1,f%2?y.koyu:y.lastik,n,t+.9+(l-1-f)*.4,i));let d=ua();e.add(u,d);let p=c(n,s,i+o*.9);return e.add(k(1.2,.8,.5,y.koyu,n,s,i+o*.9),V(.45,.3,y.celik,n,s,i+o*.9,"x")),{sk:u,kb:d,x:n,z:i,p,py:a-.55,top:t+.9+(l-1)*.4+.2,L0:null}}function sh(e,t,n){gn(t,n,e.p);let i=n.distanceTo(e.p);e.L0??=i;let s=Math.abs(i-e.L0);e.sk.position.y=s,gn(e.kb,c(e.x,e.py,e.z),c(e.x,e.top+s,e.z))}var L_=()=>{let e=new N;return e.add(V(.2,1.3,y.celik,0,0,0,"y"),V(.32,.18,y.koyu,0,.7,0,"y")),e};function pa(e,t,n,i,s,o,r=1.4){yt(e,t,n,i),e.bacak(".L",c(r,mt(e),s),c(.15,1,.5),8*C),e.bacak(".R",c(-r,mt(e),o),c(-.15,1,.5),-8*C)}function Ho(e,t,n,i){return function(o){let r=new N,a=Ne(o),l=t.map(u=>ih(r,a,u,n,a+e,i)),h=l.map(()=>({c:ua(),h:L_()}));for(let u of h)r.add(u.c,u.h);return{g:r,ks:l,hd:h,z0:a}}}var fa=(e,t,n,i,s,o,r,a)=>{e.tut(i,o,c(0,-1,0),r,a),t.hd[n].h.position.copy(o),sh(t.ks[Math.min(n,t.ks.length-1)],t.hd[n].c,o.clone().add(c(0,.7,0)))};ye.cross_alt={tempo:[1.6,.4,1.8,.4],kamera:[.45,7.4,9,.4,11.5],kapak:[1,.45],kur:Ho(1.4,[9.2,-9.2],0,1),poz(e,t,n,i){pa(e,14,.5,-.5,1.8,-1.4),e.don("spine02",-2),Y(e,-2,2);let s=wt(e)*.93+.4,o=c(0,0,0);R.forEach(([r,a],l)=>{let h=nt(e,r),u=c(v(.78,.1,at(t))*a,v(-.62,.32,t),v(.12,.93,t)).normalize(),d=h.clone().addScaledVector(u,s);fa(e,i,l,r,a,d,u,c(.3*a,-1,.2)),o.add(d)}),e.yumruk(1),X(e,-14+10*t),ct(e,n,8),it(e,-16,n)}};ye.cross_ust={tempo:[1.6,.4,1.8,.4],kamera:[.45,8,9.4,.4,11.5],kapak:[1,.45],kur:Ho(13.6,[9.2,-9.2],0,1),poz(e,t,n,i){pa(e,22,.55,-.5,1.8,-1.4),e.don("spine02",-3),Y(e,-2,2);let s=wt(e)*.93+.4;R.forEach(([o,r],a)=>{let l=nt(e,o),h=c(v(.95,.12,at(t))*r,v(.3,-.85,t),v(.1,.62,t)).normalize(),u=l.clone().addScaledVector(h,s);fa(e,i,a,o,r,u,h,c(.3*r,-1,.2))}),e.yumruk(1),X(e,-20),ct(e,n,12),it(e,-16,n)}};ye.cable_fly_tek={tempo:[1.6,.4,1.8,.4],kamera:[.45,8,9.4,.4,11.5],kapak:[1,.45],kur:Ho(11.4,[9.2],0,1),poz(e,t,n,i){pa(e,12,.5,-.5,1.8,-1.4),e.don("spine02",-2),Y(e,-2,2);let s=wt(e)*.93+.4,o=nt(e,".L"),r=v(-4,100,at(t))*C,a=c(Math.cos(r),0,Math.sin(r)),l=o.clone().addScaledVector(a,s);l.y-=.3,fa(e,i,0,".L",1,l,a,c(.3,-1,.2));let h=e.tasi("root",-2.6,1.8,.4);e.tut(".R",h,c(0,0,1),c(0,-1,.2),c(-1,0,-1)),e.yumruk(1,".L"),e.yumruk(.3,".R"),X(e,-12),ct(e,n,8),it(e,-16,n)}};ye.cable_press={tempo:[1.2,.3,1.7,.35],kamera:[.9,8,9.8,-3,12.4],kapak:[1,1],kur:Ho(11,[9.2,-9.2],-9,-1),poz(e,t,n,i){pa(e,12,.45,-.4,1.8,-1.4),e.don("spine02",-2),Y(e,v(-2,6,t),v(-2,6,t));let s=wt(e)*.985;R.forEach(([o,r],a)=>{let l=nt(e,o),h=c(l.x-.4*r*t+.5*r*(1-t),l.y-v(.5,.1,t),l.z+v(1,s,at(t))+.5);h.x=v(2.1,.5,t)*(e.kiz?.92:1)*r,fa(e,i,a,o,r,h,c(0,0,1),c(.9*r,.2,-.6))}),e.yumruk(1),X(e,-8),ct(e,n,8),it(e,-10,n)}};ye.cable_incline_fly={tempo:[1.6,.4,1.8,.4],kamera:[1,6.4,7.8,-2.2,9.6],kapak:[1,1],kur(e){let t=Ho(1.3,[10.8,-10.8],-2.6,1)(e);return da(t.g,e),t},poz(e,t,n,i){let{n:s}=Ud(e),o=wt(e),r=v(8,82,at(t))*C,a=o*.93+.3;R.forEach(([l,h],u)=>{let d=nt(e,l),p=Nd(r,h,s),f=d.clone().addScaledVector(p,a);f.x=Math.max(f.x*h,.45)*h,e.tut(l,f,c(0,-1,0),c(0,0,1),c(h,-.6,.1)),i.hd[u].h.position.copy(f),i.hd[u].h.rotation.z=Math.PI/2,sh(i.ks[u],i.hd[u].c,f)}),e.yumruk(1),X(e,0)}};ye.cable_pullover={tempo:[1.3,.4,1.8,.4],kamera:[1.2,9,10.2,3,10.6],kapak:[1,1.2],kur(e){let t=new N,n=Ne(e),i=ih(t,n,0,9.6,n+16.8,-1,17.4),s=new N;s.add(V(.13,4.6,y.celik,0,0,0),V(.19,1.3,y.lastik,1.2,0,0),V(.19,1.3,y.lastik,-1.2,0,0));let o=ua();return t.add(s,o),{g:t,k:i,bar:s,cab:o,z0:n}},poz(e,t,n,i){yt(e,22,.3,-.4),e.don("spine02",-3);for(let[a,l]of R)e.bacak(a,c(1.7*l,mt(e),0),c(.15*l,1,.9),9*l*C);Y(e,v(8,-4,t),v(2,-6,t));let s=wt(e)*.985+.3,o=v(142,22,at(t))*C,r=c(0,0,0);for(let[a,l]of R){let h=nt(e,a),u=c(.04*l,-Math.cos(o),Math.sin(o)),d=h.clone().addScaledVector(u,s);d.x=1.3*l*(e.kiz?.9:1),e.tut(a,d,c(l,0,0),c(0,.2,1),c(.4*l,-.4,-1)),r=d}e.yumruk(1),X(e,v(-10,-22,t)),i.bar.position.set(0,r.y+.1,r.z),sh(i.k,i.cab,c(0,r.y+.1,r.z+.2)),ct(e,n,10),it(e,10,n)}};var Wo=()=>$e.pulldown,ha=()=>$e.cable_row;function Gd(){let e=new N;e.add(jl(c(0,.55,0),c(.55,-.1,0),.16,y.celik),jl(c(0,.55,0),c(-.55,-.1,0),.16,y.celik));for(let t of[1,-1])e.add(V(.17,2.6,y.lastik,.55*t,-.25,0,"z"),k(.2,.7,.2,y.celik,.55*t,.1,0));return e.add(k(.34,.5,.2,y.celik,0,.6,0)),e}var ma=e=>t=>{let n=Wo().kur(t);return e(t,n),n},ga={tempo:[1.1,.3,1.9,.35],kamera:[2.2,9.6,8.6]};ye.pulldown_v={...ga,kapak:[1,1],kur:ma((e,t)=>{t.bar.clear(),t.bar.add(Gd())}),poz(e,t,n,i){Wo().poz(e,t,n,i);let s=i.bar.position;for(let[o,r]of R)e.tut(o,s.clone().add(c(.55*r,-.25,0)),c(0,0,1),c(0,1,.1),c(.45*r,-1,v(-.1,-.9,t)));e.yumruk(1)}};ye.pulldown_ters={...ga,kapak:[1,1],kur:ma((e,t)=>{for(let n of t.bar.children.slice(1,3))n.visible=!1}),poz(e,t,n,i){Wo().poz(e,t,n,i);let s=i.bar.position,o=e.kiz?2.3:2.8;for(let[r,a]of R)e.tut(r,s.clone().add(c(o*a,-.25,0)),c(-a,0,0),c(0,1,-.15),c(.2*a,-1,v(-.1,-.9,t)));e.yumruk(1)}};ye.pulldown_tek={...ga,kapak:[1,1],kur:ma((e,t)=>{t.bar.clear(),t.bar.add(V(.17,2,y.lastik,0,-.3,0,"z"),k(.2,.7,.2,y.celik,0,.1,0),k(.34,.5,.2,y.celik,0,.5,0))}),poz(e,t,n,i){Wo().poz(e,t,n,i);let s=nt(e,".L"),o=i.bar.position;o.x=s.x*.9,e.tut(".L",o.clone().add(c(0,-.3,0)),c(0,0,1),c(0,1,.1),c(.4,-1,v(-.1,-.9,t)));let r=e.dp("lowerleg01.R");e.tut(".R",r.clone().add(c(-.3,.95,.5)),c(-1,0,.1),c(.1,0,1),c(-.5,-.5,-1)),e.yumruk(1,".L"),e.yumruk(.2,".R"),gn(i.kablo,o.clone().add(c(0,.5,0)),c(0,i.ust,1.55))}};ye.pulldown_m={...ga,kapak:[1,1],kur:ma((e,t)=>{t.bar.visible=!1,t.kablo.visible=!1,t.rod=[1,2].map(()=>Ci(.2,y.govde)),t.gr=[1,2].map(()=>V(.17,2,y.lastik,0,0,0,"z")),t.g.add(...t.rod,...t.gr),t.cab=ua(),t.g.add(t.cab)}),poz(e,t,n,i){Wo().poz(e,t,n,i);let s=i.bar.position,o=i.kule;R.forEach(([r,a],l)=>{let h=c(v(3.6,2.3,at(t))*(e.kiz?.85:1)*a,s.y-.3,s.z);e.tut(r,h,c(0,0,1),c(.1*a,1,.1),c(.5*a,-1,v(-.1,-.9,t))),i.gr[l].position.copy(h),gn(i.rod[l],c(3.4*a,i.ust-1,o-2.6),h.clone().add(c(0,.2,0)))}),e.yumruk(1),gn(i.cab,c(0,i.ust,1.55),s.clone().add(c(0,.5,(s.z>0,0)))),i.cab.visible=!1}};var Hd={tempo:[1.1,.3,1.8,.35],kamera:[1.25,6.4,6.8,2.6,10.4]};ye.row_genis={...Hd,kapak:[1,1],kur(e){let t=ha().kur(e);return t.kol.clear(),t.kol.add(V(.15,7.4,y.celik,0,0,0),V(.2,1.5,y.lastik,2.6,0,0),V(.2,1.5,y.lastik,-2.6,0,0),k(.34,.5,.2,y.celik,0,.3,0)),t},poz(e,t,n,i){ha().poz(e,t,n,i);let s=i.kol.position,o=e.kiz?2.9:3.4;for(let[r,a]of R)e.tut(r,c(o*a,s.y,s.z),c(a,0,0),c(0,.02,1),c(1*a,v(.1,.4,t),-.5));e.yumruk(1)}};ye.row_tek={...Hd,kapak:[1,1],kur(e){let t=ha().kur(e);return t.kol.clear(),t.kol.add(V(.17,1.2,y.lastik,0,0,0,"y"),k(.16,.16,.8,y.celik,0,.68,.38),k(.16,.16,.8,y.celik,0,-.68,.38),k(.16,1.5,.16,y.celik,0,0,.78)),t},poz(e,t,n,i){ha().poz(e,t,n,i);let s=i.kol.position;s.x=.9,e.tut(".L",s.clone(),c(0,-1,0),c(-.15,0,1),c(.6,-.2,-1));let o=e.dp("lowerleg01.R");e.tut(".R",o.clone().add(c(-.15,.5,.05)),c(-1,0,.1),c(.1,-.25,1),c(-.5,-.5,-1)),e.yumruk(1,".L"),e.yumruk(.45,".R");let r=s.clone().add(c(0,0,.86));gn(i.kablo,r,c(0,i.ky,i.kz))}};function P_(e,t,n,i,s){yt(e,t,n,i),e.don("spine03",-3),e.don("spine01",-3);for(let[o,r]of R)e.bacak(o,c(s*r,mt(e),0),c(.2*r,0,1),8*r*C)}ye.tbar={tempo:[1,.3,1.7,.4],kamera:[1,6.4,8.6,2.2,11],kapak:[1,1.15],kur(e){let t=new N,n=Ne(e),i=c(0,n+.8,11.5);t.add(k(1.4,1,1.4,y.govde,0,n+.5,11.9),k(3.2,.3,3,y.govde,0,n+.15,11.9));let s=Ci(.13),o=[0,1,2].map(()=>Ci(1.05,y.lastik)),r=Ci(.3,y.koyu),a=Gd();return t.add(s,...o,r,a),{g:t,A0:i,shaft:s,pl:o,cap:r,hd:a,z0:n}},poz(e,t,n,i){P_(e,62,1.1,-1.6,e.kiz?2.1:2.4),Y(e,v(0,-3,t),v(6,-12,t));let o=nt(e,".L"),r=wt(e)*.985+.9,a=o.y-Math.sqrt(Math.max(1,r*r-(.6-o.x)**2)),l=Ue(e,a,o,.95),h=o.y-Math.sqrt(Math.max(1,r*r-(.6-o.x)**2-(l-o.z)**2)),u=e.tasi("spine04",0,3.6,e.kiz?2.1:2.2),d=at(t),p=c(0,v(h,u.y,d),v(l,u.z+.2,d));for(let[_,g]of R)e.tut(_,p.clone().add(c(.55*g,-.25,0)),c(0,0,-1),c(0,-1,0),c(.5*g,.1,-1));e.yumruk(1),X(e,-62*.5),i.hd.position.copy(p);let f=p.clone().add(c(0,-1.3,0)),m=f.clone().sub(i.A0).normalize(),x=f.clone().addScaledVector(m,3);gn(i.shaft,i.A0,x),i.pl.forEach((_,g)=>gn(_,x.clone().addScaledVector(m,-.2-.5*g),x.clone().addScaledVector(m,-.5-.5*g))),gn(i.cap,x.clone().addScaledVector(m,-.1),x.clone().addScaledVector(m,.1)),ct(e,n,-62*.5),it(e,-62*.75,n)}};function Ad(e){if(!e.a4erim){e.sifirla();let t=nt(e,".L");e.tut(".L",t.clone().add(c(0,-50,0)),c(1,0,0),c(0,-1,0),c(.6,.1,-1)),e.a4erim=e.dp("wrist.L",e.el(".L").g.clone()).distanceTo(t),e.sifirla()}return e.a4erim}ye.sumo_dl={tempo:[1.7,.3,1.5,.5],kamera:[1,8.2,9,.2,10.4],kapak:[.6,1],kur(e){Ad(e);let t=new N,n=Ks(1.7);return t.add(n),{g:t,bar:n}},poz(e,t,n,i){let s=Ne(e),o=e.kiz?1:1.2,r=e.kiz?3:3.5,a=50,l=Ad(e)*.998,h=2.25,u=()=>{for(let[M,b]of R)e.bacak(M,c(r*b,mt(e),0),c(.9*b,0,1),28*b*C)},d=M=>v(-1,-.1,at(M)),p=(M,b,S)=>{e.sifirla(),yt(e,S,M,d(b)),e.don("spine03",v(-2,-3,b)),e.don("spine01",v(-3,-4,b)),u(),Y(e,v(-4,-2,b),-6);let L=nt(e,".L"),z=.5;return[L,L.y-Math.sqrt(Math.max(1,l*l-(o-L.x)**2-(z-L.z)**2)),z]},f=3;for(let M=0;M<5;M++)f+=p(f,0,a)[1]-(s+h+.03);let m=v(a,2,Math.pow(at(t),1.25)),[,x,_]=p(v(f,.12,at(Math.min(1,t*1.1))),t,m);for(let[M,b]of R)e.tut(M,c(o*b,Math.max(x,s+h),_),c(b,0,0),c(0,-1,0),c(.4*b,.1,-1));e.yumruk(1),X(e,-m*.4);let g=e.dp("wrist.L",e.el(".L").g.clone()).add(e.dp("wrist.R",e.el(".R").g.clone())).multiplyScalar(.5);i.bar.position.set(0,Math.max(g.y,s+h),g.z),ct(e,n,-m*.5),it(e,-m*.75,n)}};ye.assist_pull={tempo:[1.5,.35,1.6,.5],kamera:[.6,10.8,11.6],kapak:[1,.6],kur(e){let t=Ne(e),n=t+21,i=nh(e,n,e.kiz?3:3.4),s=th(4.6,.8,3.2),o=k(.9,1,.9,y.govde,0,0,0);return i.add(s,o,k(4.4,.35,5,y.govde,0,t+.18,-1)),ih(i,t,0,-9.4,t+3,1,14),{g:i,bar_y:n,pad:s,col:o,z0:t}},poz(e,t,n,i){let s=e.kiz?3:3.4,o=wt(e)*.99+.95;yt(e,-v(0,8,t),0,0),e.don("spine02",v(0,2,t)),Y(e,v(6,-2,t),v(0,-4,t));let r=nt(e,".L"),a=v(i.bar_y-o,i.bar_y-1.25,t);e.k.root.position.add(c(0,a-r.y,v(0,-.8,t)-r.z));let[l]=Bo(e);Vd(e,v(2,4,t),-90,0),e.dunyaKoy("foot.L",new bt().setFromAxisAngle(Zs,-70*C)),e.dunyaKoy("foot.R",new bt().setFromAxisAngle(Zs,-70*C));let h=e.dp("lowerleg01.L");i.pad.position.set(0,h.y-.85,h.z-.9),gn(i.col,c(0,i.z0+.3,h.z-.9),c(0,h.y-1.25,h.z-.9)),i.col.scale.x=1;for(let[u,d]of R)e.tut(u,c(s*d,i.bar_y,0),c(d,0,0),c(0,1,-.2),c(.3*d,-1,v(0,.3,t)));e.yumruk(1),X(e,v(0,14,t)),ct(e,n,20),it(e,v(0,-6,t),n)}};ye.ters_pec={tempo:[1.5,.4,1.8,.4],kamera:[.8,7.2,10.2,1.2,10.4],kapak:[1,.8],kur(e){let t=new N,n=Ne(e),i=n+5.9;t.add(k(.8,.4,14,y.govde,0,n+.2,3),k(5.4,.4,.8,y.govde,0,n+.2,-3.6),k(6.4,.4,.8,y.govde,0,n+.2,9.4));let s=th(5,.7,4.2),o=th(5.4,7,.9);t.add(s,o,k(.5,1,.5,y.govde,0,0,0));let r=t.children[t.children.length-1],a=Ci(.5,y.govde),l=R.map(()=>({rod:Ci(.26,y.govde),grip:Ci(.17,y.celik),cap:V(.5,.8,y.koyu,0,0,0,"y")}));for(let h of l)t.add(...Object.values(h));return t.add(a),{g:t,hy:i,z0:n,koltuk:s,pad:o,st:r,col:a,lv:l}},poz(e,t,n,i){let s=i.hy;yt(e,6,e.h("upperleg01.L").y-s,0),e.don("spine03",-2);for(let[p,f]of R)e.bacak(p,c(1.75*f,mt(e),e.h("upperleg01.L").z+3.6),c(.2*f,1,.3),9*f*C);Y(e,v(0,3,t),v(-2,-10,t)),i.koltuk.position.set(0,s-1.2,e.h("upperleg01.L").z+.4);let o=nt(e,".L"),r=o.y-.2,a=o.z+2;i.pad.position.set(0,o.y-1.4,a+.5),gn(i.st,c(0,i.z0+.1,a+1.4),c(0,o.y-4.2,a+1.4));let l=v(96,-10,t)*C,h=e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L")),u=e.h("wrist.L").distanceTo(e.h("lowerarm01.L")),d=Math.sqrt(h*h+u*u+2*h*u*Math.cos(20*C))+.75;R.forEach(([p,f],m)=>{let x=nt(e,p),_=c(f*Math.cos(l),0,Math.sin(l)),g=x.clone().addScaledVector(_,d);g.y=r,e.tut(p,g,c(0,-1,0),_,c(f*Math.sin(l),-.1,-Math.cos(l)));let M=i.lv[m],b=c(.9*f,r,a+2);M.cap.position.copy(b),gn(M.rod,b,c(g.x,r+0,g.z)),gn(M.grip,c(g.x,r-.8,g.z),c(g.x,r+.1,g.z))}),gn(i.col,c(0,i.z0+.1,a+2),c(0,r-.4,a+2)),e.yumruk(1),X(e,-4),ct(e,n,6),it(e,8,n)}};var ui=On.chest_press;ye.decline_m={tempo:[1.5,.35,1.8,.4],kamera:ui.kamera,kapak:ui.kapak,kur:e=>ui.kur(e),poz(e,t,n,i){ui.poz(e,t,n,i)}};var I_=/(clavicle|upperarm|lowerarm|wrist|finger).*\.R$/;ye.iso_press={tempo:[1.5,.35,1.8,.4],kamera:ui.kamera,kapak:ui.kapak,kur:e=>ui.kur(e),poz(e,t,n,i){let s=e.mesh.skeleton.bones.filter(l=>I_.test(l.name)),o=Object.values(i.lv[1]);ui.poz(e,1-t,n,i);let r=s.map(l=>l.quaternion.clone()),a=o.map(l=>[l.position.clone(),l.quaternion.clone(),l.scale.clone()]);e.sifirla(),ui.poz(e,t,n,i),s.forEach((l,h)=>l.quaternion.copy(r[h])),o.forEach((l,h)=>{l.position.copy(a[h][0]),l.quaternion.copy(a[h][1]),l.scale.copy(a[h][2])})}};var zi=(e,t,n,i=0,s=0,o=0,r=y.minder)=>je(new En(e,t,n,3,Math.min(e,t,n)*.4),r,i,s,o),Oe=(e,t=y.celik)=>V(e,1,t,0,0,0,"y"),Js=()=>Oe(.05,y.kablo);function Be(e,t,n){let i=n.clone().sub(t),s=Math.max(i.length(),.001);e.scale.y=s,e.position.copy(t).addScaledVector(i,.5),e.quaternion.setFromUnitVectors(c(0,1,0),i.multiplyScalar(1/s))}var cs=e=>[e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L")),e.h("wrist.L").distanceTo(e.h("lowerarm01.L"))],qo=()=>{let e=new N,t=[me(.85),me(.85)];return e.add(...t),{g:e,ds:t}},Xo=(e,t,n,i,s)=>{t.ds[n].position.copy(e.dp("wrist"+i,e.el(i).g.clone())),t.ds[n].quaternion.setFromUnitVectors(c(1,0,0),s.clone().normalize())};function D_(e,t,n,i,s,o){e.tut(t,n,i,s,o);let r=e.dq("wrist"+t),a=n.clone().add(e.el(t).g.clone().applyQuaternion(r));return e.tut(t,a,i,s,o),a}function _a(e,t,n,i=-.3,s=1.65){yt(e,t,e.h("upperleg01.L").y-n-.05,i-e.h("upperleg01.L").z);let o=e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L"))-.35;for(let[r,a]of R)e.bacak(r,c(s*a,mt(e),i+o+.1),c(.1*a,1,1.2),10*a*C)}function $s(e,t,n,i=-.3,s=2.6,o=3.6){e.add(zi(s,.6,o,0,n-.3,i),k(.5,n-.6-t,.5,y.govde,0,(n-.6+t)/2,i-.4),k(3.2,.3,.5,y.govde,0,t+.15,i-.4),k(.5,.3,3.2,y.govde,0,t+.15,i-.4))}function Wd(e,t,n,i,s){let o=Math.min(1,Math.max(0,(n-e.z)/(t.z-e.z)));return c(i,v(e.y,t.y,o)+s,n)}function qd(e,t,n,i,s=10,o=85){let[r]=cs(e),a=s,l=1e9;for(let h=s;h<=o;h+=1.5){e.sifirla(),yt(e,h,n,i);let u=nt(e,".L"),d=Math.abs(u.distanceTo(t(u))-r*.99);d<l&&([a,l]=[h,d])}return e.sifirla(),a}function rh(e){let t=new N,n=new N,i=(e.kiz?1.6:2)+1.25,s=[[-i,0],[-1.7,0],[-.9,.38],[0,-.38],[.9,.38],[1.7,0],[i,0]];for(let o=0;o<s.length-1;o++){let r=Oe(.13);Be(r,c(s[o][0],0,s[o][1]),c(s[o+1][0],0,s[o+1][1])),n.add(r)}for(let o of[1,-1])n.add(V(.2,1.6,y.celik,o*(i+.4),0,0),Qt(1.45,.36,y.kirmizi,o*i),Qt(1.15,.3,y.lastik,o*(i+.33)),V(.3,.2,y.koyu,o*(i+.55),0,0));return t.add(n),{g:t,bar:n}}function Yo(e,t,n,i,s){let o=n.clone().sub(t).normalize(),r=i.clone().addScaledVector(o,-i.dot(o)).normalize(),a=o.clone().cross(r);e.quaternion.setFromRotationMatrix(new Zt().makeBasis(a,o,r)),e.position.copy(t).add(n).multiplyScalar(.5).addScaledVector(r,s/2)}function Xd(e,t,n,i,s=.85){let[o,r]=cs(e),a=t.clone().addScaledVector(n.clone().normalize(),o);return{E:a,p:a.clone().addScaledVector(i.clone().normalize(),r+s)}}function Qs(e,t,n,i,s,o,r){e.tut(t,s,o,r,i.clone().sub(n.clone().add(s).multiplyScalar(.5)))}var Yd=4.3;function Zd(e,t){let n=e.j.zemin,i=n+3.9,s=t*C,o=c(0,-Math.sin(s),Math.cos(s)),r=c(0,Math.cos(s),Math.sin(s)),a=c(0,i+1.15,-.2);return{C:a.clone().addScaledVector(o,-Yd).addScaledVector(r,-(e.kiz?.85:.8)),H0:a,dir:o,n:r,ys:i,z0:n,a:s}}function U_(e,t,n){let{C:i,dir:s,n:o,ys:r,z0:a}=Zd(t,n),l=-6.6,h=(i.y-r)/Math.sin(n*C)+.6,u=k(2.1,.55,h-l,y.minder,0,0,0);u.position.copy(i).addScaledVector(s,(l+h)/2).addScaledVector(o,-.28),u.rotation.x=n*C;let d=k(.5,.3,h-l-2.4,y.govde,0,0,0);d.position.copy(i).addScaledVector(s,(l+h)/2).addScaledVector(o,-.7),d.rotation.x=n*C,e.add(u,d),e.add(k(2.1,.55,4.6,y.minder,0,r-.28,1.1),k(.5,.3,4.4,y.govde,0,r-.7,1.1));let p=i.z+s.z*(l+2.2),f=i.y+s.y*(l+2.2)-.7;e.add(k(.45,f-a,.45,y.govde,0,(f+a)/2,p),k(2.6,.3,.5,y.govde,0,a+.15,p)),e.add(k(.45,r-.7-a,.45,y.govde,0,(r-.7+a)/2,3),k(2.6,.3,.5,y.govde,0,a+.15,3)),e.add(k(.5,.3,3-p+.6,y.govde,0,a+.15,(3+p)/2))}function N_(e,t,n=3.3){let{C:i,dir:s,n:o,z0:r}=Zd(e,t),a=i.clone().addScaledVector(s,Yd).addScaledVector(o,e.kiz?.85:.8),l=-90+t;e.don("root",l);let h=c(0,e.h("upperleg01.L").y,e.h("upperleg01.L").z),u=e.h("root").clone().sub(h).applyAxisAngle(c(1,0,0),l*C);e.k.root.position.copy(a.clone().add(u)),e.don("spine03",3),e.don("spine01",e.kiz?12:4),e.don("kuyruk0",-60,-70,0),e.kiz&&e.don("sac0",-70,0,25),Y(e,-4,-8);for(let[d,p]of R)e.bacak(d,c((e.kiz?1.9:2.1)*p,mt(e),a.z+n),c(.45*p,1,.2),14*p*C);return{H:a,dir:s,n:o,z0:r}}var Kd=(e,t)=>c(-v(.2,1,t)*e,0,v(-1,0,t)).normalize(),F_={...Lo.bb_curl,kur:rh},O_={tempo:[1.3,.3,2,.4],kamera:[1,6.4,7.4,-1.2,9.4],kapak:[.9,1.2],kur(e){let t=qo();return U_(t.g,e,58),t},poz(e,t,n,i){N_(e,58),e.don("neck01",14);let s=v(6,138,t)*C;R.forEach(([o,r],a)=>{let l=nt(e,o),{E:h,p:u}=Xd(e,l,c(.1*r,-1,-.2),c(.02*r,-Math.cos(s),Math.sin(s))),d=Kd(r,at(Math.min(1,t*1.6)));Qs(e,o,l,h.clone().add(c(0,0,-.5)),u,d,c(.02*r,-Math.cos(s),Math.sin(s))),Xo(e,i,a,o,d)}),e.yumruk(1),X(e,10)}};function Jd(e){let t=52*C,n=c(0,-Math.sin(t),Math.cos(t)),i=c(0,Math.cos(t),Math.sin(t));return{tempo:[1.3,.3,2,.4],kamera:[.9,6.6,7,1.4,8.6],kapak:[.9,1],kur(s){let o=e?{g:new N}:rh(s),r=s.j.zemin;if(o.oy=s.h("lowerleg01.L").y+.1,o.z0=r,$s(o.g,r,o.oy,-.3),o.pad=zi(e?3.8:4.2,1,.8),o.post=Oe(.3,y.govde),o.g.add(o.pad,o.post),e){o.lv=R.map(()=>({arm:Oe(.3,y.govde),cap:V(.55,.9,y.koyu,0,0,0,"x"),cross:Oe(.17,y.celik),post:Oe(.4,y.koyu)}));for(let a of o.lv)o.g.add(...Object.values(a))}return o},poz(s,o,r,a){_a(s,26,a.oy,-.9),Y(s,0,-2);let[l,h]=cs(s),u=v(.1,118,o)*C,d=e?1.5:s.kiz?1.45:1.8,p=[],f,m;R.forEach(([_,g])=>{let M=nt(s,_),b=M.clone().addScaledVector(c(.05*g,n.y,n.z).normalize(),l),S=c(0,Math.sin(-t+u),Math.cos(-t+u)),L=b.clone().addScaledVector(S,h+.85);L.x=d*g,Qs(s,_,M,b.clone().add(c(0,-1.2,0)),L,c(-g,0,0),S),p.push(L),g>0&&([f,m]=[M.clone().addScaledVector(n,-1),b.clone().addScaledVector(n,.9)])}),s.yumruk(1),X(s,-8),ct(s,r,20),it(s,4,r);let x=a.pad;Yo(x,f,m,i.clone().negate(),.8),x.scale.set(1,f.distanceTo(m),1),x.position.addScaledVector(i,-.35),Be(a.post,m.clone().addScaledVector(i,-1.2),c(0,a.z0+.1,m.z+.4)),e?R.forEach(([_,g],M)=>{let b=a.lv[M],S=c(3.9*g,m.y+.2,m.z-.3),L=c(3.9*g,p[M].y,p[M].z);b.cap.position.copy(S),Be(b.arm,S,L),Be(b.cross,L,p[M]),Be(b.post,c(S.x,a.z0+.1,S.z),S)}):a.bar.position.copy(p[0]).setX(0)}}}var B_=Jd(!1),V_=Jd(!0);function Zo(e,t,n,i,s,o,r=15.5,a=4,l=13){let h=t+r;for(let p of[1,-1])e.add(k(.4,r,.5,y.govde,n+p*1.5,t+r/2,i),V(.07,r-1.2,y.celik,n+p*.6,t+r/2,i,"y"));e.add(k(3.4,.5,.7,y.govde,n,h,i),k(4,.4,2.8,y.govde,n,t+.2,i+.5),k(2.4,.5,1.4,y.govde,n,h+.5,i)),e.add(V(.55,.3,y.koyu,n,h-.55,i+.55));let u=new N;for(let p=0;p<l;p++)(p<a?u:e).add(k(2.1,.36,1.1,p%2?y.koyu:y.lastik,n,t+.9+(l-1-p)*.4,i));let d=Js();return e.add(u,d,k(1.2,.8,.5,y.koyu,n,s,i+o*.9),V(.45,.3,y.celik,n,s,i+o*.9,"x")),{sk:u,kb:d,x:n,z:i,py:h-.55,top:t+.9+(l-1)*.4+.2,p:c(n,s,i+o*.9),L0:null}}function Li(e,t,n){Be(t,n,e.p);let i=n.distanceTo(e.p);e.L0??=i;let s=Math.abs(i-e.L0);e.sk.position.y=s,Be(e.kb,c(e.x,e.py,e.z),c(e.x,e.top+s,e.z))}var G_=()=>({c:[0,1].map(()=>Oe(.1,y.lastik)),j:V(.22,.5,y.koyu,0,0,0,"y"),kn:[0,1].map(()=>V(.3,.3,y.koyu,0,0,0,"y"))});function H_(e,t,n){e.j.position.copy(t),n.forEach((i,s)=>{Be(e.c[s],t,i),e.kn[s].position.copy(i)})}var W_=(e,t)=>e.add(t.j,...t.c,...t.kn);function q_(e,t,n,i){return s=>{let o=new N,r=s.j.zemin,a=Zo(o,r,0,e,r+t,n,i),l=G_();W_(o,l);let h=Js();return o.add(h),{g:o,k:a,r:l,cab:h,z0:r}}}function ah(e,t,n,i){return s=>{let o=new N,r=s.j.zemin,a=[1,-1].map(h=>Zo(o,r,e*h,t,r+n,i)),l=R.map(()=>({c:Js(),h:V(.2,1.3,y.celik,0,0,0,"y")}));for(let h of l)o.add(h.c,h.h);return{g:o,ks:a,hd:l,z0:r}}}function js(e,t=2,n=1.7,i=.1){yt(e,t,.12,i),ke(e,e.kiz?n*.85:n,10,0)}var X_={tempo:[1.4,.4,1.9,.4],kamera:[1.25,9.4,9.2,3.6,10.6],kapak:[.85,1.25],kur:q_(9.6,1.3,-1),poz(e,t,n,i){js(e,-2),e.don("spine02",-1),Y(e,-4,-4);let s=v(6,140,t)*C,o=[];R.forEach(([a,l])=>{let h=nt(e,a),u=c(-.1*l,-Math.cos(s),Math.sin(s)),{E:d,p}=Xd(e,h,c(.15*l,-1,.1),u,.9);p.x=(e.kiz?1.1:1.3)*l,p.z=Math.max(p.z,Ue(e,p.y,h,.9)),Qs(e,a,h,d,p,c(.1*l,0,-1),u),o.push(p)}),e.yumruk(1),X(e,3);let r=o[0].clone().add(o[1]).multiplyScalar(.5).add(c(0,-.15,1.2));H_(i.r,r,o),Li(i.k,i.cab,r),ct(e,n,3),it(e,0,n)}};function ya(e,t,n,i){let[s]=[e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L"))],o=s-.35;for(let[r,a]of R)e.bacak(r,c(i*a,mt(e),n+o+.1),c(.3*a,1,1.2),14*a*C)}var Y_={tempo:[1.3,.3,2,.4],kamera:[.95,6.2,7.4,1.6,8.6],kapak:[.9,1],kur(e){let t=qo();return t.ds[1].visible=!1,t.oy=e.h("lowerleg01.L").y+.1,t.z0=e.j.zemin,$s(t.g,t.z0,t.oy,-.3,3.4,4.4),t},poz(e,t,n,i){let o=e.h("upperleg01.L").y-i.oy-.05,r=e.kiz?3:3.4;e.sifirla(),yt(e,40,o,-.5-e.h("upperleg01.L").z),ya(e,i.oy,-.5,r);let a=e.dp("upperleg01.L"),l=e.dp("lowerleg01.L"),h=L=>{let z=L.z-.2,I=Math.min(1,Math.max(0,(z-a.z)/(l.z-a.z)));return Wd(a,l,z,v(a.x,l.x,I)-(e.kiz?.8:.9),.9)},u="conc"+(e.kiz?1:0);e.a5??={},e.a5[u]??=qd(e,h,o,-.5-e.h("upperleg01.L").z,20,85),e.sifirla(),yt(e,e.a5[u],o,-.5-e.h("upperleg01.L").z),e.don("spine03",-3),ya(e,i.oy,-.5,r),Y(e,0,-2);let d=h(nt(e,".L")),p=e.dp("upperleg01.R"),f=e.dp("lowerleg01.R"),m=p.clone().lerp(f,.7).add(c(0,1.35,0));e.tut(".R",m,c(-1,0,.1),c(0,0,1),c(-.6,.2,-1));let x=nt(e,".L"),_=v(5,128,t)*C,g=c(-.05,-Math.cos(_),Math.sin(_)),[,M]=cs(e),b=d.clone().addScaledVector(g.clone().normalize(),M+.85),S=Kd(1,at(Math.min(1,t*1.6)));Qs(e,".L",x,d,b,S,g),Xo(e,i,0,".L",S),e.yumruk(1,".L"),e.yumruk(.2,".R"),X(e,-e.a5[u]*.45),ct(e,n,30),it(e,-e.a5[u]*.5,n)}};function $d(e){return{tempo:[1,.3,1.5,.4],kamera:[1,6,7.2,1.8,8.6],kapak:[.5,1],kur(t){let n=qo();return n.oy=t.h("lowerleg01.L").y+.1,n.z0=t.j.zemin,$s(n.g,n.z0,n.oy,-.3,3.4,4.4),n},poz(t,n,i,s){let r=t.h("upperleg01.L").y-s.oy-.05,[,a]=cs(t);t.sifirla(),yt(t,30,r,-.5-t.h("upperleg01.L").z),ya(t,s.oy,-.5,t.kiz?1.45:1.65);let l=t.dp("upperleg01.L"),h=t.dp("lowerleg01.L"),u=t.kiz?1.35:1.6,d=g=>Wd(l,h,g.z-.2,u,1.15),p="wrist"+(t.kiz?1:0);t.a5??={},t.a5[p]??=qd(t,d,r,-.5-t.h("upperleg01.L").z,15,80),t.sifirla(),yt(t,t.a5[p],r,-.5-t.h("upperleg01.L").z),ya(t,s.oy,-.5,t.kiz?1.45:1.65),t.don("spine03",-4),Y(t,0,-2);let f=d(nt(t,".L")),m=c(u,f.y-.1,f.z+a),x=(e?v(-40,48,n):v(-58,40,n))*C,_=c(0,Math.sin(x),Math.cos(x));R.forEach(([g,M],b)=>{let S=c((e?1:-1)*M,0,0),L=c(u*M,m.y,m.z);D_(t,g,L,S,_,c(.5*M,.7,-1)),Xo(t,s,b,g,S)}),t.yumruk(1),X(t,-t.a5[p]*.5),ct(t,i,30),it(t,-t.a5[p]*.5,i)}}}var Z_=$d(!1),K_=$d(!0);function oh(e,t,n,i,s=1.7){yt(e,t,n,i),e.don("spine03",-3),e.don("spine01",-3);for(let[o,r]of R)e.bacak(o,c(s*r,mt(e),0),c(.2*r,0,1),8*r*C)}function Bn(e){if(!e.a5erim){e.sifirla();let t=nt(e,".L");e.tut(".L",t.clone().add(c(0,-50,0)),c(1,0,0),c(0,-1,0),c(.6,.1,-1)),e.a5erim=e.dp("wrist.L",e.el(".L").g.clone()).distanceTo(t),e.sifirla()}return e.a5erim}function Qd(e,t){let n=e.g;e.rl=R.map(()=>Oe(.28,y.celik)),e.po=R.map(()=>k(.8,.5,1.6,y.govde,0,0,0)),e.ca=R.map(()=>k(.9,1.5,1.3,y.govde,0,0,0)),e.ust=R.map(()=>k(.8,.5,1.6,y.govde,0,0,0)),n.add(...e.rl,...e.po,...e.ca,...e.ust),e.z0=t.j.zemin}function jd(e,t,n,i,s=19){let o=n.clone().sub(t),r=h=>t.clone().addScaledVector(o,(h-t.y)/(Math.abs(o.y)<.001?.001:o.y)),a=Math.abs(o.y)<.001?c(t.x,e.z0+.3,t.z):r(e.z0+.3),l=Math.abs(o.y)<.001?c(t.x,s,t.z):r(s);R.forEach(([h,u],d)=>{let p=11.7*u,f=a.clone().setX(p),m=l.clone().setX(p);Be(e.rl[d],f,m),e.po[d].position.copy(f),e.ust[d].position.copy(m),e.ca[d].position.set(p-.3*u,i.y,i.z)})}function t0(e,t={}){return{...e,...t,kur(n){let i=e.kur(n);return Qd(i,n),i},poz(n,i,s,o){o.yol||(o.yol=[0,1].map(r=>(n.sifirla(),e.poz(n,r,s,o),o.bar.position.clone())),n.sifirla()),e.poz(n,i,s,o),jd(o,o.yol[0],o.yol[1],o.bar.position)}}}var xa=e=>{Bn(e);let t=new N,n=Nn();return t.add(n),{g:t,bar:n}},J_={tempo:[.8,.3,1.2,.8],kamera:[1.15,6.6,7.6,.4,9.6],kapak:[1,1.15],kur:xa,poz(e,t,n,i){let o=Bn(e)*.998,r=e.j.zemin+2.3;e.sifirla(),oh(e,82,1.5,-1.6);let a=nt(e,".L").y-(r+o);e.sifirla(),oh(e,82,1.5+a,-1.6),Y(e,v(0,-3,t),v(6,-12,t));let l=nt(e,".L"),h=e.kiz?2.05:2.6,u=e.tasi("spine04",0,3.6,e.kiz?2.1:2.2),d=at(t),p=Math.max(l.z+.1,Ue(e,r,l,1)),f=c(0,v(Math.min(r,l.y-o),u.y,d),v(p,u.z+.1,d));for(let[m,x]of R)e.tut(m,c(h*x,f.y,f.z),c(x,0,0),c(0,-1,0),c(.55*x,v(.1,.6,t),-1));e.yumruk(1),X(e,-82*.45),i.bar.position.copy(f),ct(e,n,-82*.5),it(e,-82*.75,n)}},$_=t0(Lo.bb_row,{kamera:[1.05,7.4,9.2,.4,12.4]}),Q_={...On.row_m},j_={tempo:[1.1,.4,1.6,.4],kamera:[1.35,7.2,8.6,.8,11],kapak:[1,1.35],kur(e){Bn(e);let t=new N,n=e.j.zemin,i=n+8.6;t.add(zi(2.8,.7,17.4,0,i-.35,-3));for(let o of[-10.2,4.4])t.add(k(.5,i-.7-n,.5,y.govde,0,(i-.7+n)/2,o),k(3.2,.3,.6,y.govde,0,n+.15,o));t.add(k(.5,.3,14.6,y.govde,0,i-.85,-2.9));let s=Nn();return t.add(s),{g:t,bar:s,top:i}},poz(e,t,n,i){e.don("root",90),e.k.root.position.set(0,i.top+(e.kiz?1.05:1.2),-3.8),e.don("spine03",-4),e.don("spine01",-4),Y(e,v(0,-3,t),v(8,-14,t));let s=nt(e,".L"),o=Bn(e)*.998,r=e.kiz?2.45:3,a=s.y-o,l=i.top-1,h=c(0,v(a,l,t),s.z+.15);for(let[u,d]of R)e.tut(u,c(r*d,h.y,h.z),c(d,0,0),c(0,-1,0),c(.5*d,v(-.2,1,t),-.7));e.yumruk(1),X(e,-32),i.bar.position.copy(h),ct(e,n,-20),it(e,-40,n)}},tx={tempo:[1.1,.4,1.6,.4],kamera:[1.2,6.6,8,3.4,10.4],kapak:[1,1.2],kur(e){let t=new N,n=e.j.zemin,i=zi(3.6,1,.9),s=Oe(.4,y.govde),o=Oe(.16),r=new N;r.add(Qt(1.7,.5,y.lastik,0),Qt(1.7,.5,y.mavi,.62));let a=k(2.3,.2,.2,y.celik,0,0,0),l=V(.5,3.2,y.koyu,0,n+.9,13.2,"x");return t.add(i,s,o,r,a,l,k(5,.35,5.5,y.govde,0,n+.18,-.2),k(1,1,3,y.govde,0,n+.5,12.6)),{g:t,pad:i,post:s,bar:o,plates:r,cross:a,z0:n}},poz(e,t,n,i){yt(e,50,.9,-1),e.don("spine03",-3);for(let[M,b]of R)e.bacak(M,c(1.7*b,mt(e),-1.2),c(.2*b,0,1),10*b*C);Y(e,v(0,-3,t),v(8,-14,t));let o=nt(e,".L"),r=Bn(e),a=e.tasi("spine01",0,3,1.9),l=e.tasi("spine01",0,6.2,1.9),h=l.clone().sub(a).normalize(),u=c(0,h.z,-h.y).multiplyScalar(-1);Yo(i.pad,a,l,u,.9),i.pad.scale.set(1,a.distanceTo(l)*1,1);let d=i.pad.position.clone();Be(i.post,d.clone().add(c(0,-.8,.2)),c(0,i.z0+.3,d.z+1.6));let p=e.kiz?.95:1.1,f=o.y-Math.sqrt(Math.max(1,(r*.99)**2-p*p-.3)),m=a.clone().add(c(0,-1.3,-.5)),x=c(0,v(f,m.y,at(t)),v(o.z+.35,m.z,at(t)));for(let[M,b]of R)e.tut(M,c(p*b,x.y,x.z),c(.05*b,0,-1),c(0,-1,0),c(.9*b,v(0,.4,t),-1));e.yumruk(1),X(e,-50*.5);let _=c(0,i.z0+.9,13.2),g=x.clone().sub(_).normalize();Be(i.bar,_,x.clone().addScaledVector(g,.7)),i.plates.position.copy(_).addScaledVector(g,3.2),i.plates.quaternion.setFromUnitVectors(c(1,0,0),g),i.cross.position.copy(x),ct(e,n,20),it(e,-20,n)}};function e0(e,t,n,i=.95){let s=Bn(e)*.998,o=t.y-Math.sqrt(Math.max(1,s*s-(n-t.x)**2)),r=Ue(e,o,t,i),a=t.y-Math.sqrt(Math.max(1,s*s-(n-t.x)**2-(r-t.z)**2));return c(0,a,r)}var ex=t0({tempo:[.9,.5,1.5,.35],kamera:[1,9.2,9,.4,12.4],kapak:[1,1],kur:xa,poz(e,t,n,i){yt(e,1,.12,.05),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(-4,22,t),0);let s=nt(e,".L"),o=e.kiz?2.05:2.6,r=e0(e,s,o,.95);for(let[a,l]of R)e.tut(a,c(o*l,r.y,r.z),c(l,0,0),c(0,-1,0),c(.6*l,0,-1));e.yumruk(1),X(e,0),i.bar.position.copy(r),ct(e,n),it(e,0,n)}},{kamera:[1,9.2,9,.4,12.4]}),nx={tempo:[.9,.5,1.5,.35],kamera:[.5,9.2,9.2,.4,11.4],kapak:[1,.5],kur:ah(9.2,0,1.3,1),poz(e,t,n,i){yt(e,1,.12,.05),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(-4,22,t),0);let s=wt(e)*.985+.85;R.forEach(([o,r],a)=>{let h=nt(e,o).clone().add(c(.45*r,-s,.15));e.tut(o,h,c(0,0,-1),c(0,-1,0),c(.6*r,0,-1)),i.hd[a].h.position.copy(h),i.hd[a].h.rotation.x=Math.PI/2,Li(i.ks[a],i.hd[a].c,h.clone().add(c(0,.2,.7)))}),e.yumruk(1),X(e,0),ct(e,n),it(e,0,n)}},ix={tempo:[1.5,.35,1.5,.45],kamera:[.9,10.2,10.6,.6,11.6],kapak:[.6,1],kur:xa,poz(e,t,n,i){yt(e,-2-3*Math.sin(Math.PI*Math.min(1,t*1.3)),.1,.05),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(0,15,at(t)),0);let s=nt(e,".L"),o=Bn(e)*.998,r=e.kiz?2.2:2.75,a=s.y+Math.sqrt(Math.max(1,o*o-(r-s.x)**2)),l=at(Math.max(0,(t-.4)/.6)),h=c(0,v(s.y+.55,a,t),v(s.z+1.25,.15,l));for(let[u,d]of R)e.tut(u,c(r*d,h.y,h.z),c(d,0,0),c(0,1,.1),c(.5*d,v(-1,-.4,t),v(.4,-1,l)));e.yumruk(1),X(e,-20*Math.sin(Math.PI*Math.min(1,t*1.5))),i.bar.position.copy(h),ct(e,n,6),it(e,3,n)}},sx={tempo:[1.5,.35,1.5,.45],kamera:[.9,6.6,9.4,.8,12.4],kapak:[.6,1],kur(e){let t=xa(e);return Qd(t,e),t.oy=e.h("lowerleg01.L").y+.1,t.z0=e.j.zemin,$s(t.g,t.z0,t.oy,-.3,3.2,3.8),t.sirt=zi(3.4,1,.8),t.dik=Oe(.3,y.govde),t.g.add(t.sirt,t.dik),t},poz(e,t,n,i){_a(e,-8,i.oy,-.3),Y(e,v(0,14,at(t)),0);let s=nt(e,".L"),o=Bn(e)*.998,r=e.kiz?2.45:3,a=s.y+Math.sqrt(Math.max(1,o*o-(r-s.x)**2-4)),l=s.z+2,h=c(0,v(s.y+.6,a,t),l);for(let[p,f]of R)e.tut(p,c(r*f,h.y,h.z),c(f,0,0),c(0,1,.1),c(.5*f,-1,v(.4,-.6,t)));e.yumruk(1),X(e,-14*Math.sin(Math.PI*Math.min(1,t*1.4))),i.bar.position.copy(h),ct(e,n,30),it(e,4,n);let u=e.tasi("root",0,.2,-1.9),d=e.tasi("spine01",0,6.6,-1.5);Yo(i.sirt,u,d,c(0,0,-1),.8),i.sirt.scale.set(1,u.distanceTo(d),1),Be(i.dik,u.clone().add(c(0,-.6,-1.1)),c(0,i.z0+.1,u.z-1.5)),jd(i,c(0,0,l),c(0,1,l),h,18)}},ox={tempo:[1.6,.35,1.6,.45],kamera:[.7,10.2,10,.6,10.6],kapak:[.5,.8],kur:qo,poz(e,t,n,i){yt(e,-2,.1,.05),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(0,15,t),0);let s=wt(e),o=at(Math.min(1,t*1.5))*Math.PI;R.forEach(([r,a],l)=>{let h=nt(e,r),u=c(h.x+v(.6,.55,at(t))*a,h.y+v(1.1,s+.6,t),h.z+v(1.7,.1,t)),d=c(-a*Math.cos(o),0,-Math.sin(o)+.1*Math.sin(o)*0).normalize();e.tut(r,u,d,c(.03*a,1,0),c(v(.3,.9,t)*a,-1,v(1,.25,t))),Xo(e,i,l,r,d)}),e.yumruk(1),X(e,-3),ct(e,n),it(e,0,n)}};function n0(e,t=0,n=1.6){return i=>{Bn(i);let s=new N,o=i.j.zemin,r=Oe(.16),a=new N;return a.add(Qt(n,.5,y.lastik,0),Qt(n,.5,y.mavi,.62)),s.add(r,a,V(.45,1.6,y.koyu,t,o+.6,e,"x"),k(1.2,.8,1.6,y.govde,t,o+.4,e+.3)),{g:s,bar:r,plates:a,z0:o,Pv:c(t,o+.6,e)}}}function i0(e,t,n=.6,i=1.6){let s=t.clone().sub(e.Pv).normalize();return Be(e.bar,e.Pv,t.clone().addScaledVector(s,n)),e.plates.position.copy(t).addScaledVector(s,-i),e.plates.quaternion.setFromUnitVectors(c(1,0,0),s),s}function ch(e,t,n){let i=e.dp("upperleg01"+t);e.tut(t,i.clone().add(c(1.3*n,1.3,.1)),c(0,0,1),c(0,-1,.3),c(1*n,.3,-1))}function rx(e,t,n,i,s=1.6,o=-1.5,r=1.4){yt(e,t,n,i),e.bacak(".L",c(r,mt(e),s),c(.15,1,.5),8*C),e.bacak(".R",c(-r,mt(e),o),c(-.15,1,.5),-8*C)}var ax={tempo:[1.3,.3,1.7,.4],kamera:[.95,10,10.2,3.6,11.2],kapak:[.7,1],kur:n0(15.5,0,1.05),poz(e,t,n,i){rx(e,6,.3,0,1.8,-1.6),e.don("spine02",-3),Y(e,v(0,12,t),0);let s=nt(e,".L"),o=Bn(e)*.99,r=52*C,a=s.clone().add(c(.3,0,0)).addScaledVector(c(0,Math.sin(r),Math.cos(r)),o),h=s.clone().add(c(.5,.2,1.3)).clone().lerp(a,at(t)),u=i0(i,h,.5,3.3);e.tut(".L",h,u.clone().multiplyScalar(-1),c(0,1,.2),c(.9,v(-1,-.2,t),-.6)),ch(e,".R",-1),e.yumruk(1),X(e,-8),ct(e,n,6),it(e,3,n)}},cx={tempo:[1,.3,1.7,.4],kamera:[.85,7,9.2,2.6,13.4],kapak:[1,.9],kur:n0(0,16.5),poz(e,t,n,i){oh(e,52,.7,-1.2,1.9),Y(e,v(0,-3,t),v(6,-12,t));let o=nt(e,".L"),r=Bn(e)*.99,a=o.x+.4,l=o.y-Math.sqrt(Math.max(1,r*r-(a-o.x)**2)),h=e.tasi("root",0,.6,0),u=c(a+.5,v(l+.2,h.y+2,at(t)),v(o.z+.4,o.z-.7,at(t)));i.Pv.z=u.z;let d=i0(i,u,.4,1.5);e.tut(".L",u,c(1,0,0),c(0,-1,0),c(.5,v(0,.8,t),-1));let p=e.dp("upperleg01.R");e.tut(".R",p.clone().add(c(-.9,1.9,1.7)),c(0,0,1),c(0,-1,.3),c(-.8,.3,-1)),e.yumruk(1),X(e,-52*.4),ct(e,n,-52*.5),it(e,-52*.7,n)}};function s0(e){return{tempo:[1.1,.35,1.7,.4],kamera:[e?1:.6,9.6,9,1.6,10.4],kapak:[1,.6],kur(t){if(!e)return rh(t);let n=new N,i=t.j.zemin,s=Zo(n,i,0,9.6,i+1.3,-1),o=new N;o.add(V(.13,3.2,y.celik,0,0,0),V(.19,1,y.lastik,.9,0,0),V(.19,1,y.lastik,-.9,0,0));let r=Js();return n.add(o,r),{g:n,k:s,bar:o,cab:r,z0:i}},poz(t,n,i,s){yt(t,1,.12,.05),ke(t,t.kiz?1.5:1.85,10,0),Y(t,v(-3,10,n),0);let o=nt(t,".L"),r=t.kiz?1.05:1.25,a=e0(t,o,r,.9),l=t.tasi("spine01",0,4.5,2.35),h=at(n),u=c(0,v(a.y,l.y,h),v(a.z,l.z,h));for(let[d,p]of R)t.tut(d,c(r*p,u.y,u.z),c(p,0,0),c(0,-1,.1),c(v(.7,1.3,n)*p,v(0,2.2,n),-.2));t.yumruk(1),X(t,0),s.bar.position.copy(u),e&&Li(s.k,s.cab,u.clone().add(c(0,0,.25))),ct(t,i),it(t,0,i)}}}var lx=s0(!1),hx=s0(!0);function o0(e,t,n,i){return s=>{let o=new N,r=s.j.zemin,a=Zo(o,r,e,t,r+n,i),l=V(.2,1.3,y.celik,0,0,0,"y"),h=Js();return o.add(l,h),{g:o,k:a,h:l,c:h,z0:r}}}var r0=(e,t)=>c(e*.5*Math.sin(t),-Math.cos(t),.9*Math.sin(t)).normalize(),ux={tempo:[1.1,.3,1.8,.4],kamera:[.45,9.4,9.2,.4,11.4],kapak:[.9,.45],kur:o0(-9.2,0,1.3,1),poz(e,t,n,i){js(e,3,1.6,.15),Y(e,v(-5,9,Math.max(0,(t-.3)/.7)));let s=nt(e,".L"),o=wt(e)*.975+.9,r=v(5,84,t)*C,a=22*C,l=c(Math.sin(r)*Math.cos(a)-.25*(1-t),-Math.cos(r),Math.sin(r)*Math.sin(a)).normalize(),h=s.clone().addScaledVector(l,o);h.z=Math.max(h.z,Ue(e,h.y,s,.9)),e.tut(".L",h,c(0,-1,0),l,c(.3,-1,.2)),ch(e,".R",-1),e.yumruk(1),i.h.position.copy(h),Li(i.k,i.c,h.clone().add(c(0,.4,0))),X(e,-2),ct(e,n),it(e,0,n)}},dx={tempo:[1.1,.25,1.9,.35],kamera:[.55,9.2,9.2,.4,9.4],kapak:[.9,.7],kur(e){let t=new N,n=e.j.zemin,i=Zo(t,n,0,-6.4,n+1.6,1),s=new N;s.add(V(.13,3.4,y.celik,0,0,0),V(.19,1,y.lastik,1,0,0),V(.19,1,y.lastik,-1,0,0));let o=Js();return t.add(s,o),{g:t,k:i,bar:s,cab:o,z0:n}},poz(e,t,n,i){js(e,3,1.7,.15),Y(e,v(-4,2,t));let s=v(8,94,t)*C,o=wt(e)*.975+.9,r=e.kiz?1.2:1.35,a=null;R.forEach(([l,h])=>{let u=nt(e,l),d=c((r-u.x*h)*h*.06,-Math.cos(s),Math.sin(s)).normalize(),p=u.clone().addScaledVector(d,o);p.x=r*h,p.z=Math.max(p.z,Ue(e,p.y,u,.95)),e.tut(l,p,c(h,0,0),d,c(.3*h,-Math.sin(s),-Math.cos(s))),a=p}),e.yumruk(1),X(e,-2),i.bar.position.set(0,a.y,a.z),Li(i.k,i.cab,c(0,a.y-.1,a.z-.15)),ct(e,n),it(e,0,n)}},px={tempo:[1.3,.4,1.8,.4],kamera:[2.5,9.4,9.2,.4,12.6],kapak:[1,2.5],kur:ah(4.8,9.4,13.4,-1),poz(e,t,n,i){js(e,8,1.7,-.1),Y(e,0,v(6,-10,t));let s=wt(e)*.95+.9,o=v(-14,86,t)*C;R.forEach(([r,a],l)=>{let h=nt(e,r),u=c(a*Math.sin(o),0,Math.cos(o)),d=h.clone().addScaledVector(u,s);d.y-=.3,e.tut(r,d,c(0,-1,0),u,c(.4*a,-.5,-1)),i.hd[l].h.position.copy(d),Li(i.ks[1-l],i.hd[l].c,d.clone().add(c(0,.65,0)))}),e.yumruk(1),X(e,-8),ct(e,n,6),it(e,-8,n)}},fx={tempo:[1.3,.35,1.9,.4],kamera:[.5,10,10.4,.8,11.6],kapak:[.9,.5],kur:ah(9.2,0,1.3,1),poz(e,t,n,i){js(e,2,1.6,.1),Y(e,v(-4,14,t),0);let s=v(8,148,t)*C,o=wt(e)*.97+.9;R.forEach(([r,a],l)=>{let h=nt(e,r),u=r0(a,s),d=h.clone().addScaledVector(u,o);d.z=Math.max(d.z,Ue(e,d.y,h,.9));let p=c(0,-Math.sin(s),-Math.cos(s));e.tut(r,d,p,u,c(.4*a,-Math.sin(s)*.4,-1)),i.hd[l].h.position.copy(d),i.hd[l].h.quaternion.setFromUnitVectors(c(0,1,0),c(a*0,0,1).add(c(0,.2,0)).normalize()),Li(i.ks[l],i.hd[l].c,d.clone().add(c(0,.2,.2)))}),e.yumruk(1),X(e,-4-10*t),ct(e,n),it(e,0,n)}},mx={tempo:[1.2,.4,1.8,.4],kamera:[.2,9.4,9,.4,11.4],kapak:[1,.2],kur:o0(-9.2,0,11.3,1),poz(e,t,n,i){js(e,1,1.6,.1),Y(e,-3,-3);let s=nt(e,".L"),[o,r]=cs(e),a=s.clone().add(c(.35,-o*.985,.25)),l=v(76,-28,t)*C,h=c(-Math.sin(l),0,Math.cos(l)),u=a.clone().addScaledVector(h,r+.8);Qs(e,".L",s,a,u,c(0,-1,0),h),ch(e,".R",-1),e.yumruk(1),i.h.position.copy(u),i.h.rotation.set(0,0,0),Li(i.k,i.c,u.clone().add(c(0,0,0))),X(e,0),ct(e,n),it(e,0,n)}},gx={tempo:[1.3,.4,1.8,.4],kamera:[.45,6.4,7.6,.4,10.8],kapak:[1,.45],kur(e){let t=new N,n=e.j.zemin,i=e.h("lowerleg01.L").y+.1;$s(t,n,i,-.3,3,3.6);let s=zi(3.6,8.4,.8,0,i+4.6,-2.6);t.add(s,k(.5,8.8,.5,y.govde,0,i+4.4,-3.4),k(3.2,.3,.6,y.govde,0,n+.15,-3.4));let o=R.map(()=>({arm:Oe(.3,y.govde),cap:V(.55,.9,y.koyu,0,0,0,"z"),pad:Oe(.45,y.koyu),gr:Oe(.17,y.celik),post:Oe(.4,y.koyu)}));for(let r of o)t.add(...Object.values(r));return{g:t,lv:o,oy:i,z0:n}},poz(e,t,n,i){_a(e,0,i.oy,-.3),Y(e,v(-3,8,t),0);let s=nt(e,".L"),[o,r]=cs(e),a=v(12,84,t)*C;R.forEach(([l,h],u)=>{let d=nt(e,l),p=d.clone().add(c(Math.sin(a)*o*h,-Math.cos(a)*o,.1)),f=c(p.x-.3*h*0+.5*h*0,p.y+.1,p.z+r+.55);f.x=p.x*.7+d.x*.3,Qs(e,l,d,p,f,c(0,-1,0),c(0,0,1));let m=i.lv[u],x=c((s.x+3.6)*h,s.y+.2,s.z-.2),_=c(p.x+1*h,p.y,p.z+.2);m.cap.position.copy(x),Be(m.arm,x,_),Be(m.pad,_,c(_.x,_.y,f.z)),Be(m.gr,f.clone().add(c(0,-.7,0)),f.clone().add(c(0,.7,0))),Be(m.post,c(x.x,i.z0+.1,x.z),x)}),e.yumruk(1),X(e,0),ct(e,n,30),it(e,3,n)}},yx={tempo:[1.4,.4,1.9,.4],kamera:[1.2,5.6,8.4,-1.4,11],kapak:[.9,1.2],kur(e){let t=qo();return t.z0=e.j.zemin,t.pad=zi(3,1,.9),t.ped=Oe(.4,y.govde),t.ayak=Oe(.3,y.govde),t.g.add(t.pad,t.ped,t.ayak),t},poz(e,t,n,i){let o=i.z0,r=o+6.4;yt(e,38,e.h("upperleg01.L").y-r,-3.2-e.h("upperleg01.L").z),e.don("spine03",-2);let[a,l]=[e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),e.h("lowerleg01.L").distanceTo(e.h("foot.L"))],h=-3.2-Math.sqrt(Math.max(.5,((a+l)*.985)**2-(r-o-1.2)**2));for(let[x,_]of R)e.bacak(x,c(1.4*_,o+1.2,h),c(.1*_,0,1),0),e.dunyaKoy("foot"+x,new bt().setFromAxisAngle(c(1,0,0),62*C)),e.don("toe1-1"+x,-48);Y(e,v(-4,8,t),v(6,-8,t));let u=c(0,-Math.sin(38*C),Math.cos(38*C)),d=e.tasi("spine04",0,2,-.3).addScaledVector(u,1.7),p=e.tasi("spine01",0,5.9,-.3).addScaledVector(u,1.5);Yo(i.pad,d,p,u,.9),i.pad.scale.set(1,d.distanceTo(p),1),Be(i.ped,i.pad.position.clone().add(c(0,-.5,.3)),c(0,o+.1,i.pad.position.z+.4)),i.ayak.visible=!1;let f=wt(e)*.97+.85,m=v(6,140,t)*C;R.forEach(([x,_],g)=>{let M=nt(e,x),b=r0(_,m),S=M.clone().addScaledVector(b,f),L=c(0,-Math.sin(m),-Math.cos(m));e.tut(x,S,L,b,c(.4*_,-.3,-1)),Xo(e,i,g,x,L)}),e.yumruk(1),X(e,-38*.5),ct(e,n,-20),it(e,-40,n)}},_x={tempo:[1.6,.4,1.9,.3],kamera:[.9,7,8.4,.6,10.2],kapak:[1,.9],kur(e){let t=new N,n=e.j.zemin,i=e.h("lowerleg01.L").y+.1;$s(t,n,i,-.3,3,3.6);let s=zi(3.4,1,.8),o=Oe(.3,y.govde),r=R.map(()=>({arm:Oe(.3,y.govde),cap:V(.55,.9,y.koyu,0,0,0,"x"),cross:Oe(.17,y.celik),post:Oe(.4,y.koyu)}));t.add(s,o);for(let a of r)t.add(...Object.values(a));return{g:t,sirt:s,dik:o,lv:r,oy:i,z0:n}},poz(e,t,n,i){_a(e,-14,i.oy,-.3),Y(e,v(8,-4,t),v(-4,4,t));let s=nt(e,".L"),o=wt(e)*.975+.9,r=v(128,-38,at(t))*C,a=c(0,Math.sin(r),Math.cos(r)),l=[];R.forEach(([d,p],f)=>{let x=nt(e,d).clone().addScaledVector(a,o);x.x=1.5*p;let _=c(0,-Math.cos(r),Math.sin(r));e.tut(d,x,_,a,c(.6*p,-.4,-.3)),l.push(x)}),e.yumruk(1),X(e,6),ct(e,n,30),it(e,4,n);let h=e.tasi("root",0,.2,-1.9),u=e.tasi("spine01",0,6.4,-1.6);Yo(i.sirt,h,u,c(0,0,-1),.8),i.sirt.scale.set(1,h.distanceTo(u),1),Be(i.dik,h.clone().add(c(0,-.6,-1.1)),c(0,i.z0+.1,h.z-1.6)),R.forEach(([d,p],f)=>{let m=i.lv[f],x=c(4.1*p,s.y+.4,s.z-.9),_=c(4.1*p,l[f].y,l[f].z);m.cap.position.copy(x),Be(m.arm,x,_),Be(m.cross,_,l[f]),Be(m.post,c(x.x,i.z0+.1,x.z),x)})}},xx={ez_curl:F_,incline_curl:O_,preacher:B_,curl_m:V_,cable_hammer:X_,conc_curl:Y_,wrist_curl:Z_,rev_wrist:K_,pendlay:J_,smith_row:$_,row_otur_m:Q_,seal_row:j_,tbar_m:tx,smith_shrug:ex,cable_shrug:nx,ohp_bb:ix,smith_ohp:sx,arnold:ox,landmine_press:ax,meadows_row:cx,upright_row:lx,cable_upright:hx,cable_lateral:ux,cable_front:dx,cable_ters_fly:px,cable_y:fx,ext_rot:mx,lat_m:gx,y_raise:yx,pullover_m:_x},a0=xx;var Pi=c(1,0,0),Ge=e=>e.j.zemin,Ko=e=>[e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L")),e.h("wrist.L").distanceTo(e.h("lowerarm01.L"))],di=e=>[e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),e.h("lowerleg01.L").distanceTo(e.h("foot.L"))];function Yn(e,t,n,i,s=.85){let[o,r]=Ko(e),a=t.clone().addScaledVector(n.clone().normalize(),o);return{E:a,p:a.clone().addScaledVector(i.clone().normalize(),r+s)}}var to=(e=.85)=>{let t=new N,n=[me(e),me(e)];return t.add(...n),{g:t,ds:n}},va=(e,t,n,i,s)=>{t.ds[n].position.copy(e.dp("wrist"+i,e.el(i).g.clone())),t.ds[n].quaternion.setFromUnitVectors(c(1,0,0),s.clone().normalize())};function vx(e){let t=new N,n=new N,i=(e.kiz?1.6:2)+1.25;n.add(V(.13,2*i+1.8,y.celik,0,0,0));for(let s of[1,-1])n.add(V(.2,1.6,y.celik,s*(i+.4),0,0),Qt(1.45,.36,y.kirmizi,s*i),Qt(1.15,.3,y.lastik,s*(i+.33)),V(.3,.2,y.koyu,s*(i+.55),0,0));return t.add(n),{g:t,bar:n}}var eo=(e,t,n,i)=>yt(e,t,e.h("upperleg01.L").y-n,i-e.h("upperleg01.L").z);function c0(e,t,n,i,s=1.7){yt(e,t,n,i),e.don("spine03",-3),e.don("spine01",-3);for(let[o,r]of R)e.bacak(o,c(s*r,mt(e),0),c(.2*r,0,1),8*r*C)}var pi=(e,t,n,i=0,s=0,o=0,r=y.minder)=>je(new En(e,t,n,3,Math.min(e,t,n)*.4),r,i,s,o),Se=(e,t=y.celik)=>V(e,1,t,0,0,0,"y"),Ii=()=>Se(.05,y.kablo);function Wt(e,t,n){let i=n.clone().sub(t),s=Math.max(i.length(),.001);e.scale.y=s,e.position.copy(t).addScaledVector(i,.5),e.quaternion.setFromUnitVectors(c(0,1,0),i.multiplyScalar(1/s))}function no(e,t,n,i,s){let o=n.clone().sub(t).normalize(),r=i.clone().addScaledVector(o,-i.dot(o)).normalize(),a=o.clone().cross(r);e.quaternion.setFromRotationMatrix(new Zt().makeBasis(a,o,r)),e.position.copy(t).add(n).multiplyScalar(.5).addScaledVector(r,s/2)}function io(e,t){e.don("kuyruk0",0,75,0);for(let n=1;n<5;n++)e.don("kuyruk"+n,0,8,6*Math.sin(t*1.1-n*.6))}var l0=e=>[e.tasi("root",0,1.3,-1.85),e.tasi("spine01",0,5.4,-1)];function h0(e,t,n,i,{nk:s=4,n:o=13,h:r=12.5}={}){let a=t+r;for(let u of[1,-1])e.add(k(.4,r,.5,y.govde,n+u*1.5,t+r/2,i),V(.07,r-1.2,y.celik,n+u*.6,t+r/2,i,"y"));e.add(k(3.4,.5,.7,y.govde,n,a,i),k(4,.4,2.8,y.govde,n,t+.2,i+.5),k(2.4,.5,1.4,y.govde,n,a+.5,i)),e.add(V(.55,.3,y.koyu,n,a-.55,i+.55));let l=new N;for(let u=0;u<o;u++)(u<s?l:e).add(k(2.1,.36,1.1,u%2?y.koyu:y.lastik,n,t+.9+(o-1-u)*.4,i));let h=Ii();return e.add(l,h),{sk:l,kb:h,x:n,z:i,p:c(n,a-.55,i+.55),py:a-.55,top:t+.9+(o-1)*.4+.2,L0:null}}function Zn(e,t,n,i,s,o,r=15.5,a=n){let l=h0(e,t,n,i,{h:r});return l.p=c(a,s,i+o*.9),e.add(k(1.2,.8,.5,y.koyu,a,s,i+o*.9),V(.45,.3,y.celik,a,s,i+o*.9,"x")),l}function Vn(e,t,n){Wt(t,n,e.p);let i=n.distanceTo(e.p);e.L0??=i;let s=Math.abs(i-e.L0);e.sk.position.y=s,Wt(e.kb,c(e.x,e.py,e.z),c(e.x,e.top+s,e.z))}var Mx=()=>({c:[0,1].map(()=>Se(.1,y.lastik)),j:V(.22,.5,y.koyu,0,0,0,"y"),kn:[0,1].map(()=>V(.3,.3,y.koyu,0,0,0,"y"))});function bx(e,t,n){e.j.position.copy(t),n.forEach((i,s)=>{Wt(e.c[s],t,i),e.kn[s].position.copy(i)})}var Sx={tempo:[1.1,.25,1.9,.35],kamera:[.6,9.2,8.6],kapak:[.9,.7],kur:vx,poz(e,t,n,i){let s=v(10,125,t)*C;yt(e,2,.12,.1),e.don("spine02",-1+.5*Math.sin(n*1.9)),ke(e,e.kiz?1.5:1.85,10,0),Y(e,-4,-4);let o=e.kiz?1.6:2,r=null;R.forEach(([a,l])=>{let h=nt(e,a),u=c(0,-Math.cos(s),Math.sin(s)),{p:d}=Yn(e,h,c(.2*l,-1,v(.1,.2,t)),u);d.x=o*l,d.z=Math.max(d.z,Ue(e,d.y,h,.9)),e.tut(a,d,c(l,0,0),u,c(.25*l,-.4,-1)),r=d}),e.yumruk(1),X(e,0),i.bar.position.copy(r).setX(0),ct(e,n),it(e,0,n)}},wx={tempo:[1.1,.25,1.9,.35],kamera:[.9,6.6,8,1.6,10],kapak:[.9,.9],kur(e){let t=to();return t.pad=pi(5.2,5.4,.9),t.post=[Se(.3,y.govde),Se(.3,y.govde),Se(.3,y.govde)],t.g.add(t.pad,...t.post),t},poz(e,t,n,i){let s=Ge(e),o=52;yt(e,o,.5,0),e.don("spine03",-2),e.don("spine01",-2);for(let[p,f]of R)e.bacak(p,c(1.5*f,mt(e),-2.4),c(.2*f,0,1),8*f*C);Y(e,4,-6);let r=v(6,136,t)*C;R.forEach(([p,f],m)=>{let x=nt(e,p),_=c(.05*f*(1-t),-Math.cos(r),Math.sin(r)),{p:g}=Yn(e,x,c(.05*f,-1,.34),_,.85),M=at(Math.min(1,t*1.7)),b=c(-v(.1,1,M)*f,0,v(-1,0,M)).normalize();e.tut(p,g,b,_,c(.25*f,-.4,-1)),va(e,i,m,p,b)}),e.yumruk(1),X(e,-o*.6);let a=e.tasi("spine01",0,1.6,1.9),l=e.tasi("spine01",0,5.6,1.9),h=c(0,-Math.sin(o*C),Math.cos(o*C));no(i.pad,a,l,h,.9);let u=i.pad.position.clone().addScaledVector(h,-.45),d=l.clone().sub(a).normalize();Wt(i.post[0],u.clone().addScaledVector(d,2),c(0,s+.1,u.z+2.4)),Wt(i.post[1],u.clone().addScaledVector(d,-2),c(0,s+.1,u.z-.8)),Wt(i.post[2],c(0,s+.2,u.z-.8),c(0,s+.2,u.z+2.4)),ct(e,n,-o*.5),it(e,-o*.75,n)}},Tx={tempo:[1.1,.35,1.8,.35],kamera:[1.1,7.6,9,.4,9.8],kapak:[1,1.1],kur:()=>to(),poz(e,t,n,i){c0(e,62,1.1,-1.7),Y(e,v(0,-2,t),v(5,-12,t));let o=v(14,-72,at(t))*C;R.forEach(([r,a],l)=>{let h=nt(e,r),u=c(.04*a,-Math.cos(-56*C),Math.sin(-56*C)),d=c(0,-Math.cos(o),Math.sin(o)),{p}=Yn(e,h,u,d);e.tut(r,p,c(0,0,-1),d,c(.3*a,1,-.3)),va(e,i,l,r,c(0,0,-1))}),e.yumruk(1),X(e,-62*.5),ct(e,n,-62*.5),it(e,-62*.75,n)}},Ex={tempo:[1,.2,1,.2],kamera:[.9,8.6,9.2,.4,9.6],kapak:[.5,.9],kur:()=>to(1.3),poz(e,t,n,i){let s=Math.cos(Math.PI*t),o=Math.sin(Math.PI*t);yt(e,1.5,.16+.2*Math.abs(s),.05),e.don("spine02",-1);for(let[a,l]of R){let h=a===".L"?1:-1;e.bacak(a,c((e.kiz?1.4:1.6)*l,mt(e)+.9*o,2*s*h),c(.1*l,.2,1),8*l*C)}Y(e,-8,-3);let r=wt(e)*.985+1;R.forEach(([a,l],h)=>{let u=nt(e,a);e.tut(a,u.clone().add(c(.5*l,-r,.15)),c(0,0,-1),c(0,-1,0),c(.6*l,0,-1)),va(e,i,h,a,c(0,0,-1))}),e.yumruk(1),X(e,0),ct(e,n,5),it(e,0,n)}};function Ax(){let e=new N,t=new N;return t.add(je(new In(1.2,28,20),y.koyu,0,0,0)),t.add(je(new Ns(.72,.15,10,28),y.koyu,0,1.75,0)),e.add(t),{g:e,kb:t}}var kx={tempo:[.9,.3,1.2,.3],kamera:[1.1,8.6,9.8,.8,10.4],kapak:[1,1.1],kur:Ax,poz(e,t,n,i){let s=at(t),o=v(66,4,Math.pow(s,.9));yt(e,o,v(.55,.1,s),v(-2,.1,s)),e.don("spine03",v(-3,0,s)),e.don("spine01",v(-4,0,s));for(let[d,p]of R)e.bacak(d,c((e.kiz?2.1:2.4)*p,mt(e),0),c(.3*p,0,1),18*p*C);Y(e,v(-4,2,t),-4);let r=nt(e,".L"),a=wt(e)*.975+.6,l=v(-22,86,s)*C,h=c(0,-Math.cos(l),Math.sin(l)),u=c(0,r.y,r.z).addScaledVector(h,a);for(let[d,p]of R)e.tut(d,u.clone().add(c(.42*p,0,0)),c(p,0,0),h,c(.5*p,-.3,-1));e.yumruk(1),X(e,-o*.4),i.kb.position.copy(u).addScaledVector(h,2.5),i.kb.quaternion.setFromUnitVectors(c(0,1,0),h.clone().negate()),ct(e,n,-o*.5),it(e,-o*.75,n)}},Rx={tempo:[1.9,.3,1.5,.5],kamera:[1.15,7.8,9.6,.2,10.2],kapak:[1,1.15],kur:()=>to(),poz(e,t,n,i){let s=v(2,e.kiz?80:76,t);yt(e,s,v(.1,.55,t),v(.1,-1.9,at(t))),e.don("spine03",v(0,-3,t)),e.don("spine01",v(0,-4,t)),Y(e,v(-5,-2,t),-5),e.bacak(".L",c(1.1,mt(e),0),c(.1,0,1),6*C);let[o,r]=di(e),a=e.dp("upperleg01.R"),l=s*C,h=c(-.02,-Math.cos(l),-Math.sin(l)),u=a.clone().addScaledVector(h,(o+r)*.992);e.bacak(".R",u,c(0,-1,.1),0),e.dunyaKoy("foot.R",new bt().setFromAxisAngle(Pi,l));let d=wt(e)*.985+.85;R.forEach(([p,f],m)=>{let x=nt(e,p);e.tut(p,x.clone().add(c(.5*f,-d,.15)),c(0,0,-1),c(0,-1,0),c(.6*f,0,-1)),va(e,i,m,p,c(0,0,-1))}),i.ds[0].visible=!1,e.yumruk(1,".R"),e.yumruk(.5,".L"),X(e,-s*.4),ct(e,n,-s*.5),it(e,-s*.75,n)}},Cx={tempo:[1.9,.25,1.2,.5],kamera:[1.15,8.8,9.2],kapak:[1,1.15],kur(){let e=new N,t=Nn();return e.add(t),{g:e,bar:t}},poz(e,t,n,i){let s=v(2,e.kiz?66:62,t);yt(e,s,v(.1,.5,t),v(.1,-1.8,at(t))),e.don("spine03",v(0,-3,t)),e.don("spine01",v(0,-4,t));for(let[r,a]of R)e.bacak(r,c(1.7*a,mt(e),0),c(.12*a,0,1),8*a*C);Y(e,1,-8);let o=e.tasi("spine01",0,e.kiz?6.35:6.3,e.kiz?-.92:-.98);for(let[r,a]of R)e.tut(r,o.clone().add(c((e.kiz?2.75:3.5)*a,0,0)),c(a,0,0),c(.12*a,.9,-.42),c(.35*a,-1,-.75));e.yumruk(1),X(e,-s*.75),i.bar.position.copy(o),ct(e,n,-s*.35),it(e,-s*.4,n)}},zx={tempo:[1.6,.25,1.1,.5],kamera:[.75,8.6,8.8],kapak:[1,.75],kur:()=>({g:new N}),poz(e,t,n,i){let s=v(2,30,at(t)),o=e.h("upperleg01.L").y-mt(e);yt(e,s,v(.22,o-3.4,t),0),e.don("spine02",v(-1,-3,t));let r=e.tasi("spine01",0,4.6,0);e.k.root.position.z+=.55-r.z+v(0,-.5,t);for(let[h,u]of R)e.bacak(h,c((e.kiz?1.95:2.15)*u,mt(e),-.1),c(v(.25,.5,t)*u,0,1),17*u*C);Y(e,0,3);let a=wt(e)*.95,l=at(t);R.forEach(([h,u])=>{let d=nt(e,h),p=e.tasi("spine01",.55*u,4.7,e.kiz?2.35:2.55),f=c(d.x*.5+.7*u*.5,d.y-.3,d.z+a),m=p.clone().lerp(f,l);e.tut(h,m,c(0,1,0).multiplyScalar(u*0+1),c(0,.1,1),c(.6*u,-1,0))}),e.yumruk(.5),X(e,-s*.7),ct(e,n,-s*.35),it(e,-s*.4,n)}},Lx={tempo:[1.9,.25,1.2,.55],kamera:[.75,8.8,9.2,.4,10.2],kapak:[1,.75],kur(e){let t=new N,n=Ge(e),i=new N;i.add(V(.13,15.4,y.celik,0,0,0));for(let o of[1,-1])i.add(V(.24,2.4,y.celik,o*6.4,0,0),Qt(1.7,.5,y.mavi,o*5.4),Qt(1.3,.4,y.lastik,o*5.9),k(.7,1.5,1.3,y.koyu,o*7.4,0,0));t.add(i);let s=-.4;for(let o of[1,-1])t.add(k(.6,19,.9,y.govde,o*8.3,n+9.5,s),k(.5,.35,4,y.govde,o*8.3,n+.18,s),V(.08,18,y.celik,o*7.9,n+9.5,s-.55,"y"));return t.add(k(17.2,.6,.9,y.govde,0,n+19,s),k(17.2,.35,.6,y.govde,0,n+.18,s-1.6)),{g:t,bar:i,bz:s}},poz(e,t,n,i){let s=v(3,e.kiz?22:25,at(Math.min(t*1.02,1))),o=e.h("upperleg01.L").y-mt(e);yt(e,s,v(.22,o-(e.kiz?3.3:3.4),t),0),e.don("spine04",v(-1,-3,t)),e.don("spine02",v(-1,-4,t));let r=c(0,e.kiz?6.35:6.3,e.kiz?-.92:-.98),a=1.5,l=e.tasi("spine01",r.x,r.y,r.z);e.k.root.position.z+=i.bz-l.z,l=e.tasi("spine01",r.x,r.y,r.z);for(let[h,u]of R)e.bacak(h,c((e.kiz?1.95:2.2)*u,mt(e),a),c(v(.25,.52,t)*u,0,1),17*u*C);Y(e,1,-8);for(let[h,u]of R)e.tut(h,l.clone().add(c((e.kiz?2.75:3.5)*u,0,0)),c(u,0,0),c(.12*u,.9,-.42),c(.35*u,-1,-.75));e.yumruk(1),X(e,-s*.72),i.bar.position.set(0,l.y,i.bz),ct(e,n,-s*.35),it(e,-s*.4,n)}},Px={tempo:[1.9,.35,1.5,.45],kamera:[1.25,8.2,9.8,-1.2,9.4],kapak:[1,1.25],kur:()=>to(.9),poz(e,t,n,i){let s=Ge(e),o=at(t),r=v(2,11,o),a=v(0,-1.9,o)+.3,l=v(mt(e)+di(e)[0]+di(e)[1]-.2,s+5.3,o);eo(e,r,l,a),e.don("spine03",v(0,-3,o)),e.don("spine01",v(0,-3,o));let h=3.3*0+1.9;e.bacak(".L",c(1.1,mt(e),h),c(.1,0,1),6*C);let u=1.3*Math.sin(Math.PI*Math.min(1,t*1)),d=at(Math.min(1,o*1.4)),p=c(-1,v(mt(e),s+1.25,d)+u,v(h,-3.1,o));e.bacak(".R",p,c(0,-1,.1),0),e.dunyaKoy("foot.R",new bt().setFromAxisAngle(Pi,62*C*d)),e.don("toe1-1.R",-48*d),Y(e,-3,-2);let f=wt(e);R.forEach(([m,x],_)=>{let g=nt(e,m);e.tut(m,c(g.x+.6*x,g.y-f-.45,g.z+.15),c(0,0,-1),c(0,-1,0),c(.4*x,.1,-1)),i.ds[_].position.copy(e.dp("wrist"+m,e.el(m).g.clone())),i.ds[_].quaternion.setFromUnitVectors(c(1,0,0),c(0,0,1))}),e.yumruk(1),X(e,-r*.7),ct(e,n,-r*.35),it(e,-r*.4,n)}},Ix={tempo:[1.4,.4,1.5,.4],kamera:[1.2,9.6,11.2,.6,9.8],kapak:[1,1.2],kur(e){let t=to(.9),n=Ge(e);return t.top=n+3.5,t.g.add(k(7,3.5,4.4,y.minder,0,n+1.75,2.6),k(7.2,.14,4.6,y.koyu,0,t.top+.02,2.6)),t},poz(e,t,n,i){let s=Ge(e),o=at(t),[r,a]=di(e),l=v(14,3,o),h=2.3,u=i.top+(mt(e)-s),d=v(.74,.985,o),p=v(.2,1.6,o),f=h-p,m=u+Math.sqrt(Math.max(1,(d*(r+a))**2-f*f));eo(e,l,m,p),e.don("spine03",v(-3,0,o)),e.bacak(".L",c(1.1,u,h),c(.1,0,1),6*C);let x=v(p-1.2,p+1.5,o),_=v(mt(e),m-r-1.6,at(Math.max(0,t*1.15-.15)));e.bacak(".R",c(-1.1,_+.4*Math.sin(Math.PI*o),x),c(-.05,.3,1),0),Y(e,-3,-2);let g=wt(e);R.forEach(([M,b],S)=>{let L=nt(e,M);e.tut(M,c(L.x+.6*b,L.y-g-.45,L.z+.15),c(0,0,-1),c(0,-1,0),c(.4*b,.1,-1)),i.ds[S].position.copy(e.dp("wrist"+M,e.el(M).g.clone())),i.ds[S].quaternion.setFromUnitVectors(c(1,0,0),c(0,0,1))}),e.yumruk(1),X(e,-l*.7),ct(e,n,-l*.35),it(e,-l*.4,n)}},Dx={...rs.bench_bb,poz(e,t,n,i){rs.bench_bb.poz(e,t,n,i);let s=i.bar.position,o=e.kiz?1.35:1.55;for(let[r,a]of R)e.tut(r,c(o*a,s.y,s.z),c(a,0,0),c(0,1,.12),c(.25*a,-1,.5));e.yumruk(1)}},Ux={...rs.skull,kapak:[1,1],poz(e,t,n,i){rs.skull.poz(e,t,n,i);let s=nt(e,".L"),o=wt(e),r=at(t),a=c(0,v(i.top+3.5,s.y+o+.7,r),v(s.z-2.1,s.z+.2,r));i.bar.position.copy(a);let l=e.kiz?1.35:1.5;for(let[h,u]of R)e.tut(h,c(l*u,a.y,a.z),c(u,0,0),c(0,1,.1),c(.3*u,.1,1));e.yumruk(1)}},Jo=(e="z")=>({c:Ii(),h:V(.2,1.3,y.celik,0,0,0,e)});var u0=(e,t,n,i=.8)=>{let s=n-(e.kiz?1.15:.9);t.koltuk.position.set(0,s-.35,i),Wt(t.kolpost,c(0,s-.8,i),c(0,Ge(e)+.1,i));for(let[o,r]of R)e.bacak(o,c(1.75*r,mt(e),e.h("upperleg01.L").z+4),c(.2*r,1,.3),9*r*C)},d0=e=>{let t=pi(5.6,.7,4.4),n=Se(.3,y.govde);return e.add(t,n),{koltuk:t,kolpost:n}};function Nx(e){return{tempo:[1.4,.4,1.9,.4],kamera:[1.25,8.8,10,3.6,10.6],kapak:[.85,1.25],kur(t){let n=new N,i=Ge(t),s=Zn(n,i,0,9.6,i+1.3,-1),o=new N;o.add(V(.13,4.2,y.celik,0,0,0),V(.19,1.3,y.lastik,1,0,0),V(.19,1.3,y.lastik,-1,0,0)),n.add(o);let r=Ii();return n.add(r),{g:n,k:s,bar:o,cab:r,z0:i}},poz(t,n,i,s){yt(t,-2,.1,.1),t.don("spine02",-1);for(let[a,l]of R)t.bacak(a,c(1.7*l,mt(t),-.1),c(.1*l,1,.5),9*l*C);Y(t,-4,-4);let o=v(6,e?122:140,n)*C,r=c(0,0,0);R.forEach(([a,l])=>{let h=nt(t,a),{p:u}=Yn(t,h,c(.25*l,-1,.1),c(-.3*l,-Math.cos(o),Math.sin(o)),1.05);u.x=1.5*l,t.tut(a,u,c(-l*(e?-1:1),0,0),c(-.3*l,-Math.cos(o),Math.sin(o)),c(.2*l,-.4,-1)),r=u}),t.yumruk(1),X(t,3),s.bar.position.set(0,r.y,r.z),Vn(s.k,s.cab,c(0,r.y,r.z+.2)),ct(t,i,3),it(t,0,i)}}}var Fx=Nx(!0),Ox={tempo:[1.4,.4,1.9,.4],kamera:[1.2,6.8,8.8,3.4,10.4],kapak:[.9,1.2],kur(e){let t=new N,n=Ge(e),i=Zn(t,n,0,11.2,n+1.3,-1),s=new N;s.add(V(.13,4.2,y.celik,0,0,0),V(.19,1.3,y.lastik,1,0,0),V(.19,1.3,y.lastik,-1,0,0));let o=Ii(),r=pi(5.6,6.6,.9),a=[Se(.32,y.govde),Se(.32,y.govde)];return t.add(s,o,r,...a),{g:t,k:i,bar:s,cab:o,pad:r,post:a,...d0(t),z0:n}},poz(e,t,n,i){let s=i.z0+5.5;eo(e,10,s,0),e.don("spine03",-2),u0(e,i,s,.4),Y(e,2,-4);let o=54*C,[r,a]=Ko(e),l=c(0,Math.sin(o),Math.cos(o)),h=c(0,-Math.cos(o),Math.sin(o)),u=o+v(14,104,t)*C,d=c(0,-Math.cos(u),Math.sin(u)),p=null;R.forEach(([_,g])=>{let M=nt(e,_),{p:b,E:S}=Yn(e,M,h.clone().add(c(-.12*g,0,0)),d,1.05);b.x=1.5*g,e.tut(_,b,c(-g,0,0),d,S.clone().sub(M.clone().add(b).multiplyScalar(.5))),p=b}),e.yumruk(1),X(e,-8);let f=nt(e,".L"),m=f.clone().addScaledVector(h,.5).addScaledVector(l,-.55),x=f.clone().addScaledVector(h,r+1.6).addScaledVector(l,-.55);m.x=x.x=0,i.pad.scale.set(1,1,1),no(i.pad,m,x,l.clone().negate(),.9),Wt(i.post[0],x.clone().addScaledVector(l,-.9),c(0,i.z0+.1,x.z+1.4)),Wt(i.post[1],m.clone().addScaledVector(l,-.9),c(0,i.z0+.1,m.z+.2)),i.bar.position.set(0,p.y,p.z),Vn(i.k,i.cab,c(0,p.y-.1,p.z+.2)),io(e,n),it(e,0,n)}},Bx={tempo:[1.4,.4,1.9,.4],kamera:[.3,9.4,9,.4,12.4],kapak:[.9,.3],kur(e){let t=new N,n=Ge(e),i=R.map(([o,r])=>Zn(t,n,9.6*r,0,n+13.2,0,15.5,8.7*r)),s=R.map(()=>Jo("z"));for(let o of s)t.add(o.c,o.h);return{g:t,ks:i,hd:s,z0:n}},poz(e,t,n,i){yt(e,0,.1,.1);for(let[o,r]of R)e.bacak(o,c(1.7*r,mt(e),-.1),c(.1*r,1,.5),9*r*C);Y(e,4,0);let s=v(6,128,t)*C;R.forEach(([o,r],a)=>{let l=nt(e,o),h=c(r*Math.cos(s),Math.sin(s),.12).normalize(),{p:u}=Yn(e,l,c(r,-.05,.08),h,.8);e.tut(o,u,c(0,0,1),h,c(r,-.3,-.5)),i.hd[a].h.position.copy(u),Vn(i.ks[a],i.hd[a].c,u.clone().add(c(r*.2,.2,0)))}),e.yumruk(1),X(e,-2),ct(e,n,3),it(e,0,n)}},Vx={tempo:[1.5,.4,2,.4],kamera:[1,9,10.2,-2.6,11],kapak:[.9,1],kur(e){let t=new N,n=Ge(e),i=Zn(t,n,4.4,-9.6,n+1.3,1,15.5,2.6),s=Jo("z");return t.add(s.c,s.h),{g:t,k:i,h:s,z0:n}},poz(e,t,n,i){yt(e,7,.1,-.3);for(let[d,p]of R)e.bacak(d,c(1.7*p,mt(e),-.2),c(.1*p,1,.5),9*p*C);Y(e,-2,6);let s=nt(e,".L"),o=40*C,r=v(-28,102,t)*C,a=c(0,-Math.cos(r),Math.sin(r)),{p:l}=Yn(e,s,c(.1,-Math.cos(o),-Math.sin(o)),a,.8);e.tut(".L",l,c(-.12*(1-t),0,-1),a,c(.5,-.2,-1));let h=wt(e)*.985+.85,u=nt(e,".R");e.tut(".R",u.clone().add(c(-.5,-h,.15)),c(0,0,-1),c(0,-1,0),c(-.6,0,-1)),e.yumruk(1,".L"),e.yumruk(.6,".R"),X(e,-3),i.h.h.position.copy(l),Vn(i.k,i.h.c,l.clone().add(c(0,0,-.7))),ct(e,n,6),it(e,0,n)}},Gx={tempo:[.9,.4,1.3,.4],kamera:[1.2,5.4,6.8,3.4,9.6],kapak:[.9,1.2],kur(e){let t=new N,n=Ge(e),i=Zn(t,n,0,11.6,n+1.3,-1),s=new N;s.add(V(.13,3.4,y.celik,0,0,0),V(.17,1.2,y.lastik,.9,0,0),V(.17,1.2,y.lastik,-.9,0,0));let o=Ii();return t.add(s,o),{g:t,k:i,bar:s,cab:o,...d0(t),z0:n}},poz(e,t,n,i){let s=i.z0+5.5;eo(e,24,s,0),e.don("spine03",-3),u0(e,i,s,.4),Y(e,0,-2);let[o,r]=Ko(e),a=v(-48,52,at(t))*C,l=c(0,Math.sin(a),Math.cos(a)),h=c(0,Math.cos(a),-Math.sin(a)),u=c(0,0,0);R.forEach(([d,p])=>{let f=nt(e,d),m=s+2.4,x=1.55*p,_=f.z+Math.sqrt(Math.max(.5,o*o*.98-(f.y-m)**2-(f.x-x)**2)),g=c(x,m-.1,_+r*.92),M=g.clone().addScaledVector(l,.9).addScaledVector(h,.3);for(let b=0;b<3;b++)e.tut(d,M,c(-p,0,0),l,c(.5*p,.3,-1)),M.add(g.clone().sub(e.dp("wrist"+d)));u=M}),e.yumruk(1),X(e,18),i.bar.position.set(0,u.y,u.z),i.bar.rotation.z=0,Vn(i.k,i.cab,c(0,u.y,u.z+.2)),io(e,n),it(e,0,n)}};function p0(e,t,n,i,s){yt(e,11,.2,-.7),e.don("spine02",-2),ke(e,e.kiz?1.3:1.6,8,-.4),Y(e,-6,-2);let[o,r]=Ko(e),a=v(102,14,t)*C,l=[];for(let[h,u]of R){let p=nt(e,h).clone().addScaledVector(c(.1*u,-1,.12).normalize(),o),f=c(0,-Math.cos(a),Math.sin(a)),m=p.clone().addScaledVector(f,r+.72);if(s.rope){m.x=(e.kiz?.85:1)*u+u*v(0,1.1,t);let x=c(u*v(0,.6,t),0,-v(1,.5,t)).normalize();e.tut(h,m,x,f,c(.5*u,-.5,-1)),l.push(m)}else h===".L"&&(m.x=p.x,e.tut(h,m,c(0,0,-1),f,c(.5*u,-.5,-1)),l.push(m))}if(!s.rope){let h=e.dp("upperleg01.R");e.tut(".R",h.clone().add(c(-1.9,1.9,.5)),c(0,0,1),c(.3,-.7,.7),c(-.8,.3,-1))}if(e.yumruk(1),X(e,-4),s.rope){let h=l[0].clone().add(l[1]).multiplyScalar(.5);h.y+=.9,h.z+=.3,bx(i.r,h,l),Vn(i.k,i.cab,h)}else i.h.h.position.copy(l[0]),Vn(i.k,i.h.c,l[0].clone().add(c(0,.65,0)));ct(e,n),it(e,0,n)}var Hx={tempo:[1,.3,1.7,.35],kamera:[1,9,9.2],kapak:[.9,1],kur(e){let t=new N,n=Ge(e),i=Zn(t,n,0,5.8,n+18.9,-1,19.5),s=Mx();t.add(s.j,...s.c,...s.kn);let o=Ii();return t.add(o),{g:t,k:i,r:s,cab:o,z0:n}},poz:(e,t,n,i)=>p0(e,t,n,i,{rope:!0})},Wx={tempo:[1,.3,1.7,.35],kamera:[.9,9,9.2],kapak:[.9,.9],kur(e){let t=new N,n=Ge(e),i=Zn(t,n,0,5.8,n+18.9,-1,19.5),s=Jo("z");return t.add(s.c,s.h),{g:t,k:i,h:s,z0:n}},poz:(e,t,n,i)=>p0(e,t,n,i,{rope:!1})},qx={tempo:[1.2,.35,1.7,.35],kamera:[.5,9,9.2,.4,11],kapak:[.9,.5],kur(e){let t=new N,n=Ge(e),i=Zn(t,n,-9,2,n+16.8,0,17.5,-8.1),s=Jo("z");return t.add(s.c,s.h),{g:t,k:i,h:s,z0:n}},poz(e,t,n,i){yt(e,6,.15,-.3),ke(e,e.kiz?1.4:1.7,8,-.2),Y(e,-4,0);let s=nt(e,".L"),o=c(v(-.8,-.4,t),v(.4,-.92,t),v(.5,.1,t)).normalize(),{p:r}=Yn(e,s,c(.1,-1,.22),o,.8);e.tut(".L",r,c(0,0,-1),o,c(.7,-.3,-1));let a=e.dp("upperleg01.R");e.tut(".R",a.clone().add(c(-1.9,1.9,.5)),c(0,0,1),c(.3,-.7,.7),c(-.8,.3,-1)),e.yumruk(1),X(e,-6),i.h.h.position.copy(r),Vn(i.k,i.h.c,r.clone().add(c(-.2,.65,0))),ct(e,n,6),it(e,0,n)}},Xx={tempo:[1.1,.35,1.8,.35],kamera:[1.1,7.6,9,1.6,10.6],kapak:[1,1.1],kur(e){let t=new N,n=Ge(e),i=Zn(t,n,0,9.8,n+1.3,-1),s=Jo("z");return t.add(s.c,s.h),{g:t,k:i,h:s,z0:n}},poz(e,t,n,i){c0(e,56,1,-1.5),Y(e,v(0,-2,t),v(5,-12,t));let o=v(14,-66,at(t))*C,r=nt(e,".L"),a=c(.04,-Math.cos(-50*C),Math.sin(-50*C)),l=c(0,-Math.cos(o),Math.sin(o)),{p:h}=Yn(e,r,a,l);e.tut(".L",h,c(0,0,-1),l,c(.3,1,-.3));let u=e.dp("lowerleg01.R");e.tut(".R",u.clone().add(c(-.1,1.45,-.5)),c(0,0,1),c(0,-.3,1),c(-.6,.5,-1)),e.yumruk(1),X(e,-56*.5),i.h.h.position.copy(h),Vn(i.k,i.h.c,h.clone().add(c(0,0,.65))),ct(e,n,-56*.5),it(e,-56*.75,n)}},Yx={tempo:[1.2,.5,1.5,.4],kamera:[1.1,7.6,9.4,2,10.4],kapak:[1,1.1],kur(e){let t=new N,n=Ge(e),i=Zn(t,n,0,8.4,n+1.3,-1),s=Ii(),o=V(.55,.9,y.koyu,0,0,0,"y"),r=[Se(.14,y.celik),Se(.2,y.govde),Se(.2,y.govde)];return t.add(s,o,...r),{g:t,k:i,cab:s,cuff:o,bar:r,z0:n}},poz(e,t,n,i){yt(e,16,.15,.2),e.don("spine02",-2),e.bacak(".R",c(-1.1,mt(e),0),c(-.1,0,1),-6*C),Y(e,0,-4);let o=nt(e,".L"),r=wt(e)*.93,a=o.y-1.6,l=o.z+Math.sqrt(Math.max(1,r*r-2.56-1));R.forEach(([_,g])=>e.tut(_,c(1.3*g,a,l),c(g,0,0),c(0,-.2,1),c(.6*g,.1,-1))),e.yumruk(1),X(e,-16*.7);let h=v(2,36,at(t))*C,[u,d]=di(e),p=e.dp("upperleg01.L"),f=c(.05,-Math.cos(h),-Math.sin(h)),m=p.clone().addScaledVector(f,(u+d)*.992);e.bacak(".L",m,c(0,-1,.2),0),e.dunyaKoy("foot.L",new bt().setFromAxisAngle(Pi,h+.35)),Wt(i.bar[0],c(-1.3,a-.2,l+.15),c(1.3,a-.2,l+.15)),Wt(i.bar[1],c(-1.3,a-.2,l+.15),c(-1.3,a-.2,8.4-.5)),Wt(i.bar[2],c(1.3,a-.2,l+.15),c(1.3,a-.2,8.4-.5));let x=e.dp("foot.L");i.cuff.position.copy(x).add(c(0,.3,0)),Vn(i.k,i.cab,x.clone().add(c(.4,.2,.1))),ct(e,n,8),it(e,0,n)}};function Zx(e,t){Wt(e.hal,t,e.p);let n=t.distanceTo(e.p);e.L0??=n;let i=Math.max(0,n-e.L0);e.sk.position.y=i,Wt(e.kb,c(e.x,e.py,e.z),c(e.x,e.top+i,e.z))}function f0(e,t,n,i,s=-4){eo(e,n,i,0),e.don("spine03",1),e.don("spine01",2);for(let[p,f]of R)e.bacak(p,c(1.75*f,mt(e),e.h("upperleg01.L").z+4),c(.2*f,1,.3),9*f*C);Y(e,0,s);let o=Math.abs(n)/40,r=i-(e.kiz?v(1.15,.35,o):v(.9,.35,o));t.koltuk.position.set(0,r-.35,.8);let[a,l]=l0(e),h=l.clone().sub(a).normalize(),u=a.clone().addScaledVector(h,-.6),d=l.clone().addScaledVector(h,2.6);no(t.sirt,u,d,c(0,-1,-1.3),.8),t.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25),Wt(t.st[3],u.clone().addScaledVector(c(0,-1,0),.5),c(0,t.z0+.1,u.z-1)),Wt(t.st[4],d.clone().addScaledVector(c(0,-1,0),1.5),c(0,t.z0+.1,d.z-3)),Wt(t.st[0],c(0,r-.8,.8),c(0,t.z0+.1,.8));for(let p of[1,2,5])t.st[p].visible=!1}function m0(e,t,n,i,s,o,r){let a=e.lv[t],l=3.7,h=c(l*n,i.y,i.z),u=c(l*n,s.y,s.z);Wt(a.arm,h,u),a.cap.position.copy(h),Wt(a.post,c(h.x,e.z0+.1,h.z),h),Wt(a.cross,u,c(o*n,s.y,s.z)),r==="v"?Wt(a.grip,c(o*n,s.y-.75,s.z),c(o*n,s.y+.75,s.z)):Wt(a.grip,c(o*n,s.y,s.z-.75),c(o*n,s.y,s.z+.75));let d=h.clone().lerp(u,.4);Wt(a.tail,h,d),t===0&&Zx(e.k,d)}var Kx={tempo:[1.4,.35,1.8,.4],kamera:[.8,6.8,9.2,.8,10.2],kapak:[1,.8],kur:e=>On.chest_press.kur(e),poz(e,t,n,i){let s=i.hy;f0(e,i,-8,s);let o=nt(e,".L"),r=wt(e)*.97,a=v(o.y-3.4,o.y-r,at(t));R.forEach(([l,h],u)=>{let d=c((o.x+.6)*h,a,o.z+.3);e.tut(l,d,c(0,0,-1),c(.5*h,-1,0),c(.4*h,0,-1)),m0(i,u,h,c(0,o.y-2.2,o.z-4.6),d,o.x+.6,"h")}),e.yumruk(1),Y(e,v(2,-10,t),-4),X(e,3),io(e,n),it(e,10,n)}},Jx={tempo:[1.3,.4,1.7,.4],kamera:[.9,6.8,9.2,1.4,10.2],kapak:[1,.9],kur(e){let t=On.chest_press.kur(e);return t.pad=pi(5.8,6.4,.9),t.ppost=Se(.32,y.govde),t.g.add(t.pad,t.ppost),t},poz(e,t,n,i){let s=i.hy;f0(e,i,-6,s);let o=50*C,r=c(0,Math.sin(o),Math.cos(o)),a=c(0,-Math.cos(o),Math.sin(o)),[l]=Ko(e),h=o+v(112,8,at(t))*C,u=c(0,-Math.cos(h),Math.sin(h)),d=nt(e,".L");R.forEach(([m,x],_)=>{let g=nt(e,m),{E:M,p:b}=Yn(e,g,a.clone().add(c(-.1*x,0,0)),u,.8);b.x=1.6*x,e.tut(m,b,c(0,-1,0),u,M.clone().sub(g.clone().add(b).multiplyScalar(.5))),m0(i,_,x,c(0,M.y,M.z),b,1.6,"v")}),e.yumruk(1);let p=d.clone().addScaledVector(a,.5).addScaledVector(r,-.55),f=d.clone().addScaledVector(a,l+1.6).addScaledVector(r,-.55);p.x=f.x=0,no(i.pad,p,f,r.clone().negate(),.9),Wt(i.ppost,f.clone().addScaledVector(r,-.9),c(0,i.z0+.1,f.z+1.2)),X(e,4),io(e,n),it(e,10,n)}},$x={...On.abductor,poz(e,t,n,i){On.abductor.poz(e,1-.8*t,n,i);let s=v(5,38,1-.8*t)*C,o=i.hy-1.5;R.forEach(([r,a],l)=>{let h=e.dp("upperleg01"+r),u=c(a*Math.sin(s),-.1,Math.cos(s)).normalize(),d=c(a*Math.cos(s),0,-Math.sin(s)),p=h.clone().addScaledVector(u,2.7).addScaledVector(d,-1.45),f=i.lv[l];f.pad.position.copy(p);let m=c(h.x,o,h.z);if(Wt(f.rod,m,c(p.x,o,p.z)),Wt(f.up,c(p.x,o,p.z),c(p.x,p.y-1,p.z)),l===0){let x=i.k,_=c(p.x,o,p.z);Wt(x.hal,_,x.p);let g=Math.max(0,x.L0-_.distanceTo(x.p));x.sk.position.y=g,Wt(x.kb,c(x.x,x.base,x.z),c(x.x,x.bot+g,x.z))}})}},Qx={tempo:[1.9,.3,1.5,.5],kamera:[1,8.8,11.6,1.4,10.2],kapak:[.9,1],kur(e){let t=new N,n=Ge(e),i={g:t,z0:n};return i.sirt=pi(5.6,9.4,.9),i.sh=R.map(()=>pi(1.7,1.2,2.2)),i.rod=[0,1,2,3,4,5].map(()=>Se(.22,y.govde)),i.rail=[0,1].map(()=>Se(.3,y.govde)),i.plate=k(7,.5,5.4,y.govde,0,0,0),i.plate.add(k(6.4,.12,4.8,y.lastik,0,.3,0)),i.base=[0,1].map(()=>Se(.3,y.govde)),i.gr=R.map(()=>Se(.2,y.lastik)),i.grk=R.map(()=>Se(.16,y.govde)),t.add(i.sirt,...i.sh,...i.rod,...i.rail,i.plate,...i.base,...i.gr,...i.grk),i},poz(e,t,n,i){let s=Ge(e),o=32*C,[r,a]=di(e),l=c(0,Math.cos(o),-Math.sin(o)),h=c(0,-Math.sin(o),-Math.cos(o)),u=24*C,d=c(0,Math.cos(u),-Math.sin(u)),p=mt(e)-s,f=e.kiz?1.8:2.1,m=c(0,s+2.6,4.4),x=m.clone().addScaledVector(d,p+.3),_=.5*(r+a)*0+.972*(r+a),g=22*C,M=c(0,x.y+Math.cos(g)*Math.sqrt(_*_-f*0-1.2),x.z-Math.sin(g)*Math.sqrt(_*_-1.2)),b=Math.sqrt(r*r+a*a-2*r*a*Math.cos(76*C)),S=M.clone().sub(x);S.x=0;let L=-2*S.dot(l),z=S.lengthSq()-(b*b-(1.1-f)**2),I=(-L-Math.sqrt(Math.max(0,L*L-4*z)))/2,U=Math.abs(I)*at(t),A=M.clone().addScaledVector(l,-U);eo(e,-o/C,A.y,A.z),e.don("spine03",2),e.don("spine01",1);for(let[tt,lt]of R)e.bacak(tt,c(f*lt,x.y,x.z),c(.3*lt,.15,1),12*lt*C),e.dunyaKoy("foot"+tt,new bt().setFromAxisAngle(Pi,-u).premultiply(new bt().setFromAxisAngle(c(0,1,0),12*lt*C)));Y(e,0,-4);let[T,D]=l0(e),O=D.clone().sub(T).normalize(),q=T.clone().addScaledVector(O,-1.4),K=D.clone().addScaledVector(O,2.6);no(i.sirt,q,K,c(0,-1,-1.3),.9),i.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.3);let ot=i.sirt.position.clone().addScaledVector(h,.9);for(let[tt,lt]of[[0,1],[1,-1]]){let Q=ot.clone().addScaledVector(l,-U-4.5).add(c(3.1*lt,0,0)),J=ot.clone().addScaledVector(l,11-U).add(c(3.1*lt,0,0));Q.x=J.x=3.1*lt,Wt(i.rail[tt],Q,J),Wt(i.base[tt],c(3.1*lt,s+.15,Q.z-.5),c(3.1*lt,Q.y,Q.z));let rt=e.tasi("spine01",1.9*lt,7,.1);i.sh[tt].position.copy(rt),i.sh[tt].quaternion.setFromUnitVectors(c(0,1,0),l.clone().negate().multiplyScalar(-1)),Wt(i.rod[tt],rt.clone().add(c(0,.2,0)),c(3.1*lt,rt.y+.2,rt.z-2))}i.plate.position.copy(m).addScaledVector(d,-.25),i.plate.quaternion.setFromRotationMatrix(new Zt().makeBasis(c(1,0,0),d,c(0,0,1).cross(c(1,0,0)).cross(d).negate())),Wt(i.rod[2],m.clone().add(c(2.8,-.4,-2)),c(2.8,s+.1,m.z-3.5)),Wt(i.rod[3],m.clone().add(c(-2.8,-.4,-2)),c(-2.8,s+.1,m.z-3.5)),Wt(i.rod[4],m.clone().add(c(2.8,-.4,1.8)),c(2.8,s+.1,m.z+2.2)),Wt(i.rod[5],m.clone().add(c(-2.8,-.4,1.8)),c(-2.8,s+.1,m.z+2.2)),R.forEach(([tt,lt],Q)=>{let J=e.tasi("spine01",2.75*lt,6.3,1.5);e.tut(tt,J,l.clone().negate(),h.clone().negate().add(c(-.35*lt,0,0)).normalize(),c(.7*lt,-1,-.2)),Wt(i.gr[Q],J.clone().addScaledVector(l,-.7),J.clone().addScaledVector(l,.7)),Wt(i.grk[Q],J.clone().addScaledVector(l,.7),i.sh[Q].position)}),e.yumruk(1),X(e,28),io(e,n),it(e,40,n)}};function g0(e,t,n){e.don("root",t);let i=c(0,e.h("upperleg01.L").y,e.h("upperleg01.L").z),s=e.h("root").clone().sub(i).applyAxisAngle(Pi,t*C);e.k.root.position.copy(n.clone().add(s))}var jx={tempo:[1.4,.4,1.8,.4],kamera:[1.2,5.4,8,-1.6,12.6],kapak:[1,1.2],kur(e){let t=new N,n=Ge(e),i={g:t,z0:n,top:n+4.2};return i.pad=pi(5.2,.8,1),i.post=[0,1,2].map(()=>Se(.3,y.govde)),i.kol=[0,1].map(()=>Se(.28,y.govde)),i.roll=R.map(()=>V(.52,2.2,y.minder,0,0,0,"x")),i.bar=Se(.2,y.celik),i.lpost=R.map(()=>Se(.38,y.koyu)),i.gr=R.map(()=>Se(.17,y.celik)),i.cab=Ii(),t.add(i.pad,...i.post,...i.kol,...i.roll,i.bar,...i.lpost,...i.gr,i.cab),i.k=h0(t,n,7.4,-8.4,{h:12.5}),i},poz(e,t,n,i){let s=i.z0,o=i.top,[r,a]=di(e);g0(e,90,c(0,o+(e.kiz?1.45:1.55),-.6)),e.don("spine03",-3),Y(e,0,-6);let l=v(4,100,at(t))*C,h=c(0,Math.sin(l),-Math.cos(l)),u=c(0,Math.cos(l),Math.sin(l)),d=null;for(let[b,S]of R){let L=e.dp("upperleg01"+b),z=L.clone().add(c(.04*S,-.1,-1).normalize().multiplyScalar(r)),I=z.clone().addScaledVector(h,a*.999),U=I.clone().sub(L).normalize(),A=z.clone().sub(L);A.addScaledVector(U,-A.dot(U)),e.bacak(b,I,A,0),e.dunyaKoy("foot"+b,new bt().setFromAxisAngle(Pi,Math.PI+l*.9-.3)),d=z}X(e,-46);let p=7.2;R.forEach(([b,S],L)=>{e.tut(b,c(2.5*S,o-.2,p),c(0,-1,0),c(0,.1,1),c(.8*S,-.3,-.2)),Wt(i.gr[L],c(2.5*S,o-1,p),c(2.5*S,o+.6,p))}),e.yumruk(1);let f=d.z+.7;i.pad.scale.set(1,1,p+1.3-f),i.pad.position.set(0,o-.4,(f+p+1.3)/2),Wt(i.post[0],c(0,o-.8,f+1),c(0,s+.1,f+1)),Wt(i.post[1],c(0,o-.8,p),c(0,s+.1,p)),Wt(i.post[2],c(0,s+.2,p+.8),c(0,s+.2,f-2.5));let m=d.clone().addScaledVector(h,a*.84).addScaledVector(u,1.02);m.x=0;let x=c(3.05,d.y-.8,d.z+.2),_=c(-3.05,x.y,x.z),g=m.clone().setX(3.05),M=m.clone().setX(-3.05);Wt(i.kol[0],x,g),Wt(i.kol[1],_,M),Wt(i.bar,g,M),i.roll[0].position.set(1.65,m.y,m.z),i.roll[1].position.set(-1.65,m.y,m.z),Wt(i.lpost[0],c(3.45,s+.1,x.z),c(3.45,x.y,x.z)),Wt(i.lpost[1],c(-3.45,s+.1,x.z),c(-3.45,x.y,x.z)),Vn(i.k,i.cab,x.clone().lerp(g,.75)),ct(e,n,40),it(e,-60,n)}},tv={tempo:[2.2,.4,1.8,.4],kamera:[1.2,6.4,9.6,3,10.8],kapak:[.7,1.2],kur(e){let t=new N,n=Ge(e),i={g:t,z0:n};return i.pad=pi(6.2,.9,10.5),i.bar=V(.55,4.8,y.minder,0,0,0,"x"),i.post=R.map(()=>k(.5,1,.5,y.govde,0,0,0)),i.beam=k(7.6,.35,.6,y.govde,0,0,0),t.add(i.pad,i.bar,...i.post,i.beam),i},poz(e,t,n,i){let s=i.z0,[o,r]=di(e),a=Math.pow(at(t),1.2),l=v(4,74,a)*C,h=c(0,s+1.95,0),u=h.clone().add(c(0,Math.cos(l),Math.sin(l)).multiplyScalar(o));g0(e,l/C,u),e.don("spine01",v(0,-3,a)),e.don("spine03",v(0,2,a));for(let[f,m]of R)e.bacak(f,c(1.1*m,h.y,h.z-r*.999),c(0,-1,1),0),e.dunyaKoy("foot"+f,new bt().setFromAxisAngle(Pi,Math.PI));Y(e,v(0,4,a),v(0,-4,a));let d=at(Math.max(0,Math.min(1,(a-.55)/.4)));R.forEach(([f,m])=>{let x=nt(e,f),_=e.tasi("spine01",.9*m,4.7,2.6),g=c(2.3*m,s+.12,x.z+3.3),M=_.clone().lerp(g,d),b=c(m,0,.1*d),S=c(0,1-.9*d,.4+.6*d).normalize();e.tut(f,M,b,S,c(.7*m,.3,-1))}),e.yumruk(.1+.3*(1-d)),X(e,-l/C*.7),ct(e,n,-l/C*.3),it(e,-l/C*.5,n);let p=h.z-r*.999;i.pad.position.set(0,s+.45,h.z-3.8),i.bar.position.set(0,h.y+1,p+.15),i.beam.position.set(0,h.y+1+.9,p+.15),i.post[0].scale.y=i.post[1].scale.y=h.y+2-s,i.post[0].position.set(3.6,(h.y+2+s)/2,p+.15),i.post[1].position.set(-3.6,(h.y+2+s)/2,p+.15),i.beam.scale.set(.95,1,1)}},ev={tempo:[1.4,.5,1.6,.4],kamera:[1.1,7.8,9.6,.6,10.4],kapak:[1,1.1],kur(e){let t=new N,n=Ge(e),i={g:t,z0:n};return i.pad=pi(4.6,5,.9),i.col=Se(.36,y.govde),i.base=Se(.3,y.govde),i.plate=k(4.6,4.4,.5,y.govde,0,0,0),i.plate.add(k(4,3.8,.14,y.lastik,0,0,.3)),i.arm=[Se(.3,y.govde),Se(.3,y.govde)],i.gr=R.map(()=>Se(.17,y.celik)),i.fr=Se(.34,y.koyu),t.add(i.pad,i.col,i.base,i.plate,...i.arm,...i.gr,i.fr),i},poz(e,t,n,i){let s=i.z0,o=30;yt(e,o,.35,-1),e.don("spine03",-3),e.don("spine01",-3),e.bacak(".R",c(-1.1,mt(e),.1),c(-.1,0,1),-6*C);let[r,a]=di(e),l=e.dp("upperleg01.L"),h=v(-22,26,at(t)),u=v(.8,.99,at(t)),d=c(.03,-Math.cos(h*C),-Math.sin(h*C)),p=l.clone().addScaledVector(d,(r+a)*u),f=c(.05,.1,1);e.bacak(".L",p,f,0),e.dunyaKoy("foot.L",new bt().setFromAxisAngle(Pi,(78+h*.4)*C)),Y(e,0,-4);let m=e.tasi("spine01",0,2.8,1.9),x=e.tasi("spine01",0,6,1.9),_=c(0,-Math.sin(o*C),Math.cos(o*C));no(i.pad,m,x,_,.9);let g=i.pad.position.clone().addScaledVector(_,.45),M=g.z+2;Wt(i.col,g.clone().addScaledVector(_,-.4).add(c(0,-1.2,.4)),c(0,s+.1,M)),Wt(i.base,c(0,s+.15,-7),c(0,s+.15,M)),R.forEach(([S,L],z)=>{let I=g.clone().add(c(2.7*L,.1,.6));e.tut(S,I,c(0,-1,0),c(0,0,1),c(.5*L,-.6,-.3)),Wt(i.gr[z],I.clone().add(c(0,-.8,0)),I.clone().add(c(0,.8,0)))}),e.yumruk(1),X(e,-o*.7);let b=p.clone().add(c(0,-.6,-1));i.plate.position.copy(b),i.plate.rotation.x=-h*.012,i.fr.position.set(0,0,0),i.fr.visible=!1,Wt(i.arm[0],b.clone().add(c(-.4,-.6,-.4)),c(1.1,s+1,-7)),i.arm[1].visible=!1,io(e,n),it(e,-40,n)}},nv={ters_curl:Sx,spider_curl:wx,kickback:Tx,farmer:Ex,kb_swing:kx,sl_rdl:Rx,good_morning:Cx,bw_squat:zx,smith_squat:Lx,reverse_lunge:Px,step_up:Ix,close_grip:Dx,jm_press:Ux,cable_ters_curl:Fx,cable_preacher:Ox,cable_curl_ust:Bx,bayes_curl:Vx,cable_bilek:Gx,rope_push:Hx,pushdown_tek:Wx,cross_tri:qx,cable_kickback:Xx,kick_kablo:Yx,dip_m:Kx,tri_m:Jx,adductor:$x,hack_squat:Qx,leg_curl_yat:jx,nordic:tv,glute_m:ev},y0=nv;var Kn=c(1,0,0),pe=e=>e.j.zemin,iv=e=>c(0,e.h("upperleg01.L").y,e.h("upperleg01.L").z),We=(e,t,n,i=0,s=0,o=0,r=y.minder)=>je(new En(e,t,n,3,Math.min(e,t,n)*.4),r,i,s,o),we=(e,t=y.celik)=>V(e,1,t,0,0,0,"y"),Qo=()=>we(.05,y.kablo);function oe(e,t,n){let i=n.clone().sub(t),s=Math.max(i.length(),.001);e.scale.y=s,e.position.copy(t).add(n).multiplyScalar(.5),e.quaternion.setFromUnitVectors(c(0,1,0),i.multiplyScalar(1/s))}function $o(e,t,n,i,s){let o=n.clone().sub(t).normalize(),r=i.clone().addScaledVector(o,-i.dot(o)).normalize(),a=o.clone().cross(r);e.quaternion.setFromRotationMatrix(new Zt().makeBasis(a,o,r)),e.position.copy(t).add(n).multiplyScalar(.5).addScaledVector(r,s/2)}var Di=e=>[e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L")),e.h("lowerleg01.L").distanceTo(e.h("foot.L"))];function Ui(e,t,n){e.don("root",t);let i=e.h("root").clone().sub(iv(e)).applyAxisAngle(Kn,t*C);e.k.root.position.copy(n.clone().add(i))}var Ma=e=>[e.tasi("root",0,1.3,-1.85),e.tasi("spine01",0,5.4,-1)];function jo(e,t){e.don("kuyruk0",0,75,0);for(let n=1;n<5;n++)e.don("kuyruk"+n,0,8,6*Math.sin(t*1.1-n*.6))}var so=(e,t,n)=>e.tut(n>0?".L":".R",t,c(0,-1,0),c(0,0,1),c(.5*n,-.3,-1)),ba=(e,t,n,i,s,o=.5)=>e.add(k(o,s-i,o,y.govde,t,(i+s)/2,n),k(2.6,.3,.5,y.govde,t,i+.15,n)),_0=4.3;function x0(e,t,n,i){let s=n*C,o=c(0,-Math.sin(s),Math.cos(s)),r=c(0,Math.cos(s),Math.sin(s)),a=t.clone().addScaledVector(o,_0).addScaledVector(r,i);return Ui(e,-90+n,a),{H:a,dir:o,n:r}}var ls=(e,t,n,i=0)=>e.dunyaKoy("foot"+t,new bt().setFromEuler(new Je(n*C,i*C,0,"YXZ")));function sv(e,t,n,i,{nk:s=4,n:o=13,h:r=12.5,alt:a=!1}={}){let l=t+r;for(let p of[1,-1])e.add(k(.4,r,.5,y.govde,n+p*1.5,t+r/2,i),V(.07,r-1.2,y.celik,n+p*.6,t+r/2,i,"y"));e.add(k(3.4,.5,.7,y.govde,n,l,i),k(4,.4,2.8,y.govde,n,t+.2,i+.5),k(2.4,.5,1.4,y.govde,n,l+.5,i)),a?e.add(V(.5,.3,y.koyu,n,t+.75,i+1.45),k(.4,.4,1.3,y.govde,n,t+.6,i+.8)):e.add(V(.55,.3,y.koyu,n,l-.55,i+.55));let h=new N;for(let p=0;p<o;p++)(p<s?h:e).add(k(2.1,.36,1.1,p%2?y.koyu:y.lastik,n,t+.9+(o-1-p)*.4,i));let u=Qo();e.add(h,u);let d=t+.9+(o-1)*.4+.2;return{sk:h,kb:u,x:n,z:i,alt:a,p:a?c(n,t+.75,i+1.45):c(n,l-.55,i+.55),py:l-.55,base:t+.75,top:d,bot:t+.9+(o-s)*.4-.2,L0:null}}function Sa(e,t,n,i,s,o,r=15.5){let a=sv(e,t,n,i,{h:r});return a.p=c(n,s,i+o*.9),e.add(k(1.2,.8,.5,y.koyu,n,s,i+o*.9),V(.45,.3,y.celik,n,s,i+o*.9,"x")),a}function v0(e,t,n){oe(t,n,e.p);let i=n.distanceTo(e.p);e.L0??=i;let s=Math.abs(i-e.L0);e.sk.position.y=s,oe(e.kb,c(e.x,e.py,e.z),c(e.x,e.top+s,e.z))}var ov=()=>({c:[0,1].map(()=>we(.1,y.lastik)),j:V(.22,.5,y.koyu,0,0,0,"y"),kn:[0,1].map(()=>V(.3,.3,y.koyu,0,0,0,"y"))}),rv=(e,t)=>e.add(t.j,...t.c,...t.kn);function av(e,t,n){e.j.position.copy(t),n.forEach((i,s)=>{oe(e.c[s],t,i),e.kn[s].position.copy(i)})}function hh(e,t,n,i=19,s=9.2){for(let o of[1,-1])e.add(k(.5,i,.7,y.govde,s*o,t+i/2,n),V(.1,i-.6,y.celik,(s-.5)*o,t+i/2,n,"y"),k(.5,.35,5,y.govde,s*o,t+.18,n+.5));e.add(k(2*s,.5,.7,y.govde,0,t+i,n),k(.5,.5,5,y.govde,0,t+.2,n+.5))}function uh(e=9.2,t=0){let n=new N;if(n.add(V(.13,2*e,y.celik,0,0,0)),t)for(let i of[1,-1])n.add(k(.5,.5,-t,y.govde,(e-.7)*i,0,t/2));for(let i of[1,-1])n.add(k(1.1,2,1.4,y.koyu,(e-.7)*i,0,0),V(.2,1.2,y.celik,(e-1.8)*i,0,0));return n}function M0(e,t,n){let i=v(21,-3,at(t)),s=e.kiz?.85:.8,o=c(0,n.top,-5.8),r=x0(e,o,i,s);e.don("spine03",3);let a=-5.8+_0+4.3;for(let[l,h]of R)e.bacak(l,c((e.kiz?1.5:1.8)*h,mt(e),a),c(.15*h,1,.1),8*h*C);return Y(e,-4,-10),X(e,v(10,18,t)),ct(e,0,20),e.kiz&&e.don("sac0",-70,0,25),r}function b0(e,t,n){e.add(k(2.1,.55,4.4,y.minder,0,n-.28,-7.5),k(.5,.3,3.6,y.govde,0,n-.7,-7.5));for(let i of[-5.9,-9.1])ba(e,0,i,t,n-.7)}var cv={tempo:[1.3,.5,1.5,.3],kamera:[1,4.6,6.4,-2.4,9.8],kapak:[1,1],kur(e){let t=new N,n=pe(e),i=n+3.9;b0(t,n,i);let s=new N;s.add(V(.62,3,y.minder,0,0,0),V(.15,8.2,y.celik,0,0,0)),t.add(s);let o=c(0,n+2.4,-12),r=R.map(()=>we(.28,y.govde)),a=R.map(([,l])=>{let h=new N;return h.add(V(.2,1.6,y.celik,.6*l,0,0),Qt(2.1,.55,y.mavi,.3*l),Qt(1.6,.4,y.lastik,.8*l)),h});t.add(...r,...a);for(let l of[1,-1])ba(t,4.1*l,o.z,n,o.y),t.add(V(.5,.5,y.koyu,4.1*l,o.y,o.z));return{g:t,pad:s,top:i,z0:n,piv:o,kol:r,pl:a}},poz(e,t,n,i){let{H:s,dir:o,n:r}=M0(e,t,i),a=s.clone().addScaledVector(r,1.55).addScaledVector(o,.1);i.pad.position.copy(a);for(let[l,h]of R)e.tut(l,a.clone().add(c((e.kiz?2.6:3)*h,0,0)),c(h,0,0),c(0,1,.1),c(.5*h,-.5,1));e.yumruk(1),R.forEach(([l,h],u)=>{let d=c(4.1*h,a.y,a.z),p=c(4.1*h,i.piv.y,i.piv.z);oe(i.kol[u],p,d),i.pl[u].position.copy(d).lerp(p,.82)})}},lv={tempo:[1.3,.5,1.5,.3],kamera:[.45,4.6,6.4,-1.8,10.4],kapak:[1,1],kur(e){let t=new N,n=pe(e),i=n+3.9;b0(t,n,i),hh(t,n,-1.4,14,10.4);let s=uh(10.4);return s.add(V(.62,3.2,y.koyu,0,0,0)),t.add(s),{g:t,bar:s,top:i,z0:n}},poz(e,t,n,i){let{H:s,dir:o,n:r}=M0(e,t,i),a=s.clone().addScaledVector(r,1.55).addScaledVector(o,.1);a.z=-1.4,i.bar.position.copy(a);for(let[l,h]of R)e.tut(l,a.clone().add(c((e.kiz?2.6:3)*h,0,0)),c(h,0,0),c(0,1,.1),c(.5*h,-.5,1));e.yumruk(1)}},wa=(e,t,n,i)=>yt(e,t,e.h("upperleg01.L").y-n,i-e.h("upperleg01.L").z);function hv(e,t,n,i,s){let o=e.h("foot"+t).clone().sub(e.h("toe1-1"+t)),r=new bt().setFromAxisAngle(c(0,1,0),8*C*n).multiply(new bt().setFromAxisAngle(Kn,i));return[s.clone().add(o.applyQuaternion(r)),r]}function S0(e,t,n,i,s){let o=pe(e),r=v(-14,32,at(t))*C,a=R.map(([l,h])=>{let u=e.h("toe1-1"+l),[d,p]=hv(e,l,h,r,c(i*h,n+(u.y-o),u.z));return[l,h,d,p]});yt(e,1,.3-(a[0][2].y-mt(e)),a[0][2].z-e.h("foot.L").z),s&&(e.k.root.position.x+=i-1.1),e.don("spine02",-1);for(let[l,h,u,d]of a)s&&h<0||(e.bacak(l,u,c(.1*h,0,1),0),e.dunyaKoy("foot"+l,d),e.don("toe1-1"+l,-r/C));return Y(e,-4,-2),r}var uv={tempo:[1,.5,1.5,.4],kamera:[.9,8.2,9.8],kapak:[1,1.2],kur(e){let t=new N,n=pe(e),i=n+1,s=e.h("toe1-1.L").z;return t.add(k(4.6,1,4.2,y.minder,2.1,i-.5,s+1.1),k(4.8,.12,4.4,y.koyu,2.1,i+.01,s+1.1)),t.add(k(.5,15,.5,y.govde,-4.2,n+7.5,1.6),k(3,.35,3,y.govde,-4.2,n+.18,1.6)),{g:t,top:i,z0:n}},poz(e,t,n,i){S0(e,t,i.top,2.1,!0);let o=e.dp("upperleg01.R");e.bacak(".R",o.clone().add(c(0,-5.9,-4.4)),c(0,0,1),0),ls(e,".R",55);let r=nt(e,".R");e.tut(".R",c(-4.2,r.y-3.3,1.6),c(0,1,0),c(-.3,0,1),c(-.5,-.4,-1));let a=wt(e)*.985+.5,l=nt(e,".L");e.tut(".L",l.clone().add(c(.5,-a,.15)),c(0,0,-1),c(0,-1,0),c(.6,0,-1)),e.yumruk(1),X(e,0),ct(e,n),it(e,0,n)}},dv={tempo:[1,.5,1.5,.4],kamera:[.55,8.4,9.8,.4,10.4],kapak:[1,1.2],kur(e){let t=new N,n=pe(e),i=n+.95,s=e.h("toe1-1.L").z;t.add(k(8,.95,4.2,y.minder,0,i-.475,s+1.1),k(8.2,.12,4.4,y.koyu,0,i+.01,s+1.1)),hh(t,n,-4.2,19.5,10.4);let o=uh(10.4,-3.3);return t.add(o),{g:t,bar:o,top:i,z0:n}},poz(e,t,n,i){S0(e,t,i.top,e.kiz?1.6:1.9,!1),e.don("spine02",-1);let s=e.tasi("spine01",0,e.kiz?6.35:6.3,e.kiz?-.92:-.98);for(let[o,r]of R)e.tut(o,s.clone().add(c((e.kiz?2.75:3.5)*r,0,0)),c(r,0,0),c(.12*r,.9,-.42),c(.35*r,-1,-.75));e.yumruk(1),i.bar.position.set(0,s.y,-.9),X(e,0),ct(e,n),it(e,0,n)}},pv={tempo:[1.2,.5,1.5,.4],kamera:[1,7.4,8.6,1.2,9.4],kapak:[1,1],kur(e){let t=new N,n=pe(e),i=n+5.9,s=n+1.3;t.add(k(.8,.4,14,y.govde,0,n+.2,.5),k(5.4,.4,.8,y.govde,0,n+.2,-3.6),k(8,s-n,3.2,y.minder,0,(s+n)/2,4.1),k(8.2,.12,3.3,y.lastik,0,s+.06,4.1));let o=We(6.2,10.4,.8),r=We(5.6,.7,4.4),a=We(5.2,1.1,2.6),l=R.map(()=>we(.28,y.govde)),h=R.map(()=>we(.26,y.govde)),u=R.map(([,f])=>{let m=new N;return m.add(V(.2,1.6,y.celik,.6*f,0,0),Qt(1.9,.5,y.mavi,.3*f),Qt(1.45,.38,y.lastik,.75*f)),m}),d=[0,1,2].map(()=>we(.3,y.govde));t.add(o,r,a,...l,...h,...u,...d);let p=c(3.6,i+2.4,-4.8);for(let f of[1,-1])t.add(k(.5,p.y-n,.5,y.govde,3.6*f,(p.y+n)/2,p.z),k(.5,.35,4,y.govde,3.6*f,n+.18,p.z+1),V(.45,.5,y.koyu,3.6*f,p.y,p.z));return{g:t,sirt:o,koltuk:r,pad:a,kol:l,kis:h,pl:u,st:d,hy:i,Yp:s,z0:n,piv:p}},poz(e,t,n,i){let[s,o]=Di(e),r=v(-20,38,at(t))*C,l=e.h("toe1-1.L").clone().sub(e.h("foot.L")).clone().applyAxisAngle(Kn,r),h=4.4,u=i.Yp+(e.kiz?.5:.56)-l.y,d=h-l.z,p=u+Math.sqrt(o*o-.65*.65),f=d-Math.sqrt(s*s-(p-i.hy)**2);wa(e,0,i.hy,f),e.don("spine03",2);for(let[S,L]of R)e.bacak(S,c(1.75*L,u,d),c(.05*L,1,.3),0),e.dunyaKoy(`foot${S}`,new bt().setFromAxisAngle(c(0,1,0),6*C*L).premultiply(new bt().setFromAxisAngle(Kn,r))),e.don("toe1-1"+S,-r/C*.9);Y(e,0,-4);let[m,x]=Ma(e),_=x.clone().sub(m).normalize();$o(i.sirt,m.clone().addScaledVector(_,-.6),x.clone().addScaledVector(_,2.6),c(0,-1,-1.3),.8),i.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25);let g=i.hy-(e.kiz?1.15:.9);i.koltuk.position.set(0,g-.35,f+.8),oe(i.st[0],c(0,g-.8,f+.8),c(0,i.z0+.1,f+.8)),oe(i.st[1],m.clone().add(c(0,-.5,0)),c(0,i.z0+.1,m.z-1));let M=d-1.4,b=p+.35+.6;i.pad.position.set(0,b,M),R.forEach(([S,L])=>e.tut(S,c(2.25*L,b+.85,M+.1),c(L,0,0),c(0,-.45,1).normalize(),c(.8*L,-.3,-1))),e.yumruk(.8),R.forEach(([S,L],z)=>{let I=c(3.6*L,b,M);oe(i.kis[z],c(2.5*L,b,M),I),oe(i.kol[z],i.piv.clone().setX(3.6*L),I),i.pl[z].position.copy(I).lerp(i.piv.clone().setX(3.6*L),.55)}),X(e,0),jo(e,n),it(e,40,n),i.st[2].visible=!1}},fi=c(0,Math.SQRT1_2,Math.SQRT1_2),lh=c(0,Math.SQRT1_2,-Math.SQRT1_2),fv={tempo:[1.2,.5,1.6,.4],kamera:[1,8,11.4,1.4,11.5],kapak:[1,1.15],kur(e){let t=new N,n=pe(e),[i,s]=Di(e),o=n+3.4,r=e.kiz?2.1:2.3,a=r-1.1,l=Math.sqrt((.985*(i+s))**2-a*a),h=c(0,o,0).addScaledVector(fi,l+.6).addScaledVector(lh,-2.8);for(let m of[1,-1]){let x=we(.34,y.govde);oe(x,h.clone().addScaledVector(fi,-9).add(c(3.45*m,0,0)),h.clone().addScaledVector(fi,7).add(c(3.45*m,0,0))),t.add(x);for(let _ of[-6,0,6]){let g=h.clone().addScaledVector(fi,_).add(c(3.45*m,0,0)),M=we(.2,y.koyu);oe(M,g,c(g.x,n+.1,g.z)),t.add(M)}}for(let m of[-6,0,6])t.add(k(8,.3,.5,y.koyu,0,n+.15,h.z+m*Math.SQRT1_2));let u=new N;u.add(We(7,7,.5,0,0,.25,y.govde),We(5.6,5.6,.14,0,0,-.04,y.lastik));for(let m of[1,-1])u.add(k(.9,.9,3.4,y.koyu,3.45*m,-3.3,1.6),V(.22,2.4,y.celik,4.4*m,-1.4,3.3,"x")),u.add(Qt(2.25,.62,y.mavi,4.7*m).translateY(-1.4).translateZ(3.3),Qt(1.75,.42,y.lastik,5.35*m).translateY(-1.4).translateZ(3.3));t.add(u);let d=We(6.2,10.4,.8),p=We(5.6,.7,4.8),f=[0,1,2,3].map(()=>we(.28,y.govde));return t.add(d,p,...f),{g:t,sl:u,sirt:d,koltuk:p,st:f,hy:o,bx:r,s1:l,z0:n}},poz(e,t,n,i){let o=i.hy;Ui(e,-40,c(0,o,0)),e.don("spine03",4),e.don("spine01",3);let r=v(4,48,at(t))*C,a=null;for(let[m,x]of R){let _=c(i.bx*x,o+fi.y*i.s1,fi.z*i.s1);e.bacak(m,_,c(.28*x,.7,-.7),0);let g=new bt().setFromAxisAngle(fi,9*x*C).multiply(new bt().setFromAxisAngle(Kn,-135*C+r));e.dunyaKoy("foot"+m,g);let M=e.h("toe1-1"+m).clone().sub(e.h("foot"+m));a=_.clone().add(M.applyQuaternion(g))}Y(e,0,-6);let[l,h]=Ma(e),u=h.clone().sub(l).normalize(),d=l.clone().addScaledVector(u,-.6),p=h.clone().addScaledVector(u,2.6);$o(i.sirt,d,p,c(0,-1,-1.3),.8),i.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25),i.koltuk.position.set(0,o-.72,.9);let f=c(0,a.y,a.z).addScaledVector(fi,.12).addScaledVector(lh,2.3);i.sl.position.copy(f),i.sl.quaternion.setFromRotationMatrix(new Zt().makeBasis(Kn,lh,fi)),R.forEach(([m,x],_)=>{let g=c(3*x,o+.8,.4);so(e,g,x),oe(i.st[_],c(g.x,o-1.2,g.z),c(g.x,o+1.5,g.z))}),e.yumruk(1),X(e,40*.9),jo(e,n),it(e,40,n),oe(i.st[2],d.clone().addScaledVector(c(0,-1,0),.4),c(0,i.z0+.1,d.z-1.2)),oe(i.st[3],p.clone().addScaledVector(c(0,-1,0),1),c(0,i.z0+.1,p.z-3.4))}};function mv(e,t=0,n=0,i=c(0,pe(e),-4.6)){let{H:s}=x0(e,i,n,e.kiz?.85:.8);return e.don("spine03",3),e.don("spine01",e.kiz?12:4),t&&(e.don("spine04",t*.12),e.don("spine03",t*.2),e.don("spine02",t*.4),e.don("spine01",t*.28)),e.don("kuyruk0",-60,-70,0),e.kiz&&e.don("sac0",-70,0,25),Y(e,-4,-8),s}var gv={tempo:[1.2,2.2,1.2,.5],kamera:[.9,4.2,6,-.4,9.6],kapak:[.7,.9],kur:()=>({g:new N}),poz(e,t,n,i){let s=pe(e),o=at(t),r=t>.95?Math.sin(n*9)*.35:0,a=mv(e,v(18,36,o)+r),l=(e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L"))+e.h("lowerleg01.L").distanceTo(e.h("foot.L")))*.985,h=v(38,20,o)*C;for(let[d,p]of R){let f=c(1.1*p,a.y,a.z);e.bacak(d,f.clone().add(c(-.7*p,Math.sin(h)*l,Math.cos(h)*l)),c(0,Math.cos(h),-Math.sin(h)-.01),0),ls(e,d,-(90+h/C)+40,0)}let u=wt(e)*.985+.85;for(let[d,p]of R){let f=nt(e,d),m=v(24,14,o)*C,x=c(-.05*p,Math.sin(m),-Math.cos(m)).normalize();e.tut(d,f.clone().addScaledVector(x,u),c(0,0,1),x,c(.5*p,.1,.3))}e.yumruk(.5),X(e,v(20,30,o))}},yv={tempo:[.9,.2,.9,.2],kamera:[.9,4.6,6.4,1.6,9.2],kapak:[.5,1.1],kur:()=>({g:new N}),poz(e,t,n,i){let s=pe(e),o=v(-1,1,at(t)),[r,a]=Di(e),l=c(0,s+(e.kiz?1.45:1.35),0);Ui(e,-36,l),e.don("spine03",4),e.don("spine01",6);for(let[f,m]of[["spine04",10],["spine03",16],["spine02",16],["spine01",14]])e.don(f,0,o*m);Y(e,-3,-2);for(let[f,m]of R){let _=e.dp("upperleg01"+f).add(c(.15*m,Math.sin(48*C)*r,Math.cos(48*C)*r)).clone().add(c(0,-Math.sin(28*C)*a,Math.cos(28*C)*a*.999));e.bacak(f,_,c(.1*m,1,.2),0),ls(e,f,30)}let h=e.dq("spine01"),u=e.tasi("spine01",0,4.6,e.kiz?3.3:3.5),d=c(1,0,0).applyQuaternion(h),p=c(0,0,1).applyQuaternion(h);for(let[f,m]of R)e.tut(f,u.clone().addScaledVector(d,.45*m),c(0,1,0).applyQuaternion(h),p.clone().addScaledVector(d,-.7*m),c(.5*m,-.7,.2).applyQuaternion(h));e.yumruk(.7),X(e,28),e.don("kuyruk0",-50,0,0),e.kiz&&e.don("sac0",-50,0,20)}},_v={tempo:[1.8,.5,1.6,.4],kamera:[1.2,4.6,6.2,1.6,11.4],kapak:[.5,1.2],kur(e){let t=new N,n=pe(e);t.add(We(5.4,.3,4.4,0,n+.15,-4.6,y.minder));let i=new N;return i.add(V(1,.9,y.koyu,0,0,0),V(.55,1,y.celik,0,0,0),V(.13,4.2,y.celik,0,0,0),V(.2,1.1,y.lastik,1.75,0,0),V(.2,1.1,y.lastik,-1.75,0,0)),t.add(i),{g:t,w:i,z0:n}},poz(e,t,n,i){let s=pe(e),[o,r]=Di(e),a=at(t),l=c(0,s+.85,-4.6),h=v(20,62,a)*C,u=l.clone().add(c(0,Math.cos(h)*o,Math.sin(h)*o)),d=h/C+v(50,14,a);Ui(e,d,u),e.don("spine03",v(-2,-4,t)),e.don("spine02",v(-1,0,t));for(let[_,g]of R)e.bacak(_,c(1*g,l.y,l.z-r*.999),c(0,-1,.5),0),ls(e,_,180);Y(e,v(0,4,t),v(4,10,t));let p=wt(e)*.985+.75,f=nt(e,".L"),m=Math.min(f.y-(s+1),p*.97),x=c(0,s+1,f.z+Math.sqrt(Math.max(.5,p*p-m*m-1.2)));for(let[_,g]of R)e.tut(_,c(1.75*g,x.y,x.z),c(g,0,0),c(0,-.5,1),c(.5*g,1,-.5));e.yumruk(1),i.w.position.copy(x),i.w.rotation.x=-x.z/1,X(e,-d*.5),ct(e,n,-d*.3),it(e,-d*.3,n)}},xv={tempo:[1.5,.3,1.6,.4],kamera:[1,7,7.8,1,9.6],kapak:[1,1],kur(e){let t=new N,n=pe(e),i=25*C,s=c(0,Math.sin(i),Math.cos(i)),o=c(0,Math.cos(i),-Math.sin(i)),r=c(0,n+5.4,0),a=We(2.3,.7,12.8);a.position.copy(r).addScaledVector(s,-2.9).addScaledVector(o,-.35),a.quaternion.setFromRotationMatrix(new Zt().makeBasis(Kn,o,s)),t.add(a);let l=c(0,0,0),h=[0,1,2].map(()=>we(.3,y.govde));t.add(...h),oe(h[0],r.clone().addScaledVector(s,2.4).addScaledVector(o,-.9),c(0,n+.1,3.6)),oe(h[1],r.clone().addScaledVector(s,-6.2).addScaledVector(o,-.9),c(0,n+.1,-5.6)),t.add(k(4.4,.3,.5,y.govde,0,n+.15,3.6),k(4.4,.3,.5,y.govde,0,n+.15,-5.6),k(5.6,.3,.5,y.govde,0,n+.15,9.4));let u=9.2,d=r.y+u*Math.tan(i)+.4;t.add(k(.5,d-n-.1,.5,y.govde,3,(d+n)/2,u),k(.5,d-n-.1,.5,y.govde,-3,(d+n)/2,u));let p=V(.55,5.4,y.minder,0,0,0),f=V(.55,5.4,y.minder,0,0,0);return t.add(p,f),{g:t,Cb:r,ub:s,nb:o,dl:i,z0:n,r1:p,r2:f,fz:u}},poz(e,t,n,i){let s=at(t),o=e.kiz?.6:.55,r=i.Cb.clone().addScaledVector(i.nb,o).addScaledVector(i.ub,.2),a=v(-(90+i.dl/C),8,s),l=v(0,26,at(Math.min(1,t*1.5)));Ui(e,a,r),e.don("spine04",l*.12),e.don("spine03",l*.2+3),e.don("spine02",l*.4),e.don("spine01",l*.28),Y(e,-2,-6);let h=c(0,Math.sin(i.dl+.2),Math.cos(i.dl+.2)),u=null;for(let[p,f]of R)u=r.clone().addScaledVector(h,7),u.x=1.3*f,e.bacak(p,u,c(.1*f,1,.1),0),ls(e,p,-i.dl/C-10);i.r1.position.set(0,u.y+1.15,u.z-.1),i.r2.position.set(0,u.y+.6,u.z+1.7);let d=e.dq("head");for(let[p,f]of R){let m=e.tasi("head",1.45*f,8,0);e.tut(p,m,c(0,1,0).applyQuaternion(d),c(-.35*f,.25,-1).applyQuaternion(d),c(f*1,.1,.2))}e.yumruk(.15),X(e,l*.5),e.don("kuyruk0",-50,-70,0)}};function vv(e,t,n){let i=new N,s=pe(e),o=n+4.2,r=-6.2;i.add(V(.15,2*o+1,y.celik,0,t,0));for(let a of[1,-1]){i.add(k(.5,t-s+.5,.5,y.govde,a*o,(t+s)/2-.25,r),k(.5,.35,5,y.govde,a*o,s+.18,r+1.2),k(.45,.45,-r+.5,y.govde,a*o,t-.1,r/2));let l=k(.3,.3,7,y.govde,a*o,s+(t-s)*.5,r+2.2);l.rotation.x=-.6,i.add(l)}return i}function Mv(e,t,n){let[i,s]=Di(e);for(let[o,r]of R){let a=e.dp("upperleg01"+o),l=a.clone().add(c(0,-Math.cos(t*C),Math.sin(t*C)).multiplyScalar(i)),h=l.clone().add(c(0,-Math.cos(n*C),Math.sin(n*C)).multiplyScalar(s*.999));h.x=a.x;let u=a.clone().add(h).multiplyScalar(.5);e.bacak(o,h,l.clone().sub(u).add(c(0,0,.05)),6*r*C),e.dunyaKoy("foot"+o,new bt().setFromAxisAngle(Kn,40*C))}}var bv={tempo:[1.3,.4,1.5,.4],kamera:[.6,11.2,11.8],kapak:[1,.6],kur(e){let t=pe(e)+21;return{g:vv(e,t,e.kiz?2.2:2.8),bar_y:t}},poz(e,t,n,i){let s=e.kiz?2.2:2.8,o=wt(e)*.99+.95,r=at(t);yt(e,v(-2,14,r),0,0),e.don("spine02",v(0,10,r)),e.don("spine01",v(0,6,r)),Y(e,6,0);let a=nt(e,".L");e.k.root.position.add(c(0,i.bar_y-o-a.y,v(0,-.5,r)-a.z)),Mv(e,v(-5,108,r),v(-9,-24,r));for(let[l,h]of R)e.tut(l,c(s*h,i.bar_y,0),c(h,0,0),c(0,1,-.2),c(.3*h,-1,.1));e.yumruk(1),X(e,v(0,-10,r)),ct(e,n,20),it(e,v(0,8,r),n)}};function Ta(e,t,n,i,s=0,o=15.5){let r=new N;r.position.set(n,0,s),r.rotation.y=n>0?-Math.PI/2:Math.PI/2,r.updateMatrix(),e.add(r);let a=Sa(r,t,0,0,i,1,o),l=Qo();return r.add(l),a.tw=r,a.cab=l,a.inv=r.matrix.clone().invert(),a}var Ea=(e,t)=>v0(e,e.cab,t.clone().applyMatrix4(e.inv)),dh=(e,t,n)=>v0(e,t,n);function Sv(e,t,n){let i=nt(e,".L"),o=t.clone().sub(i).normalize().clone();for(let[r,a]of R)e.tut(r,t.clone().addScaledVector(n,.55*a),n.clone().multiplyScalar(a),o,c(.6*a,-.4,-.6))}var wv=(e=2.6)=>{let t=new N;return t.add(V(.13,e,y.celik,0,0,0),V(.18,e*.55,y.lastik,0,0,0),k(.3,.3,.3,y.celik,e/2+.2,0,0)),t};function Tv(e,t,n){let i=e.dq("head");e.tut(t,e.tasi("head",1.45*n,8,0),c(0,1,0).applyQuaternion(i),c(-.35*n,.25,-1).applyQuaternion(i),c(n*1,.1,.2))}var Ev=(e,t,n,i)=>e.add(k(.5,15,.5,y.govde,n,t+7.5,i),k(3,.35,3,y.govde,n,t+.18,i)),Av={tempo:[1.9,.25,1.2,.5],kamera:[1.15,8.8,9.4,-1.6,11.4],kapak:[1,1.15],kur(e){let t=new N,n=pe(e),i=Sa(t,n,0,-9.6,n+1.3,1),s=ov();rv(t,s);let o=Qo();return t.add(o),{g:t,k:i,r:s,cab:o,z0:n}},poz(e,t,n,i){let s=v(2,e.kiz?66:62,t);Vs(e,s,t);let o=nt(e,".L"),r=e.dp("upperleg01.L"),a=wt(e)*.985+.9,l=[];for(let[u,d]of R){let p=c(.6*d,r.y-v(.9,2.2,t),r.z+v(1.7,-.6,t)),f=p.clone().sub(o.clone().setX(o.x*d));f.length()>a&&p.copy(o.clone().setX(o.x*d)).addScaledVector(f.normalize(),a),e.tut(u,p,c(d,0,0),c(0,-1,.1),c(.6*d,.1,-1)),l.push(p)}e.yumruk(1),X(e,-s*.4);let h=l[0].clone().add(l[1]).multiplyScalar(.5).add(c(0,-.2,-1.1));av(i.r,h,l),dh(i.k,i.cab,h),ct(e,n,-s*.5),it(e,-s*.75,n)}},kv={tempo:[1.9,.25,1.2,.5],kamera:[1.15,8.8,9.4,2.2,11.8],kapak:[1,1.15],kur(e){let t=new N,n=pe(e),i=Sa(t,n,0,10.4,n+1.3,-1),s=new N;s.add(V(.13,5.4,y.celik,0,0,0),V(.19,1.3,y.lastik,1.5,0,0),V(.19,1.3,y.lastik,-1.5,0,0)),t.add(s);let o=Qo();return t.add(o),{g:t,k:i,bar:s,cab:o,z0:n}},poz(e,t,n,i){let s=v(2,e.kiz?72:68,t);Vs(e,s,t);let o=nt(e,".L"),r=e.kiz?1.7:2.1,a=wt(e)*.985+.95,l=Ue(e,o.y-Math.sqrt(Math.max(1,a*a-(r-o.x)**2)),o,.95),h=o.y-Math.sqrt(Math.max(1,a*a-(r-o.x)**2-(l-o.z)**2));for(let[u,d]of R)e.tut(u,c(r*d,h,l),c(d,0,0),c(0,-1,0),c(.6*d,.1,-1));e.yumruk(1),i.bar.position.set(0,h,l),X(e,-s*.4),dh(i.k,i.cab,c(0,h,l+.2)),ct(e,n,-s*.5),it(e,-s*.75,n)}},Rv={tempo:[1.9,.25,1.2,.55],kamera:[.75,8.6,8.8,1.8,10.8],kapak:[1,.75],kur(e){let t=new N,n=pe(e),i=Sa(t,n,0,10.6,n+1.3,-1),s=me(1.15);s.rotation.z=Math.PI/2;let o=new N;o.add(s),t.add(o);let r=Qo();return t.add(r),{g:t,k:i,ds:o,cab:r,z0:n}},poz(e,t,n,i){let s=v(2,27,at(t)),o=e.h("upperleg01.L").y-mt(e);yt(e,s,v(.22,o-3.4,t),0),e.don("spine02",v(-1,-3,t));let r=e.tasi("spine01",0,4.6,0);e.k.root.position.z+=.55-r.z+v(0,-.5,t);for(let[l,h]of R)e.bacak(l,c((e.kiz?1.95:2.15)*h,mt(e),-.1),c(v(.25,.5,t)*h,0,1),17*h*C);Y(e,0,3);let a=e.tasi("spine01",0,4.75,e.kiz?2.35:2.5);for(let[l,h]of R)e.tut(l,a.clone().add(c(.62*h,.5,0)),c(.25*h,.1,1),c(.12*h,1,.15),c(.25*h,-1,.1));e.yumruk(.55),X(e,-s*.7),i.ds.position.copy(a),i.ds.rotation.x=s*.4*C,dh(i.k,i.cab,a.clone().add(c(0,-.4,.8))),ct(e,n,-s*.35),it(e,-s*.4,n)}};function w0(e){return{tempo:[1.3,.4,1.5,.4],kamera:[.5,7.4,9,0,13.4],kapak:[1,.5],kur(t){let n=new N,i=pe(t),s=Ta(n,i,e?12:-12,i+1.3,5);Ev(n,i,-4.4,1);let o=V(.7,.9,y.minder,0,0,0,"y");return n.add(o),{g:n,k:s,cuff:o,z0:i}},poz(t,n,i,s){let o=at(n),r=(e?v(32,-14,o):v(3,34,o))*C,a=(t.h("upperleg01.L").distanceTo(t.h("lowerleg01.L"))+t.h("lowerleg01.L").distanceTo(t.h("foot.L")))*.985;yt(t,0,.1,0),t.k.root.position.x-=(e?.25:.55)*(e?1-n:n),t.don("spine02",0,0,e?0:-1.5*n);let h=t.dp("upperleg01.L").clone().add(c(Math.sin(r)*a,-Math.cos(r)*a,e?v(.3,1,Math.min(1,n*1.6)):0));t.bacak(".L",h,c(.1,0,1),0),t.dunyaKoy("foot.L",new bt().setFromAxisAngle(c(0,0,1),-r).premultiply(new bt)),t.bacak(".R",c(-1.5,mt(t),0),c(-.1,0,1),-6*C),Y(t,-3,-2);let u=nt(t,".R");t.tut(".R",c(-4.4,u.y-3.2,1),c(0,1,0),c(-.3,0,1),c(-.5,-.4,-1));let d=nt(t,".L");t.tut(".L",d.clone().add(c(1.5,-wt(t)*.8,.5)),c(0,0,-1),c(.5,-1,0),c(.6,0,-1)),t.yumruk(.5),X(t,0),ct(t,i),it(t,0,i);let p=t.dp("foot.L"),f=p.clone().sub(t.dp("lowerleg01.L")).normalize();s.cuff.position.copy(p).addScaledVector(f,-.35),s.cuff.quaternion.setFromUnitVectors(c(0,1,0),f),Ea(s.k,p.clone().addScaledVector(f,-.35))}}}var Cv=w0(!1),zv=w0(!0);function T0(e,t){return{tempo:[1.3,.3,1.5,.4],kamera:[.4,7,8.6,0,12.6],kapak:[1,.4],kur(n){let i=new N,s=pe(n),o=Ta(i,s,-11,s+e,.6),r=wv();return i.add(r),{g:i,k:o,h:r,z0:s}},poz(n,i,s,o){let r=at(i),a=v(-36,36,r),l=t?v(4,26,r):v(26,2,r);yt(n,l*.5,v(t?.25:.9,t?.9:.25,r),0),n.k.root.position.x+=v(-.3,.3,r),ke(n,2.1,14,0),n.don("spine04",l*.12,a*.1),n.don("spine03",l*.2,a*.25),n.don("spine02",l*.3,a*.35),n.don("spine01",l*.2,a*.3),Y(n,0,2);let h=nt(n,".L"),u=nt(n,".R"),d=h.clone().add(u).multiplyScalar(.5),p=wt(n)*.95+.6,f=c(t?-4:-3.6,d.y+(t?2:-4.4),d.z+(t?3.4:1.6)),m=c(t?3.6:4,d.y+(t?-4.6:2),d.z+(t?1.4:3.4)),x=f.clone().lerp(m,r),_=x.clone().sub(d);_.length()>p&&x.copy(d).addScaledVector(_.normalize(),p);let M=x.clone().sub(d).normalize().clone().cross(c(0,0,1)).normalize();M.x<0&&M.negate(),Sv(n,x,M),n.yumruk(1),o.h.position.copy(x),o.h.quaternion.setFromUnitVectors(c(1,0,0),M),X(n,-4),ct(n,s,10),it(n,0,s),Ea(o.k,x.clone().addScaledVector(M,-1.5))}}}var Lv=T0(15,!0),Pv=T0(1.3,!1),Iv={tempo:[1.3,.8,1.3,.4],kamera:[1,6.6,8.2,1.4,12.6],kapak:[1,1],kur(e){let t=new N,n=pe(e),i=Ta(t,n,-11,4.4,.4),s=new N;return s.add(V(.13,2.2,y.celik,0,0,0),V(.18,1.2,y.lastik,0,0,0)),t.add(s),{g:t,k:i,h:s,z0:n}},poz(e,t,n,i){let s=at(t);yt(e,3,.45,0),ke(e,1.9,14,0),e.don("spine02",-1),Y(e,0,v(-2,6,s));let o=nt(e,".L"),r=wt(e)*.985+.7,a=c(0,4.5,0),l=e.tasi("spine01",0,4.5,2.4),h=c(0,l.y,l.z+(r-2.4)*s*.98+0);h.z=v(l.z,o.z+r*.96,s),h.y=v(l.y,o.y-.9,s);for(let[u,d]of R)e.tut(u,h.clone().add(c(.5*d,0,0)),c(d,0,0),c(0,.15,1),c(.4*d,-1,-.2));e.yumruk(1),i.h.position.copy(h),i.h.rotation.set(0,0,Math.PI/2),X(e,0),ct(e,n,5),it(e,0,n),Ea(i.k,h.clone().add(c(-.6,0,0)))}};function E0(e){let t=e?-1:1,n=t>0?".L":".R";return{tempo:[1.5,.3,1.6,.4],kamera:[.2,8.4,9.2,0,e?13.6:9.2],kapak:[1,.2],kur(i){let s=new N,o=pe(i),r={g:s,z0:o};return e?(r.k=Ta(s,o,12*t,o+1.3,0),r.h=new N,r.h.add(V(.13,1.7,y.celik,0,0,0,"z"),V(.18,1,y.lastik,0,0,0,"z")),s.add(r.h)):(r.db=me(.9),s.add(r.db)),r},poz(i,s,o,r){let a=at(s);yt(i,0,.1,0),ke(i,i.kiz?1.5:1.85,10,0);let l=-t*v(2,36,a);i.don("spine04",0,0,l*.15),i.don("spine03",0,0,l*.25),i.don("spine02",0,0,l*.3),i.don("spine01",0,0,l*.3),i.k.root.position.x-=t*v(0,.5,a),Y(i,-3,-2);let h=wt(i)*.985+.7,u=nt(i,n);i.tut(n,u.clone().add(c(.35*t,-h,.1)),c(0,0,-1),c(0,-1,0),c(.6*t,0,-1)),Tv(i,t>0?".R":".L",-t),i.yumruk(1),i.yumruk(.15,t>0?".R":".L");let d=i.dp("wrist"+n,i.el(n).g.clone());r.db?(r.db.position.copy(d),r.db.quaternion.setFromUnitVectors(c(1,0,0),c(0,0,-1))):(r.h.position.copy(d),Ea(r.k,d.clone().add(c(.9*t,-.1,0)))),X(i,0),ct(i,o),it(i,0,o)}}}var Dv=E0(!0),Uv=E0(!1);function Nv(e,t,n,i){yt(e,n,i,0),e.don("spine02",v(-1,-3,t));let s=e.tasi("spine01",0,4.6,0);e.k.root.position.z+=.55-s.z+v(0,-.5,t)}var Fv={tempo:[1.9,.35,1.5,.45],kamera:[.55,8.4,9.8,-.8,10.8],kapak:[1,.55],kur(e){let t=new N,n=pe(e);hh(t,n,-4.8,19.5,10.4);let i=uh(10.4,-3.3);return t.add(i),{g:t,bar:i,z0:n}},poz(e,t,n,i){let s=pe(e),o=-.5,r=v(4,10,t),a=s+v(8,5.3,at(t))+(e.kiz?-.1:0);Ui(e,r,c(0,a,o)),e.don("spine03",v(0,-3,t)),e.don("spine01",v(0,-3,t)),e.bacak(".L",c(1.1,mt(e),o+3.8),c(.1,0,1),6*C),e.bacak(".R",c(-1,s+1.25,-5),c(0,-1,.1),0),ls(e,".R",62),e.don("toe1-1.R",-48),Y(e,1,-8);let l=e.tasi("spine01",0,e.kiz?6.35:6.3,e.kiz?-.92:-.98);for(let[h,u]of R)e.tut(h,l.clone().add(c((e.kiz?2.75:3.5)*u,0,0)),c(u,0,0),c(.12*u,.9,-.42),c(.35*u,-1,-.75));e.yumruk(1),i.bar.position.copy(l),X(e,-r*.7),ct(e,n,-r*.35),it(e,-r*.4,n)}},Ov={tempo:[1.9,.25,1.3,.5],kamera:[.85,10.2,11.6,-1.2,11.2],kapak:[1,.85],kur(e){let t=new N,n=pe(e),i=3;for(let u of[1,-1])t.add(k(3.6,i,6.4,y.govde,2.6*u,n+i/2,.4),k(3.4,.14,6.2,y.lastik,2.6*u,n+i+.07,.4));t.add(k(.5,.4,14,y.govde,0,n+.2,-3));let s=n+i+10.4,o=R.map(([,u])=>{let d=we(.17,y.celik);return t.add(d,k(.5,s-n,.5,y.govde,3.6*u,(s+n)/2,-4.2),k(.5,.5,8,y.govde,3.6*u,s,-.2),k(.5,.4,5,y.govde,3.6*u,n+.2,-4.2),k(.9,.4,.5,y.govde,3.35*u,s,3.6)),d}),r=V(2.1,1,y.minder,0,0,0,"y");r.scale.z=.8;let a=we(.12,y.koyu),l=we(.3,y.govde),h=R.map(([,u])=>{let d=new N;return d.add(V(.2,1.6,y.celik,.6*u,0,0),Qt(1.9,.5,y.mavi,.3*u),Qt(1.45,.38,y.lastik,.75*u)),d});return t.add(r,a,l,...h),{g:t,gr:o,belt:r,zincir:a,kol:l,pl:h,pH:i,z0:n}},poz(e,t,n,i){let s=v(3,20,at(t)),o=e.h("upperleg01.L").y-mt(e);Nv(e,t,s,v(.22,o-3.4,t)),e.k.root.position.y+=i.pH;for(let[p,f]of R)e.bacak(p,c((e.kiz?1.95:2.15)*f,mt(e)+i.pH,-.1),c(v(.25,.5,t)*f,0,1),17*f*C);Y(e,0,3),R.forEach(([p,f],m)=>{let x=c(3.1*f,i.z0+i.pH+9,3.4);so(e,x,f),oe(i.gr[m],x.clone().add(c(0,-1.6,0)),x.clone().add(c(0,1.6,0)))}),e.yumruk(1),X(e,-s*.6);let r=e.dp("upperleg01.L"),a=c(0,r.y+.5,r.z+.15);i.belt.position.copy(a),i.belt.rotation.x=s*.3*C;let l=c(0,i.z0+1+(a.y-(i.z0+i.pH+4.8))*.35,a.z);oe(i.zincir,a.clone().add(c(0,-.5,0)),l);let h=c(0,i.z0+1.2,-4),u=l.clone().sub(h).normalize(),d=h.clone().addScaledVector(u,-4.2);oe(i.kol,d,l),R.forEach(([,p],f)=>i.pl[f].position.copy(d)),ct(e,n,-s*.35),it(e,-s*.4,n)}},Bv={tempo:[1.9,.3,1.4,.5],kamera:[.9,9,10.4,-1.6,11.6],kapak:[1,.9],kur(e){let t=new N,n=pe(e),i=c(0,n+2.2,-18.2),s=R.map(()=>We(2.2,1.2,3)),o=R.map(()=>we(.28,y.govde)),r=R.map(()=>we(.17,y.celik)),a=We(7.2,.9,6.6,0,0,0,y.govde),l=k(6.6,.1,6,y.lastik,0,0,0),h=we(.4,y.govde),u=R.map(([,d])=>{let p=new N;return p.add(V(.2,1.6,y.celik,.6*d,0,0),Qt(2.1,.55,y.mavi,.3*d),Qt(1.6,.4,y.lastik,.8*d)),p});return t.add(...s,...o,...r,a,l,h,...u,k(.5,.4,10,y.govde,2.9,n+.2,-10),k(.5,.4,10,y.govde,-2.9,n+.2,-10)),t.add(k(.5,4.6,.7,y.govde,3.1,n+2.3,-11.5),k(.5,4.6,.7,y.govde,-3.1,n+2.3,-11.5)),{g:t,pad:s,kol:o,sap:r,plat:a,lastik:l,boom:h,pl:u,P:i,z0:n}},poz(e,t,n,i){let o=f=>{e.sifirla();let m=v(3,22,at(t)),x=e.h("upperleg01.L").y-mt(e);yt(e,m,v(.22,x-3.4,t),0),e.don("spine02",v(-1,-3,t)),e.k.root.position.z+=f;for(let[_,g]of R)e.bacak(_,c((e.kiz?1.95:2.15)*g,mt(e),-.1+f),c(v(.25,.5,t)*g,0,1),17*g*C);return Y(e,1,2),m},r=o(0),a=f=>e.tasi("spine01",1.9*f,5.6,.2),l=a(1).y+1-i.P.y,h=i.P.z+Math.sqrt(21*21-l*l)-a(1).z;r=o(h);let u=[];R.forEach(([f,m],x)=>{let _=a(m);_.y+=.55,i.pad[x].position.copy(_),u.push(_);let g=c(3.1*m,_.y-1.2,_.z-.4);oe(i.kol[x],c(3.1*m,i.P.y,i.P.z),g);let M=c(3.1*m,_.y-2.4,_.z+1.2);oe(i.sap[x],M.clone().add(c(0,-1.4,0)),M.clone().add(c(0,1.4,0))),oe(i.kol[x],c(3.1*m,i.P.y,i.P.z),c(3.1*m,_.y-.5,_.z-.3)),so(e,M,m)}),e.yumruk(1),X(e,-r*.6);let d=c(0,i.P.y-.5,h-.1);i.plat.position.set(0,i.z0+.45,h-.1),i.lastik.position.set(0,i.z0+.95,h-.1);let p=c(0,i.P.y,i.P.z);oe(i.boom,c(0,i.z0+.45,i.plat.position.z-3),c(0,i.P.y,i.P.z)),i.pl.forEach((f,m)=>f.position.set(0,i.P.y,i.P.z-1.2+(m?-.9:0))),ct(e,n,-r*.35),it(e,-r*.4,n)}};function ph(e,t){e.add(k(.8,.4,14,y.govde,0,t+.2,1),k(6.4,.4,.8,y.govde,0,t+.2,7.6),k(5.4,.4,.8,y.govde,0,t+.2,-3.6));let n=We(6.2,10.4,.8),i=We(5.6,.7,4.4),s=[0,1,2].map(()=>we(.3,y.govde));return e.add(n,i,...s),{g:e,sirt:n,koltuk:i,st:s,z0:t}}function fh(e,t,n,i,s){let o=n-(e.kiz?1.15:.9);t.koltuk.position.set(0,o-.35,i+.8),oe(t.st[0],c(0,o-.8,i+.8),c(0,t.z0+.1,i+.8));let r,a;if(s===!0){let[l,h]=Ma(e),u=h.clone().sub(l).normalize();r=l.clone().addScaledVector(u,-.6),a=h.clone().addScaledVector(u,2.6)}else r=c(0,n-.8,i-1.6),a=c(0,n+6,i-2.3);$o(t.sirt,r,a,c(0,-1,-1.3),.8),t.sirt.position.addScaledVector(c(0,-.5,-.86).normalize(),.25),oe(t.st[1],r.clone().addScaledVector(c(0,-1,0),.5),c(0,t.z0+.1,r.z-1)),oe(t.st[2],a.clone().addScaledVector(c(0,-1,0),1.5),c(0,t.z0+.1,a.z-3))}var mh=(e,t,n)=>{for(let[i,s]of R)e.bacak(i,c(1.75*s,t.z0+e.h("foot.L").y-pe(e),n+4),c(.2*s,1,.3),9*s*C)};function gh(e){let t=e.dq("spine01");for(let[n,i]of R){let s=e.tasi("spine01",-1.45*i,5.1,2.35+(i<0?.55:0));e.tut(n,s,c(-.35*i,-.9,0).applyQuaternion(t),c(-.9*i,.35,0).applyQuaternion(t),c(.2*i,-.5,1).applyQuaternion(t))}e.yumruk(.15)}function Aa(e,t){e.don("spine04",t*.12),e.don("spine03",t*.2),e.don("spine02",t*.4),e.don("spine01",t*.28)}var Vv={tempo:[1.6,.4,1.7,.4],kamera:[1,7.4,8.8,1.2,9.8],kapak:[1,1],kur(e){let t=new N,n=pe(e),i=ph(t,n);i.hy=n+5.9,i.th=We(5,1,3),i.kol=R.map(()=>we(.28,y.govde)),t.add(i.th,...i.kol);for(let s of[1,-1])ba(t,3.4*s,3.4,n,i.hy+2);return i.g=t,i},poz(e,t,n,i){let s=at(t),o=v(40,-4,s);wa(e,o,i.hy,0),Aa(e,v(14,-6,s)),Y(e,0,v(6,0,s)),mh(e,i,0);let[r,a]=Ma(e),l=a.clone().sub(r).normalize();$o(i.sirt,r.clone().addScaledVector(l,1.2),a.clone().addScaledVector(l,2.6),c(0,-1,-1.3),.8),i.sirt.scale.set(.9,.5,1);let h=e.dp("upperleg01.L"),u=c(3.4,i.hy+.6,h.z-.6);R.forEach(([d,p],f)=>oe(i.kol[f],c(3.4*p,u.y,u.z),c(3.1*p,i.sirt.position.y-.2,i.sirt.position.z-.5))),fh(e,i,i.hy,0,"sabit"),i.sirt.visible=!0,i.sirt.position.copy(a).addScaledVector(c(0,0,-1),1),$o(i.sirt,r.clone().addScaledVector(l,1.2),a.clone().addScaledVector(l,2.6),c(0,-1,-1.3),.8),i.st[1].visible=i.st[2].visible=!1,i.th.position.set(0,i.hy+1.2,3),gh(e),X(e,-o*.5),jo(e,n),it(e,40,n)}},Gv={tempo:[1.5,.4,1.7,.4],kamera:[1,7.2,8.6,1.6,9.8],kapak:[1,1],kur(e){let t=new N,n=pe(e),i=ph(t,n);i.hy=n+5.6,i.pad=We(5,2.6,1),i.kol=R.map(()=>we(.28,y.govde)),i.sap=R.map(()=>we(.17,y.celik));let s=R.map(([,o])=>{let r=new N;return r.add(V(.2,1.6,y.celik,.6*o,0,0),Qt(1.9,.5,y.mavi,.3*o),Qt(1.45,.38,y.lastik,.75*o)),r});i.pl=s,t.add(i.pad,...i.kol,...i.sap,...s);for(let o of[1,-1])ba(t,3.8*o,4.2,n,i.hy+.4);return i},poz(e,t,n,i){let s=at(t);wa(e,v(-2,20,s),i.hy,0),Aa(e,v(2,38,s)),e.don("neck01",v(0,6,s)),Y(e,0,v(0,8,s)),mh(e,i,0),fh(e,i,i.hy,0,"sabit");let o=e.tasi("spine01",0,5.6,2.55);i.pad.position.copy(o),i.pad.quaternion.copy(e.dq("spine01")),R.forEach(([r,a],l)=>{let h=c(3.1*a,o.y+.2,o.z+.4);so(e,h,a),oe(i.sap[l],h.clone().add(c(0,-1.4,0)),h.clone().add(c(0,1.4,0)));let u=c(3.8*a,i.hy+.4,4.2);oe(i.kol[l],u,c(3.1*a,o.y-.6,o.z+.2)),i.pl[l].position.copy(u).lerp(c(3.1*a,o.y-.6,o.z+.2),.45)}),e.yumruk(1),X(e,v(0,-14,s)),jo(e,n),it(e,40,n)}},Hv={tempo:[1.5,.4,1.5,.4],kamera:[.6,7.6,8.6,.4,10.2],kapak:[1,.6],kur(e){let t=new N,n=pe(e),i=ph(t,n);return i.hy=n+5.9,i.pad=R.map(()=>We(1.1,4.4,1.7)),i.kol=R.map(()=>we(.26,y.govde)),i.diz=R.map(()=>We(1,2.4,3)),t.add(...i.pad,...i.kol,...i.diz),t.add(k(1.2,i.hy-n+8.4,1,y.govde,0,(i.hy+8.4+n)/2,-4.2),V(.7,.5,y.koyu,0,i.hy+8.4,-4.2,"y")),i},poz(e,t,n,i){let s=at(t),o=v(-40,40,s);wa(e,1,i.hy,0);for(let[a,l]of[["spine04",.15],["spine03",.25],["spine02",.3],["spine01",.3]])e.don(a,0,o*l);Y(e,0,-2),mh(e,i,0),fh(e,i,i.hy,0,"sabit"),gh(e);let r=e.dq("spine01");R.forEach(([a,l],h)=>{let u=e.tasi("spine01",3.55*l,4.7,.6);i.pad[h].position.copy(u),i.pad[h].quaternion.copy(r),oe(i.kol[h],c(0,i.hy+5.6,-4.2),u.clone().add(c(0,.5,-.6))),i.diz[h].position.set(2.75*l,i.hy+.2,2.6)}),X(e,-o*.2),jo(e,n),it(e,40,n)}},Wv={tempo:[1.3,.4,1.6,.4],kamera:[1.2,8.6,9.6,1.4,11],kapak:[.1,1.2],kur(e){let t=new N,n=pe(e);t.add(k(8,.4,5,y.govde,0,n+.2,6.6),k(1.6,15,1,y.govde,0,n+7.5,7.6));let i=We(4.8,5.4,1.2),s=R.map(()=>we(.17,y.celik)),o=R.map(([,u])=>k(.5,.5,4.8,y.govde,2.6*u,n+12.6,5.2)),r=[we(.26,y.govde),we(.26,y.govde),we(.26,y.govde)],a=V(.62,2.2,y.minder,0,0,0),l=new N;l.add(V(.2,1.6,y.celik,.6,0,0),Qt(1.9,.5,y.mavi,.3),Qt(1.45,.38,y.lastik,.75));let h=k(.5,1,.5,y.govde,0,0,0);return t.add(i,...s,...o,...r,a,l,h,k(.5,.4,5,y.govde,3.2,n+.2,-1.4)),{g:t,tp:i,gr:s,kol:r,rol:a,pl:l,post:h,z0:n}},poz(e,t,n,i){let s=at(t),o=v(6,108,s)*C,[r,a]=Di(e);yt(e,8,.1,-.5),e.don("spine02",-2),Y(e,0,-2);let l=e.dp("upperleg01.L"),h=l.clone().add(c(.15,-Math.cos(6*C)*r,-Math.sin(6*C)*r)),u=c(0,-Math.cos(o),-Math.sin(o)),d=h.clone().addScaledVector(u,a*.999);e.bacak(".L",d,h.clone().sub(l.clone().add(d).multiplyScalar(.5)).add(c(0,0,.05)),0),e.dunyaKoy("foot.L",new bt().setFromAxisAngle(Kn,o+12*C)),e.bacak(".R",c(-1.5,mt(e),-.5),c(-.1,0,1),-6*C),i.tp.position.set(0,l.y-.3,l.z+1.65),R.forEach(([_,g],M)=>{let b=c(2.6*g,l.y+4.2,3);so(e,b,g),oe(i.gr[M],b.clone().add(c(0,-1.4,0)),b.clone().add(c(0,1.4,0)))}),e.yumruk(1);let p=c(0,Math.sin(o),-Math.cos(o)),f=d.clone().addScaledVector(u,-.6).addScaledVector(p,.95);f.x=1.1,i.rol.position.copy(f);let m=c(3.2,h.y,h.z);oe(i.kol[0],c(1.9,f.y,f.z),c(3.2,f.y,f.z)),oe(i.kol[1],c(3.2,f.y,f.z),m);let x=m.clone().add(m.clone().sub(c(3.2,f.y,f.z)).multiplyScalar(.9));oe(i.kol[2],m,x),i.pl.position.copy(x).lerp(m,.2),oe(i.post,c(3.2,i.z0+.1,m.z),m),X(e,-4),ct(e,n),it(e,0,n)}},qv={tempo:[1.6,.5,1.8,.4],kamera:[1.3,6.8,7.8,-.8,12.4],kapak:[1,1.3],kur(e){let t=new N,n=pe(e),[i,s]=Di(e),o=(i+s)*.995,r=n+10.6,a=-o-.2;return t.add(We(5.4,1.1,3.6,0,r-1.6,-3),k(1,r-2.3-n,1,y.govde,0,(r-2.3+n)/2,-3),k(5.4,.4,5,y.govde,0,n+.2,-3)),t.add(k(5.4,3.4,.5,y.lastik,0,r-.2,a-1),k(.7,r+1.5-n,.7,y.govde,2.9,(r+1.5+n)/2,a-1.4),k(.7,r+1.5-n,.7,y.govde,-2.9,(r+1.5+n)/2,a-1.4)),t.add(k(.5,.4,5,y.govde,2.9,n+.2,a-1),k(.5,.4,5,y.govde,-2.9,n+.2,a-1),k(.5,.4,14,y.govde,0,n+.2,-6.5)),t.add(V(.55,5,y.minder,0,r+1.35,a+.6)),{g:t,hy:r,az:a,L:o,z0:n}},poz(e,t,n,i){let s=at(t),o=v(176,92,s);Ui(e,o,c(0,i.hy,0)),Aa(e,v(-4,0,s)),e.don("spine03",v(0,-5,s));for(let[r,a]of R)e.bacak(r,c(1.1*a,i.hy-.05,i.az),c(.05*a,1,0),0),ls(e,r,90);Y(e,2,2),gh(e),X(e,v(40,10,s)),e.don("kuyruk0",20,0,0)}},Xv={tempo:[1.5,.5,1.7,.4],kamera:[1.25,6.8,7.8,.4,11.8],kapak:[1,1.25],kur(e){let t=new N,n=pe(e),i=n+10.4,s=i-1.3,o=We(5.2,1.2,8.2,0,s-.6,3.3),r=we(.3,y.govde),a=[V(.8,1,y.minder,0,0,0,"y")],l=R.map(([,u])=>{let d=new N;return d.add(V(.2,1.6,y.celik,.6*u,0,0),Qt(1.9,.5,y.mavi,.3*u),Qt(1.45,.38,y.lastik,.75*u)),d}),h=R.map(()=>we(.17,y.celik));return t.add(o,r,...a,...l,...h),t.add(k(1,s-1.2-n,1,y.govde,0,(s-1.2+n)/2,1.4),k(1,s-1.2-n,1,y.govde,0,(s-1.2+n)/2,6),k(5.4,.4,.8,y.govde,0,n+.2,1.4),k(5.4,.4,.8,y.govde,0,n+.2,6),k(.5,.4,9,y.govde,0,n+.2,3.7)),{g:t,hy:i,top:s,kol:r,cuff:a,pl:l,gr:h,z0:n}},poz(e,t,n,i){let s=at(t),[o,r]=Di(e),a=(o+r)*.985;Ui(e,90,c(0,i.hy,0)),Aa(e,v(-2,-6,s)),Y(e,0,4);let l=v(-4,92,s)*C,h=null;for(let[m,x]of R)h=c(1*x,i.hy-Math.cos(l)*a,-Math.sin(l)*a),e.bacak(m,h,c(0,.2,1).add(c(0,Math.sin(l),Math.cos(l)*.2)),0),e.dunyaKoy("foot"+m,new bt().setFromAxisAngle(Kn,70*C-l*.6));R.forEach(([m,x],_)=>{let g=c(2.8*x,i.hy-2.6,8.5);so(e,g,x),oe(i.gr[_],g.clone().add(c(0,-1.4,0)),g.clone().add(c(0,1.4,0)))}),e.yumruk(1),X(e,28);let u=e.dp("foot.L"),d=c(0,u.y,u.z),p=d.clone().sub(c(0,i.hy,0)).normalize();i.cuff[0].position.copy(d).addScaledVector(p,-.7),i.cuff[0].quaternion.setFromUnitVectors(c(0,1,0),p.clone().negate()),i.cuff[0].scale.set(1.9,1,1);let f=c(0,i.top-2.2,1.2);oe(i.kol,f,d.clone().addScaledVector(p,1.2)),i.pl.forEach(m=>m.position.copy(d).addScaledVector(p,1)),e.don("kuyruk0",10,0,0)}},Yv={hip_thrust_m:cv,smith_hip:lv,calf_tek:uv,smith_calf:dv,calf_otur:pv,calf_press:fv,hollow:gv,russian:yv,ab_wheel:_v,decline_situp:xv,hanging_knee:bv,pull_through:Av,cable_rdl:kv,cable_squat:Rv,cable_abduct:Cv,cable_adduct:zv,wood:Lv,wood_alt:Pv,pallof:Iv,cable_yan:Dv,yan_egilme:Uv,smith_split:Fv,belt_squat:Ov,pendulum:Bv,back_ext_m:Vv,ab_m:Gv,rotary_m:Hv,leg_curl_ayak:Wv,ghd:qv,reverse_hyper:Xv},A0=Yv;var $e={squat:{tempo:[1.9,.25,1.2,.55],kamera:[.75,8.8,8.9],kur(e){let t=new N,n=Nn();return t.add(n),{g:t,bar:n}},poz(e,t,n,i){let s=v(3,e.kiz?35:38,at(Math.min(t*1.02,1))),o=e.h("upperleg01.L").y-mt(e),r=v(.22,o-(e.kiz?3.35:3.45),t),a=.95,l=-.1,h=c(0,e.kiz?6.35:6.3,e.kiz?-.92:-.98);yt(e,s,r,0),e.don("spine04",v(-1,-3,t)),e.don("spine02",v(-1,-4,t));let u=e.tasi("spine01",h.x,h.y,h.z);e.k.root.position.z+=l+a-u.z,u=e.tasi("spine01",h.x,h.y,h.z);for(let[d,p]of R)e.bacak(d,c((e.kiz?1.95:2.2)*p,mt(e),l),c(v(.25,.52,t)*p,0,1),17*p*C);Y(e,1,-8);for(let[d,p]of R)e.tut(d,u.clone().add(c((e.kiz?2.75:3.5)*p,0,0)),c(p,0,0),c(.12*p,.9,-.42),c(.35*p,-1,-.75));e.yumruk(1),X(e,-s*.72),i.bar.position.copy(u),ct(e,n,-s*.35),it(e,-s*.4,n)}},pulldown:{tempo:[1.1,.3,1.9,.35],kamera:[2.2,9.6,8.6],kur(e){let t=new N,n=e.j.zemin,i=mt(e)+e.h("lowerleg01.L").y-mt(e),s=new N;s.add(V(.13,6.2,y.celik,0,0,0));for(let u of[1,-1]){let d=V(.15,1.9,y.lastik,u*3.95,-.28,0);d.rotation.z=Math.PI/2-.32*u,s.add(d)}s.add(k(.34,.5,.2,y.celik,0,.28,0));let o=V(.05,1,y.kablo,0,0,0,"y"),r=12.6,a=7.6;t.add(s,o),t.add(k(2.3,.5,2.3,y.minder,0,i-1.22,-.25),k(.5,i-1.4-n,.5,y.govde,0,(i-1.4+n)/2,-.25)),t.add(k(.5,.4,a+1.2,y.govde,0,n+.2,a/2-.4),k(3.4,.4,.6,y.govde,0,n+.2,a),k(3,.4,.6,y.govde,0,n+.2,-.6));for(let u of[1,-1])t.add(k(.4,r-n,.5,y.govde,u*1.45,(r+n)/2,a),V(.07,r-n-1,y.celik,u*.6,(r+n)/2,a,"y"));t.add(k(3.3,.5,.6,y.govde,0,r,a),k(.5,.5,a-1.4,y.govde,0,r,a/2+.5)),t.add(V(.5,.24,y.koyu,0,r-.45,1.55),V(.5,.24,y.koyu,0,r-.45,a)),t.add(V(.42,2.9,y.minder,0,i+1.15,3.15),k(.34,i+1.2-n,.34,y.govde,0,(i+1.2+n)/2,3.95),k(.3,.3,.9,y.govde,0,i+1.15,3.6));let l=new N;for(let u=0;u<14;u++)(u<6?l:t).add(k(2.1,.36,1.1,u%2?y.koyu:y.lastik,0,n+.9+(13-u)*.4,a));let h=V(.05,1,y.kablo,0,0,a,"y");return t.add(l,h),{g:t,bar:s,kablo:o,kablo2:h,agirlik:l,ust:r-.45,oy:i,kule:a,z0:n}},poz(e,t,n,i){let s=v(-5,-16,at(t)),o=e.h("upperleg01.L").y;yt(e,s,o-i.oy-.05,-.3-e.h("upperleg01.L").z),e.don("spine03",v(0,-4,t)),e.don("spine01",v(1,-4,t));let r=e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L"))-.35;for(let[g,M]of R)e.bacak(g,c(1.65*M,mt(e),r-.2),c(.1*M,1,1.2),10*M*C);Y(e,v(13,-7,at(Math.min(1,t*1.6))),v(2,-9,t));let a=nt(e,".L"),l=wt(e),h=e.kiz?2.95:3.75,u=a.y+Math.sqrt(Math.max(1,(l*.985)**2-(h-a.x)**2-1.6))+.55,d=e.tasi("spine01",0,e.kiz?5.75:5.55,1.75),p=c(0,v(u,d.y+.1,t),v(1.55,d.z+.32,at(t))),f=1-Math.abs(v(u,d.y,t)-e.dp("head").y-.6)/2.2;f>0&&(p.z+=(e.kiz?.55:.9)*at(Math.min(1,f)));for(let[g,M]of R)e.tut(g,p.clone().add(c(h*M,-.22,0)),c(M,-.3,0),c(0,1,.12),c(.6*M,-1,v(-.1,-.9,t)));e.yumruk(1),X(e,v(-10,-13,t)),i.bar.position.copy(p);let m=i.ust-p.y-.5;i.kablo.scale.y=m,i.kablo.position.set(0,p.y+.5+m/2,v(p.z,1.55,.5)),i.kablo.rotation.x=Math.atan2(1.55-p.z,m);let x=(u-p.y)*.75;i.agirlik.position.y=x;let _=i.ust-(i.z0+.9+13*.4+.2+x);i.kablo2.scale.y=Math.max(.01,_),i.kablo2.position.y=i.ust-_/2,ct(e,n,34),it(e,10,n)}},lateral:{tempo:[1,.25,1.8,.35],kamera:[.35,9.2,9],kur(e){let t=new N,n=[me(.85),me(.85)];return t.add(...n),{g:t,ds:n}},poz(e,t,n,i){let s=v(9,84,t)*C,o=Math.sin(n*1.9)*.5;yt(e,4,.12,.15),e.don("spine02",-1.5+o),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(-5,9,Math.max(0,(t-.3)/.7)));let r=wt(e)*.975+.9;R.forEach(([a,l],h)=>{let u=24*C,d=c(Math.sin(s)*Math.cos(u)*l,-Math.cos(s),Math.sin(s)*Math.sin(u)),p=c(-.28*l*Math.sin(s),.1*Math.sin(s),-1).normalize(),f=nt(e,a).addScaledVector(d,r);e.tut(a,f,p,d,c(.3*l*Math.cos(s),.35*Math.sin(s),-1));let m=i.ds[h];m.position.copy(e.dp("wrist"+a,e.el(a).g.clone())),m.quaternion.setFromUnitVectors(c(1,0,0),p)}),e.yumruk(1),X(e,-2),ct(e,n),it(e,0,n)}},curl:{tempo:[1.1,.25,1.9,.35],kamera:[.6,9.2,8.6],kur:e=>$e.lateral.kur(e),poz(e,t,n,i){let s=v(8,138,t)*C;yt(e,2,.12,.1),e.don("spine02",-1+.5*Math.sin(n*1.9)),ke(e,e.kiz?1.5:1.85,10,0),Y(e,-4,-4),R.forEach(([o,r],a)=>{let l=nt(e,o),h=e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L")),u=e.h("wrist.L").distanceTo(e.h("lowerarm01.L")),d=c(.3*r,-1,v(-.06,.14,t)).normalize(),p=l.clone().addScaledVector(d,h),f=c((.16-.06*t)*r,-Math.cos(s),Math.sin(s)).normalize(),m=p.clone().addScaledVector(f,u+.85),x=at(Math.min(1,t*1.7)),_=c(-v(.2,1,x)*r,0,v(-1,0,x)).normalize();e.tut(o,m,_.clone().multiplyScalar(1),f,c(.25*r,-.4,-1));let g=i.ds[a];g.position.copy(e.dp("wrist"+o,e.el(o).g.clone())),g.quaternion.setFromUnitVectors(c(1,0,0),_)}),e.yumruk(1),X(e,0),ct(e,n),it(e,0,n)}},press:{tempo:[1.1,.2,1.8,.35],kamera:[.5,10.4,9.4],kur:e=>$e.lateral.kur(e),poz(e,t,n,i){yt(e,-1,.15,.1),ke(e,e.kiz?1.5:1.85,10,0),Y(e,v(0,15,t));let s=wt(e);R.forEach(([o,r],a)=>{let l=nt(e,o),h=c(l.x+v(1.75,.55,at(t))*r,l.y+v(1.55,s+.6,t),l.z+v(.55,.1,t)),u=c(r,0,.12).normalize();e.tut(o,h,u,c(.02*r,1,0),c(.9*r,-1,.25));let d=i.ds[a];d.position.copy(e.dp("wrist"+o,e.el(o).g.clone())),d.quaternion.setFromUnitVectors(c(1,0,0),u)}),e.yumruk(1),X(e,-3),ct(e,n),it(e,0,n)}},rdl:{tempo:[1.9,.25,1.2,.5],kamera:[1.15,8.8,8.9],kur:e=>$e.squat.kur(e),poz(e,t,n,i){let s=v(2,e.kiz?72:68,t);Vs(e,s,t);let o=nt(e,".L"),r=e.kiz?2.05:2.6,a=wt(e)*.985+.95,l=Ue(e,o.y-Math.sqrt(Math.max(1,a*a-(r-o.x)**2)),o,.95),h=o.y-Math.sqrt(Math.max(1,a*a-(r-o.x)**2-(l-o.z)**2));for(let[u,d]of R)e.tut(u,c(r*d,h,l),c(d,0,0),c(0,-1,0),c(.6*d,.1,-1));e.yumruk(1),X(e,-s*.4),i.bar.position.set(0,h,l),ct(e,n,-s*.5),it(e,-s*.75,n)}}};Object.assign($e,{goblet:{tempo:[1.9,.25,1.2,.55],kamera:[.75,8.6,8.8],kur(){let e=new N,t=me(1.15);t.rotation.z=Math.PI/2;let n=new N;return n.add(t),e.add(n),{g:e,ds:n}},poz(e,t,n,i){let s=v(2,27,at(t)),o=e.h("upperleg01.L").y-mt(e);yt(e,s,v(.22,o-3.4,t),0),e.don("spine02",v(-1,-3,t));let r=e.tasi("spine01",0,4.6,0);e.k.root.position.z+=.55-r.z+v(0,-.5,t);for(let[l,h]of R)e.bacak(l,c((e.kiz?1.95:2.15)*h,mt(e),-.1),c(v(.25,.5,t)*h,0,1),17*h*C);Y(e,0,3);let a=e.tasi("spine01",0,4.75,e.kiz?2.35:2.5);for(let[l,h]of R)e.tut(l,a.clone().add(c(.62*h,.5,0)),c(.25*h,.1,1),c(.12*h,1,.15),c(.25*h,-1,.1));e.yumruk(.55),X(e,-s*.7),i.ds.position.copy(a),i.ds.rotation.x=s*.4*C,ct(e,n,-s*.35),it(e,-s*.4,n)}},rdl_db:{tempo:[1.9,.25,1.2,.5],kamera:[1.15,8.8,8.9],kur:e=>$e.lateral.kur(e),poz(e,t,n,i){let s=v(2,e.kiz?72:68,t);Vs(e,s,t);let o=wt(e)*.985+.8;R.forEach(([r,a],l)=>{let h=nt(e,r),u=e.kiz?1.75:2.15,d=h.y-Math.sqrt(Math.max(1,o*o-(u-Math.abs(h.x))**2)),p=Ue(e,d,h,1.15),f=h.y-Math.sqrt(Math.max(1,o*o-(u-Math.abs(h.x))**2-(p-h.z)**2)),m=c(a,0,.15*a);e.tut(r,c(u*a,f,p),c(a,0,0),c(0,-1,0),c(.6*a,.1,-1)),i.ds[l].position.copy(e.dp("wrist"+r,e.el(r).g.clone())),i.ds[l].quaternion.setFromUnitVectors(c(1,0,0),m.normalize())}),e.yumruk(1),X(e,-s*.4),ct(e,n,-s*.5),it(e,-s*.75,n)}},bench_db:{tempo:[1.1,.25,1.9,.35],kamera:[1,5.2,6.2,-2.6,8.8],ust:.16,kur(e){let t=new N,n=e.j.zemin,i=[me(1),me(1)];t.add(...i);let s=n+3.35;t.add(k(2.1,.55,11.2,y.minder,0,s-.28,-4.6),k(.5,.3,9.6,y.govde,0,s-.7,-4.6));for(let o of[-.6,-8.8])t.add(k(.45,s-n-.7,.45,y.govde,0,(s-.7+n)/2,o),k(2.6,.3,.5,y.govde,0,n+.15,o));return{g:t,ds:i,top:s}},poz(e,t,n,i){e.don("root",-90),e.k.root.position.set(0,i.top+(e.kiz?.22:.34),-.5),e.don("spine03",4);for(let[o,r]of R)e.bacak(o,c(2.1*r,mt(e),3.1),c(.35*r,1,.6),16*r*C);Y(e,-4,-12);let s=wt(e);R.forEach(([o,r],a)=>{let l=nt(e,o),h=c(l.x+v(1.35,-.25,at(t))*r,l.y+v(.95,s+.5,t),l.z+v(1.5,.55,t)),u=c(r,0,-.22).normalize();e.tut(o,h,u,c(.03*r,1,0),c(.95*r,-.9,.55)),i.ds[a].position.copy(e.dp("wrist"+o,e.el(o).g.clone())),i.ds[a].quaternion.setFromUnitVectors(c(1,0,0),u)}),e.yumruk(1),X(e,20),ct(e,0,-20),e.kiz&&e.don("sac0",-70,0,25)}},sinav:{tempo:[1.6,.2,1,.4],kamera:[1.15,3.8,5.6,-.6,9.4],ust:.16,kur:()=>({g:new N}),poz(e,t,n){let i=e.j.zemin,s=v(e.kiz?19.5:18.5,7,t)*C,o=e.h("upperleg01.L").distanceTo(e.h("lowerleg01.L"))+e.h("lowerleg01.L").distanceTo(e.h("foot.L")),r=c(0,i+1.25,-8.2),a=r.clone().add(c(0,Math.sin(s),Math.cos(s)).multiplyScalar(o*.998)),l=90-s/C;e.don("root",l);let h=c(0,e.h("upperleg01.L").y,e.h("upperleg01.L").z),u=e.h("root").clone().sub(h).applyAxisAngle(c(1,0,0),l*C);e.k.root.position.copy(a.add(u));for(let[f,m]of R)e.bacak(f,c(.75*m,r.y,r.z),c(.1*m,-1,.1),0),e.dunyaKoy("foot"+f,new bt().setFromAxisAngle(c(1,0,0),62*C)),e.don("toe1-1"+f,-48);Y(e,v(0,-4,t),v(10,-8,t));let d=e.kiz?2.5:3.25,p=c(0,i+.02,r.z+Math.cos(.33)*(o+4.55)-.35);for(let[f,m]of R)e.tut(f,c(d*m,p.y+.1,p.z),c(m,0,.12),c(-.12*m,0,1),c(.75*m,.35,-1));e.yumruk(.08),X(e,-40),ct(e,n,-38),it(e,-20,n)}},cable_row:{tempo:[1.1,.3,1.8,.35],kamera:[1.25,6.4,6.8,2.6,10.4],ust:.1,kur(e){let t=new N,n=e.j.zemin,i=n+2.4,s=new N;for(let h of[1,-1])s.add(V(.14,1.5,y.lastik,.5*h,0,0,"y"),k(.12,.12,1.1,y.celik,.28*h,0,.6));s.add(k(1.1,.16,.16,y.celik,0,0,1.1));let o=V(.05,1,y.kablo,0,0,0,"z"),r=9.6,a=i+2.6;t.add(s,o),t.add(k(2.2,.5,6.2,y.minder,0,i-.25,.4),k(.5,.35,12,y.govde,0,n+.6,4));for(let h of[-1.6,2.6])t.add(k(.45,i-n-.5,.45,y.govde,0,(i-.5+n)/2,h));for(let h of[1,-1]){let u=k(1.6,2.6,.25,y.lastik,1.55*h,n+2.5,7.62);u.rotation.x=.35,t.add(u,k(.3,2.2,.3,y.govde,1.5*h,n+1.4,7.9),k(.35,8.6,.5,y.govde,1.5*h,n+4.3,r+1.4),V(.07,8,y.celik,.55*h,n+4.3,r+1.4,"y"))}t.add(k(3.4,.5,.6,y.govde,0,n+8.5,r+1.4),k(3.4,.4,.6,y.govde,0,n+.2,r+1.4),k(.4,.4,1.6,y.govde,0,a,r+.7),V(.5,.24,y.koyu,0,a,r));let l=new N;for(let h=0;h<12;h++)(h<5?l:t).add(k(2,.36,1,h%2?y.koyu:y.lastik,0,n+.8+(11-h)*.4,r+1.4));return t.add(l),{g:t,kol:s,kablo:o,agirlik:l,otur:i,kz:r,ky:a,z0:n}},poz(e,t,n,i){let s=v(14,-4,at(Math.min(1,t*1.3))),o=e.h("upperleg01.L").y;yt(e,s,o-i.otur-.82,-.6),e.don("spine03",v(3,-2,t));for(let[m,x]of R)e.bacak(m,c(1.45*x,i.z0+2.5,6.6),c(.25*x,1,.1),0),e.dunyaKoy("foot"+m,new bt().setFromAxisAngle(c(1,0,0),-52*C));Y(e,v(0,-4,t),v(12,-14,t));let r=nt(e,".L"),a=wt(e),l=c(0,v(i.ky+.4,i.otur+2.6,.5),r.z+Math.sqrt((a*.985)**2-(r.x-.5)**2-(r.y-i.ky)**2)+.4),h=e.tasi("spine04",0,2.75,e.kiz?1.55:1.75),u=c(0,v(l.y,h.y+.35,t),v(l.z,h.z+.55,t));for(let[m,x]of R)e.tut(m,u.clone().add(c(.5*x,0,0)),c(0,-1,.08),c(0,.02,1),c(.28*x,-1,-.5));e.yumruk(1),X(e,v(-8,2,t)),i.kol.position.copy(u);let d=u.clone().add(c(0,0,1.15)),f=c(0,i.ky,i.kz).clone().sub(d);i.kablo.scale.y=f.length(),i.kablo.position.copy(d).addScaledVector(f,.5),i.kablo.quaternion.setFromUnitVectors(c(0,1,0),f.normalize()),i.agirlik.position.y=Math.max(0,l.z-u.z)*.55,ct(e,n,30),it(e,0,n)}},pushdown:{tempo:[1,.3,1.7,.35],kamera:[1,9,9.2],kur(e){let t=new N,n=e.j.zemin,i=n+19.2,s=4.6,o=new N;o.add(V(.13,2.9,y.celik,0,0,0),k(.2,.6,.2,y.celik,0,.3,0));let r=V(.05,1,y.kablo,0,0,0,"y");t.add(o,r);for(let l of[1,-1])t.add(k(.4,i-n,.5,y.govde,l*1.6,(i+n)/2,s),V(.07,i-n-1,y.celik,l*.6,(i+n)/2,s,"y"));t.add(k(3.6,.5,.6,y.govde,0,i,s),k(4.4,.4,2.2,y.govde,0,n+.2,s),k(.4,.4,2,y.govde,0,i-.3,s-1),V(.5,.24,y.koyu,0,i-.75,s-1.8));let a=new N;for(let l=0;l<14;l++)(l<4?a:t).add(k(2.1,.36,1,l%2?y.koyu:y.lastik,0,n+.9+(13-l)*.4,s));return t.add(a),{g:t,bar:o,kablo:r,agirlik:a,ust:i-.75,kz:s-1.8}},poz(e,t,n,i){yt(e,11,.2,-.7),e.don("spine02",-2),ke(e,e.kiz?1.3:1.6,8,-.4),Y(e,-6,-2);let s=e.h("lowerarm01.L").distanceTo(e.h("upperarm01.L")),o=e.h("wrist.L").distanceTo(e.h("lowerarm01.L")),r=v(102,14,t)*C,a=null,l=e.kiz?.85:1;for(let[p,f]of R){let x=nt(e,p).clone().addScaledVector(c(.1*f,-1,.12).normalize(),s),_=c(0,-Math.cos(r),Math.sin(r));a=x.clone().addScaledVector(_,o+.72),a.x=l*f,e.tut(p,a,c(f,0,0),_,c(.5*f,-.5,-1))}e.yumruk(1),X(e,-4),a.x=0,i.bar.position.copy(a);let h=c(0,i.ust,i.kz),u=a.clone().add(c(0,.5,0)),d=h.clone().sub(u);i.kablo.scale.y=d.length(),i.kablo.position.copy(u).addScaledVector(d,.5),i.kablo.quaternion.setFromUnitVectors(c(0,1,0),d.normalize()),i.agirlik.position.y=t*2.6,ct(e,n),it(e,0,n)}}});Object.assign($e,rs,Lo,On,Ld,a0,y0,A0);for(let e of["oh_db","back_ext","leg_press"]){let{poz:t,kapak:n}=$e[e];Object.assign($e[e],{poz:(i,s,o,r)=>t(i,1-s,o,r),kapak:n&&[1-n[0],n[1]]})}function k0(e,t){let[n,i,s,o]=e,r=n+i+s+o;return t=(t%r+r)%r,t<n?at(t/n):t<n+i?1:t<n+i+s?1-at((t-n-i)/s):0}var tr=e=>e.reduce((t,n)=>t+n,0);var yh={boga:1,kiz:.92};function R0(e,{golge:t=!0,oran:n=2}={}){let i=new Hr({canvas:e,antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,n)),i.shadowMap.enabled=t,i.shadowMap.type=Sl,i.toneMapping=wl,i.toneMappingExposure=1.12;let s=new Wr,o=new ln(26,1,1,200),r=new oa(o,e);r.enablePan=!1,r.enableDamping=!0,r.enableZoom=!1,r.minPolarAngle=.85,r.maxPolarAngle=1.62,s.add(new jr(15659775,11901578,1.45));let a=new To(16774122,2.3);a.position.set(9,22,16),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-6e-4,a.shadow.normalBias=.04,a.shadow.radius=5,Object.assign(a.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:4,far:60}),s.add(a);let l=new To(14082815,1.5);l.position.set(-12,12,-14),s.add(l);let h=new Pe(new Zr(40,48),new Jr({opacity:.24}));h.rotation.x=-Math.PI/2,h.receiveShadow=!0,s.add(h);let u={},d={kim:null,hareket:null,hiz:1,dur:!1,t:0,elle:null,kas:!0,acik:!0},p=null,f=null,m=null;function x(){let J=e.clientWidth,rt=e.clientHeight;!J||!rt||(i.setSize(J,rt,!1),o.aspect=J/rt,o.updateProjectionMatrix(),g(null,!0))}let _=.5;function g(J=null,rt=!1){let[ht,vt,Vt,$=.4,gt]=d.hareket?$e[d.hareket].kamera:[.5,9.3,9];rt?J=Math.atan2(o.position.x-r.target.x,o.position.z-r.target.z)||_:J??=ht,_=J;let At=d.kim?yh[d.kim]:1,Mt=Vt*1.22*At,Bt=(gt||(d.hareket==="squat"||d.hareket==="rdl"?9.6:d.hareket==="lateral"?10:d.hareket?8.8:5.4))*At,Xt=Math.tan(o.fov/2*(Math.PI/180)),Kt=Math.max(Mt/Xt,Bt/Xt/o.aspect);r.target.set(0,vt*At,$*At),o.position.set(Math.sin(J)*Kt,vt*At+Kt*.07,$*At+Math.cos(J)*Kt),r.minDistance=Kt*.45,r.maxDistance=Kt*1.25,r.update()}new ResizeObserver(x).observe(e);async function M(J,rt,ht){d.kim=J,d.hareket=rt,d.pay=ht;let vt=J+rt;d.anahtar=vt,e.dataset.yukleniyor=1,u[J]||(u[J]=pd("veri/"+J+".txt").then($=>($.kok.scale.setScalar(yh[J]),$.kok.position.multiplyScalar(yh[J]),$)));let Vt=await u[J];if(d.anahtar===vt){if(m&&s.remove(m.kok),p){p.g.removeFromParent();for(let $ of p.mat||[])$.dispose()}m=window.M=Vt,s.add(m.kok),p=null,rt&&(p=$e[rt].kur(m),m.kok.add(p.g),O(p)),f=rt?$e[rt]:null,m.kasYak(d.pay||{},d.ayir),d.t=rt?tr($e[rt].tempo)-.3:0,x(),g(),delete e.dataset.yukleniyor,e.dataset.hazir=vt}}let b=null;e.addEventListener("pointerdown",J=>b=[J.clientX,J.clientY,performance.now()]),e.addEventListener("pointerup",J=>{if(!d.dokun||!b||!m||Math.hypot(J.clientX-b[0],J.clientY-b[1])>9||performance.now()-b[2]>600)return;let rt=e.getBoundingClientRect(),ht=new Eo;ht.setFromCamera(new Gt((J.clientX-rt.left)/rt.width*2-1,1-(J.clientY-rt.top)/rt.height*2),o);let vt=m.mesh.geometry.userData.kas;if(!vt)return;let Vt=ht.ray.clone().applyMatrix4(m.mesh.matrixWorld.clone().invert()),$=m.mesh.geometry.attributes.position.count,gt=new F,At=[],Mt=1/0;for(let re=0;re<$;re+=2){if(m.mesh.getVertexPosition(re,gt),Vt.distanceSqToPoint(gt)>.09)continue;let ne=gt.sub(Vt.origin).dot(Vt.direction);Mt=Math.min(Mt,ne),At.push([re,ne])}let Bt={},Xt=0;for(let[re,ne]of At)if(!(ne>Mt+.6)){Xt++;for(let Te of[0,2])vt[re*4+Te]&&(Bt[vt[re*4+Te]]=(Bt[vt[re*4+Te]]||0)+vt[re*4+Te+1]/255)}let Kt=Object.entries(Bt).sort((re,ne)=>ne[1]-re[1])[0];d.dokun(Kt&&Kt[1]/Xt>.15?+Kt[0]:0)});function S(J){d.pay=J,m&&!e.dataset.yukleniyor&&m.kasYak(J,d.ayir)}let L=2;function z(J){let rt=Math.sin(J*1.9);m.don("spine03",.8*rt),m.don("spine02",-.6+.9*rt);for(let[ht,vt]of[[".L",1],[".R",-1]])m.don("clavicle"+ht,0,0,(-4+.8*rt)*vt),m.yonelt("upperarm01"+ht,"lowerarm01"+ht,(m.kiz?.24:.4)*vt,-.9,-.06,-12*vt),m.yonelt("lowerarm01"+ht,"wrist"+ht,(m.kiz?.2:.14)*vt,-.95,.24,-10*vt),m.burk("lowerarm02"+ht,"wrist"+ht,25*vt),m.don("upperleg01"+ht,0,4*vt,0),m.don("foot"+ht,0,4*vt,0);m.yumruk(m.kiz?.6:.95);for(let ht=0;ht<5;ht++)m.don("kuyruk"+ht,ht?3*Math.sin(J*1.1-ht*.6):0,0,(ht?7:2)*Math.sin(J*1.7-ht*.7));if(m.kiz)for(let ht=0;ht<3;ht++)m.don("sac"+ht,2*Math.sin(J*1.9-ht*.7),0,3.5*Math.sin(J*1.3-ht*.8));m.don("neck02",1-.5*rt,4*Math.sin(J*.5)),m.don("head",1+1.2*Math.sin(J*.8),7*Math.sin(J*.5),2.5*Math.sin(J*.37))}let I=new F,U=new F;function A(){if(!m.capa||!d.kas||e.dataset.yukleniyor)return d.etk([]);let J=Object.keys(d.pay||{}).filter(Vt=>d.pay[Vt]>=.5&&m.capa[Vt]?.length).sort((Vt,$)=>d.pay[$]-d.pay[Vt]).slice(0,d.etkSay||3),rt=e.clientWidth,ht=e.clientHeight,vt=m.mesh.geometry.attributes.skinIndex;d.etk(J.map(Vt=>{let $=null;for(let At of m.capa[Vt]){m.mesh.getVertexPosition(At,I),I.applyMatrix4(m.mesh.matrixWorld);let Mt=I.distanceTo(o.position);(!$||Mt<$.u)&&($={u:Mt,p:I.clone(),n:At})}m.mesh.skeleton.bones[vt.getX($.n)].getWorldPosition(U);let gt=$.u<U.distanceTo(o.position)+.15;return $.p.project(o),{id:Vt,ana:d.pay[Vt]>=1,x:($.p.x+1)/2*rt,y:(1-$.p.y)/2*ht,gor:gt}}))}let T=new Eo,D=new F;function O(J){let rt=new Map,ht=new Set([y.celik,y.lastik]);J.g.traverse(vt=>{if(!vt.material)return;let Vt=$=>ht.has($)?$:(rt.has($)||rt.set($,Object.assign($.clone(),{userData:{...$.userData,op:$.opacity,tr:$.transparent}})),rt.get($));vt.material=Array.isArray(vt.material)?vt.material.map(Vt):Vt(vt.material)}),J.mat=[...rt.values()],J.sis=1,J.hedef=1,J.say=0}function q(){if(!m.capa||!d.kas)return!1;let J=Object.keys(d.pay||{}).filter(rt=>d.pay[rt]>=.5&&m.capa[rt]?.length);for(let rt of J)for(let ht of m.capa[rt]){m.mesh.getVertexPosition(ht,I),I.applyMatrix4(m.mesh.matrixWorld),D.subVectors(I,o.position);let vt=D.length();if(T.set(o.position,D.normalize()),T.far=vt-.2,T.intersectObject(p.g,!0).length)return!0}return!1}function K(J){if(!p?.mat)return;--p.say<=0&&(p.say=4,p.hedef=q()?.22:1);let rt=p.sis;if(p.sis+=(p.hedef-p.sis)*Math.min(1,J*7),Math.abs(p.sis-p.hedef)<.005&&(p.sis=p.hedef),p.sis!==rt)for(let ht of p.mat){let vt=p.sis<.999,Vt=vt||ht.userData.tr;ht.transparent!==Vt&&(ht.transparent=Vt,ht.needsUpdate=!0),ht.depthWrite=!vt,ht.opacity=ht.userData.op*p.sis}}let ot=performance.now(),tt=0;function lt(){let J=performance.now(),rt=Math.min(.05,(J-ot)/1e3);if(ot=J,d.acik&&m&&e.clientWidth&&e.isConnected){tt+=rt,d.dur||(d.t+=rt*d.hiz),m.sifirla();let ht=f,vt=0;ht?(vt=d.elle??k0(ht.tempo,d.t),ht.poz(m,vt,tt,p)):z(tt);let Vt=ht?d.kas?.55+.45*vt:0:d.bosKas?.9:0;m.guc.value+=(Vt-m.guc.value)*Math.min(1,rt*8),L-=rt,d.gozAcik&&(L=1),L<-.16&&(L=1.6+Math.random()*3),m.kirp(L<0?Math.sin(-L/.16*Math.PI):.06),m.don("kas.L",0,0,(m.kiz?2:-3)-(ht?2*vt:0)),m.don("kas.R",0,0,(m.kiz?-2:3)+(ht?2*vt:0)),r.update(),K(rt),i.render(s,o),d.etk&&A(),d.olay?.(vt,ht?(d.t%tr(ht.tempo)+tr(ht.tempo))%tr(ht.tempo):0)}requestAnimationFrame(lt)}lt();function Q(){i.render(s,o);let J=document.createElement("canvas");return J.width=e.width,J.height=e.height,J.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),J}return{st:d,goster:M,bak:g,boyut:x,r:i,orb:r,yak:S,foto:Q}}window.S=R0(document.querySelector("#c"));window.HAREKET=$e;window.tenKoy=md;
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
